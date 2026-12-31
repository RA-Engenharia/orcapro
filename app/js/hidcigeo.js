/*RA:dab2fc9c5bd10a8df29aa8230e4d4c57:e051873463d1bb6192c9b3a5733ef6bc*/
(function (a) {
"use strict";
function b(da, ea) { if (a[da]) return a[da]; if (typeof require === "function") { try { return require(ea); } catch (fa) {} } return null; }
function c() { return b("HidGeo", "./biminstgeo.js"); }
function d() { var da = b("HidGeoDados", "./biminstgeodados.js"); return da && da.pecas && da.pecas.caixa_inspecao ? da.pecas.caixa_inspecao["300"] : null; }
function e() { var da = b("HidCIDados", "./hidcidados.js"); return da && da.tigre ? da.tigre : null; }
function f(da) { return da === "tigre" ? e() : d(); }
function g(da, ea) { var fa = Number(da); return isFinite(fa) ? fa : ea; }
var h = 0.001;
var i = 1e-6;
var j = Math.SQRT2;
var k = {
chanfroFundo: 4,
colarinho: 12,
parede: 3,
folgaBolsa: 1.5
};
function l(da) { return Math.round(da * 10) / 10; }
var m = 4;
function n(da) { return da.map(function (ea) { return [ea[0] * h, ea[1] * h]; }); }
function o(da) { var ea = Math.sqrt(da[0] * da[0] + da[1] * da[1] + da[2] * da[2]); return ea > i ? [da[0] / ea, da[1] / ea, da[2] / ea] : [0, 0, 0]; }
function p(da, ea) { return [da[0] + ea[0], da[1] + ea[1], da[2] + ea[2]]; }
function q(da, ea) {
var fa = f(ea); if (!fa) return null;
var ga = g(da, 0) / h - fa.corpo.alt - fa.tampa.alt, ha = fa.prolongadores.slice().sort(function (na, oa) { return oa.util - na.util; }), ia = [];
var ja = ga >= -i;
var ka = Math.max(0, ga);
while (ka > i) {
var la = ha.filter(function (na) { return na.util >= ka - i; }).sort(function (na, oa) { return na.util - oa.util; })[0] || ha[0];
var ma = Math.min(la.util, ka);
ia.push({ codigo: la.codigo, descricao: la.descricao, comprimento_mm: l(ma), util_mm: la.util, total_mm: la.total, corte: ma < la.util - i, diam: la.diam, diamBolsa: la.diamBolsa });
ka -= ma;
}
return { corpo: fa.corpo, tampa: fa.tampa, prolongadores: ia, falta_mm: l(ga), cabe: ja };
}
var r = { tigre: /^t-tigre-27801056.*-ficha$/, pvc300: /^t-amanco-wavin-23122.*-ficha$/ };
var s = { "PVC cinza Tigre": 0x4d5869, "Tampa preta Tigre": 0x47484a, "Sombra da peça": 0x16191e, "Cinza escuro": 0x33363a, "Preto": 0x141516, "PVC bege Amanco": 0x989b7c, "Tampa bege Amanco": 0x9c8f72 };
var t = {}, u = 0.80;
function v(da) {
if (t["v" + da]) return t["v" + da];
var ea = b("HidFamilias", "./hidfamilias.js"), fa = null; if (!ea || !ea.todas) return null;
ea.todas().forEach(function (ha) { if (ha && ha.id === "hid-caixa-inspecao") fa = ha; });
var ga = fa && (fa.tipos || []).filter(function (ha) { return r[da].test(String(ha.id)); })[0];
return (t["v" + da] = ga ? ga.valores : null);
}
function w(da) {
var ea = da.v, fa = da.f, ga = fa.length / 3, ha = [], ia = {}, ja, ka, la, ma = [], na = [], oa = [], pa = da.esc ? [] : null, qa = {};
function ra(Ha) { return Math.round(ea[Ha * 3] * 1e5) + "," + Math.round(ea[Ha * 3 + 1] * 1e5) + "," + Math.round(ea[Ha * 3 + 2] * 1e5); }
for (ja = 0; ja < ga; ja++) {
var sa = fa[ja * 3], ta = fa[ja * 3 + 1], ua = fa[ja * 3 + 2], va = ea[ta * 3] - ea[sa * 3], wa = ea[ta * 3 + 1] - ea[sa * 3 + 1], xa = ea[ta * 3 + 2] - ea[sa * 3 + 2], ya = ea[ua * 3] - ea[sa * 3], za = ea[ua * 3 + 1] - ea[sa * 3 + 1], Aa = ea[ua * 3 + 2] - ea[sa * 3 + 2];
var Ba = [wa * Aa - xa * za, xa * ya - va * Aa, va * za - wa * ya], Ca = Math.sqrt(Ba[0] * Ba[0] + Ba[1] * Ba[1] + Ba[2] * Ba[2]);
ha.push(Ca > 1e-14 ? { n: Ba, u: [Ba[0] / Ca, Ba[1] / Ca, Ba[2] / Ca] } : null);
if (ha[ja]) for (ka = 0; ka < 3; ka++) { la = ra(fa[ja * 3 + ka]); (ia[la] = ia[la] || []).push(ja); }
}
for (ja = 0; ja < ga; ja++) {
if (!ha[ja]) continue;
for (ka = 0; ka < 3; ka++) {
var Da = fa[ja * 3 + ka], Ea = [0, 0, 0], Fa = ha[ja].u; la = ra(Da);
ia[la].forEach(function (Ha) { var Ia = ha[Ha]; if (Ia.u[0] * Fa[0] + Ia.u[1] * Fa[1] + Ia.u[2] * Fa[2] >= u) { Ea[0] += Ia.n[0]; Ea[1] += Ia.n[1]; Ea[2] += Ia.n[2]; } });
Ea = o(Ea); if (!Ea[0] && !Ea[1] && !Ea[2]) Ea = Fa;
var Ga = la + "|" + Math.round(Ea[0] * 200) + "," + Math.round(Ea[1] * 200) + "," + Math.round(Ea[2] * 200) + (pa ? "|" + Math.round(da.esc[Da] * 50) : "");
if (qa[Ga] == null) { qa[Ga] = ma.length / 3; ma.push(ea[Da * 3], ea[Da * 3 + 1], ea[Da * 3 + 2]); na.push(Ea[0], Ea[1], Ea[2]); if (pa) pa.push(da.esc[Da]); }
oa.push(qa[Ga]);
}
}
return { pos: ma, nrm: na, idx: oa, esc: pa };
}
function x(da, ea, fa) {
var ga = da + (ea ? "|l" : fa ? "|d" : ""), ha = fa ? b("HidCaixaFoto", "./hidcaixafoto.js") : null; if (t[ga] !== undefined) return t[ga];
var ia = v(da), ja = b("HidLouca", "./hidlouca.js"); if (!ia || !ja || !ja.gerar) return null;
var ka = !!ia.Estilo_amanco, la = { D: ia.Corpo_diametro, H: ia.Corpo_altura, Ft: ia.Tampa_lado, Gt: ia.Tampa_esp, Cx: ia.Largura_bocais, Cz: ia.Largura_bocais_z, Pr: 0, Dn: ia.DN_saida, tg: ia.Estilo_tigre ? 1 : 0, yb: ia.Bocas_abaixo_topo || 0, Fpt: ia.Porta_tampa_lado || 0, Pl: 0,
am: ka ? 1 : 0, gd: 0, ct: 1, cc: 0, Xs: ia.Bocal_saida || 0, Xe: ia.Bocal_entrada || 0, Ys: ia.Altura, dE: ia.Desnivel_entrada || 0, De: ia.DN_entrada };
var ma = null; function na() { return ja.gerar("caixa_inspecao", la, { nivel: ea ? 2 : 0 }); }
try { ma = ha && ha.detalhar ? ha.detalhar(na) : na(); } catch (oa) { ma = null; }
if (!ma || !ma.ok) return (t[ga] = null);
return (t[ga] = { partes: ma.partes.filter(function (oa) { return !oa.marca && oa.v.length && oa.f.length; }).map(function (oa) { return { id: oa.id, material: oa.material, m: w(oa) }; }),
total: (g(ia.Tampa_esp, 0) + g(ia.Corpo_altura, 0)), boca: g(ia.Tampa_esp, 0) + g(ia.Corpo_altura, 0) - g(ia.Altura, 0), entradaAcima: g(ia.Desnivel_entrada, 0), topoCorpo: g(ia.Tampa_esp, 0) });
}
function y(da) { return da === "tampa" || da === "porta-tampa" || da === "rasgos" || da === "sulcos"; }
function z(da, ea, fa, ga, ha, ia) {
var ja = c(), ka = {}, la = [], ma = fa + da.total;
da.partes.forEach(function (na) {
var oa = s[na.material] != null ? s[na.material] : s["PVC cinza Tigre"], pa = y(na.id), qa = ia ? na.id : (pa ? "t" : "c") + oa, ra = pa ? ea[1] : ma;
if (!ka[qa]) { ka[qa] = { papel: na.id === "tampa" || oa === s.Preto || oa === s["Cinza escuro"] ? "grelha" : "corpo", cor: oa, mat: na.material, malha: new ja.Malha() }; la.push(qa); if (ia) ka[qa].id = na.id; }
if (na.id === "tampa") ka[qa].papel = "grelha";
var sa = ka[qa].malha, ta = sa.pos.length / 3, ua = na.m, va, wa, xa;
sa.abrir();
for (va = 0; va < ua.pos.length; va += 3) { wa = ua.pos[va]; xa = ua.pos[va + 2]; sa.v([ea[0] + wa * ga - xa * ha, ua.pos[va + 1] + ra, ea[2] + wa * ha + xa * ga], [ua.nrm[va] * ga - ua.nrm[va + 2] * ha, ua.nrm[va + 1], ua.nrm[va] * ha + ua.nrm[va + 2] * ga]); }
for (va = 0; va < ua.idx.length; va += 3) sa.t(ua.idx[va] + ta, ua.idx[va + 1] + ta, ua.idx[va + 2] + ta);
if (ua.esc) { sa.esc = sa.esc || []; while (sa.esc.length < ta) sa.esc.push(0); }
if (sa.esc) for (va = 0; va < ua.pos.length / 3; va++) sa.esc.push(ua.esc ? ua.esc[va] : 0);
sa.fechar();
});
return la.map(function (na) { return ka[na]; });
}
function A(da, ea, fa, ga, ha) {
var ia = [], ja, ka; function la(ma, na, oa) { ja = Math.max(1, Math.ceil(Math.abs(na - ma) / 8)); for (ka = 0; ka <= ja; ka++) ia.push([ma + (na - ma) * ka / ja, oa]); }
if (ha - ga > 0.5) la(0, ha - ga, ea); la(Math.max(0, ha - ga), ha, fa); la(ha, 0, da); return ia;
}
var B = 0.98;
var C = 0.03;
function D(da, ea, fa) {
fa = fa || {};
var ga = G(da) === "tigre", ha = c(), ia = f(ga ? "tigre" : "pvc300"); if (!ha || !ia || !da) return null;
var ja = fa.lod === "longe" ? 12 : fa.detalhe ? 64 : 28, ka = [0, 1, 0], la = g(da.prof, 0);
var ma = [g(da.x, 0), g(da.y, 0), g(da.z, 0)], na = [ma[0], ma[1] - la, ma[2]];
var oa = q(la, ga ? "tigre" : null), pa = [], qa = [], ra = [];
var sa = new ha.Malha(), ta = new ha.Malha(), ua = new ha.Malha(), va = new ha.Malha();
var wa = x(ga ? "tigre" : "pvc300", fa.lod === "longe", !!fa.detalhe), xa = 0, ya = Math.cos(g(da.rotY, 0)), za = -Math.sin(g(da.rotY, 0)), Aa = (ea || []).filter(function (Va) { var Wa = Va.dir || [1, 0, 0]; return Math.sqrt(Wa[0] * Wa[0] + Wa[2] * Wa[2]) > 0.3 * Math.abs(Wa[1]) + i; });
if (wa && Aa.length) {
var Ba = Aa.filter(function (Va) { return Va.saida; })[0] || Aa[0], Ca = !!Ba.saida || Aa.length < 2 && !ga, Da = o([Ba.dir[0], 0, Ba.dir[2]]), Ea = Ca || ga ? 1 : -1;
ya = Da[0] * Ea; za = Da[2] * Ea;
var Fa = g((Ba.ponto || {}).y, na[1] + wa.boca) - na[1] - wa.boca - (Ea < 0 ? wa.entradaAcima : 0);
if (oa && oa.prolongadores.length && Math.abs(Fa) <= C) xa = Math.min(Fa, oa.prolongadores[oa.prolongadores.length - 1].comprimento_mm * h);
na = [na[0], na[1] + xa, na[2]];
}
var Ga = ia.corpo.diam / 2, Ha = ia.corpo.alt, Ia = (ia.prolongadores[0] || { diam: ia.corpo.diam }).diam / 2, Ja = k.chanfroFundo, Ka = k.colarinho;
if (!wa) ha.varrer(sa, ha.reta(na, ka), n([[0, 0], [0, Ga - Ja], [Ja, Ga], [Ha - Ka, Ga], [Ha - Ka, Ia + k.parede], [Ha, Ia + k.parede], [Ha, Ia - k.parede], [Ha - Ka, Ia - k.parede], [Ha - Ka, 0]]), ja, false);
qa.push({ codigo: ia.corpo.codigo, descricao: ia.corpo.descricao, qtd: 1 });
var La = wa ? (wa.total - wa.topoCorpo) / h : Ha, Ma = [], Na = (ma[1] - na[1]) / h - (wa ? wa.topoCorpo / h : ia.tampa.alt);
if (oa && !oa.cabe) pa.push("profundidade " + (la / h).toFixed(0) + " mm menor que corpo + tampa (" + (Ha + ia.tampa.alt) + " mm): a caixa não cabe — aprofunde o tubo ou use outra caixa");
(oa ? oa.prolongadores : []).forEach(function (Va, Wa) {
var Xa = Wa === oa.prolongadores.length - 1 ? Math.max(1, Na - La) : Va.comprimento_mm,
Ya = Va.diamBolsa / 2, Za = Math.min(Xa, Va.total_mm - Va.util_mm), _a = Va.diam / 2, $a = k.parede, ab = new ha.Malha();
ha.varrer(ab, ha.reta(p(na, [0, La * h, 0]), ka), n(fa.detalhe ? A(_a - $a, _a, Ya, Za, Xa) : [[0, _a - $a], [0, _a], [Xa - Za, _a], [Xa - Za, Ya], [Xa, Ya], [Xa, _a - $a]]), ja, true);
var bb = Va.corte ? "cortado na obra em " + Va.comprimento_mm + " mm" : null;
qa.push({ codigo: Va.codigo, descricao: Va.descricao, qtd: 1, obs: bb });
Ma.push({ suf: "pl" + (Wa + 1), nome: "Prolongador " + Va.descricao.replace(/^PROLONGADOR\s*/i, "") + " (" + Va.codigo + ")" + (bb ? " — " + bb : ""), codigo: Va.codigo, papel: "corpo", malha: ab, cor: wa ? s[ga ? "PVC cinza Tigre" : "PVC bege Amanco"] : null, mat: wa && ga ? "PVC cinza Tigre" : null, comprimento_mm: Va.comprimento_mm });
La += Xa;
});
var Oa = ia.tampa, Pa = (ma[1] - na[1]) / h - Oa.alt, Qa = Oa.ladoBase / 2 * j, Ra = Oa.ladoTopo / 2 * j;
if (!wa) ha.varrer(ta, ha.reta(p(na, [0, Pa * h, 0]), ka), n([[0, 0], [0, Qa], [Oa.alt - Oa.altTampa, Qa], [Oa.alt - Oa.altTampa, Ra], [Oa.alt, Ra], [Oa.alt, 0]]), m, false);
qa.push({ codigo: Oa.codigo, descricao: Oa.descricao, qtd: 1 });
var Sa = ia.corpo.bocaABoca / 2, Ta = 0;
(ea || []).forEach(function (Va) {
var Wa = Va.dir || [1, 0, 0], Xa = o([Wa[0], 0, Wa[2]]); if (Math.abs(Wa[1]) > 0.9 || (!Xa[0] && !Xa[2])) return;
var Ya = ha.cotasConexao("pvc_esgoto", "luva", g(Va.dn, ia.corpo.dnSaida)), Za = Va.ponto || {}, _a = (g(Za.y, na[1]) - na[1]) / h;
if (_a + Ya.od / 2 > Ha - Ka + i) Ta++;
ra.push({ trecho: Va.trecho, lado: Va.lado, raio: (Sa - Ya.pb) * h, centro: ma });
if (wa && Math.abs(_a * h - wa.boca) <= C + wa.entradaAcima + i && Math.max(Math.abs(Xa[0] * ya + Xa[2] * za), Math.abs(Xa[2] * ya - Xa[0] * za)) >= B) return;
var $a = p(na, [0, _a * h, 0]), ab = ha.reta($a, Xa), bb = Ya.de / 2 + k.folgaBolsa;
ha.varrer(ua, ab, n([[0, 0], [0, Ya.od / 2], [Sa, Ya.od / 2], [Sa, bb], [Sa - Ya.pb, bb], [Sa - Ya.pb, 0]]), Math.max(12, ja - 8), false);
});
if (Ta) {
pa.push(Ta + " tubo(s) chegam acima do corpo da caixa: use prolongador COM entrada (o Manual Tigre p.141 prevê) ou rebaixe o tubo");
qa.push({ codigo: null, descricao: "prolongador com entrada DN 100 (sem cota na ficha do acervo)", qtd: Ta, obs: "pendente: ficha" });
}
var Ua = wa ? z(wa, ma, na[1], ya, za, fa.separado).concat([{ papel: "corpo", malha: ua, cor: s[ga ? "PVC cinza Tigre" : "PVC bege Amanco"], mat: ga ? "PVC cinza Tigre" : null }]) : [{ papel: "corpo", malha: sa }, { papel: "corpo", malha: ua }, { papel: "grelha", malha: ta }];
if (va.idx.length) Ua.push({ papel: "anel", malha: va });
return { partes: Ua.filter(function (Va) { return Va.malha.idx.length; }), extras: Ma, portas: ra, avisos: pa, compra: qa, aConferir: true, tipoCaixa: ga ? "tigre" : "pvc300",
cotas: { diam: ia.corpo.diam, altCorpo: Ha, tampa: [Oa.ladoBase, Oa.ladoTopo, Oa.alt], prof_mm: Math.round(la / h), prolongadores: oa ? oa.prolongadores.map(function (Va) { return Va.comprimento_mm; }) : [] },
fontes: ga ? ia.fontes : ["ficha Amanco Wavin FTC000003 (Ago/2024) págs. 8–10 — corpo 13154, prolongadores 70900/70901, tampa 13151; Tigre 27801056/27801552/27801340 sem cotas do corpo no acervo"] };
}
function E() { return b("HidCIDados", "./hidcidados.js"); }
var F = { alvenaria: 1, premoldado: 1, pvc300: 1, tigre: 1 };
function G(da) { return da && F[da.tipoCaixa] ? da.tipoCaixa : "alvenaria"; }
function H(da) { return da && da.tampa === "ferro" ? "ferro" : "concreto"; }
function I(da) { return (Math.round(da * 100) / 100).toFixed(2).replace(".", ","); }
function J(da, ea) { return { status: "ok", chave: "caixa_inspecao|" + da.codigo, rotulo: ea, codigo: da.codigo, unidade: da.unidade, descricao: da.descricao, alternativas: 0, preco: da.preco }; }
function K() { return b("HidNormas", "./hidnormas.js"); }
function L() {
var da = K(); if (!da || !da.consulta) return {};
function ea(fa, ga) { var ha = da.consulta(fa, { parametro: ga }, "valor"); return ha && ha.ok ? g(ha.valor, null) : null; }
return { profMax: ea("es.caixa_inspecao", "Profundidade máxima"), pvAcima: ea("es.poco_visita", "Profundidade a partir da qual é poço de visita (maior que)"),
dimMin: ea("es.poco_visita", "Dimensão mínima em planta (lado ou diâmetro interno)"), balaoMin: ea("es.poco_visita", "Câmara de trabalho (balão): altura mínima"),
chamineMin: ea("es.poco_visita", "Chaminé de acesso: diâmetro interno mínimo") };
}
function M(da) {
var ea = E(), fa = L(), ga = fa.pvAcima != null ? fa.pvAcima : fa.profMax;
return !!(ea && ea.pocoVisita && ea.pocoVisita.tipos && ga != null && g(da, 0) > ga + i);
}
function N(da) { return Math.round(da * 100) / 100; }
function O(da, ea) {
var fa = E(), ga = fa && fa.pocoVisita; if (!ga || !ga.tipos) return null;
var ha = ga.tipos[da] ? da : "alvenaria", ia = ga.tipos[ha]; if (!ia || !ia.bases || !ia.bases.length) return null;
var ja = L(), ka = [], la = g(ea, 0), ma = ia.desenho || {}, na = g(ma.laje_m, 0);
if (da !== ha) ka.push("o dispositivo de PVC não vale como poço de visita: o PV desta profundidade é o de alvenaria");
var oa = -1; ia.bases.forEach(function (xa, ya) { if (oa < 0 && ja.dimMin != null && xa.diam >= ja.dimMin - i) oa = ya; });
if (oa < 0) { oa = ia.bases.length - 1; ka.push(ja.dimMin == null ? "dimensão mínima do PV sem a norma carregada (es.poco_visita): orçado pela maior base" : "nenhuma base de PV com Ø ≥ " + I(ja.dimMin) + " m: orçado pela maior (Ø " + I(ia.bases[oa].diam) + " m) — confira"); }
var pa = ia.bases[oa], qa = (ia.acrescimos || [])[oa] || null, ra = ia.chamine, sa, ta;
if (ja.balaoMin == null) { sa = Math.max(0, la - na); ta = 0; ka.push("altura mínima do balão sem a norma carregada: PV sem chaminé"); }
else if (la - na <= ja.balaoMin + i) {
sa = Math.max(0, la - na); ta = 0;
if (sa < ja.balaoMin - i) ka.push("PV raso: o balão fica com " + I(sa) + " m, abaixo dos " + I(ja.balaoMin) + " m da NBR 8160 (5.1.5.3 f) — sem chaminé; confira a cota da rede");
} else { sa = ja.balaoMin; ta = la - na - ja.balaoMin; }
if (ra && ja.chamineMin != null && ra.diam < ja.chamineMin - i) ka.push("a chaminé da composição (Ø " + I(ra.diam) + " m) é menor que o mínimo da norma (Ø " + I(ja.chamineMin) + " m)");
var ua = function (xa, ya, za) { var Aa = J(xa, ya); Aa.qtd = za; Aa.unidadeQto = String(xa.unidade || "UN").toLowerCase(); Aa.chave = "poco_visita|" + xa.codigo; return Aa; };
var va = N(Math.max(0, sa + na - pa.prof)), wa = [ua(pa, ia.nome + " — base Ø " + I(pa.diam) + " m (profundidade " + I(pa.prof) + " m da composição)", 1)];
if (va > 0 && qa) wa.push(ua(qa, ia.nome + " — acréscimo do balão acima da base", va));
if (ta > i && ra) wa.push(ua(ra, ia.nome + " — chaminé de acesso Ø " + I(ra.diam) + " m", N(ta)));
if (ga.tampao) wa.push(ua(ga.tampao, "Tampão de ferro fundido Ø " + I(ga.tampao.diam) + " m do poço de visita", 1));
return { tipo: ha, pv: true, nome: ia.nome, composicao: pa, forma: "circular", lado: null, lado2: null, diam: pa.diam, profInterna: la, prof: la, tampa: "ferro", tampaComp: ga.tampao,
linhas: wa, avisos: ka, desenho: ma, balao: sa, laje: na, chamine: { diam: ra ? ra.diam : null, h: ta }, norma: ja };
}
function P(da, ea, fa) {
if (da === "tigre") da = "alvenaria";
if (M(ea)) return O(da, ea);
var ga = E(); if (!ga || !ga.tipos || !ga.tipos[da]) return null;
var ha = ga.tipos[da], ia = ha.composicoes || [], ja = g(ea, 0), ka = [];
var la = ia.filter(function (pa) { return pa.prof >= ja - i; })[0];
if (!la) { la = ia[ia.length - 1]; if (la) ka.push("profundidade " + I(ja) + " m passa da maior composição de " + ha.nome.toLowerCase() + " (" + la.codigo + ", " + I(la.prof) + " m): orçada pela maior (lado mais alto) — confira: acima da profundidade máxima da caixa, a NBR 8160 (5.1.5.3) pede poço de visita"); }
if (!la) return null;
var ma = fa === "ferro" ? "ferro" : "concreto", na = (ga.tampas || {})[ma] || null;
var oa = [J(la, ha.nome + " — " + (la.forma === "circular" ? "Ø " + I(la.diam) : I(la.lado) + " × " + I(la.lado2)) + " m, profundidade até " + I(la.prof) + " m")];
if (!la.incluiTampa && na) oa.push(J(na, "Tampa da caixa de inspeção — " + na.nome));
else if (la.incluiTampa && ma === "ferro" && na) oa.push(J(na, "Tampão de ferro fundido sobre a laje da caixa"));
return { tipo: da, nome: ha.nome, composicao: la, forma: la.forma, lado: la.lado || null, lado2: la.lado2 || null, diam: la.diam || null, profInterna: la.prof, prof: ja, tampa: ma, tampaComp: na, linhas: oa, avisos: ka, desenho: ha.desenho || {} };
}
var Q = { desnivel: 0.02, desvio: 10 };
function R(da) {
var ea = e(); if (!ea) return "sem a ficha do produto";
da = da || {};
if (g(da.entradas, 0) > 1) return "recebe " + da.entradas + " tubos, e a ligação de tubos enterrados pede caixa de 0,60 m (NBR 8160)";
var fa = (da.dns || []).filter(function (ha) { return g(ha, 0) !== ea.corpo.dnSaida; })[0]; if (fa != null) return "tubo DN " + fa + ", e as bocas dela são DN " + ea.corpo.dnSaida;
var ga = L().profMax; if (ga != null && g(da.prof, 0) > ga + i) return "profundidade de " + I(g(da.prof, 0)) + " m, acima de " + I(ga) + " m";
if (g(da.desnivel, 0) > Q.desnivel + i) return "entrada e saída em alturas diferentes (" + I(g(da.desnivel, 0)) + " m), e as bocas dela ficam na mesma altura";
if (g(da.desvio, 0) > Q.desvio + i) return "o tubo chega torto (" + Math.round(da.desvio) + "° fora das bocas a 90°)";
return null;
}
function S(da) {
var ea = G(da), fa = g(da && da.prof, 0);
if (M(fa)) {
var ga = O(ea, fa);
if (ga) return { tipoCaixa: ea, pv: true, forma: "circular", diametro_m: ga.diam, prof_m: fa, composicao: ga.composicao.codigo, chamine_m: ga.chamine.diam, chamineAltura_m: N(ga.chamine.h), balao_m: N(ga.balao) };
}
if (ea === "tigre") { var ha = e(); return { tipoCaixa: ea, forma: "circular", diametro_m: ha ? ha.corpo.diam * h : null, prof_m: fa, dispositivo: true, produto: "Tigre DN 100" }; }
if (ea === "pvc300") { var ia = d(); return { tipoCaixa: ea, forma: "circular", diametro_m: ia ? (ia.prolongadores[0] || { diam: ia.corpo.diam }).diam * h : null, prof_m: fa, dispositivo: true }; }
var ja = P(ea, fa, H(da)); if (!ja) return { tipoCaixa: ea, forma: null, prof_m: fa };
return ja.forma === "circular" ? { tipoCaixa: ea, forma: "circular", diametro_m: ja.diam, prof_m: fa, composicao: ja.composicao.codigo }
: { tipoCaixa: ea, forma: "prismatica", lado_m: Math.min(ja.lado, ja.lado2), prof_m: fa, composicao: ja.composicao.codigo };
}
function T(da) {
var ea = G(da);
if (M(g(da && da.prof, 0))) {
var fa = O(ea, g(da && da.prof, 0));
if (fa) return { nome: "Poço de visita " + (fa.tipo === "premoldado" ? "pré-moldado" : "de alvenaria") + " (balão Ø " + I(fa.diam) + " m, profundidade " + I(fa.prof) + " m, tampão de ferro fundido)", pv: true,
chaveExtra: "pv|" + fa.tipo + "|" + fa.linhas.map(function (pa) { return pa.codigo + "x" + pa.qtd; }).join("+"), composicoes: fa.linhas, avisos: fa.avisos };
}
if (ea === "tigre") {
var ga = e(), ha = q(g(da && da.prof, 0), "tigre");
if (!ga || !ha) return { nome: "Caixa de inspeção Tigre DN 100", semTabela: "caixa de inspeção Tigre DN 100: sem a ficha do produto — pendente", chaveExtra: "tigre" };
var ia = ha.prolongadores.length;
return { nome: ga.nome + " com tampa reforçada" + (ia ? " e " + ia + " prolongador(es) DN 300" : ""), chaveExtra: "tigre|" + ia,
semTabela: "a SINAPI não tem composição da caixa de inspeção de PVC Tigre DN 100: preço de mercado do conjunto (nunca a composição parecida)", mercadoSoma: [ga.mercado.conjunto].concat(ha.prolongadores.map(function () { return ga.mercado.prolongador; })), mercadoRotulo: "caixa de inspeção Tigre DN 100",
avisos: [] };
}
if (ea === "pvc300") {
var ja = d(), ka = q(g(da && da.prof, 0)), la = E(), ma = la && la.dispositivoPvc && la.dispositivoPvc.mercado;
if (!ja || !ka || !ma) return { nome: "Dispositivo de inspeção de PVC Ø 300", semTabela: "dispositivo de inspeção de PVC Ø 300: sem a ficha do produto — pendente", chaveExtra: "pvc300" };
var na = [ma.corpo].concat(ka.prolongadores.map(function (pa) { return ma.prolongadores[pa.codigo]; })).concat([ma.tampa]);
return { nome: "Dispositivo de inspeção de PVC Ø 300 (Amanco: corpo, " + ka.prolongadores.length + " prolongador(es), tampa)", chaveExtra: "pvc300|" + na.join("+"),
semTabela: "a SINAPI 06/2026 não tem composição do dispositivo de inspeção de PVC Ø 300 — pendente (nunca a parecida)", mercadoSoma: na.filter(Boolean), mercadoRotulo: "dispositivo de inspeção PVC Ø 300" };
}
var oa = P(ea, g(da && da.prof, 0), H(da));
if (!oa) return { nome: "Caixa de inspeção", semTabela: "caixa de inspeção: a tabela das composições (js/hidcidados.js) não carregou — pendente", chaveExtra: ea };
return { nome: oa.nome + " (" + (oa.forma === "circular" ? "Ø " + I(oa.diam) : I(oa.lado) + " × " + I(oa.lado2)) + " m, tampa de " + (oa.tampa === "ferro" ? "ferro" : "concreto") + ")",
chaveExtra: ea + "|" + oa.linhas.map(function (pa) { return pa.codigo; }).join("+"), composicoes: oa.linhas, avisos: oa.avisos };
}
function U(da, ea, fa, ga, ha, ia, ja) {
var ka = ja.map(function (Ha) { return Ha.concat(Ha.slice().reverse().map(function (Ia) { return [Ia[0], 0]; })); });
da.abrir();
function la(Ha, Ia) { return [ea[0] + fa[0] * Ha + ga[0] * Ia[0] + ha[0] * Ia[1], ea[1] + fa[1] * Ha + ga[1] * Ia[0] + ha[1] * Ia[1], ea[2] + fa[2] * Ha + ga[2] * Ia[0] + ha[2] * Ia[1]]; }
function ma(Ha, Ia, Ja, Ka) {
var La = [Ia[0] - Ha[0], Ia[1] - Ha[1], Ia[2] - Ha[2]], Ma = [Ja[0] - Ha[0], Ja[1] - Ha[1], Ja[2] - Ha[2]], Na = [La[1] * Ma[2] - La[2] * Ma[1], La[2] * Ma[0] - La[0] * Ma[2], La[0] * Ma[1] - La[1] * Ma[0]];
var Oa = Math.sqrt(Na[0] * Na[0] + Na[1] * Na[1] + Na[2] * Na[2]); if (Oa < i * i) return;
if (Na[0] * Ka[0] + Na[1] * Ka[1] + Na[2] * Ka[2] < 0) { var Pa = Ia; Ia = Ja; Ja = Pa; Na = [-Na[0], -Na[1], -Na[2]]; }
var Qa = [Na[0] / Oa, Na[1] / Oa, Na[2] / Oa];
da.t(da.v(Ha, Qa), da.v(Ia, Qa), da.v(Ja, Qa));
}
var na = ka[0], oa = 0;
for (var pa = 0; pa < na.length; pa++) { var qa = na[pa], ra = na[(pa + 1) % na.length]; oa += qa[0] * ra[1] - ra[0] * qa[1]; }
var sa = oa > 0 ? 1 : -1;
for (var ta = 0; ta < ia.length - 1; ta++) {
var ua = ka[ta], va = ka[ta + 1];
for (var wa = 0; wa < ua.length; wa++) {
var xa = (wa + 1) % ua.length, ya = (ua[xa][0] + va[xa][0] - ua[wa][0] - va[wa][0]) / 2, za = (ua[xa][1] + va[xa][1] - ua[wa][1] - va[wa][1]) / 2, Aa = sa * za, Ba = -sa * ya;
var Ca = [ga[0] * Aa + ha[0] * Ba, ga[1] * Aa + ha[1] * Ba, ga[2] * Aa + ha[2] * Ba];
var Da = la(ia[ta], ua[wa]), Ea = la(ia[ta], ua[xa]), Fa = la(ia[ta + 1], va[xa]), Ga = la(ia[ta + 1], va[wa]);
ma(Da, Ea, Fa, Ca); ma(Da, Fa, Ga, Ca);
}
}
[[0, -1], [ia.length - 1, 1]].forEach(function (Ha) {
var Ia = ja[Ha[0]], Ja = ia[Ha[0]], Ka = [fa[0] * Ha[1], fa[1] * Ha[1], fa[2] * Ha[1]];
for (var La = 0; La < Ia.length - 1; La++) {
var Ma = la(Ja, Ia[La]), Na = la(Ja, Ia[La + 1]), Oa = la(Ja, [Ia[La + 1][0], 0]), Pa = la(Ja, [Ia[La][0], 0]);
ma(Ma, Na, Oa, Ka); ma(Ma, Oa, Pa, Ka);
}
});
da.fechar();
}
function V(da, ea, fa, ga) {
var ha = Math.min(fa, da / 2 * X.margemCanal, ea * X.margemCanal), ia = [[-da / 2, ea], [-ha, ea]];
for (var ja = 1; ja < ga; ja++) { var ka = Math.PI + Math.PI * ja / ga; ia.push([ha * Math.cos(ka), ea + ha * Math.sin(ka)]); }
ia.push([ha, ea], [da / 2, ea]);
return { topo: ia, raio: ha };
}
function W(da) { var ea = Math.sqrt(da[0] * da[0] + da[1] * da[1] + da[2] * da[2]); return ea > i ? [da[0] / ea, da[1] / ea, da[2] / ea] : [1, 0, 0]; }
var X = {
calha: 0.10,
calhaMin: 0.02,
margemCanal: 0.96,
tampao: 0.03,
aro: 0.03,
saliencia: 0.002,
segs: 40, segsLonge: 16, arco: 14, arcoLonge: 6, estacoes: 16, estacoesLonge: 6,
dnSemTubo: 100,
puxComp: 0.10,
puxBitola: 0.010,
puxSai: 0.001,
puxPos: 0.5,
tijComp: 0.20, tijAlt: 0.05, tijJunta: 0.01,
tijPele: 0.006,
tijArco: 3,
chanfroTampa: 0.008
};
function Y(da, ea, fa, ga, ha, ia, ja) {
var ka = X, la = c(), ma = [0, 1, 0], na = ka.tijAlt + ka.tijJunta, oa = Math.floor((ja + ka.tijJunta) / na + i); if (oa < 1) return;
var pa = (ja + ka.tijJunta) / oa, qa = Math.max(1, Math.round(ha / (ka.tijComp + ka.tijJunta))), ra = ha / qa;
for (var sa = 0; sa < oa; sa++) {
var ta = ia + sa * pa + (pa - ka.tijJunta) / 2, ua = sa % 2 ? -ra / 2 : 0;
for (; ua < ha - i; ua += ra) {
var va = Math.max(0, ua), wa = Math.min(ha, ua + ra - ka.tijJunta); if (wa - va < ka.tijJunta) continue;
var xa = (va + wa) / 2 - ha / 2;
la.caixaM(da, [ea[0] + fa[0] * xa - ga[0] * ka.tijPele / 2, ta, ea[2] + fa[2] * xa - ga[2] * ka.tijPele / 2], [fa, ma, [-ga[0], 0, -ga[2]]].map(function (ya, za, Aa) { return za === 2 ? [Aa[0][1] * Aa[1][2] - Aa[0][2] * Aa[1][1], Aa[0][2] * Aa[1][0] - Aa[0][0] * Aa[1][2], Aa[0][0] * Aa[1][1] - Aa[0][1] * Aa[1][0]] : ya; }), [(wa - va) / 2, (pa - ka.tijJunta) / 2, ka.tijPele / 2]);
}
}
}
function Z(da, ea, fa, ga, ha) {
var ia = X, ja = ia.tijAlt + ia.tijJunta, ka = Math.floor((ha + ia.tijJunta) / ja + i); if (ka < 1) return;
var la = (ha + ia.tijJunta) / ka, ma = Math.max(6, Math.round(2 * Math.PI * fa / (ia.tijComp + ia.tijJunta))), na = 2 * Math.PI / ma, oa = ia.tijJunta / fa, pa = fa - ia.tijPele, qa = ia.tijArco;
function ra(Na, Oa, Pa) { return [ea[0] + Na * Math.cos(Oa), Pa, ea[2] + Na * Math.sin(Oa)]; }
da.abrir();
for (var sa = 0; sa < ka; sa++) for (var ta = 0; ta < ma; ta++) {
var ua = na * (ta + (sa % 2 ? 0.5 : 0)), va = ua + na - oa, wa = ga + sa * la, xa = wa + la - ia.tijJunta;
for (var ya = 0; ya < qa; ya++) {
var za = ua + (va - ua) * ya / qa, Aa = ua + (va - ua) * (ya + 1) / qa, Ba = [Math.cos(za), 0, Math.sin(za)], Ca = [Math.cos(Aa), 0, Math.sin(Aa)];
var Da = da.v(ra(fa, za, wa), Ba), Ea = da.v(ra(fa, Aa, wa), Ca), Fa = da.v(ra(fa, Aa, xa), Ca), Ga = da.v(ra(fa, za, xa), Ba); da.t(Da, Fa, Ea); da.t(Da, Ga, Fa);
var Ha = [0, 1, 0], Ia = [0, -1, 0], Ja = [-Ba[0], 0, -Ba[2]], Ka = [-Ca[0], 0, -Ca[2]];
Da = da.v(ra(pa, za, wa), Ja); Ea = da.v(ra(pa, Aa, wa), Ka); Fa = da.v(ra(pa, Aa, xa), Ka); Ga = da.v(ra(pa, za, xa), Ja); da.t(Da, Ea, Fa); da.t(Da, Fa, Ga);
Da = da.v(ra(fa, za, xa), Ha); Ea = da.v(ra(fa, Aa, xa), Ha); Fa = da.v(ra(pa, Aa, xa), Ha); Ga = da.v(ra(pa, za, xa), Ha); da.t(Da, Fa, Ea); da.t(Da, Ga, Fa);
Da = da.v(ra(fa, za, wa), Ia); Ea = da.v(ra(fa, Aa, wa), Ia); Fa = da.v(ra(pa, Aa, wa), Ia); Ga = da.v(ra(pa, za, wa), Ia); da.t(Da, Ea, Fa); da.t(Da, Fa, Ga);
}
var La = [Math.sin(ua), 0, -Math.cos(ua)], Ma = [-Math.sin(va), 0, Math.cos(va)];
Da = da.v(ra(pa, ua, wa), La); Ea = da.v(ra(fa, ua, wa), La); Fa = da.v(ra(fa, ua, xa), La); Ga = da.v(ra(pa, ua, xa), La); da.t(Da, Fa, Ea); da.t(Da, Ga, Fa);
Da = da.v(ra(pa, va, wa), Ma); Ea = da.v(ra(fa, va, wa), Ma); Fa = da.v(ra(fa, va, xa), Ma); Ga = da.v(ra(pa, va, xa), Ma); da.t(Da, Ea, Fa); da.t(Da, Fa, Ga);
}
da.fechar();
}
function _(da, ea, fa) {
fa = fa || {};
var ga = c(); if (!ga || !da) return null;
var ha = G(da), ia = P(ha, g(da.prof, 0), H(da)); if (!ia) return null;
var ja = ia.desenho || {}, ka = g(ja.parede_m, 0), la = g(ja.fundo_m, 0), ma = g(ja.tampa_m, 0), na = fa.lod === "longe";
var oa = [0, 1, 0], pa = na ? X.segsLonge : X.segs, qa = g(da.prof, ia.profInterna), ra = [g(da.x, 0), g(da.y, 0), g(da.z, 0)];
var sa = ra[1] - qa;
var ta = new ga.Malha(), ua = new ga.Malha(), va = new ga.Malha(), wa = new ga.Malha(), xa = new ga.Malha(), ya = new ga.Malha(), za = new ga.Malha(), Aa = ha === "alvenaria" && !na, Ba = ia.avisos.slice(), Ca = [];
var Da = (ea || []).filter(function (jb) { return jb && jb.dir && Math.abs(jb.dir[1]) < 0.9; });
var Ea = Da.slice().sort(function (jb, kb) { return g((jb.ponto || {}).y, 0) - g((kb.ponto || {}).y, 0); })[0];
var Fa = Ea ? W([Ea.dir[0], 0, Ea.dir[2]]) : [1, 0, 0], Ga = [-Fa[2], 0, Fa[0]];
var Ha = (Ea ? g(Ea.dn, X.dnSemTubo) : X.dnSemTubo) * h / 2;
var Ia = Ea && Ea.ponto ? g(Ea.ponto.y, sa) - Ha : sa + X.calha;
var Ja = Math.max(X.calhaMin, Ia - sa) + Ha;
var Ka = ia.forma !== "prismatica" && ia.tampaComp && ia.tampaComp.h ? ia.tampaComp.h : ma;
var La = qa - Ka;
var Ma = na ? X.arcoLonge : X.arco, Na;
if (ia.forma === "prismatica") {
var Oa = ia.lado, Pa = ia.lado2, Qa = La / 2, Ra = sa + Qa, Sa = ka; if (Aa) ka -= X.tijPele;
[1, -1].forEach(function (jb) { ga.caixaM(ta, [ra[0] + Fa[0] * jb * (Oa / 2 + ka / 2), Ra, ra[2] + Fa[2] * jb * (Oa / 2 + ka / 2)], [Fa, oa, Ga], [ka / 2, Qa, Pa / 2 + ka]); });
[1, -1].forEach(function (jb) { ga.caixaM(ta, [ra[0] + Ga[0] * jb * (Pa / 2 + ka / 2), Ra, ra[2] + Ga[2] * jb * (Pa / 2 + ka / 2)], [Fa, oa, Ga], [Oa / 2, Qa, ka / 2]); });
ka = Sa;
if (Aa) [[Fa, Ga, Oa, Pa], [Ga, Fa, Pa, Oa]].forEach(function (jb) { [1, -1].forEach(function (kb) { var lb = [jb[0][0] * kb, 0, jb[0][2] * kb], mb = jb[2] / 2 + ka;
Y(za, [ra[0] + lb[0] * mb, 0, ra[2] + lb[2] * mb], jb[1], lb, jb[3] + 2 * ka, sa, La); }); });
ga.caixaM(ua, [ra[0], sa - la / 2, ra[2]], [Fa, oa, Ga], [Oa / 2 + ka, la / 2, Pa / 2 + ka]);
ga.caixaM(va, [ra[0], ra[1] - ma / 2, ra[2]], [Fa, oa, Ga], [Oa / 2 + ka, ma / 2, Pa / 2 + ka]);
Na = V(Pa, Ja, Ha, Ma);
U(wa, [ra[0], sa, ra[2]], Fa, Ga, oa, [-Oa / 2, Oa / 2], [Na.topo, Na.topo]);
} else {
var Ta = ia.diam / 2, Ua = Aa ? ka - X.tijPele : ka, Va = X.chanfroTampa / h;
if (Aa) Z(za, ra, Ta + ka, sa, La);
ga.varrer(ta, ga.reta([ra[0], sa, ra[2]], oa), n([[0, Ta / h], [0, (Ta + Ua) / h], [La / h, (Ta + Ua) / h], [La / h, Ta / h]]), pa, true);
ga.varrer(ua, ga.reta([ra[0], sa - la, ra[2]], oa), n([[0, 0], [0, (Ta + ka) / h], [la / h, (Ta + ka) / h], [la / h, 0]]), pa, false);
ga.varrer(va, ga.reta([ra[0], ra[1] - Ka, ra[2]], oa), n([[0, 0], [0, (Ta + ka) / h], [Ka / h - Va, (Ta + ka) / h], [Ka / h, (Ta + ka) / h - Va], [Ka / h, 0]]), pa, false);
var Wa = Ha / X.margemCanal, Xa = Math.sqrt(Math.max(0, Ta * Ta - Wa * Wa)), Ya = na ? X.estacoesLonge : X.estacoes, Za = [], _a = [];
for (var $a = 0; $a <= Ya; $a++) { var ab = -Xa + 2 * Xa * $a / Ya; Za.push(ab); Na = V(2 * Math.sqrt(Math.max(Wa * Wa, Ta * Ta - ab * ab)), Ja, Ha, Ma); _a.push(Na.topo); }
U(wa, [ra[0], sa, ra[2]], Fa, Ga, oa, Za, _a);
}
if (ia.tampa !== "ferro") {
var bb = ia.forma === "prismatica" ? Math.min(ia.lado, ia.lado2) / 2 + ka : ia.diam / 2 + ka, cb = X.puxBitola / 2, db = X.puxComp / 2;
[1, -1].forEach(function (jb) {
ga.caixaM(ya, [ra[0] + Ga[0] * jb * bb * X.puxPos, ra[1] + X.puxSai - cb, ra[2] + Ga[2] * jb * bb * X.puxPos], [Fa, oa, Ga], [db, cb, cb]);
});
}
if (ia.tampa === "ferro") {
var eb = (ia.tampaComp && ia.tampaComp.diam ? ia.tampaComp.diam : (ia.diam || Math.min(ia.lado, ia.lado2))) / 2, fb = X.tampao + X.saliencia;
ga.varrer(xa, ga.reta([ra[0], ra[1] - X.tampao, ra[2]], oa), n([[0, 0], [0, (eb + X.aro) / h], [fb / h, (eb + X.aro) / h], [fb / h, 0]]), pa, false);
}
(ea || []).forEach(function (jb) {
var kb = jb.dir || [1, 0, 0], lb = W([kb[0], 0, kb[2]]); if (Math.abs(kb[1]) > 0.9) return;
var mb = ia.forma === "prismatica" ? Math.min(ia.lado / 2 / Math.max(i, Math.abs(lb[0] * Fa[0] + lb[2] * Fa[2])), ia.lado2 / 2 / Math.max(i, Math.abs(lb[0] * Ga[0] + lb[2] * Ga[2]))) : ia.diam / 2;
Ca.push({ trecho: jb.trecho, lado: jb.lado, raio: mb, centro: ra });
var nb = jb.ponto || {}; if (g(nb.y, sa) - g(jb.dn, 0) * h / 2 < sa - i) Ba.push("o tubo " + jb.trecho + " chega abaixo do fundo da caixa: aprofunde a caixa");
});
var gb = [{ papel: "corpo", malha: ta }, { papel: "corpo", malha: ua }, { papel: "corpo", malha: wa }, { papel: "tampaConcreto", malha: va }];
if (za.idx.length) gb.push({ papel: "tijolo", malha: za, semArestas: true });
if (xa.idx.length) gb.push({ papel: "ferro", malha: xa });
if (ya.idx.length) gb.push({ papel: "puxador", malha: ya });
var hb = E() || {}, ib = hb.sinapi || {};
return { partes: gb.filter(function (jb) { return jb.malha.idx.length; }), extras: [], portas: Ca, avisos: Ba, aConferir: true, tipoCaixa: ha,
compra: ia.linhas.map(function (jb) { return { codigo: jb.codigo, descricao: jb.descricao, qtd: 1, obs: "composição SINAPI" }; }),
cotas: { forma: ia.forma, lado: ia.lado, lado2: ia.lado2, diam: ia.diam, prof_m: qa, profComposicao: ia.profInterna, parede: ka, fundo: la, tampa: ma, composicao: ia.composicao.codigo, tampaMaterial: ia.tampa, canaleta: { raio: Ha, topoBerma: Ja } },
fontes: ["SINAPI " + ib.uf + " " + ib.mes + ": " + ia.linhas.map(function (jb) { return jb.codigo; }).join(" + ") + " (dimensões da descrição oficial)", "espessuras de desenho: " + (ja.obs || "")] };
}
var $ = {
degrauLarg: 0.30,
degrauSai: 0.12,
degrauEsp: 0.025,
degrauPrimeiro: 0.40
};
function aa(da, ea, fa) {
fa = fa || {};
var ga = c(); if (!ga || !da) return null;
var ha = O(G(da), g(da.prof, 0)); if (!ha) return null;
var ia = ha.desenho || {}, ja = g(ia.parede_m, 0), ka = g(ia.chamine_parede_m, ja), la = g(ia.fundo_m, 0), ma = ha.laje, na = fa.lod === "longe";
var oa = [0, 1, 0], pa = na ? X.segsLonge : X.segs, qa = ha.prof, ra = [g(da.x, 0), g(da.y, 0), g(da.z, 0)];
var sa = ra[1] - qa, ta = ha.diam / 2, ua = g(ha.chamine.diam, 0) / 2 || ta, va = sa + ha.balao, wa = va + ma;
var xa = new ga.Malha(), ya = new ga.Malha(), za = new ga.Malha(), Aa = new ga.Malha(), Ba = new ga.Malha(), Ca = new ga.Malha(), Da = new ga.Malha(), Ea = ha.avisos.slice(), Fa = [];
var Ga = (ea || []).filter(function (db) { return db && db.dir && Math.abs(db.dir[1]) < 0.9; });
var Ha = Ga.slice().sort(function (db, eb) { return g((db.ponto || {}).y, 0) - g((eb.ponto || {}).y, 0); })[0];
var Ia = Ha ? W([Ha.dir[0], 0, Ha.dir[2]]) : [1, 0, 0], Ja = [-Ia[2], 0, Ia[0]];
var Ka = (Ha ? g(Ha.dn, X.dnSemTubo) : X.dnSemTubo) * h / 2;
var La = Ha && Ha.ponto ? g(Ha.ponto.y, sa) - Ka : sa + X.calha;
var Ma = Math.max(X.calhaMin, La - sa) + Ka, Na = na ? X.arcoLonge : X.arco;
ga.varrer(xa, ga.reta([ra[0], sa - la, ra[2]], oa), n([[0, ta / h], [0, (ta + ja) / h], [(ha.balao + la) / h, (ta + ja) / h], [(ha.balao + la) / h, ta / h]]), pa, true);
ga.varrer(ya, ga.reta([ra[0], sa - la, ra[2]], oa), n([[0, 0], [0, (ta + ja) / h], [la / h, (ta + ja) / h], [la / h, 0]]), pa, false);
var Oa = Ka / X.margemCanal, Pa = Math.sqrt(Math.max(0, ta * ta - Oa * Oa)), Qa = na ? X.estacoesLonge : X.estacoes, Ra = [], Sa = [];
for (var Ta = 0; Ta <= Qa; Ta++) { var Ua = -Pa + 2 * Pa * Ta / Qa; Ra.push(Ua); Sa.push(V(2 * Math.sqrt(Math.max(Oa * Oa, ta * ta - Ua * Ua)), Ma, Ka, Na).topo); }
U(za, [ra[0], sa, ra[2]], Ia, Ja, oa, Ra, Sa);
ga.varrer(Aa, ga.reta([ra[0], va, ra[2]], oa), n([[0, ua / h], [0, (ta + ja) / h], [ma / h, (ta + ja) / h], [ma / h, ua / h]]), pa, true);
if (ha.chamine.h > i) ga.varrer(Ba, ga.reta([ra[0], wa, ra[2]], oa), n([[0, ua / h], [0, (ua + ka) / h], [ha.chamine.h / h, (ua + ka) / h], [ha.chamine.h / h, ua / h]]), pa, true);
var Va = (ha.tampaComp && ha.tampaComp.diam ? ha.tampaComp.diam : ua * 2) / 2, Wa = X.tampao + X.saliencia;
ga.varrer(Ca, ga.reta([ra[0], ra[1] - X.tampao, ra[2]], oa), n([[0, 0], [0, (Va + X.aro) / h], [Wa / h, (Va + X.aro) / h], [Wa / h, 0]]), pa, false);
var Xa = g(ia.degrau_passo_m, 0), Ya = 0;
if (Xa > i) for (var Za = sa + Math.max(Ma, $.degrauPrimeiro); Za < ra[1] - Xa / 2; Za += Xa) {
var _a = Za < va ? ta : (Za < wa ? null : ua); if (_a == null) continue;
var $a = [ra[0] - Ia[0] * (_a - $.degrauSai / 2), Za, ra[2] - Ia[2] * (_a - $.degrauSai / 2)];
ga.caixaM(Da, $a, [Ia, oa, Ja], [$.degrauSai / 2, $.degrauEsp / 2, $.degrauLarg / 2]); Ya++;
}
(ea || []).forEach(function (db) {
var eb = db.dir || [1, 0, 0]; if (Math.abs(eb[1]) > 0.9) return;
Fa.push({ trecho: db.trecho, lado: db.lado, raio: ta, centro: ra });
var fb = db.ponto || {}; if (g(fb.y, sa) - g(db.dn, 0) * h / 2 < sa - i) Ea.push("o tubo " + db.trecho + " chega abaixo do fundo do poço de visita: aprofunde o PV");
if (g(fb.y, sa) + g(db.dn, 0) * h / 2 > va + i) Ea.push("o tubo " + db.trecho + " chega acima do balão (na laje/chaminé): rebaixe o tubo ou aprofunde o PV");
});
var ab = [{ papel: "corpo", malha: xa }, { papel: "corpo", malha: ya }, { papel: "corpo", malha: za }, { papel: "corpo", malha: Aa }, { papel: "corpo", malha: Ba }, { papel: "ferro", malha: Ca }, { papel: "ferro", malha: Da }];
var bb = E() || {}, cb = bb.sinapi || {};
return { partes: ab.filter(function (db) { return db.malha.idx.length; }), extras: [], portas: Fa, avisos: Ea, aConferir: true, tipoCaixa: G(da), pv: true,
compra: ha.linhas.map(function (db) { return { codigo: db.codigo, descricao: db.descricao, qtd: db.qtd, unidade: db.unidadeQto, obs: "composição SINAPI" }; }),
cotas: { forma: "circular", diam: ha.diam, prof_m: qa, balao: ha.balao, laje: ma, chamine: ha.chamine, parede: ja, fundo: la, degraus: Ya, composicao: ha.composicao.codigo, tampaMaterial: "ferro", canaleta: { raio: Ka, topoBerma: Ma } },
fontes: ["SINAPI " + cb.uf + " " + cb.mes + ": " + ha.linhas.map(function (db) { return db.codigo + " × " + db.qtd + " " + db.unidadeQto; }).join(" + ") + " (Ø e profundidade da descrição oficial)",
"NBR 8160:1999 5.1.5.3 (p.19) pelo HidNormas es.poco_visita", "espessuras e degraus de desenho: " + (ia.obs || "")] };
}
function ba(da, ea, fa) { if (M(g(da && da.prof, 0))) { var ga = aa(da, ea, fa); if (ga) return ga; } return G(da) === "pvc300" || G(da) === "tigre" ? D(da, ea, fa) : _(da, ea, fa); }
var ca = { VERSAO: 3,
FORMA: k, FORMA_CX: X, FORMA_PV: $, geo: ba, geoPvc: D, geoCaixa: _, geoPV: aa, ehPV: M, escolherPV: O, normaPV: L, composicao: q, ficha: f, porqueNaoTigre: R,
tipoDe: G, tampaDe: H, escolher: P, dims: S, orcamento: T, TIPOS: F, _int: { secaoBerma: V, solidoSecoes: U } };
a.HidCI = ca;
if (typeof module !== "undefined" && module.exports) module.exports = ca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
