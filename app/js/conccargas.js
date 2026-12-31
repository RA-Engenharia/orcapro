/*RA:a90239cf3af9c3342b11fbc64bb1aa67:b44ce974840c8093e030398415601e5a*/
(function (a) {
"use strict";
function b(l, m) { if (a[l]) return a[l]; if (typeof require === "function") { try { return require(m); } catch (n) {} } return null; }
function c() { return b("ConcDadosCalc", "./concdadoscalc.js"); }
function d() { return b("ConcLaje", "./conclaje.js"); }
function e(l) { return Array.isArray(l) ? l : []; }
function f(l, m) { if (l == null || l === "") return m; var n = Number(l); return isFinite(n) ? n : m; }
function g(l, m) { var n = c(); return n ? n.v(l, m) : m; }
function h(l) { return String(Math.round(l * 100)); }
function i(l) {
var m = String(l || "").toLowerCase();
var n = [
[/escada/, "sobrecargaEscadaUnidadeKNm2"],
[/varanda|sacada|balc|terra[cç]o/, "sobrecargaVarandaResidencialKNm2"],
[/servi[cç]o|lavand|despensa|dep[oó]sito/, "sobrecargaServicoLavanderiaKNm2"],
[/corredor|circula|hall|passagem/, "sobrecargaCorredorUnidadeKNm2"],
[/banh|wc|sanit|lavabo/, "sobrecargaSanitarioKNm2"],
[/sala|copa|cozinha|estar|jantar|gourmet|living/, "sobrecargaSalaCopaCozinhaKNm2"],
[/dorm|quarto|su[ií]te|closet/, "sobrecargaDormitorioKNm2"]
];
for (var o = 0; o < n.length; o++) if (n[o][0].test(m)) return { chave: n[o][1], valor: g(n[o][1], null), status: "norma-lida" };
return { chave: "sobrecargaDormitorioKNm2", valor: g("sobrecargaDormitorioKNm2", null), status: "pendente" };
}
function j(l, m, n) {
n = n || {};
var o = [], p = [], q = [], r = c();
if (!l || !l.ok) return { ok: false, motivo: "modelo inválido" };
if (!r) return { ok: false, motivo: "js/concdadoscalc.js ausente" };
var s = g("pesoConcretoArmado", 25), t = g("tolGeometriaM", 0.06), u = 0.08;
var v = { PP: [], REV: [], ALV: [], SC: [] }, w = { PP: 0, REV: 0, ALV: 0, SC: 0 }, x = {};
function y(ga, ha, ia) { w[ga] += ia; var ja = h(ha), ka = x[ja] || (x[ja] = { y: ha, PP: 0, REV: 0, ALV: 0, SC: 0 }); ka[ga] += ia; }
var z = {}; l.nos.forEach(function (ga) { z[ga.id] = ga; });
l.barras.forEach(function (ga) {
if (ga.tipo === "rigido") return;
var ha = s * ga.sec.A;
v.PP.push({ tipo: "barra", barra: ga.id, q: [0, -ha, 0], a: 0, b: 1 });
y("PP", Math.max(z[ga.ni].y, z[ga.nj].y), ha * ga.L);
});
var A = -1e9; l.lajes.forEach(function (ga) { if (ga.topo > A) A = ga.topo; });
var B = f(n.revestimentoPisoM, g("espessuraRevestimentoPisoM", 0.05)), C = g("pesoRevestimentoPiso", 20) * B;
q.push("Revestimento de piso " + Math.round(B * 100) + " cm × " + g("pesoRevestimentoPiso", 20) + " kN/m³ = " + C.toFixed(2) + " kN/m² em todas as lajes (" + (n.revestimentoPisoM != null ? "informado" : "decisão do produto: 5 cm, entre as duas espessuras da 6120 Tabela 4") + ").");
var D = {}; e(m && m.ambientes).forEach(function (ga) { D[String(ga.id)] = ga.nome; });
var E = {}, F = {}; e(m && m.caixas).forEach(function (ga) { if (ga && ga.tipo === "laje" && ga.conc) F[String(ga.id)] = ga.conc.ambiente; });
var G = {};
if (n.lajesPorTabela) {
var H = d();
if (!H) { o.push("lajesPorTabela pedido, mas js/conclaje.js está ausente: charneiras mantidas."); }
else l.lajes.forEach(function (ga) {
if (ga.semApoio || !ga.reacoes || !ga.reacoes.length) return;
var ha = H.fracoesDoModelo(ga, {});
if (!ha.ok) { o.push("Laje " + (ga.marca || ga.id) + " por charneiras: " + ha.motivo + "."); return; }
var ia = {}, ja = 0;
ga.reacoes.forEach(function (ma) { ia[ma.borda] = (ia[ma.borda] || 0) + ma.fracaoArea; ja += ma.fracaoArea; });
var ka = 0; Object.keys(ia).forEach(function (ma) { ka += ha.fracoes[ma] || 0; });
if (!(ka > 0)) { o.push("Laje " + (ga.marca || ga.id) + " por charneiras: as bordas com viga não recebem reação pela tabela."); return; }
var la = {}; ga.reacoes.forEach(function (ma, na) { la[na] = ia[ma.borda] > 0 ? ha.fracoes[ma.borda] / ka * ja * ma.fracaoArea / ia[ma.borda] : ma.fracaoArea; });
G[ga.id] = la; q.push("Laje " + (ga.marca || ga.id) + ": reações pelas tabelas de Bares (" + ha.tipo + "), não pelas charneiras.");
});
}
function I(ga, ha, ia) {
ga.reacoes.forEach(function (ja, ka) {
var la = G[ga.id] && G[ga.id][ka] != null ? G[ga.id][ka] : ja.fracaoArea;
var ma = ia * ga.areaBruta * la, na = ja.sb - ja.sa; if (!(na > 1e-6) || !(ma > 0)) return;
var oa = ma / na, pa = 0;
e(l.trecho(ja.viga, ja.sa, ja.sb)).forEach(function (qa) {
v[ha].push({ tipo: "barra", barra: qa.barra, q: [0, -oa, 0], a: qa.a, b: qa.b });
var ra = null; l.barras.forEach(function (sa) { if (sa.id === qa.barra) ra = sa; });
pa += oa * (qa.b - qa.a) * ra.L;
});
y(ha, ga.topo, pa);
if (Math.abs(pa - ma) > 0.01 * ma + 1e-6) o.push("Laje " + (ga.marca || ga.id) + ": " + (100 * (1 - pa / ma)).toFixed(1) + "% da reação em viga '" + ja.viga + "' caiu fora das barras (" + ha + ").");
});
}
l.lajes.forEach(function (ga) {
if (ga.semApoio || !ga.reacoes) return;
I(ga, "PP", s * ga.h);
if (e(n.semRevestimentoLaje).indexOf(ga.id) < 0) I(ga, "REV", C);
var ha, ia = "norma-lida", ja, ka = false;
if (n.sobrecargaPorLaje && n.sobrecargaPorLaje[ga.id] != null) { ha = f(n.sobrecargaPorLaje[ga.id], 0); ja = "informada"; }
else if (Math.abs(ga.topo - A) < u && l.niveis.length > 1) { ha = g("sobrecargaCoberturaLajeKNm2", 1); ja = "cobertura (6120 T10, acesso só para manutenção)"; ka = true; }
else {
var la = D[String(F[ga.id] || "")] || "";
var ma = i(la); ha = ma.valor; ia = ma.status; ja = la ? la + " (" + ma.chave + ")" : "ambiente não identificado";
if (ma.status === "pendente") p.push("Laje " + (ga.marca || ga.id) + ": uso '" + (la || "?") + "' não reconhecido — sobrecarga de " + ha + " kN/m² (dormitório, 6120 T10) ASSUMIDA; o engenheiro informa o uso.");
}
E[ga.id] = { qKNm2: ha, uso: ja, usoLaje: ka ? "cobertura" : "piso" };
I(ga, "SC", ha);
});
l.lajes.forEach(function (ga) { if (ga.semApoio) p.push("Laje " + (ga.marca || ga.id) + " sem borda apoiada em viga: peso, revestimento e sobrecarga NÃO transmitidos."); });
var J = f(n.gammaAlvenaria, g("pesoBlocoCeramicoVazadoParedesVazadas", 12)), K = f(n.revestimentoParedeFaceM, g("espessuraRevestimentoParedeFaceM", 0.02)), L = g("pesoArgamassaCalCimentoAreia", 19);
q.push("Alvenaria: γ do bloco " + J + " kN/m³ (" + (n.gammaAlvenaria != null ? "informado" : "bloco cerâmico vazado de paredes vazadas, 6120 T1 — ASSUMIDO") + "); revestimento " + Math.round(K * 100) + " cm por face × " + L + " kN/m³; vãos de porta/janela NÃO descontados (lado seguro); a espessura da parede do modelo é a do bloco.");
var M = Object.keys(l.pecas.vigas).map(function (ga) { return l.pecas.vigas[ga]; }), N = e(m && m.caixas).filter(function (ga) { return ga && ga.tipo === "parede" && !ga.faseDemolida && ga.faseCriada !== "Existente" && !(ga.material && /concreto|vidro/i.test(String(ga.material))); });
var O = [], P = 0, Q = {}, R = 0;
function S(ga, ha, ia) { var ja = false, ka, la; for (ka = 0, la = ga.length - 1; ka < ga.length; la = ka++) { if (((ga[ka].z > ia) !== (ga[la].z > ia)) && (ha < (ga[la].x - ga[ka].x) * (ia - ga[ka].z) / (ga[la].z - ga[ka].z) + ga[ka].x)) ja = !ja; } return ja; }
N.forEach(function (ga) {
var ha = f(ga.rotY, 0), ia = f(ga.comprimento, 0), ja = f(ga.altura, 0), ka = f(ga.espessura, 0.15), la = f(ga.cy, 0) - ja / 2;
var ma = { x: f(ga.cx, 0) - ia / 2 * Math.cos(ha), z: f(ga.cz, 0) + ia / 2 * Math.sin(ha) }, na = { x: f(ga.cx, 0) + ia / 2 * Math.cos(ha), z: f(ga.cz, 0) - ia / 2 * Math.sin(ha) };
var oa = ja * (ka * J + 2 * K * L), pa = (na.x - ma.x) / ia, qa = (na.z - ma.z) / ia, ra = false;
M.forEach(function (ta) {
if (Math.abs(ta.y - la) > u) return;
var ua = ta.B.x - ta.A.x, va = ta.B.z - ta.A.z, wa = Math.sqrt(ua * ua + va * va), xa = ua / wa, ya = va / wa;
if (Math.abs(pa * ya - qa * xa) > 0.05) return;
var za = Math.abs((ma.x - ta.A.x) * (-ya) + (ma.z - ta.A.z) * xa);
if (za > Math.max(ta.b, ka) / 2 + t) return;
var Aa = (ma.x - ta.A.x) * xa + (ma.z - ta.A.z) * ya, Ba = (na.x - ta.A.x) * xa + (na.z - ta.A.z) * ya;
var Ca = Math.max(0, Math.min(Aa, Ba)), Da = Math.min(wa, Math.max(Aa, Ba)); if (Da - Ca < 0.05) return;
ra = true;
e(l.trecho(ta.id, Ca, Da)).forEach(function (Ea) {
v.ALV.push({ tipo: "barra", barra: Ea.barra, q: [0, -oa, 0], a: Ea.a, b: Ea.b });
var Fa = null; l.barras.forEach(function (Ga) { if (Ga.id === Ea.barra) Fa = Ga; });
y("ALV", ta.y, oa * (Ea.b - Ea.a) * Fa.L);
});
});
if (!ra && la > l.ymin + u) {
var sa = false;
l.lajes.forEach(function (ta) {
if (ta.semApoio || !(ta.areaBruta > 0) || Math.abs(ta.topo - la) > u) return;
var ua = 24, va = 0, wa;
for (wa = 0; wa < ua; wa++) { var xa = (wa + 0.5) / ua; if (S(ta.poli, ma.x + (na.x - ma.x) * xa, ma.z + (na.z - ma.z) * xa)) va++; }
if (!va) return;
Q[ta.id] = (Q[ta.id] || 0) + oa * ia * va / ua / ta.areaBruta; sa = true;
});
if (sa) { ra = true; R++; }
}
if (!ra) { if (la > l.ymin + u) O.push(String(ga.id)); else P++; }
});
l.lajes.forEach(function (ga) {
if (!(Q[ga.id] > 0) || ga.semApoio || !ga.reacoes) return;
I(ga, "ALV", Q[ga.id]);
});
l.lajes.forEach(function (ga) {
if (!E[ga.id]) return;
var ha = e(n.semRevestimentoLaje).indexOf(ga.id) < 0 ? C : 0, ia = Q[ga.id] || 0;
E[ga.id].gKNm2 = s * ga.h + ha + ia; E[ga.id].gAlvKNm2 = ia;
});
if (R) p.push(R + " parede(s) apoiada(s) direto na laje: o peso entra como carga distribuída equivalente no dimensionamento da laje (C3); a reação dessa carga vai às vigas de borda do pórtico (C1) pelas mesmas frações da laje (caso ALV), como carga distribuída equivalente sobre toda a laje (não na posição da parede).");
if (O.length) o.push("Parede(s) sem viga sob elas (carga NÃO lançada — sobre laje ou sem apoio no modelo): " + O.join(", ") + ".");
if (P) q.push(P + " parede(s) do pavimento mais baixo apoiam na fundação/baldrame (fora do pórtico; fase C9).");
var T = { status: "pendente", motivo: [] }, U = [];
var V = n.vento || {};
["V0", "S1", "S3", "Ce"].forEach(function (ga) { if (!(f(V[ga], 0) > 0)) T.motivo.push(ga + " não informado"); });
var W = l.niveis.length, X = V.S2;
if (X == null || (Array.isArray(X) ? X.length < W : !(f(X, 0) > 0))) T.motivo.push("S2 não informado (número ou lista por pavimento)");
var Y = {};
if (!T.motivo.length) {
T.status = "informado"; T.V0 = V.V0; T.S1 = V.S1; T.S3 = V.S3; T.Ce = V.Ce; T.porNivel = [];
var Z = [], _ = []; Object.keys(l.pecas.pilares).forEach(function (ga) { var ha = l.pecas.pilares[ga]; Z.push(ha.cx); _.push(ha.cz); });
var $ = Math.max.apply(null, Z) - Math.min.apply(null, Z), aa = Math.max.apply(null, _) - Math.min.apply(null, _);
var ba = [l.ymin].concat(l.niveis.map(function (ga) { return ga.y; }));
l.niveis.forEach(function (ga, ha) {
var ia = (ba[ha + 1] - ba[ha]) / 2 + (ha + 1 < l.niveis.length ? (ba[ha + 2] - ba[ha + 1]) / 2 : 0);
var ja = Array.isArray(X) ? f(X[ha], 0) : f(X, 0), ka = V.V0 * V.S1 * ja * V.S3, la = g("ventoPressaoDinamicaCoef", 0.613) * ka * ka / 1000;
T.porNivel.push({ y: ga.y, S2: ja, Vk: ka, qKNm2: la, hTrib: ia });
[["W+X", [1, 0, 0], aa], ["W-X", [-1, 0, 0], aa], ["W+Z", [0, 0, 1], $], ["W-Z", [0, 0, -1], $]].forEach(function (ma) {
var na = la * V.Ce * ma[2] * ia, oa = Y[ma[0]] || (Y[ma[0]] = []);
ga.nos.forEach(function (pa) { oa.push({ tipo: "no", no: pa, F: [ma[1][0] * na / ga.nos.length, 0, ma[1][2] * na / ga.nos.length, 0, 0, 0] }); });
U.push({ caso: ma[0], y: ga.y, F: na, dir: ma[1] });
});
});
q.push("Vento (6123): força por pavimento = q·Ce·largura·altura de influência, nos nós de topo dos pilares em partes iguais; diafragma rígido não modelado.");
} else {
p.push("Vento (NBR 6123) PENDENTE: " + T.motivo.join("; ") + ". Combinações com vento não são geradas.");
}
var ca = { status: "calculado", casos: [], regime: {}, forcas: [] }, da = [], ea = {};
(function () {
var ga = l.niveis.length ? l.niveis[l.niveis.length - 1].y : 0, ha = ga - l.ymin, ia = {};
Object.keys(l.pecas.pilares).forEach(function (sa) { var ta = l.pecas.pilares[sa]; ia[Math.round(ta.cx * 100) + "," + Math.round(ta.cz * 100)] = 1; });
var ja = Object.keys(ia).length;
if (!(ha > 0) || !(ja > 0)) { ca.status = "pendente"; ca.motivo = "sem pavimentos/pilares para a altura H e o número de prumadas n"; return; }
var ka = 1 / (g("theta1CoefDenominador", 100) * Math.sqrt(ha)), la = 1 / g("theta1MinInv", 300), ma = 1 / g("theta1MaxInv", 200);
var na = Math.min(ka, ma), oa = Math.min(Math.max(ka, la), ma), pa = Math.sqrt((1 + 1 / ja) / 2);
ca.H = ha; ca.n = ja; ca.theta1Calc = ka; ca.theta1 = oa; ca.theta1SemMin = na; ca.thetaA = oa * pa; ca.thetaASemMin = na * pa;
var qa = l.niveis.map(function (sa) { var ta = x[h(sa.y)] || {}; return { y: sa.y, nos: sa.nos, P: (ta.PP || 0) + (ta.REV || 0) + (ta.ALV || 0) + (ta.SC || 0) }; });
var ra = [["+X", [1, 0, 0]], ["-X", [-1, 0, 0]], ["+Z", [0, 0, 1]], ["-Z", [0, 0, -1]]];
ra.forEach(function (sa) {
var ta = 0; U.forEach(function (ya) { if (ya.caso === "W" + sa[0]) ta += ya.F * (ya.y - l.ymin); });
var ua = 0; qa.forEach(function (ya) { ua += na * pa * ya.P * (ya.y - l.ymin); });
var va = T.status !== "informado" ? "so-desaprumo" : (0.3 * ta > ua ? "so-vento" : (ta < 0.3 * ua ? "so-desaprumo" : "combinado"));
ca.regime[sa[0]] = { regime: va, Mvento: ta, MdesaprumoSemMin: ua };
if (va === "so-vento") return;
var wa = va === "combinado" ? na * pa : oa * pa, xa = [];
qa.forEach(function (ya) {
var za = wa * ya.P; if (!(za > 0)) return;
ya.nos.forEach(function (Aa) { xa.push({ tipo: "no", no: Aa, F: [sa[1][0] * za / ya.nos.length, 0, sa[1][2] * za / ya.nos.length, 0, 0, 0] }); });
da.push({ caso: "D" + sa[0], y: ya.y, F: za, dir: sa[1] });
});
ea["D" + sa[0]] = { cargas: xa, regime: va, wind: "W" + sa[0] };
});
q.push("Desaprumo global (6118:2023 11.3.3.4.1, Figura 11.1 da Em1:2026): H = " + (Math.round(ha * 100) / 100) + " m, n = " + ja + " prumadas, θ1 = 1/" + (Math.round(1 / oa)) + " (cálculo 1/" + (Math.round(1 / ka)) + "), θa = " + (Math.round(oa * pa * 1e5) / 1e5) + "; força por pavimento = θa × (PP + REV + ALV + SC); só ELU (não entra no ELS).");
})();
p.push("Forças nocionais não incluídas; desaprumo global INCLUÍDO (11.3.3.4.1). Não tratados: pilar isolado em balanço (θ1 = 1/200) e laje lisa/cogumelo (θa = θ1).");
if (l.niveis.length < g("gammaZMinAndares", 4)) o.push("Edificação com " + l.niveis.length + " pavimento(s) (< 4): a redução de rigidez do 15.7.3 (0,3/0,4/0,8) deve ser avaliada de forma ESPECÍFICA — em especial se NSd < 0,1·Ac·fcd nos pilares, como em galpões (Em1:2026, 15.7.3).");
["pesoConcretoArmado", "pesoRevestimentoPiso", "pesoBlocoCeramicoVazadoParedesVazadas"].forEach(function (ga) { q.push(ga + ": " + r.fonteDe(ga)); });
var fa = [{ id: "PP", nome: "Peso próprio", tipo: "permanente", cargas: v.PP }, { id: "REV", nome: "Revestimento de piso", tipo: "permanente", cargas: v.REV },
{ id: "ALV", nome: "Alvenaria sobre vigas", tipo: "permanente", cargas: v.ALV }, { id: "SC", nome: "Sobrecarga de uso", tipo: "variavel", cargas: v.SC }];
Object.keys(Y).forEach(function (ga) { fa.push({ id: ga, nome: "Vento " + ga.slice(1), tipo: "vento", cargas: Y[ga] }); });
Object.keys(ea).forEach(function (ga) { fa.push({ id: ga, nome: "Desaprumo global " + ga.slice(1), tipo: "desaprumo", cargas: ea[ga].cargas, regime: ea[ga].regime, vento: ea[ga].wind }); });
return { ok: true, casos: fa, totais: w, porNivel: x, forcasHorizontais: U, forcasDesaprumo: da, desaprumo: ca, vento: T, usos: E, avisos: o, pendencias: p, premissas: q };
}
var k = { gerar: j, usoDoAmbiente: i };
a.ConcCargas = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
