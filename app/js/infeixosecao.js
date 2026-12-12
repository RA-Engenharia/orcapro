/* =====================================================================
 * infeixosecao.js — SUPERELEVAÇÃO, SEÇÃO NO EIXO E NOTAS DE SERVIÇO (INF-3, NativBIM Infra). Motor PURO (ES5).
 *
 * SEÇÃO SIMPLES (entrada): larguraE, larguraD (m, do eixo à borda) e o caimento normal (%, cada lado cai para fora do eixo).
 * SUPERELEVAÇÃO POR CURVA (entrada, nada embutido): { pi, e (%), lt (m, só curva circular simples), fracao (0 a 1: parte de lt
 *   que fica ANTES do PC; padrão 0,5 = premissa do projetista, declarada), sl (superlargura, m) }.
 *   · curva com transição: a transição vai do TS ao SC (entrada) e do CS ao ST (saída), lt = Ls;
 *   · curva simples: a transição tem lt metros, com `fracao` antes do PC (e, na saída, depois do PT).
 *   Giro em torno do EIXO. Seja cn o caimento normal e u ∈ [0, 1] o avanço da transição (0 = seção normal, 1 = superelevação cheia e):
 *     lado de FORA da curva: i_fora(u) = cn − u·(cn + e)   (cai para fora; negativo = sobe)
 *     lado de DENTRO:        i_dentro = cn enquanto i_fora ≥ −cn (desabaulamento); depois gira junto: i_dentro = −i_fora
 *   (i = queda para fora do eixo, m/m; a borda fica em  cota do eixo − i·largura). Cheia: fora sobe e, dentro cai e.
 *   A superlargura sl entra no lado de dentro, linear com u.
 *   Fora da curva a seção é a normal. Transições que se sobrepõem → aviso.
 *
 * secaoNoEixo(via, s) devolve a cota do eixo (greide), a superelevação, a posição em planta e as bordas — o que o corredor
 * (INF-4) consome.
 * NOTAS DE SERVIÇO: por estaca, terreno, greide, cota vermelha, rampa, bordas e a seção do terreno × plataforma (áreas exatas
 * sobre a triangulação) → volumes pelas médias das áreas (mesmo método da terraplenagem, etapa 1) → Brückner pelo eixo
 * (js/infterrabruckner.js). SÓ a plataforma da pista (prisma entre as bordas): talude, camadas e valas são da INF-4.
 * Teste: node tools/test-infeixosecao.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function PF() { return dep("InfEixoPerfil", "./infeixoperfil.js"); }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function BR() { return dep("InfTerraBruckner", "./infterrabruckner.js"); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fmt(v, c) { return fin(v) ? (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }

  /* ------------------------------------------------------------------ ENTRADA */
  function normSecao(def) {
    def = def || {};
    var lp = num(def.larguraPista, null), le = num(def.larguraE, lp != null ? lp / 2 : 3.5), ld = num(def.larguraD, lp != null ? lp / 2 : 3.5);
    return {
      larguraE: Math.max(0, le), larguraD: Math.max(0, ld), caimento: Math.max(0, num(def.caimento, 2)) / 100,
      super: arr(def.super).map(function (s) { return { pi: num(s && s.pi, null), e: Math.max(0, num(s && s.e, 0)) / 100, lt: Math.max(0, num(s && s.lt, 0)), fracao: Math.min(1, Math.max(0, num(s && s.fracao, 0.5))), sl: Math.max(0, num(s && s.sl, 0)) }; }),
      criterioSuperelevMax: num(def.superelevMax, null) == null ? null : num(def.superelevMax, null) / 100, fonte: def.fonte == null ? "" : String(def.fonte)
    };
  }

  /* ------------------------------------------------------------------ SUPERELEVAÇÃO */
  /* o diagrama de cada curva: as estacas onde a transição começa e termina (entrada e saída) */
  function diagramas(A, secao, avisos, pend) {
    var out = [];
    arr(A.curvas).forEach(function (c) {
      if (!c.tem) return;
      var sp = null; secao.super.forEach(function (q) { if (q.pi === c.pi) sp = q; });
      if (!sp || !(sp.e > 0)) { pend.push("Curva do PI " + c.pi + ": superelevação não informada — a seção fica NORMAL (sem superelevação) nesta curva."); return; }
      var d = { pi: c.pi, sentido: c.sentido, sg: c.sg, e: sp.e, sl: sp.sl, lt: c.ls > 0 ? c.ls : sp.lt };
      if (c.ls > 0) { d.in0 = c.sTS; d.in1 = c.sSC; d.out0 = c.sCS; d.out1 = c.sST; d.tipo = "espiral"; }
      else {
        if (!(sp.lt > 0)) { pend.push("Curva circular simples do PI " + c.pi + ": informar o comprimento de transição da superelevação (lt) — sem ele a seção fica NORMAL."); return; }
        d.in0 = c.sTS - sp.fracao * sp.lt; d.in1 = c.sTS + (1 - sp.fracao) * sp.lt; d.out0 = c.sST - (1 - sp.fracao) * sp.lt; d.out1 = c.sST + sp.fracao * sp.lt; d.tipo = "simples"; d.fracao = sp.fracao;
        if (d.in1 > d.out0 + 1e-9) { avisos.push("Curva do PI " + c.pi + ": a transição (" + fmt(sp.lt, 2) + " m) é maior que a curva circular (" + fmt(c.lc, 2) + " m): a superelevação cheia não é atingida."); }
      }
      if (d.in0 < A.def.estacaInicial - 1e-9) avisos.push("Curva do PI " + c.pi + ": a transição começa antes do início do eixo.");
      if (d.out1 > A.sFim + 1e-9) avisos.push("Curva do PI " + c.pi + ": a transição termina depois do fim do eixo.");
      if (fin(secao.criterioSuperelevMax) && sp.e > secao.criterioSuperelevMax + 1e-12) avisos.push("Curva do PI " + c.pi + ": superelevação " + fmt(sp.e * 100, 2) + " % passa do máximo informado (" + fmt(secao.criterioSuperelevMax * 100, 2) + " %" + (secao.fonte ? ", " + secao.fonte : "") + ").");
      /* o diagrama em nós (estaca, queda do lado esquerdo e direito) */
      var cn = secao.caimento, f = function (u) { return iDe(c.sg, cn, d.e, u); };
      var u1 = Math.min(1, cn / (cn + d.e)), u2 = Math.min(1, 2 * cn / (cn + d.e));
      var nosU = [[0, "início da transição"], [u1, "lado de fora plano (desabaulamento)"], [u2, "seção num só plano (caimento normal)"], [1, "superelevação cheia"]];
      d.nosEntrada = nosU.map(function (nu) { var s = d.in0 + nu[0] * (d.in1 - d.in0), i = f(nu[0]); return { s: s, u: nu[0], iE: i.iE, iD: i.iD, rotulo: nu[1] }; });
      d.nosSaida = nosU.slice().reverse().map(function (nu) { var s = d.out1 - nu[0] * (d.out1 - d.out0), i = f(nu[0]); return { s: s, u: nu[0], iE: i.iE, iD: i.iD, rotulo: nu[1] }; });
      out.push(d);
    });
    /* sobreposição entre transições */
    out.sort(function (a, b) { return a.in0 - b.in0; });
    for (var i = 0; i + 1 < out.length; i++) if (out[i].out1 > out[i + 1].in0 + 1e-9) avisos.push("As transições de superelevação das curvas dos PIs " + out[i].pi + " e " + out[i + 1].pi + " se sobrepõem (" + fmt(out[i].out1 - out[i + 1].in0, 2) + " m): a seção usa a curva de maior avanço nesse trecho.");
    return out;
  }
  /* quedas (m/m) dos dois lados, para curva de sentido sg (+1 = direita), caimento cn, superelevação e, avanço u */
  function iDe(sg, cn, e, u) {
    var fora = cn - u * (cn + e), dentro = fora >= -cn ? cn : -fora;
    return sg > 0 ? { iE: fora, iD: dentro } : { iE: dentro, iD: fora };
  }
  function avanco(d, s) {
    if (s <= d.in0 || s >= d.out1) return 0;
    if (s < d.in1) return (s - d.in0) / (d.in1 - d.in0);
    if (s <= d.out0) return 1;
    return (d.out1 - s) / (d.out1 - d.out0);
  }

  /* ------------------------------------------------------------------ A VIA */
  /* via = { A (eixo), G (greide), secao, diagramas, avisos, pendencias } */
  function criarVia(A, G, secaoDef) {
    var secao = normSecao(secaoDef), avisos = [], pend = [];
    var via = { ok: false, A: A, G: G, secao: secao, avisos: avisos, pendencias: pend, diagramas: [] };
    if (!A || !A.ok) { via.motivo = "Eixo inválido."; return via; }
    if (!G || !G.ok) { via.motivo = "Greide inválido."; return via; }
    via.diagramas = diagramas(A, secao, avisos, pend);
    if (G.s0 > A.def.estacaInicial + 1e-9 || G.s1 < A.sFim - 1e-9) avisos.push("O greide (" + fmt(G.s0, 2) + " a " + fmt(G.s1, 2) + " m) não cobre o eixo inteiro (" + fmt(A.def.estacaInicial, 2) + " a " + fmt(A.sFim, 2) + " m): fora dele a rampa da ponta é prolongada.");
    via.ok = true;
    via.secaoNoEixo = function (s) { return secaoNoEixo(via, s); };
    return via;
  }
  function secaoNoEixo(via, s) {
    var X = EX(), P = PF(), A = via.A, sec = via.secao, q = X.coordenada(A, s, 0), best = null, bu = 0;
    via.diagramas.forEach(function (d) { var u = avanco(d, s); if (u > bu + 1e-12) { bu = u; best = d; } });
    var cn = sec.caimento, i = best ? iDe(best.sg, cn, best.e, bu) : { iE: cn, iD: cn };
    var wE = sec.larguraE, wD = sec.larguraD;
    if (best && best.sl > 0) { if (best.sg > 0) wD += best.sl * bu; else wE += best.sl * bu; }
    var y = P.cota(via.G, s), nn = X.dirDireita(q.az);
    var regime = !best || bu <= 0 ? "tangente" : (bu >= 1 ? "curva" : "transicao");
    function borda(w, lado) { var off = lado * w; return { off: off, x: q.x + nn[0] * off, z: q.z + nn[1] * off }; }
    var bE = borda(wE, -1), bD = borda(wD, 1);
    bE.cota = y - i.iE * wE; bD.cota = y - i.iD * wD;
    return { s: s, estaca: X.estacaTxt(s, A.estaca), x: q.x, z: q.z, az: q.az, cotaEixo: y, rampa: P.rampa(via.G, s), curva: best ? best.pi : null, regime: regime, u: bu,
      iE: i.iE, iD: i.iD, superelevacao: (i.iD - i.iE) / 2, larguraE: wE, larguraD: wD, bordaE: bE, bordaD: bD };
  }

  /* ------------------------------------------------------------------ SEÇÃO DO TERRENO × PLATAFORMA */
  /* áreas de corte e de aterro (m²) entre a plataforma (E–eixo–D) e o terreno, EXATAS sobre a triangulação */
  function areaSecao(via, S, sc) {
    var B = BT(), P = PF(), eixoX = sc.x, eixoZ = sc.z, nn = EX().dirDireita(sc.az);
    var a = { x: sc.bordaE.x, z: sc.bordaE.z }, b = { x: sc.bordaD.x, z: sc.bordaD.z }, oE = sc.bordaE.off, oD = sc.bordaD.off;
    var ts = P.cruzamentos(S, a.x, a.z, b.x, b.z), offs = [oE, 0, oD], i;
    ts.forEach(function (t) { offs.push(oE + t * (oD - oE)); });
    offs.sort(function (p, q) { return p - q; });
    var us = []; offs.forEach(function (o) { if (!us.length || o - us[us.length - 1] > 1e-9) us.push(o); });
    function proj(o) { return o <= 0 ? sc.cotaEixo + (sc.bordaE.cota - sc.cotaEixo) * (oE !== 0 ? o / oE : 0) : sc.cotaEixo + (sc.bordaD.cota - sc.cotaEixo) * (oD !== 0 ? o / oD : 0); }
    var dd = us.map(function (o) { var x = eixoX + nn[0] * o, z = eixoZ + nn[1] * o, y = P.cotaTol(S, x, z, eixoX, eixoZ); return y == null ? null : y - proj(o); });
    var corte = 0, aterro = 0, falhas = 0;
    for (i = 0; i + 1 < us.length; i++) {
      var d0 = dd[i], d1 = dd[i + 1], L = us[i + 1] - us[i];
      if (d0 == null || d1 == null) { if (L > 1e-6) falhas++; continue; }
      if (d0 >= 0 && d1 >= 0) corte += (d0 + d1) / 2 * L;
      else if (d0 <= 0 && d1 <= 0) aterro += -(d0 + d1) / 2 * L;
      else { var tz = d0 / (d0 - d1) * L, a1 = Math.abs(d0) * tz / 2, a2 = Math.abs(d1) * (L - tz) / 2; if (d0 > 0) { corte += a1; aterro += a2; } else { aterro += a1; corte += a2; } }
    }
    return { corte: corte, aterro: aterro, falhas: falhas, nQuebras: us.length };
  }

  /* ------------------------------------------------------------------ NOTAS DE SERVIÇO */
  /* opts: passo (m, padrão = a estaca do eixo), fh (fator de homogeneização), porPIV (inclui PCV, PTV) */
  function notasServico(via, S, opts) {
    opts = opts || {};
    var X = EX(), P = PF(), B = BT(), BRK = BR(), avisos = [], pend = [];
    var R = { ok: false, avisos: avisos, pendencias: pend, linhas: [] };
    if (!via || !via.ok) { R.motivo = "Via inválida."; return R; }
    if (!S || !S.ok) { R.motivo = "Sem terreno (superfície)."; return R; }
    var A = via.A, G = via.G, perfil = P.perfilTerreno(A, S, { passo: opts.passo }), lista = X.estacas(A, opts.passo > 0 ? opts.passo : A.estaca, true), fh = num(opts.fh, null);
    if (fh == null || !(fh > 0)) { pend.push("Fh (fator de homogeneização) não informado: usado 1,000 — informar com a fonte (ensaio do solo)."); fh = 1; }
    /* as estacas dos PCV e PTV e dos extremos do greide entram, para a seção do eixo ter a quebra */
    G.notaveis.forEach(function (nv) { if (nv.tipo === "PCV" || nv.tipo === "PTV" || nv.tipo === "MAX" || nv.tipo === "MIN") if (nv.s >= A.def.estacaInicial - 1e-9 && nv.s <= A.sFim + 1e-9) lista.push({ s: nv.s, estaca: X.estacaTxt(nv.s, A.estaca), tipo: nv.tipo, rotulo: nv.rotulo }); });
    lista.sort(function (a, b) { return a.s - b.s || (a.tipo === "ESTACA" ? 1 : -1); });
    var l2 = []; lista.forEach(function (e) { var u = l2[l2.length - 1]; if (u && Math.abs(u.s - e.s) < 1e-6) { if (u.tipo === "ESTACA") { u.tipo = e.tipo; u.rotulo = e.rotulo; } } else l2.push({ s: e.s, estaca: e.estaca, tipo: e.tipo, rotulo: e.rotulo }); });
    var prev = null, somaC = 0, somaA = 0, semTerreno = 0, falhasArea = 0;
    l2.forEach(function (e) {
      var sc = secaoNoEixo(via, e.s), yT = P.cotaTerreno(perfil, e.s), yG = sc.cotaEixo;
      var tE = P.cotaTol(S, sc.bordaE.x, sc.bordaE.z, sc.x, sc.z), tD = P.cotaTol(S, sc.bordaD.x, sc.bordaD.z, sc.x, sc.z);
      var cv = yT != null ? yG - yT : null;
      var ln = { s: e.s, estaca: e.estaca, tipo: e.tipo, rotulo: e.rotulo, x: sc.x, z: sc.z, cotaTerreno: yT, cotaGreide: yG, cotaVermelha: cv, situacao: cv == null ? null : (cv > 1e-9 ? "aterro" : (cv < -1e-9 ? "corte" : "zero")),
        rampaPct: sc.rampa != null ? sc.rampa * 100 : null, superelevacaoPct: sc.superelevacao * 100, regime: sc.regime,
        offE: sc.bordaE.off, offD: sc.bordaD.off, cotaBordaE: sc.bordaE.cota, cotaBordaD: sc.bordaD.cota, terrenoBordaE: tE, terrenoBordaD: tD,
        cvBordaE: tE != null ? sc.bordaE.cota - tE : null, cvBordaD: tD != null ? sc.bordaD.cota - tD : null };
      if (yT == null) { semTerreno++; ln.areaCorte = null; ln.areaAterro = null; }
      else {
        var ar = areaSecao(via, S, sc); ln.areaCorte = ar.corte; ln.areaAterro = ar.aterro; falhasArea += ar.falhas;
        if (prev && prev.areaCorte != null) {
          var Ls = e.s - prev.s; ln.intervalo = Ls;
          ln.volCorte = (prev.areaCorte + ln.areaCorte) / 2 * Ls; ln.volAterro = (prev.areaAterro + ln.areaAterro) / 2 * Ls; somaC += ln.volCorte; somaA += ln.volAterro;
        }
      }
      R.linhas.push(ln); prev = ln;
    });
    if (semTerreno) avisos.push(semTerreno + " estaca(s) fora da área levantada: sem terreno, sem cota vermelha e sem volume.");
    if (falhasArea) avisos.push(falhasArea + " trecho(s) de seção fora da área levantada: a área daquela seção ficou incompleta.");
    R.volCorte = somaC; R.volAterro = somaA; R.fh = fh; R.perfil = perfil;
    var est = R.linhas.filter(function (l) { return l.areaCorte != null; }).map(function (l, k) { return { s: l.s, volC: l.volCorte || 0, volA: l.volAterro || 0, estaca: l.estaca }; });
    if (est.length >= 2 && BRK) { R.linear = BRK.linear(est, { fh: fh }); R.resumo = R.linear.ok ? BRK.resumo(R.linear, { dmtBotaFora: opts.dmtBotaFora, dmtEmprestimo: opts.dmtEmprestimo }) : null; }
    R.ok = true;
    R.texto = "Notas de serviço do eixo " + (A.def.nome || "") + ": " + R.linhas.length + " estacas. Seção = plataforma da pista (do bordo esquerdo ao direito, passando pelo eixo, com superelevação e superlargura) × terreno, áreas exatas sobre a triangulação (cada quebra do terreno na seção); volume entre estações = média das áreas × distância (mesmo método da terraplenagem). Diagrama de Brückner linear pelas estações, com Fh = " + fmt(fh, 3) + ". Sem taludes, camadas do pavimento, valas e bota-fora de material: isso é da INF-4.";
    return R;
  }
  /* CSV das notas (sep ";" com decimal vírgula, ou "," com decimal ponto) */
  function csvNotas(R, opts) {
    opts = opts || {};
    var sep = opts.sep || ";", dec = sep === ";" ? "," : ".";
    function v(x, c) { if (x == null || !isFinite(x)) return ""; var t = (Math.round(x * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c); return dec === "," ? t.replace(".", ",") : t; }
    function et(t) { return dec === "," ? t : String(t).replace(",", "."); }
    var L = [["Estaca", "Ponto", "Estaca (m)", "Cota terreno", "Cota greide", "Cota vermelha", "Rampa (%)", "Superelevacao (%)", "Off E", "Cota borda E", "CV borda E", "Off D", "Cota borda D", "CV borda D", "Area corte (m2)", "Area aterro (m2)", "Vol. corte (m3)", "Vol. aterro (m3)"].join(sep)];
    arr(R && R.linhas).forEach(function (l) {
      L.push([et(l.estaca), l.rotulo || "", v(l.s, 3), v(l.cotaTerreno, 3), v(l.cotaGreide, 3), v(l.cotaVermelha, 3), v(l.rampaPct, 3), v(l.superelevacaoPct, 2), v(l.offE, 3), v(l.cotaBordaE, 3), v(l.cvBordaE, 3), v(l.offD, 3), v(l.cotaBordaD, 3), v(l.cvBordaD, 3), v(l.areaCorte, 3), v(l.areaAterro, 3), v(l.volCorte, 3), v(l.volAterro, 3)].join(sep));
    });
    if (R && R.ok) { L.push(""); L.push(["Total", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", v(R.volCorte, 3), v(R.volAterro, 3)].join(sep)); }
    return L.join("\r\n");
  }

  var InfEixoSecao = { VERSAO: 1, normSecao: normSecao, iDe: iDe, avanco: avanco, criarVia: criarVia, secaoNoEixo: secaoNoEixo, areaSecao: areaSecao, notasServico: notasServico, csvNotas: csvNotas };
  global.InfEixoSecao = InfEixoSecao;
  if (typeof module !== "undefined" && module.exports) module.exports = InfEixoSecao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
