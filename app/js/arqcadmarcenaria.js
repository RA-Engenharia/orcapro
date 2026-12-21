/* =====================================================================
 * arqcadmarcenaria.js — MARCENARIA POR MÓVEL no caderno executivo (20/12/2026, spec SPEC-CADERNO-EXECUTIVO "Marcenaria").
 * Motor ES5, sem DOM, Node-testável. Uma folha por móvel de marcenaria do modelo (M1, M2…; famílias "ra-marc-*" e "ra-carp-*", o MESMO que js/marcenaria.js lê):
 * IMAGEM 3D (a foto da cena do BIM; sem o 3D aberto, aviso vermelho — nada desenhado por fora), VISTA 1 (frontal), VISTA 2 (lateral), CORTE AA (pelo eixo do móvel)
 * e PLANTA BAIXA (cortada a meia altura), tudo em 1:20 se cabe, projetado das PEÇAS que o modelo já calculou (m.pecas: caixas x/y/z do próprio móvel) — nada é desenhado por fora;
 * cotas em vermelho (#C50606), chamadas com ponto (frente, puxador, ferragem), quadro MARCENARIA (CÓD | LEGENDA | QTD | MATERIAL | AMBIENTE),
 * LEGENDA DE ACABAMENTO (laca/cor = "informe" em vermelho: o modelo não carrega) e FERRAGENS (js/marcenaria.js: projeto → ferragens).
 * Reaproveita js/marcenaria.js (moduloDeValores, projeto) — não recalcula peça, furo nem ferragem.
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
  function QD() { return dep("ArqQuadros", "./arqquadros.js"); }
  function GEO() { return dep("ArqGeo", "./arqgeo.js"); }
  function MC() { return dep("Marcenaria", "./marcenaria.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { v = parseFloat(v); return isFinite(v) ? v : d; }
  function n(v) { return (Math.round(v * 1000) / 1000).toString(); }
  var VERMELHO = "#c00000", ESCALAS = [20, 25, 50], BRANCO = "#ffffff", CORTE = "#c8c8c8";

  function ehMarc(famId) { var M = MC(); return !!(M && M.FamiliasMarcenaria && M.FamiliasMarcenaria.ehMarcenaria(famId)); }

  /* os móveis de marcenaria do modelo (M1, M2… na ordem do modelo) com o módulo resolvido */
  function moveis(dados) {
    var M = MC(), G = GEO(), out = [];
    if (!M) return out;
    arr(dados && dados.moveis).forEach(function (m) {
      if (m.status === "demolido" || !ehMarc(m.famId) || !arr(m.pecas).length) return;
      var mod = null, pj = null;
      try { mod = M.moduloDeValores(m.valores || {}); pj = M.projeto([mod]); } catch (e) { mod = null; }
      if (!mod || !pj || !pj.modulos.length) return;
      var amb = "";
      arr(dados.ambientes).forEach(function (a) { if (!amb && a.status !== "demolido" && a.pav === m.pav && arr(a.pts).length >= 3 && G.pontoEmPol([m.x, m.z], a.pts)) amb = txt(a.nome).toUpperCase(); });
      var i = out.length + 1;
      out.push({ id: "marc-" + m.id, rotulo: "M" + i, m: m, mod: mod, pj: pj, ambiente: amb, nome: txt(pj.modulos[0].nome) || txt(m.nome) });
    });
    return out;
  }

  /* as caixas do móvel em metros, no sistema local (x largura, y altura, z profundidade; a frente é o +z) */
  function caixas(m) {
    return arr(m.pecas).map(function (p) { return { x0: p.x0, x1: p.x1, y0: p.y0, y1: p.y1, z0: p.z0, z1: p.z1, mat: txt(p.mat) }; }).filter(function (b) { return isFinite(b.x0 + b.x1 + b.y0 + b.y1 + b.z0 + b.z1); });
  }
  function envelope(bs) {
    var e = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity };
    bs.forEach(function (b) { e.x0 = Math.min(e.x0, b.x0); e.x1 = Math.max(e.x1, b.x1); e.y0 = Math.min(e.y0, b.y0); e.y1 = Math.max(e.y1, b.y1); e.z0 = Math.min(e.z0, b.z0); e.z1 = Math.max(e.z1, b.z1); });
    return e;
  }

  /* uma projeção: cada caixa vira um retângulo (de trás para a frente, cada um com fundo branco = o que está atrás some); `corta` = caixa que o plano de corte atravessa */
  function projetar(D, bs, ox, oy, k, eixo, corte) {
    /* eixo: "f" frontal (u=x, v=y, fundo→frente = z crescente), "l" lateral direita (u=z invertido, v=y, ordem x crescente), "p" planta (u=x, v=z, ordem y crescente) */
    var E = envelope(bs), lista = bs.slice();
    function chave(b) { return eixo === "f" ? b.z1 : (eixo === "l" ? b.x1 : b.y1); }
    lista.sort(function (a, b) { return chave(a) - chave(b); });
    var r = { x: ox, y: oy, w: 0, h: 0, E: E };
    function rect(b) {
      var u0, u1, v0, v1;
      if (eixo === "f") { u0 = b.x0; u1 = b.x1; v0 = E.y1 - b.y1; v1 = E.y1 - b.y0; }
      else if (eixo === "l") { u0 = E.z1 - b.z1; u1 = E.z1 - b.z0; v0 = E.y1 - b.y1; v1 = E.y1 - b.y0; }
      else { u0 = b.x0 - E.x0; u1 = b.x1 - E.x0; v0 = b.z0 - E.z0; v1 = b.z1 - E.z0; }
      if (eixo === "f") { u0 -= E.x0; u1 -= E.x0; }
      return { x: ox + u0 * k, y: oy + v0 * k, w: (u1 - u0) * k, h: (v1 - v0) * k };
    }
    lista.forEach(function (b) {
      var bb = b, cortada = false;
      if (corte && corte.eixo === eixo) {
        if (eixo === "l") {                                  /* corte vertical em x = corte.v: some o que está à direita, recorta o que atravessa */
          if (b.x0 >= corte.v) return;
          if (b.x1 > corte.v) { cortada = true; bb = { x0: b.x0, x1: corte.v, y0: b.y0, y1: b.y1, z0: b.z0, z1: b.z1 }; }
        } else if (eixo === "p") {                           /* corte horizontal em y = corte.v */
          if (b.y0 >= corte.v) return;
          if (b.y1 > corte.v) { cortada = true; bb = { x0: b.x0, x1: b.x1, y0: b.y0, y1: corte.v, z0: b.z0, z1: b.z1 }; }
        }
      }
      var q = rect(bb);
      if (q.w < 0.05 || q.h < 0.05) return;
      D.fundo(q.x, q.y, q.w, q.h, cortada ? CORTE : BRANCO); D.ret(q.x, q.y, q.w, q.h, cortada ? "ARQ-PAREDE" : "ARQ-FINA");
    });
    if (eixo === "f") { r.w = (E.x1 - E.x0) * k; r.h = (E.y1 - E.y0) * k; }
    else if (eixo === "l") { r.w = (E.z1 - E.z0) * k; r.h = (E.y1 - E.y0) * k; }
    else { r.w = (E.x1 - E.x0) * k; r.h = (E.z1 - E.z0) * k; }
    return r;
  }

  /* os níveis (de baixo para cima) das prateleiras/divisórias/bases horizontais, para a cadeia de cotas internas do corte */
  function niveis(bs, E) {
    var ys = [E.y0, E.y1];
    bs.forEach(function (b) {
      var esp = b.y1 - b.y0, ext = b.x1 - b.x0;
      if (esp > 0.002 && esp <= 0.03 && ext > 0.25 * (E.x1 - E.x0) && b.y0 > E.y0 + 0.02 && b.y1 < E.y1 - 0.02) ys.push(Math.round(b.y0 * 1000) / 1000);
    });
    ys.sort(function (a, b) { return a - b; });
    var u = []; ys.forEach(function (y) { if (!u.length || y - u[u.length - 1] > 0.004) u.push(y); });
    return u;
  }

  function chamada(D, xo, yo, xt, yt, texto, cor, larg) {
    D.add('<circle cx="' + n(xo) + '" cy="' + n(yo) + '" r="0.7" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
    D.linha(xo, yo, xt, yt, "CAD-CHAMADA");
    AP().quebrar(texto, D.E.T.nota, larg || 40).forEach(function (ln, i) { D.texto(xt + 1.2, yt + 0.9 + i * D.E.T.nota * 1.3, ln, D.E.T.nota, cor ? { cor: cor } : {}); });
  }

  function desenhar(c, D, b, F) {
    var A = c.A, d = DS(), T = D.E.T, avisos = c.avisos, num0 = c.def && c.def.numero, bs = caixas(b.m), E = envelope(bs), mod = b.mod, pj = b.pj, mj = pj.modulos[0];
    var wl = Math.round(A.w * 0.70), x0 = A.x + 2, y0 = A.y + 2, i, esc = ESCALAS[ESCALAS.length - 1], ok = false, folgaT = 12, wLab = 42;
    var Lm = E.x1 - E.x0, Hm = E.y1 - E.y0, Pm = E.z1 - E.z0;
    for (i = 0; i < ESCALAS.length && !ok; i++) {
      var kk = 1000 / ESCALAS[i];
      if (Lm * kk + wLab + Pm * kk + 104 <= wl && folgaT + Hm * kk + 10 + folgaT + Pm * kk + 12 <= A.h - 6) { esc = ESCALAS[i]; ok = true; }
    }
    if (!ok) avisos.push("Página " + num0 + " (" + b.rotulo + "): o móvel não cabe em 1:20, 1:25 nem 1:50 nesta folha.");
    var k = 1000 / esc, escTxt = "1:" + esc;
    /* VISTA 1 (frontal) + chamadas */
    var xV = x0 + 12, hT = d.titulo(D, x0 + 2, y0, "VISTA 1", escTxt, 1), yV = y0 + hT + 4;
    var v1 = projetar(D, bs, xV, yV, k, "f");
    d.cotaTxt && D.cota(xV, yV + v1.h + 5, xV + v1.w, yV + v1.h + 5, 0, d.cotaTxt(Lm), { desde: [false, false], semExt: true });
    D.cota(xV - 5, yV + v1.h, xV - 5, yV, 0, d.cotaTxt(Hm), { desde: [false, false], semExt: true });
    /* chamadas: a frente (porta/gaveta), o puxador e a ferragem — apontam para dentro da frente; texto na coluna à direita da vista 1 */
    var xL = xV + v1.w + 6, yc = yV + 6;
    var frente = bs.filter(function (q) { return q.z1 >= E.z1 - 0.001 && (q.x1 - q.x0) < Lm - 0.01 || (q.z1 >= E.z1 - 0.001 && (q.y1 - q.y0) > 0.15 && (q.y1 - q.y0) < Hm - 0.02); })[0];
    var matFrente = frente ? frente.mat : txt(mod.chapaFrente), puxTxt = txt(mod.puxador);
    var portas = num(mod.portas, 0), gavetas = num(mod.gavetas, 0), temFrente = portas + gavetas > 0;
    var fx = frente ? xV + ((frente.x0 + frente.x1) / 2 - E.x0) * k : xV + v1.w / 2, fy = frente ? yV + (E.y1 - (frente.y0 + frente.y1) / 2) * k : yV + v1.h / 2;
    var dobr = arr(pj.ferragens).filter(function (f) { return f.id === "dobradica"; })[0], corr = arr(pj.ferragens).filter(function (f) { return /corredi/.test(txt(f.id)); })[0];
    if (temFrente) {
      chamada(D, fx, fy - 4, xL, yc, "FRENTE: " + (matFrente ? matFrente.toUpperCase() : "informe"), matFrente ? null : VERMELHO);
      if (puxTxt && puxTxt !== "nenhum" && puxTxt !== "sem") chamada(D, fx + (frente ? ((frente.x1 - frente.x0) / 2 - 0.05) * k * (txt(mod.abertura).indexOf("esq") >= 0 ? -1 : 1) * -1 : 0), fy + 2, xL, yc + 11, "PUXADOR: " + puxTxt.toUpperCase() + (num(mod.entreFuros, 0) ? " " + Math.round(num(mod.entreFuros, 0)) + " MM" : ""), null);
      else chamada(D, fx, fy + 2, xL, yc + 11, "PUXADOR: informe", VERMELHO);
      chamada(D, fx, fy + 8, xL, yc + 22, "FERRAGEM: " + (dobr ? "DOBRADIÇA CANECO 35 MM" : (corr ? "CORREDIÇA" : "informe")), dobr || corr ? null : VERMELHO);
    } else {
      chamada(D, xV + v1.w / 2, yV + v1.h / 2, xL, yc, "FRENTE: SEM PORTA/GAVETA NESTE MÓDULO", null);
    }
    /* VISTA 2 (lateral direita) e CORTE AA */
    var xS = xL + wLab + 6, hT2 = d.titulo(D, xS - 2, y0, "VISTA 2", escTxt, 2);
    var v2 = projetar(D, bs, xS + 4, yV, k, "l");
    D.cota(xS + 4, yV + v2.h + 5, xS + 4 + v2.w, yV + v2.h + 5, 0, d.cotaTxt(Pm), { desde: [false, false], semExt: true });
    var xC = Math.max(xS + 4 + v2.w + 22, xS + 50), hT3 = d.titulo(D, xC - 6, y0, "CORTE AA", escTxt, 3);
    var v3 = projetar(D, bs, xC, yV, k, "l", { eixo: "l", v: (E.x0 + E.x1) / 2 });
    D.cota(xC, yV + v3.h + 5, xC + v3.w, yV + v3.h + 5, 0, d.cotaTxt(Pm), { desde: [false, false], semExt: true });
    var nv = niveis(bs, E);
    for (i = 0; i + 1 < nv.length; i++) D.cota(xC + v3.w + 4, yV + (E.y1 - nv[i]) * k, xC + v3.w + 4, yV + (E.y1 - nv[i + 1]) * k, 0, d.cotaTxt(nv[i + 1] - nv[i]), { desde: [false, false], semExt: true });
    /* PLANTA BAIXA (cortada a meia altura), embaixo da vista 1 */
    var yP0 = yV + v1.h + 5 + folgaT, hT4 = d.titulo(D, x0 + 2, yP0, "PLANTA BAIXA", escTxt, 4), yP = yP0 + hT4 + 4;
    var pl = projetar(D, bs, xV, yP, k, "p", { eixo: "p", v: (E.y0 + E.y1) / 2 });
    D.cota(xV, yP + pl.h + 5, xV + pl.w, yP + pl.h + 5, 0, d.cotaTxt(Lm), { desde: [false, false], semExt: true });
    D.cota(xV - 5, yP + pl.h, xV - 5, yP, 0, d.cotaTxt(Pm), { desde: [false, false], semExt: true });
    D.texto(xV + pl.w + 4, yP + 4, "CORTE EM H/2 (" + d.cotaTxt((E.y0 + E.y1) / 2) + "); FRENTE PARA BAIXO", T.nota * 0.9);
    D.texto(xV + pl.w + 4, yP + 4 + T.nota * 1.4, "CORTE AA PASSA PELO EIXO DO MÓVEL", T.nota * 0.9);
    /* IMAGEM 3D (direita, em cima) */
    var xR = A.x + wl + 4, wR = A.w - wl - 8, yI = A.y + 2, hI = Math.round(A.h * 0.27);
    var h3 = d.titulo(D, xR, yI, "IMAGEM 3D - " + b.rotulo, "SEM ESCALA", 5), yi = yI + h3 + 2, hF = hI - h3 - 2, foto = null;
    if (F && F.temFoto) {
      var bx = b.m.pts ? GEO().bbox(b.m.pts) : [b.m.x - 1, b.m.z - 1, b.m.x + 1, b.m.z + 1], bb = { x0: bx[0] - 0.4, z0: bx[1] - 0.4, x1: bx[2] + 0.4, z1: bx[3] + 0.4, y0: num(b.m.h0, 0) - 0.05, y1: num(b.m.h1, 2) + 0.3 };
      foto = F.fotoDe("marc-" + b.m.id, F.argsIso(bb, 45));
    }
    if (foto) {
      var wm = Math.min(wR, hF * foto.w / foto.h), hm = wm * foto.h / foto.w;
      D.add('<image data-im="' + foto.key + '" x="' + n(xR) + '" y="' + n(yi) + '" width="' + n(wm) + '" height="' + n(hm) + '" preserveAspectRatio="none" href="' + foto.href + '"/>'); D.ret(xR, yi, wm, hm, "ARQ-FINA");
    } else {
      D.ret(xR, yi, wR, hF, "ARQ-FINA");
      var ph = AP().quebrar("IMAGEM 3D DO MÓVEL: ABRA O MODELO NO BIM PARA GERAR (A FOTO SAI DA PRÓPRIA CENA 3D; NADA É DESENHADO POR FORA)", T.nota, wR - 6), yph = yi + hF / 2 - (ph.length - 1) * T.nota * 0.7;
      ph.forEach(function (ln, k2) { D.texto(xR + wR / 2, yph + k2 * T.nota * 1.4, ln, T.nota, { al: "C", cor: VERMELHO }); });
      avisos.push("Página " + num0 + " (" + b.rotulo + "): a imagem 3D do móvel não saiu — o 3D do BIM não está aberto.");
    }
    /* QUADROS (direita, embaixo): MARCENARIA, LEGENDA DE ACABAMENTO, FERRAGENS */
    var Qd = QD(), yT = yI + hI + 6, informe = { t: "informe", cor: VERMELHO };
    var matCaixa = "", matFundo = "", matRodape = "";
    arr(mj.pecas).forEach(function (p) { if (p.grupo === "caixa" && !matCaixa) matCaixa = txt(p.material); else if (p.grupo === "fundo" && !matFundo) matFundo = txt(p.material); else if (p.grupo === "rodape" && !matRodape) matRodape = txt(p.material); });
    var t1 = Qd.tabela(D, xR, yT, wR, "MARCENARIA", [{ t: "CÓD", f: 0.8, al: "C" }, { t: "LEGENDA", f: 2.6, al: "E" }, { t: "QTD", f: 0.7, al: "C" }, { t: "L x A x P (M)", f: 2, al: "C" }, { t: "AMBIENTE", f: 1.6, al: "E" }],
      [[b.rotulo, txt(b.nome).toUpperCase(), "01", d.cotaTxt(Lm) + " x " + d.cotaTxt(Hm) + " x " + d.cotaTxt(Pm), b.ambiente || informe]]);
    var leg = [["A", "CAIXA", matCaixa ? matCaixa.toUpperCase() : informe, informe]];
    if (matFrente && temFrente) leg.push(["B", "FRENTES", matFrente.toUpperCase(), informe]);
    if (matFundo) leg.push(["C", "FUNDO", matFundo.toUpperCase(), informe]);
    if (matRodape) leg.push(["D", "RODAPÉ", matRodape.toUpperCase(), informe]);
    var t2 = Qd.tabela(D, xR, yT + t1.h + 5, wR, "LEGENDA DE ACABAMENTO", [{ t: "LEG", f: 0.6, al: "C" }, { t: "ELEMENTO", f: 1.4, al: "E" }, { t: "MATERIAL", f: 3, al: "E" }, { t: "LACA / COR", f: 1.6, al: "E" }], leg);
    var fer = arr(pj.ferragens).map(function (f) { return [txt(f.nome).toUpperCase(), { t: String(f.quantidade).replace(".", ","), al: "C" }, txt(f.unidade)]; });
    var t3 = Qd.tabela(D, xR, yT + t1.h + 5 + t2.h + 5, wR, "FERRAGENS", [{ t: "DESCRIÇÃO", f: 5.2, al: "E" }, { t: "QTD", f: 0.8, al: "C" }, { t: "UN", f: 0.5, al: "C" }], fer.length ? fer : [[informe, "", ""]]);
    var yq = yT + t1.h + 5 + t2.h + 5 + t3.h + T.nota * 2.4;
    ["Cotas em metros. Conferir os vãos e as instalações na obra antes de cortar.", "Laca/cor e brilho: o modelo não os carrega; informar antes de liberar a produção.", "Tampo, fundo e peças serradas conforme a lista de corte da marcenaria."].forEach(function (nt) {
      AP().quebrar(nt, T.nota * 0.9, wR).forEach(function (ln) { if (yq < A.y + A.h - 1) { D.texto(xR, yq, ln, T.nota * 0.9); yq += T.nota * 1.4; } });
    });
    arr(pj.avisos).slice(0, 2).forEach(function (s) { AP().quebrar("PENDÊNCIA: " + txt(s), T.nota * 0.9, wR).forEach(function (ln) { if (yq < A.y + A.h - 1) { D.texto(xR, yq, ln, T.nota * 0.9, { cor: VERMELHO }); yq += T.nota * 1.4; } }); });
    avisos.push("Página " + num0 + " (" + b.rotulo + "): laca/cor das peças, local exato do puxador e sentido de abertura não vêm do modelo: ficam como 'informe' ou nota.");
    return { escala: escTxt, niveis: nv.length };
  }

  var ArqCadMarcenaria = { VERSAO: 1, ESCALAS: ESCALAS, moveis: moveis, desenhar: desenhar, caixas: caixas, niveis: niveis };
  global.ArqCadMarcenaria = ArqCadMarcenaria;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqCadMarcenaria;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
