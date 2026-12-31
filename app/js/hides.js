/*RA:e9c4e550ab75b9ca11a596b10d9906e3:e2dfeb8f542aaef665b80be0092539b3*/
(function (a) {
"use strict";
function b(Q, R) {
if (a[Q]) return a[Q];
if (typeof require === "function") { try { return require(R); } catch (S) {} }
return null;
}
function c(Q) { return Array.isArray(Q) ? Q : []; }
function d(Q, R) { var S = Number(Q); return Q !== null && Q !== "" && isFinite(S) ? S : R; }
function e() { return b("BimInst", "./biminst.js"); }
function f() { return b("HidGrafo", "./hidgrafo.js"); }
function g() { return b("HidNormas", "./hidnormas.js"); }
var h = 1000;
var i = 1e-9;
var j = 0.05;
function k(Q) { return Q == null ? "—" : String(Math.round(Q * 10) / 10).replace(".", ","); }
function l(Q) { return Q == null ? "—" : String(Math.round(Q * 100) / 100).replace(".", ","); }
var m = { "ra-bacia": "bacia_caixa_acoplada", "ra-lavatorio": "lavatorio" };
var n = { ralo_sifonado: 1, ralo_seco: 1, caixa_sifonada: 1, espera_maquina: 1 };
var o = { espera_maquina: "maquina_lavar_roupa" };
var p = { ralo_sifonado: 1, caixa_sifonada: 1 };
function q(Q) {
var R = b("HidAF", "./hidaf.js");
if (R && R.aparelhoDaFamilia) return R.aparelhoDaFamilia(Q);
return m[Q] || null;
}
var r = { bacia_caixa_acoplada: 1, bacia_valvula: 1, lavatorio: 1, pia_cozinha: 1, tanque: 1, mictorio: 1, bide: 1,
mictorio_valvula: 1, mictorio_caixa: 1, mictorio_automatica: 1, mictorio_calha: 1, lavatorio_uso_geral: 1 };
var s = { chuveiro: 1, chuveiro_coletivo: 1, maquina_lavar_louca: 1, maquina_lavar_roupa: 1, banheira: 1, filtro_bebedouro: 1 };
var t = { bacia_caixa_acoplada: 1, bacia_valvula: 1 };
var u = { bacia_caixa_acoplada: 1, bacia_valvula: 1, banheira: 1, filtro_bebedouro: 1, bide: 1, chuveiro: 1, lavatorio: 1, pia_cozinha: 1, tanque: 1,
maquina_lavar_louca: 1, maquina_lavar_roupa: 1, mictorio: 1, mictorio_valvula: 1, mictorio_caixa: 1, mictorio_automatica: 1, mictorio_calha: 1, chuveiro_coletivo: 1, lavatorio_uso_geral: 1 };
var v = ["mictorio_valvula", "mictorio_caixa", "mictorio_automatica", "mictorio_calha"];
var w = { mictorio_valvula: "válvula de descarga", mictorio_caixa: "caixa de descarga", mictorio_automatica: "descarga automática", mictorio_calha: "de calha" };
function x(Q) {
Q = Q || {};
var R = Q.Tipo_descarga, S = R === "" || R == null ? null : d(R, null), T = S == null || !v[S];
var U = v[T ? 0 : S], V = U === "mictorio_calha" ? d(Q.Comprimento_calha, null) : null;
return { aparelho: U, padrao: T, comprimento_m: V, nome: w[U],
texto: "Mictório: " + w[U] + (T ? " (padrão declarado: o tipo de maior UHC e DN da Tabela 3 da NBR 8160:1999 — mude em Propriedades › Tipo_descarga)" : " (Propriedades › Tipo_descarga)") };
}
var y = { lavatorio: "lavatorio_uso_geral", chuveiro: "chuveiro_coletivo" };
function z(Q, R, S, T, U) {
Q.push({ id: "es-" + Q.length, sistema: "esgoto", gravidade: R, texto: S, elementos: T || [], corrigir: U || null });
}
function A(Q) { var R = String(Q == null ? "" : Q).match(/\d+(\.\d+)?/g); return R ? R.map(Number) : []; }
function B(Q) { if (Q.saida != null) return d(Q.saida, null); var R = A(Q.dn); return R.length >= 2 ? R[R.length - 1] : null; }
function C(Q) { if (Q.corpo != null) return d(Q.corpo, null); var R = A(Q.dn); return R.length ? R[0] : null; }
function D(Q, R, S) {
var T = Q.filter(function (U) { return d(U[R], null) != null && d(U[R], 0) >= S; }).sort(function (U, V) { return d(U.dn, 0) - d(V.dn, 0); });
return T.length ? T[0] : null;
}
var E = 1.0, F = 1e9;
function G(Q, R, S) {
var T = e(), U = f(), V = g();
Q = Q || {}; R = R || V.contexto();
var W = Q.opcoes || {}, X = Q.modelo || {}, Y = X.estado || {};
S = S || T.rede(Y, X.avaliarFam);
var Z = {}; c(W.travados).forEach(function (lb) { Z[lb] = 1; });
var _ = { status: "ok", trechos: [], pontos: [], ventilacao: [], caixas: [], verificacoes: [], avisos: [], premissas: [], ops: [], opsDesfazer: [] };
function $(lb, mb) { if (!_.premissas.some(function (nb) { return nb.item === lb; })) _.premissas.push({ item: lb, valor: mb, origem: "padrao_motor" }); }
var aa = Q.programa && Q.programa.uso ? String(Q.programa.uso) : null, ba = !!aa && /^residencial/.test(aa);
var ca = U.montar(S, Y, ["esgoto"]);
if (!ca.ordemA.length) { _.status = "vazio"; return _; }
function da(lb, mb, nb, ob, pb, qb, rb, sb, tb) {
_.verificacoes.push({ id: "es-v" + _.verificacoes.length, sistema: "esgoto", alvo: lb, nome: mb, valor: nb, limite: ob, unidade: pb, eta: qb, ok: rb,
status: rb === null ? "pendente" : (rb ? "ok" : "reprovado"), passos: sb || [], fonte: tb || null });
}
var ea = {}, fa = {};
ca.ordemN.forEach(function (lb) { ea[lb] = []; fa[lb] = []; });
ca.ordemA.forEach(function (lb) {
var mb = ca.arestas[lb];
if (mb.vertical) { if (ca.nos[mb.a].y >= ca.nos[mb.b].y) { mb.de = mb.a; mb.para = mb.b; } else { mb.de = mb.b; mb.para = mb.a; } }
else { mb.de = mb.a; mb.para = mb.b; }
fa[mb.de].push(lb); ea[mb.para].push(lb);
});
ca.ordemN.forEach(function (lb) {
if (fa[lb].length > 1) z(_.avisos, "erro", "o esgoto se divide no nó " + lb + " (" + fa[lb].length + " saídas): esgoto só se junta, nunca se divide — confira o sentido dos trechos", fa[lb].map(function (mb) { return ca.arestas[mb].trecho; }), { texto: "inverter o trecho desenhado ao contrário (p1 → p2 no sentido do escoamento)" });
});
var ga = {}, ha = [], ia = [];
ca.ordemN.forEach(function (lb) { ga[lb] = ea[lb].length; if (!ga[lb]) ha.push(lb); });
while (ha.length) { var ja = ha.shift(); ia.push(ja); fa[ja].forEach(function (lb) { var mb = ca.arestas[lb].para; if (--ga[mb] === 0) ha.push(mb); }); }
if (ia.length < ca.ordemN.length) z(_.avisos, "erro", "o esgoto tem um ciclo (o escoamento volta ao mesmo ponto): " + (ca.ordemN.length - ia.length) + " nó(s) fora do cálculo", [], { texto: "conferir o sentido dos trechos do ciclo" });
var ka = Q.aparelhos || {}, la = {};
ia.forEach(function (lb) {
var mb = ca.nos[lb], nb = null, ob = null;
if (mb.aparelho) { nb = ka[mb.aparelho.famInst] || q(mb.aparelho.famId); ob = mb.aparelho.famInst; }
else if (mb.peca && n[mb.peca.peca]) { nb = ka[mb.peca.id] || o[mb.peca.peca] || mb.peca.peca; ob = mb.peca.id; }
if (!ob) return;
if (mb.aparelho && y[nb] && !ba && !ka[ob] && V.consulta("es.aparelhos", { aparelho: y[nb] }, "uhc").ok) {
if (!aa) $("UHC de " + nb + " sem uso informado", "linha de uso geral/coletivo da NBR 8160 (lado seguro) — informe o uso da edificação");
nb = y[nb];
}
var pb = { no: lb, famInst: mb.aparelho ? mb.aparelho.famInst : null, peca: mb.peca ? mb.peca.id : null, aparelho: nb, uhc: null, dnMin: null, status: "pendente" };
var qb = mb.peca ? B(mb.peca) : null;
if (!nb) R.pendencia("entrada.aparelhos[" + ob + "]", "a família " + (mb.aparelho && mb.aparelho.famId) + " não tem aparelho de norma associado (UHC)", "esgoto");
else if (nb === "mictorio" || nb === "mictorio_calha") {
var rb = c(Y.familias).filter(function (Jb) { return Jb.id === ob; })[0], sb = x(rb && rb.inst);
if (nb === "mictorio_calha" && sb.aparelho !== "mictorio_calha") sb = { aparelho: "mictorio_calha", padrao: false, comprimento_m: d(rb && rb.inst && rb.inst.Comprimento_calha, null), nome: w.mictorio_calha };
nb = pb.aparelho = sb.aparelho; pb.mictorio = sb.nome;
if (sb.padrao) $("tipo de descarga do mictório " + ob, "válvula de descarga — a linha de maior UHC e maior DN da Tabela 3 da NBR 8160:1999 (lado seguro); mude em Propriedades › Tipo_descarga");
var tb = R.consulta("es.aparelhos", { aparelho: nb }, "uhc", "ponto " + ob), ub = R.consulta("es.aparelhos", { aparelho: nb }, "dn_min", "ponto " + ob);
if (tb.ok) pb.uhc = d(tb.valor, null);
if (ub.ok) pb.dnMin = d(ub.valor, null);
pb.status = tb.ok && ub.ok ? "ok" : "pendente";
if (nb === "mictorio_calha" && pb.uhc != null) {
if (!(sb.comprimento_m > 0)) { R.pendencia("entrada.aparelhos[" + ob + "].Comprimento_calha", "mictório de calha: informe o comprimento da calha (a NBR 8160:1999, Tabela 3, dá UHC por metro)", "esgoto"); pb.uhc = null; pb.status = "pendente"; }
else {
pb.uhcPorMetro = pb.uhc; pb.comprimentoCalha_m = sb.comprimento_m; pb.uhc = pb.uhcPorMetro * sb.comprimento_m;
var vb = R.linhas("es.ramal_esgoto", null, "mictório de calha (ramal de esgoto)"), wb = vb ? D(vb, "uhc_max", pb.uhc) : null;
if (wb) pb.dnMin = Math.max(pb.dnMin || 0, d(wb.dn, 0));
else { R.pendencia("es.ramal_esgoto", "mictório de calha com " + l(pb.uhc) + " UHC acima da tabela de ramais de esgoto", "esgoto"); pb.status = "pendente"; }
}
}
}
else if (nb === "caixa_sifonada" && !V.consulta("es.aparelhos", { aparelho: nb }, "uhc").ok) {
pb.uhc = 0; pb.status = "ok"; pb.semUhcProprio = true;
} else if (!(mb.aparelho && u[nb]) && !V.consulta("es.aparelhos", { aparelho: nb }, "uhc").ok && fa[lb].length === 1 && V.consulta("es.uhc_por_dn", { dn: ca.arestas[fa[lb][0]].dn }, "uhc").ok) {
var xb = ca.arestas[fa[lb][0]].dn, yb = R.consulta("es.uhc_por_dn", { dn: xb }, "uhc", "ponto " + ob);
pb.uhc = d(yb.valor, null); pb.dnMin = xb; pb.status = "ok"; pb.porDn = true;
} else {
var zb = b("HidPecas", "./hidpecas.js"), Ab = mb.aparelho && zb && zb.uhcDaFamilia ? zb.uhcDaFamilia(mb.aparelho.famId, nb) : null;
var Bb = Ab ? R.consulta(Ab.uhc.ref.chave, Ab.uhc.ref.filtro, Ab.uhc.ref.coluna, "ponto " + ob) : R.consulta("es.aparelhos", { aparelho: nb }, "uhc", "ponto " + ob);
var Cb = Ab && Ab.dnMin ? R.consulta(Ab.dnMin.ref.chave, Ab.dnMin.ref.filtro, Ab.dnMin.ref.coluna, "ponto " + ob) : R.consulta("es.aparelhos", { aparelho: nb }, "dn_min", "ponto " + ob);
if (Ab) pb.ficha = Ab.peca;
if (Bb.ok) pb.uhc = d(Bb.valor, null);
if (Cb.ok) pb.dnMin = d(Cb.valor, null);
pb.status = Bb.ok && Cb.ok ? "ok" : "pendente";
}
if (qb) { pb.dnSaida = qb; pb.dnMin = Math.max(pb.dnMin || 0, qb); }
var Db = lb;
if (mb.peca && o[mb.peca.peca]) {
pb.tipoPeca = mb.peca.peca; pb.noPe = lb;
var Eb = 0, Fb = lb, Gb = null;
while (ea[Fb].length === 1 && !la[Fb] && Eb++ <= ca.ordemA.length) { var Hb = ca.arestas[ea[Fb][0]]; Gb = Hb.trecho; Fb = Hb.de; }
var Ib = c(Y.instalacoes && Y.instalacoes.trechos).filter(function (Jb) { return String(Jb.id) === String(Gb); })[0];
if (Fb !== lb && !ea[Fb].length && Ib && Ib.saidaLivre) Db = Fb;
pb.no = Db;
}
la[Db] = pb; _.pontos.push(pb);
});
var ma = {}, na = {}, oa = {}, pa = {}, qa = {}, ra = {};
var sa = {}, ta = Q.ambientes || {};
c(Y.familias).forEach(function (lb) { var mb = ta[lb.id] || (lb.inst && lb.inst.ambiente) || lb.ambiente; if (mb) sa[lb.id] = String(mb); });
Object.keys(ta).forEach(function (lb) { if (!sa[lb]) sa[lb] = String(ta[lb]); });
var ua = {}, va = {}, wa = false;
var xa = {};
var ya = b("HidPrumadas", "./hidprumadas.js"), za = {};
if (ya && ya.descidas) {
var Aa = c(Y.instalacoes && Y.instalacoes.trechos);
var Ba = ca.ordemA.filter(function (lb) { var mb = ca.arestas[lb]; return mb.vertical && mb.aplicacao !== "ramal"; });
ya.descidas(ca, Ba, Aa).forEach(function (lb) {
lb.eids.forEach(function (mb) { za[mb] = lb.queda; });
if (lb.queda) return;
$("descida vertical " + lb.ids.join(", "), "descida de " + l(lb.ymax - lb.ymin) + " m sem nenhum tubo chegando nela, abaixo de " + l(ya.K.quedaMin_m) + " m e sem ventilação no topo: tratada como ramal (descida de aparelho), não como tubo de queda — premissa do motor; se for tubo de queda, marque o trecho como \"Tubo de queda (prumada)\"");
if (!la[lb.topo] && !ca.nos[lb.topo].aparelho) z(_.avisos, "aviso", "descida sem aparelho ligado no topo: a vazão dela não entra no cálculo; ligue ao aparelho (trecho " + lb.ids.join(", ") + ")", lb.ids.slice(), { texto: "ligar a ponta de cima da descida ao aparelho e dimensionar de novo" });
});
}
ia.forEach(function (lb) {
var mb = la[lb];
ma[lb] = mb && mb.uhc != null ? mb.uhc : 0;
na[lb] = !!(mb && mb.uhc == null);
oa[lb] = mb && mb.dnMin ? mb.dnMin : 0;
pa[lb] = !!(mb && t[mb.aparelho]);
qa[lb] = false;
ua[lb] = {}; va[lb] = 0;
if (mb && mb.uhc != null) { var nb = sa[mb.famInst || mb.peca]; if (nb) { wa = true; ua[lb][nb] = Math.max(ua[lb][nb] || 0, mb.uhc); } else va[lb] += mb.uhc; }
ea[lb].forEach(function (pb) {
var qb = xa[pb]; if (!qb) return;
Object.keys(qb.porAmb || {}).forEach(function (rb) { ua[lb][rb] = Math.max(ua[lb][rb] || 0, qb.porAmb[rb]); }); va[lb] += qb.semAmb || 0;
ma[lb] += qb.uhc; na[lb] = na[lb] || qb.pend; oa[lb] = Math.max(oa[lb], qb.dnMinAc); pa[lb] = pa[lb] || qb.temBacia; qa[lb] = qa[lb] || qb.classe === "tubo_queda" || qb.temTQ;
});
var ob = ca.nos[lb];
if (mb && mb.aparelho && mb.aparelho !== "caixa_sifonada" && !ea[lb].length) ra[lb] = mb;
else if (ea[lb].length === 1 && !mb && xa[ea[lb][0]] && xa[ea[lb][0]].classe === "ramal_descarga") ra[lb] = xa[ea[lb][0]].descargaDe;
fa[lb].forEach(function (pb) {
var qb = ca.arestas[pb], rb;
if (ra[lb]) rb = "ramal_descarga";
else if (qb.vertical && qb.aplicacao !== "ramal" && (za[pb] !== false || qa[lb])) rb = "tubo_queda";
else if (qa[lb] || qb.aplicacao === "subcoletor") rb = "subcoletor";
else rb = "ramal_esgoto";
xa[pb] = { porAmb: ua[lb], semAmb: va[lb], e: qb, uhc: ma[lb], pend: na[lb], dnMinAc: oa[lb], temBacia: pa[lb], temTQ: qa[lb], classe: rb, descargaDe: ra[lb] || null,
travado: !!Z[qb.trecho], passos: [], pendencias: [], dn: null, status: "pendente" };
if (ob.peca && p[ob.peca.peca]) xa[pb].saiDeDesconector = ob.peca.peca;
});
});
ia.forEach(function (lb) {
var mb = ca.nos[lb]; if (!mb.peca || mb.peca.peca !== "caixa_sifonada") return;
var nb = ma[lb], ob = C(mb.peca), pb = mb.peca.id, qb = "caixa sifonada " + pb;
if (na[lb]) { da(pb, "caixa sifonada pelo ΣUHC", null, null, "mm", null, null, ["pendente: UHC a montante"], null); return; }
var rb = R.linhas("es.caixa_sifonada.dn", null, qb);
if (!rb) { da(pb, "caixa sifonada pelo ΣUHC", ob, null, "mm", null, null, ["pendente: tabela da caixa sifonada"], null); return; }
var sb = rb.filter(function (xb) { return d(xb.uhc_max, null) != null && d(xb.dn_caixa, null) != null && d(xb.uhc_max, 0) >= nb; }).sort(function (xb, yb) { return xb.uhc_max - yb.uhc_max; });
var tb = V.fonte("es.caixa_sifonada.dn");
if (!sb.length) {
var ub = Math.max.apply(null, rb.map(function (xb) { return d(xb.uhc_max, 0); }));
da(pb, "caixa sifonada pelo ΣUHC", nb, ub, "UHC", nb / ub, false, ["ΣUHC = " + nb + " acima do máximo da tabela (" + ub + ")"], tb);
z(_.avisos, "erro", qb + " recebe " + nb + " UHC, acima do máximo da tabela (" + ub + ")", [pb], { texto: "dividir a contribuição com uma caixa sifonada adicional" });
return;
}
var vb = d(sb[0].dn_caixa, 0);
_.caixas.push({ id: pb, uhc: nb, dnReq: vb, corpo: ob, saida: B(mb.peca) });
if (ob == null) {
R.pendencia("es.caixa_sifonada.corpo[" + pb + "]", "DN do corpo da caixa não identificado na peça", qb);
da(pb, "caixa sifonada pelo ΣUHC", null, vb, "mm", null, null, ["ΣUHC = " + nb + " → caixa DN ≥ " + vb + "; corpo da peça desconhecido"], tb);
return;
}
var wb = ob >= vb;
da(pb, "caixa sifonada pelo ΣUHC", ob, vb, "mm", vb / ob, wb, ["ΣUHC = " + nb + " ≤ " + sb[0].uhc_max + " → caixa DN ≥ " + vb + "; peça DN " + ob], tb);
if (!wb) z(_.avisos, "erro", qb + " DN " + ob + " recebe " + nb + " UHC: a tabela pede caixa DN " + vb, [pb], { texto: "trocar a caixa sifonada por uma de DN " + vb + " (ou dividir a contribuição)" });
});
var Ca = {}, Da = {};
ia.forEach(function (lb) {
fa[lb].forEach(function (mb) {
var nb = xa[mb]; if (!nb || nb.classe !== "tubo_queda") return;
var ob = ea[lb].filter(function (qb) { return xa[qb] && xa[qb].classe === "tubo_queda"; })[0];
var pb = ob ? Ca[ob] : "TQ" + Object.keys(Da).length;
Ca[mb] = pb; (Da[pb] = Da[pb] || []).push(mb);
});
});
var Ea = c(Q.pavimentos).map(function (lb) { return d(lb.cota, null); }).filter(function (lb) { return lb != null; }).sort(function (lb, mb) { return lb - mb; });
var Fa = T.TOL;
function Ga(lb) { var mb = -1; Ea.forEach(function (nb, ob) { if (lb >= nb - Fa) mb = ob; }); return mb; }
var Ha = {};
Object.keys(Da).forEach(function (lb) {
var mb = Da[lb], nb = {}, ob = mb[mb.length - 1];
mb.forEach(function (qb) {
var rb = ca.arestas[qb].de;
ea[rb].forEach(function (tb) { if (Ca[tb] !== lb && xa[tb]) { var ub = Ea.length ? Ga(ca.nos[rb].y) : Math.round(ca.nos[rb].y / Fa); nb[ub] = (nb[ub] || 0) + xa[tb].uhc; } });
if (la[rb]) { var sb = Ea.length ? Ga(ca.nos[rb].y) : Math.round(ca.nos[rb].y / Fa); nb[sb] = (nb[sb] || 0) + (la[rb].uhc || 0); }
});
var pb = ca.arestas[mb[0]].de;
Ha[lb] = { trechos: mb.map(function (qb) { return ca.arestas[qb].trecho; }), base: ob, topo: pb, uhc: xa[ob].uhc, pavimentos: Object.keys(nb).length, porPavimento: nb,
comprimento_m: mb.reduce(function (qb, rb) { return qb + ca.arestas[rb].comprimento; }, 0), dn: null };
});
if (Object.keys(Da).length && !Ea.length) z(_.avisos, "info", "pavimentos não informados: cada nível de chegada no tubo de queda conta como um pavimento", [], { texto: "informar entrada.pavimentos (nome e cota)" });
var ba = !!aa && /^residencial/.test(aa);
function Ia(lb) {
if (!ba || W.somarTodosUhc) return { uhc: lb.uhc, passo: ba ? "residencial: somadas todas as UHC (opção conservadora)" : null };
if (!wa) { $("UHC no coletor (5.1.4.2)", "prédio residencial sem banheiro identificável no modelo: somadas TODAS as UHC (lado seguro)"); return { uhc: lb.uhc, passo: null }; }
var mb = Object.keys(lb.porAmb || {}).reduce(function (nb, ob) { return nb + lb.porAmb[ob]; }, 0) + (lb.semAmb || 0);
return { uhc: mb, passo: "5.1.4.2 (residencial): no coletor/subcoletor conta só o aparelho de maior descarga de cada banheiro: ΣUHC = " + mb + " (soma de todos: " + lb.uhc + ")" };
}
var Ja = R.linhas("es.ramal_esgoto", null, "ramal de esgoto"), Ka = null, La = null;
function Ma(lb) { var mb = T.MATERIAIS[lb]; return mb ? mb.dns.slice().sort(function (nb, ob) { return nb - ob; }) : []; }
function Na(lb, mb) { var nb = Ma(lb).filter(function (ob) { return ob >= mb; }); return nb.length ? nb[0] : null; }
Object.keys(Da).forEach(function (lb) {
var mb = Ha[lb], nb = xa[mb.base];
if (nb.pend) return;
Ka = Ka || R.linhas("es.tubo_queda", null, "tubo de queda");
if (!Ka) return;
var ob = Math.max.apply(null, [0].concat(Object.keys(mb.porPavimento).map(function (sb) { return mb.porPavimento[sb]; })));
var pb = {};
Ka.forEach(function (sb) {
var tb = sb.pavimentos_max === "*" ? Infinity : d(sb.pavimentos_max, null);
if (tb == null || tb < mb.pavimentos) return;
var ub = d(sb.dn, 0); if (!pb[ub] || tb < pb[ub].pm) pb[ub] = { pm: tb, l: sb };
});
var qb = Object.keys(pb).map(function (sb) { return pb[sb].l; })
.filter(function (sb) { return d(sb.uhc_max, 0) >= mb.uhc && (d(sb.uhc_max_pavimento, null) == null || d(sb.uhc_max_pavimento, 0) >= ob); })
.sort(function (sb, tb) { return d(sb.dn, 0) - d(tb.dn, 0); })[0] || null;
mb.maxPorPavimento = ob;
var rb = "uhc_max";
mb.linha = qb; mb.coluna = rb;
});
ia.forEach(function (lb) {
fa[lb].forEach(function (mb) {
var nb = xa[mb], ob = nb.e, pb = null;
if (nb.pend) { nb.pendencias.push("UHC de aparelho a montante"); nb.passos.push("pendente: falta UHC a montante"); return; }
if (nb.classe === "ramal_descarga") {
var qb = nb.descargaDe;
if (!qb || qb.dnMin == null) { nb.pendencias.push("DN mínimo do aparelho"); return; }
pb = qb.dnMin; nb.passos.push("ramal de descarga de " + qb.aparelho + ": DN mínimo " + qb.dnMin + " (UHC " + qb.uhc + ")");
} else if (nb.classe === "ramal_esgoto") {
if (!Ja) { nb.pendencias.push("es.ramal_esgoto"); return; }
var rb = D(Ja, "uhc_max", nb.uhc);
if (!rb) { nb.pendencias.push("UHC " + nb.uhc + " acima da tabela de ramal"); nb.passos.push("UHC " + nb.uhc + " acima do maior ramal da tabela: passe a subcoletor/tubo de queda"); return; }
pb = d(rb.dn, 0); nb.passos.push("ramal de esgoto: ΣUHC = " + nb.uhc + " ≤ " + rb.uhc_max + " → DN " + rb.dn);
} else if (nb.classe === "tubo_queda") {
var sb = Ha[Ca[mb]];
if (!sb.linha) { nb.pendencias.push(Ka ? "UHC " + sb.uhc + " (" + sb.pavimentos + " pavimentos) acima da tabela de tubo de queda" : "es.tubo_queda"); return; }
pb = d(sb.linha.dn, 0);
nb.passos.push("tubo de queda (" + sb.pavimentos + " pavimento(s), linha até " + sb.linha.pavimentos_max + "): ΣUHC na base = " + sb.uhc + " ≤ " + sb.linha.uhc_max + (sb.linha.uhc_max_pavimento != null ? "; maior por pavimento " + sb.maxPorPavimento + " ≤ " + sb.linha.uhc_max_pavimento : "") + " → DN " + sb.linha.dn);
} else {
La = La || R.linhas("es.coletor", null, "subcoletor");
if (!La) { nb.pendencias.push("es.coletor"); return; }
var tb = ob.inclinacao == null ? null : ob.inclinacao;
var ub = La.map(function (Ib) { return d(Ib.declividade_pct, null); }).filter(function (Ib) { return Ib != null && tb != null && Ib <= tb + j + i; });
if (!ub.length) { nb.pendencias.push("declividade " + l(tb) + "% abaixo da menor da tabela de coletor"); nb.passos.push("declividade do trecho abaixo da menor da tabela"); return; }
var vb = Math.max.apply(null, ub);
var wb = Ia(nb);
var xb = D(La.filter(function (Ib) { return d(Ib.declividade_pct, null) === vb; }), "uhc_max", wb.uhc);
if (wb.passo) nb.passos.push(wb.passo);
if (!xb) { nb.pendencias.push("UHC " + nb.uhc + " acima da tabela de coletor a " + vb + "%"); return; }
pb = d(xb.dn, 0); nb.passos.push("subcoletor a " + l(vb) + "% (declividade do trecho " + l(tb) + "%): ΣUHC = " + wb.uhc + " ≤ " + xb.uhc_max + " → DN " + xb.dn);
var yb = R.consulta("es8160.coletor_dn_min", null, "valor", "coletor");
if (yb.ok && pb < d(yb.valor, 0)) { pb = d(yb.valor, 0); nb.passos.push("DN mínimo do coletor predial = " + pb + " (5.1.4.1)"); }
}
var zb = ea[lb].map(function (Ib) { return xa[Ib] && xa[Ib].dn; }).filter(function (Ib) { return Ib != null; });
var Ab = Math.max.apply(null, [pb, nb.dnMinAc].concat(zb));
if (Ab > pb) nb.passos.push("DN ≥ " + Ab + " (" + (Ab === nb.dnMinAc ? "DN mínimo de aparelho a montante" : "DN não diminui a jusante") + ")");
nb.dnReq = Ab;
if (nb.travado) { nb.dn = ob.dn; if (ob.dn < Ab) nb.reprovadoTravado = true; }
else {
var Bb = Na(ob.material, Ab);
if (Bb == null) {
nb.dn = null; nb.pendencias.push("DN " + Ab + " acima do maior DN comercial de " + ob.material);
if (ob.material !== "pvc_esgoto_enterrado" && Na("pvc_esgoto_enterrado", Ab) != null)
z(_.avisos, "aviso", "trecho " + ob.trecho + ": DN " + Ab + " acima do maior DN de " + ob.material + " — se for enterrado (rede/ramal predial), use o PVC ocre da NBR 7362:2025", [ob.trecho],
{ texto: "trocar " + ob.trecho + " para pvc_esgoto_enterrado (NBR 7362, DN " + Na("pvc_esgoto_enterrado", Ab) + ")", ops: [{ op: "instAlterar", id: ob.trecho, material: "pvc_esgoto_enterrado" }] });
return;
}
nb.dn = Bb;
if (!ob.vertical && ob.inclinacao != null && ob.dn != null && Bb < ob.dn) {
var Cb = R.linhas("es.declividade_minima", null, "declividade") || [];
var Db = function (Ib) { var Jb = Cb.filter(function (Kb) { return Kb.dn_max === "*" || d(Kb.dn_max, 0) >= Ib; }).sort(function (Kb, Lb) { return (Kb.dn_max === "*" ? Infinity : Kb.dn_max) - (Lb.dn_max === "*" ? Infinity : Lb.dn_max); })[0]; return Jb ? d(Jb.declividade_pct, null) : null; };
var Eb = ob.inclinacao, Fb = Db(ob.dn), Gb = Db(Bb);
if (Fb != null && Gb != null && Eb >= Fb - i && Gb > Eb + i) {
var Hb = Bb; while (Hb != null && Hb < ob.dn && (Db(Hb) == null || Db(Hb) > Eb + i)) Hb = Na(ob.material, Hb + 1);
if (Hb != null && Hb <= ob.dn && Hb !== Bb) { nb.passos.push("DN " + Hb + " (não " + Bb + "): o trecho foi desenhado a " + l(Eb) + "%, e a declividade mínima do DN " + Bb + " é " + l(Gb) + "% — o DN " + Hb + " atende a " + l(Db(Hb)) + "% (NBR 8160, declividade mínima por DN)"); nb.dn = Hb; }
}
}
}
});
});
Object.keys(Da).forEach(function (lb) {
var mb = Da[lb].map(function (ob) { return xa[ob].dn; }).filter(function (ob) { return ob != null; });
if (!mb.length) return;
var nb = Math.max.apply(null, mb);
Da[lb].forEach(function (ob) { if (!xa[ob].travado && xa[ob].dn != null && xa[ob].dn < nb) { xa[ob].dn = nb; xa[ob].passos.push("DN da base do tubo de queda (" + nb + ")"); } });
Ha[lb].dn = nb;
});
ca.ordemA.forEach(function (lb) {
var mb = xa[lb]; if (!mb) return;
var nb = mb.e;
if (mb.dn != null && !mb.pendencias.length) {
if (mb.reprovadoTravado) { da(nb.trecho, "DN mínimo (" + mb.classe.replace("_", " ") + ")", nb.dn, mb.dnReq, "mm", mb.dnReq / nb.dn, false, mb.passos, null); z(_.avisos, "erro", "trecho travado " + nb.trecho + " com DN " + nb.dn + " abaixo do exigido (" + mb.dnReq + ")", [nb.trecho], { texto: "destravar ou trocar para DN " + mb.dnReq }); }
else da(nb.trecho, "DN (" + mb.classe.replace("_", " ") + ")", mb.dn, mb.dnReq, "mm", mb.dnReq / mb.dn, true, mb.passos, null);
}
var ob = mb.dn != null ? mb.dn : nb.dn;
if (!nb.vertical && ob != null) {
var pb = R.linhas("es.declividade_minima", null, "declividade");
if (pb) {
var qb = pb.filter(function (Bb) { return Bb.dn_max === "*" || d(Bb.dn_max, 0) >= ob; }).sort(function (Bb, Cb) { return (Bb.dn_max === "*" ? Infinity : Bb.dn_max) - (Cb.dn_max === "*" ? Infinity : Cb.dn_max); })[0];
if (!qb) { R.pendencia("es.declividade_minima[dn=" + ob + "]", "sem linha de declividade para DN " + ob, "trecho " + nb.trecho); mb.pendencias.push("declividade mínima DN " + ob); }
else {
var rb = d(qb.declividade_pct, 0), sb = nb.inclinacao == null ? 0 : nb.inclinacao, tb = sb >= rb - j - i;
mb.declMin = rb;
da(nb.trecho, "declividade mínima", sb, rb, "%", sb > 0 ? rb / sb : null, tb, ["i = " + k(sb) + "% " + (tb ? "≥" : "<") + " " + k(rb) + "% (DN " + ob + ")"], V.fonte("es.declividade_minima"));
if (!tb) {
var ub = nb.de === nb.a ? nb.pa : nb.pb, vb = nb.de === nb.a ? nb.pb : nb.pa, wb = Math.sqrt((vb.x - ub.x) * (vb.x - ub.x) + (vb.z - ub.z) * (vb.z - ub.z)), xb = ub.y - rb / 100 * wb;
mb.reprovado = true;
z(_.avisos, "erro", "trecho " + nb.trecho + ": declividade " + l(sb) + "% abaixo da mínima de " + l(rb) + "% para DN " + ob, [nb.trecho],
{ texto: "aumentar a declividade para " + l(rb) + "%: cota de saída " + l(xb) + " m (hoje " + l(vb.y) + " m) — ajuste a jusante junto" });
}
}
} else mb.pendencias.push("es.declividade_minima");
}
if (mb.classe === "subcoletor" && !nb.vertical && nb.inclinacao != null) {
var yb = R.consulta("es8160.declividade_maxima", null, "valor", "trecho " + nb.trecho);
if (yb.ok) { var zb = d(yb.valor, 0), Ab = nb.inclinacao <= zb + i;
da(nb.trecho, "declividade máxima (subcoletor/coletor)", nb.inclinacao, zb, "%", nb.inclinacao / zb, Ab, ["i = " + l(nb.inclinacao) + "% ≤ " + l(zb) + "% (NBR 8160:1999, 4.2.5.2)"], yb.fonte);
if (!Ab) { mb.reprovado = true; z(_.avisos, "erro", "trecho " + nb.trecho + ": declividade " + l(nb.inclinacao) + "% acima da máxima de " + l(zb) + "% no coletor/subcoletor", [nb.trecho], { texto: "reduzir a declividade para no máximo " + l(zb) + "% (degrau com caixa de inspeção, se preciso)" }); } }
}
mb.status = mb.pendencias.length ? "pendente" : (mb.reprovado || mb.reprovadoTravado ? "reprovado" : "ok");
if (mb.pendencias.length) {
R.pendencia("es.trecho[" + nb.trecho + "]", mb.pendencias.join("; "), "trecho " + nb.trecho + " (" + mb.classe.replace("_", " ") + ")");
da(nb.trecho, "DN (" + mb.classe.replace("_", " ") + ")", mb.dn, mb.dnReq == null ? null : mb.dnReq, "mm", null, null, mb.passos.concat(["pendente: " + mb.pendencias.join("; ")]), null);
}
_.trechos.push({ id: nb.trecho, aresta: lb, parte: nb.parte, de: nb.de, para: nb.para, classe: mb.classe, material: nb.material, dnModelo: nb.dn, dn: mb.dn, dnReq: mb.dnReq == null ? null : mb.dnReq,
uhc: mb.pend ? null : mb.uhc, declividade_pct: nb.vertical ? null : nb.inclinacao, declividadeMin_pct: mb.declMin == null ? null : mb.declMin,
tuboQueda: Ca[lb] || null, travado: mb.travado, status: mb.status, passos: mb.passos, pendencias: mb.pendencias });
});
var Oa = U.montar(S, Y, ["ventilacao"]);
var Pa = {};
Oa.ordemN.forEach(function (lb) {
var mb = Oa.nos[lb], nb = null;
ca.ordemN.forEach(function (ob) { var pb = ca.nos[ob], qb = pb.x - mb.x, rb = pb.y - mb.y, sb = pb.z - mb.z; if (!nb && Math.sqrt(qb * qb + rb * rb + sb * sb) <= Fa) nb = { no: ob }; });
if (!nb) ca.ordemA.forEach(function (ob) {
if (nb) return;
var pb = ca.arestas[ob], qb = pb.pa, rb = pb.pb, sb = { x: rb.x - qb.x, y: rb.y - qb.y, z: rb.z - qb.z }, tb = sb.x * sb.x + sb.y * sb.y + sb.z * sb.z;
var ub = ((mb.x - qb.x) * sb.x + (mb.y - qb.y) * sb.y + (mb.z - qb.z) * sb.z) / tb;
if (ub <= 0 || ub >= 1) return;
var vb = qb.x + sb.x * ub - mb.x, wb = qb.y + sb.y * ub - mb.y, xb = qb.z + sb.z * ub - mb.z;
if (Math.sqrt(vb * vb + wb * wb + xb * xb) <= Fa) nb = { aresta: ob, no: pb.de, t: pb.a === pb.de ? ub : 1 - ub };
});
if (nb) Pa[lb] = nb;
});
var Qa = {}, Ra = [];
Oa.ordemN.forEach(function (lb) {
if (Qa[lb] != null) return;
var mb = Ra.length, nb = [lb], ob = [], pb = {};
Qa[lb] = mb;
while (nb.length) { var qb = nb.pop(); ob.push(qb); Oa.nos[qb].arestas.forEach(function (rb) { pb[rb] = 1; var sb = Oa.outro(Oa.arestas[rb], qb); if (Qa[sb] == null) { Qa[sb] = mb; nb.push(sb); } }); }
Ra.push({ nos: ob, arestas: Object.keys(pb) });
});
var Sa = {}, Ta = {};
var Ua = {}, Va = {}, Wa = [];
Ra.forEach(function (lb, mb) {
var nb = lb.nos.filter(function (Ib) { return Pa[Ib]; }).map(function (Ib) { return Pa[Ib]; });
var ob = nb.filter(function (Ib) { return Ib.no && Object.keys(Ha).some(function (Jb) { return Ha[Jb].topo === Ib.no; }); });
var pb = nb.filter(function (Ib) { var Jb = Ib.aresta ? [Ib.aresta] : ea[Ib.no].concat(fa[Ib.no]); return Jb.some(function (Kb) { return Ca[Kb]; }); });
var qb = !nb.length ? "solta" : (ob.length === nb.length ? "primaria" : (pb.length ? "coluna" : "ramal"));
nb.forEach(function (Ib) { if (Ib.aresta) Ta[Ib.aresta] = Math.min(Ta[Ib.aresta] == null ? 1 : Ta[Ib.aresta], Ib.t); else Sa[Ib.no] = 1; });
ob.forEach(function (Ib) { Object.keys(Ha).forEach(function (Jb) { if (Ha[Jb].topo === Ib.no) Ua[Jb] = 1; }); });
if (qb === "coluna") Object.keys(Ha).forEach(function (Ib) { if (pb.some(function (Jb) { var Kb = Jb.aresta ? [Jb.aresta] : ea[Jb.no].concat(fa[Jb.no]); return Kb.some(function (Lb) { return Ca[Lb] === Ib; }); })) Va[Ib] = 1; });
Wa.push({ ci: mb, tipo: qb, cts: nb, arestas: lb.arestas, nos: lb.nos });
var rb = lb.arestas.reduce(function (Ib, Jb) { return Ib + Oa.arestas[Jb].comprimento; }, 0), sb = null, tb = [], ub = null, vb = [];
var wb = nb.reduce(function (Ib, Jb) { return Math.max(Ib, ma[Jb.no] || 0); }, 0), xb = nb.some(function (Ib) { return pa[Ib.no]; });
if (qb === "ramal") {
var yb = null;
nb.forEach(function (Ib) {
var Jb = Ib.aresta ? ca.arestas[Ib.aresta].para : Ib.no, Kb = 0;
while (Jb != null && ea[Jb].length < 2 && fa[Jb] && fa[Jb].length && Kb++ <= ca.ordemA.length) { var Lb = xa[fa[Jb][0]]; if (Lb && (Lb.classe === "tubo_queda" || Lb.classe === "subcoletor")) { Jb = null; break; } Jb = ca.arestas[fa[Jb][0]].para; }
if (Jb != null && ea[Jb].concat(fa[Jb] || []).some(function (Mb) { return xa[Mb] && (xa[Mb].classe === "tubo_queda" || xa[Mb].classe === "subcoletor"); })) Jb = null;
if (Jb != null && ea[Jb].length >= 2 && (ma[Jb] || 0) > wb) { wb = ma[Jb] || 0; xb = xb || !!pa[Jb]; yb = Jb; }
});
if (yb != null) tb.push("grupo ventilado = aparelhos que chegam à junção a jusante da tomada (" + wb + " UHC, " + (xb ? "com" : "sem") + " bacia)");
var zb = R.linhas("es.ventilacao.ramal", null, "ramal de ventilação");
if (!zb) vb.push("es.ventilacao.ramal");
else {
var Ab = D(zb.filter(function (Ib) { return d(Ib.com_bacia, 0) === (xb ? 1 : 0); }), "uhc_max", wb);
if (Ab) { sb = d(Ab.dn, 0); tb.push("ramal de ventilação " + (xb ? "com" : "sem") + " bacia: UHC " + wb + " ≤ " + Ab.uhc_max + " → DN " + Ab.dn); ub = V.fonte("es.ventilacao.ramal"); }
else vb.push("UHC " + wb + " acima da tabela de ramal de ventilação");
}
} else if (qb === "coluna") {
var Bb = R.linhas("es.ventilacao.coluna", null, "coluna de ventilação");
var Cb = Object.keys(Ha).filter(function (Ib) { return pb.some(function (Jb) { var Kb = Jb.aresta ? [Jb.aresta] : ea[Jb.no].concat(fa[Jb.no]); return Kb.some(function (Lb) { return Ca[Lb] === Ib; }); }); });
var Db = Cb.length ? Ha[Cb[0]] : null;
if (!Bb) vb.push("es.ventilacao.coluna");
else if (!Db || Db.dn == null) vb.push("DN do tubo de queda ventilado");
else {
var Eb = Bb.filter(function (Ib) { return d(Ib.dn_tq, 0) === Db.dn && d(Ib.uhc_max, 0) >= Db.uhc && d(Ib.comprimento_max_m, 0) >= rb; }).sort(function (Ib, Jb) { return Ib.dn - Jb.dn; });
if (Eb.length) { sb = d(Eb[0].dn, 0); tb.push("coluna de ventilação do TQ DN " + Db.dn + " (UHC " + Db.uhc + ", comprimento " + l(rb) + " m ≤ " + Eb[0].comprimento_max_m + " m) → DN " + Eb[0].dn); ub = V.fonte("es.ventilacao.coluna"); }
else vb.push("nenhuma linha da coluna de ventilação para TQ DN " + Db.dn + ", UHC " + Db.uhc + ", " + l(rb) + " m");
}
} else if (qb === "primaria") {
var Fb = Object.keys(Ha).filter(function (Ib) { return ob.some(function (Jb) { return Ha[Ib].topo === Jb.no; }); })[0];
var Gb = Fb ? Ha[Fb].dn : null;
if (Gb == null) vb.push("DN do tubo de queda ventilado (ventilação primária)");
else { sb = Gb; tb.push("ventilação primária = prolongamento do tubo de queda " + Fb + ": DN ≥ DN do TQ = " + Gb + " (decisão do RT)"); }
}
else z(_.avisos, "aviso", "ventilação sem ligação com o esgoto (" + lb.arestas.length + " trecho(s))", lb.arestas.map(function (Ib) { return Oa.arestas[Ib].trecho; }), { texto: "ligar a ventilação ao ramal ou ao tubo de queda" });
var Hb = sb != null && qb !== "primaria" && lb.arestas.some(function (Ib) { var Jb = Oa.arestas[Ib]; return Jb && Jb.pa && Jb.pb && c(S.pecas).some(function (Kb) { return Kb.peca === "terminal_ventilacao" && (Math.hypot(Kb.x - Jb.pb.x, Kb.y - Jb.pb.y, Kb.z - Jb.pb.z) <= 0.02 || Math.hypot(Kb.x - Jb.pa.x, Kb.y - Jb.pa.y, Kb.z - Jb.pa.z) <= 0.02); }); });
if (Hb) tb.push("termina no terminal de ventilação próprio: a Tabela 8 é o mínimo (DN " + sb + "); o DN 50 do projeto depois da caixa (decisão 13/11/2026) fica onde o motor o pôs");
vb.forEach(function (Ib) { R.pendencia(/^es\./.test(Ib) ? Ib : "es.ventilacao." + qb, Ib, "ventilação"); });
lb.arestas.forEach(function (Ib) {
var Jb = Oa.arestas[Ib], Kb = !!Z[Jb.trecho], Lb = sb == null ? Jb.dn : (Kb ? Jb.dn : (Na(Jb.material, Math.max(sb, 0)) || null));
if (Hb && Lb != null && d(Jb.dn, 0) > Lb) Lb = Jb.dn;
if (Lb != null && Lb < Jb.dn && d(Jb.comprimento, F) <= E && c(S.pecas).some(function (Nb) { return Nb.peca === "terminal_ventilacao" && (Math.hypot(Nb.x - Jb.pb.x, Nb.y - Jb.pb.y, Nb.z - Jb.pb.z) <= 0.02 || Math.hypot(Nb.x - Jb.pa.x, Nb.y - Jb.pa.y, Nb.z - Jb.pa.z) <= 0.02); })) Lb = Jb.dn;
var Mb = vb.length ? "pendente" : (Kb && sb != null && Jb.dn < sb ? "reprovado" : "ok");
_.ventilacao.push({ id: Jb.trecho, aresta: Ib, tipo: qb, componente: mb, dn: Lb, dnModelo: Jb.dn, dnReq: sb, uhc: wb, comprimento_m: rb, travado: Kb, status: Mb, passos: tb, fonte: ub, pendencias: vb });
if (sb != null) da(Jb.trecho, "DN da ventilação (" + qb + ")", Lb, sb, "mm", Lb ? sb / Lb : null, Mb !== "reprovado", tb, ub);
});
});
var Xa = function (lb) { var mb = V.consulta("es8160.ventilacao_regras", { parametro: lb }, "valor"); if (mb.ok) R.consulta("es8160.ventilacao_regras", { parametro: lb }, "valor", "ventilação"); return mb.ok ? d(mb.valor, null) : null; };
var Ya = ca.ordemN.map(function (lb) { return ca.nos[lb].y; }), Za = Ya.length ? Math.max.apply(null, Ya) - Math.min.apply(null, Ya) : 0;
var _a = Object.keys(Ha).some(function (lb) { return Ua[lb] && Ha[lb].dn != null && Ha[lb].dn >= (Xa("ventilador_predio_terreo_dn") || Infinity); });
var $a = {};
Object.keys(Ha).forEach(function (lb) {
if (Ua[lb]) return;
var mb = Ha[lb], nb = Xa("dispensa_prolongamento_fracao_altura"), ob = Xa("dispensa_prolongamento_uhc_max");
if (_a && nb != null && ob != null && mb.comprimento_m <= nb * Za && mb.uhc <= ob && Va[lb]) {
$a[lb] = 1; Ua[lb] = 1;
da(mb.trechos[0], "dispensa do prolongamento do tubo de queda (4.3.12)", mb.uhc, ob, "UHC", mb.uhc / ob, true, ["prédio com ventilador primário DN 100; TQ " + lb + ": " + l(mb.comprimento_m) + " m ≤ " + l(nb) + " × " + l(Za) + " m; " + mb.uhc + " UHC ≤ " + ob + "; coluna de ventilação ligada (NBR 8160:1999, 4.3.12)"], V.fonte("es8160.ventilacao_regras"));
}
});
Object.keys(Ha).forEach(function (lb) {
if ($a[lb]) return;
if (!Ua[lb]) z(_.avisos, "erro", "tubo de queda " + lb + " (" + Ha[lb].trechos.join(", ") + ") sem ventilação primária no topo", [Ha[lb].trechos[0]],
{ texto: "prolongar o tubo de queda acima da cobertura como ventilação (trecho de ventilação saindo do topo, cota " + l(ca.nos[Ha[lb].topo].y) + " m)" });
da(Ha[lb].trechos[0], "ventilação primária do tubo de queda", Ua[lb] ? 1 : 0, 1, "", null, !!Ua[lb], [Ua[lb] ? "topo ligado à ventilação" : "topo sem ventilação"], null);
});
var ab = {};
Object.keys(Ha).forEach(function (lb) {
var mb = (Q.anexoC || {})[lb] || (Q.anexoC || {})["*"]; if (!mb) return;
var nb = N(mb); ab[lb] = nb; _.anexoC = _.anexoC || {}; _.anexoC[lb] = nb;
da(Ha[lb].trechos[0], "suficiência da ventilação primária (Anexo C)", nb.Dr, nb.Das, "Pa", nb.Das ? nb.Dr / nb.Das : null, nb.suficiente === null ? null : nb.suficiente, nb.passos, V.fonte("es8160.anexo_c"));
if (nb.suficiente === false) z(_.avisos, "erro", "tubo de queda " + lb + ": a ventilação primária NÃO basta (Anexo C) — exige ventilação secundária", [Ha[lb].trechos[0]], { texto: "prever ventilação secundária (ramais/coluna de ventilação) ou mudar a geometria (DN do TQ, desconectores)" });
});
function bb(lb) { var mb = null; Object.keys(Da).forEach(function (nb) { if (Da[nb].some(function (ob) { return ca.arestas[ob].de === lb || ca.arestas[ob].para === lb; }) && ab[nb]) mb = ab[nb].suficiente; }); return mb; }
var cb = null;
var db = {};
Wa.filter(function (lb) { return lb.tipo === "ramal"; }).forEach(function (lb) {
lb.cts.forEach(function (mb) {
var nb = mb.aresta ? ca.arestas[mb.aresta].para : mb.no, ob = mb.aresta ? (1 - mb.t) * ca.arestas[mb.aresta].comprimento : 0, pb = 0;
while (nb != null && pb++ <= ca.ordemA.length + 1) {
if (db[nb] == null || ob < db[nb]) db[nb] = ob;
if (!fa[nb] || !fa[nb].length) break;
var qb = ca.arestas[fa[nb][0]], rb = xa[qb.id]; if (rb && (rb.classe === "tubo_queda" || rb.classe === "subcoletor")) break;
ob += qb.comprimento; nb = qb.para;
}
});
});
function eb(lb) { if (Sa[lb]) return true; return Object.keys(Ha).some(function (mb) { return Ua[mb] && Da[mb].some(function (nb) { return ca.arestas[nb].de === lb || ca.arestas[nb].para === lb; }); }); }
_.pontos.forEach(function (lb) {
var mb = ca.nos[lb.no], nb = (mb.peca && p[mb.peca.peca]) || (lb.aparelho && r[lb.aparelho]);
var ob = lb.no, pb = 0, qb = eb(ob) ? ob : null, rb = false, sb = false, tb = false, ub = 0, vb = null;
var wb = 0, xb = db[ob] != null ? db[ob] : null;
while (fa[ob] && fa[ob].length && ub++ <= ca.ordemA.length) {
var yb = ca.arestas[fa[ob][0]], zb = xa[yb.id];
if (zb && (zb.classe === "tubo_queda" || zb.classe === "subcoletor")) { if (!tb) vb = yb.de; tb = true; }
if (qb == null && Ta[yb.id] != null) { pb += Ta[yb.id] * yb.comprimento; qb = yb.id; }
if (qb == null) pb += yb.comprimento;
ob = yb.para; wb += yb.comprimento;
if (!tb && qb == null && db[ob] != null && (xb == null || wb + db[ob] < xb)) xb = wb + db[ob];
if (!tb && ca.nos[ob].peca && p[ca.nos[ob].peca.peca]) { rb = true; if (qb == null) sb = true; }
if (qb == null && eb(ob)) qb = ob;
if (qb != null && (rb || tb)) break;
}
if (lb.tipoPeca && o[lb.tipoPeca] && !rb)
z(_.avisos, "erro", "a máquina de lavar roupa (" + lb.peca + ") não tem sifão: a espera não passa por caixa sifonada nem ralo sifonado antes do tubo de queda/coletor, e o gás do esgoto volta pelo ponto", [lb.peca], { texto: "ligar a espera da máquina a uma caixa sifonada (ou pôr sifão na espera)" });
if (mb.aparelho && !mb.peca && lb.aparelho && s[lb.aparelho] && !rb)
z(_.avisos, "erro", "sem desconector: " + lb.aparelho.replace(/_/g, " ") + " (" + (lb.famInst || lb.no) + ") não tem sifão próprio e o esgoto não passa por caixa sifonada nem ralo sifonado antes do tubo de queda/coletor: o gás do esgoto volta pelo ponto", [String(lb.famInst || lb.no)], { texto: "ligar o ponto a uma caixa sifonada ou ralo sifonado" });
if (mb.peca && mb.peca.peca === "ralo_seco" && !rb)
z(_.avisos, "erro", "ralo seco " + mb.peca.id + " não passa por caixa sifonada nem ralo sifonado antes do tubo de queda/coletor: o gás do esgoto volta pelo ralo", [mb.peca.id], { texto: "ligar o ralo seco a uma caixa sifonada" });
if (!nb) return;
if (sb) return;
if (t[lb.aparelho] && tb) {
var Ab = 0, Bb = true, Cb = lb.no, Db = null, Eb = 0;
while (fa[Cb] && fa[Cb].length && Eb++ <= ca.ordemA.length) { Db = ca.arestas[fa[Cb][0]]; if (!xa[Db.id] || xa[Db.id].classe === "tubo_queda") break; if (xa[Db.id].classe !== "ramal_descarga") Bb = false; Ab += Db.comprimento; Cb = Db.para; }
var Fb = Xa("ramal_bacia_dispensa_comprimento_max_m"), Gb = Cb, Hb = null;
Object.keys(Da).forEach(function (Qb) { Da[Qb].forEach(function (Rb) { if (ca.arestas[Rb].de === Gb || ca.arestas[Rb].para === Gb) Hb = Qb; }); });
var Ib = Ga(ca.nos[Gb].y), Jb = Hb != null && Da[Hb].some(function (Qb) { var Rb = ca.arestas[Qb].para; return ca.nos[Rb].y < ca.nos[Gb].y && Ga(ca.nos[Rb].y) === Ib && ea[Rb].some(function (Sb) { return Ca[Sb] !== Hb && (Ta[Sb] != null || Sa[ca.arestas[Sb].de]); }); });
if (Fb != null && Bb && Ab <= Fb + i && Jb) {
da(lb.famInst || lb.peca, "ventilação do ramal da bacia dispensada (4.3.18)", Ab, Fb, "m", Ab / Fb, true, ["ramal exclusivo da bacia com " + l(Ab) + " m ≤ " + l(Fb) + " m até o TQ, que recebe logo abaixo outro ramal ventilado no mesmo pavimento (NBR 8160:1999, 4.3.18)"], V.fonte("es8160.ventilacao_regras"));
return;
}
}
if (tb && bb(vb) === true) { da(lb.famInst || lb.peca, "ventilação do desconector", null, null, "m", null, true, ["ventilação secundária dispensada: ventilação primária suficiente pelo Anexo C da NBR 8160:1999"], null); return; }
var Kb = fa[lb.no][0], Lb = Kb && xa[Kb] ? xa[Kb].dn : null, Mb = false;
if (xb != null && (qb == null || xb < pb - i)) { pb = xb; qb = "juncao"; Mb = true; }
if (qb == null) { z(_.avisos, "aviso", "desconector " + (lb.famInst || lb.peca) + " sem ventilação a jusante", [lb.famInst || lb.peca], { texto: "ventilar o ramal ou ligar a um tubo de queda com ventilação primária" }); da(lb.famInst || lb.peca, "ventilação do desconector", null, null, "m", null, false, ["nenhuma ventilação a jusante"], null); return; }
if (Lb == null) return;
cb = cb || R.linhas("es.ventilacao.distancia_maxima", null, "distância do desconector");
if (!cb) return;
var Nb = cb.filter(function (Qb) { return d(Qb.dn_ramal, 0) === Lb; })[0];
if (!Nb) { R.pendencia("es.ventilacao.distancia_maxima[dn_ramal=" + Lb + "]", "sem linha para o ramal DN " + Lb, "desconector " + (lb.famInst || lb.peca)); return; }
var Ob = d(Nb.distancia_m, 0), Pb = pb <= Ob + i;
da(lb.famInst || lb.peca, "distância do desconector à ventilação", pb, Ob, "m", Ob > 0 ? pb / Ob : null, Pb, ["L = " + l(pb) + " m ≤ " + l(Ob) + " m (ramal DN " + Lb + ")" + (Mb ? " — pelo tubo até a junção e pelo ramo vizinho até a tomada da ventilação" : "")], V.fonte("es.ventilacao.distancia_maxima"));
if (!Pb) z(_.avisos, "erro", "desconector " + (lb.famInst || lb.peca) + " a " + l(pb) + " m da ventilação (máximo " + l(Ob) + " m para DN " + Lb + ")", [lb.famInst || lb.peca], { texto: "pôr um ramal de ventilação a no máximo " + l(Ob) + " m do desconector" });
});
gb();
fb();
function fb() {
var lb = V.consulta("tubo.nbr5688.series", { serie: "SN" }, "ct_c"), mb = {}; c(W.descargasQuentes).forEach(function (ob) { mb[ob] = 1; });
var nb = /^maquina_lavar/;
_.pontos.forEach(function (ob) {
var pb = ob.peca ? c(Y.instalacoes && Y.instalacoes.pecas).filter(function (Cb) { return String(Cb.id) === String(ob.peca); })[0] : null;
var qb = ob.aparelho === "maquina_lavar_roupa", rb = qb && !!pb && pb.aquecimento === true;
if (!((nb.test(ob.aparelho || "") && !qb) || rb || mb[ob.famInst] || mb[ob.peca])) return;
var sb = ob.no, tb = 0, ub = [], vb = [], wb = {};
while (fa[sb] && fa[sb].length && tb++ <= ca.ordemA.length) {
var xb = ca.arestas[fa[sb][0]], yb = xa[fa[sb][0]];
if (!yb || (yb.classe !== "ramal_descarga" && yb.classe !== "ramal_esgoto")) break;
if (ca.nos[sb].peca && p[ca.nos[sb].peca.peca]) break;
if (xb.trecho != null && !wb[xb.trecho]) { wb[xb.trecho] = 1; if (xb.material === "pvc_esgoto") ub.push(xb.trecho); if (xb.material === "pvc_esgoto_enterrado") vb.push(xb.trecho); }
sb = xb.para;
}
var zb = ob.famInst || ob.peca;
if (ub.length) {
var Ab = lb.ok ? d(lb.valor, null) : null;
if (lb.ok) R.consulta("tubo.nbr5688.series", { serie: "SN" }, "ct_c", "descarga quente " + zb);
z(_.avisos, "aviso", "ramal de " + zb + " (descarga quente) em PVC série normal" + (Ab != null ? " — classe de temperatura CT " + Ab + " °C" : "") + " (NBR 5688): usar a série reforçada", ub,
{ texto: "trocar os trechos " + ub.join(", ") + " para PVC série reforçada (CT 75 °C)", ops: ub.map(function (Cb) { return { op: "instAlterar", id: Cb, material: "pvc_serie_r" }; }) });
}
if (vb.length) {
var Bb = V.consulta("tubo.nbr7362.uso", { parametro: "temperatura_max_c" }, "valor");
if (Bb.ok) R.consulta("tubo.nbr7362.uso", { parametro: "temperatura_max_c" }, "valor", "descarga quente " + zb);
z(_.avisos, "aviso", "descarga quente de " + zb + " chega direto ao tubo enterrado (NBR 7362: fluido ≤ " + (Bb.ok ? l(d(Bb.valor, 0)) : "?") + " °C)", vb, { texto: "resfriar antes (caixa/ramal predial) ou confirmar a temperatura de descarga" });
}
});
}
function gb() {
function lb(Jb) { var Kb = {}, Lb = []; (function Mb(Nb) { if (Kb[Nb]) return; Kb[Nb] = 1; if (la[Nb]) Lb.push(la[Nb]); ea[Nb].forEach(function (Ob) { Mb(ca.arestas[Ob].de); }); })(Jb); return Lb; }
function mb(Jb) { var Kb = V.consulta("es8160.inspecao", { parametro: Jb }, "valor"); if (Kb.ok) R.consulta("es8160.inspecao", { parametro: Jb }, "valor", "inspeção"); return Kb.ok ? d(Kb.valor, null) : null; }
function nb(Jb) { var Kb = V.consulta("es8160.zonas_sobrepressao", { zona: Jb }, "fator_d"); if (Kb.ok) R.consulta("es8160.zonas_sobrepressao", { zona: Jb }, "fator_d", "zonas de sobrepressão"); return Kb.ok ? d(Kb.valor, null) : null; }
var ob = /^(pia_cozinha|tanque|maquina_lavar)/, pb = /^(pia_cozinha|maquina_lavar_louca)/;
ia.forEach(function (Jb) {
var Kb = ea[Jb].filter(function (Nb) { var Ob = xa[Nb]; return Ob && Ob.classe === "ramal_descarga" && Ob.descargaDe && t[Ob.descargaDe.aparelho]; })[0];
if (!Kb || ea[Jb].length < 2 || !fa[Jb].length) return;
var Lb = ca.arestas[fa[Jb][0]];
var Mb = ea[Jb].filter(function (Nb) { return Nb !== Kb && ca.arestas[Nb].trecho !== Lb.trecho; });
if (Mb.length && ca.arestas[Kb].vertical !== Lb.vertical) z(_.avisos, "erro", "ligação de outro ramal no joelho/curva do ramal de descarga da bacia (nó " + Jb + "): proibido (NBR 8160:1999, 4.2.3.5)", ea[Jb].map(function (Nb) { return ca.arestas[Nb].trecho; }),
{ texto: "levar o outro ramal a uma junção no trecho reto do ramal da bacia (ou à caixa sifonada/TQ)" });
});
ia.forEach(function (Jb) {
var Kb = ca.nos[Jb]; if (!Kb.peca || Kb.peca.peca !== "caixa_sifonada") return;
var Lb = lb(Jb).filter(function (Ob) { return Ob.no !== Jb; }), Mb = Lb.some(function (Ob) { return /^mictorio/.test(Ob.aparelho || ""); }), Nb = Lb.some(function (Ob) { return !/^mictorio/.test(Ob.aparelho || ""); });
if (Mb && Nb) z(_.avisos, "erro", "caixa sifonada " + Kb.peca.id + " recebe mictório e outros aparelhos: a de mictório tem tampa cega e não recebe outro (NBR 8160:1999, 4.2.2.4)", [Kb.peca.id], { texto: "caixa sifonada exclusiva para o mictório" });
});
Object.keys(Da).forEach(function (Jb) {
var Kb = Ha[Jb], Lb = ca.arestas[Da[Jb][Da[Jb].length - 1]].para, Mb = ca.nos[Lb].y;
var Nb = lb(Lb).filter(function ($b) { return $b.aparelho; }), Ob = {};
Nb.forEach(function ($b) { if (pb.test($b.aparelho)) Ob[Ga(ca.nos[$b.no].y)] = 1; });
if (Object.keys(Ob).length >= 2) {
var Pb = Nb.filter(function ($b) { return !pb.test($b.aparelho) && $b.aparelho !== "caixa_gordura"; });
if (Pb.length) z(_.avisos, "erro", "tubo de queda " + Jb + " recebe pia de cozinha/máquina de lavar louça de vários pavimentos junto com outros aparelhos: precisa ser TQ ESPECIAL, exclusivo (NBR 8160:1999, 4.2.4.4)", [Kb.trechos[0]], { texto: "separar as pias/máquinas de louça num tubo de queda exclusivo, com ventilação primária, que desce para a caixa de gordura coletiva" });
var Qb = ia.filter(function ($b) { var ac = ca.nos[$b]; return ac.peca && ac.peca.peca === "caixa_gordura" && ac.y > Mb + i; }).filter(function ($b) { var ac = {}, bc = false; (function cc(dc) { if (ac[dc] || bc) return; ac[dc] = 1; if (dc === Lb) bc = true; fa[dc].forEach(function (ec) { cc(ca.arestas[ec].para); }); })($b); return bc; });
if (Qb.length) z(_.avisos, "erro", "caixa de gordura individual nos andares (" + Qb.map(function ($b) { return ca.nos[$b].peca.id; }).join(", ") + ") num TQ de vários pavimentos: proibida (NBR 8160:1999, 4.2.6.1)", Qb.map(function ($b) { return ca.nos[$b].peca.id; }), { texto: "retirar as caixas de gordura dos andares; caixa de gordura COLETIVA no pé do tubo de queda" });
var Rb = Nb.filter(function ($b) { return /^pia_cozinha/.test($b.aparelho); }).length, Sb = I({ cozinhas: Rb, uso: aa });
z(_.avisos, "info", "tubo de queda " + Jb + " de pias em vários pavimentos: caixa de gordura COLETIVA no pé — " + (Sb.tipo ? Sb.tipo + " (" + Rb + " cozinhas)" : "tipo pendente: " + Sb.motivo), [Kb.trechos[0]], null);
}
if (Kb.pavimentos >= 2 && Nb.some(function ($b) { return ob.test($b.aparelho); }) && Kb.dn != null) {
var Tb = nb("tq_montante_base"), Ub = nb("coletor_jusante_base"), Vb = Kb.dn / h, Wb = [];
if (Tb != null) Da[Jb].forEach(function ($b) { var ac = ca.arestas[$b].de; if (ca.nos[ac].y < Mb + Tb * Vb - i && ea[ac].some(function (bc) { return Ca[bc] !== Jb; })) Wb.push(ac); });
if (Ub != null) { var Xb = 0, Yb = Lb, Zb = 0; while (fa[Yb] && fa[Yb].length && Zb++ <= ca.ordemA.length) { var _b = ca.arestas[fa[Yb][0]]; Xb += _b.comprimento; Yb = _b.para; if (Xb >= Ub * Vb) break; if (ea[Yb].length > 1) Wb.push(Yb); } }
Oa.ordemN.forEach(function ($b) { var ac = Pa[$b]; if (ac && ac.no && ca.nos[ac.no].y < Mb + (Tb || 0) * Vb - i && Da[Jb].some(function (bc) { return ca.arestas[bc].de === ac.no; })) Wb.push(ac.no); });
if (Tb == null || Ub == null) da(Kb.trechos[0], "zonas de sobrepressão (4.2.4.3)", null, null, "", null, null, ["pendente: fatores das zonas (es8160.zonas_sobrepressao)"], null);
else {
da(Kb.trechos[0], "zonas de sobrepressão (4.2.4.3)", Wb.length, 0, "ligações", null, !Wb.length, ["prédio com " + Kb.pavimentos + " andares e aparelho de espuma: sem ligação de esgoto/ventilação a menos de " + Tb + "·D = " + l(Tb * Vb) + " m acima da base do TQ e a menos de " + Ub + "·D = " + l(Ub * Vb) + " m a jusante dela (NBR 8160:1999, 4.2.4.3)"], V.fonte("es8160.zonas_sobrepressao"));
if (Wb.length) z(_.avisos, "erro", "ligação na zona de sobrepressão do tubo de queda " + Jb + " (nó(s) " + Wb.join(", ") + ")", [Kb.trechos[0]], { texto: "subir a ligação para mais de " + l(Tb * Vb) + " m acima da base do TQ ou levá-la além de " + l(Ub * Vb) + " m a jusante" });
}
}
});
var qb = ia.filter(function (Jb) { return ca.nos[Jb].peca && ca.nos[Jb].peca.peca === "til"; });
if (qb.length && !W.tilComoInspecao) z(_.avisos, "aviso", "TIL no modelo (" + qb.map(function (Jb) { return ca.nos[Jb].peca.id; }).join(", ") + ") não conta como dispositivo de inspeção: a NBR 7362 o admite onde a concessionária aceitar", qb.map(function (Jb) { return ca.nos[Jb].peca.id; }),
{ texto: "confirmar com a concessionária e declarar opcoes.tilComoInspecao = true, ou usar caixa de inspeção" });
if (qb.length && W.tilComoInspecao) {
_.premissas.push({ item: "TIL como dispositivo de inspeção", valor: "declarado pelo projetista (NBR 7362:2025, Tabelas 15–17: onde a concessionária aceitar)", origem: "entrada" });
var rb = V.consulta("tubo.nbr7362.uso", { parametro: "til_dn_min" }, "valor"), sb = V.consulta("tubo.nbr7362.uso", { parametro: "til_dn_max" }, "valor");
qb.forEach(function (Jb) {
var Kb = Math.max.apply(null, ea[Jb].concat(fa[Jb]).map(function (Ob) { return ca.arestas[Ob].dn || 0; })), Lb = ca.nos[Jb].peca;
var Mb = ea[Jb].concat(fa[Jb]).every(function (Ob) { return ca.arestas[Ob].material === "pvc_esgoto_enterrado"; });
if (rb.ok && sb.ok) { R.consulta("tubo.nbr7362.uso", { parametro: "til_dn_min" }, "valor", "TIL " + Lb.id); var Nb = Kb >= d(rb.valor, 0) && Kb <= d(sb.valor, 0) && Mb;
da(Lb.id, "TIL na rede enterrada (NBR 7362, Tabelas 15–17)", Kb, d(sb.valor, 0), "DN", null, Nb, ["DN " + Kb + " entre " + rb.valor + " e " + sb.valor + (Mb ? "; tubos ligados em PVC ocre enterrado" : "; ⚠ tubo ligado fora do PVC ocre enterrado (NBR 7362)")], rb.fonte);
if (!Nb) z(_.avisos, "erro", "TIL " + Lb.id + ": " + (Mb ? "DN " + Kb + " fora de " + rb.valor + "–" + sb.valor : "ligado a tubo que não é o PVC ocre enterrado"), [Lb.id], { texto: Mb ? "ajustar o DN do TIL" : "usar pvc_esgoto_enterrado nos trechos do TIL, ou caixa de inspeção" }); }
});
}
var tb = ia.filter(function (Jb) { return ca.nos[Jb].peca && (ca.nos[Jb].peca.peca === "caixa_inspecao" || (W.tilComoInspecao && ca.nos[Jb].peca.peca === "til")); }), ub = Object.keys(xa).some(function (Jb) { return xa[Jb].classe === "subcoletor"; });
if (ub && !tb.length) {
R.pendencia("modelo.inspecao", "nenhuma caixa de inspeção no modelo: as distâncias da NBR 8160 (4.2.6.2: 25 m entre dispositivos, 15 m até a ligação pública, 10 m de bacia/CG/CS) não foram verificadas", "inspeção");
da("esgoto", "dispositivos de inspeção (4.2.6.2)", null, null, "m", null, null, ["pendente: colocar as caixas de inspeção no modelo (biblioteca hid-caixa-inspecao)"], null);
} else if (tb.length) {
var vb = mb("entre_dispositivos_max"), wb = mb("ligacao_publica_max"), xb = mb("bacia_cg_cs_ate_inspecao_max"), yb = mb("ci_ao_tq_min_predio_mais_2pav");
var zb = {}; tb.forEach(function (Jb) { zb[Jb] = 1; });
function anda(Jb, Kb) { var Lb = 0, Mb = Jb, Nb = 0; while (fa[Mb] && fa[Mb].length && Nb++ <= ca.ordemA.length) { var Ob = ca.arestas[fa[Mb][0]]; Lb += Ob.comprimento; Mb = Ob.para; if (Kb(Mb, Ob)) return { L: Lb, no: Mb, fim: false }; } return { L: Lb, no: Mb, fim: true }; }
tb.forEach(function (Jb) {
var Kb = anda(Jb, function (_b) { return zb[_b]; }), Lb = ca.nos[Jb].peca;
if (!Kb.fim && vb != null) { var Mb = Kb.L <= vb + i; da(Lb.id, "distância entre dispositivos de inspeção (4.2.6.2)", Kb.L, vb, "m", Kb.L / vb, Mb, ["até " + ca.nos[Kb.no].peca.id + ": " + l(Kb.L) + " m ≤ " + l(vb) + " m"], V.fonte("es8160.inspecao")); if (!Mb) z(_.avisos, "erro", "caixas de inspeção " + Lb.id + " → " + ca.nos[Kb.no].peca.id + " a " + l(Kb.L) + " m (máximo " + l(vb) + " m)", [Lb.id], { texto: "intercalar outra caixa de inspeção" }); }
if (Kb.fim && wb != null) { var Nb = Kb.L <= wb + i; da(Lb.id, "distância até a ligação pública (4.2.6.2)", Kb.L, wb, "m", Kb.L / wb, Nb, ["da última inspeção até a saída: " + l(Kb.L) + " m ≤ " + l(wb) + " m"], V.fonte("es8160.inspecao")); if (!Nb) z(_.avisos, "erro", "última caixa de inspeção " + Lb.id + " a " + l(Kb.L) + " m da ligação pública (máximo " + l(wb) + " m)", [Lb.id], { texto: "aproximar a caixa de inspeção da saída" }); }
var Ob = { texto: "trocar por caixa de inspeção de alvenaria de 0,60 m (a composição SINAPI sai da profundidade)", ops: [{ op: "instAlterar", id: Lb.id, tipoCaixa: "alvenaria", tampa: "concreto" }] };
var Pb = ea[Jb].concat(fa[Jb]).some(function (_b) { return xa[_b] && (xa[_b].classe === "subcoletor" || (xa[_b].e && (xa[_b].e.redeParte === "coletor" || xa[_b].e.redeParte === "saida"))); }) || !ea[Jb].concat(fa[Jb]).some(function (_b) { return xa[_b] && /^ramal/.test(xa[_b].classe || ""); });
var Qb = Lb.tipoCaixa === "tigre" && Pb && ea[Jb].length <= 1;
if (Qb) da(Lb.id, "dispositivo de inspeção na rede enterrada (4.2.5.5): tubos que chegam", ea[Jb].length, 1, "un", ea[Jb].length, true, ["uma entrada e uma saída: inspeciona o tubo, sem ligação de ramais"], V.fonte("es8160.inspecao"));
if (Lb.dispositivo && Pb && !Qb) z(_.avisos, "erro", "inspeção " + Lb.id + " é o DISPOSITIVO de PVC Ø " + l(d(Lb.diametro_m, 0)) + " m ligando " + ea[Jb].length + " tubos no coletor/subcoletor enterrado: a NBR 8160 (4.2.5.5 e 5.1.5.3) pede caixa de inspeção (ou poço de visita) — o dispositivo só vale fora dele", [Lb.id], Ob);
if (Lb.pv) {
var Rb = [{ par: "Dimensão mínima em planta (lado ou diâmetro interno)", v: Lb.diametro_m, nome: "Ø do balão do poço de visita (5.1.5.3 b)", grav: "erro" },
{ par: "Chaminé de acesso: diâmetro interno mínimo", v: d(Lb.chamineAltura_m, 0) > i ? Lb.chamine_m : null, nome: "Ø da chaminé do poço de visita (5.1.5.3 f)", grav: "erro" },
{ par: "Câmara de trabalho (balão): altura mínima", v: Lb.balao_m, nome: "altura do balão do poço de visita (5.1.5.3 f)", grav: "aviso" }];
Rb.forEach(function (_b) {
if (_b.v == null) return;
var $b = R.consulta("es.poco_visita", { parametro: _b.par }, "valor", "poço de visita"); if (!$b.ok) return;
var ac = d($b.valor, 0), bc = d(_b.v, 0), cc = bc >= ac - i;
da(Lb.id, _b.nome, bc, ac, "m", ac / Math.max(i, bc), cc, [l(bc) + " m ≥ " + l(ac) + " m"], $b.fonte);
if (!cc) z(_.avisos, _b.grav, "poço de visita " + Lb.id + ": " + _b.nome + " = " + l(bc) + " m, abaixo de " + l(ac) + " m (NBR 8160 5.1.5.3)", [Lb.id], _b.grav === "aviso" ? { texto: "conferir a cota da rede (PV raso) ou aprofundar o poço" } : null);
});
return;
}
var Sb = Lb.forma === "prismatica";
var Tb = V.consulta("es.caixa_inspecao", { parametro: Sb ? "Caixa prismática: lado interno mínimo" : "Caixa cilíndrica: diâmetro interno mínimo" }, "valor"), Ub = Sb ? Lb.lado_m : Lb.diametro_m;
if (Tb.ok && Ub != null && !(Lb.dispositivo && (!Pb || Qb))) { var Vb = d(Tb.valor, 0), Wb = Ub >= Vb - i; R.consulta("es.caixa_inspecao", { parametro: Sb ? "Caixa prismática: lado interno mínimo" : "Caixa cilíndrica: diâmetro interno mínimo" }, "valor", "caixa de inspeção");
da(Lb.id, (Sb ? "lado" : "diâmetro") + " da caixa de inspeção (5.1.5.3)", Ub, Vb, "m", Vb / Ub, Wb, [(Sb ? "lado " : "Ø ") + l(Ub) + " m ≥ " + l(Vb) + " m"], Tb.fonte);
if (!Wb && !Lb.dispositivo) z(_.avisos, "erro", "caixa de inspeção " + Lb.id + " com " + (Sb ? "lado " : "Ø ") + l(Ub) + " m: a NBR 8160 (5.1.5.3) pede " + (Sb ? "lado" : "Ø") + " ≥ " + l(Vb) + " m", [Lb.id], Ob); }
var Xb = V.consulta("es.caixa_inspecao", { parametro: "Profundidade máxima" }, "valor");
if (Xb.ok && Lb.prof_m != null && !Lb.dispositivo) { var Yb = d(Xb.valor, 0), Zb = Lb.prof_m <= Yb + i; R.consulta("es.caixa_inspecao", { parametro: "Profundidade máxima" }, "valor", "caixa de inspeção");
da(Lb.id, "profundidade da caixa de inspeção (5.1.5.3)", Lb.prof_m, Yb, "m", Lb.prof_m / Yb, Zb, ["profundidade " + l(Lb.prof_m) + " m ≤ " + l(Yb) + " m"], Xb.fonte);
if (!Zb) z(_.avisos, "erro", "caixa de inspeção " + Lb.id + " com " + l(Lb.prof_m) + " m de profundidade: acima de " + l(Yb) + " m a NBR 8160 (5.1.5.3) pede POÇO DE VISITA (lado ou Ø maior, com degraus) — sem composição de PV na base: a caixa ficou orçada pela maior composição (confira)", [Lb.id], { texto: "subir a rede (menos profundidade) ou projetar o poço de visita à parte" }); }
});
if (xb != null) _.pontos.forEach(function (Jb) {
var Kb = ca.nos[Jb.no], Lb = t[Jb.aparelho] || (Kb.peca && (Kb.peca.peca === "caixa_sifonada" || Kb.peca.peca === "caixa_gordura")); if (!Lb) return;
var Mb = anda(Jb.no, function (Ob, Pb) { return zb[Ob] || (xa[Pb.id] && xa[Pb.id].classe === "tubo_queda"); });
if (Mb.fim) return;
var Nb = Mb.L <= xb + i; da(Jb.famInst || Jb.peca, "distância até a inspeção (4.2.6.2)", Mb.L, xb, "m", Mb.L / xb, Nb, [l(Mb.L) + " m até o dispositivo de inspeção/TQ ≤ " + l(xb) + " m"], V.fonte("es8160.inspecao"));
if (!Nb) z(_.avisos, "erro", (Jb.famInst || Jb.peca) + " a " + l(Mb.L) + " m do dispositivo de inspeção (máximo " + l(xb) + " m)", [Jb.famInst || Jb.peca], { texto: "pôr uma caixa/peça de inspeção a no máximo " + l(xb) + " m" });
});
if (yb != null && Ea.length > 2) Object.keys(Da).forEach(function (Jb) {
var Kb = ca.arestas[Da[Jb][Da[Jb].length - 1]].para, Lb = anda(Kb, function (Nb) { return zb[Nb]; });
if (Lb.fim) return;
var Mb = Lb.L >= yb - i; da(Ha[Jb].trechos[0], "caixa de inspeção a partir do TQ (4.2.6.2)", Lb.L, yb, "m", yb / (Lb.L || i), Mb, ["prédio com mais de 2 pavimentos: CI a " + l(Lb.L) + " m da base do TQ ≥ " + l(yb) + " m"], V.fonte("es8160.inspecao"));
if (!Mb) z(_.avisos, "erro", "caixa de inspeção a " + l(Lb.L) + " m do tubo de queda " + Jb + " (mínimo " + l(yb) + " m em prédio com mais de 2 pavimentos)", [Ha[Jb].trechos[0]], { texto: "afastar a caixa de inspeção para ≥ " + l(yb) + " m da base do TQ" });
});
}
var Ab = Xa("aclive_min_pct");
Oa.ordemA.forEach(function (Jb) {
var Kb = Oa.arestas[Jb]; if (Kb.vertical || Kb.tipo !== "tubo" || Ab == null) return;
var Lb = Math.abs(d(Kb.inclinacao, 0)), Mb = Lb >= Ab - i;
da(Kb.trecho, "aclive da ventilação horizontal (4.3.9)", Lb, Ab, "%", Lb > 0 ? Ab / Lb : null, Mb, ["|i| = " + l(Lb) + "% ≥ " + l(Ab) + "% (o líquido volta ao esgoto)"], V.fonte("es8160.ventilacao_regras"));
if (!Mb) z(_.avisos, "erro", "ventilação " + Kb.trecho + " horizontal com " + l(Lb) + "% (mínimo " + l(Ab) + "% de aclive)", [Kb.trecho], { texto: "dar " + l(Ab) + "% de aclive no sentido de quem sai do esgoto" });
});
var Bb = Q.cobertura, Cb = { acima: null };
Wa.filter(function (Jb) { return Jb.tipo === "primaria" || Jb.tipo === "coluna"; }).forEach(function (Jb) {
var Kb = Math.max.apply(null, Jb.nos.map(function (Pb) { return Oa.nos[Pb].y; })), Lb = Oa.arestas[Jb.arestas[0]].trecho;
if (!Bb || d(Bb.cota, null) == null) {
R.pendencia("entrada.cobertura", "cota e uso da cobertura não informados: a altura do terminal de ventilação (0,30 m / 2,00 m — NBR 8160:1999, 4.3.6) não foi verificada", "ventilação");
da(Lb, "terminal de ventilação acima da cobertura (4.3.6)", null, null, "m", null, null, ["pendente: informe entrada.cobertura { cota, usoLaje }"], null); return;
}
var Mb = Bb.usoLaje ? Xa("acima_laje_uso_min") : Xa("acima_cobertura_min");
Mb = Mb != null ? Mb : (function () { var Pb = V.consulta("es8160.terminal_ventilacao", { parametro: Bb.usoLaje ? "acima_laje_uso_min" : "acima_cobertura_min" }, "valor"); if (Pb.ok) R.consulta("es8160.terminal_ventilacao", { parametro: Bb.usoLaje ? "acima_laje_uso_min" : "acima_cobertura_min" }, "valor", "ventilação"); return Pb.ok ? d(Pb.valor, null) : null; })();
if (Mb == null) return;
var Nb = Kb - d(Bb.cota, 0), Ob = Nb >= Mb - i;
da(Lb, "terminal de ventilação acima da cobertura (4.3.6)", Nb, Mb, "m", Nb > 0 ? Mb / Nb : null, Ob, ["topo a " + l(Nb) + " m da cobertura ≥ " + l(Mb) + " m" + (Bb.usoLaje ? " (laje usada para outros fins)" : "")], V.fonte("es8160.terminal_ventilacao"));
if (!Ob) z(_.avisos, "erro", "terminal de ventilação " + Lb + " a " + l(Nb) + " m da cobertura (mínimo " + l(Mb) + " m)", [Lb], { texto: "prolongar o ventilador até " + l(d(Bb.cota, 0) + Mb) + " m" });
z(_.avisos, "info", "terminal de ventilação " + Lb + ": conferir o afastamento de 4,00 m de janelas, portas e vãos (ou 1,00 m acima da verga) — NBR 8160:1999, 4.3.5", [Lb], null);
});
if (Ea.length === 1 && ca.ordemA.length) {
var Db = Math.max.apply(null, ca.ordemA.map(function (Jb) { return Math.max(d(ca.nos[ca.arestas[Jb].de].y, -Infinity), d(ca.nos[ca.arestas[Jb].para].y, -Infinity)); }));
var Eb = Bb && d(Bb.cota, null) != null ? d(Bb.cota, 0) : Db;
var Fb = Wa.some(function (Jb) { return Jb.tipo !== "solta" && Math.max.apply(null, Jb.nos.map(function (Kb) { return d(Oa.nos[Kb].y, -Infinity); })) > Eb + i; });
da("ventilacao", "prédio térreo: tubo ventilador até acima da cobertura (4.3.11)", Fb ? 1 : 0, 1, "", null, Fb, [Fb ? "há ventilador ligado ao esgoto que passa da cobertura" : "nenhum ventilador ligado ao esgoto passa da cobertura"], V.fonte("es8160.ventilacao_regras"));
if (!Fb) z(_.avisos, "erro", "prédio de 1 pavimento sem tubo ventilador até acima da cobertura (NBR 8160:1999, 4.3.11)", [], { texto: "prolongar um ventilador acima da cobertura, ligado à caixa de inspeção, ao coletor, ao subcoletor ou ao ramal da bacia" });
}
var Gb = Xa("complementar_fracao_dn_ramal");
if (Gb != null) Wa.filter(function (Jb) { return Jb.tipo === "ramal"; }).forEach(function (Jb) {
var Kb = Math.max.apply(null, [0].concat(Jb.cts.map(function (Ob) { var Pb = Ob.aresta ? xa[Ob.aresta] : (ea[Ob.no].length ? xa[ea[Ob.no][0]] : null); return Pb && Pb.dn ? Pb.dn : 0; })));
var Lb = Math.max.apply(null, [0].concat(Jb.arestas.map(function (Ob) { return d(Oa.arestas[Ob].dn, 0); })));
if (!Kb) return;
var Mb = Lb >= Gb * Kb - i, Nb = Oa.arestas[Jb.arestas[0]].trecho;
da(Nb, "ventilador ≥ metade do DN do ramal de esgoto (5.2.2)", Lb, Gb * Kb, "mm", Lb ? Gb * Kb / Lb : null, Mb, ["DN " + Lb + " ≥ " + l(Gb) + " × " + Kb], V.fonte("es8160.ventilacao_regras"));
if (!Mb) z(_.avisos, "erro", "ventilação " + Nb + " DN " + Lb + " menor que a metade do ramal de esgoto (DN " + Kb + ")", [Nb], { texto: "usar DN ≥ " + Math.ceil(Gb * Kb) });
});
var Hb = Xa("bateria_suplementar_cada_bacias"), Ib = Xa("bateria_ramal_bacias_min_suplementar");
if (Hb != null && Ib != null) Object.keys(xa).forEach(function (Jb) {
var Kb = xa[Jb]; if (Kb.classe !== "ramal_esgoto") return;
var Lb = Kb.e.para; if (!fa[Lb].length || !xa[fa[Lb][0]] || xa[fa[Lb][0]].classe !== "tubo_queda") return;
var Mb = lb(Kb.e.de).filter(function (Tb) { return t[Tb.aparelho]; }); if (Mb.length < 2) return;
var Nb = {}, Ob = 0; (function Tb(Ub) { if (Nb[Ub]) return; Nb[Ub] = 1; if (Sa[Ub]) Ob++; ea[Ub].forEach(function (Vb) { if (Ta[Vb] != null) Ob++; Tb(ca.arestas[Vb].de); }); })(Kb.e.de);
if (Ta[Jb] != null) Ob++;
var Pb = Ca[fa[Lb][0]], Qb = Pb && Da[Pb].some(function (Tb) { var Ub = ca.arestas[Tb].de; return ca.nos[Ub].y > ca.nos[Lb].y + i && ea[Ub].some(function (Vb) { return Ca[Vb] !== Pb; }); });
var Rb = 1 + Math.floor((Mb.length - 1) / Hb) + (Mb.length > Ib && Qb ? 1 : 0), Sb = Ob >= Rb;
da(Kb.e.trecho, "bacias em bateria: ventilação de circuito/suplementar (4.3.19-4.3.21)", Ob, Rb, "ventiladores", Rb / (Ob || i), Sb, [Mb.length + " bacias no ramal: circuito entre a última e a penúltima + suplementar a cada " + Hb + (Mb.length > Ib && Qb ? " + suplementar entre o TQ e a 1ª bacia (mais de " + Ib + " bacias e aparelhos nos andares de cima)" : "") + " = " + Rb + "; ligados: " + Ob], V.fonte("es8160.ventilacao_regras"));
if (!Sb) z(_.avisos, "erro", "ramal " + Kb.e.trecho + " com " + Mb.length + " bacias em bateria: faltam ventiladores (" + Ob + " de " + Rb + ")", [Kb.e.trecho], { texto: "tubo ventilador de circuito entre a última e a penúltima bacia" + (Rb > 1 ? " e suplementar(es)" : "") });
});
}
function hb(lb, mb, nb) {
Object.keys(lb).forEach(function (ob) {
var pb = lb[ob].map(function (sb) { return mb[sb]; }).filter(Boolean);
if (!pb.length || pb.some(function (sb) { return sb.dn == null || (sb.pendencias && sb.pendencias.length) || sb.travado; })) return;
var qb = Math.max.apply(null, pb.map(function (sb) { return sb.dn; })), rb = pb[0][nb];
if (qb !== rb) { _.ops.push({ op: "instAlterar", id: ob, dn: qb }); _.opsDesfazer.push({ op: "instAlterar", id: ob, dn: rb }); }
});
}
var ib = {}; Object.keys(xa).forEach(function (lb) { ib[lb] = { dn: xa[lb].dn, pendencias: xa[lb].pendencias, travado: xa[lb].travado, dnModelo: xa[lb].e.dn }; });
hb(ca.partes, ib, "dnModelo");
var jb = {}; _.ventilacao.forEach(function (lb) { jb[lb.aresta] = { dn: lb.dnReq == null ? null : lb.dn, pendencias: lb.pendencias, travado: lb.travado, dnModelo: lb.dnModelo }; });
hb(Oa.partes, jb, "dnModelo");
_.tubosQueda = Object.keys(Ha).map(function (lb) { var mb = Ha[lb]; return { id: lb, trechos: mb.trechos, uhc: mb.uhc, pavimentos: mb.pavimentos, dn: mb.dn, comprimento_m: mb.comprimento_m, ventilacaoPrimaria: !!Ua[lb] }; });
var kb = _.trechos.map(function (lb) { return lb.status; }).concat(_.ventilacao.map(function (lb) { return lb.status; })).concat(_.verificacoes.map(function (lb) { return lb.status; }));
_.status = kb.indexOf("reprovado") >= 0 ? "reprovado" : (kb.indexOf("pendente") >= 0 || _.pontos.some(function (lb) { return lb.status === "pendente"; }) ? "pendente" : "ok");
if (_.avisos.some(function (lb) { return lb.gravidade === "erro"; }) && _.status === "ok") _.status = "reprovado";
return _;
}
var H = /^(restaurante|escola|hospital|quartel)/;
function I(Q) {
var R = g(); Q = Q || {};
var S = R.tabela("es8160.caixa_gordura_escolha"); if (!S) return { tipo: null, motivo: "tabela es8160.caixa_gordura_escolha" };
var T = d(Q.cozinhas, 0), U = null, V = !!(Q.uso && H.test(Q.uso));
if (!V) U = S.linhas.filter(function (Y) { return !Y.coletiva_obrigatoria && T >= d(Y.cozinhas_min, 0) && T <= d(Y.cozinhas_max, Infinity); })[0];
if (!U) U = S.linhas.filter(function (Y) { return Y.coletiva_obrigatoria; })[0];
if (!U) return { tipo: null, motivo: "sem linha para " + T + " cozinhas" };
var W = { tipo: U.tipo, diametro_m: U.diametro_m, septo_m: U.septo_m, retencao_L: U.retencao_L, dn_saida: U.dn_saida, passos: [T + " cozinha(s)" + (V ? " (uso " + Q.uso + ")" : "") + " → " + U.tipo], fonte: R.fonte("es8160.caixa_gordura_escolha") };
if (U.coletiva_obrigatoria || V) {
var X = R.consulta("es8160.cge", null, "a");
if (!X.ok || d(Q.pessoas, null) == null) { W.V_L = null; W.motivo = !X.ok ? X.motivo : "CGE: informe N = pessoas servidas no turno de maior afluxo"; W.passos.push("pendente: " + W.motivo); return W; }
W.V_L = d(X.valor, 0) * d(Q.pessoas, 0) + d(X.linha.b, 0); W.alturaMolhada_m = X.linha.altura_molhada_m;
W.passos.push("V = " + X.valor + "·N + " + X.linha.b + " = " + X.valor + " × " + Q.pessoas + " + " + X.linha.b + " = " + W.V_L + " L (CGE)");
} else W.V_L = U.retencao_L;
return W;
}
function J(Q) {
var R = g(), S = { Vu_m3: null, verificacoes: [], passos: [] }; Q = Q || {};
var T = Q.comBacias ? "com_bacias" : "sem_bacias";
function U(ga) { var ha = R.consulta("es8160.recalque", { parametro: ga }, T); return ha.ok ? d(ha.valor, null) : null; }
function V(ga, ha, ia, ja, ka) { S.verificacoes.push({ nome: ga, valor: ha, limite: ia, ok: ja, status: ja === null ? "pendente" : (ja ? "ok" : "reprovado"), passos: [ka], fonte: R.fonte("es8160.recalque") }); }
var W = d(Q.vazaoAfluente_Ls, null), X = d(Q.vazaoBomba_Ls, null), Y = d(Q.intervalo_min, U("intervalo_partidas_min_min")), Z = U("fator_vu_divisor");
if (X != null && Y != null && Z) { S.Vu_m3 = X * K / L * Y / Z; S.passos.push("Vu = Q·t/" + Z + " = " + l(X * K / L) + " m³/min × " + Y + " min / " + Z + " = " + l(S.Vu_m3) + " m³ (5.1.6)"); }
var _ = U("intervalo_partidas_min_min"); if (_ != null) V("intervalo entre partidas (5.1.6.8)", Y, _, Y == null ? null : Y >= _, "t = " + Y + " min ≥ " + _ + " min");
var $ = U("fator_bomba_afluente"); if ($ != null) V("vazão da bomba ≥ " + $ + " × afluente (5.1.6.9)", X, W == null ? null : $ * W, W == null || X == null ? null : X >= $ * W - i, "Qb = " + X + " L/s ≥ " + $ + " × " + W + " L/s");
var aa = U("detencao_max_min"); if (aa != null) { var ba = d(Q.volumeTotal_m3, null), ca = ba != null && W ? ba * L / W / K : null; V("tempo de detenção (5.1.6.11/12)", ca, aa, ca == null ? null : ca <= aa + i, "d = Vt/q = " + (ca == null ? "?" : l(ca)) + " min ≤ " + aa + " min"); }
var da = U("dn_recalque_min"); if (da != null) V("DN do recalque (5.1.6.3/4)", d(Q.dnRecalque, null), da, d(Q.dnRecalque, null) == null ? null : d(Q.dnRecalque, 0) >= da, "DN " + Q.dnRecalque + " ≥ " + da + (Q.comBacias ? " (com bacias)" : " (sem bacias)"));
var ea = U("bombas_min"); if (ea != null) V("número de bombas (5.1.6.3)", d(Q.nBombas, null), ea, d(Q.nBombas, null) == null ? null : d(Q.nBombas, 0) >= ea, Q.nBombas + " ≥ " + ea);
var fa = U("profundidade_min_m"); if (fa != null) V("profundidade da caixa coletora (5.1.6.3/4)", d(Q.profundidade_m, null), fa, d(Q.profundidade_m, null) == null ? null : d(Q.profundidade_m, 0) >= fa - i, "h = " + Q.profundidade_m + " m ≥ " + fa + " m abaixo do afluente mais baixo");
return S;
}
var K = 60, L = 1000;
function M(Q) {
var R = 4.9e5, S = 70, T = 0.4, U = 25, V = 3 / 5, W = 4;
Q = Q || {};
var X = d(Q.DTq, null), Y = d(Q.ls, null), Z = d(Q.nc, 0), _ = c(Q.kj), $ = c(Q.Qej);
if (X == null || Y == null || !_.length || _.length !== $.length) return { kTq: null, motivo: "kTq: informe DTq, ls (parte seca do TQ, m), nc (curvas na parte seca) e kj e Qej de cada ramal em uso simultâneo (Tabela C.5)" };
var aa = (1 + S * Y / X + T * Z) / Math.pow(X, W), ba = 0, ca = [], da = 0;
$.forEach(function (ea, fa) { ba += d(ea, 0); var ga = U * Math.pow(ba / X, V); ca.push(ga); da += d(_[fa], 0) / Math.pow(X - 2 * ga, W); });
da = 2 * da;
return { kTq: R * (aa + da), A: aa, B: da, e: ca, K: R };
}
function N(Q) {
var R = 0.102, S = 9.81, T = 1.5, U = 25, V = 176.77, W = 19.62, X = 2 / 5, Y = 3 / 5;
var Z = d(Q.gama, S), _ = [], $ = [], aa = { passos: _ };
c(Q.desconectores).forEach(function (ha) {
var ia = d(ha.Ce, 0) * d(Q.pi, 0) * (1 - d(Q.y, 0)) * d(Q.dt, 0), ja = d(ha.Ho, 0) - ia, ka = d(ha.Rv, 0);
var la = R * Z * d(ha.Ho, 0) / (1 + ka), ma = S * (1 + ka) * Math.min(ja, la), na = Math.min((1 + ka) * (1 + ka) * ja * Z / ka, (ka >= 1 ? ka : 1) * Z * d(ha.Ho, 0));
$.push({ id: ha.id, he: ia, Ha: ja, Hs: la, Da: ma, Sa: na });
_.push((ha.id || "desconector") + ": he = " + l(ia) + " mm; Ha = " + l(ja) + " mm; Hs = " + l(la) + " mm; Da = " + l(ma) + " Pa; Sa = " + l(na) + " Pa");
});
aa.desconectores = $;
aa.Das = $.length ? Math.min.apply(null, $.map(function (ha) { return ha.Da; })) : null;
aa.Sas = $.length ? Math.min.apply(null, $.map(function (ha) { return ha.Sa; })) : null;
aa.Ha_min = $.length ? Math.min.apply(null, $.map(function (ha) { return ha.Ha; })) : null;
var ba = 0; aa.e = c(Q.Qej).map(function (ha) { ba += d(ha, 0); return U * Math.pow(ba / d(Q.DTq, 1), Y); });
aa.Qar = d(Q.alfa, 0) * Math.pow(d(Q.QTq, 0), X) - T * d(Q.QTq, 0);
aa.kTq = d(Q.kTq, null); aa.kTqOrigem = aa.kTq != null ? "informado" : null;
if (aa.kTq == null) { var ca = M(Q); if (ca.kTq != null) { aa.kTq = ca.kTq; aa.kTqOrigem = "calculado"; aa.A = ca.A; aa.B = ca.B; _.push("kTq = 4,9·10⁵·(A + B): A = (1 + 70·ls/DTq + 0,4·nc)/DTq⁴ = " + ca.A.toExponential(3) + "; B = 2·Σ kj/(DTq − 2·et)⁴ = " + ca.B.toExponential(3) + " → kTq = " + ca.kTq.toFixed(4) + " (eqs. 15 a 18)"); } else aa.kTqMotivo = ca.motivo; }
aa.Dr_si = aa.kTq == null ? null : aa.kTq * aa.Qar * aa.Qar;
var da = d(Q.thetaI, 0) - d(Q.thetaE, 0);
aa.Dr_tv = V * (-W * d(Q.hTq, 0) * da / (d(Q.thetaI, 1) * d(Q.thetaE, 1)) + d(Q.eps, 0) * d(Q.Ve, 0) * d(Q.Ve, 0) / d(Q.thetaE, 1));
aa.Dr = aa.Dr_si == null ? null : Math.max(Math.abs(aa.Dr_si), Math.abs(aa.Dr_tv)) + d(Q.I1, 0) * d(Q.Dr_amb, 0);
_.push("Das = " + l(aa.Das) + " Pa; Sas = " + l(aa.Sas) + " Pa; Qar = α·QTq^(2/5) − 1,5·QTq = " + l(aa.Qar) + " L/s; e_j = " + aa.e.map(l).join(" e ") + " mm");
_.push(aa.Dr_si == null ? "pendente: " + (aa.kTqMotivo || "kTq não informado nem calculável") : "Dr,si = kTq·Qar² = " + (Math.round(aa.kTq * 1e4) / 1e4) + " × " + l(aa.Qar) + "² = " + l(aa.Dr_si) + " Pa; Dr,tv = " + l(aa.Dr_tv) + " Pa (eq. 19); Dr = " + l(aa.Dr) + " Pa");
if (aa.Dr == null) { aa.suficiente = null; return aa; }
var ea = aa.Das >= aa.Dr, fa = aa.Sas >= aa.Dr, ga = d(Q.Hr, null) == null ? null : aa.Ha_min >= d(Q.Hr, 0);
aa.suficiente = ea && fa && ga !== false;
_.push("Das " + l(aa.Das) + " ≥ Dr " + l(aa.Dr) + ": " + (ea ? "sim" : "não") + "; Sas " + l(aa.Sas) + " ≥ Sr (= Dr, premissa): " + (fa ? "sim" : "não") + "; Ha ≥ Hr: " + (ga === null ? "Hr não informado (não avaliado)" : (ga ? "sim" : "não")) + " → " + (aa.suficiente ? "ventilação primária SUFICIENTE" : "INSUFICIENTE: exige ventilação secundária"));
return aa;
}
function O(Q, R) {
var S = 40, T = 4.06, U = 1 / 5;
var V = g(), W = V.tabela("es8160.anexo_d"); if (!W) return { dn: null, motivo: "tabela es8160.anexo_d" };
var X = W.linhas.filter(function (_) { return _.grupo === "D2"; }).sort(function (_, $) { return _.dn - $.dn; }), Y = S * Q, Z = null;
X.forEach(function (_) { if (Z) return; var $ = T * Math.pow(d(_.valor, 0) * R * Y * Y, U); if ($ <= d(_.dn, 0)) Z = { dn: d(_.dn, 0), Dcv: $, f: d(_.valor, 0) }; });
return Z ? { dn: Z.dn, Dcv_mm: Z.Dcv, f: Z.f, Qar_Lmin: Y } : { dn: null, Qar_Lmin: Y, motivo: "Dcv acima do maior DN da Tabela D.2" };
}
var P = { VERSAO: 1, APARELHO_DA_FAMILIA: m, DESCONECTOR: p, calcular: G, caixaGordura: I, recalqueEsgoto: J, anexoC: N, kTqAnexoC: M, dcvAnexoD: O,
MICTORIO_DESCARGA: v, mictorioDe: x, SIFAO_PROPRIO: r, SEM_SIFAO: s, TAB3: u };
a.HidES = P;
if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
