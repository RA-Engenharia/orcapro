/* =====================================================================
 * fundbaldrame.js — BALDRAME (viga de fundação) sob parede: viga contínua sobre os apoios (sapatas ou blocos), com
 * envoltória de cargas alternadas; dimensionamento e detalhamento pelos mesmos motores das vigas do app
 * (js/concviga.js e js/concdetalhe.js, NBR 6118). Motor PURO (ES5). Cálculo de apoio — o engenheiro confere (ART).
 *
 *   FundBaldrame.calcular({ vaos:[m], bw (cm), h (cm), apoio (cm, largura do apoio), fck, caa,
 *       parede:{ espessura:"9"|"11.5"|"14"|"19"|"" , revest:0|1|2 (cm por face), altura (m) },
 *       gExtra (kN/m), q (kN/m),
 *       ferros: opcional, o mesmo opc.fixo do ConcViga ({positivo, negEsq, negDir, porta, estribo:{phi,s,sPontas}, pele}); vale
 *               para todos os vãos; o que não vier fica automático. Com ferros, quantitativos.acoAutoKg traz o automático. })
 *
 * ⚠ O baldrame é calculado apoiado SÓ nas sapatas/blocos (o solo sob ele não é contado, a favor da segurança).
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function VG() { return dep("ConcViga", "./concviga.js"); }
  function CD() { return dep("ConcDetalhe", "./concdetalhe.js"); }
  function DC() { return dep("ConcDadosCalc", "./concdadoscalc.js"); }
  function cv(k, d) { var X = DC(); return X ? X.v(k, d) : d; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }

  /* "4 3,5 4" ou "4; 3,5; 4" → [4, 3.5, 4] (vírgula é decimal) */
  function lerVaos(t) { return String(t || "").split(/[\s;]+/).filter(Boolean).map(function (x) { return num(x, NaN); }); }

  /* peso da parede de bloco cerâmico (NBR 6120, Tabela 2), kN/m² de parede */
  function pesoParede(espessura, revest) {
    var T = cv("alvenariaVedacaoCeramicaFuroHorizontalKNm2", null), i = T ? T.espessurasCm.indexOf(Number(espessura)) : -1;
    if (i < 0) return null;
    return T["revest" + (revest === 0 || revest === 2 ? revest : 1) + "cm"][i];
  }

  /* momentos nos apoios por três momentos (M > 0 traciona embaixo), cargas uniformes por vão */
  function momentosApoios(L, w) {
    var n = L.length, M = [], i;
    for (i = 0; i <= n; i++) M.push(0);
    if (n < 2) return M;
    var a = [], b = [], c = [], d = [];
    for (i = 1; i < n; i++) { a.push(L[i - 1]); b.push(2 * (L[i - 1] + L[i])); c.push(L[i]); d.push(-(w[i - 1] * Math.pow(L[i - 1], 3) + w[i] * Math.pow(L[i], 3)) / 4); }
    for (i = 1; i < b.length; i++) { var m = a[i] / b[i - 1]; b[i] -= m * c[i - 1]; d[i] -= m * d[i - 1]; }
    var x = []; x[b.length - 1] = d[b.length - 1] / b[b.length - 1];
    for (i = b.length - 2; i >= 0; i--) x[i] = (d[i] - c[i] * x[i + 1]) / b[i];
    for (i = 1; i < n; i++) M[i] = x[i - 1];
    return M;
  }
  function trechoVM(L, w, Ml, Mr, x) { var Ve = w * L / 2 + (Mr - Ml) / L; return { V: Ve - w * x, M: Ml + Ve * x - w * x * x / 2 }; }

  function calcular(e) {
    e = e || {};
    var N = NC(), L = e.vaos || [], bw = num(e.bw, 0), h = num(e.h, 0), ap = num(e.apoio, 0), fck = num(e.fck, 25), caa = num(e.caa, 2);
    if (!L.length || L.some(function (x) { return !(x > 0.3 && x <= 15); })) return N.invalido("baldrame", "Informe os vãos entre eixos dos apoios, em metros (ex.: 3,5 4 3,5).");
    if (L.length > 8) return N.invalido("baldrame", "No máximo 8 vãos por linha de baldrame.");
    if (!(bw >= 10 && h >= 20)) return N.invalido("baldrame", "Informe a seção do baldrame (bw ≥ 10 cm e h ≥ 20 cm).");
    if (!(ap > 0)) return N.invalido("baldrame", "Informe a largura dos apoios (pilar ou sapata na direção da viga).");
    var par = e.parede || {}, gPar = 0, pm2 = null;
    if (par.espessura) {
      pm2 = pesoParede(par.espessura, num(par.revest, 1));
      if (pm2 == null) return N.invalido("baldrame", "Espessura de bloco sem peso na NBR 6120 (use 9, 11,5, 14 ou 19 cm).");
      if (!(num(par.altura, 0) > 0)) return N.invalido("baldrame", "Informe a altura da parede.");
      gPar = pm2 * num(par.altura, 0);
    }
    var pp = cv("pesoConcretoArmado", 25) * bw * h / 1e4, g = pp + gPar + num(e.gExtra, 0), q = num(e.q, 0);
    var gf = cv("gammaG_normal_desfavoravel", 1.4), gq = cv("gammaQ_normal", 1.4), psi1 = cv("psi_resid_1", 0.4), psi2 = cv("psi_resid_2", 0.3);
    var mat = VG().material(fck, cv("fykCA50MPa", 500), {}); if (!mat || mat.ok === false) return N.invalido("baldrame", "fck fora do intervalo do motor (C20 a C50).");
    var n = L.length, i, k;
    /* cargas alternadas: todos os vãos, cada vão sozinho e os pares vizinhos */
    var casos = [L.map(function () { return 1; })];
    for (i = 0; i < n; i++) casos.push(L.map(function (x, j) { return j === i ? 1 : 0; }));
    for (i = 0; i + 1 < n; i++) casos.push(L.map(function (x, j) { return j === i || j === i + 1 ? 1 : 0; }));
    casos.push(L.map(function (x, j) { return j % 2 === 0 ? 1 : 0; }), L.map(function (x, j) { return j % 2; }));
    var EST = 41, env = L.map(function (li) { var a = []; for (k = 0; k < EST; k++) a.push({ x: li * k / (EST - 1), Mpos: 0, Mneg: 0, V: 0 }); return a; });
    casos.forEach(function (c) {
      var w = c.map(function (on) { return gf * g + (on ? gq * q : 0); }), M = momentosApoios(L, w);
      L.forEach(function (li, j) { env[j].forEach(function (p) { var r = trechoVM(li, w[j], M[j], M[j + 1], p.x); p.Mpos = Math.max(p.Mpos, r.M); p.Mneg = Math.max(p.Mneg, -r.M); p.V = Math.max(p.V, Math.abs(r.V)); }); });
    });
    var wQP = L.map(function () { return g + psi2 * q; }), MQP = momentosApoios(L, wQP), MFR = momentosApoios(L, L.map(function () { return g + psi1 * q; }));
    var EI = mat.Ecs * 1e4 * (bw / 100) * Math.pow(h / 100, 3) / 12, wU = gf * g + gq * q, tramos = [];
    L.forEach(function (li, j) {
      var est = env[j], mpos = 0, vm = 0, mq = 0, mf = 0;
      est.forEach(function (p) { mpos = Math.max(mpos, p.Mpos); if (p.x >= li / 4 - 1e-9 && p.x <= 3 * li / 4 + 1e-9) vm = Math.max(vm, p.V); mq = Math.max(mq, trechoVM(li, wQP[j], MQP[j], MQP[j + 1], p.x).M); mf = Math.max(mf, trechoVM(li, g + psi1 * q, MFR[j], MFR[j + 1], p.x).M); });
      /* NBR 6118 14.6.6.1-a: o momento positivo não fica abaixo do de engastamento perfeito nos apoios internos */
      var fixo = n === 1 ? wU * li * li / 8 : (j === 0 || j === n - 1 ? 9 * wU * li * li / 128 : wU * li * li / 24);
      var aQP = 5 * wQP[j] * Math.pow(li, 4) / (384 * EI) + (MQP[j] + MQP[j + 1]) * li * li / (16 * EI);
      var mEsq = est[0].Mneg, mDir = est[EST - 1].Mneg;
      tramos.push({ id: "T" + (j + 1), L: li, bw: bw / 100, h: h / 100, fck: fck, caa: caa, estriboAco: "CA60", phiEstribo: 5,
        Mpos: Math.max(mpos, fixo), MnegEsq: j === 0 ? 0 : mEsq, MnegDir: j === n - 1 ? 0 : mDir, Vesq: est[0].V, Vdir: est[EST - 1].V, Vmeio: vm,
        MqpVao: mq, MfreqVao: mf, aQP: Math.max(0, aQP),
        apoios: { esq: { tipo: j === 0 ? "extremo" : "intermediario", larg: ap / 100 }, dir: { tipo: j === n - 1 ? "extremo" : "intermediario", larg: ap / 100 } } });
    });
    var ferros = e.ferros && Object.keys(e.ferros).length ? e.ferros : null;
    var dv = VG().dimensionarViga({ id: "baldrame", marca: "Baldrame", tramos: tramos }, ferros ? { fixo: ferros, fixoEmTodos: true } : {});
    var recusa = ferros && dv.tramos.filter(function (t) { return !t.ok && /^Ferro informado/.test(String(t.motivo)); })[0];
    if (recusa) return N.invalido("baldrame", recusa.motivo);
    var res = N.novo("baldrame");
    res.norma("ABNT NBR 6118:2023").norma("ABNT NBR 6120:2019");
    res.premissa("Modelo", "viga contínua sobre " + (n + 1) + " apoios simples (sapatas ou blocos); solo sob a viga não considerado", "OrçaPRO");
    res.premissa("Cargas permanentes g", fmt(g, 2) + " kN/m (peso próprio " + fmt(pp, 2) + (gPar ? " + parede " + fmt(gPar, 2) : "") + (num(e.gExtra, 0) ? " + " + fmt(num(e.gExtra, 0), 2) + " informada" : "") + ")", "NBR 6120 Tabelas 1 e 2");
    res.premissa("Carga acidental q", fmt(q, 2) + " kN/m, alternada entre os vãos", "projetista");
    res.premissa("Combinações", "ELU 1,4(g + q); ELS g + ψ2·q (ψ2 = " + fmt(psi2, 1) + ") e g + ψ1·q (ψ1 = " + fmt(psi1, 1) + ")", "NBR 6118 Tabelas 11.1 e 11.2 (residencial)");
    res.premissa("Momento positivo mínimo", "engastamento perfeito nos apoios internos", "NBR 6118 14.6.6.1");
    var phiEst = ferros && ferros.estribo ? num(ferros.estribo.phi, 5) : 5;
    res.premissa("Concreto e aço", "C" + fck + ", CA-50 e estribos " + (phiEst <= 5 ? "CA-60" : "CA-50") + ", CAA " + caa, "projetista");
    if (ferros && n === 1 && (ferros.negEsq || ferros.negDir)) res.aviso("Baldrame de um vão só não tem momento sobre os apoios: as barras de cima escolhidas não entram no desenho. Para mudar as de cima, use o porta-estribo.");
    if (ferros) res.premissa("Armadura", "barras e/ou estribos escolhidos pela pessoa, conferidos com os mesmos esforços", "projetista");
    res.pendencia("Baldrame em contato com o solo: confirmar a classe de agressividade e o cobrimento com o projeto.");
    var diags = env.map(function (est) { return { x: est.map(function (p) { return p.x; }), Mpos: est.map(function (p) { return p.Mpos; }), Mneg: est.map(function (p) { return p.Mneg; }), V: est.map(function (p) { return p.V; }) }; });
    dv.tramos.forEach(function (t, j) {
      var pre = n > 1 ? "Vão " + (j + 1) + ": " : "";
      if (!t.ok) { res.ver(pre + "seção", 1, 0, "", { obs: t.motivo }); return; }
      t.verificacoes.forEach(function (v) { res.ver(pre + v.nome, v.valor, 1, "", { norma: "NBR 6118" }); });
      t.avisos.forEach(function (a) { if (!/NÃO ATENDE:/.test(a)) res.aviso(pre + a); });
      t.pendencias.forEach(function (a) { res.pendencia(pre + a); });
    });
    var det = null;
    if (dv.ok) {
      /* a barra de cima do apoio da ponta já vem reprovada do cálculo: a do detalhamento só entra se for outra */
      var jaVer = function (nome) { return dv.tramos.some(function (t) { return (t.verificacoes || []).some(function (v) { return v.nome === nome; }); }); };
      det = CD().detalharViga(dv.tramos, diags, { elemento: "Baldrame" });
      det.tramos.concat([det]).forEach(function (p) { (p.avisos || []).forEach(function (a) { res.aviso(a); }); (p.falhas || []).forEach(function (f) { if (!jaVer(f.nome)) res.ver(f.nome + ", " + (p.id || "vão"), f.valor, 1, "", { norma: "NBR 6118" }); }); });   /* fechar() já tira os repetidos */
    }
    var geo = { vaos: L, bw: bw, h: h, apoio: ap, parede: par.espessura ? { e: Number(par.espessura) + 2 * num(par.revest, 1), h: num(par.altura, 0) * 100 } : null };
    var pecas = det ? det3d(geo, dv.tramos, det) : [];
    var total = L.reduce(function (s, x) { return s + x; }, 0), acoAuto = null;
    if (ferros && !e._semAuto) { var semF = {}, kf; for (kf in e) if (kf !== "ferros") semF[kf] = e[kf]; var ra = calcular(semF); acoAuto = ra.ok && ra.quantitativos ? ra.quantitativos.acoKg : null; }
    return res.fechar({ ferros: ferros, assinatura: N.assinatura(e), geo: geo, g: g, q: q, pp: pp, tramos: dv.tramos, entradaTramos: tramos, diags: diags, detalhamento: det,
      detalhe: { posicoes: pecas, tabela: det ? det.tabela : null }, quantitativos: { concretoM3: bw * h / 1e4 * total, formaM2: 2 * h / 100 * total, acoKg: det ? det.tabela.totalKg : null, acoAutoKg: acoAuto, comprimentoM: total } });
  }

  /* opções prontas (menos aço, poucas bitolas, fácil de armar): a mesma busca das vigas (js/concedita.js), com os mesmos
   * ferros em todos os vãos, cada combinação conferida pela linha inteira */
  function otimizar(e) {
    var E = dep("ConcEdita", "./concedita.js");
    function com(f) { var x = {}, k; for (k in e) x[k] = e[k]; x.ferros = f; x._semAuto = true; return calcular(x); }
    var auto = com(null);
    if (!auto.ok || !auto.detalhamento || auto.status === "vermelho") return { ok: false, motivo: auto.motivo || "O baldrame não atende nem no automático: mude a seção." };
    function serve(r) { return r.ok && r.status !== "vermelho" && !!r.detalhamento; }
    var cands = E.buscarViga(function (f) { return serve(com(f)); }, function (f) { var r = com(f); return serve(r) ? E.medir(f, r.detalhamento) : null; }, (e.vaos || []).length > 1 ? [["negEsq", "negDir"]] : []);
    return { ok: true, opcoes: E.escolher(E.medir(null, auto.detalhamento), cands) };
  }

  /* barras de cada vão: as do detalhamento (já sem as meias-barras fundidas) e, no apoio interno, as barras somadas */
  function barrasDosVaos(geo, det) {
    var lista = [], x0 = 0;
    det.tramos.forEach(function (r, j) {
      var L = geo.vaos[j] * 100;
      if (r.ok) r.posicoes.forEach(function (p) { if (p.qtd > 0) lista.push({ p: p, tramo: j, x0: x0, trecho: p.trecho ? [x0 + p.trecho[0], x0 + p.trecho[1]] : null }); });
      x0 += L;
    });
    var apoio = 0;
    det.tramos.forEach(function (r, i) {
      if (i > 0) {
        apoio += geo.vaos[i - 1] * 100;
        var nome = "P" + (i + 1), fs = det.fundidas.filter(function (f) { return f.apoio === nome; });
        var meias = function (t, lado) { return t.posicoes.filter(function (q) { return q.tipo === "negativa-meia-barra" && q.lado === lado; }).sort(function (a, b) { return b.extInterna - a.extInterna; }); };
        var ant = meias(det.tramos[i - 1], "dir"), atu = meias(r, "esq");
        fs.forEach(function (f, g) {
          if (!ant[g] || !atu[g]) return;
          var p = det.posicoes.filter(function (q) { return q.tipo === "negativa-intermediaria" && q.elemento === "viga apoio " + nome && q.phi === f.phi && q.comprimentoCm === f.comprimentoCm; })[0];
          if (p) lista.push({ p: p, qtd: f.qtd, tramo: i, x0: apoio, trecho: [apoio - ant[g].extInterna, apoio + atu[g].extInterna] });
        });
      }
    });
    return lista;
  }

  /* barras no espaço (cm): x ao longo da linha (0 no primeiro apoio), y para cima, z na largura */
  function det3d(geo, tramos, det) {
    var pos = [], bw = geo.bw, h = geo.h, lista = barrasDosVaos(geo, det);
    var NA = dep("NativArmadura", "./nativarmadura.js");
    var fx = tramos[0].fixo, cob = tramos[0].entrada.cobrimento, phiT = fx && fx.estribo ? fx.estribo.phi / 10 : 0.5, util = bw - 2 * cob - 2 * phiT, filas = {};
    lista.forEach(function (it) {
      var p = it.p, qtd = it.qtd != null ? it.qtd : p.qtd, x0 = it.x0;
      if (p.tipo === "estribo" && p.zonas) {
        var E = NA.estriboRet(bw, h, cob, p.phi, "zy"), barras = [];
        p.zonas.forEach(function (z) { for (var i = 0; i < z.n; i++) { var x = x0 + z.x0 + Math.min(z.len, i * p.s); barras.push(E.pontos.map(function (v) { return [v[0] + x, v[1] + h / 2, v[2]]; })); } });
        pos.push({ id: p.id, nome: p.nome, phi: p.phi, barras: barras, tramo: it.tramo, tipo: p.tipo });
      } else if (p.tipo === "pele" && it.trecho) {
        var porFace = qtd / 2, cps = [], k;
        for (k = 1; k <= porFace; k++) [-1, 1].forEach(function (s) { var y = h * k / (porFace + 1), z = s * (bw / 2 - cob - phiT); cps.push([[it.trecho[0], y, z], [it.trecho[1], y, z]]); });
        pos.push({ id: p.id, nome: p.nome, phi: p.phi, barras: cps, tramo: it.tramo, tipo: p.tipo });
      } else if (it.trecho) {
        /* barras na mesma face e no mesmo vão dividem a largura; a segunda camada entra quando a fila enche */
        var baixo = /positiva/.test(p.tipo), chave = (baixo ? "b" : "a") + (p.tipo === "negativa-intermediaria" ? "p" : "") + it.tramo, ja = filas[chave] || 0, porLinha = Math.max(2, Math.floor(util / (p.phi / 10 + 2.0)) + 1), cps2 = [];
        for (var i = 0; i < qtd; i++) {
          var n = ja + i, linha = Math.floor(n / porLinha), col = n % porLinha, total = ja + qtd, nLinha = Math.min(porLinha, Math.max(2, total - linha * porLinha));
          var zz = -util / 2 + p.phi / 20 + col * (util - p.phi / 10) / (nLinha - 1);
          var y2 = baixo ? cob + phiT + p.phi / 20 + linha * (p.phi / 10 + 2) : h - cob - phiT - p.phi / 20 - linha * (p.phi / 10 + 2);
          var a = it.trecho[0], b = it.trecho[1], pts = [[a, y2, zz], [b, y2, zz]], dy = baixo ? 1 : -1;
          (p.ganchos || []).forEach(function (gc) { var v = Math.min(gc.pontaCm, h - 2 * cob - 2 * phiT); if (gc.lado === "esq") pts.unshift([a, y2 + dy * v, zz]); else if (gc.lado === "dir") pts.push([b, y2 + dy * v, zz]); });
          cps2.push(pts);
        }
        filas[chave] = ja + qtd;
        pos.push({ id: p.id, nome: p.nome, phi: p.phi, barras: cps2, tramo: it.tramo, tipo: p.tipo });
      }
    });
    return pos;
  }

  var FundBaldrame = { otimizar: otimizar, calcular: calcular, lerVaos: lerVaos, pesoParede: pesoParede, momentosApoios: momentosApoios, barrasDosVaos: barrasDosVaos };
  global.FundBaldrame = FundBaldrame;
  if (typeof module !== "undefined" && module.exports) module.exports = FundBaldrame;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
