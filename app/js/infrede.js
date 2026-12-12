/* =====================================================================
 * infrede.js — REDE DE DISTRIBUICAO DE AGUA (INF-8, NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testavel.
 *
 * METODO: Metodo do Gradiente Global (GGA) de Todini e Pilati (1988, "A gradient method for the solution of looped pipe networks", in Coulbeck e Orr (eds.),
 * Computer Applications in Water Supply, v.1, Wiley), o mesmo do EPANET (Rossman et al., EPANET 2.2 Users Manual, EPA/600/R-20/133, 2020, cap. 12 "Algoritmos de analise", eqs. 12.5 a 12.12, p. 116
 * da traducao oficial em espanhol que a EPA publica). Em cada iteracao: (1) sistema linear simetrico para as cargas dos nos desconhecidos
 *   [A]{H} = {F},  A_ii = soma de P_k dos trechos ligados ao no,  A_ij = -P_k,  F_i = soma_entra(Q-Y) - soma_sai(Q-Y) - d_i + soma(P_k * H_fixo)     com  P_k = 1/g_k,  Y_k = h_k(Q_k)/g_k
 * onde h_k(Q) e a perda de carga do trecho e g_k = dh_k/dQ; (2) fluxo novo Q_k = Q_k - Y_k + P_k (H_a - H_b), que conserva a massa em todo no desde a 1a iteracao.
 * O sistema e resolvido por Cholesky em perfil (skyline) com ordenacao de Cuthill-McKee reversa (tecnica classica; implementacao propria).
 *
 * PERDA DE CARGA (m, vazao em m3/s, diametro em m, comprimento em m):
 *   Hazen-Williams:  h = K_HW * L * Q^1,852 / (C^1,852 * d^4,871), com K_HW = 10,66683 = 4,727 (EPANET 2.2, tab. 3.1, p. 19, pes e cfs; conversao feita aqui) convertido para o SI.
 *   Darcy-Weisbach:  h = f * 8 L Q^2 / (pi^2 g d^5); f por Hagen-Poiseuille (Re<2000), Swamee-Jain (Re>4000) e interpolacao cubica de Dunlop (2000<Re<4000) — EPANET 2.2 cap. 12, p. 118-119 (as constantes AB e AC do trecho de transicao saem das formulas, nao de literal).
 *   Perdas localizadas:  h = K v^2/(2g) = 8 K Q^2 / (pi^2 g d^4) (EPANET 2.2, cap. 3 p. 20 e eq. 12.19, p. 120).
 * BOMBA: curva de 1 ponto (ponto de projeto: H0=1,33334 Hd, vazao maxima 2 Qd), de 3 pontos (Q1=0): H = H0 - r Q^n, ou de varios pontos (linear por partes) — EPANET 2.2 cap. 3, "Curva da bomba", p. 23.
 * PERIODO ESTENDIDO: passo hidraulico, padroes de consumo, tanques cilindricos de nivel variavel, controles simples (por nivel/pressao, por tempo e por hora do dia),
 * passo variavel que encontra tanque cheio/vazio e controle. Unidades de ENTRADA do modelo: m, mm, L/s, mca. Dentro: SI (m3/s).
 *
 * O QUE NAO ESTA: regras (RULES) do EPANET, valvulas PSV/PBV/FCV/GPV, curva de volume do tanque, demanda dependente de pressao, emissores, qualidade da agua, energia, bomba de velocidade variavel por padrao.
 * Teste: node tools/test-infrede.js   (paridade com o EPANET 2.2 de verdade, pacote npm epanet-js, MIT)
 * ===================================================================== */
