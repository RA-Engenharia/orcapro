/*RA:8e87ec6c05b511773930f08fe88ba1f5:068e824a6242f4c26a0b9afd95c9bc70*/
(function (a) {
"use strict";
var b = [0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500];
var c = { 0: "F+N", 1: "F+F", 2: "2F+N", 3: "3F+N", 4: "2F", 5: "3F" };
var d = ["TConexaoEletrica", "TDadosConexaoCaixa", "TDadosConexaoQuadro", "TPontoRede", "TRelacaoCircuitoEletrico",
"TComando", "TCircuitoEletrico", "TCircuitoEletricoAlimentacao", "TAtualizadorSecao", "TSecaoCondutorEletrica",
"TPeca", "TGrupoPecas", "TClassePecas", "TDadosEletricos", "TPontoEletrico", "TTipoPontoEletrico", "TSubTipoPontoComando",
"TSubTipoPontoAssociado", "TElementPoint", "Point3D", "TConduto", "TPontoIntermediario", "TCroquiFiacao", "TPavimento",
"TDesenhoCroqui", "TTensaoSaidaCA", "TDadosDimensionadosCircuitoEletrico", "TIDRCircuitoEletrico", "TGerenciadorCircuitos",
"TSubRede", "TDadosPecaConexao", "TCadText", "TFamiliaCondutoresEletrica"];
function e(I, J) { var K = +I; return isFinite(K) ? K : (J == null ? 0 : J); }
function f(I) { return Math.round(I * 10) / 10; }
function g(I) { return Math.round(I * 100) / 100; }
function h(I) { return String(I == null ? "" : I).replace(/\s+/g, " ").trim(); }
function i(I) {
var J = [];
if (I & 1) J.push("R"); if (I & 2) J.push("S"); if (I & 4) J.push("T");
return J.join("+");
}
function j(I, J) {
var K = h(I), L = /([\d.,]+)\s*A\b/i.exec(K), M = /([\d.,]+)\s*kA/i.exec(K), N = /-\s*([BCDK])\s*$/i.exec(K);
var O = K + " " + h(J), P = /fus[ií]vel/i.test(O) ? "fusivel" : (/disjuntor/i.test(O) ? "disjuntor" : "");
return { nome: K, In: L ? e(L[1].replace(",", ".")) : 0, icc_kA: M ? e(M[1].replace(",", ".")) : 0, curva: N ? N[1].toUpperCase() : "", tipo: P };
}
var k = { "1/2": 15, "3/4": 20, "1": 25, "1.1/4": 32, "1 1/4": 32, "1.1/2": 40, "1 1/2": 40, "2": 50, "2.1/2": 65, "2 1/2": 65, "3": 80, "4": 100, "5": 125, "6": 150 };
var l = { "1/2": 20, "3/4": 25, "1": 32, "1.1/4": 40, "1 1/4": 40, "1.1/2": 50, "1 1/2": 50, "2": 60, "2.1/2": 75, "2 1/2": 75, "3": 85, "4": 110 };
function m(I, J) {
var K = h(I).replace(/"/g, "").replace(/''/g, "");
if (J && l[K] != null) return l[K];
if (k[K] != null) return k[K];
var L = /(\d+)\s*mm/i.exec(K); return L ? +L[1] : 0;
}
function n(I, J) { var K = h(I) + " " + h(J); return /pvc/i.test(K) && !/met[aá]lic|galvan|pead/i.test(K); }
function o(I) {
var J = /(\d+)\s*x\s*(\d+)\s*mm/i.exec(h(I));
return J ? { larg: +J[1], alt: +J[2] } : null;
}
function p(I) {
var J = I.objs, K = [];
function L(fa) { return fa ? J[fa] || null : null; }
function M(fa) { var ga = [], ha; for (ha in J) if (J[ha]._c === fa) ga.push(J[ha]); return ga; }
function N(fa) {
var ga = L(fa), ha = [];
while (ga && (ga._c === "TPeca" || ga._c === "TGrupoPecas" || ga._c === "TClassePecas")) { ha.unshift(h(ga.nome)); ga = L(ga.parent); }
return ha;
}
function O(fa) { var ga = L(fa); return ga ? { x: e(ga.x) / 100, y: e(ga.y) / 100, z: e(ga.z) / 100 } : null; }
var P = M("TCroquiFiacao"), Q = M("TDesenhoCroqui"), R = {}, S = [];
var T = P.map(function (fa) { return fa.pavimento; }).sort(function (fa, ga) { return fa - ga; });
P.forEach(function (fa) {
var ga = T.indexOf(fa.pavimento), ha = Q.slice().sort(function (ka, la) { return ka._id - la._id; }), ia = ha[ga];
var ja = { id: "pav" + (L(fa.pavimento) ? L(fa.pavimento).id : ga + 1), nome: ia ? h(ia.floor) : "Pavimento " + (ga + 1) };
R[fa._id] = ja; S.push(ja);
});
var U = {}; M("TComando").forEach(function (fa) { U[fa._id] = fa; });
var V = {};
function W(fa) { var ga = L(fa); return ga ? { linha: e(ga.tensaoLinha), fase: e(ga.tensaoFase) } : { linha: 0, fase: 0 }; }
var X = [], Y = {};
M("TCircuitoEletrico").forEach(function (fa) {
var ga = L(fa.atualizadorSecao), ha = ga && L(ga.secao), ia = L(fa.dadosDimensionadosCircuitoEletrico);
var ja = c[fa.tipoEsquema] || ("esquema " + fa.tipoEsquema), ka = W(fa.tensao);
var la = L(fa.pecaProtecao), ma = j(la ? la.nome : "", la && L(la.parent) ? L(la.parent).nome : "");
var na = ja === "F+N";
var oa = {
qid: fa._id, numero: e(fa.numero), descricao: h(fa.descricao), utilizacao: h(fa.utilizacao),
fasesBits: e(fa.fase), fases: i(e(fa.fase)), nFases: (e(fa.fase) & 1 ? 1 : 0) + (e(fa.fase) & 2 ? 1 : 0) + (e(fa.fase) & 4 ? 1 : 0),
esquema: ja + (e(fa.requerAterramento) ? "+T" : ""), tensaoV: na ? ka.fase : ka.linha, tensaoFase: ka.fase, tensaoLinha: ka.linha,
secaoMm2: ha && ha.secaoFio != null ? b[ha.secaoFio] || null : null,
disjuntor: ma, reserva: !!fa.eHCircuitoReserva, potenciaReservaW: e(fa.potenciaCircuitoReserva),
metodoQiBuilder: e(fa.metodoInstalacao), condutoresPorFase: e(fa.condutoresPorFase, 1),
comprimentoCcM: fa.comprimentoInterrupcaoCurtoCircuito != null && isFinite(+fa.comprimentoInterrupcaoCurtoCircuito) && +fa.comprimentoInterrupcaoCurtoCircuito > 0 ? Math.round(+fa.comprimentoInterrupcaoCurtoCircuito * 100) / 100 : null,
quedaParcialPct: ia ? g(e(ia.quedaTensaoParcial)) : null, fca: ia && ia.fatorAgrupamento != null && ia.fatorAgrupamento !== "" && isFinite(+ia.fatorAgrupamento) ? +ia.fatorAgrupamento : null,
idTipoCarga: e(fa.idTipoCarga), w: 0, va: 0, pontos: [], porPotencia: {}, quadro: null, alimentador: false
};
if (oa.secaoMm2 == null) K.push("Circuito " + oa.numero + " (" + oa.descricao + "): seção do condutor não encontrada no arquivo.");
X.push(oa); Y[fa._id] = oa;
});
var Z = [], _ = {};
M("TDadosConexaoQuadro").forEach(function (fa) {
var ga = { qid: fa._id, nome: h(fa.prefixo) + e(fa.numero), circuitos: [], alimentadorQid: fa.circuitoAlimentacao || 0, alimenta: [], posicao: null, pavimento: null, peca: "" };
(fa.circuitosTerminal || []).forEach(function (ha) { if (Y[ha]) { Y[ha].quadro = ga.nome; ga.circuitos.push(Y[ha]); } });
ga._alimSaidas = fa.circuitosAlimentacao || [];
Z.push(ga); _[fa._id] = ga;
});
var $ = {};
M("TCircuitoEletricoAlimentacao").forEach(function (fa) { $[fa._id] = fa; });
Z.forEach(function (fa) {
var ga = $[fa.alimentadorQid], ha = ga && Y[ga.circuitoTerminal];
if (ha) { ha.alimentador = true; ha.quadroAlimentado = fa.nome; fa.alimentador = ha; }
});
Z.forEach(function (fa) {
fa._alimSaidas.forEach(function (ga) {
Z.forEach(function (ha) { if (ha.alimentadorQid === ga) { fa.alimenta.push(ha.nome); ha.alimentadoPor = fa.nome; } });
});
delete fa._alimSaidas;
});
function aa(fa, ga) {
if (!fa || !ga) return 0;
var ha = ga.x - fa.x, ia = -(ga.y - fa.y);
return Math.sqrt(ha * ha + ia * ia) < 0.01 ? 0 : Math.round(Math.atan2(ha, ia) * 10000) / 10000;
}
var ba = [], ca = [], da = {};
M("TConexaoEletrica").forEach(function (fa) {
var ga = O(fa.posicaoUsuario), ha = N(fa.peca), ia = L(fa.peca), ja = L(fa.dadosConexao);
var ka = R[fa.croqui] || S[0] || { id: "pav1", nome: "Pavimento" };
var la = ia && L(ia.dadosPeca);
var ma = { qid: fa._id, x: ga ? ga.x : 0, y: ga ? ga.y : 0, z: ga ? ga.z : 0, pav: ka.id, peca: ha.join(" / "), pecaNome: ha[ha.length - 1] || "",
grupo: ha[ha.length - 2] || "", descricao: h(la && la.descricao), rot: aa(ga, O(fa.pontoDiretor)) };
if (ja && ja._c === "TDadosConexaoQuadro") {
var na = _[ja._id];
if (na) { na.posicao = { x: ma.x, y: ma.y, z: ma.z }; na.pavimento = ka.id; na.peca = ma.peca; na.cxQid = fa._id; }
return;
}
if (!ja || ja._c !== "TDadosConexaoCaixa") { ma.tipo = /eletrocalha/i.test(ma.peca) ? "acessorio_eletrocalha" : "caixa"; ca.push(ma); return; }
var oa = ia && L(ia.calculoPeca);
var pa = oa && oa._c === "TDadosEletricos" ? (oa.pontos || []).map(L).filter(Boolean) : [];
var qa = false;
function ra(ta) {
var ua = L(ta.subTipoPonto), va = null;
pa.forEach(function (wa) { if (ua && wa.tipoPonto === ua.parent) va = wa; });
if (!va && pa.length === 1) va = pa[0];
return va;
}
var sa = {};
(ja.pontos || []).forEach(function (ta) { var ua = L(ta), va = ua && ra(ua); if (va) sa[va._id] = (sa[va._id] || 0) + 1; });
(ja.pontos || []).forEach(function (ta, ua) {
var va = L(ta); if (!va) return;
var wa = L(va.relacaoCircuito), xa = wa ? wa.circuitoTerminal : 0, ya = wa && wa.comando ? U[wa.comando] : null;
if (!xa && ya) xa = ya.circuito;
var za = L(va.subTipoPonto), Aa = za ? L(za.parent) : null, Ba = ra(va);
var Ca = !!(Aa && Aa.luz), Da = !!(Aa && Aa.forca);
var Ea = Aa && Aa.disjuntor ? "protecao" : (Ca ? "luz" : (Da ? "tomada" : (za ? "comando" : "outro")));
var Fa = Ba ? Math.max(1, e(Ba.quantidade, 1)) / (sa[Ba._id] || 1) : 1, Ga = Ba && (Ca || Da) ? e(Ba.potencia) * Fa : 0;
var Ha = Ba && e(Ba.fatorPotencia) > 0 ? e(Ba.fatorPotencia) : 1, Ia = Ga / Ha;
var Ja = {}; for (var Ka in ma) Ja[Ka] = ma[Ka];
Ja.id = "qib-" + fa._id + (ua ? "-" + ua : ""); Ja.cx = fa._id; Ja.kind = Ea; Ja.subtipo = za ? h(za.nome) : "";
Ja.w = f(Ga); Ja.va = f(Ia); Ja.fp = Ha; Ja.circuitoQid = xa || 0; Ja.comando = ya ? h(ya.prefixo) + e(ya.numero) : "";
var La = Y[xa];
if (La) { La.w += Ga; La.va += Ia; La.pontos.push(Ja.id); if (Ga > 0) La.porPotencia[f(e(Ba.potencia))] = (La.porPotencia[f(e(Ba.potencia))] || 0) + Fa; Ja.circuito = La.numero; Ja.quadro = La.quadro; }
ba.push(Ja); qa = true;
});
da[fa._id] = qa;
if (!qa) { ma.tipo = "caixa"; ca.push(ma); }
});
X.forEach(function (fa) {
fa.w = f(fa.w); fa.va = f(fa.va);
if (fa.reserva && !fa.w) { fa.w = fa.potenciaReservaW; fa.va = fa.potenciaReservaW; }
});
var ea = [];
M("TConduto").forEach(function (fa) {
var ga = L(fa.inicio), ha = L(fa.fim), ia = N(fa.peca), ja = ia[ia.length - 1] || "";
var ka = ga ? O(ga.posicaoUsuario) : null, la = ha ? O(ha.posicaoUsuario) : null;
if (!ka || !la) { K.push("Conduto " + h(fa.identificacao) + " sem as duas pontas: não importado."); return; }
var ma = (fa.pontosIntermediarios || []).map(function (pa) { var qa = L(pa); return qa ? O(qa.posicao) : null; }).filter(Boolean);
var na = /eletrocalha/i.test(ia.join(" ")), oa = o(ja);
ea.push({ qid: fa._id, ident: h(fa.prefixoConduto) + (fa.numeroConduto || ""), tipo: na ? "eletrocalha" : "eletroduto",
familia: ia[1] || "", material: ia[0] || "", nome: ja, dn: na ? 0 : m(ja, n(ia[0], ia[1])), larg: oa ? oa.larg : 0, alt: oa ? oa.alt : 0,
pontos: q([ka].concat(ma, [la]), e(fa.posicaoVertical), e(fa.elevacao) / 100), pav: (R[fa.croqui] || {}).id || "pav1",
posicaoVertical: e(fa.posicaoVertical), elevacao: e(fa.elevacao) / 100, de: fa.inicio || null, para: fa.fim || null });
});
Z.forEach(function (fa) {
if (!fa.posicao) K.push("Quadro " + fa.nome + " sem posição na planta (está só no diagrama).");
});
return { origem: "QiBuilder", pavimentos: S, quadros: Z, circuitos: X, pontos: ba, caixas: ca, condutos: ea, avisos: K };
}
function q(I, J, K) {
if (!(((J === 1 || J === 3) && K > 0) || (J === 5 && K >= 0)) || I.length < 2) return I;
var L = I[0], M = I[I.length - 1], N = [L];
function O(P) { var Q = N[N.length - 1]; if (Math.abs(Q.x - P.x) + Math.abs(Q.y - P.y) + Math.abs(Q.z - P.z) > 0.01) N.push(P); }
O({ x: L.x, y: L.y, z: K });
I.slice(1, -1).forEach(function (P) { O({ x: P.x, y: P.y, z: K }); });
O({ x: M.x, y: M.y, z: K });
O(M);
return N;
}
function r(I) {
var J = I && I.objs ? I.objs : (I || {}), K = {}, L = 0, M = {};
function N(Q) { return typeof Q === "number" ? J[Q] : null; }
function O(Q) { var R = N(Q.layer); return R ? h(R.name || R.nome) : ""; }
var P = {};
Object.keys(J).forEach(function (Q) {
var R = J[Q]; if (!R || R._c !== "TScreenView") return;
var S = N(R.escala); if (S && e(S.numerador) > 0 && e(S.denominador) > 0) P[R.drawing] = e(S.denominador) / e(S.numerador);
});
Object.keys(J).forEach(function (Q) {
var R = J[Q]; if (!R || R._c !== "TDesenhoCroqui") return;
var S = h(R.floor) || "Pavimento", T = K[S] || (K[S] = []), U = {}, V = (P[R._id] || P[Number(Q)] || 1) / 100;
M[S] = V * 100;
(function W(X, Y) {
(X || []).forEach(function (Z) {
var _ = N(Z); if (!_ || U[Z] || Y > 8) return; U[Z] = 1;
if (_._c === "TCadGroup") return W(_.elements, Y + 1);
if (_._c !== "TCadLine") return;
var $ = O(_); if (/Laje|Membro/i.test($)) return;
var aa = N(_.initialPos), ba = N(_.finalPos); if (!aa || !ba) return;
T.push([e(aa.x) * V, -e(aa.y) * V, e(ba.x) * V, -e(ba.y) * V, $]); L++;
});
})(R.elements, 0);
});
return { porPavimento: K, linhas: L, escalas: M };
}
var s = {
1: { ref: "A2", desc: "cabo multipolar em eletroduto de seção circular embutido em parede termicamente isolante" },
2: { ref: "B1", desc: "condutores isolados em eletroduto de seção circular embutido em alvenaria" },
3: { ref: "B2", desc: "cabo multipolar em eletroduto de seção circular embutido em alvenaria" },
6: { ref: "E", desc: "cabo multipolar ao ar livre" },
7: { ref: "F", desc: "cabos unipolares justapostos ao ar livre" },
8: { ref: "F", desc: "cabos unipolares justapostos na horizontal/vertical ao ar livre" },
9: { ref: "G", desc: "cabos unipolares espaçados ao ar livre (horizontal)" }
};
function t(I) { return /^(2F\+N|3F)/.test(I) ? 3 : 2; }
function u() { return a.EleTabelas || (typeof require === "function" ? (function () { try { return require("./eletabelas.js"); } catch (I) { return null; } })() : null); }
function v(I) {
var J = s[I.metodoQiBuilder], K = u();
if (!J) return { ok: false, motivo: "método de instalação " + I.metodoQiBuilder + " do QiBuilder sem equivalência conhecida" };
if (!K) return { ok: false, motivo: "as tabelas de capacidade (js/eletabelas.js) não carregaram", ref: J.ref };
if (I.secaoMm2 == null) return { ok: false, motivo: "seção do condutor não lida", ref: J.ref };
var L = t(I.esquema), M = /^[EFG]$/.test(J.ref) ? K.izEFG(J.ref, L, I.secaoMm2) : K.iz(J.ref, L, I.secaoMm2);
if (M == null) return { ok: false, ref: J.ref, motivo: String(I.secaoMm2).replace(".", ",") + " mm², método " + J.ref + ", " + L + " condutores carregados: sem valor conferido na " + (/^[EFG]$/.test(J.ref) ? "Tabela 38 (conferida até 630 mm²; método E até 300)" : "Tabela 36 (conferida até 95 mm²; acima, A1, A2, B1, B2 e C até 300 mm²; D não)") };
if (!(I.fca > 0 && I.fca <= 1)) return { ok: false, ref: J.ref, motivo: "FCA não lido do arquivo" };
var N = I.fca, O = Math.max(1, I.condutoresPorFase || 1);
return { ok: true, ref: J.ref, desc: J.desc, n: L, izTabela: M, fca: N, paralelos: O, iz: f(M * N * O), tabela: (/^[EFG]$/.test(J.ref) ? "Tabela 38" : "Tabela 36") };
}
function w(I) {
if (!I.va || !I.tensaoV) return 0;
var J = /^3F/.test(I.esquema);
return J ? I.va / (Math.sqrt(3) * I.tensaoV) : I.va / I.tensaoV;
}
function x(I) {
var J = [];
var K = w(I), L = (I.va || 0) > 0 || (I.w || 0) > 0;
if (L && !I.tensaoV) { K = null; J.push({ nivel: "pendente", texto: "Tensão do circuito não lida do arquivo: Ib não conferido." }); }
if (L && !I.reserva && !I.disjuntor.In) J.push({ nivel: "pendente", texto: "Corrente nominal do disjuntor não lida" + (I.disjuntor.nome ? " (nome \"" + I.disjuntor.nome + "\")" : "") + ": In, Ib ≤ In e In ≤ Iz não conferidos." });
if (I.disjuntor.In && K != null && K > I.disjuntor.In + 1e-6) J.push({ nivel: "erro", texto: "Ib " + f(K) + " A maior que o disjuntor " + I.disjuntor.In + " A (NBR 5410 5.3.4.1 a)." });
if (!I.alimentador && I.secaoMm2 != null) {
var M = /ilumina/i.test(I.utilizacao + " " + I.descricao) && !/tomada/i.test(I.descricao);
var N = M ? 1.5 : 2.5;
if (I.secaoMm2 < N && I.reserva) J.push({ nivel: "aviso", texto: "Reserva com " + String(I.secaoMm2).replace(".", ",") + " mm²: se for usada para força, a mínima é 2,5 mm² (NBR 5410 6.2.6.1.1)." });
else if (I.secaoMm2 < N && I.w > 0) J.push({ nivel: "erro", texto: "Seção " + String(I.secaoMm2).replace(".", ",") + " mm² abaixo da mínima de " + N + " mm² para " + (M ? "iluminação" : "força") + " (NBR 5410 6.2.6.1.1)." });
}
var O = I.disjuntor.In && !I.reserva ? v(I) : null;
if (O && O.ok && I.disjuntor.In > O.iz + 1e-6) J.push({ nivel: "erro", texto: "Disjuntor " + I.disjuntor.In + " A maior que a capacidade do cabo: Iz = " + O.izTabela + " A (" + O.tabela + ", método " + O.ref + ", " + O.n + " condutores carregados, " + I.secaoMm2 + " mm²) × FCA " + O.fca + (O.paralelos > 1 ? " × " + O.paralelos + " em paralelo" : "") + " = " + O.iz + " A (NBR 5410 5.3.4.1 b)." });
else if (O && !O.ok) J.push({ nivel: "pendente", texto: "Capacidade do cabo não conferida: " + O.motivo + "." });
if (!I.alimentador && I.quedaParcialPct != null && I.quedaParcialPct > 4) J.push({ nivel: "aviso", texto: "Queda de tensão parcial de " + I.quedaParcialPct + "% informada pelo QiBuilder, acima de 4% (NBR 5410 6.2.7)." });
if (!I.w && !I.reserva && !I.alimentador) J.push({ nivel: "aviso", texto: "Circuito sem carga ligada." });
return { ib: K == null ? null : f(K), iz: O && O.ok ? O.iz : null, metodo: O && O.ref ? O.ref : "", problemas: J,
cap: O && O.ok ? { ref: O.ref, n: O.n, izTabela: O.izTabela, fca: O.fca, paralelos: O.paralelos, iz: O.iz, tabela: O.tabela } : null };
}
function y(I, J, K) {
var L = { va: 0, w: 0, porF: { R: 0, S: 0, T: 0 } };
if (!I || J[I.nome]) return L;
J[I.nome] = 1;
I.circuitos.forEach(function (M) {
L.va += M.va; L.w += M.w;
var N = M.fases ? M.fases.split("+") : []; N.forEach(function (O) { L.porF[O] += M.w / N.length; });
});
(I.alimenta || []).forEach(function (M) {
var N = y(K[M], J, K); L.va += N.va; L.w += N.w; ["R", "S", "T"].forEach(function (O) { L.porF[O] += N.porF[O]; });
});
return L;
}
function z(I, J) {
J = J || {};
var K = {};
I.quadros.forEach(function (L) { K[L.nome] = L; });
return I.quadros.map(function (L) {
var M = L.circuitos.slice().sort(function (R, S) { return R.numero - S.numero; }).map(function (R) {
var S = x(R), T = { R: 0, S: 0, T: 0 }, U = R.fases ? R.fases.split("+") : [];
U.forEach(function (V) { T[V] += R.w / U.length; });
return { numero: R.numero, descricao: R.descricao, esquema: R.esquema, tensaoV: R.tensaoV, va: R.va, w: R.w, fases: R.fases,
R: f(T.R), S: f(T.S), T: f(T.T), ib: S.ib, iz: S.iz, metodo: S.metodo, secao: R.secaoMm2, disjuntor: R.disjuntor.In, curva: R.disjuntor.curva,
icc: R.disjuntor.icc_kA, dispositivo: R.disjuntor.tipo || "", dvParcial: R.quedaParcialPct, reserva: R.reserva, porPotencia: R.porPotencia, problemas: S.problemas, cap: S.cap };
});
L.alimenta.forEach(function (R) {
var S = K[R], T = S && S.alimentador;
if (!T) return;
var U = y(S, {}, K), V = U.porF;
var W = J[R], X;
if (W) X = x({ va: W * 1000, tensaoV: T.tensaoV, esquema: T.esquema, disjuntor: T.disjuntor, alimentador: true, w: U.w, quedaParcialPct: T.quedaParcialPct,
metodoQiBuilder: T.metodoQiBuilder, secaoMm2: T.secaoMm2, fca: T.fca, condutoresPorFase: T.condutoresPorFase });
else X = { ib: null, problemas: [{ nivel: "pendente", texto: "Demanda do " + R + " não informada (falta o relatório \"Cálculo da demanda\" do QiBuilder): Ib do alimentador não conferido." }] };
M.push({ numero: S.nome, descricao: "Alimentação do " + S.nome, esquema: T.esquema, tensaoV: T.tensaoFase + "/" + T.tensaoLinha, va: f(U.va), w: f(U.w),
fases: T.fases, R: f(V.R), S: f(V.S), T: f(V.T), ib: X.ib, iz: X.iz != null ? X.iz : null, metodo: X.metodo || "", secao: T.secaoMm2, disjuntor: T.disjuntor.In, curva: T.disjuntor.curva, icc: T.disjuntor.icc_kA,
dispositivo: T.disjuntor.tipo || "", dvParcial: T.quedaParcialPct, quadro: true, alimentador: true, problemas: X.problemas, cap: X.cap || null });
});
var N = M.reduce(function (R, S) { R.va += S.va; R.w += S.w; R.R += S.R; R.S += S.S; R.T += S.T; return R; }, { va: 0, w: 0, R: 0, S: 0, T: 0 });
["va", "w", "R", "S", "T"].forEach(function (R) { N[R] = f(N[R]); });
var O = [N.R, N.S, N.T].filter(function (R) { return R > 0; }), P = O.length > 1 ? f((Math.max.apply(null, O) - Math.min.apply(null, O)) / Math.max.apply(null, O) * 100) : 0;
var Q = J[L.nome] != null ? { demandaKVA: J[L.nome], fonte: "relatório \"Cálculo da demanda - " + L.nome + "\" do QiBuilder" } : null;
return { quadro: L.nome, demanda: Q, alimentadoPor: L.alimentadoPor || "", alimentador: L.alimentador ? { secao: L.alimentador.secaoMm2, disjuntor: L.alimentador.disjuntor, esquema: L.alimentador.esquema } : null,
linhas: M, total: N, desequilibrioPct: P };
}).filter(function (L) { return L.linhas.length; });
}
function A(I, J) {
var K = String(I || "").replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, "");
var L = [], M = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi, N;
while ((N = M.exec(K))) L.push(h(N[1].replace(/<[^>]+>/g, " ").replace(/&nbsp;|\u00a0/g, " ").replace(/&#(\d+);/g, function (X, Y) { return String.fromCharCode(+Y); }).replace(/&amp;/g, "&").replace(/&apos;/g, "'")));
var O = /demanda\s*-\s*([A-Z]+\d+)/i.exec(J || "") || /C[áa]lculo da demanda\s*-\s*([A-Z]+\d+)/i.exec(L.join(" "));
var P = L.indexOf("Demanda (kVA)"), Q = [], R = null;
if (P < 0) return null;
for (P = P + 1; P < L.length; P++) {
if (/^TOTAL$/i.test(L[P])) { for (var S = P + 1; S < L.length; S++) { var T = parseFloat(String(L[S]).replace(",", ".")); if (isFinite(T)) { R = T; break; } } break; }
var U = parseFloat(String(L[P + 1]).replace(",", ".")), V = parseFloat(String(L[P + 2]).replace(",", ".")), W = parseFloat(String(L[P + 3]).replace(",", "."));
if (L[P] && isFinite(U) && isFinite(V) && isFinite(W)) { Q.push({ tipo: L[P], instaladaKVA: U, fdPct: V, demandaKVA: W }); P += 3; }
}
if (R == null) return null;
return { quadro: O ? O[1].toUpperCase() : "", linhas: Q, totalKVA: R };
}
function B(I) { return /tubular/i.test(I.pecaNome + I.grupo) ? "pc12s" : (/fita/i.test(I.grupo) ? "spote" : "pq18e"); }
function C(I) { var J = I.subtipo + " " + I.pecaNome; return /intermedi/i.test(J) ? "i1" : (/paralelo/i.test(J) ? "p1" : "s1"); }
function D(I) {
var J = h(I).toLowerCase().replace(/\.(qibzip|zip|qib)$/, ""), K = 7;
for (var L = 0; L < J.length; L++) K = (K * 31 + J.charCodeAt(L)) % 4294967291;
return "qib-arq" + ("000000" + K.toString(16)).slice(-6) + "-";
}
function E(I, J) {
J = J || {};
var K = J.pisoDe || function () { return 0; }, L = [], M = {}, N = [], O = {};
function P(Q, R, S, T) { var U = Q + "|" + R, V = O[U] || (O[U] = { tipo: Q, nome: R, n: 0, m: 0 }); V.m += S; if (T) V.n++; }
I.pontos.forEach(function (Q) {
var R = K(Q.pav), S = Q.z, T = Q.id;
if (Q.kind === "luz") L.push({ op: "familia", id: T, famId: "ra-luminaria", tipoId: B(Q), x: Q.x, y: R, z: -Q.y, rotY: 0,
inst: { Potencia_W: String(Q.w), Circuito_quadro: Q.circuito != null ? "C" + Q.circuito : "", Comando: Q.comando, Altura_montagem: S, Origem: "QiBuilder: " + Q.peca } });
else if (Q.kind === "tomada") L.push({ op: "familia", id: T, famId: "ra-tomada", tipoId: Q.w > 1500 ? "t20" : "t10", x: Q.x, y: R, z: -Q.y, rotY: Q.rot,
inst: { Circuito: Q.circuito != null ? "C" + Q.circuito : "", Altura_montagem: S, Potencia_W: Q.w, Origem: "QiBuilder: " + Q.peca } });
else if (Q.kind === "comando") L.push({ op: "familia", id: T, famId: "ra-interruptor", tipoId: C(Q), x: Q.x, y: R, z: -Q.y, rotY: Q.rot,
inst: { Comandos: Q.comando, Altura_montagem: S, Origem: "QiBuilder: " + Q.peca } });
if (!M[Q.cx]) {
M[Q.cx] = 1;
L.push({ op: "peca", id: "qib-cx-" + Q.cx, peca: Q.kind === "luz" && S > 2 ? "caixa_octogonal" : "caixa_4x2", sistema: "eletrica",
material: /met[aá]lic|condulete/i.test(Q.peca) ? "metalica" : "pvc", x: Q.x, y: R + S, z: -Q.y, rotY: Q.rot || 0 });
}
});
I.caixas.forEach(function (Q) {
if (Q.tipo !== "caixa" || M[Q.qid] || !Q.peca) return;
L.push({ op: "peca", id: "qib-cx-" + Q.qid, peca: Q.z > 2 ? "caixa_octogonal" : "caixa_4x4", sistema: "eletrica",
material: /met[aá]lic|condulete/i.test(Q.peca) ? "metalica" : "pvc", x: Q.x, y: K(Q.pav) + Q.z, z: -Q.y, rotY: Q.rot || 0 });
});
I.condutos.forEach(function (Q) {
var R = K(Q.pav), S;
for (S = 0; S + 1 < Q.pontos.length; S++) {
var T = Q.pontos[S], U = Q.pontos[S + 1], V = "qib-el-" + Q.qid + (S ? "-" + S : "");
var W = { x: T.x, y: R + T.z, z: -T.y }, X = { x: U.x, y: R + U.z, z: -U.y };
if (Q.tipo === "eletrocalha") L.push({ op: "trecho", id: V, sistema: "bandeja", material: "eletrocalha", larg: (Q.larg || 100) / 1000, alt: (Q.alt || 50) / 1000, p1: W, p2: X });
else {
var Y = /met[aá]lic|galvan/i.test(Q.material + " " + Q.familia), Z = /flex[ií]vel/i.test(Q.material), _ = /bra[cç]ad/i.test(Q.familia);
var $ = { op: "trecho", id: V, sistema: "eletrica", material: Y ? "elet_aco" : (Z ? "elet_corrugado_ref" : "elet_roscavel"), dn: Q.dn || 25, p1: W, p2: X };
if (_) $.aplicacao = "aparente";
L.push($);
if (Y) {
var aa = Math.sqrt(Math.pow(T.x - U.x, 2) + Math.pow(T.y - U.y, 2) + Math.pow(T.z - U.z, 2));
if (Q.dn > 40) P("acima", Q.material + " " + Q.nome, aa, !S);
else if (/leve/i.test(Q.material)) P("leve", Q.material + " " + Q.nome, aa, !S);
} else if (Z && Q.dn > 32) P("flex", Q.material + " " + Q.familia + " " + Q.nome, Math.sqrt(Math.pow(T.x - U.x, 2) + Math.pow(T.y - U.y, 2) + Math.pow(T.z - U.z, 2)), !S);
}
}
});
I.quadros.forEach(function (Q) {
if (!Q.posicao || !Q.circuitos.length) return;
var R = { versao: 1, origem: "QiBuilder", circuitos: Q.circuitos.map(function (S) {
return { id: "C" + S.numero, nome: S.descricao, tipo: /ilumina/i.test(S.utilizacao) ? "luz" : (S.w >= 1500 || S.reserva ? "tue" : "tug"), tensao: S.tensaoV,
fases: S.fases, pontos: S.pontos, secao: S.secaoMm2, disjuntor: S.disjuntor.In, polos: S.nFases || 1, dr: null, potenciaW: S.w, potenciaVA: S.va };
}), geral: Q.alimentador ? { In: Q.alimentador.disjuntor.In, polos: Q.alimentador.nFases || 3 } : null,
alimentador: Q.alimentador ? { secao: Q.alimentador.secaoMm2, informado: true } : null };
L.push({ op: "familia", id: "qib-qd-" + Q.nome, famId: "ele-quadro", tipoId: "pvc-" + Math.max(12, Math.ceil((Q.circuitos.length + 4) / 6) * 6),
x: Q.posicao.x, y: K(Q.pavimento), z: -Q.posicao.y, rotY: 0, inst: { Nome: Q.nome, Altura_montagem: 1.5, Projeto_eletrico: JSON.stringify(R), Origem: "QiBuilder: " + Q.peca } });
});
Object.keys(O).sort().forEach(function (Q) {
var R = O[Q], S = R.n + " trecho(s), " + String(f(R.m)).replace(".", ",") + " m";
if (R.tipo === "leve") N.push(R.nome + " (" + S + "): a SINAPI só tem o eletroduto de aço TIPO PESADO — orçado com a composição do pesado; conferir o preço do leve.");
else if (R.tipo === "flex") N.push(R.nome + " (" + S + "): o BIM só tem o eletroduto flexível de PVC até DN 32 — desenhado como corrugado reforçado e sem composição; no orçamento, usar a da SINAPI de eletroduto flexível corrugado de PEAD para rede enterrada do mesmo diâmetro.");
else N.push(R.nome + " (" + S + "): a SINAPI 06/2026 não tem eletroduto de aço acima de 1 1/2\" — sem composição no orçamento; cotar.");
});
if (J.prefixo) L.forEach(function (Q) { for (var R in Q) if (typeof Q[R] === "string" && Q[R].indexOf("qib-") === 0 && Q[R].indexOf("qib-arq") !== 0) Q[R] = J.prefixo + Q[R].slice(4); });
return { ops: L, pendencias: N };
}
function F(I) {
var J = {};
I.pontos.forEach(function (M) { J[M.kind] = (J[M.kind] || 0) + 1; });
var K = 0, L = 0;
I.condutos.forEach(function (M) {
var N = 0, O;
for (O = 0; O + 1 < M.pontos.length; O++) { var P = M.pontos[O], Q = M.pontos[O + 1]; N += Math.sqrt(Math.pow(P.x - Q.x, 2) + Math.pow(P.y - Q.y, 2) + Math.pow(P.z - Q.z, 2)); }
if (M.tipo === "eletrocalha") L += N; else K += N;
});
return { pavimentos: I.pavimentos.length, quadros: I.quadros.map(function (M) { return M.nome; }), circuitos: I.circuitos.filter(function (M) { return !M.alimentador; }).length,
alimentadores: I.circuitos.filter(function (M) { return M.alimentador; }).length, pontos: J, caixas: I.caixas.filter(function (M) { return M.tipo === "caixa" && M.peca; }).length,
acessoriosEletrocalha: I.caixas.filter(function (M) { return M.tipo === "acessorio_eletrocalha"; }).length, nosSemPeca: I.caixas.filter(function (M) { return M.tipo === "caixa" && !M.peca; }).length,
eletrodutos_m: f(K), eletrocalhas_m: f(L), avisos: I.avisos.length };
}
function G(I, J, K) {
var L = u(), M = {}, N = { icc0kA: O(K) ? +K : null, quadros: [], dispositivos: [], seletividade: [], avisos: [] };
function O(X) { return X != null && X !== "" && isFinite(+X) && +X > 0; }
I.quadros.forEach(function (X) { M[X.nome] = X; });
var P = I.quadros.filter(function (X) { return !X.alimentadoPor; }), Q = null;
I.quadros.forEach(function (X) { if (Q == null && X.alimentador && X.alimentador.tensaoLinha) Q = X.alimentador.tensaoLinha; });
if (Q == null) I.circuitos.forEach(function (X) { if (Q == null && X.tensaoLinha) Q = X.tensaoLinha; });
var R = 1.05, S = N.icc0kA && Q ? R * Q / (Math.sqrt(3) * N.icc0kA * 1000) : null, T = S ? S / R : null;
N.VL = Q; N.Zs = S; N.cMax = R; N.fonteC = "IEC 60909-0, Tabela 1: c_max = 1,05 (BT, tolerância +6 %)";
N.pendenciaIccMin = "Icc mínima fase-terra no fim de cada circuito terminal (c_min = 0,95, impedância do condutor de proteção): não calculada — a atuação da proteção por curto mínimo não foi conferida.";
function U(X) {
if (!X) return { Rmin: 0, Rmax: null, nota: "sem circuito alimentador no arquivo" };
var Y = L && X.secaoMm2 ? L.rCurto(X.secaoMm2) : null, Z = X.comprimentoCcM, _ = Math.max(1, X.condutoresPorFase || 1);
if (!Z) return { Rmin: 0, Rmax: null, L: null, S: X.secaoMm2, n: _, nota: "comprimento não lido: impedância do trecho desprezada (conservador)" };
if (!Y) return { Rmin: 0, Rmax: null, L: Z, S: X.secaoMm2, n: _, nota: "seção " + X.secaoMm2 + " mm² sem resistência na tabela: impedância desprezada (conservador)" };
return { Rmin: Y.min20 * Z / (1000 * _), Rmax: Y.max70 * Z / (1000 * _), L: Z, S: X.secaoMm2, n: _, r20: Y.min20, r70: Y.max70 };
}
function V(X, Y, Z, _) {
if (N.quadros.some(function (ka) { return ka.nome === X.nome; })) return;
var $ = U(X.alimentador), aa = Y + $.Rmin, ba = Z == null || $.Rmax == null ? null : Z + $.Rmax;
var ca = S ? R * Q / (Math.sqrt(3) * Math.sqrt(S * S + aa * aa)) / 1000 : null, da = T && ba != null ? Q / (Math.sqrt(3) * (T + ba)) / 1000 : null;
var ea = { nome: X.nome, pai: _ || "ponto de entrega", trecho: $, RminTotal: aa, RmaxTotal: ba, iccMaxKA: ca, iccTrif70KA: da, iccMinKA: da };
N.quadros.push(ea);
if (X.alimentador) {
var fa = X.alimentador.disjuntor || {}, ga = _ ? (N.quadros.filter(function (ka) { return ka.nome === _; })[0] || {}).iccMaxKA : (S ? N.icc0kA : null);
N.dispositivos.push(W(_ || "ponto de entrega", "alimentador do " + X.nome, fa, ga));
}
X.circuitos.forEach(function (ka) { if (!ka.alimentador) N.dispositivos.push(W(X.nome, "circuito " + ka.numero, ka.disjuntor || {}, ca)); });
var ha = X.alimentador && X.alimentador.disjuntor ? X.alimentador.disjuntor.In : null, ia = [];
X.circuitos.forEach(function (ka) { if (!ka.alimentador && ka.disjuntor && ka.disjuntor.In) ia.push({ nome: "circuito " + ka.numero, In: ka.disjuntor.In }); });
(X.alimenta || []).forEach(function (ka) { var la = M[ka] && M[ka].alimentador; if (la && la.disjuntor && la.disjuntor.In) ia.push({ nome: "alimentador do " + ka, In: la.disjuntor.In }); });
if (ia.length) {
var ja = ia.reduce(function (ka, la) { return la.In > ka.In ? la : ka; }, ia[0]);
N.seletividade.push({ quadro: X.nome, montante: X.alimentador ? "alimentador do " + X.nome + " (em " + (_ || "ponto de entrega") + ")" : null, inMontante: ha || null,
maiorJusante: ja, ok: ha ? ha > ja.In : null });
}
(X.alimenta || []).forEach(function (ka) { if (M[ka]) V(M[ka], aa, ba, X.nome); });
}
function W(X, Y, Z, _) {
var $ = Z.icc_kA > 0 ? Z.icc_kA : null;
return { onde: X, o: Y, In: Z.In || null, capKA: $, iccKA: _ != null ? _ : null, ok: $ == null || _ == null ? null : $ + 1e-9 >= _ };
}
P.forEach(function (X) { V(X, 0, 0, null); });
if (!S) N.avisos.push(N.icc0kA ? "tensão de linha não lida: Icc não calculada" : "Icc presumida no ponto de entrega não informada: capacidade de interrupção não conferida");
return N;
}
var H = { prefixoArquivo: D, curtoCircuito: G, CLASSES: d, SECOES: b, extrair: p, quadroDeCargas: z, conferir: x, corrente: w,
paraOps: E, resumo: F, caminhoConduto: q, lerArquitetura: r, lerDemandaHtml: A, lerDisjuntor: j, dnDe: m };
a.QibEletrica = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : this);
