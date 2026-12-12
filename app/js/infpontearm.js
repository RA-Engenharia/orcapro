/* =====================================================================
 * infpontearm.js — NativBIM Infra, INF-14A: ARMADURA da ponte (longarinas, laje, mesoestrutura) + tabela de aço. Motor PURO (ES5, Node-testável, sem DOM).
 * Cálculo de apoio — o engenheiro responsável confere e assina (ART).
 *
 * Entrada = a ponte já resolvida (InfPonte.resolver) e a verificação da parte 2 (InfPonteVer.verificar: seção T, ELU, ELS, fadiga). Saída = POSIÇÕES de barra (N1, N2…),
 * a TABELA DE AÇO (kg líquido por posição e resumo por bitola, sem os 10 % de perda — a perda é um número à parte) e as linhas 3D das barras por nível de detalhe.
 *
 * REAPROVEITA o motor de concreto armado da casa — nada de fórmula nova aqui:
 *   ConcViga (ancoragem lb, decalagem, apoio, MRd, cobrimento), ConcDetalhe (criarPos, tabelaAco, cobrir, decalar, traspasse ℓ0t, ganchos, estribo), ConcDadosCalc (critérios com fonte e página).
 *
 * O QUE ENTRA (e o que NÃO entra)
 *   Longarina    barras positivas por camada (a 1ª até o apoio; as demais cortadas pela cobertura do diagrama decalado, 18.3.2.3.1), estribos por zona (alma + bulbo), pele, porta-estribos.
 *   Laje         faixa de 1 m da verificação: positiva, negativa sobre a longarina, balanço, distribuição (pontilhão de laje: principal longitudinal + distribuição).
 *   Peças sem dimensionamento (encontros, cortinas, alas, travessas, pilares, transversinas): SÓ a armadura MÍNIMA por geometria, marcada como tal. Fundações não são armadas.
 *   ⚠ Barra mais longa que a barra comercial (premissa 12 m, NÃO conferida) é emendada por traspasse (ℓ0t do ConcDetalhe, 100 % na seção — a favor da segurança no peso).
 *   ⚠ Ponte mista (longarina de aço): a armadura é só a da laje; a longarina de aço não é verificada nem detalhada aqui.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function V() { return dep("ConcViga", "./concviga.js"); }
  function CDet() { return dep("ConcDetalhe", "./concdetalhe.js"); }
  function CDad() { return dep("ConcDadosCalc", "./concdadoscalc.js"); }
  function DD() { return dep("InfPonteDados", "./infpontedados.js"); }
  function VER() { return dep("InfPonteVer", "./infpontever.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function cv(k, d) { var X = CDad(); return X ? X.v(k, d) : d; }
  function aBarra(phiMm) { return Math.PI * (phiMm / 10) * (phiMm / 10) / 4; }
  function fmt(v, n) { return fin(v) ? (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toString().replace(".", ",") : "—"; }
  var ROTULO = "Cálculo de apoio — o engenheiro responsável confere e assina (ART)";
  var BITOLAS = [6.3, 8, 10, 12.5, 16, 20, 25, 32];

  /* comprimento de barra com emendas por traspasse; devolve { cm (total com emendas), nEmendas, l0t } */
  function comEmenda(Lcm, phi, mat, barraM, avisos) {
    var D = CDet(), bc = barraM * 100;
    if (Lcm <= bc + 1e-9) return { cm: Lcm, nEmendas: 0, l0t: 0 };
    var t = D.traspasseTracionada(phi, mat, 100, { aderencia: "boa", camadas: 1 }), l0 = t.l0t != null ? t.l0t : (t.valor || 0);
    if (t.avisos && t.avisos.length) t.avisos.forEach(function (a) { if (avisos.indexOf(a) < 0) avisos.push(a); });
    var n = Math.ceil((Lcm - l0) / (bc - l0)) - 1; if (n < 1) n = 1;
    return { cm: Lcm + n * l0, nEmendas: n, l0t: l0 };
  }
  /* 9.4.2.5: α = 0,7 com gancho SÓ se o cobrimento no plano normal ao do gancho ≥ 3φ; senão α = 1,0 (sem o benefício do gancho no ℓb,nec) */
  function alfaGancho(phiMm, cobNormalCm) { var cobMin = 3 * phiMm / 10; return { alfa07: cobNormalCm + 1e-9 >= cobMin, cobMin: cobMin }; }
  function bitolaPara(As1m, sMaxCm, lista, sMinCm) {   /* s múltiplo de 2,5 cm */
    var i, phi, s;
    for (i = 0; i < lista.length; i++) { phi = lista[i]; s = Math.floor(Math.min(100 * aBarra(phi) / As1m, sMaxCm) / 2.5) * 2.5; if (s >= (sMinCm || 7.5)) return { phi: phi, s: s, AsEf: 100 * aBarra(phi) / s }; }
    return null;
  }

  /* ---------------------------------------------------------------- LONGARINA ---------------------------------------------------------------- */
  function armarLongarina(vv, vao, G, P, mat, prm, ctx) {
    var Vx = V(), D = CDet(), pos = ctx.pos, nL = G.n, bw = vv.secao.bw, bi = vv.secao.bi, h = vv.secao.h, cob = vv.secao.cob, Lv = vao.Lv, Lt = vv.Lt, ex = Math.max(0, (Lv - Lt) / 2), el = "Longarina (vão " + vv.n + ")";
    var bar = vv.barras, fx = vv.flexao, env = vv.env, phi = bar.phi, A1 = aBarra(phi), N = env.x.length, i;
    var geo = { v: vv.n, n: nL, Lv: Lv, Lt: Lt, ex: ex, bi: bi, bw: bw, h: h, hL: G.hL, hV: P.viga.h, cob: cob, ti: P.viga.ti * 100, camadas: [], estribos: [], pele: null, portaEstribo: null };
    var al = 0; vv.cisalhamento.zonas.forEach(function (z) { if (z.al != null && z.al > al) al = z.al; }); if (!(al > 0)) al = fx.d;
    var lb = Vx.ancoragemBasica(phi, mat, { aderencia: "boa" }).lb;
    var xcm = env.x.map(function (x) { return x * 100; }), Mcm = env.Msd.map(function (m) { return m * 100; });
    var curva = D.curva(xcm, Mcm, Lt * 100), dec = D.decalar(curva, al);
    var sec = { bw: bw, h: h, d: fx.d, dl: fx.dl, bf: vv.secao.bf, hf: vv.secao.hf };
    var Mrd = function (k) { return Vx.resistente(sec, k * A1, 0, mat).Mrd; };
    var cob2 = D.cobrir(dec, bar.camadas.slice(), Mrd, phi, lb, false);
    /* apoio: As a ancorar (18.3.2.4) e o que cabe entre o eixo do aparelho e a ponta da viga */
    var Vap = Math.max(vv.cisalhamento.zonas[0] ? vv.cisalhamento.zonas[0].Vsd : 0, vv.cisalhamento.zonas[vv.cisalhamento.zonas.length - 1] ? vv.cisalhamento.zonas[vv.cisalhamento.zonas.length - 1].Vsd : 0);
    var ap = Vx.apoio(Vap, al, fx.d, bar.AsEf, 0, fx.Md * 100, mat, {}), As1 = bar.camadas[0] * A1;
    var zc0 = vv.cisalhamento.zonas[0], ga = alfaGancho(phi, cob + (zc0 && zc0.phi ? zc0.phi / 10 : 0)), anc = Vx.ancoragemNecessaria(phi, mat, Math.min(ap.As, As1), As1, { aderencia: "boa", gancho: ga.alfa07 }), need = Vx.lbApoioExtremo(anc.lbNec, phi).valor, disp = (ex + (P.apoio.a || 0) / 2) * 100 - cob;   /* da face interna do aparelho (lado do vão) até a ponta da viga */
    var apoioOk = disp + 1e-9 >= need;
    if (As1 + 1e-9 < ap.As) ctx.avisos.push(el + ": a 1ª camada (" + fmt(As1, 1) + " cm²) é menor que a armadura a ancorar no apoio (" + fmt(ap.As, 1) + " cm², 18.3.2.4): leve mais barras ao apoio.");
    if (!apoioOk) ctx.anc.push({ n: vv.n, disp: disp, need: need, alfa: anc.alfa, cob3phi: ga.cobMin });   /* uma pendência por grupo de vãos iguais (ver armar) */
    var gancho = D.ganchoTracao(phi, 90, {}), ghosts = [90, 90];
    bar.camadas.forEach(function (n, k) {
      var L, ini, fim, g = cob2[k];
      if (k === 0) { ini = -ex * 100 + cob; fim = (Lt + ex) * 100 - cob; }
      else if (g && !g.semNecessidade && g.ini != null) { ini = Math.max(-ex * 100 + cob, g.ini); fim = Math.min((Lt + ex) * 100 - cob, g.fim); }
      else { ini = null; }
      if (ini == null) { ctx.avisos.push(el + ": a camada " + (k + 1) + " não é necessária pela cobertura do diagrama (as barras foram mantidas por exigência de espaçamento/escolha de barras)."); ini = 0.25 * Lt * 100; fim = 0.75 * Lt * 100; }
      L = fim - ini; var Lh = L + (k === 0 ? 2 * gancho : 0), em = comEmenda(Lh, phi, mat, ctx.barraM, ctx.avisos);
      var p = D.criarPos(pos, { elemento: el, tipo: "positiva", nome: "Positiva, camada " + (k + 1), phi: phi, qtd: n * nL, comprimentoCm: em.cm, ganchos: k === 0 ? ghosts : [], trecho: [ini / 100, fim / 100],
        criterios: ["ancoragemCoef", "traspasseAlfa0tPct"], obs: (k === 0 ? "vai até as pontas da viga com gancho 90° (" + fmt(gancho, 1) + " cm)" : "cortada pela cobertura do diagrama decalado (a = " + fmt(al, 1) + " cm; ℓb = " + fmt(lb, 1) + " cm; 18.3.2.3.1)") + (em.nEmendas ? "; " + em.nEmendas + " emenda(s) por traspasse ℓ0t = " + fmt(em.l0t, 1) + " cm (barra comercial " + ctx.barraM + " m, NÃO conferida)" : "") });
      p.grupoAco = "longarina"; p.geo = { kind: "long", v: vv.n, camada: k, nBars: n, ini: ini / 100, fim: fim / 100 }; geo.camadas.push({ n: n, ini: ini / 100, fim: fim / 100, k: k });
    });
    /* estribos por zona: alma (bw × h) e bulbo (bi × ti) — comprimento simplificado pelos retângulos (a forma real segue o perfil I: conferir no detalhe) */
    var zs = vv.cisalhamento.zonas, ultima = zs.length - 1;
    zs.forEach(function (z, iz) {
      var a0 = (iz === 0 ? -ex : z.x0) * 100, a1 = (iz === ultima ? Lt + ex : z.x1) * 100, nEst = Math.max(1, Math.ceil((a1 - a0) / z.s) + (iz === ultima ? 1 : 0)), nPe = z.pernas === 4 ? 2 : 1;
      var cA = D.comprimentoEstribo(bw, h, cob, z.phi), cB = D.comprimentoEstribo(bi, P.viga.ti * 100 + 2, cob, z.phi);
      var pA = D.criarPos(pos, { elemento: el, tipo: "estribo", nome: "Estribo da alma, zona " + z.zona, phi: z.phi, qtd: nEst * nPe * nL, comprimentoCm: cA, ganchos: [135, 135], trecho: [a0 / 100, a1 / 100], s: z.s, zonas: [z.zona],
        criterios: ["estriboGanchoPhi"], obs: z.pernas + " ramos, φ" + fmt(z.phi, 1) + " c/" + fmt(z.s, 1) + " cm" + (z.governa === "fadiga" ? " (governa a fadiga, 23.5.3)" : "") });
      pA.grupoAco = "longarina"; pA.geo = { kind: "estribo", v: vv.n, a0: a0 / 100, a1: a1 / 100, s: z.s / 100, parte: "alma" };
      var pB = D.criarPos(pos, { elemento: el, tipo: "estribo", nome: "Estribo do bulbo, zona " + z.zona, phi: z.phi, qtd: nEst * nL, comprimentoCm: cB, ganchos: [135, 135], trecho: [a0 / 100, a1 / 100], s: z.s, zonas: [z.zona],
        criterios: ["estriboGanchoPhi"], obs: "fecha as barras do bulbo (bi × ti), mesmo espaçamento do estribo da alma" });
      pB.grupoAco = "longarina"; pB.geo = { kind: "estribo", v: vv.n, a0: a0 / 100, a1: a1 / 100, s: z.s / 100, parte: "bulbo" };
      geo.estribos.push({ a0: a0 / 100, a1: a1 / 100, s: z.s / 100, phi: z.phi });
    });
    /* pele (h > 60 cm) e porta-estribos */
    if (vv.pele && vv.pele.necessaria) {
      var nP = vv.pele.nPorFace * 2, em2 = comEmenda((Lt + 2 * ex) * 100 - 2 * cob, vv.pele.phi, mat, ctx.barraM, ctx.avisos);
      var pp = D.criarPos(pos, { elemento: el, tipo: "pele", nome: "Pele (2 faces)", phi: vv.pele.phi, qtd: nP * nL, comprimentoCm: em2.cm, ganchos: [], trecho: [-ex, Lt + ex], s: vv.pele.s, criterios: ["taxaMinAbsolutaFlexao"], obs: vv.pele.nPorFace + " barras por face, s ≤ " + fmt(vv.pele.s, 1) + " cm (17.3.5.2.3)" + (em2.nEmendas ? "; " + em2.nEmendas + " emenda(s)" : "") });
      pp.grupoAco = "longarina"; pp.geo = { kind: "pele", v: vv.n, nPorFace: vv.pele.nPorFace }; geo.pele = { nPorFace: vv.pele.nPorFace };
    }
    var phiEst = zs.reduce(function (m, z) { return Math.max(m, z.phi); }, 6.3), phiPE = BITOLAS.filter(function (b) { return b >= Math.max(cv("portaEstriboPhiMinMm", 6.3), phiEst) - 1e-9; })[0] || 8, em3 = comEmenda((Lt + 2 * ex) * 100 - 2 * cob, phiPE, mat, ctx.barraM, ctx.avisos);
    var pe = D.criarPos(pos, { elemento: el, tipo: "porta-estribo", nome: "Porta-estribos (superior)", phi: phiPE, qtd: 2 * nL, comprimentoCm: em3.cm, ganchos: [], trecho: [-ex, Lt + ex], criterios: ["portaEstriboNumero"], obs: "2 barras nos cantos superiores, φ ≥ φ do estribo (18.3.3.2)" + (em3.nEmendas ? "; " + em3.nEmendas + " emenda(s)" : "") });
    pe.grupoAco = "longarina"; pe.geo = { kind: "porta", v: vv.n }; geo.portaEstribo = { phi: phiPE };
    return { geo: geo, apoio: { disp: disp, need: need, ok: apoioOk, AsApoio: ap.As, As1: As1, lb: lb, al: al }, cobertura: cob2.map(function (g) { return { grupo: g.grupo, n: g.n, ini: g.ini, fim: g.fim, semNecessidade: !!g.semNecessidade }; }) };
  }

  /* ---------------------------------------------------------------- LAJE ---------------------------------------------------------------- */
  function armarLaje(ver, el, mat, ctx) {
    var D = CDet(), Vx = V(), G = el._g.G, P = el._g.P, L = ver.laje, tipo = el.op.tipo, out = { geo: [] }, pos = ctx.pos, n = G.n, i;
    if (!L) return out;
    var Lvtot = el._g.vaos.reduce(function (t, v) { return t + v.Lv; }, 0), cob = L.cob;
    function barraT(nome, f, compCm, qtdTotal, obs, dir, geo) {   /* f = { phi, s } ; compCm sem emenda */
      var em = comEmenda(compCm, f.phi, mat, ctx.barraM, ctx.avisos);
      var p = D.criarPos(pos, { elemento: "Laje do tabuleiro", tipo: "laje", nome: nome, phi: f.phi, qtd: qtdTotal, comprimentoCm: em.cm, ganchos: [], s: f.s, dir: dir, criterios: ["lajeEspacamentoMaxCm"], obs: obs + (em.nEmendas ? "; " + em.nEmendas + " emenda(s) ℓ0t = " + fmt(em.l0t, 1) + " cm" : "") });
      p.grupoAco = "laje"; p.geo = geo; return p;
    }
    var lbL = function (phi) { return Vx.ancoragemBasica(phi, mat, { aderencia: "boa" }).lb; };
    if (tipo === "laje") {
      var pr = L.principal; if (!pr || !pr.ok) return out;
      var nLin = Math.floor(G.B * 100 / pr.s) + 1;
      barraT("Principal longitudinal (laje maciça)", pr, Lvtot * 100 - 2 * cob, nLin, "faixa de 1 m: φ" + fmt(pr.phi, 1) + " c/" + fmt(pr.s, 1) + " cm, média pela largura (aviso do pontilhão de laje)", "L", { kind: "laje-long", sub: "principal", s: pr.s / 100, phi: pr.phi });
      var phiD = bitolaPara(L.distribuicao.AsMin, L.distribuicao.s, [8, 10, 12.5], 7.5) || { phi: 10, s: 20 };
      barraT("Distribuição transversal (laje maciça)", phiD, G.B * 100 - 2 * cob, Math.floor(Lvtot * 100 / phiD.s) + 1, "As,dist ≥ " + fmt(L.distribuicao.AsMin, 2) + " cm²/m", "T", { kind: "laje-transv", sub: "dist", s: phiD.s / 100, phi: phiD.phi });
      return out;
    }
    var esp = G.esp, tw = P.viga.tw, vaoL = L.vao, apL = L.apoio, bal = L.balanco, nPain = n - 1, lef = L.painel ? L.painel.lef : esp - tw;
    var ok = vaoL && vaoL.ok && apL && apL.ok && bal && bal.ok;
    if (!ok) { ctx.pendencias.push("Laje do tabuleiro não fecha na verificação: sem posições de armadura da laje até o ajuste (veja a verificação)."); return out; }
    var nLinhas = function (f) { return Math.floor(Lvtot * 100 / f.s) + 1; };
    barraT("Positiva transversal (vão da laje entre longarinas)", vaoL, (esp - tw) * 100 + 2 * lbL(vaoL.phi), nLinhas(vaoL) * nPain, "φ" + fmt(vaoL.phi, 1) + " c/" + fmt(vaoL.s, 1) + " cm por painel; ancora ℓb em cada longarina", "T", { kind: "laje-transv", sub: "pos", s: vaoL.s / 100, phi: vaoL.phi, painel: true });
    barraT("Negativa transversal (sobre as longarinas)", apL, tw * 100 + 2 * (0.25 * lef * 100 + 0), nLinhas(apL) * n, "φ" + fmt(apL.phi, 1) + " c/" + fmt(apL.s, 1) + " cm; cada lado 0,25·ℓef (regra prática, NÃO conferida na norma)", "T", { kind: "laje-transv", sub: "neg", s: apL.s / 100, phi: apL.phi, sobreLong: true });
    var Lb = bal.L || (G.xs[0] - G.xL);
    barraT("Balanço (2 bordas)", bal, (Lb * 100 - cob) + lbL(bal.phi) + 0.25 * lef * 100 * 0, nLinhas(bal) * 2, "φ" + fmt(bal.phi, 1) + " c/" + fmt(bal.s, 1) + " cm do engaste até a borda + ℓb para dentro do painel", "T", { kind: "laje-transv", sub: "bal", s: bal.s / 100, phi: bal.phi, borda: true });
    var phiD2 = bitolaPara(L.distribuicao.AsMin, L.distribuicao.s, [8, 10, 12.5], 7.5) || { phi: 10, s: 20 };
    barraT("Distribuição longitudinal (2 faces)", phiD2, Lvtot * 100 - 2 * cob, 2 * (Math.floor(G.B * 100 / phiD2.s) + 1), "As,dist ≥ " + fmt(L.distribuicao.AsMin, 2) + " cm²/m, s ≤ " + L.distribuicao.s + " cm (lajeEspacamentoMaxSecundariaCm)", "L", { kind: "laje-long", sub: "dist", s: phiD2.s / 100, phi: phiD2.phi });
    return out;
  }

  /* ---------------------------------------------------------------- PEÇAS SÓ COM ARMADURA MÍNIMA ---------------------------------------------------------------- */
  function parede(nome, espCm, altCm, larCm, qtdPecas, ctx, mat, geo) {   /* 0,15 % de Ac, metade em cada face, nas duas direções */
    var D = CDet(), tx = cv("taxaMinAbsolutaFlexao", 0.0015), AsFace = tx * espCm * 100 / 2, f = bitolaPara(AsFace, 20, [8, 10, 12.5, 16], 10) || { phi: 12.5, s: 10 };
    var nV = Math.floor(larCm / f.s) + 1, nH = Math.floor(altCm / f.s) + 1;
    var p1 = D.criarPos(ctx.pos, { elemento: nome, tipo: "mínima", nome: "Vertical (2 faces)", phi: f.phi, qtd: 2 * nV * qtdPecas, comprimentoCm: altCm, ganchos: [], s: f.s, criterios: ["taxaMinAbsolutaFlexao"], obs: "ARMADURA MÍNIMA por geometria (0,15 % Ac, premissa NÃO dimensionada): φ" + fmt(f.phi, 1) + " c/" + fmt(f.s, 1) });
    var p2 = D.criarPos(ctx.pos, { elemento: nome, tipo: "mínima", nome: "Horizontal (2 faces)", phi: f.phi, qtd: 2 * nH * qtdPecas, comprimentoCm: larCm, ganchos: [], s: f.s, criterios: ["taxaMinAbsolutaFlexao"], obs: "ARMADURA MÍNIMA por geometria (0,15 % Ac, premissa NÃO dimensionada)" });
    p1.grupoAco = p2.grupoAco = "meso"; p1.geo = p2.geo = geo || null;
  }
  function viga(nome, bCm, hCm, compCm, qtdPecas, ctx, mat, geo) {
    var D = CDet(), Vx = V(), tx = cv("taxaMinAbsolutaFlexao", 0.0015), As = tx * bCm * hCm, phi = 12.5, n = Math.max(2, Math.ceil(As / aBarra(phi)));
    var em = comEmenda(compCm, phi, mat, ctx.barraM, ctx.avisos);
    var p1 = D.criarPos(ctx.pos, { elemento: nome, tipo: "mínima", nome: "Longitudinal inferior e superior", phi: phi, qtd: 2 * n * qtdPecas, comprimentoCm: em.cm, ganchos: [], criterios: ["taxaMinAbsolutaFlexao"], obs: "ARMADURA MÍNIMA (0,15 % Ac nas duas faces; NÃO dimensionada)" });
    var sEst = Math.min(20, 0.6 * (hCm - 5)), nEst = Math.floor(compCm / sEst) + 1;
    var p2 = D.criarPos(ctx.pos, { elemento: nome, tipo: "estribo", nome: "Estribo mínimo", phi: 8, qtd: nEst * qtdPecas, comprimentoCm: D.comprimentoEstribo(bCm, hCm, 4, 8), ganchos: [135, 135], s: sEst, criterios: ["estriboGanchoPhi"], obs: "φ8 c/" + fmt(sEst, 1) + " cm (mínimo geométrico; NÃO dimensionado)" });
    p1.grupoAco = p2.grupoAco = "meso"; p1.geo = p2.geo = geo || null;
  }
  function pilarMin(el, ctx, mat) {
    var D = CDet(), P = el._g.P, pi = P.pilar, tx = cv("pilarAsMinTaxa", 0.004), circ = pi.forma === "circular", Dcm = pi.D * 100, Ac = circ ? Math.PI * Dcm * Dcm / 4 : Dcm * Dcm, As = tx * Ac;
    var phiList = [12.5, 16, 20, 25], phi = 16, n = 0, i, nmin = circ ? 6 : 4;
    for (i = 0; i < phiList.length; i++) { phi = phiList[i]; n = Math.max(nmin, Math.ceil(As / aBarra(phi))); if (n <= (circ ? Math.PI * (Dcm - 10) / 8 : 4 * (Dcm - 10) / 8)) break; }
    var phiE = Math.max(cv("pilarEstriboPhiMinMm", 5), phi * cv("pilarEstriboPhiFracao", 0.25)), phiEb = BITOLAS.filter(function (b) { return b >= phiE - 1e-9; })[0] || 8;
    var sE = Math.min(cv("pilarEstriboSmaxMm", 200) / 10, cv("pilarEstriboSmaxPhiCA50", 12) * phi / 10, Dcm), sEf = Math.floor(sE / 2.5) * 2.5;
    el._g.apoios.forEach(function (a) {
      if (a.tipo !== "pilar") return;
      var hP = a.hPilar != null ? a.hPilar * 100 : 0; if (!(hP > 0)) return;
      var nm = "Pilar (eixo " + (a.k + 1) + ")", np = pi.nPil, Lbarra = hP + 100 * (pi.embut || 0), em = comEmenda(Lbarra + 40 * phi / 10, phi, mat, ctx.barraM, ctx.avisos);
      var p1 = D.criarPos(ctx.pos, { elemento: nm, tipo: "mínima", nome: "Longitudinal", phi: phi, qtd: n * np, comprimentoCm: em.cm, ganchos: [], criterios: ["pilarAsMinTaxa"], obs: "ARMADURA MÍNIMA 0,4 % Ac (17.3.5.3.1) — o pilar NÃO foi dimensionado à flexo-compressão" + (em.nEmendas ? "; " + em.nEmendas + " emenda(s)" : "") });
      var perim = circ ? Math.PI * (Dcm - 2 * 4.0) : 4 * (Dcm - 8), nE = Math.floor(hP / sEf) + 1;
      var p2 = D.criarPos(ctx.pos, { elemento: nm, tipo: "estribo", nome: "Estribo", phi: phiEb, qtd: nE * np, comprimentoCm: perim + 2 * D.ganchoEstribo(phiEb, 135), ganchos: [135, 135], s: sEf, criterios: ["pilarEstriboSmaxMm"], obs: "φ" + fmt(phiEb, 1) + " c/" + fmt(sEf, 1) + " cm (18.4.3)" });
      p1.grupoAco = p2.grupoAco = "meso"; p1.geo = p2.geo = { kind: "pilar", k: a.k, D: Dcm, n: n, phi: phi, circ: circ };
    });
  }
  function armarMeso(el, mat, ctx) {
    var G = el._g.G, P = el._g.P, enc = P.encontro, B = G.B * 100;
    el._g.apoios.forEach(function (a) {
      if (a.tipo === "encontro") {
        var h = a.base != null ? (a.capTopo - a.base) * 100 : 0, hC = Math.max(0, (a.yGreide - G.ePav - a.capTopo) * 100);
        if (h > 0) parede("Encontro " + (a.k === 0 ? "inicial" : "final") + ": parede frontal", enc.bT * 100, h, B, 1, ctx, mat, { kind: "parede", k: a.k });
        if (hC > 5) parede("Encontro " + (a.k === 0 ? "inicial" : "final") + ": cortina", enc.eCortina * 100, hC, B, 1, ctx, mat, { kind: "cortina", k: a.k });
        if (h > 0) parede("Encontro " + (a.k === 0 ? "inicial" : "final") + ": alas", enc.alaEsp * 100, h * 0.8, enc.alaComp * 100, 2, ctx, mat, { kind: "ala", k: a.k });
        viga("Encontro " + (a.k === 0 ? "inicial" : "final") + ": laje de transição", enc.ltr * 100 / 4, enc.eTr * 100, enc.ltr * 100, Math.floor(B / 25), ctx, mat, null);
      } else if (a.travessa) { viga("Travessa do eixo " + (a.k + 1), P.pilar.bT * 100, P.pilar.hT * 100, a.travessa.B * 100, 1, ctx, mat, { kind: "travessa", k: a.k }); }
    });
    pilarMin(el, ctx, mat);
    if (el.op.tipo !== "laje") {
      var nTv = 2 + P.secao.nTransvInter, nVaos = el._g.vaos.length;
      viga("Transversinas", P.secao.transvB * 100, P.secao.transvH * 100, (G.esp - P.viga.tw) * 100 + 40, (G.n - 1) * nTv * nVaos, ctx, mat, { kind: "transversina" });
    }
  }

  /* ---------------------------------------------------------------- orquestração ---------------------------------------------------------------- */
  function armar(el, opc) {
    opc = opc || {};
    var Vr = VER(), Vx = V(), D = CDet(), Dd = DD();
    var out = { ok: false, rotulo: ROTULO, posicoes: [], avisos: [], pendencias: [], fontes: [], longarinas: [], tabela: null, porGrupo: {}, totalKg: 0 };
    if (!el || !el._g || !Vr || !Vx || !D) { out.motivo = "Sem ponte resolvida ou sem o motor de concreto armado."; return out; }
    var ver = opc.verificacao || Vr.verificar(el); out.verificacao = ver;
    if (!ver || !ver.mat) { out.motivo = (ver && ver.motivo) || "Verificação (14C) sem resultado."; return out; }
    var prm = ver.premissas, mat = Vx.material(prm.fck, prm.fyk, {}), G = el._g.G, P = el._g.P, barraM = (opc.barraComercialM > 0 ? opc.barraComercialM : Dd.ARM_PREMISSAS.barraComercialM.valor);
    var ctx = { pos: out.posicoes, avisos: out.avisos, pendencias: out.pendencias, barraM: barraM, anc: [] };
    if (el.op.tipo === "vigas") {
      ver.vaos.forEach(function (vv, iv) {
        if (!vv.ok && !vv.barras) { out.pendencias.push("Vão " + vv.n + ": sem armadura da longarina (verificação não fecha: " + (vv.motivo || "veja a verificação") + ")."); return; }
        try { var r = armarLongarina(vv, el._g.vaos[iv], G, P, mat, prm, ctx); out.longarinas.push(r); } catch (e) { out.pendencias.push("Vão " + vv.n + ": falha ao detalhar a longarina (" + (e && e.message) + ")."); }
      });
    } else if (el.op.tipo === "mista") {
      out.pendencias.push("Ponte mista: a longarina de aço não é verificada nem detalhada aqui; só a armadura da laje e das peças de concreto entra na tabela.");
    }
/* ancoragem no apoio: vãos com o mesmo disponível/necessário viram UMA pendência (3 vãos iguais não repetem o texto) */    var gr = {}; ctx.anc.forEach(function (a) { var k = fmt(a.disp, 1) + "|" + fmt(a.need, 1) + "|" + a.alfa; (gr[k] = gr[k] || { disp: a.disp, need: a.need, alfa: a.alfa, vaos: [] }).vaos.push(a.n); });    Object.keys(gr).forEach(function (k) { var q = gr[k]; out.pendencias.push((q.vaos.length > 1 ? "Longarinas dos vãos " : "Longarina do vão ") + q.vaos.join(", ") + ": ancoragem no apoio NÃO cabe só no balanço da viga além do aparelho (disponível " + fmt(q.disp, 1) + " cm da face interna do aparelho à ponta; necessário " + fmt(q.need, 1) + " cm com gancho, 18.3.2.4.1, α = " + fmt(q.alfa, 1) + (q.alfa > 0.99 ? ": cobrimento normal ao gancho menor que 3φ, 9.4.2.5" : "") + "): aumente a ponta da viga além do eixo do aparelho, use laço/gancho em U ou barra soldada — não resolvido automaticamente."); });
    armarLaje(ver, el, mat, ctx);
    armarMeso(el, mat, ctx);
    out.tabela = D.tabelaAco(out.posicoes);
    out.posicoes.forEach(function (p) { var g = p.grupoAco || "outros"; out.porGrupo[g] = (out.porGrupo[g] || 0) + p.kg; out.totalKg += p.kg; });
    out.totalKg = r2(out.totalKg); out.totalKgComPerda = r2(out.totalKg * (1 + out.tabela.perda));
    if (!ver.ok) out.pendencias.push("A VERIFICAÇÃO REPROVA: a armadura abaixo é só o detalhamento do que o motor tentou; o aço NÃO entra no quantitativo (fica pendente) até a seção fechar.");
    out.pendencias.push("Encontros, cortinas, alas, travessas, pilares e transversinas levam SÓ a armadura mínima por geometria (não dimensionados: empuxo, flexo-compressão, punção); fundações (blocos, sapatas, estacas) NÃO são armadas.");
    out.pendencias.push("Ordem das emendas, escalonamento e posição dos pontos de dobra são do projetista: o motor soma o traspasse para o peso, mas não desenha a posição das luvas/emendas.");
    out.avisos = out.avisos.filter(function (a, i, v) { return v.indexOf(a) === i; });
    out.pendencias = out.pendencias.filter(function (a, i, v) { return v.indexOf(a) === i; });
    out.fontes = [{ item: "Ancoragem, traspasse, decalagem, ganchos, estribos e tabela de aço", fonte: "motor ConcDetalhe/ConcViga da casa, critérios de js/concdadoscalc.js com fonte e página (NBR 6118:2023, conferida em 14/11/2026)" },
      { item: "Massa linear do aço", fonte: "φ²·0,006165 kg/m (NBR 7480; Tabela A-3 do Bastos)" }, { item: "Barra comercial 12 m", fonte: "premissa do projetista — NÃO conferida" }];
    out.ok = !!ver.ok && out.longarinas.every(function (r) { return r.apoio.ok; });
    return out;
  }

  /* aplica a armadura ao resolvido: troca a linha "Aço das armaduras" (pendente da parte 1) pelo total líquido; o resto do quantitativo não muda */
  function aplicar(el, opc) {
    if (!el || !el.quantitativos) return null;
    var r; try { r = armar(el, opc); } catch (e) { return null; }
    el.armadura = r;
    var pecas = el.quantitativos.pecas, i, linha = null;
    for (i = 0; i < pecas.length; i++) if (pecas[i].grupo === "aco" && /Aço das armaduras/.test(pecas[i].item)) linha = pecas[i];
    if (linha && r && r.posicoes.length && r.verificacao && r.verificacao.ok) {
      linha.quantidade = r3(r.totalKg); linha.pendente = false; linha.status = "pendente";   /* status = código SINAPI/SICRO ainda pendente (nunca inventado) */
      linha.nota = "Aço LÍQUIDO da tabela de aço (sem perda; + " + fmt(r.tabela.perda * 100, 0) + " % de perda = " + fmt(r.totalKgComPerda, 0) + " kg). Armadura mínima por geometria nas peças não dimensionadas (encontros, cortinas, alas, travessas, pilares, transversinas)." + (el.op.tipo === "mista" ? " Ponte mista: sem o aço das longarinas." : "");
      linha.item = "Aço das armaduras CA-50/CA-60 (tabela de aço, líquido)";
    }
    if (linha && r && r.verificacao && !r.verificacao.ok) { linha.pendente = true; linha.nota = "Aço PENDENTE: a verificação (ELU/ELS/fadiga) reprova; a armadura detalhada não vale até a seção fechar (ver avisos da verificação)."; }
    return r;
  }

  /* ---------------------------------------------------------------- 3D das barras (linhas, nunca sólidos) ---------------------------------------------------------------- */
  /* nivel 0 = nada; 1 = barras longitudinais da longarina + laje (1 linha representativa por posição); 2 = tudo (estribos, pele, laje completa), com teto de segmentos. ⚠ No 3D os estribos são AMOSTRADOS a cada 0,30 m no mínimo (opc.passoEstribo): a quantidade real está na tabela de aço, o desenho só precisa ser legível */
  function linhas3d(el, arm, nivel, opc) {
    opc = opc || {}; var out = { linhas: [], truncado: false, segmentos: 0 }; if (!el || !arm || !(nivel >= 1)) return out;
    var g = el._g, G = g.G, T = g.T, P = g.P, tope = opc.maxSegmentos || 60000, vaos = g.vaos, geoL = arm.longarinas || [];
    function add(nome, grupo, v, i, pts) { if (out.segmentos + pts.length - 1 > tope) { out.truncado = true; return; } out.segmentos += pts.length - 1; out.linhas.push({ nome: nome, grupo: grupo, v: v, i: i, pts: pts }); }
    function ponto(s, off, h) { return T.ponto(s, off, h); }
    geoL.forEach(function (r) {
      var gl = r.geo, vao = vaos[gl.v - 1], s0 = vao.s0, hLtopo, cobM = gl.cob / 100;
      G.xs.forEach(function (x, i0) {
        var yB = G.hLajeTopo(x) - gl.hL - gl.hV;   /* fundo da viga (relativo ao greide) */
        gl.camadas.forEach(function (c) {
          var phi = arm.posicoes.filter(function (p) { return p.geo && p.geo.kind === "long" && p.geo.v === gl.v && p.geo.camada === c.k; })[0]; var ph = phi ? phi.phi / 1000 : 0.02;
          var avail = gl.bi / 100 - 2 * (cobM + 0.01) - ph, nb = c.n, sp = nb > 1 ? avail / (nb - 1) : 0, j;
          var yb = yB + cobM + 0.008 + ph / 2 + c.k * (ph + 0.032);
          var sA = s0 + gl.ex + c.ini, sB = s0 + gl.ex + c.fim, sA2 = s0 + (c.ini + gl.ex), sB2 = s0 + (c.fim + gl.ex);
          for (j = 0; j < nb; j++) { var off = x - avail / 2 + j * sp; if (nb === 1) off = x; add("Longarina " + (i0 + 1) + " vão " + gl.v + " N" + (phi ? phi.id.slice(1) : "") + " camada " + (c.k + 1), "armadura", gl.v, i0 + 1, [ponto(sA2, off, yb), ponto(sB2, off, yb)]); if (nivel === 1 && j >= 1 && nb > 2 && j < nb - 1) { /* nível 1: só as barras de canto de cada camada */ } }
        });
        if (nivel >= 2) {
          gl.estribos.forEach(function (z) {
            var s, hI = yB + cobM, hS = yB + (gl.hV + gl.hL) - cobM, wA = P.viga.tw / 2 - cobM;
            for (s = z.a0; s <= z.a1 + 1e-9; s += Math.max(z.s, opc.passoEstribo || 0.3)) { var sa = s0 + gl.ex + s; add("Estribo", "armadura", gl.v, i0 + 1, [ponto(sa, x - wA, hI + (gl.ti / 100)), ponto(sa, x - wA, hS), ponto(sa, x + wA, hS), ponto(sa, x + wA, hI + (gl.ti / 100)), ponto(sa, x - wA, hI + (gl.ti / 100))]); }
          });
          if (gl.pele) { var e; for (e = 0; e < gl.pele.nPorFace; e++) { var yh = yB + gl.ti / 100 + 0.1 + e * ((gl.hV - gl.ti / 100 - 0.2) / Math.max(1, gl.pele.nPorFace)); [-1, 1].forEach(function (lado) { add("Pele", "armadura", gl.v, i0 + 1, [ponto(s0 + gl.ex - gl.ex, x + lado * (P.viga.tw / 2 - cobM), yh), ponto(s0 + gl.ex + gl.Lt + gl.ex, x + lado * (P.viga.tw / 2 - cobM), yh)]); }); } }
        }
      });
    });
    /* laje: 1 linha por posição em nível 1; todas as barras em nível 2 */
    arm.posicoes.filter(function (p) { return p.geo && (p.geo.kind === "laje-transv" || p.geo.kind === "laje-long"); }).forEach(function (p) {
      var kind = p.geo, hLajeMid = (G.hLajeTopo(0) - G.hL / 2);
      vaos.forEach(function (v) {
        if (kind.kind === "laje-long") {
          var ys = hLajeMid + (kind.sub === "dist" ? 0.04 : 0.0), nO = nivel >= 2 ? Math.floor(G.B / Math.max(kind.s, 0.05)) : 1, q;
          for (q = 0; q <= nO; q++) { var off = nivel >= 2 ? G.xL + 0.05 + q * kind.s : 0; add("Laje (distribuição/principal)", "armadura", v.n, null, [ponto(v.s0 + 0.05, off, ys), ponto(v.s1 - 0.05, off, ys)]); }
        } else {
          var nS = nivel >= 2 ? Math.floor((v.s1 - v.s0) / Math.max(kind.s, 0.05)) : 1, q2;
          for (q2 = 0; q2 <= nS; q2++) {
            var s = nivel >= 2 ? v.s0 + 0.05 + q2 * kind.s : (v.s0 + v.s1) / 2;
            if (kind.sub === "pos") { var i2; for (i2 = 0; i2 + 1 < G.n; i2++) add("Laje positiva", "armadura", v.n, null, [ponto(s, G.xs[i2] + P.viga.tw / 2, hLajeMid - 0.03), ponto(s, G.xs[i2 + 1] - P.viga.tw / 2, hLajeMid - 0.03)]); }
            else if (kind.sub === "neg") { var i3; for (i3 = 0; i3 < G.n; i3++) add("Laje negativa", "armadura", v.n, null, [ponto(s, G.xs[i3] - 0.5, hLajeMid + 0.03), ponto(s, G.xs[i3] + 0.5, hLajeMid + 0.03)]); }
            else if (kind.sub === "bal") { add("Laje balanço", "armadura", v.n, null, [ponto(s, G.xL + 0.05, hLajeMid + 0.03), ponto(s, G.xs[0] + 0.5, hLajeMid + 0.03)]); add("Laje balanço", "armadura", v.n, null, [ponto(s, G.xR - 0.05, hLajeMid + 0.03), ponto(s, G.xs[G.n - 1] - 0.5, hLajeMid + 0.03)]); }
          }
        }
      });
    });
    return out;
  }

  var InfPonteArm = { armar: armar, aplicar: aplicar, linhas3d: linhas3d, comEmenda: comEmenda, bitolaPara: bitolaPara, alfaGancho: alfaGancho, ROTULO: ROTULO };
  global.InfPonteArm = InfPonteArm;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPonteArm;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
