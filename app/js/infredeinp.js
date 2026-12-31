/*RA:0658737c51d6b0920e496dc0e62d13ae:36a1efbab025d4b43fa0cb06d3056450*/
(function (a) {
"use strict";
var b = 0.3048, c = 25.4;
var d = { CFS: 28.3168466, GPM: 0.0630901964, MGD: 43.8126364, IMGD: 52.6168, AFD: 14.2764, LPS: 1, LPM: 1 / 60, MLD: 1000 / 86.4, CMH: 1 / 3.6, CMD: 1 / 86.4 };
var e = { CFS: 1, GPM: 1, MGD: 1, IMGD: 1, AFD: 1 };
var f = 0.4333;
function g(o, p) { if (o == null || o === "") return p; var q = Number(o); return isFinite(q) ? q : p; }
function h(o) { return Array.isArray(o) ? o : []; }
function i(o) {
var p = o.join(" ").trim().toLowerCase(), q;
if (!p) return 0;
if ((q = /^(\d+):(\d+)(?::(\d+))?\s*(am|pm)?$/.exec(p))) {
var r = Number(q[1]) + Number(q[2]) / 60 + (q[3] ? Number(q[3]) / 3600 : 0);
if (q[4]) { var s = Number(q[1]) % 12; if (q[4] === "pm") s += 12; r = s + Number(q[2]) / 60; }
return r;
}
if ((q = /^([\d.]+)\s*(am|pm)$/.exec(p))) { var t = Number(q[1]) % 12; if (q[2] === "pm") t += 12; return t; }
if ((q = /^([\d.]+)\s*(sec|second|seconds|s)$/.exec(p))) return Number(q[1]) / 3600;
if ((q = /^([\d.]+)\s*(min|minute|minutes)$/.exec(p))) return Number(q[1]) / 60;
if ((q = /^([\d.]+)\s*(hr|hrs|hour|hours|h)?$/.exec(p))) return Number(q[1]);
if ((q = /^([\d.]+)\s*(day|days)$/.exec(p))) return Number(q[1]) * 24;
return NaN;
}
function j(o) {
var p = [], q = [], r = String(o == null ? "" : o).replace(/\r/g, "").split("\n");
var s = null, t = {}, u = [], v;
for (v = 0; v < r.length; v++) {
var w = r[v], x = w.indexOf(";"), y = x >= 0 ? w.slice(0, x) : w, z = y.trim();
var A = /^\[(\w+)\]/.exec(z);
if (A) { s = A[1].toUpperCase(); if (!t[s]) { t[s] = []; u.push(s); } continue; }
if (s == null) continue;
t[s].push({ tok: z ? z.split(/\s+/) : [], raw: w, ln: v + 1, vazia: !z });
}
function B(V) { return (t[V] || []).filter(function (W) { return !W.vazia; }); }
var C = {};
B("OPTIONS").forEach(function (V) { var W = V.tok[0].toUpperCase(); if (W === "SPECIFIC" || W === "DEMAND" || W === "EMITTER" || W === "UNBALANCED") { C[W + "_" + (V.tok[1] || "").toUpperCase()] = V.tok.slice(2).join(" ") || V.tok[1]; C[W] = V.tok.slice(1).join(" "); } else C[W] = V.tok.slice(1).join(" "); });
var D = (C.UNITS || "GPM").toUpperCase();
if (!d[D]) { p.push("Unidade de vazao desconhecida (" + D + "); assumindo GPM."); D = "GPM"; }
var E = !!e[D], F = d[D];
var G = E ? b : 1, H = E ? c : 1, I = E ? b : 1;
var J = E ? b / f : 1;
var K = (C.HEADLOSS || "H-W").toUpperCase();
var L = { versao: 1, nome: "", unidadeOriginal: D, opcoes: {}, nos: [], trechos: [], padroes: [], curvas: [], controles: [], extras: [] };
if (K === "D-W") L.opcoes.formula = "DW"; else if (K === "H-W") L.opcoes.formula = "HW"; else { L.opcoes.formula = "HW"; p.push("Formula " + K + " nao suportada: usada Hazen-Williams."); }
L.opcoes.viscosidade = g(C.VISCOSITY, 1) * 1.1e-5 * 0.09290304;
L.opcoes.multDemanda = g(C.DEMAND_MULTIPLIER, 1);
var M = C.PATTERN; if (M != null && M !== "") L.opcoes.padraoPadrao = M; else L.opcoes.padraoPadrao = "1";
L.opcoes.precisao = g(C.ACCURACY, 0.001); L.opcoes.tentativas = g(C.TRIALS, 40);
L.opcoes.duracao = 0; L.opcoes.passoHid = 1; L.opcoes.passoPadrao = 1; L.opcoes.passoRel = 1; L.opcoes.inicioPadrao = 0; L.opcoes.inicioRelogio = 0;
B("TIMES").forEach(function (V) {
var W = V.tok.join(" ").toLowerCase(), X;
function Y(Z) { return i(V.tok.slice(Z)); }
if (/^duration/.test(W)) L.opcoes.duracao = Y(1);
else if (/^hydraulic timestep/.test(W)) L.opcoes.passoHid = Y(2);
else if (/^pattern timestep/.test(W)) L.opcoes.passoPadrao = Y(2);
else if (/^pattern start/.test(W)) L.opcoes.inicioPadrao = Y(2);
else if (/^report timestep/.test(W)) L.opcoes.passoRel = Y(2);
else if (/^start clocktime/.test(W)) L.opcoes.inicioRelogio = Y(2);
});
var N = B("TITLE"); if (t.TITLE) L.nome = (t.TITLE.filter(function (V) { return !V.vazia; })[0] || { raw: "" }).raw.trim();
var O = {}, P = [];
B("PATTERNS").forEach(function (V) { var W = V.tok[0]; if (!O[W]) { O[W] = []; P.push(W); } V.tok.slice(1).forEach(function (X) { O[W].push(g(X, 1)); }); });
P.forEach(function (V) { L.padroes.push({ id: V, mult: O[V] }); });
var Q = {}, R = [];
B("CURVES").forEach(function (V) { var W = V.tok[0]; if (!Q[W]) { Q[W] = []; R.push(W); } Q[W].push({ q: g(V.tok[1], 0) * F, h: g(V.tok[2], 0) * G }); });
R.forEach(function (V) { L.curvas.push({ id: V, pts: Q[V] }); });
var S = {};
B("JUNCTIONS").forEach(function (V) { var W = { id: V.tok[0], tipo: "juncao", x: 0, z: 0, cota: g(V.tok[1], 0) * G, demanda: g(V.tok[2], 0) * F }; if (V.tok[3] != null) W.padrao = V.tok[3]; S[W.id] = W; L.nos.push(W); });
B("RESERVOIRS").forEach(function (V) { var W = { id: V.tok[0], tipo: "reservatorio", x: 0, z: 0, cota: g(V.tok[1], 0) * G, carga: g(V.tok[1], 0) * G }; if (V.tok[2] != null) W.padrao = V.tok[2]; S[W.id] = W; L.nos.push(W); });
B("TANKS").forEach(function (V) {
var W = { id: V.tok[0], tipo: "tanque", x: 0, z: 0, cota: g(V.tok[1], 0) * G, nivelIni: g(V.tok[2], 0) * G, nivelMin: g(V.tok[3], 0) * G, nivelMax: g(V.tok[4], 0) * G, diam: g(V.tok[5], 0) * G };
if (g(V.tok[6], 0) > 0) p.push("Tanque " + W.id + ": volume minimo ignorado."); if (V.tok[7]) p.push("Tanque " + W.id + ": curva de volume ignorada (tanque tratado como cilindro).");
S[W.id] = W; L.nos.push(W);
});
B("DEMANDS").forEach(function (V) { var W = S[V.tok[0]]; if (!W) return; if (!W._d0) { W._d0 = 1; } W.demandas = W.demandas || []; var X = { vazao: g(V.tok[1], 0) * F }; if (V.tok[2]) X.padrao = V.tok[2]; W.demandas.push(X); });
B("COORDINATES").forEach(function (V) { var W = S[V.tok[0]]; if (W) { W.x = g(V.tok[1], 0); W.z = g(V.tok[2], 0); } });
var T = {};
B("PIPES").forEach(function (V) {
var W = (V.tok[7] || "OPEN").toUpperCase();
var X = { id: V.tok[0], tipo: "tubo", de: V.tok[1], para: V.tok[2], comp: g(V.tok[3], 0) * G, diam: g(V.tok[4], 0) * H, rug: 0, kLocal: g(V.tok[6], 0), estado: W === "CLOSED" ? "fechado" : "aberto" };
var Y = g(V.tok[5], 0); X.rug = L.opcoes.formula === "DW" ? Y * (E ? b : 1) : Y;
if (W === "CV") X.retencao = true;
T[X.id] = X; L.trechos.push(X);
});
B("PUMPS").forEach(function (V) {
var W = { id: V.tok[0], tipo: "bomba", de: V.tok[1], para: V.tok[2], estado: "aberto" }, X;
for (X = 3; X < V.tok.length; X += 2) {
var Y = (V.tok[X] || "").toUpperCase(), Z = V.tok[X + 1];
if (Y === "HEAD") W.curva = Z; else if (Y === "SPEED") W.velocidade = g(Z, 1);
else if (Y === "POWER" || Y === "PATTERN") p.push("Bomba " + W.id + ": parametro " + Y + " nao suportado.");
}
if (!W.curva) p.push("Bomba " + W.id + " sem curva (HEAD): nao e possivel calcular.");
T[W.id] = W; L.trechos.push(W);
});
B("VALVES").forEach(function (V) {
var W = (V.tok[4] || "").toUpperCase();
if (W !== "PRV" && W !== "TCV") { p.push("Valvula " + V.tok[0] + " tipo " + W + " nao suportada (aceita PRV e TCV): trecho NAO importado."); return; }
var X = { id: V.tok[0], tipo: "valvula", valvTipo: W, de: V.tok[1], para: V.tok[2], diam: g(V.tok[3], 0) * H, ajuste: W === "PRV" ? g(V.tok[5], 0) * J : 0, kLocal: W === "TCV" ? g(V.tok[5], 0) : g(V.tok[6], 0), estado: "aberto" };
T[X.id] = X; L.trechos.push(X);
});
B("STATUS").forEach(function (V) {
var W = T[V.tok[0]]; if (!W) return; var X = (V.tok[1] || "").toUpperCase();
if (X === "CLOSED") W.estado = "fechado"; else if (X === "OPEN") W.estado = "aberto"; else if (W.tipo === "bomba" && g(X, NaN) === 0) W.estado = "fechado";
else if (W.tipo === "bomba" && isFinite(g(X, NaN))) W.velocidade = g(X, 1);
});
B("CONTROLS").forEach(function (V) {
var W = V.tok.map(function (_) { return _.toUpperCase(); });
if (W[0] !== "LINK" || !T[V.tok[1]]) { p.push("Controle nao reconhecido (linha " + V.ln + ")."); return; }
var X = W[2], Y = { trecho: V.tok[1], acao: X === "OPEN" ? "aberto" : (X === "CLOSED" ? "fechado" : null) };
if (!Y.acao) { p.push("Controle com ajuste numerico ignorado (linha " + V.ln + ")."); return; }
if (W[3] === "IF" && W[4] === "NODE") {
Y.tipo = "nivel"; Y.no = V.tok[5]; Y.cond = W[6] === "BELOW" ? "abaixo" : "acima";
var Z = S[Y.no]; Y.valor = g(V.tok[7], 0) * (Z && Z.tipo === "tanque" ? G : J);
} else if (W[3] === "AT" && W[4] === "TIME") { Y.tipo = "tempo"; Y.t = i(V.tok.slice(5)); }
else if (W[3] === "AT" && W[4] === "CLOCKTIME") { Y.tipo = "hora"; Y.t = i(V.tok.slice(5)); }
else { p.push("Controle nao reconhecido (linha " + V.ln + ")."); return; }
L.controles.push(Y);
});
if (B("RULES").length) p.push("Ha regras (RULES) no arquivo: nao suportadas, ignoradas.");
if (B("EMITTERS").length) p.push("Ha emissores no arquivo: ignorados.");
var U = { TITLE: 1, JUNCTIONS: 1, RESERVOIRS: 1, TANKS: 1, PIPES: 1, PUMPS: 1, VALVES: 1, DEMANDS: 1, STATUS: 1, PATTERNS: 1, CURVES: 1, CONTROLS: 1, OPTIONS: 1, TIMES: 1, COORDINATES: 1, END: 1 };
u.forEach(function (V) { if (!U[V] && t[V].some(function (W) { return !W.vazia; })) L.extras.push({ secao: V, linhas: t[V].filter(function (W) { return !W.vazia; }).map(function (W) { return W.raw.replace(/\s+$/, ""); }) }); });
L.nos.forEach(function (V) { delete V._d0; });
return { ok: q.length === 0, modelo: L, avisos: p, erros: q };
}
function k(o) { return String(o); }
function l(o) { var p = Math.round(o * 3600), q = Math.floor(p / 3600), r = Math.floor((p % 3600) / 60), s = p % 60; return q + ":" + (r < 10 ? "0" : "") + r + (s ? ":" + (s < 10 ? "0" : "") + s : ""); }
function m(o) {
var p = [], q = o.opcoes || {}, r = h(o.nos), s = h(o.trechos);
p.push("[TITLE]"); p.push(" " + (o.nome || "Rede de agua")); p.push("");
p.push("[JUNCTIONS]"); p.push(";ID\tElev\tDemand\tPattern");
r.forEach(function (t) { if (t.tipo === "juncao" || !t.tipo) p.push(" " + t.id + "\t" + k(t.cota) + "\t" + k(g(t.demanda, 0)) + (t.padrao != null && t.padrao !== "" ? "\t" + t.padrao : "")); });
p.push(""); p.push("[RESERVOIRS]"); p.push(";ID\tHead\tPattern");
r.forEach(function (t) { if (t.tipo === "reservatorio") p.push(" " + t.id + "\t" + k(t.carga) + (t.padrao != null && t.padrao !== "" ? "\t" + t.padrao : "")); });
p.push(""); p.push("[TANKS]"); p.push(";ID\tElevation\tInitLevel\tMinLevel\tMaxLevel\tDiameter\tMinVol\tVolCurve");
r.forEach(function (t) { if (t.tipo === "tanque") p.push(" " + t.id + "\t" + k(t.cota) + "\t" + k(t.nivelIni) + "\t" + k(t.nivelMin) + "\t" + k(t.nivelMax) + "\t" + k(t.diam) + "\t0"); });
p.push(""); p.push("[PIPES]"); p.push(";ID\tNode1\tNode2\tLength\tDiameter\tRoughness\tMinorLoss\tStatus");
s.forEach(function (t) { if (t.tipo === "tubo" || !t.tipo) p.push(" " + t.id + "\t" + t.de + "\t" + t.para + "\t" + k(t.comp) + "\t" + k(t.diam) + "\t" + k(t.rug) + "\t" + k(g(t.kLocal, 0)) + "\t" + (t.retencao ? "CV" : (t.estado === "fechado" ? "Closed" : "Open"))); });
p.push(""); p.push("[PUMPS]"); p.push(";ID\tNode1\tNode2\tParameters");
s.forEach(function (t) { if (t.tipo === "bomba") p.push(" " + t.id + "\t" + t.de + "\t" + t.para + "\tHEAD " + t.curva + (t.velocidade != null && t.velocidade !== 1 ? "\tSPEED " + k(t.velocidade) : "")); });
p.push(""); p.push("[VALVES]"); p.push(";ID\tNode1\tNode2\tDiameter\tType\tSetting\tMinorLoss");
s.forEach(function (t) { if (t.tipo === "valvula") p.push(" " + t.id + "\t" + t.de + "\t" + t.para + "\t" + k(t.diam) + "\t" + t.valvTipo + "\t" + k(t.valvTipo === "PRV" ? g(t.ajuste, 0) : g(t.kLocal, 0)) + "\t" + k(t.valvTipo === "PRV" ? g(t.kLocal, 0) : 0)); });
p.push(""); p.push("[DEMANDS]"); p.push(";Junction\tDemand\tPattern");
r.forEach(function (t) { h(t.demandas).forEach(function (u) { p.push(" " + t.id + "\t" + k(u.vazao) + (u.padrao != null && u.padrao !== "" ? "\t" + u.padrao : "")); }); });
p.push(""); p.push("[STATUS]"); p.push(";ID\tStatus/Setting");
s.forEach(function (t) { if (t.tipo === "bomba") { if (t.estado === "fechado") p.push(" " + t.id + "\tClosed"); } else if (t.tipo === "valvula" && t.estado === "fechado") p.push(" " + t.id + "\tClosed"); });
p.push(""); p.push("[PATTERNS]"); p.push(";ID\tMultipliers");
h(o.padroes).forEach(function (t) { var u = h(t.mult), v; if (!u.length) p.push(" " + t.id + "\t1"); for (v = 0; v < u.length; v += 6) p.push(" " + t.id + "\t" + u.slice(v, v + 6).map(k).join("\t")); });
p.push(""); p.push("[CURVES]"); p.push(";ID\tX-Value\tY-Value");
h(o.curvas).forEach(function (t) { h(t.pts).forEach(function (u) { p.push(" " + t.id + "\t" + k(u.q) + "\t" + k(u.h)); }); });
p.push(""); p.push("[CONTROLS]");
h(o.controles).forEach(function (t) {
var u = " LINK " + t.trecho + " " + (t.acao === "aberto" ? "OPEN" : "CLOSED");
if (t.tipo === "nivel") p.push(u + " IF NODE " + t.no + " " + (t.cond === "abaixo" ? "BELOW" : "ABOVE") + " " + k(t.valor));
else if (t.tipo === "tempo") p.push(u + " AT TIME " + k(t.t));
else if (t.tipo === "hora") p.push(u + " AT CLOCKTIME " + l(t.t));
});
p.push(""); p.push("[TIMES]");
p.push(" Duration\t" + l(g(q.duracao, 0))); p.push(" Hydraulic Timestep\t" + l(g(q.passoHid, 1))); p.push(" Pattern Timestep\t" + l(g(q.passoPadrao, 1)));
p.push(" Pattern Start\t" + l(g(q.inicioPadrao, 0))); p.push(" Report Timestep\t" + l(g(q.passoRel, 1))); p.push(" Report Start\t0:00");
p.push(" Start ClockTime\t" + l(g(q.inicioRelogio, 0)));
p.push(""); p.push("[OPTIONS]");
p.push(" Units\tLPS"); p.push(" Headloss\t" + (q.formula === "DW" ? "D-W" : "H-W"));
p.push(" Viscosity\t" + k(g(q.viscosidade, 1.004e-6) / (1.1e-5 * 0.09290304)));
p.push(" Trials\t" + k(g(q.tentativas, 40))); p.push(" Accuracy\t" + k(g(q.precisao, 0.001)));
p.push(" Pattern\t" + (q.padraoPadrao != null && q.padraoPadrao !== "" ? q.padraoPadrao : "1")); p.push(" Demand Multiplier\t" + k(g(q.multDemanda, 1)));
p.push(""); p.push("[COORDINATES]"); p.push(";Node\tX-Coord\tY-Coord");
r.forEach(function (t) { p.push(" " + t.id + "\t" + k(g(t.x, 0)) + "\t" + k(g(t.z, 0))); });
h(o.extras).forEach(function (t) { p.push(""); p.push("[" + t.secao + "]"); h(t.linhas).forEach(function (u) { p.push(u); }); });
p.push(""); p.push("[END]");
return p.join("\r\n") + "\r\n";
}
var n = { VERSAO: 1, ler: j, escrever: m, FLOW: d };
a.InfRedeInp = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
