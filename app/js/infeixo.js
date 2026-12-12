/* =====================================================================
 * infeixo.js — EIXO HORIZONTAL (INF-3, NativBIM Infra). Motor PURO (ES5, Node-testável).
 *
 * O QUE FAZ
 *   Eixo por PIs (pontos de interseção das tangentes: o que a pessoa clica na planta). Em cada PI interior pode haver
 *   (a) nada (r = 0: quebra de direção, com aviso), (b) curva circular simples (r > 0, ls = 0) ou
 *   (c) curva circular com transição em clotoide, simétrica (r > 0, ls > 0: espirais de entrada e de saída).
 *   Estaqueamento contínuo (estaca de 20 m por padrão, texto "12+5,40"), pontos notáveis, azimutes e rumos,
 *   coordenada de qualquer estaca com afastamento e o caminho de volta (x, z → estaca + afastamento).
 *
 * CONVENÇÕES
 *   · Planta do BIM: x = leste, z = sul (o norte do projeto é −z). Azimute (graus) = horário a partir do norte do
 *     projeto — a mesma convenção do js/bimterreno.js (azimute(dx, dz) = atan2(dx, −dz)). anguloNorte (graus, opcional) é SOMADO ao
 *     azimute do projeto para dar o azimute referido ao norte verdadeiro (rumo e azimute dos textos); não muda a geometria.
 *   · Afastamento (off): positivo à DIREITA do sentido do estaqueamento.
 *   · Deflexão Δ > 0 = curva à direita (horária), sentido "D"; Δ < 0 = à esquerda, "E".
 *
 * FÓRMULAS (curva com transição, simétrica; R = raio, Ls = comprimento da espiral, AC = |Δ| em rad)
 *   θs = Ls / (2R)                              (ângulo da espiral)
 *   Xs = Ls · Σ (−1)ⁿ θs²ⁿ / ((4n+1)·(2n)!)      (= Ls·(1 − θs²/10 + θs⁴/216 − …))
 *   Ys = Ls · Σ (−1)ⁿ θs²ⁿ⁺¹ / ((4n+3)·(2n+1)!) (= Ls·(θs/3 − θs³/42 + θs⁵/1320 − …))
 *   p = Ys − R(1 − cos θs)    q = Xs − R sen θs
 *   Tt = q + (R + p)·tg(AC/2)                    (tangente total: PI → TS e PI → ST)
 *   Δc = AC − 2θs (ângulo do arco circular; Δc < 0 = Ls longo demais)    Dc = R·Δc
 *   E  = (R + p)/cos(AC/2) − R                   (externa)
 *   TS = PI − Tt (na tangente de entrada); SC = TS + Ls; CS = SC + Dc; ST = CS + Ls (= PI + Tt na saída)
 *   Curva circular simples = caso Ls = 0: θs = p = q = 0, Tt = T = R·tg(AC/2), PC = TS, PT = ST, D = Dc.
 *   A posição de qualquer estaca da espiral vem das integrais de Fresnel pela série acima, com φ(l) = l²/(2R·Ls).
 *
 * CRITÉRIO DE PROJETO (ENTRADA, nunca padrão embutido): def.criterio = { raioMin, lsMin, tangenteMin, superelevMax,
 *   fonte } — sem o campo, a verificação fica como PENDÊNCIA "informar critério de projeto". Nenhuma tabela de norma
 *   está neste arquivo.
 *
 * Teste: node tools/test-infeixo.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var PI = Math.PI, D2R = PI / 180, R2D = 180 / PI, EPS = 1e-9;
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fmt(v, c) { return fin(v) ? (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function normAz(a) { a = a % (2 * PI); if (a < 0) a += 2 * PI; return a; }
  function azDe(dx, dz) { return normAz(Math.atan2(dx, -dz)); }
  function dirDe(az) { return [Math.sin(az), -Math.cos(az)]; }       /* o sentido (x, z) */
  function dirDireita(az) { return [Math.cos(az), Math.sin(az)]; }   /* à direita do sentido */
  function normDef(d) { while (d > PI) d -= 2 * PI; while (d <= -PI) d += 2 * PI; return d; }

  /* ------------------------------------------------------------------ ESPIRAL */
  /* (u, v) da espiral a l metros do início, no referencial da tangente (u ao longo, v para o lado da curva) */
  function fresnel(l, R, Ls) {
    if (!(Ls > 0)) return { u: l, v: 0, phi: 0 };
    var th = l * l / (2 * R * Ls), t2 = th * th, u = 0, v = 0, tu = 1, tv = th, f1 = 1, f2 = 1, n;
    for (n = 0; n < 12; n++) {
      if (n > 0) { f1 *= (2 * n - 1) * (2 * n); f2 *= (2 * n) * (2 * n + 1); tu *= -t2; tv *= -t2; }
      u += tu / ((4 * n + 1) * f1);
      v += tv / ((4 * n + 3) * f2);
    }
    return { u: l * u, v: l * v, phi: th };
  }
  /* os elementos da espiral inteira: θs, Xs, Ys, p, q */
  function espiral(R, Ls) {
    if (!(R > 0) || !(Ls > 0)) return { theta: 0, xs: 0, ys: 0, p: 0, q: 0, k: 0 };
    var th = Ls / (2 * R), f = fresnel(Ls, R, Ls);
    return { theta: th, xs: f.u, ys: f.v, p: f.v - R * (1 - Math.cos(th)), q: f.u - R * Math.sin(th), k: 1 / (2 * R * Ls) };
  }

  /* ------------------------------------------------------------------ ESTACA (texto) */
  function estacaTxt(s, passo) {
    passo = passo > 0 ? passo : 20;
    if (!fin(s)) return "—";
    var neg = s < 0, v = Math.round(Math.abs(s) * 100) / 100, k = Math.floor(v / passo + 1e-9), r = Math.round((v - k * passo) * 100) / 100;
    if (r >= passo - 1e-9) { k++; r = 0; }
    return (neg ? "-" : "") + k + "+" + fmt(r, 2);
  }
  /* "12+5,40" → metros (aceita ponto ou vírgula; "12" = 12+0); falhou → null */
  function estacaNum(t, passo) {
    passo = passo > 0 ? passo : 20;
    var m = /^\s*(-)?\s*(\d+)\s*(?:\+\s*(\d+(?:[.,]\d+)?))?\s*$/.exec(txt(t)); if (!m) return null;
    var v = Number(m[2]) * passo + (m[3] ? Number(String(m[3]).replace(",", ".")) : 0);
    return m[1] ? -v : v;
  }

  /* ------------------------------------------------------------------ AZIMUTE E RUMO (texto) */
  function dmsTxt(g, casas) {
    var d = Math.floor(g + 1e-12), mf = (g - d) * 60, m = Math.floor(mf + 1e-9), sec = (mf - m) * 60;
    var f = Math.pow(10, casas || 0); sec = Math.round(sec * f) / f;
    if (sec >= 60) { sec = 0; m++; } if (m >= 60) { m = 0; d++; }
    return d + "°" + (m < 10 ? "0" : "") + m + "'" + (sec < 10 ? "0" : "") + fmt(sec, casas || 0) + "\"";
  }
  function azTxt(azRad, norte) { var g = (azRad * R2D + num(norte, 0)) % 360; if (g < 0) g += 360; return dmsTxt(g, 0); }
  function rumoTxt(azRad, norte) {
    var az = (azRad * R2D + num(norte, 0)) % 360; if (az < 0) az += 360;
    var q, a;
    if (az <= 90) { q = ["N", "E"]; a = az; } else if (az <= 180) { q = ["S", "E"]; a = 180 - az; } else if (az <= 270) { q = ["S", "W"]; a = az - 180; } else { q = ["N", "W"]; a = 360 - az; }
    return q[0] + " " + dmsTxt(a, 0) + " " + q[1];
  }

  /* ------------------------------------------------------------------ ENTRADA */
  /* def: { id, nome, pis: [{ x, z, r, ls }], estacaInicial (m), estaca (m, 20), anguloNorte, criterio } */
  function normalizar(def) {
    def = def || {};
    var pis = arr(def.pis).map(function (p) {
      var q = Array.isArray(p) ? { x: p[0], z: p[1], r: p[2], ls: p[3] } : (p || {});
      return { x: num(q.x, NaN), z: num(q.z, NaN), r: Math.max(0, num(q.r, 0)), ls: Math.max(0, num(q.ls, 0)) };
    });
    var c = def.criterio || {};
    return {
      id: def.id, nome: txt(def.nome), pis: pis, estacaInicial: num(def.estacaInicial, 0), estaca: num(def.estaca, 20) > 0 ? num(def.estaca, 20) : 20, anguloNorte: num(def.anguloNorte, 0),
      criterio: { raioMin: num(c.raioMin, null), lsMin: num(c.lsMin, null), tangenteMin: num(c.tangenteMin, null), superelevMax: num(c.superelevMax, null), fonte: txt(c.fonte) }
    };
  }

  /* ------------------------------------------------------------------ CÁLCULO */
  function calcular(defIn) {
    var def = normalizar(defIn), P = def.pis, n = P.length, avisos = [], pend = [], i;
    var A = { ok: false, def: def, avisos: avisos, pendencias: pend, curvas: [], tangentes: [], elementos: [], notaveis: [], estaca: def.estaca };
    if (n < 2) { A.motivo = "O eixo precisa de pelo menos 2 PIs (início e fim)."; return A; }
    for (i = 0; i < n; i++) if (!fin(P[i].x) || !fin(P[i].z)) { A.motivo = "PI " + i + " sem coordenada."; return A; }
    var az = [], len = [];
    for (i = 0; i + 1 < n; i++) {
      var dx = P[i + 1].x - P[i].x, dz = P[i + 1].z - P[i].z, L = Math.sqrt(dx * dx + dz * dz);
      if (L < 1e-6) { A.motivo = "PI " + i + " e PI " + (i + 1) + " coincidem."; return A; }
      az.push(azDe(dx, dz)); len.push(L);
    }
    /* as curvas */
    var cur = [], T = [];   /* T[i] = tangente total em cada PI */
    for (i = 0; i < n; i++) T.push(0);
    for (i = 1; i < n - 1; i++) {
      var p = P[i], dl = normDef(az[i] - az[i - 1]), AC = Math.abs(dl), c = { pi: i, r: p.r, ls: p.ls, delta: dl, ac: AC, sentido: dl >= 0 ? "D" : "E", sg: dl >= 0 ? 1 : -1, tem: false };
      if (p.r > 0 && AC > 1e-9) {
        if (AC > PI - 1e-6) { A.motivo = "PI " + i + ": deflexão de 180° (o eixo volta sobre si mesmo)."; A.curvas = cur; return A; }
        var e = espiral(p.r, p.ls), dc = AC - 2 * e.theta;
        if (dc < -1e-12) { A.motivo = "PI " + i + ": Ls = " + fmt(p.ls, 2) + " m é longo demais para R = " + fmt(p.r, 2) + " m e AC = " + fmt(AC * R2D, 4) + "° (2θs = " + fmt(2 * e.theta * R2D, 4) + "° passa de AC)."; A.curvas = cur; return A; }
        c.tem = true; c.esp = e; c.theta = e.theta; c.xs = e.xs; c.ys = e.ys; c.p = e.p; c.q = e.q;
        c.tt = e.q + (p.r + e.p) * Math.tan(AC / 2);
        c.dc = p.r * Math.max(0, dc); c.lc = c.dc + 2 * p.ls; c.ext = (p.r + e.p) / Math.cos(AC / 2) - p.r;
        T[i] = c.tt;
      } else if (p.r > 0 && AC <= 1e-9) avisos.push("PI " + i + ": raio informado mas as tangentes estão alinhadas (deflexão 0): sem curva.");
      else if (AC > 1e-9) avisos.push("PI " + i + ": quebra de direção de " + fmt(AC * R2D, 4) + "° sem curva (raio = 0): informar o raio.");
      cur.push(c);
      if (c.tem && p.ls > 0 && c.theta > 0 && c.theta >= PI / 4) avisos.push("PI " + i + ": θs = " + fmt(c.theta * R2D, 2) + "° é muito alto para a série da espiral (Ls > R·π/2): conferir Ls.");
    }
    /* a ordem das tangentes: o espaço entre o fim de uma curva e o começo da seguinte */
    var ok = true, tang = [];
    for (i = 0; i + 1 < n; i++) {
      var livre = len[i] - T[i] - T[i + 1];
      tang.push({ de: i, ate: i + 1, az: az[i], comprimentoPI: len[i], livre: livre });
      if (livre < -1e-6) {
        ok = false;
        avisos.push("As curvas dos PIs " + i + " e " + (i + 1) + " se SOBREPÕEM: a tangente entre elas teria " + fmt(livre, 3) + " m (as duas tangentes totais somam " + fmt(T[i] + T[i + 1], 3) + " m e o PI-a-PI tem só " + fmt(len[i], 3) + " m). Reduzir R ou Ls, ou afastar os PIs.");
      }
    }
    A.curvas = cur; A.tangentes = tang;
    if (!ok) { A.motivo = "Curvas que se sobrepõem."; A.sobreposicao = true; return A; }
    /* verificações com o critério informado */
    var cr = def.criterio, temCr = fin(cr.raioMin) || fin(cr.lsMin) || fin(cr.tangenteMin);
    cur.forEach(function (c0) {
      if (!c0.tem) return;
      if (fin(cr.raioMin) && c0.r < cr.raioMin - 1e-9) avisos.push("PI " + c0.pi + ": raio " + fmt(c0.r, 2) + " m abaixo do mínimo informado (" + fmt(cr.raioMin, 2) + " m" + (cr.fonte ? ", " + cr.fonte : "") + ").");
      if (fin(cr.lsMin) && c0.ls > 0 && c0.ls < cr.lsMin - 1e-9) avisos.push("PI " + c0.pi + ": Ls " + fmt(c0.ls, 2) + " m abaixo do mínimo informado (" + fmt(cr.lsMin, 2) + " m" + (cr.fonte ? ", " + cr.fonte : "") + ").");
    });
    if (fin(cr.tangenteMin)) tang.forEach(function (t) { if (t.livre < cr.tangenteMin - 1e-9 && t.livre >= -1e-6 && (t.de > 0 || t.ate < n - 1)) { var entreCurvas = t.de > 0 && t.ate < n - 1 && cur[t.de - 1].tem && cur[t.ate - 1].tem; if (entreCurvas) avisos.push("Tangente entre as curvas dos PIs " + t.de + " e " + t.ate + ": " + fmt(t.livre, 2) + " m, abaixo do mínimo informado (" + fmt(cr.tangenteMin, 2) + " m" + (cr.fonte ? ", " + cr.fonte : "") + ")."); } });
    if (cur.some(function (c0) { return c0.tem; }) && !temCr) pend.push("Informar critério de projeto (raio mínimo, Ls mínimo, tangente mínima e a fonte): as curvas não foram verificadas.");
    else if (cur.some(function (c0) { return c0.tem; })) {
      if (!fin(cr.raioMin)) pend.push("Informar o raio mínimo do critério de projeto (com a fonte).");
      if (!fin(cr.tangenteMin) && cur.filter(function (c0) { return c0.tem; }).length > 1) pend.push("Informar a tangente mínima entre curvas do critério de projeto (com a fonte).");
    }
    /* os elementos e o estaqueamento */
    var s = def.estacaInicial, E = [], px = P[0].x, pz = P[0].z, notav = [];
    function notavel(tipo, rot, st, x, zz, ci) { notav.push({ tipo: tipo, rotulo: rot, s: st, estaca: estacaTxt(st, def.estaca), x: x, z: zz, curva: ci }); }
    notavel("INICIO", "INÍCIO", s, px, pz, null);
    for (i = 0; i < n - 1; i++) {
      var tIn = dirDe(az[i]), Tfim = T[i + 1];
      var c1 = i + 1 < n - 1 ? cur[i] : null;   /* curva do PI i+1 (cur[k-1] é o PI k) */
      var ls0 = len[i] - T[i] - Tfim;   /* tangente livre entre o fim da curva anterior e o início da próxima */
      /* a reta */
      var x0 = px, z0 = pz;
      if (ls0 > 1e-9 || (i === 0 || i === n - 2)) E.push({ tipo: "reta", s0: s, s1: s + Math.max(0, ls0), len: Math.max(0, ls0), x0: x0, z0: z0, az: az[i] });
      s += Math.max(0, ls0);
      if (c1 && c1.tem) {
        var ts = [P[i + 1].x - tIn[0] * Tfim, P[i + 1].z - tIn[1] * Tfim], tOut = dirDe(az[i + 1]), st = [P[i + 1].x + tOut[0] * Tfim, P[i + 1].z + tOut[1] * Tfim];
        var sg = c1.sg, e1 = c1.esp, sTS = s, sSC = s + c1.ls, sCS = sSC + c1.dc, sST = sCS + c1.ls;
        c1.estacaPI = sTS + Tfim; c1.sTS = sTS; c1.sSC = sSC; c1.sCS = sCS; c1.sST = sST;
        c1.ts = ts; c1.st = st; c1.azEntrada = az[i]; c1.azSaida = az[i + 1];
        var posSC, azSC = az[i] + sg * e1.theta;
        if (c1.ls > 0) {
          E.push({ tipo: "espiral_in", s0: sTS, s1: sSC, len: c1.ls, x0: ts[0], z0: ts[1], az: az[i], sg: sg, r: c1.r, ls: c1.ls });
          var f = fresnel(c1.ls, c1.r, c1.ls), t0 = dirDe(az[i]), n0 = dirDireita(az[i]);
          posSC = [ts[0] + f.u * t0[0] + sg * f.v * n0[0], ts[1] + f.u * t0[1] + sg * f.v * n0[1]];
        } else posSC = ts;
        c1.sc = posSC;
        E.push({ tipo: "arco", s0: sSC, s1: sCS, len: c1.dc, x0: posSC[0], z0: posSC[1], az: azSC, sg: sg, r: c1.r });
        var tS = dirDe(azSC), nS = dirDireita(azSC), a2 = c1.dc / c1.r;
        c1.cs = [posSC[0] + c1.r * (Math.sin(a2) * tS[0] + sg * (1 - Math.cos(a2)) * nS[0]), posSC[1] + c1.r * (Math.sin(a2) * tS[1] + sg * (1 - Math.cos(a2)) * nS[1])];
        if (c1.ls > 0) E.push({ tipo: "espiral_out", s0: sCS, s1: sST, len: c1.ls, x0: st[0], z0: st[1], az: az[i + 1], sg: sg, r: c1.r, ls: c1.ls });
        /* o ponto do centro do arco, para o desenho */
        c1.centro = [posSC[0] + sg * c1.r * nS[0], posSC[1] + sg * c1.r * nS[1]];
        if (c1.ls > 0) {
          notavel("TS", "TS" + c1.pi, sTS, ts[0], ts[1], c1.pi); notavel("SC", "SC" + c1.pi, sSC, posSC[0], posSC[1], c1.pi);
          notavel("CS", "CS" + c1.pi, sCS, c1.cs[0], c1.cs[1], c1.pi); notavel("ST", "ST" + c1.pi, sST, st[0], st[1], c1.pi);
        } else { notavel("PC", "PC" + c1.pi, sTS, ts[0], ts[1], c1.pi); notavel("PT", "PT" + c1.pi, sST, st[0], st[1], c1.pi); }
        s = sST; px = st[0]; pz = st[1];
      } else {
        /* sem curva neste PI: o eixo segue até ele (o fim da reta já está em s) */
        px = P[i + 1].x; pz = P[i + 1].z;
        if (i + 1 < n - 1) { c1 = cur[i]; c1.estacaPI = s; }
      }
    }
    /* o último trecho já foi a reta do laço (i = n−2) */
    A.sFim = s; A.comprimento = s - def.estacaInicial;
    notavel("FIM", "FIM", s, P[n - 1].x, P[n - 1].z, null);
    notav.sort(function (a, b) { return a.s - b.s; });
    A.elementos = E; A.notaveis = notav; A.ok = true;
    /* a estaca dos PIs (para a tabela) */
    A.pis = P.map(function (q, k) {
      var est = k === 0 ? def.estacaInicial : (k === n - 1 ? s : (cur[k - 1].estacaPI != null ? cur[k - 1].estacaPI : null));
      return { i: k, x: q.x, z: q.z, r: q.r, ls: q.ls, s: est, estaca: est != null ? estacaTxt(est, def.estaca) : "—" };
    });
    /* tangentes: estaca de início e fim, rumos */
    A.tangentes.forEach(function (t) {
      t.azTxt = azTxt(t.az, def.anguloNorte); t.rumo = rumoTxt(t.az, def.anguloNorte);
    });
    /* auto-verificação do fechamento: o começo do arco bate com o fim (CS) calculado pela espiral de saída (erro em m) */
    var maxErro = 0;
    cur.forEach(function (c0) {
      if (!c0.tem || !c0.ls) return;
      var q1 = posicaoElemento(E.filter(function (e2) { return e2.tipo === "espiral_out" && Math.abs(e2.s0 - c0.sCS) < 1e-9; })[0], c0.sCS);
      var er = Math.sqrt(Math.pow(q1.x - c0.cs[0], 2) + Math.pow(q1.z - c0.cs[1], 2)); if (er > maxErro) maxErro = er; c0.erroFechamento = er;
    });
    A.erroFechamento = maxErro;
    if (maxErro > 1e-4) avisos.push("Fechamento da curva com transição: erro de " + fmt(maxErro, 6) + " m entre o arco e a espiral de saída (conferir R e Ls).");
    return A;
  }

  /* ------------------------------------------------------------------ POSIÇÃO */
  function posicaoElemento(e, s) {
    var l = s - e.s0, t, nn, f;
    if (e.tipo === "reta") { t = dirDe(e.az); return { x: e.x0 + t[0] * l, z: e.z0 + t[1] * l, az: e.az }; }
    if (e.tipo === "espiral_in") {
      f = fresnel(l, e.r, e.ls); t = dirDe(e.az); nn = dirDireita(e.az);
      return { x: e.x0 + f.u * t[0] + e.sg * f.v * nn[0], z: e.z0 + f.u * t[1] + e.sg * f.v * nn[1], az: e.az + e.sg * f.phi };
    }
    if (e.tipo === "arco") {
      var a = l / e.r; t = dirDe(e.az); nn = dirDireita(e.az);
      return { x: e.x0 + e.r * (Math.sin(a) * t[0] + e.sg * (1 - Math.cos(a)) * nn[0]), z: e.z0 + e.r * (Math.sin(a) * t[1] + e.sg * (1 - Math.cos(a)) * nn[1]), az: e.az + e.sg * a };
    }
    /* espiral_out: caminha de trás para a frente a partir do ST */
    var lr = e.s1 - s; f = fresnel(lr, e.r, e.ls);
    var azr = e.az + PI, tr = dirDe(azr), nr = dirDireita(azr), sgr = -e.sg;
    return { x: e.x0 + f.u * tr[0] + sgr * f.v * nr[0], z: e.z0 + f.u * tr[1] + sgr * f.v * nr[1], az: e.az - e.sg * f.phi };
  }
  function elementoEm(A, s) {
    var E = A.elementos, lo = 0, hi = E.length - 1;
    if (!E.length) return null;
    if (s <= E[0].s0) return E[0];
    if (s >= E[hi].s1) return E[hi];
    while (lo < hi) { var m = (lo + hi + 1) >> 1; if (E[m].s0 <= s) lo = m; else hi = m - 1; }
    return E[lo];
  }
  /* a estaca s (m) com afastamento off (m, + à direita) → { x, z, az (rad), s, off } */
  function coordenada(A, s, off) {
    if (!A || !A.ok) return null;
    var e = elementoEm(A, s); if (!e) return null;
    var sp = s;
    /* fora do traçado: estende a primeira e a última retas */
    var q = posicaoElemento(e, sp), o = num(off, 0), nn = dirDireita(q.az);
    return { x: q.x + o * nn[0], z: q.z + o * nn[1], az: normAz(q.az), s: s, off: o };
  }
  /* x, z → { s, off (+ direita), x, z (pé da perpendicular), az, dist } */
  function estacaDe(A, x, z) {
    if (!A || !A.ok) return null;
    var best = null, E = A.elementos;
    function considera(e, s) {
      var q = posicaoElemento(e, s), nn = dirDireita(q.az), off = (x - q.x) * nn[0] + (z - q.z) * nn[1], d = Math.sqrt((x - q.x) * (x - q.x) + (z - q.z) * (z - q.z));
      /* o resíduo ao longo da tangente tem de ser ~0 (pé da perpendicular) */
      if (!best || d < best.dist - 1e-12) best = { s: s, off: off, x: q.x, z: q.z, az: normAz(q.az), dist: d, elemento: e.tipo };
    }
    function f(e, s) { var q = posicaoElemento(e, s), t = dirDe(q.az); return (q.x - x) * t[0] + (q.z - z) * t[1]; }   /* (P − Q)·t: cresce com s perto do pé */
    E.forEach(function (e, k) {
      var s0 = e.s0, s1 = e.s1, ini = k === 0, fim = k === E.length - 1;
      if (e.tipo === "reta") {
        var t = dirDe(e.az), l = (x - e.x0) * t[0] + (z - e.z0) * t[1];
        if (!ini && l < 0) l = 0; if (!fim && l > e.len) l = e.len;
        considera(e, e.s0 + l); return;
      }
      /* espiral e arco: amostra e refina por bissecção em f(s) = 0 */
      var N = Math.max(8, Math.ceil(e.len / 1.5)), melhor = s0, md = Infinity, i0, qq, d;
      for (i0 = 0; i0 <= N; i0++) { var sa = s0 + (s1 - s0) * i0 / N; qq = posicaoElemento(e, sa); d = Math.pow(qq.x - x, 2) + Math.pow(qq.z - z, 2); if (d < md) { md = d; melhor = sa; } }
      var a = Math.max(s0, melhor - (s1 - s0) / N), b = Math.min(s1, melhor + (s1 - s0) / N), fa = f(e, a), fb = f(e, b);
      if (fa > 0) { considera(e, a); return; }
      if (fb < 0) { considera(e, b); return; }
      for (var it = 0; it < 70; it++) { var m = (a + b) / 2, fm0 = f(e, m); if (fm0 < 0) a = m; else b = m; }
      considera(e, (a + b) / 2);
    });
    return best;
  }

  /* ------------------------------------------------------------------ DISCRETIZAÇÃO */
  /* a polilinha do eixo: retas só nas pontas, curvas a cada `passo` metros ou menos → [{ s, x, z, az }] */
  function polilinha(A, passo) {
    if (!A || !A.ok) return [];
    passo = passo > 0 ? passo : 1;
    var out = [];
    function put(e, s) { var q = posicaoElemento(e, s); out.push({ s: s, x: q.x, z: q.z, az: q.az }); }
    A.elementos.forEach(function (e) {
      if (e.len <= 1e-9 && e.tipo === "reta") { if (!out.length) put(e, e.s0); return; }
      if (e.tipo === "reta") { if (!out.length || Math.abs(out[out.length - 1].s - e.s0) > 1e-9) put(e, e.s0); put(e, e.s1); return; }
      var N = Math.max(2, Math.ceil(e.len / passo));
      for (var i = 0; i <= N; i++) { var s = e.s0 + e.len * i / N; if (i === 0 && out.length && Math.abs(out[out.length - 1].s - s) < 1e-9) continue; put(e, s); }
    });
    return out;
  }
  /* as estacas (20 m) dentro do eixo, mais os pontos notáveis (ordenados) → [{ s, estaca, tipo, rotulo }] */
  function estacas(A, passo, comNotaveis) {
    if (!A || !A.ok) return [];
    passo = passo > 0 ? passo : A.estaca;
    var out = [], s0 = A.def.estacaInicial, s1 = A.sFim, k = Math.ceil(s0 / passo - 1e-9);
    for (var s = k * passo; s <= s1 + 1e-9; s += passo) out.push({ s: Math.round(s * 1e6) / 1e6, estaca: estacaTxt(s, A.estaca), tipo: "ESTACA", rotulo: "" });
    if (comNotaveis !== false) A.notaveis.forEach(function (nv) { out.push({ s: nv.s, estaca: nv.estaca, tipo: nv.tipo, rotulo: nv.rotulo }); });
    out.sort(function (a, b) { return a.s - b.s || (a.tipo === "ESTACA" ? -1 : 1); });
    /* mesma estaca: junta (a notável vence o texto) */
    var f = [];
    out.forEach(function (o) { var u = f[f.length - 1]; if (u && Math.abs(u.s - o.s) < 1e-6) { if (o.tipo !== "ESTACA") { u.tipo = o.tipo; u.rotulo = o.rotulo; } } else f.push(o); });
    return f;
  }

  /* ------------------------------------------------------------------ TABELAS */
  function tabelaCurvas(A) {
    if (!A) return [];
    return A.curvas.filter(function (c) { return c.tem; }).map(function (c, k) {
      var transicao = c.ls > 0;
      return {
        n: k + 1, pi: c.pi, estacaPI: c.estacaPI, estacaPITxt: estacaTxt(c.estacaPI, A.estaca), tipo: transicao ? "espiral" : "circular", sentido: c.sentido,
        deltaGraus: c.delta * R2D, acGraus: c.ac * R2D, acTxt: dmtxt(c.ac), r: c.r, ls: c.ls, thetaGraus: c.theta * R2D, xs: c.xs, ys: c.ys, p: c.p, q: c.q,
        tt: c.tt, dc: c.dc, lc: c.lc, e: c.ext, ts: c.sTS, sc: transicao ? c.sSC : null, cs: transicao ? c.sCS : null, st: c.sST,
        rotTS: transicao ? "TS" : "PC", rotST: transicao ? "ST" : "PT",
        estacaTS: estacaTxt(c.sTS, A.estaca), estacaSC: transicao ? estacaTxt(c.sSC, A.estaca) : "", estacaCS: transicao ? estacaTxt(c.sCS, A.estaca) : "", estacaST: estacaTxt(c.sST, A.estaca),
        azEntrada: azTxt(c.azEntrada, A.def.anguloNorte), azSaida: azTxt(c.azSaida, A.def.anguloNorte), rumoEntrada: rumoTxt(c.azEntrada, A.def.anguloNorte), rumoSaida: rumoTxt(c.azSaida, A.def.anguloNorte)
      };
    });
  }
  function dmtxt(rad) { return dmsTxt(rad * R2D, 0); }
  function csvCurvas(A, opts) {
    opts = opts || {};
    var sep = opts.sep || ";", dec = sep === ";" ? "," : ".";
    function v(x, c) { if (!fin(x)) return ""; var t = (Math.round(x * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c); return dec === "," ? t.replace(".", ",") : t; }
    function et(t) { return dec === "," ? t : String(t).replace(",", "."); }   /* a estaca "12+5,40" não pode ter vírgula quando a vírgula separa as colunas */
    var L = [["Curva", "PI", "Tipo", "Sentido", "Estaca PI", "AC (graus)", "R (m)", "Ls (m)", "thetas (graus)", "Xs (m)", "Ys (m)", "p (m)", "q (m)", "Tt (m)", "Dc (m)", "E (m)", "TS/PC", "SC", "CS", "ST/PT"].join(sep)];
    tabelaCurvas(A).forEach(function (c) {
      L.push([c.n, c.pi, c.tipo, c.sentido, et(c.estacaPITxt), v(c.acGraus, 6), v(c.r, 3), v(c.ls, 3), v(c.thetaGraus, 6), v(c.xs, 4), v(c.ys, 4), v(c.p, 4), v(c.q, 4), v(c.tt, 3), v(c.dc, 3), v(c.e, 3), et(c.estacaTS), et(c.estacaSC), et(c.estacaCS), et(c.estacaST)].join(sep));
    });
    return L.join("\r\n");
  }

  var InfEixo = {
    VERSAO: 1, normalizar: normalizar, calcular: calcular, coordenada: coordenada, estacaDe: estacaDe, polilinha: polilinha, estacas: estacas,
    estacaTxt: estacaTxt, estacaNum: estacaNum, azTxt: azTxt, rumoTxt: rumoTxt, tabelaCurvas: tabelaCurvas, csvCurvas: csvCurvas,
    espiral: espiral, fresnel: fresnel, posicaoElemento: posicaoElemento, elementoEm: elementoEm, azDe: azDe, dirDe: dirDe, dirDireita: dirDireita, normAz: normAz
  };
  global.InfEixo = InfEixo;
  if (typeof module !== "undefined" && module.exports) module.exports = InfEixo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
