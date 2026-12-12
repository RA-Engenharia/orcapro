/* =====================================================================
 * infredeinp.js — IMPORTAR E EXPORTAR O ARQUIVO .INP DO EPANET (INF-8, NativBIM Infra). Motor puro ES5, sem DOM, Node-testavel.
 * Formato: secoes entre colchetes, ";" comenta (EPANET 2.2 Users Manual, EPA/600/R-20/133, apendice "Formato do arquivo de entrada"). Leitura em qualquer unidade de vazao do EPANET
 * (CFS, GPM, MGD, IMGD, AFD, LPS, LPM, MLD, CMH, CMD); o modelo guarda m, mm, L/s e mca. Escrita sempre em LPS (SI): diametro em mm, comprimento em m, rugosidade de
 * Darcy-Weisbach em mm. Secoes que o motor nao usa (qualidade, energia, reacoes, rotulos...) voltam intactas na escrita (modelo.extras).
 * O QUE NAO LE: RULES, bombas por potencia, valvulas PSV/PBV/FCV/GPV, curva de volume do tanque, emissores: o que nao entra vai para "avisos", nunca some calado.
 * ===================================================================== */
(function (global) {
  "use strict";
  var FT = 0.3048, IN = 25.4;
  var FLOW = { CFS: 28.3168466, GPM: 0.0630901964, MGD: 43.8126364, IMGD: 52.6168, AFD: 14.2764, LPS: 1, LPM: 1 / 60, MLD: 1000 / 86.4, CMH: 1 / 3.6, CMD: 1 / 86.4 };
  var US = { CFS: 1, GPM: 1, MGD: 1, IMGD: 1, AFD: 1 };
  var PSI_POR_FT = 0.4333;   /* constante do EPANET (hydraul/ input: PSIperFT) para agua de densidade relativa 1 */

  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }

  function tempoH(tokens) {   /* "24:00", "1:00:30", "55", "30 min", "2 hours", "12 am" -> horas */
    var s = tokens.join(" ").trim().toLowerCase(), m;
    if (!s) return 0;
    if ((m = /^(\d+):(\d+)(?::(\d+))?\s*(am|pm)?$/.exec(s))) {
      var h = Number(m[1]) + Number(m[2]) / 60 + (m[3] ? Number(m[3]) / 3600 : 0);
      if (m[4]) { var hh = Number(m[1]) % 12; if (m[4] === "pm") hh += 12; h = hh + Number(m[2]) / 60; }
      return h;
    }
    if ((m = /^([\d.]+)\s*(am|pm)$/.exec(s))) { var h2 = Number(m[1]) % 12; if (m[2] === "pm") h2 += 12; return h2; }
    if ((m = /^([\d.]+)\s*(sec|second|seconds|s)$/.exec(s))) return Number(m[1]) / 3600;
    if ((m = /^([\d.]+)\s*(min|minute|minutes)$/.exec(s))) return Number(m[1]) / 60;
    if ((m = /^([\d.]+)\s*(hr|hrs|hour|hours|h)?$/.exec(s))) return Number(m[1]);
    if ((m = /^([\d.]+)\s*(day|days)$/.exec(s))) return Number(m[1]) * 24;
    return NaN;
  }

  function ler(texto) {
    var avisos = [], erros = [], linhas = String(texto == null ? "" : texto).replace(/\r/g, "").split("\n");
    var sec = null, S = {}, ordem = [], i;
    for (i = 0; i < linhas.length; i++) {
      var raw = linhas[i], ps = raw.indexOf(";"), semCom = ps >= 0 ? raw.slice(0, ps) : raw, t = semCom.trim();
      var mm = /^\[(\w+)\]/.exec(t);
      if (mm) { sec = mm[1].toUpperCase(); if (!S[sec]) { S[sec] = []; ordem.push(sec); } continue; }
      if (sec == null) continue;
      S[sec].push({ tok: t ? t.split(/\s+/) : [], raw: raw, ln: i + 1, vazia: !t });
    }
    function sem(s) { return (S[s] || []).filter(function (l) { return !l.vazia; }); }
    var opt = {};
    sem("OPTIONS").forEach(function (l) { var k = l.tok[0].toUpperCase(); if (k === "SPECIFIC" || k === "DEMAND" || k === "EMITTER" || k === "UNBALANCED") { opt[k + "_" + (l.tok[1] || "").toUpperCase()] = l.tok.slice(2).join(" ") || l.tok[1]; opt[k] = l.tok.slice(1).join(" "); } else opt[k] = l.tok.slice(1).join(" "); });
    var unid = (opt.UNITS || "GPM").toUpperCase();
    if (!FLOW[unid]) { avisos.push("Unidade de vazao desconhecida (" + unid + "); assumindo GPM."); unid = "GPM"; }
    var us = !!US[unid], fq = FLOW[unid];
    var fL = us ? FT : 1, fD = us ? IN : 1, fE = us ? FT : 1;   /* comprimento, diametro, rugosidade DW (1e-3 ft -> mm: x0,3048) */
    var fP = us ? FT / PSI_POR_FT : 1;   /* psi -> mca (EPANET: pressao em psi, 0,4333 psi/pe) */
    var hl = (opt.HEADLOSS || "H-W").toUpperCase();
    var m = { versao: 1, nome: "", unidadeOriginal: unid, opcoes: {}, nos: [], trechos: [], padroes: [], curvas: [], controles: [], extras: [] };
    if (hl === "D-W") m.opcoes.formula = "DW"; else if (hl === "H-W") m.opcoes.formula = "HW"; else { m.opcoes.formula = "HW"; avisos.push("Formula " + hl + " nao suportada: usada Hazen-Williams."); }
    m.opcoes.viscosidade = num(opt.VISCOSITY, 1) * 1.1e-5 * 0.09290304;
    m.opcoes.multDemanda = num(opt.DEMAND_MULTIPLIER, 1);
    var pp = opt.PATTERN; if (pp != null && pp !== "") m.opcoes.padraoPadrao = pp; else m.opcoes.padraoPadrao = "1";
    m.opcoes.precisao = num(opt.ACCURACY, 0.001); m.opcoes.tentativas = num(opt.TRIALS, 40);
    m.opcoes.duracao = 0; m.opcoes.passoHid = 1; m.opcoes.passoPadrao = 1; m.opcoes.passoRel = 1; m.opcoes.inicioPadrao = 0; m.opcoes.inicioRelogio = 0;
    sem("TIMES").forEach(function (l) {
      var k = l.tok.join(" ").toLowerCase(), rest;
      function val(pre) { return tempoH(l.tok.slice(pre)); }
      if (/^duration/.test(k)) m.opcoes.duracao = val(1);
      else if (/^hydraulic timestep/.test(k)) m.opcoes.passoHid = val(2);
      else if (/^pattern timestep/.test(k)) m.opcoes.passoPadrao = val(2);
      else if (/^pattern start/.test(k)) m.opcoes.inicioPadrao = val(2);
      else if (/^report timestep/.test(k)) m.opcoes.passoRel = val(2);
      else if (/^start clocktime/.test(k)) m.opcoes.inicioRelogio = val(2);
    });
    var tit = sem("TITLE"); if (S.TITLE) m.nome = (S.TITLE.filter(function (l) { return !l.vazia; })[0] || { raw: "" }).raw.trim();
    var padr = {}, ordP = [];
    sem("PATTERNS").forEach(function (l) { var id = l.tok[0]; if (!padr[id]) { padr[id] = []; ordP.push(id); } l.tok.slice(1).forEach(function (x) { padr[id].push(num(x, 1)); }); });
    ordP.forEach(function (id) { m.padroes.push({ id: id, mult: padr[id] }); });
    var curv = {}, ordC = [];
    sem("CURVES").forEach(function (l) { var id = l.tok[0]; if (!curv[id]) { curv[id] = []; ordC.push(id); } curv[id].push({ q: num(l.tok[1], 0) * fq, h: num(l.tok[2], 0) * fL }); });
    ordC.forEach(function (id) { m.curvas.push({ id: id, pts: curv[id] }); });
    var ix = {};
    sem("JUNCTIONS").forEach(function (l) { var n = { id: l.tok[0], tipo: "juncao", x: 0, z: 0, cota: num(l.tok[1], 0) * fL, demanda: num(l.tok[2], 0) * fq }; if (l.tok[3] != null) n.padrao = l.tok[3]; ix[n.id] = n; m.nos.push(n); });
    sem("RESERVOIRS").forEach(function (l) { var n = { id: l.tok[0], tipo: "reservatorio", x: 0, z: 0, cota: num(l.tok[1], 0) * fL, carga: num(l.tok[1], 0) * fL }; if (l.tok[2] != null) n.padrao = l.tok[2]; ix[n.id] = n; m.nos.push(n); });
    sem("TANKS").forEach(function (l) {
      var n = { id: l.tok[0], tipo: "tanque", x: 0, z: 0, cota: num(l.tok[1], 0) * fL, nivelIni: num(l.tok[2], 0) * fL, nivelMin: num(l.tok[3], 0) * fL, nivelMax: num(l.tok[4], 0) * fL, diam: num(l.tok[5], 0) * fL };
      if (num(l.tok[6], 0) > 0) avisos.push("Tanque " + n.id + ": volume minimo ignorado."); if (l.tok[7]) avisos.push("Tanque " + n.id + ": curva de volume ignorada (tanque tratado como cilindro).");
      ix[n.id] = n; m.nos.push(n);
    });
    sem("DEMANDS").forEach(function (l) { var n = ix[l.tok[0]]; if (!n) return; if (!n._d0) { n._d0 = 1; } n.demandas = n.demandas || []; var d = { vazao: num(l.tok[1], 0) * fq }; if (l.tok[2]) d.padrao = l.tok[2]; n.demandas.push(d); });
    sem("COORDINATES").forEach(function (l) { var n = ix[l.tok[0]]; if (n) { n.x = num(l.tok[1], 0); n.z = num(l.tok[2], 0); } });
    var tix = {};
    sem("PIPES").forEach(function (l) {
      var st = (l.tok[7] || "OPEN").toUpperCase();
      var t = { id: l.tok[0], tipo: "tubo", de: l.tok[1], para: l.tok[2], comp: num(l.tok[3], 0) * fL, diam: num(l.tok[4], 0) * fD, rug: 0, kLocal: num(l.tok[6], 0), estado: st === "CLOSED" ? "fechado" : "aberto" };
      var rg = num(l.tok[5], 0); t.rug = m.opcoes.formula === "DW" ? rg * (us ? FT : 1) : rg;   /* DW: 1e-3 ft -> mm (x0,3048) ou mm */
      if (st === "CV") t.retencao = true;
      tix[t.id] = t; m.trechos.push(t);
    });
    sem("PUMPS").forEach(function (l) {
      var t = { id: l.tok[0], tipo: "bomba", de: l.tok[1], para: l.tok[2], estado: "aberto" }, j;
      for (j = 3; j < l.tok.length; j += 2) {
        var kw = (l.tok[j] || "").toUpperCase(), v = l.tok[j + 1];
        if (kw === "HEAD") t.curva = v; else if (kw === "SPEED") t.velocidade = num(v, 1);
        else if (kw === "POWER" || kw === "PATTERN") avisos.push("Bomba " + t.id + ": parametro " + kw + " nao suportado.");
      }
      if (!t.curva) avisos.push("Bomba " + t.id + " sem curva (HEAD): nao e possivel calcular.");
      tix[t.id] = t; m.trechos.push(t);
    });
    sem("VALVES").forEach(function (l) {
      var tp = (l.tok[4] || "").toUpperCase();
      if (tp !== "PRV" && tp !== "TCV") { avisos.push("Valvula " + l.tok[0] + " tipo " + tp + " nao suportada (aceita PRV e TCV): trecho NAO importado."); return; }
      var t = { id: l.tok[0], tipo: "valvula", valvTipo: tp, de: l.tok[1], para: l.tok[2], diam: num(l.tok[3], 0) * fD, ajuste: tp === "PRV" ? num(l.tok[5], 0) * fP : 0, kLocal: tp === "TCV" ? num(l.tok[5], 0) : num(l.tok[6], 0), estado: "aberto" };
      tix[t.id] = t; m.trechos.push(t);
    });
    sem("STATUS").forEach(function (l) {
      var t = tix[l.tok[0]]; if (!t) return; var s = (l.tok[1] || "").toUpperCase();
      if (s === "CLOSED") t.estado = "fechado"; else if (s === "OPEN") t.estado = "aberto"; else if (t.tipo === "bomba" && num(s, NaN) === 0) t.estado = "fechado";
      else if (t.tipo === "bomba" && isFinite(num(s, NaN))) t.velocidade = num(s, 1);
    });
    sem("CONTROLS").forEach(function (l) {
      var u = l.tok.map(function (x) { return x.toUpperCase(); });
      if (u[0] !== "LINK" || !tix[l.tok[1]]) { avisos.push("Controle nao reconhecido (linha " + l.ln + ")."); return; }
      var ac = u[2], c = { trecho: l.tok[1], acao: ac === "OPEN" ? "aberto" : (ac === "CLOSED" ? "fechado" : null) };
      if (!c.acao) { avisos.push("Controle com ajuste numerico ignorado (linha " + l.ln + ")."); return; }
      if (u[3] === "IF" && u[4] === "NODE") {
        c.tipo = "nivel"; c.no = l.tok[5]; c.cond = u[6] === "BELOW" ? "abaixo" : "acima";
        var nn = ix[c.no]; c.valor = num(l.tok[7], 0) * (nn && nn.tipo === "tanque" ? fL : fP);
      } else if (u[3] === "AT" && u[4] === "TIME") { c.tipo = "tempo"; c.t = tempoH(l.tok.slice(5)); }
      else if (u[3] === "AT" && u[4] === "CLOCKTIME") { c.tipo = "hora"; c.t = tempoH(l.tok.slice(5)); }
      else { avisos.push("Controle nao reconhecido (linha " + l.ln + ")."); return; }
      m.controles.push(c);
    });
    if (sem("RULES").length) avisos.push("Ha regras (RULES) no arquivo: nao suportadas, ignoradas.");
    if (sem("EMITTERS").length) avisos.push("Ha emissores no arquivo: ignorados.");
    /* extras: tudo que o motor nao usa, com as linhas originais */
    var usadas = { TITLE: 1, JUNCTIONS: 1, RESERVOIRS: 1, TANKS: 1, PIPES: 1, PUMPS: 1, VALVES: 1, DEMANDS: 1, STATUS: 1, PATTERNS: 1, CURVES: 1, CONTROLS: 1, OPTIONS: 1, TIMES: 1, COORDINATES: 1, END: 1 };
    ordem.forEach(function (s) { if (!usadas[s] && S[s].some(function (l) { return !l.vazia; })) m.extras.push({ secao: s, linhas: S[s].filter(function (l) { return !l.vazia; }).map(function (l) { return l.raw.replace(/\s+$/, ""); }) }); });
    m.nos.forEach(function (n) { delete n._d0; });
    return { ok: erros.length === 0, modelo: m, avisos: avisos, erros: erros };
  }

  /* ------------------------------------------------------------------------------- escrita (LPS, m, mm) */
  function f(v) { return String(v); }
  function hhmm(h) { var s = Math.round(h * 3600), hh = Math.floor(s / 3600), mi = Math.floor((s % 3600) / 60), ss = s % 60; return hh + ":" + (mi < 10 ? "0" : "") + mi + (ss ? ":" + (ss < 10 ? "0" : "") + ss : ""); }
  function escrever(m) {
    var L = [], o = m.opcoes || {}, nos = arr(m.nos), tr = arr(m.trechos);
    L.push("[TITLE]"); L.push(" " + (m.nome || "Rede de agua")); L.push("");
    L.push("[JUNCTIONS]"); L.push(";ID\tElev\tDemand\tPattern");
    nos.forEach(function (n) { if (n.tipo === "juncao" || !n.tipo) L.push(" " + n.id + "\t" + f(n.cota) + "\t" + f(num(n.demanda, 0)) + (n.padrao != null && n.padrao !== "" ? "\t" + n.padrao : "")); });
    L.push(""); L.push("[RESERVOIRS]"); L.push(";ID\tHead\tPattern");
    nos.forEach(function (n) { if (n.tipo === "reservatorio") L.push(" " + n.id + "\t" + f(n.carga) + (n.padrao != null && n.padrao !== "" ? "\t" + n.padrao : "")); });
    L.push(""); L.push("[TANKS]"); L.push(";ID\tElevation\tInitLevel\tMinLevel\tMaxLevel\tDiameter\tMinVol\tVolCurve");
    nos.forEach(function (n) { if (n.tipo === "tanque") L.push(" " + n.id + "\t" + f(n.cota) + "\t" + f(n.nivelIni) + "\t" + f(n.nivelMin) + "\t" + f(n.nivelMax) + "\t" + f(n.diam) + "\t0"); });
    L.push(""); L.push("[PIPES]"); L.push(";ID\tNode1\tNode2\tLength\tDiameter\tRoughness\tMinorLoss\tStatus");
    tr.forEach(function (t) { if (t.tipo === "tubo" || !t.tipo) L.push(" " + t.id + "\t" + t.de + "\t" + t.para + "\t" + f(t.comp) + "\t" + f(t.diam) + "\t" + f(t.rug) + "\t" + f(num(t.kLocal, 0)) + "\t" + (t.retencao ? "CV" : (t.estado === "fechado" ? "Closed" : "Open"))); });
    L.push(""); L.push("[PUMPS]"); L.push(";ID\tNode1\tNode2\tParameters");
    tr.forEach(function (t) { if (t.tipo === "bomba") L.push(" " + t.id + "\t" + t.de + "\t" + t.para + "\tHEAD " + t.curva + (t.velocidade != null && t.velocidade !== 1 ? "\tSPEED " + f(t.velocidade) : "")); });
    L.push(""); L.push("[VALVES]"); L.push(";ID\tNode1\tNode2\tDiameter\tType\tSetting\tMinorLoss");
    tr.forEach(function (t) { if (t.tipo === "valvula") L.push(" " + t.id + "\t" + t.de + "\t" + t.para + "\t" + f(t.diam) + "\t" + t.valvTipo + "\t" + f(t.valvTipo === "PRV" ? num(t.ajuste, 0) : num(t.kLocal, 0)) + "\t" + f(t.valvTipo === "PRV" ? num(t.kLocal, 0) : 0)); });
    L.push(""); L.push("[DEMANDS]"); L.push(";Junction\tDemand\tPattern");
    nos.forEach(function (n) { arr(n.demandas).forEach(function (d) { L.push(" " + n.id + "\t" + f(d.vazao) + (d.padrao != null && d.padrao !== "" ? "\t" + d.padrao : "")); }); });
    L.push(""); L.push("[STATUS]"); L.push(";ID\tStatus/Setting");
    tr.forEach(function (t) { if (t.tipo === "bomba") { if (t.estado === "fechado") L.push(" " + t.id + "\tClosed"); } else if (t.tipo === "valvula" && t.estado === "fechado") L.push(" " + t.id + "\tClosed"); });
    L.push(""); L.push("[PATTERNS]"); L.push(";ID\tMultipliers");
    arr(m.padroes).forEach(function (p) { var mu = arr(p.mult), j; if (!mu.length) L.push(" " + p.id + "\t1"); for (j = 0; j < mu.length; j += 6) L.push(" " + p.id + "\t" + mu.slice(j, j + 6).map(f).join("\t")); });
    L.push(""); L.push("[CURVES]"); L.push(";ID\tX-Value\tY-Value");
    arr(m.curvas).forEach(function (c) { arr(c.pts).forEach(function (p) { L.push(" " + c.id + "\t" + f(p.q) + "\t" + f(p.h)); }); });
    L.push(""); L.push("[CONTROLS]");
    arr(m.controles).forEach(function (c) {
      var base = " LINK " + c.trecho + " " + (c.acao === "aberto" ? "OPEN" : "CLOSED");
      if (c.tipo === "nivel") L.push(base + " IF NODE " + c.no + " " + (c.cond === "abaixo" ? "BELOW" : "ABOVE") + " " + f(c.valor));
      else if (c.tipo === "tempo") L.push(base + " AT TIME " + f(c.t));
      else if (c.tipo === "hora") L.push(base + " AT CLOCKTIME " + hhmm(c.t));
    });
    L.push(""); L.push("[TIMES]");
    L.push(" Duration\t" + hhmm(num(o.duracao, 0))); L.push(" Hydraulic Timestep\t" + hhmm(num(o.passoHid, 1))); L.push(" Pattern Timestep\t" + hhmm(num(o.passoPadrao, 1)));
    L.push(" Pattern Start\t" + hhmm(num(o.inicioPadrao, 0))); L.push(" Report Timestep\t" + hhmm(num(o.passoRel, 1))); L.push(" Report Start\t0:00");
    L.push(" Start ClockTime\t" + hhmm(num(o.inicioRelogio, 0)));
    L.push(""); L.push("[OPTIONS]");
    L.push(" Units\tLPS"); L.push(" Headloss\t" + (o.formula === "DW" ? "D-W" : "H-W"));
    L.push(" Viscosity\t" + f(num(o.viscosidade, 1.004e-6) / (1.1e-5 * 0.09290304)));
    L.push(" Trials\t" + f(num(o.tentativas, 40))); L.push(" Accuracy\t" + f(num(o.precisao, 0.001)));
    L.push(" Pattern\t" + (o.padraoPadrao != null && o.padraoPadrao !== "" ? o.padraoPadrao : "1")); L.push(" Demand Multiplier\t" + f(num(o.multDemanda, 1)));
    L.push(""); L.push("[COORDINATES]"); L.push(";Node\tX-Coord\tY-Coord");
    nos.forEach(function (n) { L.push(" " + n.id + "\t" + f(num(n.x, 0)) + "\t" + f(num(n.z, 0))); });
    arr(m.extras).forEach(function (e) { L.push(""); L.push("[" + e.secao + "]"); arr(e.linhas).forEach(function (x) { L.push(x); }); });
    L.push(""); L.push("[END]");
    return L.join("\r\n") + "\r\n";
  }

  var InfRedeInp = { VERSAO: 1, ler: ler, escrever: escrever, FLOW: FLOW };
  global.InfRedeInp = InfRedeInp;
  if (typeof module !== "undefined" && module.exports) module.exports = InfRedeInp;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
