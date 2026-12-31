/*RA:67f1529aab9397ab9d1657aa32aaf21f:50e33dd7b3c59104a9db0f68dd0944a5*/
(function (a) {
"use strict";
function b(X, Y) { if (a[X]) return a[X]; if (typeof require === "function") { try { return require(Y); } catch (Z) { } } return null; }
function c() { return b("EleTabelas", "./eletabelas.js"); }
function d() { return b("NativCalc", "./nativcalc.js"); }
function e(X, Y) { var Z = typeof X === "string" ? Number(X.trim().replace(",", ".")) : Number(X); return X != null && X !== "" && isFinite(Z) ? Z : Y; }
function f(X) { return Math.round(X * 100) / 100; }
function g(X) { return (Math.round(X * 100) / 100).toFixed(2).replace(".", ","); }
function h(X) { return Object.prototype.toString.call(X) === "[object Array]" ? X : []; }
var i = Math.sqrt(3);
var j = [6, 10, 13, 16, 20, 25, 32, 40, 50, 63, 70, 80, 100, 125, 160, 200, 225, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600];
var k = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300];
var l = { B: 5, C: 10, D: 20 };
var m = { A1: "A1 — condutor isolado em eletroduto em parede isolante", A2: "A2 — cabo multipolar em eletroduto em parede isolante",
B1: "B1 — condutor isolado em eletroduto (embutido ou aparente)", B2: "B2 — cabo multipolar em eletroduto", C: "C — cabo sobre parede ou bandeja não perfurada",
D: "D — enterrado em eletroduto", E: "E — cabo multipolar em bandeja perfurada ou leito", F: "F — cabos unipolares em bandeja perfurada ou leito" };
var n = { publica: 5, propria: 7 };
var o = 1.05, p = 0.95;
var q = { B: 3, C: 5, D: 10 };
var r = [[10, 1.10], [15, 1.05], [20, 1.00], [25, 0.95], [30, 0.89], [35, 0.84], [40, 0.77], [45, 0.71], [50, 0.63], [55, 0.55], [60, 0.45]];
function s(X) { for (var Y = 0; Y < r.length; Y++) if (r[Y][0] >= X - 1e-9) return r[Y][1]; return null; }
var t = 0.86;
var u = { nao: 1, h15: t, h33: t };
var v = 115;
var w = { uso: "forca", potUn: "kW", fp: 0.92, rend: 1, fd: 1, sistema: "3FN", V: 220, ref: "B1", temp: 30, nAgrup: 1, L: 20,
quedaMax: 4, quedaMontante: 0, origem: "propria", x: 0.10, curva: "C", tTermico: 0, i2t: 0, ipIn: 7, cosPartida: 0.3, secao: 0, harm: "nao" };
function x(X) {
var Y = {}; Object.keys(w).forEach(function (Z) { Y[Z] = w[Z]; });
Object.keys(X || {}).forEach(function (Z) { if (X[Z] !== "" && X[Z] != null) Y[Z] = X[Z]; });
["pot", "fp", "rend", "fd", "V", "temp", "nAgrup", "L", "quedaMax", "quedaMontante", "x", "iccOrig", "icn", "tTermico", "i2t", "ipIn", "cosPartida", "secao", "quedaTotalMax", "zLaco", "quedaMontantePartida"].forEach(function (Z) { if (Y[Z] != null) Y[Z] = e(Y[Z], Z === "iccOrig" || Z === "icn" || Z === "pot" || Z === "quedaTotalMax" || Z === "zLaco" || Z === "quedaMontantePartida" ? null : w[Z]); });
return Y;
}
function y(X) {
if (X.sistema === "FN") return { V: X.V, VFN: X.V, VLL: X.V * i, fases: 1 };
var Y = X.sistema === "FF" ? 2 : 3;
return { V: X.V, VFN: X.V / i, VLL: X.V, fases: Y };
}
function z(X) {
var Y = y(X), Z = X.uso === "motor" ? X.rend : 1, _;
if (X.potUn === "A") _ = X.pot * (X.sistema === "3F" || X.sistema === "3FN" ? i * Y.V : Y.V) / 1000;
else if (X.potUn === "kVA") _ = X.pot;
else _ = (X.potUn === "cv" ? 0.7355 * X.pot : X.pot) / (X.fp * Z);
var $ = _ * 1000 / (X.sistema === "3F" || X.sistema === "3FN" ? i * Y.V : Y.V);
return { S_kVA: _, Inom: $, Ib: $ * X.fd, t: Y };
}
function A(X) { return X.sistema === "3F" || X.sistema === "3FN" ? 3 : 2; }
function B(X, Y, Z) { var _ = c(); return X === "E" || X === "F" ? _.izEFG(X, Y, Z) : _.iz(X, Y, Z); }
function C(X) { var Y = c().rCurto(X); return Y ? Y.min20 : null; }
function D(X, Y) { return Y > 0 ? X / (i * Y * 1000) : null; }
function E(X, Y, Z) {
var _ = y(X), $ = D(_.VLL, X.iccOrig); if ($ == null) return null;
var aa = X.L / 1000, ba = c(), ca = ba.secaoPE(Y);
var da = C(Y) * aa / Z, ea = X.x * aa / Z;
var fa = o * (_.VLL / i) / Math.sqrt(da * da + Math.pow(o * $ + ea, 2)) / 1000;
var ga = Math.sqrt(Math.pow(ba.r70(Y) * aa / Z, 2) + ea * ea), ha = Math.sqrt(Math.pow(ba.r70(ca) * aa / Z, 2) + ea * ea);
var ia = X.zLaco > 0 ? X.zLaco : $, ja = p * _.VFN / (ia + ga + ha) / 1000;
return { icc3: fa, iccMin: ja, zLaco: ia + ga + ha };
}
function F(X, Y, Z, _) {
if (Z > 0) return Math.sqrt(Z) / v / _;
if (Y >= 0.1) return X * 1000 * Math.sqrt(Y) / v / _;
return null;
}
function G(X, Y) { return Y > 0 ? "energia passante " + Math.round(Y) + " A²s (catálogo)" : "t = " + g(X) + " s (tempo de atuação informado)"; }
function H(X) { return "energia passante do disjuntor não informada: o cabo de " + String(X).replace(".", ",") + " mm² suporta k²S² = " + Math.round(v * v * X * X) + " A²s — conferir no catálogo que o disjuntor deixa passar menos"; }
function I(X, Y, Z, _, $) {
var aa = c(), ba = Math.sqrt(Math.max(0, 1 - $ * $)), ca = X.sistema === "3F" || X.sistema === "3FN" ? i : 2;
var da = y(X);
return ca * _ * (X.L / 1000) * (aa.r70(Y) * $ + X.x * ba) / Z / da.V * 100;
}
function J(X) { var Y = c(); return X.uso === "luz" ? Y.T47.iluminacao : Y.T47.forca; }
function K(X, Y, Z, _) {
var $ = c(), aa = A(X), ba = B(X.ref, aa, Z); if (ba == null) return null;
var ca = X.ref === "D" ? s(X.temp) : $.fatorTemperatura(X.temp); if (ca == null) return null;
var da = $.fatorAgrupamento(X.nAgrup * _), ea = A(X) === 3 && X.sistema === "3FN" ? (u[X.harm] || 1) : 1, fa = ba * ca * da * ea * _;
var ga = null; for (var ha = 0; ha < j.length; ha++) if (j[ha] >= Y.Ib - 1e-9) { ga = j[ha]; break; }
var ia = I(X, Z, _, Y.Ib, X.fp), ja = ia + X.quedaMontante;
var ka = X.uso === "motor" ? I(X, Z, _, X.ipIn * Y.Inom, X.cosPartida) + (X.quedaMontantePartida != null ? X.quedaMontantePartida : X.quedaMontante) : null;
var la = X.iccOrig > 0 ? F(X.iccOrig, X.tTermico, X.i2t, _) : null;
var ma = E(X, Z, _);
return { S: Z, n: _, iz: ba, ft: ca, fa: da, fh: ea, izc: fa, In: ga, dv: ia, dvTotal: ja, dvPartida: ka, sTerm: la, cc: ma };
}
function L(X) { return X.quedaTotalMax > 0 ? X.quedaTotalMax : (n[X.origem] || 5); }
function M(X) { return X.uso === "alimentador" ? X.quedaMax : Math.min(X.quedaMax, c().QUEDA.terminal_pct); }
function N(X, Y, Z) {
return Z && Z.In != null && Z.In <= Z.izc + 1e-9 && Z.S >= J(X) - 1e-9 && Z.dv <= M(X) + 1e-9 && Z.dvTotal <= L(X) + 1e-9 &&
(Z.dvPartida == null || Z.dvPartida <= 10 + 1e-9) && (Z.sTerm == null || Z.S >= Z.sTerm - 1e-9);
}
function O(X, Y) {
var Z, _, $, aa = null;
var ba = e(X.secao, 0);
for (Z = 1; Z <= 6; Z++) {
for (_ = 0; _ < k.length; _++) {
var ca = k[_];
if (ba > 0 && ca !== ba) continue;
if (Z > 1 && ca < 50) continue;
$ = K(X, Y, ca, Z); if (!$) continue;
aa = $;
if (N(X, Y, $)) return $;
}
if (ba > 0) break;
}
return aa;
}
function P(X) {
if (!(X.pot > 0)) return "Informe a potência (ou a corrente) da carga.";
if (!(X.V > 0)) return "Informe a tensão.";
if (!(X.fp > 0 && X.fp <= 1)) return "Fator de potência deve estar entre 0 e 1.";
if (!(X.rend > 0 && X.rend <= 1)) return "Rendimento deve estar entre 0 e 1.";
if (!(X.fd > 0 && X.fd <= 1)) return "Fator de demanda deve estar entre 0 e 1.";
if (!(X.L >= 0)) return "Comprimento inválido.";
if (!m[X.ref]) return "Método de instalação não reconhecido.";
if (X.tTermico > 5) return "Tempo de atuação acima de 5 s: a conta de suportabilidade do cabo (k²S²) só vale até 5 s.";
if (!(X.quedaMontante >= 0)) return "Queda a montante inválida.";
if (!(X.nAgrup >= 1)) return "O número de circuitos agrupados começa em 1.";
return "";
}
function Q(X) {
var Y = c(), Z = d(), _ = x(X);
var $ = P(_); if ($) return Z.invalido("ele-alim", $);
var aa = z(_);
if (aa.Ib > j[j.length - 1]) return Z.invalido("ele-alim", "Corrente de projeto de " + g(aa.Ib) + " A, acima do maior disjuntor da série (" + j[j.length - 1] + " A): divida a carga em mais de um alimentador.");
var ba = O(_, aa);
if (!ba) return Z.invalido("ele-alim", "Sem capacidade de condução tabelada para este método com esta temperatura (PVC vale até 60 °C).");
var ca = Z.novo("ele-alim");
var da = function (fa) { return Y.n5410(fa); };
ca.premissa("Carga", f(aa.S_kVA) + " kVA; corrente nominal " + g(aa.Inom) + " A" + (_.fd < 1 ? "; fator de demanda " + g(_.fd) : ""), "");
ca.premissa("Sistema", _.sistema + " " + (_.sistema === "FN" ? _.V + " V fase-neutro" : _.V + " V") + "; fp " + g(_.fp) + (_.uso === "motor" ? "; rendimento " + g(_.rend) : ""), "");
ca.premissa("Instalação", m[_.ref] + "; " + _.temp + " °C" + (_.ref === "D" ? " no solo" : "") + "; " + (_.nAgrup === 1 ? "1 circuito" : _.nAgrup + " circuitos agrupados") + "; " + g(_.L) + " m", da("Tabelas 33, 40 e 42"));
ca.premissa("Cabo", "cobre, PVC 70 °C (750 V ou 0,6/1 kV)", da("Tabelas 36 e 38"));
ca.premissa("Reatância do cabo", g(_.x) + " Ω/km (valor usual — conferir no catálogo do cabo)", "");
ca.ver("Disjuntor ≥ corrente de projeto", aa.Ib, ba.In, "A", { norma: da("5.3.4.1 a)") });
ca.ver("Disjuntor ≤ capacidade do cabo (corrigida)", ba.In, f(ba.izc), "A", { norma: da("5.3.4.1 a)"), obs: "Iz " + ba.iz + " A × fator temperatura " + g(ba.ft) + " × agrupamento " + g(ba.fa) + (ba.fh < 1 ? " × neutro carregado " + g(ba.fh) : "") + (ba.n > 1 ? " × " + ba.n + " cabos por fase" : "") });
ca.ver("Seção mínima", J(_), ba.S, "mm²", { norma: da("Tabela 47") });
ca.ver("Queda de tensão no trecho", f(ba.dv), M(_), "%", { norma: da("6.2.7.2"), obs: _.uso === "alimentador" ? "critério do trecho" : "circuito terminal: nunca acima de 4 %" });
ca.ver("Queda acumulada desde o ponto de entrega", f(ba.dvTotal), L(_), "%", { norma: da("6.2.7.1"), obs: g(_.quedaMontante) + " % a montante; limite " + (_.quedaTotalMax > 0 ? "informado" : (_.origem === "propria" ? "7 % (transformador próprio)" : "5 % (rede pública)")) });
if (ba.dvPartida != null) ca.ver("Queda de tensão na partida do motor", f(ba.dvPartida), 10, "%", { norma: da("6.5.1.3.3"), obs: "Ip/In " + g(_.ipIn) + "; fator de potência na partida " + g(_.cosPartida) + "; inclui " + g(_.quedaMontantePartida != null ? _.quedaMontantePartida : _.quedaMontante) + " % a montante" + (_.quedaMontantePartida != null ? " (com a corrente de partida no alimentador)" : " (em regime: na partida ela cresce — o Quadro de cargas faz essa conta)") });
if (_.uso === "motor" && ba.In != null && _.ipIn * aa.Inom > q[_.curva] * ba.In) ca.aviso("Partida de " + g(_.ipIn * aa.Inom) + " A dentro da faixa magnética do disjuntor (curva " + _.curva + ", a partir de " + g(q[_.curva] * ba.In) + " A): pode desarmar ao ligar. Usar curva D, disjuntor-motor ou partida suave.");
if (_.iccOrig > 0) {
if (_.icn > 0) ca.ver("Capacidade de interrupção do disjuntor", f(_.iccOrig), _.icn, "kA", { norma: da("5.3.5.5.1") });
else ca.pendencia("Informe a capacidade de interrupção (Icn/Icu) do disjuntor para conferir contra " + g(_.iccOrig) + " kA.");
if (ba.sTerm != null) ca.ver("Seção mínima para o curto (k²S² ≥ I²t)", f(ba.sTerm), ba.S, "mm²", { norma: da("5.3.5.5.2"), obs: "k = " + v + "; " + G(_.tTermico, _.i2t) });
else ca.pendencia("Cabo no curto: " + H(ba.S) + ".");
if (ba.In != null) ca.ver("Disparo magnético no curto mínimo (fim do circuito)", l[_.curva] * ba.In, f(ba.cc.iccMin * 1000), "A", { norma: da("5.1.2.2.4"), soAviso: true, obs: "curva " + _.curva + " (" + l[_.curva] + " × In); se não atender, conferir o tempo de seccionamento ou usar DR" });
} else ca.pendencia("Corrente de curto-circuito no ponto de origem não informada: capacidade de interrupção, suportabilidade do cabo e disparo não conferidos.");
if (_.ref === "D") ca.aviso("Enterrado: a temperatura informada vale como a do SOLO (referência 20 °C); solo com resistividade térmica de 2,5 K·m/W; o fator de agrupamento usado é o de feixe, mais severo que o de eletrodutos enterrados.");
if ((_.ref === "E" || _.ref === "F") && _.nAgrup > 1) ca.aviso("Bandeja com vários circuitos: usado o fator de feixe (Tabela 42, ref. 1), mais severo que os fatores de bandeja.");
if (ba.n > 1) ca.aviso("Cabos em paralelo: mesma seção, mesmo comprimento e mesmo trajeto em todas as fases; cada cabo com a mesma quantidade no neutro e no PE (" + da("6.2.5.7") + ").");
if (_.sistema === "3FN" && _.harm === "h33") ca.pendencia("Terceira harmônica acima de 33 %: a corrente do neutro passa da de fase — calcular a seção do neutro (" + da("6.2.6.2") + "); aqui o neutro saiu igual à fase.");
else if (_.sistema === "3FN" && ba.fh === 1) ca.aviso("Neutro igual à fase e carga com até 15 % de terceira harmônica. Com muito LED, informática ou inversor, informe a faixa de harmônica: a capacidade do cabo cai para 86 % (" + da("6.2.5.6.1") + ").");
var ea = Y.secaoPE(ba.S);
ca.premissa("Condutor de proteção", ba.n + " × " + g(ea) + " mm²", da("Tabela 58"));
return ca.fechar({ assinatura: Z.assinatura(_), e: _, Ib: aa.Ib, S_kVA: aa.S_kVA, secao: ba.S, nCabos: ba.n, In: ba.In, izc: ba.izc, dv: ba.dv, dvTotal: ba.dvTotal, dvPartida: ba.dvPartida, pe: ea,
neutro: _.sistema === "FF" || _.sistema === "3F" ? 0 : ba.S, iccFim: ba.cc ? ba.cc.icc3 : null, iccMin: ba.cc ? ba.cc.iccMin : null, zLaco: ba.cc ? ba.cc.zLaco : null, sTermica: ba.sTerm,
condutores: R(_, ba, ea) });
}
function R(X, Y, Z) {
var _ = X.sistema === "FN" ? "F+N" : (X.sistema === "FF" ? "2F" : (X.sistema === "3F" ? "3F" : "3F+N"));
return (Y.n > 1 ? Y.n + " × (" : "") + _ + " " + String(Y.S).replace(".", ",") + " mm² + PE " + String(Z).replace(".", ",") + " mm²" + (Y.n > 1 ? ")" : "");
}
function S(X) {
var Y = d(), Z = h(X && X.itens);
if (!Z.length) return Y.invalido("ele-quadro", "Adicione ao menos um circuito à lista do quadro.");
var _ = e(X.V, 220), $ = _ / i, aa = X.alim || {};
var ba = { A: 0, B: 0, C: 0 }, ca = Z.map(function (sa, ta) { var ua = x(sa); ua.V = ua.sistema === "FN" ? $ : _; return { it: sa, e: ua, i: ta, c: z(ua) }; });
var da = ""; ca.forEach(function (sa) { var ta = P(sa.e); if (ta && !da) da = (sa.it.nome || "Circuito " + (sa.i + 1)) + ": " + ta; });
if (da) return Y.invalido("ele-quadro", da);
ca.slice().sort(function (sa, ta) { return ta.c.S_kVA * ta.e.fd - sa.c.S_kVA * sa.e.fd; }).forEach(function (sa) {
var ta = sa.c.S_kVA * sa.e.fd, ua = ["A", "B", "C"].sort(function (va, wa) { return ba[va] - ba[wa] || (va < wa ? -1 : 1); });
if (sa.e.sistema === "FN") { sa.fases = ua[0]; ba[ua[0]] += ta; }
else if (sa.e.sistema === "FF") { sa.fases = [ua[0], ua[1]].sort().join(""); ba[ua[0]] += ta / 2; ba[ua[1]] += ta / 2; }
else { sa.fases = "ABC"; ["A", "B", "C"].forEach(function (va) { ba[va] += ta / 3; }); }
});
var ea = e(X.fdGeral, 1); if (!(ea > 0 && ea <= 1)) return Y.invalido("ele-quadro", "Fator de demanda geral deve estar entre 0 e 1.");
var fa = {};
["A", "B", "C"].forEach(function (sa) {
var ta = 0, ua = 0;
ca.forEach(function (va) {
if (va.fases.indexOf(sa) < 0) return;
var wa = va.c.S_kVA * va.e.fd, xa = va.fases.length === 1 ? wa : (va.fases.length === 2 ? wa / i : wa / 3), ya = -Math.acos(va.e.fp);
if (va.fases.length === 2) ya += (({ A: "B", B: "C", C: "A" })[sa] === va.fases.replace(sa, "") ? 1 : -1) * Math.PI / 6;
ta += xa * Math.cos(ya); ua += xa * Math.sin(ya);
});
fa[sa] = Math.sqrt(ta * ta + ua * ua);
});
var ga = Math.max(fa.A, fa.B, fa.C), ha = ba.A + ba.B + ba.C;
var ia = 3 * ga * ea;
var ja = ca.reduce(function (sa, ta) { return sa + ta.c.S_kVA * ta.e.fd * ta.e.fp; }, 0) / Math.max(ha, 1e-9);
var ka = { uso: "alimentador", pot: ia, potUn: "kVA", fp: f(ja), sistema: "3FN", V: _, ref: aa.ref || "B1", temp: aa.temp, nAgrup: aa.nAgrup, L: aa.L, quedaMax: aa.quedaMax != null && aa.quedaMax !== "" ? aa.quedaMax : 2,
quedaMontante: 0, origem: X.origem || "propria", quedaTotalMax: X.quedaTotalMax, iccOrig: X.iccOrig, icn: aa.icn, curva: aa.curva, tTermico: aa.tTermico, i2t: aa.i2t, x: aa.x, secao: aa.secao, harm: aa.harm };
var la = Q(ka); if (!la.ok) return la;
var ma = la.iccFim;
var na = Y.novo("ele-quadro");
var oa = ca.map(function (sa) {
var ta = {}; Object.keys(sa.it).forEach(function (va) { ta[va] = sa.it[va]; });
ta.V = sa.e.V; ta.quedaMontante = la.dvTotal; ta.origem = X.origem || "propria"; ta.quedaTotalMax = X.quedaTotalMax;
if (ma != null) { ta.iccOrig = f(ma); ta.zLaco = la.zLaco; }
if (sa.e.uso === "motor") ta.quedaMontantePartida = la.dvTotal + I({ sistema: sa.e.sistema, V: sa.e.V, L: la.e.L, x: la.e.x }, la.secao, la.nCabos, (Math.max(1, sa.e.ipIn) - 1) * sa.c.Inom, sa.e.cosPartida);
if (!(e(ta.i2t, 0) > 0)) ta.i2t = X.i2t;
var ua = Q(ta); return { nome: sa.it.nome || "Circuito " + (sa.i + 1), fases: sa.fases, r: ua };
});
la.verificacoes.forEach(function (sa) { var ta = {}; Object.keys(sa).forEach(function (ua) { ta[ua] = sa[ua]; }); na.ver("Alimentador: " + sa.nome, sa.solicitante, sa.resistente, sa.unidade, { norma: ta.norma, obs: ta.obs, sit: ta.sit, razao: ta.razao }); });
var pa = [];
oa.forEach(function (sa) {
if (!sa.r.ok) { na.pendencia(sa.nome + ": " + sa.r.motivo); return; }
var ta = null;
sa.r.verificacoes.forEach(function (ua) { var va = ua.sit === "falha" ? 3 : (ua.sit === "atencao" ? 2 : 1); var wa = ua.razao == null ? 0 : ua.razao; if (!ta || va > ta.p || (va === ta.p && wa > ta.raz)) ta = { p: va, raz: wa, v: ua }; });
na.ver(sa.nome + " — " + sa.r.condutores + ", " + sa.r.In + " A: " + ta.v.nome.toLowerCase(), ta.v.solicitante, ta.v.resistente, ta.v.unidade, { norma: ta.v.norma, sit: ta.v.sit, razao: ta.v.razao, obs: "fase(s) " + sa.fases });
sa.r.pendencias.forEach(function (ua) { if (/^Cabo no curto/.test(ua)) pa.push(sa.r.secao); else if (!/curto-circuito no ponto de origem/.test(ua)) na.pendencia(sa.nome + ": " + ua); });
});
if (pa.length) na.pendencia("Cabos dos circuitos no curto: " + H(Math.min.apply(null, pa)) + " (vale para o menor cabo da lista).");
var qa = Math.max(ba.A, ba.B, ba.C), ra = qa > 0 ? (qa - Math.min(ba.A, ba.B, ba.C)) / qa * 100 : 0;
na.premissa("Demanda", "soma " + g(ha) + " kVA; fator de demanda geral " + g(ea) + "; alimentador pela fase mais carregada (" + g(ia) + " kVA)", "");
na.premissa("Fases", "A " + g(ba.A) + " kVA; B " + g(ba.B) + " kVA; C " + g(ba.C) + " kVA (desequilíbrio " + g(ra) + " %)", c().n5410("4.2.5.6"));
if (ma != null) na.premissa("Curto-circuito no quadro", g(ma) + " kA (trifásico, após o alimentador)", "");
else na.pendencia("Informe a corrente de curto-circuito no ponto de entrega para conferir os disjuntores.");
if (ra > 15) na.aviso("Desequilíbrio entre fases de " + g(ra) + " %: redistribua as cargas monofásicas (critério RA: até 15 %).");
la.avisos.forEach(function (sa) { na.aviso("Alimentador: " + sa); });
la.pendencias.forEach(function (sa) { if (!/ponto de origem não informada/.test(sa)) na.pendencia("Alimentador: " + sa); });
return na.fechar({ assinatura: Y.assinatura(X), e: X, alimentador: la, itens: oa, fases: ba, fasesCorrente_kVA: fa, demanda_kVA: ia, iccQuadro: ma, V: _ });
}
function T(X) {
var Y = d(), Z = c(), _ = X && X.analise;
if (!_ || !_.ok) return Y.invalido("ele-curto", (_ && _.motivo) || "Não há circuitos no modelo: lance os pontos e rode o \"Circuitos e quadro\".");
var $ = e(X.iccEntrada, null); if (!($ > 0)) return Y.invalido("ele-curto", "Informe a corrente de curto-circuito no ponto de entrega (a concessionária fornece; kA).");
var aa = _.criterios, ba = aa.tensaoFN.valor, ca = aa.tensaoFF.valor, da = l[X.curva] ? X.curva : "C", ea = e(X.tTermico, 0), fa = e(X.i2t, 0), ga = e(X.i2tGeral, 0), ha = e(X.x, 0.10);
var ia = _.alimentador || {}, ja = D(ca, $), ka = Y.novo("ele-curto");
if (!ia.secao) ka.pendencia("O alimentador não tem seção calculada: o curto no quadro foi tomado igual ao do ponto de entrega (lado conservador para os disjuntores).");
var la = ia.secao ? ia.comprimento / 1000 : 0;
var ma = ia.secao ? C(ia.secao) * la : 0, na = ha * la;
var oa = ia.secao ? o * (ca / i) / Math.sqrt(ma * ma + Math.pow(o * ja + na, 2)) / 1000 : $;
if (ia.secao) {
var pa = F($, ea, ga, 1);
if (pa != null) ka.ver("Alimentador: seção para o curto", f(pa), ia.secao, "mm²", { norma: Z.n5410("5.3.5.5.2"), obs: "k = " + v + "; " + G(ea, ga) });
else ka.pendencia("Alimentador no curto: " + H(ia.secao) + ".");
}
var qa = e(X.icnGeral, null);
if (qa > 0) ka.ver("Disjuntor geral: capacidade de interrupção", f(oa), qa, "kA", { norma: Z.n5410("5.3.5.5.1") });
else ka.pendencia("Informe a capacidade de interrupção do disjuntor geral (no quadro: " + g(oa) + " kA).");
var ra = e(X.icn, null), sa = [], ta = null;
if (!(ra > 0)) ka.pendencia("Informe a capacidade de interrupção dos disjuntores dos circuitos.");
h(_.circuitos).forEach(function (ua) {
var va = ua.dim && ua.dim.secao, wa = ua.dim && ua.dim.In; if (!va || !wa) { ka.pendencia(ua.id + ": sem seção ou disjuntor."); return; }
var xa = e(ua.Lmax, 0) / 1000, ya = ua.dim.pe || Z.secaoPE(va);
var za = Math.sqrt(Math.pow(Z.r70(va) * xa, 2) + Math.pow(ha * xa, 2)), Aa = Math.sqrt(Math.pow(Z.r70(ya) * xa, 2) + Math.pow(ha * xa, 2));
var Ba = ia.secao ? Math.sqrt(Math.pow(Z.r70(ia.secao) * la, 2) + na * na) : 0;
var Ca = p * ba / (ja + Ba + (ia.pe ? Math.sqrt(Math.pow(Z.r70(ia.pe) * la, 2) + na * na) : Ba) + za + Aa) / 1000;
var Da = F(oa, ea, fa, 1);
var Ea = ua.id + " (" + ua.nome + ")";
if (ra > 0) ka.ver(Ea + ": capacidade de interrupção", f(oa), ra, "kA", { norma: Z.n5410("5.3.5.5.1") });
if (Da != null) ka.ver(Ea + ": seção para o curto", f(Da), va, "mm²", { norma: Z.n5410("5.3.5.5.2"), obs: G(ea, fa) });
else ta = ta == null ? va : Math.min(ta, va);
ka.ver(Ea + ": disparo magnético no fim do circuito", l[da] * wa, f(Ca * 1000), "A", { norma: Z.n5410("5.1.2.2.4"), soAviso: true, obs: "curva " + da + "; " + g(e(ua.Lmax, 0)) + " m" });
sa.push({ id: ua.id, nome: ua.nome, secao: va, In: wa, L: e(ua.Lmax, 0), iccMin: Ca, ok: Ca * 1000 >= l[da] * wa });
});
if (ta != null) ka.pendencia("Cabos dos circuitos no curto: " + H(ta) + " (vale para o menor cabo).");
ka.premissa("Curto no ponto de entrega", g($) + " kA (informado)", "");
ka.premissa("Curto no quadro", g(oa) + " kA (trifásico, após o alimentador de " + g(ia.comprimento || 0) + " m)", "");
ka.premissa("Curto fase-terra na entrada", "impedância da rede tomada igual à do curto trifásico; se a concessionária informar o fase-terra e ele for menor, o disparo no fim dos circuitos tem de ser refeito", "");
ka.premissa("Fator de tensão", "1,05 no curto máximo e 0,95 no mínimo", "IEC 60909-0");
ka.premissa("Curva dos disjuntores", da + " (disparo garantido em " + l[da] + " × In)", "NBR NM 60898");
ka.premissa("Reatância dos cabos", g(ha) + " Ω/km (valor usual — conferir)", "");
if (ia.provisorio) ka.aviso("O comprimento do alimentador é o provisório: informe o real no \"Circuitos e quadro\".");
return ka.fechar({ assinatura: Y.assinatura([X.iccEntrada, X.icnGeral, X.icn, X.curva, X.tTermico, X.i2t, X.i2tGeral, sa]), iccEntrada: $, iccQuadro: oa, linhas: sa, curva: da });
}
var U = [2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 25, 30, 35, 40, 50, 60, 75, 80, 90, 100, 125, 150, 175, 200, 250, 300, 350, 400, 450, 500, 600, 700, 800, 900, 1000];
function V(X) {
var Y = d(), Z = e(X.P, null), _ = e(X.fp1, null), $ = e(X.fpAlvo, 0.95), aa = e(X.V, 380), ba = e(X.trafo, null), ca = e(X.z, null);
if (!(Z > 0)) return Y.invalido("ele-capacitor", "Informe a potência ativa (kW) da instalação.");
if (!(_ > 0 && _ < 1)) return Y.invalido("ele-capacitor", "Informe o fator de potência atual (entre 0 e 1).");
if (!($ > 0 && $ <= 1) || $ < _) return Y.invalido("ele-capacitor", "O fator de potência desejado deve ser maior que o atual e no máximo 1.");
var da = Y.novo("ele-capacitor");
var ea = function (qa) { return Math.tan(Math.acos(qa)); };
var fa = Z * (ea(_) - ea($)), ga = null;
for (var ha = 0; ha < U.length; ha++) if (U[ha] >= fa - 1e-9) { ga = U[ha]; break; }
if (ga == null) return Y.invalido("ele-capacitor", "Banco acima de 1.000 kvar: dividir em mais de um ponto de correção.");
var ia = Z * ea(_), ja = ia - ga, ka = Z / Math.sqrt(Z * Z + ja * ja);
var la = ga * 1000 / (i * aa), ma = 1.35 * la, na = null;
for (ha = 0; ha < j.length; ha++) if (j[ha] >= ma - 1e-9) { na = j[ha]; break; }
da.ver("Fator de potência obtido", 0.92, f(ka * 1000) / 1000, "", { norma: "ANEEL, REN 1000/2021", item: "fator de potência de referência 0,92", obs: "com " + ga + " kvar" });
if (ja < 0) da.ver("Sem excesso de capacitivo", ga, f(ia), "kvar", { soAviso: true, obs: "o banco passa a carga reativa: use estágios automáticos" });
var oa = null;
if (ba > 0 && ca > 0) {
oa = Math.sqrt((ba / (ca / 100)) / ga);
var pa = [3, 5, 7, 11, 13].filter(function (qa) { return Math.abs(oa - qa) < 0.5; })[0];
da.ver("Ressonância longe das harmônicas (3, 5, 7, 11, 13)", pa ? 1 : 0, pa ? 0.5 : 1, "", { soAviso: true, obs: "ordem de ressonância " + g(oa) + (pa ? " — perto da " + pa + "ª: usar reatores de dessintonia" : "") });
} else da.pendencia("Informe o transformador (kVA e Z%) para calcular a ressonância.");
da.premissa("Potência ativa e fp atual", g(Z) + " kW; fp " + g(_), "");
da.premissa("Potência reativa a compensar", g(fa) + " kvar para fp " + g($) + " — banco comercial " + ga + " kvar", "Qc = P (tan φ1 − tan φ2)");
da.premissa("Corrente do banco", g(la) + " A em " + aa + " V; condutores e proteção para 135 % = " + g(ma) + " A" + (na ? " (disjuntor " + na + " A)" : ""), "critério RA (tolerância e harmônicas dos capacitores; conferir o manual do fabricante)");
da.aviso("Banco fixo só para carga constante; carga variável pede banco automático em estágios.");
return da.fechar({ assinatura: Y.assinatura([Z, _, $, aa, ba, ca]), qMin: fa, banco: ga, fpFinal: ka, Ic: la, In: na, ressonancia: oa, P: Z, fp1: _, fpAlvo: $, Q1: ia, Q2: ja, V: aa });
}
var W = { calcular: Q, quadro: S, conferirModelo: T, capacitor: V, correntes: z, normalizar: x,
IN: j, SECOES: k, CURVAS: l, METODOS: m, fatorSolo: s, PADRAO: w, K_PVC: v };
a.EleAlim = W;
if (typeof module !== "undefined" && module.exports) module.exports = W;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
