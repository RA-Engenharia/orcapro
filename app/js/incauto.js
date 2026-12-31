/*RA:46256f6c1d3bb500dd5ab38864eb9b20:726e565d112d36e5c0fda8f0f9cb7366*/
(function (a) {
"use strict";
function b(O, P) { if (a[O]) return a[O]; if (typeof require === "function") { try { return require(P); } catch (Q) {} } return null; }
function c() { return b("IncRegras", "./incregras.js"); }
function d() { return b("IncGeo", "./incgeo.js"); }
function e() { return b("EsqAuto", "./esqauto.js"); }
function f() { return b("EsqRegras", "./esqregras.js"); }
function g(O) { return Array.isArray(O) ? O : []; }
function h(O, P) { var Q = Number(O); return O != null && O !== "" && typeof O !== "boolean" && isFinite(Q) ? Q : P; }
function i(O) { return O == null ? "" : String(O); }
function j(O) { return Math.round(O * 10000) / 10000; }
function k(O) { return (Math.round(O * 100) / 100).toFixed(2).replace(".", ","); }
function l(O, P) { var Q = O[0] - P[0], R = O[1] - P[1]; return Math.sqrt(Q * Q + R * R); }
function m(O, P, Q) { return [O[0] + P[0] * Q, O[1] + P[1] * Q]; }
function n(O, P) { return O[0] * P[0] + O[1] * P[1]; }
function o(O, P) { return [O[0] - P[0], O[1] - P[1]]; }
var p = {
alcaExtintor: { valor: 1.50, nivel: "C", rotulo: "Altura da alça do extintor", fonte: "critério RA (a IT 16 5.2.2.2 limita a 1,60 m)" },
folgaVao: { valor: 0.15, nivel: "C", rotulo: "Folga da peça até o vão de porta/janela", fonte: "critério RA" },
passoParede: { valor: 0.50, nivel: "C", rotulo: "Passo dos candidatos na parede", fonte: "critério RA (posições testadas)" },
alturaLuminaria: { valor: 2.30, nivel: "C", rotulo: "Altura da luminária de emergência", fonte: "critério RA (abaixo de 2,5 m: 30 V, IT 13 5.5)" },
raioLuminaria: { valor: 7.5, nivel: "C", rotulo: "Lançamento: todo ponto a até 7,5 m de uma luminária", fonte: "critério RA de LANÇAMENTO (a IT 13 5.4 limita a 15 m o espaçamento entre pontos; cobrir a 7,5 m garante os 15 m também ao longo das rotas). O auditor confere o texto: 15 m entre vizinhas" },
folgaVerga: { valor: 0.05, nivel: "C", rotulo: "Base da placa de saída acima da verga", fonte: "critério RA (a IT 15 6.1.3 a pede no máximo 0,10 m)" },
pertoPorta: { valor: 1.50, nivel: "C", rotulo: "Luminária \"junto\" da porta de saída", fonte: "critério RA (NBR 10898:2023 5.1.2 a não dá a distância)" }
};
var q = { circulacao: 1, escada: 1 };
var r = { banheiro: 1, lavabo: 1, despensa: 1, tecnico: 1, poco: 1 };
var s = 20;
function t(O) { var P = h(O && O.area, 0); return P > 0 && P <= s; }
function u(O) { return !!(O && O.tipo && r[O.tipo.id] && (O.tipo.id === "poco" || t(O))); }
var v = { area: 150, perto: 7.5, ganho: 20 };
var w = 300;
var x = /(casa de (maquinas|bombas|forca|caldeira)|gerador|subestacao|transformador|quadro de (forca|energia|baixa tensao)|sala eletrica|sala de quadros|telefonia|cabine)/;
function y(O, P) { return (/extintor/i.test(i(O)) && !/^inc-extintor-(apoio|esp)$/.test(i(O))) || P === "extintor"; }
function z(O) {
var P = i(O).toUpperCase();
if (P === "E5" || P === "E6") return "equipamento"; if (P === "E12") return "piso"; if (P === "S17") return "pavimento"; if (P === "S3" || P === "S12" || P === "S13" || P === "S14") return "saida";
return /^S([1245678]|9|1[0156])$/.test(P) ? "orientacao" : "";
}
function A(O, P, Q) {
var R = e(), S = d(), T = c(), U = f(), V = R.leitura(O, P);
function W(ba) { try { return typeof P === "function" ? P(ba.famId, ba.tipoId, ba.inst) : null; } catch (ca) { return null; } }
var X = g(V.pavimentos).length ? V.pavimentos : [{ nome: "Térreo", cota: 0 }];
var Y = h(X[0].cota, 0);
function Z(ba) { var ca = 0; X.forEach(function (da, ea) { if (ba >= h(da.cota, 0) - 0.3) ca = ea; }); return ca; }
function _(ba, ca) { for (var da = 0; da < V.ambientes.length; da++) { var ea = V.ambientes[da]; if (ea.pav === ca && R.dentro(ba, ea.pts)) return ea; } return null; }
V.ambDe = _; V.pavDe = Z;
V.ambientes.forEach(function (ba) { ba.norm = U ? U.normalizar(ba.nome) : i(ba.nome).toLowerCase(); ba.especial = x.test(ba.norm); ba.acessivel = /\b(pne|pcd|acessivel)\b/.test(ba.norm); });
V.extintores = []; V.placas = []; V.luminariasEm = [];
g(O && O.familias).forEach(function (ba) {
if (!ba || ba.id == null) return;
var ca = i(ba.famId), da = W(ba), ea = (da && da.valores) || {}, fa = [h(ba.x, 0), h(ba.z, 0)], ga = h(ba.y, 0), ha = Z(ga), ia = h(ba.rotY, 0), ja = [Math.sin(ia), Math.cos(ia)];
var ka = { id: String(ba.id), famId: ca, tipoId: i(ba.tipoId), p: fa, y: ga, pav: ha, rotY: ia, dir: ja, va: ea, inst: ba.inst || {}, auto: /^inc-/.test(String(ba.id)) };
var la = _(m(fa, ja, 0.15), ha) || _(fa, ha);
ka.amb = la ? la.id : null;
if (y(ca)) { ka.alca = h(ea.Altura_alca, null); ka.baseExt = h(ea.Base, null); ka.cap = i(ea.Capacidade_extintora); ka.agente = i(ea.Agente); ka.classe = i(ea.Classe); V.extintores.push(ka); }
else if (ca === "inc-placa") { ka.funcao = i(ea.Funcao); ka.cod = i(ea.Codigo_simbolo); ka.baseH = h(ea.Altura_base, 1.8); ka.larg = h(ea.Largura, 0); ka.alt = h(ea.Altura, 0); ka.leitura = h(ea.Distancia_leitura, 4); ka.areaMin = h(ea.Area_minima, 0); V.placas.push(ka); }
else if (ca === "inc-placa-it15") { var ma = z(ea.Codigo_simbolo); if (ma) { ka.funcao = ma; ka.cod = i(ea.Codigo_simbolo); ka.baseH = h(ea.Altura_base, 1.8); ka.larg = h(ea.Largura, 0); ka.alt = h(ea.Altura, 0); ka.leitura = h(ea.Distancia_leitura, 10); ka.areaMin = h(ea.Area_minima, 0); V.placas.push(ka); } }
else if (ca === "inc-luminaria" || /emergencia|emergência/i.test(ca)) { ka.h = h(ea.Altura_montagem, 2.3); ka.tensao = h(ea.Tensao_V, null); ka.fluxo = h(ea.Fluxo_lm, 0); V.luminariasEm.push(ka); }
});
g(O && O.instalacoes && O.instalacoes.pecas).forEach(function (ba) {
if (!ba || !y("", ba.peca)) return;
var ca = [h(ba.x, 0), h(ba.z, 0)], da = Z(h(ba.y, 0)), ea = _(ca, da);
V.extintores.push({ id: String(ba.id), famId: "peca:extintor", p: ca, y: h(ba.y, 0), pav: da, rotY: h(ba.rotY, 0), dir: [Math.sin(h(ba.rotY, 0)), Math.cos(h(ba.rotY, 0))], va: {}, amb: ea ? ea.id : null, alca: null, baseExt: h(ba.alturaPiso, null),
cap: i(ba.capacidade) || T.capacidadeMinimaABC(), agente: "Pó ABC", classe: "ABC", peca: true, legado: !i(ba.capacidade) });
});
V.saidas = {}; V.redes = {}; V.portasAltas = []; V.acesso = 0;
X.forEach(function (ba, ca) { if (Math.abs(h(ba.cota, 0)) <= Math.abs(h(X[V.acesso].cota, 0)) + 1e-9) V.acesso = ca; });
var $ = g(Q && Q.entradasPrincipais).map(String), aa = 1.5;
X.forEach(function (ba, ca) {
var da = [];
V.vaos.forEach(function (ia) {
if (ia.tipo !== "porta" || ia.pav !== ca) return;
var ja = V.porParede[ia.parede]; if (!ja) return;
var ka = null, la = null;
V.ambientes.forEach(function (pa) { pa.trechos.forEach(function (qa) { if (!ka && qa.paredeId === ia.parede && qa.vizinho == null && ia.t >= qa.t0 - 0.05 && ia.t <= qa.t1 + 0.05) { ka = pa; la = qa; } }); });
if (!ka) return;
if (ca > V.acesso && h(ba.cota, 0) - h(X[V.acesso].cota, 0) > aa && $.indexOf(String(ia.id)) < 0) { V.portasAltas.push({ id: ia.id, v: ia, pav: ca, amb: ka }); return; }
var ma = R.eixoN(ja.rotY), na = [ma[0] * la.lado, ma[1] * la.lado], oa = R.ptParede(ja, ia.t, 0);
da.push({ id: ia.id, v: ia, w: ja, amb: ka, lado: la.lado, dirIn: na, centro: oa, interno: m(oa, na, ja.espessura / 2 + 0.25), final: ca === V.acesso });
});
if (ca !== V.acesso) {
var ea = [], fa = [], ga = h(ba.cota, 0);
g(O && O.caixas).forEach(function (ia) {
if (!ia || ia.tipo !== "escada" || !ia.escada) return;
var ja = h(ia.escada.par && ia.escada.par.base, h(ia.cy, 0) - h(ia.altura, 0) / 2), ka = h(ia.escada.par && ia.escada.par.desnivel, h(ia.altura, 0));
if (Math.abs(ja + ka - ga) < 0.35) ea.push({ c: ia, p: B(ia, true) }); else if (Math.abs(ja - ga) < 0.35) fa.push({ c: ia, p: B(ia, false) });
});
var ha = ca > V.acesso ? ea : fa;
V.ambientes.forEach(function (ia) {
if (ia.pav !== ca || ia.tipo.id !== "escada") return;
if (ha.some(function (ja) { return R.dentro([h(ja.c.cx, 0), h(ja.c.cz, 0)], ia.pts); })) return;
da.push({ id: "escada:" + ia.id, amb: ia, interno: [ia.cx, ia.cz], escada: true, final: false });
});
ha.forEach(function (ia) { da.push({ id: "escada:" + ia.c.id, interno: ia.p, escada: true, final: false, caixa: ia.c.id }); });
}
V.saidas[ca] = da;
});
V.pavs = X; V.chao = Y;
C(V, Q);
V.rede = function (ba) { if (!V.redes[ba]) V.redes[ba] = S.rede(V, ba) || false; return V.redes[ba] || null; };
return V;
}
function B(O, P) {
var Q = g(O.escada && O.escada.lances), R = P ? Q[Q.length - 1] : Q[0], S = h(O.escada && O.escada.calc && O.escada.calc.p, 0.28); if (!R) return [h(O.cx, 0), h(O.cz, 0)];
var T = P ? Math.max(1, R.k - 1) * S + 0.3 : -0.3; return [R.x + Math.cos(R.ang) * T, R.z + Math.sin(R.ang) * T];
}
function C(O, P) {
var Q = g(P && P.entradasPrincipais).map(String), R = null, S = Infinity;
O.avisosEntrada = [];
Object.keys(O.saidas).forEach(function (V) {
if (!g(O.saidas[V]).some(function (X) { return !X.escada; })) return;
var W = Math.abs(h(O.pavs[V] && O.pavs[V].cota, 0));
if (W < S - 1e-9 || Math.abs(W - S) <= 1e-9) { S = W; R = Number(V); }
});
function T(V) { return /port[aã]o|garag/i.test(i(V.v && V.v.famId) + " " + i(V.v && V.v.tipoId) + " " + i(V.id)); }
function U(V) {
var W = V.v || {}, X = V.amb, Y = i(X && (X.norm || X.nome)).toLowerCase(), Z = 0;
if (!W.correr && !T(V)) Z += 1000;
if (/(sala|recep|hall|estar|entrada|acesso|foyer)/.test(Y)) Z += 100;
return Z + h(W.largura, 0);
}
Object.keys(O.saidas).forEach(function (V) {
var W = g(O.saidas[V]), X = W.filter(function (_) { return !_.escada; }), Y = X.filter(function (_) { return Q.indexOf(String(_.id)) >= 0; });
W.forEach(function (_) { _.principal = !!_.escada; _.inferida = false; });
if (Y.length) { Y.forEach(function (_) { _.principal = true; }); return; }
if (!X.length || Number(V) !== R) return;
var Z = X[0];
X.forEach(function (_) { if (U(_) > U(Z) + 1e-9) Z = _; });
Z.principal = true; Z.inferida = true;
O.avisosEntrada.push({ pav: Number(V), id: Z.id, multiplas: X.length > 1, texto: "Entrada principal de " + (O.pavs[V] ? O.pavs[V].nome : "pavimento " + (Number(V) + 1)) + " não marcada: adotada a porta " + Z.id + " (porta de giro da sala/recepção, ou a de maior vão). Confirme ou troque em Dados da edificação — só ela leva o extintor a ≤ 10 m (IT 16 5.2.2.9)." });
});
}
function D(O, P) {
var Q = c(), R = {}, S = 0, T = 0, U = false, V = {}, W = {}, X = 0;
O.ambientes.forEach(function (ca) { R[ca.pav] = 1; S += h(ca.area, 0); g(ca.trechos).forEach(function (da) { W[da.paredeId] = 1; }); });
g(O.paredes).forEach(function (ca) { if (W[ca.id] && R[ca.pav]) X += h(ca.comprimento, 0) * h(ca.espessura, 0); });
var Y = S; S += X;
var Z = Object.keys(R).map(Number).sort(function (ca, da) { return ca - da; }), _ = Z.length ? Z[Z.length - 1] : 0;
var $ = Z.length ? h(O.pavs[_].cota, 0) - h(O.pavs[Z[0]].cota, 0) : 0;
var aa = {}, ba = {}; O.ambientes.forEach(function (ca) { var da = ca.tipo && ca.tipo.id; if (da === "dormitorio" || da === "suite") aa[ca.pav] = (aa[ca.pav] || 0) + 1; else if (da === "sala_estar") ba[ca.pav] = (ba[ca.pav] || 0) + 1; });
if (P) O.ambientes.forEach(function (ca) { var da = Q.populacao(P, { tipoId: ca.tipo.id, area: ca.area, nome: ca.nome, salaDorme: aa[ca.pav] > 0 && aa[ca.pav] <= 2 * (ba[ca.pav] || 0) }); V[ca.id] = da; if (da.p == null) U = true; else T += da.p; });
return { altura: $, area: S, areaUtil: Y, areaParedes: X, terrea: Z.length <= 1, populacao: P && !U ? T : null, populacaoPend: U, porAmb: V, pavimentos: Z };
}
function E(O, P, Q, R, S, T, U) {
var V = e(), W = [], X = p.passoParede.valor, Y = p.folgaVao.valor, Z = U == null ? T : U;
O.ambientes.forEach(function (_) {
if (_.pav !== R || (S && !S(_))) return;
_.trechos.forEach(function ($) {
var aa = O.porParede[$.paredeId]; if (!aa) return;
var ba = V.eixoN(aa.rotY), ca = [ba[0] * $.lado, ba[1] * $.lado], da = Math.atan2(ca[0], ca[1]);
var ea = $.t0 + 0.25, fa = $.t1 - 0.25; if (fa < ea) return;
var ga = Math.max(1, Math.round((fa - ea) / X));
for (var ha = 0; ha <= ga; ha++) {
var ia = ea + (fa - ea) * ha / ga, ja = V.ptParede(aa, ia, $.lado * aa.espessura / 2);
if (O.vaos.some(function (ka) { return ka.parede === aa.id && Math.abs(ia - ka.t) < ka.largura / 2 + Y && (T == null || (Z >= ka.peitoril - Y && T <= ka.peitoril + ka.altura + Y) || ka.tipo === "porta"); })) continue;
if (F(O, ja, R)) continue;
W.push({ amb: _, tr: $, w: aa, t: j(ia), P: ja, dir: ca, rotY: j(da), dentro: m(ja, ca, 0.15) });
}
});
});
return W;
}
function F(O, P, Q) {
var R = e();
for (var S = 0; S < O.vaos.length; S++) {
var T = O.vaos[S]; if (T.tipo !== "porta" || T.correr || T.pav !== Q) continue;
var U = O.porParede[T.parede]; if (!U) continue;
var V = R.eixoU(U.rotY), W = R.eixoN(U.rotY), X = T.maoDireita ? 1 : -1, Y = T.abreFora ? 1 : -1;
var Z = R.ptParede(U, T.t + X * T.folha / 2, Y * U.espessura / 2), _ = [-X * V[0], -X * V[1]], $ = [Y * W[0], Y * W[1]];
var aa = o(P, Z), ba = n(aa, _), ca = n(aa, $);
if (ba >= -0.12 && ca >= -0.05 && ba * ba + ca * ca <= (T.folha + 0.1) * (T.folha + 0.1) && ba <= T.folha + 0.1) return true;
if (ba < 0 && ba >= -(T.folha + 0.1) && ca >= -0.05 && ca <= 0.30) return true;
}
return false;
}
function G(O, P, Q, R, S, T) {
var U = d(), V = {}, W, X; T = T || {};
if (R.length > w) { var Y = Math.ceil(R.length / w); R = R.filter(function (ia, ja) { return ja % Y === 0; }); }
P.forEach(function (ia) { V[ia] = 0; });
Q.forEach(function (ia) { var ja = ia && ia.p ? ia.p : ia, ka = ia && ia.r != null ? Math.min(S, ia.r) : S, la = U.distancias(O, [ja], ka); P.forEach(function (ma) { if (la[ma] <= ka) V[ma]++; }); });
var Z = R.map(function (ia) { var ja = U.celula(O, ia.dentro, 0.6); return ja ? U.distancias(O, [ja], S) : null; });
var _ = [], $ = {};
var aa = T.salao, ba = aa ? Q.map(function (ia) { return ia && ia.p ? ia.p : ia; }) : [];
function ca(ia, ja) { return !!aa && h(R[ia].amb && R[ia].amb.area, 0) > aa.area && ja * O.h * O.h < aa.ganho && ba.some(function (ka) { return l(ka, R[ia].dentro) < aa.perto; }); }
for (var da = 0; da < R.length; da++) {
var ea = P.filter(function (ia) { return !V[ia]; }); if (!ea.length) break;
var fa = -1, ga = 0;
for (X = 0; X < R.length; X++) {
if ($[X] || !Z[X]) continue;
var ha = 0; for (W = 0; W < ea.length; W++) if (Z[X][ea[W]] <= S) ha++;
if (ca(X, ha)) continue;
if (T.peso) ha = ha * T.peso(R[X]);
if (ha > ga + 1e-9) { ga = ha; fa = X; }
}
if (fa < 0) break;
$[fa] = 1; _.push(R[fa]); if (aa) ba.push(R[fa].dentro);
P.forEach(function (ia) { if (Z[fa][ia] <= S) V[ia]++; });
}
return { escolhidos: _, descobertas: P.filter(function (ia) { return !V[ia]; }) };
}
var H = { sala_estar: 1, sala_jantar: 1, cozinha: 1, area_servico: 1, suite: 1, dormitorio: 1, escritorio: 1, area_gourmet: 1, despensa: 1, banheiro: 1, lavabo: 1, circulacao: 1, escada: 1, varanda: 1, garagem: 1, tecnico: 1, poco: 1 };
var I = 3, J = 8;
function K(O, P) {
var Q = g(O && O.ambientes), R = {}, S = [];
if (!Q.length) return { sugestoes: [], motivo: "Não há ambiente delimitado no modelo." };
Q.forEach(function (da) { var ea = da.tipo && da.tipo.id; R[ea] = (R[ea] || 0) + 1; if (!H[ea]) S.push(da.nome || ea); });
var T = (R.dormitorio || 0) + (R.suite || 0), U = R.cozinha || 0, V = {}; Q.forEach(function (da) { V[da.pav] = 1; });
var W = Object.keys(V).length, X = W <= 1;
if (S.length) return { sugestoes: [], motivo: "Há ambiente que não é de uso doméstico (" + S.slice(0, 4).join(", ") + "): a divisão é decisão do RT." };
if (!T) return { sugestoes: [], motivo: "Sem dormitório no modelo: não dá para presumir moradia." };
var Y = [], Z = R.suite || 0, _ = h(P && P.unidades, null), $ = Z > I || T > J || (_ != null && _ > 1);
if (U <= 1 && $) {
var aa = (Z > I ? Z + " suítes (mais de " + I + ": critério RA de alerta)" : "") + (T > J ? (Z > I ? " e " : "") + T + " dormitórios (mais de " + J + ": critério RA de alerta; o Decreto só conta leitos na A-3, até 16, acima é B-1)" : "") + (_ != null && _ > 1 ? (Z > I || T > J ? "; " : "") + _ + " unidades informadas" : "");
var ba = { divisao: "B-1", confianca: "média", motivo: aa + ": o conjunto lembra pousada/hospedaria — B-1 \"hotel e assemelhado\" (Decreto 47.998/2020, Anexo: pousadas, hospedarias, albergues; A-3 com mais de 16 leitos). B-1 NÃO é isenta: exige extintor, iluminação, sinalização e saídas (IT 01 Tabela 2)" };
var ca = { divisao: "A-1", confianca: "média", motivo: T + " dormitório(s), " + Z + " suíte(s): se for UMA residência unifamiliar (Decreto, Anexo: casas térreas ou assobradadas), é A-1, isenta (IT 01 A.4.1 a) — confirme o uso real e o nº de unidades em Dados da edificação" };
return { sugestoes: _ === 1 ? [ca, ba] : [ba, ca], motivo: "" };
}
if (U <= 1) Y.push({ divisao: "A-1", confianca: U === 1 && _ === 1 ? "alta" : "média", motivo: T + " dormitório(s), " + U + " cozinha, só ambientes domésticos, " + (X ? "térrea" : W + " pavimentos") + " — residência unifamiliar" + (_ === 1 ? " (1 unidade informada)" : "; a confiança só sobe para alta com o número de unidades = 1 em Dados da edificação (casa × hospedagem: A-1 é isenta, B-1 não, Decreto 47.998/2020 Anexo)") + (R.area_gourmet ? " (a área gourmet: confirme que não é salão de festas de condomínio, IT 01 A.4.1.1)" : "") });
else Y.push({ divisao: "A-2", confianca: "média", motivo: U + " cozinhas e " + T + " dormitórios: pode ser habitação multifamiliar; se for uma casa só, mude para A-1" });
return { sugestoes: Y, motivo: "" };
}
function L(O, P) {
var Q = {}, R; O = O || {};
for (R in O) if (Object.prototype.hasOwnProperty.call(O, R)) Q[R] = O[R];
var S = P && P.dados ? P.dados : {};
for (R in S) if (Object.prototype.hasOwnProperty.call(S, R)) Q[R] = S[R];
if (S.divisao != null && S.divisao !== O.divisao && S.atividade == null) delete Q.atividade;
return Q;
}
function M(O) {
O = O || {};
var P = c(), Q = d(), R = O.estado, S = O.avaliarFam, T = O.dados || {};
var U = O.L || A(R, S, T), V = D(U, i(T.divisao).toUpperCase());
var W = P.classificar(T, V), X = O.so ? O.so : null;
function Y(sa) { return !X || X.indexOf(sa) >= 0; }
var Z = [], _ = [], $ = [], aa = W.pendencias.slice(), ba = {};
g(R && R.familias).forEach(function (sa) { if (sa) ba[String(sa.id)] = 1; });
g(R && R.caixas).forEach(function (sa) { if (sa) ba[String(sa.id)] = 1; });
g(R && R.instalacoes && R.instalacoes.pecas).forEach(function (sa) { if (sa) ba[String(sa.id)] = 1; });
function ca(sa) { var ta = 1, ua = sa + "-1"; while (ba[ua]) ua = sa + "-" + (++ta); ba[ua] = 1; return ua; }
if (!U.ambientes.length) return { ok: false, motivo: "Não há ambiente delimitado no modelo: lance os ambientes (Arquitetura › Ambiente) e rode de novo.", ops: [], itens: [], avisos: [], pendencias: aa, classe: W };
if (!W.divisao) return { ok: false, motivo: "Informe a divisão de ocupação em Dados da edificação (Decreto 47.998/2020, Anexo): sem ela não se sabe o que a IT 01 exige (residência unifamiliar, A-1, é isenta — IT 01 A.4.1). Nada lançado.", ops: [], itens: [], avisos: [], pendencias: aa, classe: W };
if (W.isentaA1) return { ok: true, lote: null, ops: [], itens: [], avisos: ["Residência unifamiliar (A-1): isenta das medidas de segurança contra incêndio (CBMMG IT 01 A.4.1) — não depende de área nem de altura. Nada lançado."], pendencias: aa, classe: W, medidas: V, criterios: p, resumo: { extintores: 0, placas: 0, luminarias: 0 } };
var da = O.pav != null ? [Number(O.pav)] : V.pavimentos;
var ea = W.risco.risco, fa = P.extintor(ea, "A"), ga = P.extintor(ea === "alto" ? "alto" : ea, "B");
var ha = ea === "baixo" ? "abc4" : "abc6-3a";
function ia(sa) { var ta = /(\d+)\s*-\s*A/i.exec(i(sa.cap)); return ta ? Number(ta[1]) : null; }
function ja(sa) { var ta = /(\d+)\s*-\s*B/i.exec(i(sa.cap)); return ta ? Number(ta[1]) : null; }
var ka = Number((/(\d+)/.exec(ga.capacidade) || [0, 0])[1]);
var la = P.EXT.entrada().valor, ma = p.alcaExtintor.valor;
var na = [ma - 0.55, P.SIN.equipamento().valor + 0.20];
function oa(sa) { var ta = P.placaAreaMinima(sa).area; return ta <= 0.26 * 0.13 + 1e-9 ? "26x13" : "40x20"; }
function pa(sa, ta, ua, va, wa, xa) {
var ya = ca("inc-pl"), za = m(sa.P, sa.dir, 0.005);
var Aa = { Altura_base: j(ua), Distancia_leitura: j(Math.max(4, va)) }; Object.keys(wa || {}).forEach(function (Ba) { Aa[Ba] = wa[Ba]; });
Z.push({ op: "familia", id: ya, famId: "inc-placa", tipoId: ta, x: j(za[0]), y: j(sa.amb.base), z: j(za[1]), rotY: sa.rotY, inst: Aa });
_.push({ id: ya, tipo: "placa", tipoId: ta, ambiente: sa.amb.id, ambienteNome: sa.amb.nome, altura: j(ua), regras: [xa] });
return ya;
}
function qa(sa, ta) { var ua = 0; g(ta && ta.pts).forEach(function (va) { ua = Math.max(ua, l(sa, va)); }); return Math.min(30, ua); }
da.forEach(function (sa) {
var ta = U.rede(sa); if (!ta) { aa.push({ codigo: "INC_REDE", texto: "Pavimento " + (U.pavs[sa] ? U.pavs[sa].nome : sa) + " sem ambiente delimitado: nada lançado.", fonte: "" }); return; }
var ua = g(U.saidas[sa]), va = U.pavs[sa] ? U.pavs[sa].nome : "pavimento " + (sa + 1);
var wa = {}; U.ambientes.forEach(function (Za) { wa[Za.id] = Za; });
var xa = ta.lista.filter(function (Za) { var _a = wa[ta.amb[Za]]; return !!_a; });
if (Y("extintor") && W.exige.extintores.exige) {
var ya = U.extintores.filter(function (Za) { return Za.pav === sa; });
var za = ya.map(function (Za) { return m(Za.p, Za.dir, 0.15); });
var Aa = function (Za) { return Za.tipo.id !== "escada" && Za.tipo.id !== "banheiro" && Za.tipo.id !== "lavabo" && !Za.especial; };
var Ba = E(U, R, S, sa, Aa, na[0], na[1]);
var Ca = function (Za) { return Za.amb.tipo.id === "circulacao" ? 1.25 : 1; };
var Da = [];
U.avisosEntrada.forEach(function (Za) { if (Za.pav === sa) $.push(Za.texto); });
ua.forEach(function (Za) {
if (!Za.interno || !Za.principal) return;
var _a = Q.distancias(ta, [Za.interno], la);
var $a = za.concat(Da.map(function (cb) { return cb.dentro; })).some(function (cb) { var db = Q.celula(ta, cb, 0.6); return db && _a[db.i] <= la; });
if ($a) return;
var ab = null, bb = Infinity;
Ba.forEach(function (cb) { var db = Q.celula(ta, cb.dentro, 0.6); if (!db) return; var eb = _a[db.i]; if (eb <= la && eb < bb) { bb = eb; ab = cb; } });
if (ab) Da.push(ab); else $.push("Sem parede livre a ≤ " + la + " m da entrada principal " + Za.id + " para o extintor (" + va + ").");
});
var Ea = xa.some(function (Za) { return wa[ta.amb[Za]].tipo.id === "garagem"; }), Fa = Ea && ea !== "baixo", Ga = Ea ? Math.min(fa.distancia, ga.distancia) : fa.distancia;
var Ha = ya.filter(function (Za) { var _a = ia(Za); return _a != null && _a > 0 && (!Fa || (ja(Za) || 0) >= ka); }).map(function (Za) { return m(Za.p, Za.dir, 0.15); });
var Ia = G(ta, xa, Ha.concat(Da.map(function (Za) { return Za.dentro; })), Ba, Ga, { peso: Ca });
Da = Da.concat(Ia.escolhidos);
if (!za.length && !Da.length && Ba.length) Da.push(Ba[0]);
if (Ia.descobertas.length) $.push(va + ": " + Ia.descobertas.length + " célula(s) sem extintor a ≤ " + Ga + " m de percurso mesmo depois do lançamento (sem parede livre perto) — confira no auditor.");
Da.forEach(function (Za) {
var _a = ca("inc-ext"), $a = m(Za.P, Za.dir, 0.005);
var ab = Fa ? "abc-40b" : ha;
Z.push({ op: "familia", id: _a, famId: "inc-extintor", tipoId: ab, x: j($a[0]), y: j(Za.amb.base), z: j($a[1]), rotY: Za.rotY, inst: { Altura_alca: ma } });
_.push({ id: _a, tipo: "extintor", tipoId: ab, ambiente: Za.amb.id, ambienteNome: Za.amb.nome, altura: ma, regras: ["IT 16 Tabela " + (Ea ? "4/5" : "4") + ": risco " + W.risco.rotulo.toLowerCase() + " → " + (ha === "abc4" ? "2-A" : "3-A") + (Fa ? " e classe B ≥ " + ga.capacidade + " (garagem; especificar o fabricante)" : "") + ", ≤ " + Ga + " m de percurso", "IT 16 6.2.1: pó ABC por pavimento", "alça " + k(ma) + " m (≤ 1,60, IT 16 5.2.2.2; critério RA)"] });
if (W.exige.sinalizacao.exige) pa(Za, "extintor-20x20", P.SIN.equipamento().valor, 4, {}, "IT 15 6.1.4: placa E5 com a base a 1,80 m acima do extintor");
if (Za.amb.tipo.id === "garagem") {
var bb = ca("inc-pl"), cb = m(Za.P, Za.dir, 0.02);
Z.push({ op: "familia", id: bb, famId: "inc-placa", tipoId: "piso-E12", x: j(cb[0]), y: j(Za.amb.base), z: j(cb[1]), rotY: Za.rotY, inst: { Altura_base: 0, Distancia_leitura: 4 } });
_.push({ id: bb, tipo: "placa", tipoId: "piso-E12", ambiente: Za.amb.id, ambienteNome: Za.amb.nome, altura: 0, regras: ["IT 15 6.1.4 d): sinalização de piso E12 (1,00 × 1,00 m) em garagem"] });
}
});
U.ambientes.filter(function (Za) { return Za.pav === sa && Za.especial; }).forEach(function (Za) {
var _a = U.vaos.filter(function (gb) { return gb.tipo === "porta" && Za.trechos.some(function (hb) { return hb.paredeId === gb.parede && gb.t >= hb.t0 - 0.05 && gb.t <= hb.t1 + 0.05; }); })[0];
if (!_a) { $.push("\"" + Za.nome + "\" (risco especial) sem porta modelada: extintor externo não lançado."); return; }
var $a = U.porParede[_a.parede], ab = e(), bb = U.extintores.concat([]).some(function (gb) { return gb.pav === sa && l(gb.p, ab.ptParede($a, _a.t, 0)) <= P.EXT.riscoEspecial().valor; });
if (bb) return;
var cb = E(U, R, S, sa, function (gb) { return gb.id !== Za.id && !gb.especial && gb.tipo.id !== "escada"; }, na[0], na[1]).filter(function (gb) { return gb.w.id === $a.id || l(gb.P, ab.ptParede($a, _a.t, 0)) <= P.EXT.riscoEspecial().valor; });
cb.sort(function (gb, hb) { return l(gb.P, ab.ptParede($a, _a.t, 0)) - l(hb.P, ab.ptParede($a, _a.t, 0)); });
if (!cb.length) { $.push("\"" + Za.nome + "\": sem parede livre do lado de fora da porta para o extintor de risco especial."); return; }
var db = cb[0], eb = ca("inc-ext"), fb = m(db.P, db.dir, 0.005);
Z.push({ op: "familia", id: eb, famId: "inc-extintor", tipoId: "co2-6", x: j(fb[0]), y: j(db.amb.base), z: j(fb[1]), rotY: db.rotY, inst: { Altura_alca: ma } });
_.push({ id: eb, tipo: "extintor", tipoId: "co2-6", ambiente: db.amb.id, ambienteNome: db.amb.nome, altura: ma, regras: ["IT 16 5.2.2.10/5.2.2.11: risco especial (\"" + Za.nome + "\") com extintor do lado de fora, junto da porta (classe C não condutor, Tabela 6) — o agente é decisão do RT"] });
});
}
var Ja = U.placas.filter(function (Za) { return Za.pav === sa; });
var Ka = Ja.filter(function (Za) { return Za.funcao === "saida" || Za.funcao === "orientacao"; }).map(function (Za) { return { p: m(Za.p, Za.dir, 0.15), r: Math.sqrt(2000 * Za.larg * Za.alt) }; });
if (Y("saida") && W.exige.sinalizacao.exige) {
ua.filter(function (Za) { return Za.v; }).forEach(function (Za) {
var _a = Za.centro, $a = Ja.some(function (gb) { return gb.funcao === "saida" && l(gb.p, _a) <= Za.v.largura / 2 + 0.4; });
if ($a) return;
var ab = Za.v.peitoril + Za.v.altura, bb = ab + p.folgaVerga.valor, cb = m(_a, Za.dirIn, Za.w.espessura / 2);
var db = qa(cb, Za.amb), eb = "saida-" + oa(db);
var fb = { P: cb, dir: Za.dirIn, rotY: j(Math.atan2(Za.dirIn[0], Za.dirIn[1])), amb: Za.amb };
pa(fb, eb, bb, db, {}, "IT 15 6.1.3 a): S12 acima da porta de saída, base a " + k(p.folgaVerga.valor) + " m da verga (≤ 0,10 m); A ≥ L²/2000 com L = " + k(Math.max(4, db)) + " m (Anexo A)");
Ka.push({ p: m(cb, Za.dirIn, 0.15), r: eb === "saida-26x13" ? Math.sqrt(2000 * 0.26 * 0.13) : Math.sqrt(2000 * 0.40 * 0.20) });
if (P.placaAreaMinima(db).area > 0.40 * 0.20 + 1e-9) $.push("Porta " + Za.id + ": a distância de leitura (" + k(db) + " m) pede placa maior que 0,40 × 0,20 m (A ≥ " + k(P.placaAreaMinima(db).area) + " m²) — sem item nas bases lidas: especificar e cotar.");
});
}
var La = ta.lista.filter(function (Za) { var _a = wa[ta.amb[Za]]; return _a && (q[_a.tipo.id] || ua.some(function ($a) { return $a.amb && $a.amb.id === _a.id; })); });
if (Y("orientacao") && W.exige.sinalizacao.exige && ua.length) {
var Ma = Q.distancias(ta, ua.map(function (Za) { return Za.interno; }).filter(Boolean)), Na = 0;
ta.lista.forEach(function (Za) { if (wa[ta.amb[Za]] && isFinite(Ma[Za])) Na = Math.max(Na, Ma[Za]); });
var Oa = P.SIN.isencao();
if (sa === U.acesso && Na < Oa.valor) $.push(va + ": percurso máximo até a saída " + k(Na) + " m < " + Oa.valor + " m — isenção da sinalização de orientação no térreo (" + Oa.fonte + "), se a saída for VISÍVEL de todos os pontos (confira).");
else if (La.length) {
var Pa = Math.min(P.SIN.orientacao().valor, Math.sqrt(2000 * 0.40 * 0.20));
var Qa = E(U, R, S, sa, function (Za) { return q[Za.tipo.id] || ua.some(function (_a) { return _a.amb && _a.amb.id === Za.id; }); }, P.SIN.altura().valor, P.SIN.altura().valor + 0.20);
var Ra = G(ta, La, Ka, Qa, Pa);
Ra.escolhidos.forEach(function (Za) {
var _a = Q.celula(ta, Za.dentro, 0.6), $a = "";
if (_a) { var ab = Q.caminho(ta, Ma, _a.i, 40), bb = ab[Math.min(ab.length - 1, 15)], cb = o(bb, ab[0]), db = [Za.dir[1], -Za.dir[0]]; $a = n(cb, db) >= 0 ? "direita" : "esquerda"; }
pa(Za, "rota-40x20", P.SIN.altura().valor, Pa, { Seta: $a }, "IT 15 6.1.3 b): orientação S1/S2 a 1,80 m, todo ponto da rota a ≤ " + Pa + " m de percurso de uma placa (seta " + ($a || "a conferir") + ")");
});
if (Ra.descobertas.length) $.push(va + ": " + Ra.descobertas.length + " célula(s) da rota sem placa de orientação a ≤ " + Pa + " m (sem parede livre) — confira no auditor.");
}
}
if (Y("luminaria") && W.exige.iluminacao.exige && !W.iluminacaoIsenta) {
var Sa = U.luminariasEm.filter(function (Za) { return Za.pav === sa; }).map(function (Za) { return m(Za.p, Za.dir, 0.15); });
var Ta = ta.lista.filter(function (Za) { var _a = wa[ta.amb[Za]]; return _a && !u(_a); });
var Ua = p.alturaLuminaria.valor, Va = E(U, R, S, sa, function (Za) { return !u(Za); }, Ua - 0.10, Ua + 0.05), Wa = [];
ua.filter(function (Za) { return Za.v; }).forEach(function (Za) {
var _a = Sa.concat(Wa.map(function (bb) { return bb.dentro; })).some(function (bb) { return l(bb, Za.interno) <= p.pertoPorta.valor + 0.4; });
if (_a) return;
var $a = null, ab = Infinity; Va.forEach(function (bb) { var cb = l(bb.P, Za.centro); if (bb.amb.id === Za.amb.id && cb < ab) { ab = cb; $a = bb; } });
if ($a && ab <= p.pertoPorta.valor + 0.6) Wa.push($a);
});
var Xa = G(ta, Ta, Sa.concat(Wa.map(function (Za) { return Za.dentro; })), Va, p.raioLuminaria.valor, { salao: v });
Wa = Wa.concat(Xa.escolhidos);
Wa.forEach(function (Za) {
var _a = ca("inc-lum"), $a = m(Za.P, Za.dir, 0.005), ab = Math.min(Ua, h(Za.amb.pe, 2.6) - 0.15);
Z.push({ op: "familia", id: _a, famId: "inc-luminaria", tipoId: "led30-2w", x: j($a[0]), y: j(Za.amb.base), z: j($a[1]), rotY: Za.rotY, inst: { Altura_montagem: j(ab) } });
_.push({ id: _a, tipo: "luminaria", tipoId: "led30-2w", ambiente: Za.amb.id, ambienteNome: Za.amb.nome, altura: j(ab), regras: ["IT 13 5.4: até 15 m entre pontos (lançado com todo ponto a ≤ " + k(p.raioLuminaria.valor) + " m — critério RA de lançamento)", "IT 13 5.5: abaixo de 2,5 m, 30 V", "NBR 10898:2023 5.1.2 a): junto de cada porta de saída (cópia não licenciada — conferir)"] });
});
if (Xa.descobertas.length) $.push(va + ": " + Xa.descobertas.length + " célula(s) sem luminária a ≤ " + k(p.raioLuminaria.valor) + " m. Em salão largo o meio pede luminária no teto ou em pilar: lance à mão e confira no auditor.");
if (Wa.length || Sa.length) {
var Ya = P.ILUM.nbr10898;
aa.push({ codigo: "INC_ILUM_NBR10898", texto: "Iluminância (3 lx plano / 5 lx escada e desnível), autonomia (≥ " + Ya.autonomiaMin_h.valor + " h), fluxo do bloco (≥ " + Ya.fluxoBlocoMin_lm.valor + " lm) e comutação: NBR 10898 — a IT 13 da biblioteca (1ª ed., Portaria 5/2005) cita a NBR 10898/1999; edição adotada em MG: conferir; os números são da 2023 em cópia não licenciada: conferir no exemplar antes de afirmar \"atende\".", fonte: "CBMMG IT 13 (1ª ed., Portaria 5/2005); " + Ya.norma + " " + Ya.autonomiaMin_h.item + ", " + Ya.iluminanciaPlano_lx.item + ", " + Ya.fluxoBlocoMin_lm.item });
}
}
});
if (W.iluminacaoIsenta) $.push("Iluminação de emergência ISENTA: " + W.iluminacaoIsenta.texto + " (" + W.iluminacaoIsenta.fonte + ").");
var ra = Z.length ? { op: "lote", id: "inc-" + (O.loteId || Date.now().toString(36)), origem: "inc-auto", pedido: "Lançar extintores, placas e luminárias de emergência", ops: Z } : null;
return { ok: true, lote: ra, ops: Z, itens: _, avisos: $, pendencias: aa, classe: W, medidas: V, criterios: p,
resumo: { extintores: _.filter(function (sa) { return sa.tipo === "extintor"; }).length, placas: _.filter(function (sa) { return sa.tipo === "placa"; }).length, luminarias: _.filter(function (sa) { return sa.tipo === "luminaria"; }).length } };
}
var N = { marcarPrincipais: C, leitura: A, sugerirDivisao: K, aplicarDados: L, medidasDoModelo: D, candidatos: E, naVarredura: F, cobrir: G, gerar: M, CRIT: p, ROTA: q, SEM_LUZ: r, semLuz: u, pequeno: t };
a.IncAuto = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
