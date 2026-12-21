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

  function CPL() { return dep("ArqCadPlantas", "./arqcadplantas.js"); }
  /* ⚠ COTAS DE EIXO ATÉ A ALVENARIA (a referência): em cada ambiente com pontos, UMA cadeia horizontal e UMA vertical — da face interna da alvenaria, passando pelo eixo de cada ponto,
     até a face oposta. A linha de referência passa pelo ponto mais ao topo (horizontal) e mais à esquerda (vertical); as faces vêm do contorno do ambiente (recortarSeg). Valores em cm
     (ES.numeroCota, que respeita a chave do caderno). A cadeia tenta vários afastamentos (offs) e fica no primeiro com texto livre; com mais de maxPts eixos DISTINTOS num sentido
     a cadeia é omitida e o aviso diz qual (cota ilegível é pior que cota ausente avisada). pts = [{x, z}] em metros do modelo. */
  function cotasEixo(c, D, M, pav, pts, maxPts, nomeFolha) {
    var CP = CPL(), S = DS().S, porAmb = {}, total = 0;
    arr(pts).forEach(function (q) { var a = ambienteDe(c, q.x, q.z, pav); if (!a) return; (porAmb[a.id] || (porAmb[a.id] = { a: a, p: [] })).p.push(q); });
    function distintos(v) { var o = [], s0 = v.slice().sort(function (p, q) { return p - q; }); s0.forEach(function (x) { if (!o.length || x - o[o.length - 1] > 0.02) o.push(x); }); return o; }
    Object.keys(porAmb).forEach(function (k) {
      var A = porAmb[k].a, P = porAmb[k].p, g;
      [0, 1].forEach(function (eixo) {
        var vs = distintos(P.map(function (q) { return eixo ? q.z : q.x; })), ref;
        if (vs.length > maxPts) { c.avisos.push("Folha " + nomeFolha + ": cotas de eixo do ambiente " + txt(A.nome) + " omitidas (" + vs.length + " eixos " + (eixo ? "verticais" : "horizontais") + " em " + maxPts + " possíveis); informe."); return; }
        /* a linha de referência passa pelo ponto mais ao topo (z mínimo) / mais à esquerda (x mínimo) */
        var q0 = P.slice().sort(function (p, q) { return eixo ? p.x - q.x : p.z - q.z; })[0], seg;
        if (eixo) seg = CP.recortarSeg(A.pts, q0.x, q0.z - 1000, q0.x, q0.z + 1000); else seg = CP.recortarSeg(A.pts, q0.x - 1000, q0.z, q0.x + 1000, q0.z);
        seg = seg.filter(function (t) { var a0 = eixo ? t[1] : t[0], a1 = eixo ? t[3] : t[2], v0 = eixo ? q0.z : q0.x; return v0 >= Math.min(a0, a1) - 1e-6 && v0 <= Math.max(a0, a1) + 1e-6; })[0];
        if (!seg) return;
        var lo = eixo ? Math.min(seg[1], seg[3]) : Math.min(seg[0], seg[2]), hi = eixo ? Math.max(seg[1], seg[3]) : Math.max(seg[0], seg[2]), arr1 = [lo], pontos = [], val = [], j;
        vs.forEach(function (v) { if (v > lo + 0.02 && v < hi - 0.02) arr1.push(v); }); arr1.push(hi);
        for (j = 0; j < arr1.length; j++) pontos.push(eixo ? M.P(q0.x, arr1[j]) : M.P(arr1[j], q0.z));
        for (j = 0; j + 1 < arr1.length; j++) val.push(S.numeroCota(arr1[j + 1] - arr1[j]));
        if (arr1.length < 3) return;   /* eixo colado na parede: nada a cotar além da própria face */
        /* o sentido p0→pn e o lado: horizontal vai para cima (off +), vertical vai para a esquerda; os demais afastamentos entram como alternativa */
        /* ⚠ o afastamento é escolhido AQUI, pela faixa inteira (linha + texto, ±3 mm) livre de texto e de linha do desenho: a cadeia do estilo só confere o texto e a linha atravessava a
           etiqueta do ambiente ("GOURMET × MET-COTA"). Sem faixa livre: omite e avisa (não se escreve cota por cima de outra coisa). */
        var p0 = pontos[0], pn = pontos[pontos.length - 1], nx = (pn[1] - p0[1]) / Math.max(1e-9, Math.sqrt(Math.pow(pn[0] - p0[0], 2) + Math.pow(pn[1] - p0[1], 2))), ny = -(pn[0] - p0[0]) / Math.max(1e-9, Math.sqrt(Math.pow(pn[0] - p0[0], 2) + Math.pow(pn[1] - p0[1], 2))), escolhido = null, oi, cand = [5, -5, 9, -9, 13, -13, 18, -18, 24, -24];
        for (oi = 0; oi < cand.length && escolhido == null; oi++) {
          var ox = nx * cand[oi], oy = ny * cand[oi], bx = [Math.min(p0[0], pn[0]) + ox - 3, Math.min(p0[1], pn[1]) + oy - 3, Math.max(p0[0], pn[0]) + ox + 3, Math.max(p0[1], pn[1]) + oy + 3];
          if (!D.tb.some(function (t) { return t[0] < bx[2] && t[2] > bx[0] && t[1] < bx[3] && t[3] > bx[1]; })) escolhido = cand[oi];   /* só TEXTO barra a faixa: a linha da cota sobre o mobiliário claro é a convenção */
        }
        if (escolhido == null) { c.avisos.push("Folha " + nomeFolha + ": sem lugar livre para a cota de eixo " + (eixo ? "vertical" : "horizontal") + " do ambiente " + txt(A.nome) + "; informe."); return; }
        D.cadeia(pontos, escolhido, val, { desde: pontos.map(function () { return false; }) }); total++;
      });
      void g;
    });
    return total;
  }

  /* ---------------------------------------------------------------- luminotécnico */
  var RE_FITA = /fita|led linear|perfil/i;
  /* ⚠ RÓTULO LEGÍVEL DO COMANDO. O modelo guarda o comando como "cmd-<idDoAmbiente>-<slug>" (ex.: "cmd-amb3-spots"): ilegível na planta. O que o caderno mostra é o NÚMERO DO AMBIENTE
     do caderno (de 1, mesma numeração das etiquetas) + uma LETRA por comando dentro do ambiente, em ordem alfabética do comando ("1A", "1B"), e a legenda traduz: "1A = SALA / SPOTS".
     Quem já tem circuito de quadro (circuitoQuadro) mostra ESSE — é o dado de projeto; o l.circuito legado do render NÃO vale como circuito. Comando que não se acha ambiente (id que não bate
     e luminária fora de ambiente) mostra o slug em maiúsculas, sem inventar letra. */
  function mapaComandos(c, pav, listas) {
    var amb = arr(c.depois && c.depois.ambientes), cmds = {}, out = {}, legenda = {};
    function ambDoComando(cm, x, z) {
      var i, a, pre; for (i = 0; i < amb.length; i++) { a = amb[i]; pre = "cmd-" + txt(a.id) + "-"; if (cm.indexOf(pre) === 0) return { a: a, slug: cm.slice(pre.length) }; }
      var ap = x != null ? ambienteDe(c, x, z, pav) : null; return { a: ap, slug: cm.replace(/^cmd-[^-]*-/, "") };
    }
    listas.forEach(function (l) { txt(l.cm).split(/[,;]\s*/).forEach(function (cm) { cm = cm.trim(); if (!cm || cmds[cm]) return; var r = ambDoComando(cm, l.x, l.z); cmds[cm] = r; }); });
    var porAmb = {}; Object.keys(cmds).sort().forEach(function (cm) { var r = cmds[cm], id = r.a ? r.a.id : "?"; (porAmb[id] || (porAmb[id] = [])).push(cm); });
    Object.keys(porAmb).forEach(function (id) {
      porAmb[id].forEach(function (cm, i) {
        var r = cmds[cm], slug = txt(r.slug).replace(/[-_]+/g, " ").toUpperCase();
        if (r.a && txt(r.a.numero) && i < 26) { out[cm] = txt(r.a.numero) + String.fromCharCode(65 + i); legenda[out[cm]] = txt(r.a.nome).toUpperCase() + " / " + slug; }
        else out[cm] = slug || cm;
      });
    });
    return { rotulo: function (cm) { return out[txt(cm).trim()] || txt(cm); }, legenda: legenda };
  }
  /* o mesmo mapa de comandos da legenda do luminotécnico (folha 104) para QUALQUER consumidor do pavimento (a tabela de pontos usa o mesmo código "2B" e a mesma tradução "SALA / SPOTS") */
  function mapaComandosDoPav(c, pav) {
    var Ls = vivos(c.dados.luminarias, pav), Es = vivos(c.dados.eletricos, pav).filter(function (e) { return e.tipo === "interruptor"; });
    return mapaComandos(c, pav, Ls.map(function (l) { return { cm: l.comando, x: l.x, z: l.z }; }).concat(Es.map(function (e) { return { cm: arr(e.comandos).length ? arr(e.comandos).join(",") : e.comandos, x: e.x, z: e.z }; })));
  }
  function folhaLumino(c, D, p, K) {
    return mobiliarioClaro(c, function () {
      var b = K.plantaBase(c, D, p, { modo: "layout", esquadrias: false, cotas: false, rotulosDepois: true, semEtiquetasVaos: true }), res = b.res, prep = b.prep, M = res.M, Ls = vivos(c.dados.luminarias, p.pav), Es = vivos(c.dados.eletricos, p.pav).filter(function (e) { return e.tipo === "interruptor"; });
      var tipos = {}, semCirc = 0, T = D.E.T, cmdMap = mapaComandos(c, p.pav, Ls.map(function (l) { return { cm: l.comando, x: l.x, z: l.z }; }).concat(Es.map(function (e) { return { cm: arr(e.comandos).length ? arr(e.comandos).join(",") : e.comandos, x: e.x, z: e.z }; }))), usadosCm = {}, pontosEixo = [], cortes = 0, rotulos = [];
      try {
        Ls.forEach(function (l) {
          var q = M.P(l.x, l.z), fita = RE_FITA.test(txt(l.kind) + " " + txt(l.nomeFam) + " " + txt(l.nomeTipo)) && l.comprimento > 0, chave = (fita ? "fita|" : "") + txt(l.nomeFam || l.nome) + "|" + txt(l.nomeTipo);
          if (fita) {
            /* ⚠ A FITA DE LED FICA DENTRO DO AMBIENTE (ou da sanca): o trecho que passa da face da alvenaria é recortado (antes saía da casa). Sem ambiente sob o centro: não se desenha por chute — aviso. */
            var a = num(l.rotY, 0), hlm = l.comprimento / 2, uxm = Math.cos(a), uzm = -Math.sin(a), ambF = ambienteDe(c, l.x, l.z, p.pav), trechos = ambF ? CPL().recortarSeg(ambF.pts, l.x - uxm * hlm, l.z - uzm * hlm, l.x + uxm * hlm, l.z + uzm * hlm) : [], somaT = 0;
            if (!ambF) c.avisos.push("Folha " + p.numero + ": a fita de LED " + txt(l.id) + " não está dentro de nenhum ambiente do modelo: não foi desenhada; informe.");
            trechos.forEach(function (t) {
              var A1 = M.P(t[0], t[1]), B1 = M.P(t[2], t[3]); somaT += Math.sqrt((t[2] - t[0]) * (t[2] - t[0]) + (t[3] - t[1]) * (t[3] - t[1]));
              D.add('<line x1="' + n(A1[0]) + '" y1="' + n(A1[1]) + '" x2="' + n(B1[0]) + '" y2="' + n(B1[1]) + '" stroke="' + K.COR.fitaLed + '" stroke-width="0.8" data-cam="ARQ-LUMINARIA"/>');
              D.sg.push([A1[0], A1[1], B1[0], B1[1]]); D.sgc.push("ARQ-LUMINARIA");
            });
            if (ambF && somaT < l.comprimento - 0.02) { cortes++; if (trechos.length) q = M.P((trechos[0][0] + trechos[0][2]) / 2, (trechos[0][1] + trechos[0][3]) / 2); }
          } else {
            var r = /plafon|embutido_quadrado|painel/.test(txt(l.kind)) ? 2.2 : 1.4;
            D.circ(q[0], q[1], r, "ARQ-LUMINARIA"); D.linha(q[0] - r, q[1], q[0] + r, q[1], "ARQ-LUMINARIA"); D.linha(q[0], q[1] - r, q[0], q[1] + r, "ARQ-LUMINARIA");
          }
          /* ⚠ COMANDO E CIRCUITO SEPARADOS (revisão Codex 21/12, item 6): "1A · C3", ou só o que existir. O circuito é SÓ o `Circuito_quadro` (js/elecircuitos.js campoCircuito: o `Circuito` da luminária é o
             legado do render = o comando "cmd-…"); um comando não esconde a falta do circuito: sem `Circuito_quadro` a luminária vai para o check-list. */
          var cmdL = txt(l.comando) ? cmdMap.rotulo(l.comando) : "", circQ = txt(l.circuitoQuadro), rot = [cmdL, circQ].filter(function (z) { return !!z; }).join(" · ");
          if (rot) rotulos.push([q[0], q[1], rot, 1.9, K.COR.luz]);   /* os rótulos entram DEPOIS de todos os símbolos (um símbolo desenhado depois cairia em cima do rótulo) */
          if (cmdL) usadosCm[cmdL] = (usadosCm[cmdL] || 0) + 1;
          if (!circQ) semCirc++;
          if (!fita) pontosEixo.push({ x: l.x, z: l.z });
          var t0 = tipos[chave] || (tipos[chave] = { fita: fita, nome: txt(l.nomeFam || l.nome) + (l.nomeTipo ? " - " + l.nomeTipo : ""), q: 0 }); t0.q++;
        });
        Es.forEach(function (e) {
          var fe = naFace(c, p.pav, e.x, e.z, 1.8 / M.k), q = M.P(fe[0], fe[1]); D.circ(q[0], q[1], 1.6, "ARQ-SIMBOLO"); D.texto(q[0], q[1], "S", 1.9, { al: "C", meio: true, cor: K.COR.chave, semCaixa: true });
          var cmE = arr(e.comandos).length ? arr(e.comandos).join(",") : txt(e.comandos);
          if (cmE) { var rE = cmE.split(/[,;]\s*/).map(function (z) { return cmdMap.rotulo(z); }); rotulos.push([q[0], q[1], rE.join(" "), 1.9, K.COR.chave]); rE.forEach(function (z) { usadosCm[z] = usadosCm[z] || 0; }); }
        });
        rotulos.forEach(function (rr) { rotuloLivre(D, rr[0], rr[1], rr[2], rr[3], rr[4]); });
        K.rotulosDepois(c, D, M, p.pav);
        cotasEixo(c, D, M, p.pav, pontosEixo, 6, p.numero);
        if (cortes) c.avisos.push("Folha " + p.numero + ": " + cortes + " fita(s) de LED passavam da face da alvenaria e foram recortadas ao ambiente; confira o comprimento no modelo.");
        var x = prep.xQ, y = prep.yQ, wq = prep.wQ, L = [];
        Object.keys(tipos).forEach(function (k) { var t = tipos[k]; L.push({ amostra: function (xx, yy) { if (t.fita) D.add('<line x1="' + n(xx - 3) + '" y1="' + n(yy) + '" x2="' + n(xx + 3) + '" y2="' + n(yy) + '" stroke="' + K.COR.fitaLed + '" stroke-width="0.8"/>'); else { D.circ(xx, yy, 1.8, "ARQ-LUMINARIA"); D.linha(xx - 1.8, yy, xx + 1.8, yy, "ARQ-LUMINARIA"); D.linha(xx, yy - 1.8, xx, yy + 1.8, "ARQ-LUMINARIA"); } }, t: maiusc(t.nome), q: t.q }); });
        if (Es.length) L.push({ amostra: function (xx, yy) { D.circ(xx, yy, 1.8, "ARQ-SIMBOLO"); D.texto(xx, yy, "S", 1.9, { al: "C", meio: true, cor: K.COR.chave, semCaixa: true }); }, t: "INTERRUPTOR (ao lado: comandos que aciona)", q: Es.length });
        Object.keys(usadosCm).sort().forEach(function (k) { if (cmdMap.legenda[k]) L.push({ t: k + " = " + cmdMap.legenda[k] }); });
        if (L.length) L.push({ t: "Rótulo ao lado do ponto: comando · circuito do quadro" });
        var h = legenda(D, null, x, y, wq, "LEGENDA LUMINOTÉCNICO", L, "o modelo não traz luminária neste pavimento");
        var yy = y + h + 2, notas = ["Junto do ponto: comando da luminária (a legenda diz qual) e, separado por ponto, o circuito do quadro (ex.: 1A · C3); o interruptor S traz os comandos que aciona. Cotas de eixo em cm, da face da alvenaria."];
        /* ⚠ a falta de Circuito_quadro vai SÓ para o check-list (c.avisos); a planta não imprime pendência (revisão Codex 21/12, volta 2, item 6) */
        if (semCirc) c.avisos.push("Folha " + p.numero + ": " + semCirc + " luminária(s) sem circuito de quadro (Circuito_quadro): informe.");
        K.notaAbaixo(c, D, x, yy, wq - 2, notas);
        void T;
      } finally { prep.restaurar(); }
      return { escala: res.escala };
    });
  }

  /* ---------------------------------------------------------------- mapa elétrico */
  function folhaEletrico(c, D, p, K) {
    return mobiliarioClaro(c, function () {
      var b = K.plantaBase(c, D, p, { modo: "layout", esquadrias: false, cotas: false, rotulosDepois: true, semEtiquetasVaos: true }), res = b.res, prep = b.prep, M = res.M, Es = vivos(c.dados.eletricos, p.pav), grupos = {}, semAlt = 0;
      try {
        Es.forEach(function (e) {
          var fe = naFace(c, p.pav, e.x, e.z, 1.8 / M.k), q = M.P(fe[0], fe[1]), alt = e.alt, padrao = alt != null && (Math.abs(alt - ALT_PADRAO.baixa) < 0.011 || Math.abs(alt - ALT_PADRAO.media) < 0.011), cor = K.COR.chave, ch;
          if (e.tipo === "interruptor") { D.circ(q[0], q[1], 1.6, "ARQ-SIMBOLO"); D.texto(q[0], q[1], "S", 1.9, { al: "C", meio: true, cor: cor, semCaixa: true }); }
          else if (e.tipo === "tomada") { D.cheio([[q[0] - 1.7, q[1] + 1.4], [q[0] + 1.7, q[1] + 1.4], [q[0], q[1] - 1.7]], cor); }
          else { D.ret(q[0] - 1.4, q[1] - 1.4, 2.8, 2.8, "ARQ-SIMBOLO"); }
          if (alt != null && !padrao) rotuloLivre(D, q[0], q[1], "h=" + Math.round(alt * 100), 1.8, "#444"); else if (alt == null) semAlt++;
          ch = e.tipo + "|" + (alt == null ? "?" : Math.round(alt * 100)) + "|" + txt(e.nome) + "|" + txt(e.sub);
          var g = grupos[ch] || (grupos[ch] = { tipo: e.tipo, alt: alt, nome: nomeSub(e.nome, e.sub), q: 0 }); g.q++;
        });
        K.rotulosDepois(c, D, M, p.pav);
        cotasEixo(c, D, M, p.pav, Es.map(function (e) { return { x: e.x, z: e.z }; }), 8, p.numero);
        var x = prep.xQ, y = prep.yQ, wq = prep.wQ, L = [];
        Object.keys(grupos).sort().forEach(function (k) {
          var g = grupos[k];
          L.push({ amostra: function (xx, yy) { if (g.tipo === "interruptor") { D.circ(xx, yy, 1.8, "ARQ-SIMBOLO"); D.texto(xx, yy, "S", 1.9, { al: "C", meio: true, cor: K.COR.chave, semCaixa: true }); } else if (g.tipo === "tomada") D.cheio([[xx - 1.8, yy + 1.5], [xx + 1.8, yy + 1.5], [xx, yy - 1.8]], K.COR.chave); else D.ret(xx - 1.5, yy - 1.5, 3, 3, "ARQ-SIMBOLO"); },
            t: maiusc(g.nome) + (g.alt != null ? "  h=" + Math.round(g.alt * 100) + (Math.abs(g.alt - ALT_PADRAO.baixa) < 0.011 ? " (BAIXA)" : (Math.abs(g.alt - ALT_PADRAO.media) < 0.011 ? " (MÉDIA)" : "")) : "  h=informe"), q: g.q, cor: g.alt == null ? VERMELHO : null });
        });
        var h = legenda(D, null, x, y, wq, "LEGENDA PONTOS ELÉTRICOS", L, "o modelo não traz ponto elétrico neste pavimento"), yy = y + h + 2, notas = ["Altura (h) em centímetros, do piso ao centro da caixa: tomada baixa h=40 e média h=120 (padrão, só na legenda); ao lado do ponto só aparece quando foge do padrão. Cotas de eixo em cm, da face da alvenaria."];
        if (semAlt) { notas.push(semAlt + " ponto(s) sem altura de montagem no modelo: informe antes de emitir."); c.avisos.push("Folha " + p.numero + ": " + semAlt + " ponto(s) elétrico(s) sem altura: informe."); }
        K.notaAbaixo(c, D, x, yy, wq - 2, notas);
      } finally { prep.restaurar(); }
      return { escala: res.escala };
    });
  }

  /* ---------------------------------------------------------------- mapa hidráulico */
  var COR_SIS = { agua_fria: "af", agua_quente: "aq", esgoto: "esgoto" }, NOME_SIS = { agua_fria: "ÁGUA FRIA", agua_quente: "ÁGUA QUENTE", esgoto: "ESGOTO" };
  /* os conectores das louças (os mesmos que o ímã do traço à mão usa: js/hidsugestao.js candidatosAgua lê BimInst.conectoresDoEstado). Sem o motor do BIM carregado ou sem avaliador de
     família: lista vazia, e a folha cai no "informe" — nunca se inventa ponto. */
  function conectoresLouca(c) {
    /* ⚠ o motor se registra como `BimInst` (js/biminst.js); `BIMInst` nunca existiu: no navegador a busca falhava e a lista voltava vazia sem aviso (revisão Codex 21/12, item 1). Aceita os dois nomes. */
    var I = null; try { I = dep("BimInst", "./biminst.js") || dep("BIMInst", "./biminst.js"); } catch (e) { I = null; }
    if (!I || !I.conectoresDoEstado || !c.estadoDepois || typeof c.avaliarFam !== "function") return [];
    try { return I.conectoresDoEstado(c.estadoDepois, c.avaliarFam) || []; } catch (e2) { return []; }
  }
  function folhaHidro(c, D, p, K) {
    return mobiliarioClaro(c, function () {
      var b = K.plantaBase(c, D, p, { modo: "layout", esquadrias: false, cotas: false, rotulosDepois: true, semEtiquetasVaos: true }), res = b.res, prep = b.prep, M = res.M, louças = vivos(c.dados.moveis, p.pav).filter(function (m) { return RE_HID.test(txt(m.famId) + " " + txt(m.nome)); });
      var pecas = arr(c.estadoDepois && c.estadoDepois.instalacoes && c.estadoDepois.instalacoes.pecas).filter(function (pc) { return pc && pc.fase !== "demolido" && pc.sistema !== "eletrica"; }), G = GEO(), tipos = {}, nPec = 0, semAltHid = 0, pontosH = [];
      try {
        louças.forEach(function (m) {
          var P = arr(m.pts).map(function (q) { return M.Pp(q); }); if (P.length >= 3) D.poli(P, "ARQ-LOUCA", true);
          var t0 = tipos[m.nome] || (tipos[m.nome] = { q: 0 }); t0.q++;
        });
        pecas.forEach(function (pc) {
          var pp = pavDaPeca(c.dados.pavimentos, pc); if (!pp || pp.pav !== p.pav) return;   /* só a peça DESTE pavimento */
          if (pc.x == null || pc.z == null || !isFinite(Number(pc.x)) || !isFinite(Number(pc.z))) return;   /* sem posição não há o que desenhar */
          var ptM = [num(pc.x, 0), num(pc.z, 0)];   /* peça fora de ambiente delimitado, com posição conhecida, também se desenha (a folha de pontos a conta) */
          var cor = K.COR[COR_SIS[pc.sistema] || "esgoto"];
          /* a altura é a do piso do pavimento da peça, nunca a cota absoluta */
          pontosH.push({ x: ptM[0], z: ptM[1], sis: txt(pc.sistema), nome: txt(pc.peca).replace(/_/g, " ").toUpperCase(), alt: pp.alt, cor: cor, caixa: txt(pc.peca) === "caixa_inspecao", lancada: true, y: pc.y != null && pc.y !== "" && isFinite(Number(pc.y)) ? Number(pc.y) : NaN, fam: pc.famInst != null ? String(pc.famInst) : null, con: pc.conector != null && pc.conector !== "" ? String(pc.conector) : (pc.conectorId != null && pc.conectorId !== "" ? String(pc.conectorId) : null) });
          nPec++;
        });
        /* ⚠ OS PONTOS DAS LOUÇAS vêm dos CONECTORES da família (água fria, quente e esgoto), os mesmos do ímã do traço. O PAVIMENTO do conector é o da FAMÍLIA DONA (famInst → estado.familias:
           nivelId/pav/cota y dela), nunca só a cota absoluta do conector; a altura é a do piso desse pavimento (revisão Codex 21/12, item 3). A DEDUPLICAÇÃO junta o conector SÓ com a peça lançada que nomeia O MESMO conector: mesmo famInst E mesmo id/índice de conector (campo `conector`/`conectorId`, o id inteiro "fam:con" ou só o sufixo);
           cada peça lançada absorve UM conector. Pertencer à mesma família, ou estar perto e na mesma altura, NÃO basta: um ralo a 10 cm da saída de esgoto da bacia são dois pontos (revisão Codex 21/12, volta 2, item 1).
           Conectores entre si nunca se juntam por posição. Sem peça e sem conector: o aviso "informe" de baixo. */
        var famPorId = {}; arr(c.estadoDepois && c.estadoDepois.familias).forEach(function (f0) { if (f0 && f0.id != null) famPorId[String(f0.id)] = f0; });
        var idsCon = {};
        conectoresLouca(c).forEach(function (k) {
          if (!COR_SIS[k.sistema] || k.papel === "respiro" || !isFinite(k.x) || !isFinite(k.z)) return;
          if (k.id != null && idsCon[String(k.id)]) return;   /* o MESMO conector listado duas vezes */
          if (k.id != null) idsCon[String(k.id)] = 1;
          var fd = k.famInst != null ? famPorId[String(k.famInst)] : null, cota = null;
          var pk = fd ? pavDaPeca(c.dados.pavimentos, { y: fd.y, nivelId: fd.nivelId, pav: typeof fd.pav === "number" ? fd.pav : undefined, alturaPiso: null }) : pavDaPeca(c.dados.pavimentos, { y: k.y });
          if (!pk || pk.pav !== p.pav) return;
          cota = num(((c.dados.pavimentos || [])[pk.pav] || {}).cota, 0);
          var altK = isFinite(Number(k.y)) ? Number(k.y) - cota : pk.alt;
          var mesma = null, cidK = txt(k.id).split(":").slice(1).join(":");
          pontosH.forEach(function (o) {
            if (mesma || !o.lancada || o.usada || o.fam == null || o.con == null || k.famInst == null) return;
            if (o.fam === String(k.famInst) && (o.con === txt(k.id) || (cidK !== "" && o.con === cidK))) mesma = o;   /* MESMO conector: mesma família E mesmo id de conector; posição e altura nunca bastam */
          });
          if (mesma) { mesma.usada = true; return; }
          pontosH.push({ x: k.x, z: k.z, sis: k.sistema, nome: maiusc(txt(k.nome) || "PONTO DA LOUÇA"), alt: altK, cor: K.COR[COR_SIS[k.sistema]], caixa: false }); nPec++;
        });
        /* altura PADRÃO de cada tipo de ponto = a mais comum entre os pontos do mesmo tipo e sistema (do modelo, não inventada); ao lado do ponto só quando foge dela */
        var modaH = {};
        pontosH.forEach(function (o) { if (o.alt == null) return; var kk = o.sis + "|" + o.nome, cc = Math.round(o.alt * 100); (modaH[kk] || (modaH[kk] = {}))[cc] = (modaH[kk][cc] || 0) + 1; });
        Object.keys(modaH).forEach(function (kk) { var best = null; Object.keys(modaH[kk]).forEach(function (cc) { if (best == null || modaH[kk][cc] > modaH[kk][best]) best = cc; }); modaH[kk] = +best; });
        pontosH.forEach(function (o) {
          var q = M.P(o.x, o.z), cm = o.alt == null ? null : Math.round(o.alt * 100), kk = o.sis + "|" + o.nome;
          if (o.caixa) { D.add('<rect x="' + n(q[0] - 2) + '" y="' + n(q[1] - 2) + '" width="4" height="4" fill="' + o.cor + '" stroke="#111" stroke-width="0.15" data-cam="ARQ-SIMBOLO"/>'); D.sg.push([q[0] - 2, q[1] - 2, q[0] + 2, q[1] + 2]); D.sgc.push("ARQ-SIMBOLO"); }
          else { D.add('<circle cx="' + n(q[0]) + '" cy="' + n(q[1]) + '" r="1.5" fill="' + o.cor + '" stroke="#111" stroke-width="0.1" data-cam="ARQ-SIMBOLO"/>'); D.sg.push([q[0] - 1.5, q[1] - 1.5, q[0] + 1.5, q[1] + 1.5]); D.sgc.push("ARQ-SIMBOLO"); }
          if (cm == null) { rotuloLivre(D, q[0], q[1], "h=informe", 1.7, VERMELHO); semAltHid++; }
          else if (cm !== modaH[kk]) rotuloLivre(D, q[0], q[1], "h=" + cm, 1.7, "#444");
          var k = kk, t1 = tipos["peça:" + k] || (tipos["peça:" + k] = { q: 0, peca: o.nome, sistema: o.sis, cor: o.cor, caixa: o.caixa, h: modaH[kk] }); t1.q++;
        });
        void G; K.rotulosDepois(c, D, M, p.pav);
        var x = prep.xQ, y = prep.yQ, wq = prep.wQ, L = [];
        Object.keys(tipos).forEach(function (k) {
          var t = tipos[k];
          if (/^peça:/.test(k)) L.push({ amostra: function (xx, yy) { if (t.caixa) D.add('<rect x="' + n(xx - 1.8) + '" y="' + n(yy - 1.8) + '" width="3.6" height="3.6" fill="' + t.cor + '" stroke="#111" stroke-width="0.1"/>'); else D.add('<circle cx="' + n(xx) + '" cy="' + n(yy) + '" r="1.5" fill="' + t.cor + '" stroke="#111" stroke-width="0.1"/>'); }, t: maiusc(t.peca) + (maiusc(t.peca).indexOf(NOME_SIS[t.sistema] || "\u0000") >= 0 ? "" : " (" + (NOME_SIS[t.sistema] || t.sistema.toUpperCase()) + ")") + (t.h != null ? "  h=" + t.h : ""), q: t.q });
          else L.push({ amostra: function (xx, yy) { D.fundo(xx - 2, yy - 1.5, 4, 3, "#e4e4e4"); D.ret(xx - 2, yy - 1.5, 4, 3, "ARQ-FINA"); }, t: maiusc(k), q: t.q });
        });
        var h = legenda(D, null, x, y, wq, "LEGENDA PONTOS HIDRÁULICOS", L, "o modelo não traz ponto hidráulico neste pavimento"), yy = y + h + 2;
        var notas = ["Cores: água fria azul, água quente vermelha, esgoto cinza; caixa de inspeção em quadrado. Altura (h) em centímetros, do piso ao centro: a padrão de cada ponto está na legenda; ao lado do ponto só quando foge dela.",
          "Pontos das louças: os conectores da própria família; peças lançadas nas instalações entram junto. Ponto que o modelo não traz: informe antes de emitir."];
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
      var b = K.plantaBase(c, D, p, { modo: "layout", esquadrias: false, cotas: false, rotulosDepois: true, semEtiquetasVaos: true }), res = b.res, prep = b.prep, M = res.M, Ms = vivos(c.dados.moveis, p.pav).filter(function (m) { return RE_AR.test(txt(m.famId) + " " + txt(m.nome) + " " + txt(m.categoria)); }), L = [], i = 0;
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

  var ArqCadPlantasInst = { pavDaPeca: pavDaPeca, pavDoForro: pavDoForro, desenhar: desenhar, famForro: famForro, TOM_FORRO: TOM_FORRO, ALT_PADRAO: ALT_PADRAO, nomeSub: nomeSub, naFace: naFace, conectoresLouca: conectoresLouca, mapaComandosDoPav: mapaComandosDoPav };
  global.ArqCadPlantasInst = ArqCadPlantasInst;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqCadPlantasInst;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