(function (global) {
  "use strict";
  var PI = Math.PI;
  var K_HW = 10.66683;           /* derivado de 4,727 (EPANET 2.2 tab. 3.1) para SI */
  var N_HW = 1.852;
  var CBIG = 1e8;                /* "resistencia" enorme (EPANET: CBIG) para ligacao fechada e no preso */
  var GMIN = 1e-6;               /* gradiente minimo (EPANET: RQtol, 1e-7 ft/cfs ~ 1,1e-6 m/(m3/s)) */
  var HTOL = 0.00015;            /* m   (EPANET: 0,0005 ft) */
  var QTOL = 2.83e-6;            /* m3/s (EPANET: 1e-4 cfs) */
  var FT = 0.3048;
  var CHKFREQ = 2, MAXCHECK = 10;

  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function porId(lista) { var m = {}, i; for (i = 0; i < lista.length; i++) m[String(lista[i].id)] = i; return m; }

  /* ---------------------------------------------------------------- atrito de Darcy-Weisbach (EPANET 2.2 cap. 12) */
  var A9 = -2 / Math.LN10;
  var AB = 5.74 / Math.pow(4000, 0.9);
  var AC = 1.8 * AB * A9;
  /* f e df/dRe; rel = rugosidade relativa (eps/d) */
  function atrito(Re, rel) {
    var y2, y3, f, df, fa, fb, R, x1, x2, x3, x4;
    if (Re >= 4000) {
      y2 = rel / 3.7 + 5.74 / Math.pow(Re, 0.9); y3 = A9 * Math.log(y2);
      f = 1 / (y3 * y3);
      df = -2 / (y3 * y3 * y3) * A9 * (-0.9 * 5.74 * Math.pow(Re, -1.9)) / y2;
      return { f: f, df: df };
    }
    if (Re > 2000) {
      y2 = rel / 3.7 + AB; y3 = A9 * Math.log(y2);
      fa = 1 / (y3 * y3); fb = (2 + AC / (y2 * y3)) * fa;
      R = Re / 2000;
      x1 = 7 * fa - fb; x2 = 0.128 - 17 * fa + 2.5 * fb; x3 = -0.128 + 13 * fa - 2 * fb; x4 = 0.032 - 3 * fa + 0.5 * fb;
      return { f: x1 + R * (x2 + R * (x3 + R * x4)), df: (x2 + R * (2 * x3 + 3 * R * x4)) / 2000 };
    }
    if (Re < 1e-9) return { f: 0.032, df: 0 };
    return { f: 64 / Re, df: -64 / (Re * Re) };
  }

  /* ---------------------------------------------------------------- curva da bomba */
  /* pts: [{q (L/s), h (m)}]. Devolve {tipo, h0, r, n, qmax, hmax} (SI: m3/s e m) ou {tipo:"lista", q:[], h:[]} */
  function ajustarCurva(pts) {
    var p = arr(pts).map(function (x) { return { q: num(x.q, NaN) / 1000, h: num(x.h, NaN) }; }).filter(function (x) { return fin(x.q) && fin(x.h); });
    p.sort(function (a, b) { return a.q - b.q; });
    if (p.length === 0) return { ok: false, motivo: "Curva da bomba sem pontos." };
    if (p.length === 1) {
      var h0 = 1.33334 * p[0].h, q3 = 2 * p[0].q;
      return potencia(h0, p[0].q, p[0].h, q3, 0);
    }
    if (p.length === 3 && p[0].q === 0) return potencia(p[0].h, p[1].q, p[1].h, p[2].q, p[2].h);
    var i; for (i = 1; i < p.length; i++) if (p[i].h > p[i - 1].h + 1e-12 && false) return { ok: false, motivo: "Curva da bomba precisa ser decrescente." };
    return { ok: true, tipo: "lista", q: p.map(function (x) { return x.q; }), h: p.map(function (x) { return x.h; }), hmax: p[0].h, qmax: p[p.length - 1].q };
  }
  function potencia(h0, q1, h1, q2, h2) {
    var a = h0 - h1, b = h0 - h2;
    if (!(a > 0) || !(b > a) || !(q2 > q1) || !(q1 > 0)) return { ok: false, motivo: "Curva da bomba de 1 ou 3 pontos precisa ser decrescente (H0 > H1 > H2, Q1 < Q2)." };
    var n = Math.log(b / a) / Math.log(q2 / q1);
    if (!(n > 0) || n > 20) return { ok: false, motivo: "Curva da bomba de 3 pontos fora do ajuste potencia (expoente invalido)." };
    var r = a / Math.pow(q1, n);
    return { ok: true, tipo: "pot", h0: h0, r: r, n: n, hmax: h0, qmax: Math.pow(h0 / r, 1 / n) };
  }
  /* ganho de carga e gradiente (>=0) para vazao q>=0 (m3/s), velocidade relativa s */
  function bombaGanho(c, q, s) {
    var h, g, i, qs;
    s = s || 1; qs = q / s;
    if (c.tipo === "pot") {
      h = c.h0 - c.r * Math.pow(qs, c.n); g = c.n * c.r * Math.pow(Math.max(qs, 1e-12), c.n - 1);
      return { h: h * s * s, g: g * s };
    }
    if (qs <= c.q[0]) { i = 0; } else { i = c.q.length - 2; var k; for (k = 0; k < c.q.length - 1; k++) if (qs <= c.q[k + 1]) { i = k; break; } }
    if (c.q.length < 2) return { h: c.h[0] * s * s, g: GMIN };
    var sl = (c.h[i + 1] - c.h[i]) / (c.q[i + 1] - c.q[i]);
    h = c.h[i] + sl * (qs - c.q[i]);
    return { h: h * s * s, g: Math.max(-sl * s, 0) };
  }

  /* ---------------------------------------------------------------- validacao e compilacao */
  function normalizar(m) {
    var erros = [], avisos = [];
    m = m || {};
    var nos = arr(m.nos), tr = arr(m.trechos);
    if (!nos.length) erros.push("Rede sem nos.");
    if (!tr.length) erros.push("Rede sem trechos.");
    var ix = porId(nos), vistos = {}, i, k;
    for (i = 0; i < nos.length; i++) { var idn = String(nos[i].id); if (vistos[idn]) erros.push("No repetido: " + idn); vistos[idn] = 1; }
    var fonte = 0;
    for (i = 0; i < nos.length; i++) if (nos[i].tipo === "reservatorio" || nos[i].tipo === "tanque") fonte++;
    if (!fonte) erros.push("A rede precisa de ao menos um reservatorio ou tanque.");
    var vt = {};
    for (k = 0; k < tr.length; k++) {
      var t = tr[k], tid = String(t.id);
      if (vt[tid]) erros.push("Trecho repetido: " + tid); vt[tid] = 1;
      if (ix[String(t.de)] == null || ix[String(t.para)] == null) erros.push("Trecho " + tid + " liga no inexistente.");
      else if (String(t.de) === String(t.para)) erros.push("Trecho " + tid + " liga o no a ele mesmo.");
      var tp = t.tipo || "tubo";
      if (tp === "tubo" || tp === "valvula") {
        if (!(num(t.diam, 0) > 0)) erros.push("Trecho " + tid + " sem diametro.");
        if (tp === "tubo" && !(num(t.comp, 0) > 0)) erros.push("Trecho " + tid + " sem comprimento.");
        if (tp === "tubo" && !(num(t.rug, 0) > 0)) erros.push("Trecho " + tid + " sem rugosidade.");
      }
      if (tp === "bomba") { var cb = buscaCurva(m, t.curva); if (!cb) erros.push("Bomba " + tid + " sem curva."); else { var aj = ajustarCurva(cb.pts); if (!aj.ok) erros.push("Bomba " + tid + ": " + aj.motivo); } }
      if (tp === "valvula" && !(t.valvTipo === "PRV" || t.valvTipo === "TCV")) erros.push("Valvula " + tid + ": tipo nao suportado (aceita PRV e TCV).");
    }
    for (i = 0; i < nos.length; i++) {
      var n = nos[i];
      if (!fin(num(n.cota, NaN))) erros.push("No " + n.id + " sem cota.");
      if (n.tipo === "reservatorio" && !fin(num(n.carga, NaN))) erros.push("Reservatorio " + n.id + " sem nivel (carga).");
      if (n.tipo === "tanque") { if (!(num(n.diam, 0) > 0)) erros.push("Tanque " + n.id + " sem diametro."); if (!fin(num(n.nivelIni, NaN))) erros.push("Tanque " + n.id + " sem nivel inicial."); }
    }
    return { ok: erros.length === 0, erros: erros, avisos: avisos };
  }
  function buscaCurva(m, id) { var c = arr(m.curvas), i; for (i = 0; i < c.length; i++) if (String(c[i].id) === String(id)) return c[i]; return null; }
  function buscaPadrao(m, id) { var c = arr(m.padroes), i; if (id == null || id === "") return null; for (i = 0; i < c.length; i++) if (String(c[i].id) === String(id)) return c[i]; return null; }

  /* ---------------------------------------------------------------- solver esparso (perfil + Cuthill-McKee reverso) */
  function montarEstrutura(nU, pares) {
    /* pares: [[i,j],...] entre linhas 0..nU-1. Devolve ordem[] (nova->antiga), pos[] (antiga->nova), f[] (1a coluna da linha, nova), off[] */
    var adj = [], i, k;
    for (i = 0; i < nU; i++) adj.push([]);
    for (k = 0; k < pares.length; k++) { var a = pares[k][0], b = pares[k][1]; if (a !== b) { adj[a].push(b); adj[b].push(a); } }
    var grau = adj.map(function (l) { return l.length; });
    var vis = new Array(nU), ordem = [];
    for (i = 0; i < nU; i++) vis[i] = false;
    var cand = []; for (i = 0; i < nU; i++) cand.push(i);
    cand.sort(function (a, b) { return grau[a] - grau[b]; });
    var ci;
    for (ci = 0; ci < cand.length; ci++) {
      var s = cand[ci]; if (vis[s]) continue;
      var fila = [s]; vis[s] = true; var h = 0;
      while (h < fila.length) {
        var u = fila[h++]; ordem.push(u);
        var viz = adj[u].filter(function (w) { return !vis[w]; }); viz.sort(function (a, b) { return grau[a] - grau[b]; });
        var q; for (q = 0; q < viz.length; q++) if (!vis[viz[q]]) { vis[viz[q]] = true; fila.push(viz[q]); }
      }
    }
    ordem.reverse();
    var pos = new Array(nU); for (i = 0; i < nU; i++) pos[ordem[i]] = i;
    var f = new Array(nU); for (i = 0; i < nU; i++) f[i] = i;
    for (k = 0; k < pares.length; k++) { var pa = pos[pares[k][0]], pb = pos[pares[k][1]]; if (pa > pb) { if (pb < f[pa]) f[pa] = pb; } else if (pa < pb) { if (pa < f[pb]) f[pb] = pa; } }
    var off = new Array(nU + 1); off[0] = 0; for (i = 0; i < nU; i++) off[i + 1] = off[i] + (i - f[i] + 1);
    return { n: nU, ordem: ordem, pos: pos, f: f, off: off, tam: off[nU] };
  }
  /* L: vetor do perfil (preenchido com A), b: vetor na ordem NOVA. Fatora e resolve in-place. Devolve false se nao for definida positiva. */
  function cholPerfil(E, L, b) {
    var n = E.n, f = E.f, off = E.off, i, j, k, s;
    for (i = 0; i < n; i++) {
      var fi = f[i], oi = off[i];
      for (j = fi; j <= i; j++) {
        s = L[oi + j - fi];
        var fj = f[j], oj = off[j], k0 = fi > fj ? fi : fj;
        for (k = k0; k < j; k++) s -= L[oi + k - fi] * L[oj + k - fj];
        if (j < i) L[oi + j - fi] = s / L[oj + j - fj];
        else { if (!(s > 0)) return false; L[oi + i - fi] = Math.sqrt(s); }
      }
    }
    for (i = 0; i < n; i++) {   /* L y = b */
      s = b[i]; var fi2 = f[i], oi2 = off[i];
      for (k = fi2; k < i; k++) s -= L[oi2 + k - fi2] * b[k];
      b[i] = s / L[oi2 + i - fi2];
    }
    for (i = n - 1; i >= 0; i--) {   /* L^T x = y */
      var fi3 = f[i], oi3 = off[i];
      b[i] = b[i] / L[oi3 + i - fi3];
      for (k = fi3; k < i; k++) b[k] -= L[oi3 + k - fi3] * b[i];
    }
    return true;
  }

  /* ---------------------------------------------------------------- compilacao */
  function compilar(m, op) {
    op = op || {};
    var o = m.opcoes || {};
    var C = { m: m, g: num(o.g, 9.80665), nu: num(o.viscosidade, 1.004e-6), formula: o.formula === "DW" ? "DW" : "HW" };
    var nos = arr(m.nos), tr = arr(m.trechos), i, k;
    C.nN = nos.length; C.nL = tr.length;
    C.ixNo = porId(nos); C.ixTr = porId(tr);
    C.nid = nos.map(function (n) { return String(n.id); });
    C.lid = tr.map(function (t) { return String(t.id); });
    C.cota = nos.map(function (n) { return num(n.cota, 0); });
    C.tipoNo = nos.map(function (n) { return n.tipo === "reservatorio" ? 1 : (n.tipo === "tanque" ? 2 : 0); });
    C.dem0 = nos.map(function (n) { return num(n.demanda, 0) / 1000; });
    C.demPad = nos.map(function (n) { var p = n.padrao != null && n.padrao !== "" ? n.padrao : o.padraoPadrao; return p != null && p !== "" ? buscaPadrao(m, p) : null; });
    /* categorias extras de demanda: n.demandas [{vazao (L/s), padrao}] somadas ao base */
    C.demExtra = nos.map(function (n) { return arr(n.demandas).map(function (d) { return { q: num(d.vazao, 0) / 1000, pad: d.padrao != null && d.padrao !== "" ? buscaPadrao(m, d.padrao) : null }; }); });
    C.fixo = C.tipoNo.map(function (t) { return t !== 0; });
    C.cargaRes = nos.map(function (n) { return n.tipo === "reservatorio" ? num(n.carga, 0) : 0; });
    C.resPad = nos.map(function (n) { return n.tipo === "reservatorio" ? buscaPadrao(m, n.padrao) : null; });
    C.tkA = nos.map(function (n) { return n.tipo === "tanque" ? PI * n.diam * n.diam / 4 : 0; });
    C.tkMin = nos.map(function (n) { return n.tipo === "tanque" ? num(n.nivelMin, 0) : 0; });
    C.tkMax = nos.map(function (n) { return n.tipo === "tanque" ? num(n.nivelMax, num(n.nivelIni, 0)) : 0; });
    C.tkIni = nos.map(function (n) { return n.tipo === "tanque" ? num(n.nivelIni, 0) : 0; });
    C.a = []; C.b = []; C.tp = []; C.L = []; C.d = []; C.rug = []; C.r = []; C.mk = []; C.estado0 = []; C.cv = []; C.curva = []; C.vel = []; C.valv = []; C.aj = [];
    for (k = 0; k < tr.length; k++) {
      var t = tr[k], tp = t.tipo === "bomba" ? 1 : (t.tipo === "valvula" ? 2 : 0);
      C.a.push(C.ixNo[String(t.de)]); C.b.push(C.ixNo[String(t.para)]); C.tp.push(tp);
      var d = num(t.diam, 0) / 1000; C.d.push(d);
      C.L.push(num(t.comp, 0)); C.rug.push(num(t.rug, 0));
      C.estado0.push(t.estado === "fechado" ? 0 : 1);
      C.cv.push(!!t.retencao && tp === 0);
      var K = num(t.kLocal, 0);
      C.mk.push(tp === 1 || !(d > 0) ? 0 : 8 * K / (PI * PI * C.g * Math.pow(d, 4)));
      var r = 0;
      if (tp !== 1 && d > 0) {
        if (C.formula === "HW") r = K_HW * C.L[k] / (Math.pow(C.rug[k], N_HW) * Math.pow(d, 4.871));
        else r = 8 * C.L[k] / (PI * PI * C.g * Math.pow(d, 5));
      }
      if (tp === 2) r = 0;
      C.r.push(r);
      C.curva.push(tp === 1 ? ajustarCurva((buscaCurva(m, t.curva) || {}).pts) : null);
      C.vel.push(num(t.velocidade, 1));
      C.valv.push(tp === 2 ? t.valvTipo : null);
      C.aj.push(tp === 2 ? num(t.ajuste, 0) : 0);
    }
    C.controles = arr(m.controles).map(function (c) {
      return { tipo: c.tipo, trecho: C.ixTr[String(c.trecho)], no: c.no != null ? C.ixNo[String(c.no)] : null, acao: c.acao, cond: c.cond, valor: num(c.valor, 0), t: num(c.t, 0) };
    }).filter(function (c) { return c.trecho != null; });
    /* estrutura do sistema linear: linhas = nos nao fixos */
    C.lin = new Array(C.nN); var nU = 0;
    for (i = 0; i < C.nN; i++) { if (C.fixo[i]) C.lin[i] = -1; else C.lin[i] = nU++; }
    C.nU = nU;
    var pares = [];
    for (k = 0; k < C.nL; k++) { var la = C.lin[C.a[k]], lb = C.lin[C.b[k]]; if (la >= 0 && lb >= 0) pares.push([la, lb]); }
    C.E = montarEstrutura(nU, pares);
    return C;
  }

  /* ---------------------------------------------------------------- hidraulica (um instante) */
  function area(C, k) { return PI * C.d[k] * C.d[k] / 4; }
  /* perda de carga h(Q) e gradiente do trecho aberto, com Q em m3/s */
  function perdaTrecho(C, k, Q) {
    var q = Math.abs(Q), r = C.r[k], mk = C.mk[k], h, g;
    if (C.formula === "HW") {
      h = r * Math.pow(q, N_HW) + mk * q * q; g = N_HW * r * Math.pow(q, N_HW - 1) + 2 * mk * q;
    } else {
      var d = C.d[k], Re = 4 * q / (PI * C.nu * d), rel = C.rug[k] / 1000 / d, fr = atrito(Re, rel);
      var dRe = q > 0 ? Re / q : 4 / (PI * C.nu * d);
      h = (fr.f * r + mk) * q * q; g = 2 * (fr.f * r + mk) * q + r * q * q * fr.df * dRe;
    }
    if (g < GMIN) { g = GMIN; h = g * q; }
    return { h: Q < 0 ? -h : h, g: g };
  }

  function resolverInstante(C, S) {
    /* S: {H[], Q[], st[], dem[], aberto[]...}. st: 0 fechado, 1 aberto, 2 ativo(PRV), 3 fechado temp, 4 bomba XHEAD */
    var nU = C.nU, nL = C.nL, nN = C.nN, E = C.E, it, k, i;
    var P = new Array(nL), Y = new Array(nL), erro = 1, mudou = false, conv = false, tent = S.tentativas || 100, prec = S.precisao || 1e-9;
    var Lp = new Array(E.tam), bv = new Array(nU), lastChk = false;
    var cargaFixa = S.cargaFixa;
    for (it = 1; it <= tent; it++) {
      var pen = [], penV = [];
      for (k = 0; k < nL; k++) {
        var st = S.st[k], Q = S.Q[k];
        if (st === 0 || st === 3 || st === 4) { P[k] = 1 / CBIG; Y[k] = Q; }
        else if (C.tp[k] === 1) {
          var c = C.curva[k], gn = bombaGanho(c, Math.max(Q, 0), C.vel[k]);
          var g1 = Math.max(gn.g, GMIN);
          P[k] = 1 / g1; Y[k] = -gn.h / g1;
        } else if (C.tp[k] === 2 && st === 2) {
          P[k] = 0; Y[k] = 0;
          pen.push(C.b[k]); penV.push(C.cota[C.b[k]] + C.aj[k]);
        } else {
          var pp = perdaTrecho(C, k, Q);
          P[k] = 1 / pp.g; Y[k] = pp.h / pp.g;
        }
      }
      /* monta A e F */
      var A = Lp; for (i = 0; i < E.tam; i++) A[i] = 0;
      for (i = 0; i < nU; i++) bv[i] = 0;
      /* F na ordem antiga primeiro */
      var F = new Array(nU); for (i = 0; i < nU; i++) F[i] = 0;
      var diag = new Array(nU); for (i = 0; i < nU; i++) diag[i] = 0;
      for (i = 0; i < nN; i++) { var li = C.lin[i]; if (li >= 0) F[li] -= S.dem[i]; }
      for (k = 0; k < nL; k++) {
        var X = S.Q[k] - Y[k], ia = C.lin[C.a[k]], ib = C.lin[C.b[k]], p = P[k];
        if (ia >= 0) { F[ia] -= X; diag[ia] += p; }
        if (ib >= 0) { F[ib] += X; diag[ib] += p; }
        if (ia >= 0 && ib >= 0) {
          var pa = E.pos[ia], pb = E.pos[ib], hi = pa > pb ? pa : pb, lo = pa > pb ? pb : pa;
          A[E.off[hi] + lo - E.f[hi]] -= p;
        } else if (ia >= 0) F[ia] += p * S.H[C.b[k]];
        else if (ib >= 0) F[ib] += p * S.H[C.a[k]];
      }
      for (i = 0; i < pen.length; i++) { var lp = C.lin[pen[i]]; if (lp >= 0) { diag[lp] += CBIG; F[lp] += CBIG * penV[i]; } }
      for (i = 0; i < S.ancora.length; i++) { var la = C.lin[S.ancora[i]]; if (la >= 0) { diag[la] += CBIG; F[la] += CBIG * C.cota[S.ancora[i]]; } }
      for (i = 0; i < nU; i++) { var pi_ = E.pos[i]; A[E.off[pi_] + pi_ - E.f[pi_]] = diag[i]; bv[pi_] = F[i]; }
      if (!cholPerfil(E, A, bv)) return { ok: false, motivo: "Sistema singular (no isolado ou rede desconectada das fontes).", iter: it };
      for (i = 0; i < nN; i++) { var l2 = C.lin[i]; if (l2 >= 0) S.H[i] = bv[E.pos[l2]]; else S.H[i] = cargaFixa[i]; }
      /* fluxos novos */
      var sdq = 0, sq = 0, Qn = new Array(nL);
      for (k = 0; k < nL; k++) {
        if (S.st[k] === 2 && C.tp[k] === 2) { Qn[k] = 0; continue; }
        Qn[k] = S.Q[k] - Y[k] + P[k] * (S.H[C.a[k]] - S.H[C.b[k]]);
      }
      /* vazao das valvulas ativas pela continuidade no no de jusante */
      for (k = 0; k < nL; k++) if (S.st[k] === 2 && C.tp[k] === 2) {
        var jn = C.b[k], soma = S.dem[jn], q2;
        for (q2 = 0; q2 < nL; q2++) { if (q2 === k) continue; if (C.b[q2] === jn) soma -= (S.st[q2] === 2 && C.tp[q2] === 2 ? S.Q[q2] : Qn[q2]); else if (C.a[q2] === jn) soma += (S.st[q2] === 2 && C.tp[q2] === 2 ? S.Q[q2] : Qn[q2]); }
        Qn[k] = soma;
      }
      for (k = 0; k < nL; k++) { sdq += Math.abs(Qn[k] - S.Q[k]); sq += Math.abs(Qn[k]); S.Q[k] = Qn[k]; }
      erro = sq > 0 ? sdq / sq : sdq;
      /* status */
      var mudouIt = false;
      if (it <= MAXCHECK && it % CHKFREQ === 0) mudouIt = atualizarStatus(C, S);
      if (erro <= prec && !mudouIt) {
        if (atualizarStatus(C, S)) { mudou = true; continue; }
        conv = true; break;
      }
    }
    for (k = 0; k < nL; k++) if (S.st[k] === 0 || S.st[k] === 3 || S.st[k] === 4) S.Q[k] = 0;
    return { ok: true, convergiu: conv, iter: it > tent ? tent : it, erro: erro };
  }

  /* atualiza status de bombas, retencoes, valvulas e ligacoes a tanque. Devolve true se algo mudou. */
  function atualizarStatus(C, S) {
    var k, mu = false;
    for (k = 0; k < C.nL; k++) {
      var st = S.st[k], tp = C.tp[k], a = C.a[k], b = C.b[k], dh = S.H[a] - S.H[b], q = S.Q[k], novo = st;
      if (S.aberto[k] === 0) { continue; }   /* fechado por usuario/controle */
      if (tp === 0) {
        if (C.cv[k]) { if (st === 3 || st === 4) continue; novo = cvStatus(1, dh, q); }
      } else if (tp === 1) {
        if (st === 3) continue;
        var cu = C.curva[k], hmax = cu.hmax * C.vel[k] * C.vel[k];
        novo = (-dh > hmax + HTOL) ? 4 : 1;
        if (novo === 1 && q < -QTOL) novo = 4;
      } else if (tp === 2 && C.valv[k] === "PRV") {
        var hset = C.cota[b] + C.aj[k];
        if (st === 3) continue;
        if (st === 2) { if (q < -QTOL) novo = 0; else if (S.H[a] < hset - HTOL) novo = 1; else novo = 2; }
        else if (st === 1) { if (q < -QTOL) novo = 0; else if (S.H[b] > hset + HTOL) novo = 2; else novo = 1; }
        else if (st === 0) { if (S.H[a] >= hset + HTOL && S.H[b] < hset - HTOL) novo = 2; else if (S.H[a] < hset - HTOL && S.H[a] > S.H[b] + HTOL) novo = 1; else novo = 0; }
      }
      if (novo !== st) { S.st[k] = novo; mu = true; }
    }
    /* ligacoes a tanque cheio/vazio */
    for (k = 0; k < C.nL; k++) {
      if (S.st[k] === 0 || S.st[k] === 3 || S.st[k] === 4 || S.aberto[k] === 0) continue;
      var n1 = C.a[k], n2 = C.b[k], tk = -1, qo, h;
      if (C.tipoNo[n1] === 2) { tk = n1; qo = S.Q[k]; h = S.H[n1] - S.H[n2]; }
      else if (C.tipoNo[n2] === 2) { tk = n2; qo = -S.Q[k]; h = S.H[n2] - S.H[n1]; }
      if (tk < 0) continue;
      var Hm = C.cota[tk] + C.tkMax[tk], Hn = C.cota[tk] + C.tkMin[tk], bloq = false;
      if (S.H[tk] >= Hm - HTOL) {
        if (C.tp[k] === 1) { if (C.b[k] === tk) bloq = true; }
        else if (cvStatus(1, h, qo) === 0) bloq = true;
      }
      if (S.H[tk] <= Hn + HTOL) {
        if (C.tp[k] === 1) { if (C.a[k] === tk) bloq = true; }
        else if (cvStatus(1, h, qo) === 1) bloq = true;
      }
      if (bloq) { S.st[k] = 3; mu = true; }
    }
    return mu;
  }
  function cvStatus(s, dh, q) {
    if (Math.abs(dh) > HTOL) { if (dh < -HTOL) return 0; if (q < -QTOL) return 0; return 1; }
    if (q < -QTOL) return 0;
    return s;
  }

  /* componentes conexos a partir das fontes pelos trechos nao fechados -> nos desconectados */
  function desconectados(C, S) {
    var ok = new Array(C.nN), i, k, ch = true;
    for (i = 0; i < C.nN; i++) ok[i] = C.fixo[i];
    while (ch) {
      ch = false;
      for (k = 0; k < C.nL; k++) {
        var st = S.st[k]; if (st === 0 || st === 3 || st === 4) continue;
        if (ok[C.a[k]] && !ok[C.b[k]]) { ok[C.b[k]] = true; ch = true; } else if (ok[C.b[k]] && !ok[C.a[k]]) { ok[C.a[k]] = true; ch = true; }
      }
    }
    var l = []; for (i = 0; i < C.nN; i++) if (!ok[i]) l.push(i);
    return l;
  }

  /* ---------------------------------------------------------------- simulacao (regime permanente e periodo estendido) */
  function multPadrao(p, idx) { if (!p || !arr(p.mult).length) return 1; var mm = p.mult; return num(mm[((idx % mm.length) + mm.length) % mm.length], 1); }
  function horaParaS(v) { return Math.round(num(v, 0) * 3600); }

  /* opcoes do modelo: duracao (h), passoHid (h), passoPadrao (h), passoRel (h), inicioPadrao (h), multDemanda, inicioRelogio (h) */
  function simular(m, op) {
    op = op || {};
    var v = normalizar(m);
    if (!v.ok) return { ok: false, motivo: v.erros.join(" "), erros: v.erros };
    var C = compilar(m, op), o = m.opcoes || {}, i, k;
    var dur = Math.round(num(o.duracao, 0) * 3600), hStep = Math.max(1, Math.round(num(o.passoHid, 1) * 3600)), pStep = Math.max(1, Math.round(num(o.passoPadrao, 1) * 3600));
    var rStep = Math.max(1, Math.round(num(o.passoRel, 1) * 3600)), pStart = Math.round(num(o.inicioPadrao, 0) * 3600), tStart = Math.round(num(o.inicioRelogio, 0) * 3600);
    var multD = num(o.multDemanda, 1);
    var S = { H: new Array(C.nN), Q: new Array(C.nL), st: new Array(C.nL), dem: new Array(C.nN), aberto: new Array(C.nL), ancora: [], cargaFixa: new Array(C.nN),
      precisao: num(op.precisao, 1e-9), tentativas: num(op.tentativas, 100) };   /* a precisao do .inp (EPANET 0,001) NAO vale: este motor converge ate 1e-9 */
    var nivel = C.tkIni.slice(), avisos = v.avisos.slice();
    for (k = 0; k < C.nL; k++) {
      S.aberto[k] = C.estado0[k]; S.st[k] = C.estado0[k] ? 1 : 0;
      var A0 = area(C, k);
      if (C.tp[k] === 1) { var cu = C.curva[k]; S.Q[k] = cu.tipo === "pot" ? cu.qmax * 0.5 : cu.qmax * 0.5; if (cu.tipo === "pot") { var dq = cu.hmax; S.Q[k] = Math.pow(0.5 * cu.h0 / cu.r, 1 / cu.n); } }
      else S.Q[k] = (C.estado0[k] ? 1 : 0) * 0.3048 * A0 + (C.estado0[k] ? 0 : 0);
      if (!C.estado0[k]) S.Q[k] = 0;
      if (C.tp[k] === 2) { S.st[k] = C.estado0[k] ? 1 : 0; }
    }
    /* valvulas PRV comecam ativas se a montante tem carga acima do ajuste (resolvido nas checagens) */
    var res = { ok: true, nos: C.nid.slice(), trechos: C.lid.slice(), passos: [], avisos: avisos, naoConvergiu: 0 };
    var t = 0, rTime = 0, passoN = 0, usedCtl = {};
    var prevStatusUser = S.aberto.slice();
    while (true) {
      /* TEMPCLOSED volta ao aberto */
      for (k = 0; k < C.nL; k++) if (S.st[k] === 3 || S.st[k] === 4) S.st[k] = S.aberto[k] ? 1 : 0;
      /* cargas fixas e demandas no instante t */
      var pIdx = Math.floor((t + pStart) / pStep);
      for (i = 0; i < C.nN; i++) {
        if (C.tipoNo[i] === 1) S.cargaFixa[i] = C.cargaRes[i] * multPadrao(C.resPad[i], pIdx), S.H[i] = S.cargaFixa[i];
        else if (C.tipoNo[i] === 2) { S.cargaFixa[i] = C.cota[i] + nivel[i]; S.H[i] = S.cargaFixa[i]; }
        else {
          var dm = C.dem0[i] * multPadrao(C.demPad[i], pIdx), ex = C.demExtra[i], e;
          for (e = 0; e < ex.length; e++) dm += ex[e].q * multPadrao(ex[e].pad, pIdx);
          S.dem[i] = dm * multD;
          if (passoN === 0) S.H[i] = S.H[i] != null && fin(S.H[i]) ? S.H[i] : 0;
        }
      }
      if (passoN === 0) {   /* chute inicial: carga media das fontes */
        var hm = 0, nf = 0; for (i = 0; i < C.nN; i++) if (C.fixo[i]) { hm += S.cargaFixa[i]; nf++; }
        for (i = 0; i < C.nN; i++) if (!C.fixo[i]) S.H[i] = hm / Math.max(nf, 1);
      }
      aplicarControles(C, S, t, tStart, nivel, usedCtl);
      /* PRV: estado inicial por comparacao */
      for (k = 0; k < C.nL; k++) if (C.tp[k] === 2 && C.valv[k] === "PRV" && S.aberto[k] && S.st[k] === 1 && passoN === 0) S.st[k] = 2;
      var desc = desconectados(C, S);
      S.ancora = desc;
      var r = resolverInstante(C, S);
      if (!r.ok) { res.ok = false; res.motivo = r.motivo + " (t = " + (t / 3600) + " h)"; return res; }
      if (!r.convergiu) { res.naoConvergiu++; avisos.push("Nao convergiu em t = " + (t / 3600).toFixed(2) + " h (erro relativo " + r.erro.toExponential(2) + ")."); }
      for (i = 0; i < desc.length; i++) S.dem[desc[i]] = S.dem[desc[i]];
      var passo = registrar(C, S, t, nivel, r, rTime === t || t === 0 || t % rStep === 0, desc);
      res.passos.push(passo);
      passoN++;
      if (t >= dur) break;
      /* proximo passo */
      var ts = hStep, tt = pStep - ((t + pStart) % pStep); if (tt > 0 && tt < ts) ts = tt;
      tt = rStep - (t % rStep); if (tt > 0 && tt < ts) ts = tt;
      for (i = 0; i < C.nN; i++) if (C.tipoNo[i] === 2) {
        var qn = -S.dem[i]; /* S.dem do tanque = saida; ver registrar */
        qn = passo._qTanque[i]; var A = C.tkA[i];
        if (Math.abs(qn) > QTOL) {
          if (qn > 0 && nivel[i] < C.tkMax[i]) { tt = Math.round((C.tkMax[i] - nivel[i]) * A / qn); if (tt > 0 && tt < ts) ts = tt; }
          else if (qn < 0 && nivel[i] > C.tkMin[i]) { tt = Math.round((C.tkMin[i] - nivel[i]) * A / qn); if (tt > 0 && tt < ts) ts = tt; }
        }
      }
      tt = passoControle(C, S, t, tStart, nivel, passo._qTanque, usedCtl); if (tt > 0 && tt < ts) ts = tt;
      if (t + ts > dur) ts = dur - t;
      for (i = 0; i < C.nN; i++) if (C.tipoNo[i] === 2) {
        var nv = nivel[i] + passo._qTanque[i] * ts / C.tkA[i];
        if (nv > C.tkMax[i]) nv = C.tkMax[i]; if (nv < C.tkMin[i]) nv = C.tkMin[i];
        nivel[i] = nv;
      }
      t += ts;
      for (k = 0; k < C.nL; k++) delete passo._qTanque;
    }
    for (i = 0; i < res.passos.length; i++) delete res.passos[i]._qTanque;
    res.avisos = avisos.concat(desconexosAviso(res, C));
    return res;
  }
  function desconexosAviso(res, C) { var u = {}, av = []; res.passos.forEach(function (p) { p.desconectados.forEach(function (id) { u[id] = 1; }); }); Object.keys(u).forEach(function (id) { av.push("No " + id + " sem ligacao com nenhuma fonte (trechos fechados): pressao nao calculada."); }); return av; }

  function registrar(C, S, t, nivel, r, rel, desc) {
    var i, k, nos = C.nN, qT = new Array(nos), carga = [], pres = [], dem = [], niv = [];
    for (i = 0; i < nos; i++) qT[i] = 0;
    for (k = 0; k < C.nL; k++) { qT[C.b[k]] += S.Q[k]; qT[C.a[k]] -= S.Q[k]; }
    var dsc = {}; desc.forEach(function (x) { dsc[x] = 1; });
    var tanques = {};
    for (i = 0; i < nos; i++) {
      var isd = !!dsc[i];
      carga.push(isd ? null : S.H[i]);
      pres.push(isd ? null : S.H[i] - C.cota[i]);
      if (C.tipoNo[i] === 0) { dem.push(isd ? 0 : S.dem[i] * 1000); niv.push(null); }
      else { dem.push(-qT[i] * 1000); niv.push(C.tipoNo[i] === 2 ? nivel[i] : null); }
    }
    var vaz = [], vel = [], perda = [], gradiente = [], status = [];
    for (k = 0; k < C.nL; k++) {
      var Q = S.Q[k], A = C.tp[k] === 1 ? 0 : area(C, k), st = S.st[k];
      vaz.push(Q * 1000);
      vel.push(A > 0 ? Q / A : 0);
      var hl = S.H[C.a[k]] - S.H[C.b[k]];
      perda.push(C.tp[k] === 1 ? -hl : hl);
      gradiente.push(C.tp[k] === 0 && C.L[k] > 0 ? Math.abs(hl) / C.L[k] * 1000 : 0);
      status.push(["fechado", "aberto", "ativo", "fechado (tanque)", "fechado (bomba sem carga)"][st]);
    }
    var passo = { t: t, relatorio: !!rel, carga: carga, pressao: pres, demanda: dem, nivel: niv, vazao: vaz, velocidade: vel, perda: perda, gradiente: gradiente, status: status,
      iter: r.iter, erro: r.erro, convergiu: r.convergiu, desconectados: desc.map(function (x) { return C.nid[x]; }) };
    passo._qTanque = qT;
    return passo;
  }

  /* ---------------------------------------------------------------- controles */
  function aplicarControles(C, S, t, tStart, nivel, usado) {
    var j;
    for (j = 0; j < C.controles.length; j++) {
      var c = C.controles[j], ativa = false;
      if (c.tipo === "tempo") ativa = (Math.round(c.t * 3600) === t);
      else if (c.tipo === "hora") ativa = (((t + tStart) % 86400) === Math.round(c.t * 3600));
      else if (c.tipo === "nivel" && c.no != null) {
        var h = C.tipoNo[c.no] === 2 ? nivel[c.no] : S.H[c.no] - C.cota[c.no];
        if (c.cond === "abaixo" && h <= c.valor + HTOL) ativa = true;
        else if (c.cond === "acima" && h >= c.valor - HTOL) ativa = true;
      }
      if (!ativa) continue;
      var k = c.trecho;
      if (c.acao === "fechado") { if (S.aberto[k] !== 0) { S.aberto[k] = 0; S.st[k] = 0; } }
      else if (c.acao === "aberto") { if (S.aberto[k] !== 1) { S.aberto[k] = 1; S.st[k] = 1; if (C.tp[k] === 1) S.Q[k] = Math.max(S.Q[k], 1e-4); } }
    }
  }
  /* tempo ate o proximo evento de controle por nivel de tanque (s), 0 se nenhum */
  function passoControle(C, S, t, tStart, nivel, qT, usado) {
    var j, melhor = 0;
    for (j = 0; j < C.controles.length; j++) {
      var c = C.controles[j], tt = 0;
      if ((c.acao === "aberto" && S.aberto[c.trecho]) || (c.acao === "fechado" && !S.aberto[c.trecho])) continue;   /* so conta o controle que MUDARIA o trecho (como o EPANET) */
      if (c.tipo === "tempo") { var ts = Math.round(c.t * 3600); if (ts > t) tt = ts - t; }
      else if (c.tipo === "hora") { var th = Math.round(c.t * 3600), ahora = (t + tStart) % 86400; tt = th > ahora ? th - ahora : th + 86400 - ahora; }
      else if (c.tipo === "nivel" && c.no != null && C.tipoNo[c.no] === 2) {
        var h = nivel[c.no], q = qT[c.no];
        if (c.cond === "abaixo" && q < 0 && h > c.valor) tt = Math.round((c.valor - h) * C.tkA[c.no] / q);
        else if (c.cond === "acima" && q > 0 && h < c.valor) tt = Math.round((c.valor - h) * C.tkA[c.no] / q);
      }
      if (tt > 0 && (melhor === 0 || tt < melhor)) melhor = tt;
    }
    return melhor;
  }

  /* regime permanente (instante t=0 com padroes no multiplicador do 1o intervalo) */
  function resolver(m, op) {
    var cp = JSON.parse(JSON.stringify(m)); cp.opcoes = cp.opcoes || {}; cp.opcoes.duracao = 0;
    var r = simular(cp, op);
    if (!r.ok) return r;
    var p = r.passos[0];
    return { ok: true, nos: r.nos, trechos: r.trechos, carga: p.carga, pressao: p.pressao, demanda: p.demanda, vazao: p.vazao, velocidade: p.velocidade, perda: p.perda, gradiente: p.gradiente, status: p.status, iter: p.iter, erro: p.erro, convergiu: p.convergiu, avisos: r.avisos, desconectados: p.desconectados };
  }

  var InfRede = {
    VERSAO: 1, K_HW: K_HW, normalizar: normalizar, compilar: compilar, simular: simular, resolver: resolver, ajustarCurva: ajustarCurva, bombaGanho: bombaGanho,
    atrito: atrito, perdaTrecho: perdaTrecho, montarEstrutura: montarEstrutura, cholPerfil: cholPerfil
  };
  global.InfRede = InfRede;
  if (typeof module !== "undefined" && module.exports) module.exports = InfRede;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
