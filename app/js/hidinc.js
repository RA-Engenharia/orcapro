/*RA:62a4ef2db5d94c35e10e4477f33beaf9:ca5662857827df62d9795274a4032148*/
(function (a) {
"use strict";
function b(la, ma) {
if (a[la]) return a[la];
if (typeof require === "function") { try { return require(ma); } catch (na) {} }
return null;
}
function c(la) { return Array.isArray(la) ? la : []; }
function d(la, ma) { var na = Number(la); return la !== null && la !== undefined && la !== "" && typeof la !== "boolean" && isFinite(na) ? na : ma; }
function e(la) { return la == null ? la : JSON.parse(JSON.stringify(la)); }
function f(la) { return la == null || !isFinite(la) ? "—" : String(Math.round(la * 100) / 100).replace(".", ","); }
function g() { return b("HidNormas", "./hidnormas.js"); }
function h() { return b("HidHidraulica", "./hidhidraulica.js"); }
function i() { return b("HidCatalogo", "./hidcatalogo.js"); }
var j = { k: 605, eq: 1.85, ec: 1.85, ed: 4.87, escala: 1e4 };
var k = { k: 605, eq: 1.85, ec: 1.85, ed: 4.87, escala: 1e5 };
var l = 100;
var m = 60;
var n = 1000, o = 1000, p = 100;
var q = 1e-9;
var r = "a 9.4.2.1.2 imprime Pv = 255·Q²/D⁴; pela dimensão (ρv²/2, ρ 998 kg/m³) o coeficiente é 224,7 (kPa, L/min, mm) — sem potência de 10 faltando, coeficiente impresso ~13 % acima. O cálculo usa a pressão TOTAL (não desconta Pv): lado seguro";
var s = 0.5;
var t = 20000;
var u = 250;
var v = 200;
var w = 12;
var x = 3;
var y = 3;
var z = 4;
var A = { dobro: 2, triplo: 3, "quádruplo": 4 };
var B = "incendio";
var C = {
exig: "in.it01.exigencias_por_ocupacao", classif: "in.it01.classificacao_ocupacao",
tipos: "in.it17.tipos_sistema", comp: "in.it17.componentes_por_ponto", ri: "in.it17.reserva_incendio",
hw: "in.it17.hazen_williams", r17: "in.it17.regras_dimensionamento", poco: "in.it17.poco_succao", isen: "in.it17.isencoes",
riFora: "in.it17.ri_por_ocupacao_fora_da_tabela",
risco16: "in.it16.classe_de_risco_carga_incendio", a16: "in.it16.classe_A_unidade_e_distancia", b16: "in.it16.classe_B_unidade_e_distancia",
cdk16: "in.it16.classes_C_D_K_distancia", cap16: "in.it16.capacidade_extintora_minima", r16: "in.it16.regras_instalacao",
r18: "in.it18.regras", dens18: "in.it18.densidade_x_area_operacao", ext18: "in.it18.duracao_rti_chuveiros_risco_extraordinario",
dem: "in.nbr10897.demanda_agua_tigre", tab: "in.nbr10897.dimensionamento_por_tabela_tigre",
r10: "in.nbr10897.regras", densArea: "in.nbr10897.densidade_area", duracao: "in.nbr10897.duracao", demHid: "in.nbr10897.demanda_hidrantes", metTab: "in.nbr10897.metodo_tabela",
fatorK: "in.nbr10897.fator_k", kMinTeto: "in.nbr10897.k_minimo_teto_alto", tetoAltoP: "in.nbr10897.teto_alto_padrao", tetoAltoE: "in.nbr10897.teto_alto_estendida",
espPadrao: "in.nbr10897.espacamento_padrao", defletor: "in.nbr10897.defletor_teto", obst: "in.nbr10897.obstrucao_tabela15", hwC: "in.nbr10897.hazen_williams_c",
tubLeve: "in.nbr10897.tubos_leve", tubOrd: "in.nbr10897.tubos_ordinario", tubOrdEsp: "in.nbr10897.tubos_ordinario_espacamento_maior", tubLeveForro: "in.nbr10897.tubos_leve_acima_abaixo_forro",
n13tipos: "in.nbr13714.tipos", n13comp: "in.nbr13714.componentes", n13dur: "in.nbr13714.duracao", n13hw: "in.nbr13714.hazen_williams_c", n13poco: "in.nbr13714.poco_succao",
acoTubo: "ind.tubo.aco_carbono", zinco: "in.nbr5590.zinco_minimo",
n13apl: "in.nbr13714.aplicabilidade", n13d7: "in.nbr13714.alternativo_d7", r13: "in.nbr13714.regras",
tubOrdForro: "in.nbr10897.tubos_ordinario_acima_abaixo_forro", respRap: "in.nbr10897.resposta_rapida", riscoDiv: "in.nbr10897.risco_por_divisao", armaz: "in.nbr10897.armazenamento"
};
var D = ["extintores", "hidrantes_mangotinhos", "chuveiros_automaticos"];
var E = { extintores: "extintores", hidrantes_mangotinhos: "hidrantes e mangotinhos", chuveiros_automaticos: "chuveiros automáticos" };
var F = { aco_galvanizado: "Galvanizado", galvanizado: "Galvanizado", aco_preto: "Aço preto (sistema de tubo molhado)",
aco_preto_seco: "Aço preto (sistema de tubo seco)", cobre: "Cobre", pvc: "Plástico", cpvc: "Plástico", ppr: "Plástico",
plastico: "Plástico", ferro_fundido: "Ferro fundido ou dúctil sem revestimento interno",
ferro_fundido_cimento: "Ferro fundido ou dúctil com revestimento interno de cimento" };
var G = { "D.1.1": "I", "D.1.5": "J" };
var H = "40";
var I = 3;
var J = { aco_preto: "Aço preto — sistemas molhados", aco_preto_seco: "Aço preto — sistemas secos", aco_galvanizado: "Galvanizado", galvanizado: "Galvanizado",
cobre: "Cobre ou aço inoxidável", aco_inox: "Cobre ou aço inoxidável", cpvc: "Plástico certificado", plastico: "Plástico certificado",
ferro_fundido: "Ferro fundido ou dúctil sem revestimento", ferro_fundido_cimento: "Ferro fundido ou dúctil com revestimento de cimento" };
var K = { aco_galvanizado: "aço galvanizado", galvanizado: "aço galvanizado", cobre: "cobre" };
function L(la) {
var ma = String(la == null ? "" : la).trim();
if (new RegExp("^\\d+(\\.\\d\\d\\d)+(,\\d+)?$").test(ma)) ma = ma.replace(/\./g, "").replace(",", ".");
else ma = ma.replace(",", ".");
var na = Number(ma);
return ma !== "" && isFinite(na) ? na : null;
}
var M = "([\\d.,]+)";
function N(la) {
var ma = String(la).replace(/\s/g, ""), na;
if ((na = new RegExp("^H<=" + M + "$").exec(ma))) return { min: null, max: L(na[1]) };
if ((na = new RegExp("^" + M + "<H<=" + M + "$").exec(ma))) return { min: L(na[1]), max: L(na[2]) };
if ((na = new RegExp("^H>" + M + "$").exec(ma))) return { min: L(na[1]), max: null };
return null;
}
function O(la) {
var ma = String(la).trim(), na;
if ((na = new RegExp("^até " + M + "$").exec(ma))) return { de: null, ate: L(na[1]) };
if ((na = new RegExp("^" + M + " a " + M + "$").exec(ma))) return { de: L(na[1]), ate: L(na[2]) };
if ((na = new RegExp("^acima de " + M + "$").exec(ma))) return { de: L(na[1]), ate: null, acima: true };
return null;
}
function P(la) {
return String(la).split(";").map(function (ma) {
var na, oa = null, pa = null, qa = /carga de inc/i.test(ma);
if ((na = new RegExp("acima de " + M + " até " + M + " MJ").exec(ma))) { oa = L(na[1]); pa = L(na[2]); }
else if ((na = new RegExp("carga de incêndio até " + M + " MJ").exec(ma))) { pa = L(na[1]); }
else if ((na = new RegExp(">\\s*" + M + " MJ").exec(ma))) { oa = L(na[1]); }
return { divisoes: ma.match(/[A-M]-\d+/g) || [], cargaMin: oa, cargaMax: pa, comCarga: qa, texto: ma.trim() };
});
}
function Q(la) {
var ma = String(la || ""), na = /(\d+)\s*-\s*A/.exec(ma), oa = /(\d+)\s*-\s*B/.exec(ma);
return { A: na ? Number(na[1]) : null, B: oa ? Number(oa[1]) : null, C: /(^|[:;\s])C\b/.test(ma.replace(/-B:C/, "-B; C")), texto: ma };
}
function R(la, ma, na) {
var oa = false, pa = la.length, qa, ra;
for (qa = 0, ra = pa - 1; qa < pa; ra = qa++) {
var sa = la[qa], ta = la[ra];
if (((sa.z > na) !== (ta.z > na)) && (ma < (ta.x - sa.x) * (na - sa.z) / (ta.z - sa.z) + sa.x)) oa = !oa;
}
return oa;
}
function S(la) { var ma = 0; for (var na = 0, oa = la.length - 1; na < la.length; oa = na++) ma += (la[oa].x + la[na].x) * (la[oa].z - la[na].z); return Math.abs(ma) / 2; }
function T(la) { return c(la).map(function (ma) { return { x: d(ma.x, 0), z: d(ma.z != null ? ma.z : ma.y, 0) }; }); }
function U(la, ma, na) {
var oa = T(la), pa = c(ma).map(T);
if (oa.length < x) return null;
var qa = Infinity, ra = -Infinity, sa = Infinity, ta = -Infinity;
oa.forEach(function (Ga) { qa = Math.min(qa, Ga.x); ra = Math.max(ra, Ga.x); sa = Math.min(sa, Ga.z); ta = Math.max(ta, Ga.z); });
var ua = d(na, s), va = (ra - qa) * (ta - sa);
if (va / (ua * ua) > t) ua = Math.sqrt(va / t);
var wa = Math.max(1, Math.ceil((ra - qa) / ua)), xa = Math.max(1, Math.ceil((ta - sa) / ua));
var ya = [], za = [];
for (var Aa = 0; Aa < xa; Aa++) for (var Ba = 0; Ba < wa; Ba++) {
var Ca = qa + (Ba + 1 / 2) * ua, Da = sa + (Aa + 1 / 2) * ua, Ea = R(oa, Ca, Da);
if (Ea) for (var Fa = 0; Fa < pa.length; Fa++) if (pa[Fa].length >= x && R(pa[Fa], Ca, Da)) { Ea = false; break; }
ya.push(Ea); if (Ea) za.push(Aa * wa + Ba);
}
return { nx: wa, nz: xa, h: ua, x0: qa, z0: sa, livre: ya, lista: za, area_m2: S(oa) };
}
function V(la, ma) { var na = ma % la.nx, oa = (ma - na) / la.nx; return { x: la.x0 + (na + 1 / 2) * la.h, z: la.z0 + (oa + 1 / 2) * la.h }; }
function W(la, ma) {
var na = -1, oa = Infinity;
la.lista.forEach(function (pa) { var qa = V(la, pa), ra = Math.sqrt((qa.x - ma.x) * (qa.x - ma.x) + (qa.z - ma.z) * (qa.z - ma.z)); if (ra < oa) { oa = ra; na = pa; } });
return na < 0 ? null : { i: na, d: oa };
}
function X(la) {
if (la.adj) return la.adj;
var ma = [[1, 0, []], [-1, 0, []], [0, 1, []], [0, -1, []],
[1, 1, [[1, 0], [0, 1]]], [1, -1, [[1, 0], [0, -1]]], [-1, 1, [[-1, 0], [0, 1]]], [-1, -1, [[-1, 0], [0, -1]]],
[1, 2, [[0, 1], [1, 1]]], [-1, 2, [[0, 1], [-1, 1]]], [1, -2, [[0, -1], [1, -1]]], [-1, -2, [[0, -1], [-1, -1]]],
[2, 1, [[1, 0], [1, 1]]], [2, -1, [[1, 0], [1, -1]]], [-2, 1, [[-1, 0], [-1, 1]]], [-2, -1, [[-1, 0], [-1, -1]]]];
var na = ma.map(function (pa) { return la.h * Math.sqrt(pa[0] * pa[0] + pa[1] * pa[1]); });
function oa(pa, qa) { return pa >= 0 && qa >= 0 && pa < la.nx && qa < la.nz && la.livre[qa * la.nx + pa]; }
la.adj = {};
la.lista.forEach(function (pa) {
var qa = pa % la.nx, ra = (pa - qa) / la.nx, sa = [];
for (var ta = 0; ta < ma.length; ta++) {
var ua = qa + ma[ta][0], va = ra + ma[ta][1];
if (!oa(ua, va)) continue;
var wa = true; for (var xa = 0; xa < ma[ta][2].length; xa++) if (!oa(qa + ma[ta][2][xa][0], ra + ma[ta][2][xa][1])) { wa = false; break; }
if (wa) sa.push(va * la.nx + ua, na[ta]);
}
la.adj[pa] = sa;
});
return la.adj;
}
function Y(la, ma, na) {
var oa = W(la, ma), pa = la.nx * la.nz, qa = new Array(pa), ra, sa = X(la), ta = na == null ? Infinity : na;
for (ra = 0; ra < pa; ra++) qa[ra] = Infinity;
if (!oa) return qa;
var ua = [], va = [];
function wa(Ea, Fa) { ua.push(Fa); va.push(Ea); var Ga = ua.length - 1; while (Ga > 0) { var Ha = (Ga - 1) >> 1; if (ua[Ha] <= ua[Ga]) break; var Ia = ua[Ha]; ua[Ha] = ua[Ga]; ua[Ga] = Ia; Ia = va[Ha]; va[Ha] = va[Ga]; va[Ga] = Ia; Ga = Ha; } }
function xa() { var Ea = ua.pop(), Fa = va.pop(); if (ua.length) { ua[0] = Ea; va[0] = Fa; var Ga = 0, Ha = ua.length; for (;;) { var Ia = 2 * Ga + 1, Ja = Ia + 1, Ka = Ga; if (Ia < Ha && ua[Ia] < ua[Ka]) Ka = Ia; if (Ja < Ha && ua[Ja] < ua[Ka]) Ka = Ja; if (Ka === Ga) break; var La = ua[Ka]; ua[Ka] = ua[Ga]; ua[Ga] = La; La = va[Ka]; va[Ka] = va[Ga]; va[Ga] = La; Ga = Ka; } } }
qa[oa.i] = oa.d; wa(oa.i, oa.d);
while (ua.length) {
var ya = ua[0], za = va[0]; xa();
if (ya > qa[za] || ya > ta) continue;
var Aa = sa[za];
for (var Ba = 0; Ba < Aa.length; Ba += 2) { var Ca = Aa[Ba], Da = ya + Aa[Ba + 1]; if (Da < qa[Ca]) { qa[Ca] = Da; if (Da <= ta) wa(Ca, Da); } }
}
return qa;
}
function Z(la, ma, na, oa) {
var pa = {}, qa = ma.map(function (sa) { return Y(la, sa, na); });
la.lista.forEach(function (sa) { var ta = 0; qa.forEach(function (ua) { if (ua[sa] <= na) ta++; }); pa[sa] = ta; });
var ra = la.lista.filter(function (sa) { return pa[sa] < oa; });
return { descobertas: ra.length, celulas: la.lista.length, area_descoberta_m2: ra.length * la.h * la.h,
exemplos: ra.slice(0, y).map(function (sa) { return V(la, sa); }), distancias: qa };
}
function _(la, ma, na, oa, pa, qa) {
var ra = Math.max(1, Math.round(Math.sqrt(la.lista.length / u)));
var sa = la.lista.filter(function (Ka) { var La = Ka % la.nx, Ma = (Ka - La) / la.nx; return La % ra === 0 && Ma % ra === 0; });
if (!sa.length) sa = la.lista.slice();
var ta = sa.map(function (Ka) { return Y(la, V(la, Ka), na); });
var ua = {}; la.lista.forEach(function (Ka) { ua[Ka] = 0; });
ma.forEach(function (Ka) { var La = Y(la, Ka, na); la.lista.forEach(function (Ma) { if (La[Ma] <= na) ua[Ma]++; }); });
var va = [], wa = {};
function xa(Ka) { var La = 0; la.lista.forEach(function (Ma) { if (ua[Ma] < oa && ta[Ka][Ma] <= na) La++; }); return La; }
function ya(Ka) { wa[Ka] = 1; va.push(V(la, sa[Ka])); la.lista.forEach(function (La) { if (ta[Ka][La] <= na) ua[La]++; }); }
var za = T(pa);
if (za.length && qa != null && !ma.length) {
var Aa = {}; za.forEach(function (Ka) { var La = Y(la, Ka, qa); sa.forEach(function (Ma, Na) { if (La[Ma] <= qa) Aa[Na] = 1; }); });
var Ba = Object.keys(Aa).map(Number), Ca = -1, Da = -1;
Ba.forEach(function (Ka) { var La = xa(Ka); if (La > Da) { Da = La; Ca = Ka; } });
if (Ca >= 0) ya(Ca);
}
for (var Ea = 0; Ea < sa.length; Ea++) {
if (!la.lista.some(function (Ka) { return ua[Ka] < oa; })) break;
var Fa = -1, Ga = 0;
for (var Ha = 0; Ha < sa.length; Ha++) { if (wa[Ha] && oa <= 1) continue; var Ia = xa(Ha); if (Ia > Ga) { Ga = Ia; Fa = Ha; } }
if (Fa < 0) break;
ya(Fa);
}
var Ja = la.lista.filter(function (Ka) { return ua[Ka] < oa; });
return { pontos: va, descobertas: Ja.length, area_descoberta_m2: Ja.length * la.h * la.h, exemplos: Ja.slice(0, y).map(function (Ka) { return V(la, Ka); }) };
}
function $(la, ma) { return la * ma; }
function aa(la, ma, na, oa) { return { n: Math.ceil(la / ma - q), porRamal: oa == null ? null : Math.ceil(oa * Math.sqrt(la) / na - q) }; }
function ba(la, ma) {
var na = Infinity;
for (var oa = 0, pa = la.length - 1; oa < la.length; pa = oa++) {
var qa = la[pa], ra = la[oa], sa = ra.x - qa.x, ta = ra.z - qa.z, ua = sa * sa + ta * ta, va = ua > 0 ? Math.max(0, Math.min(1, ((ma.x - qa.x) * sa + (ma.z - qa.z) * ta) / ua)) : 0;
var wa = qa.x + va * sa, xa = qa.z + va * ta; na = Math.min(na, Math.sqrt((ma.x - wa) * (ma.x - wa) + (ma.z - xa) * (ma.z - xa)));
}
return na;
}
function ca(la, ma, na) { return la > 0 ? j.k * Math.pow(la, j.eq) * Math.pow(ma, -j.ec) * Math.pow(na, -j.ed) * j.escala : 0; }
function da(la, ma, na) { return la > 0 ? k.k * Math.pow(la, k.eq) / (Math.pow(ma, k.ec) * Math.pow(na, k.ed)) * k.escala : 0; }
function ea(la, ma, na) { var oa = fa(la, ma); return d(na, h().agua(h().T_PADRAO_C).rho) * oa * oa / 2 / n; }
function fa(la, ma) { var na = la / n / m, oa = ma / o; return na / (Math.PI * oa * oa / 4); }
function ga(la, ma) { var na = Math.PI * Math.pow(ma / o, 2) / 4; return la * na * Math.sqrt(2 * h().G) * n * m; }
function ha(la, ma, na) { var oa = la(ma); for (var pa = 0; pa < v; pa++) { var qa = (ma + na) / 2, ra = la(qa); if ((ra > 0) === (oa > 0)) { ma = qa; oa = ra; } else na = qa; } return (ma + na) / 2; }
function ia(la, ma) {
la = la || {};
var na = g();
var oa = ma || na.contexto();
var pa = [];
function qa(ob, pb, qb) { if (!pa.some(function (rb) { return rb.chave === ob && rb.motivo === pb; })) pa.push({ chave: ob, motivo: pb, usadoEm: qb ? [qb] : [] }); }
var ra = {
fixture: oa.fixture,
consulta: function (ob, pb, qb, rb) { var sb = oa.consulta(ob, pb, qb, rb); if (!sb.ok) qa(sb.ref || ob, sb.motivo, rb); return sb; },
linhas: function (ob, pb, qb) { var rb = oa.linhas(ob, pb, qb); if (!rb) qa(ob, "tabela " + ob + " indisponível", qb); return rb; },
pendencia: function (ob, pb, qb) { oa.pendencia(ob, pb, qb); qa(ob, pb, qb); }
};
var sa = { versao: 1, sistema: B, status: "pendente", ok: false, fixture: !!oa.fixture,
enquadramento: null, reserva: null, hidrantes: null, extintores: null, chuveiros: null,
premissas: [], verificacoes: [], avisos: [], problemas: [], pendencias: [], normas: [],
ops: [], opsDesfazer: [], aplicavel: !!(b("BimInst", "./biminst.js") && b("BimInst", "./biminst.js").SISTEMAS && b("BimInst", "./biminst.js").SISTEMAS.incendio), patch: "docs/hidro/PATCH-BIMINST-INCENDIO.md", resumo: null };
var ta = c(la.pavimentos);
function ua(ob, pb) {
var qb = na.fonte(ob); if (!qb) return null;
return { chave: qb.chave, norma: qb.norma, edicao: qb.edicao, doc: qb.doc, pagina: qb.pagina, tabela: (qb.tabela || "") + (pb ? " — " + pb : ""), tipo: qb.tipo };
}
function va(ob, pb, qb, rb) { if (!sa.premissas.some(function (sb) { return sb.item === ob; })) sa.premissas.push({ item: ob, valor: pb, origem: qb || "padrao_motor", fonte: rb || null }); }
function wa(ob, pb, qb, rb, sb, tb, ub, vb, wb) {
var xb = null;
if (tb !== null && qb != null && rb != null && isFinite(qb) && isFinite(rb)) xb = wb === "min" ? (qb > 0 ? rb / qb : null) : (rb > 0 ? qb / rb : null);
var yb = { id: "in-v" + sa.verificacoes.length, sistema: B, alvo: ob, nome: pb, valor: qb, limite: rb, unidade: sb || "", eta: xb,
ok: tb, status: tb === null ? "pendente" : (tb ? "ok" : "reprovado"), passos: ub || [], fonte: vb || null };
sa.verificacoes.push(yb); return yb;
}
function xa(ob, pb, qb, rb) {
var sb = rb || { texto: "revisar com o RT" };
sa.avisos.push({ id: "in-" + sa.avisos.length, sistema: B, gravidade: ob, texto: pb, elementos: qb || [], corrigir: sb });
sa.problemas.push({ texto: pb, elementos: qb || [], acao: sb });
}
var ya = la.regra === "NBR13714" ? "NBR13714" : "IT17-MG", za = ya === "NBR13714";
var Aa = [];
function Ba(ob, pb, qb) { return Ga(C.r13, "item", ob, pb, qb || "hidrantes — NBR 13714"); }
function Ca(ob, pb) { var qb = "NBR 13714 " + ob + ": " + pb + " — em MG vale a IT 17 (hierarquia do RT)"; if (Aa.indexOf(qb) < 0) Aa.push(qb); return qb; }
function Da(ob) {
var pb = c(la.confirmacoesRT).filter(function (tb) { return tb && String(tb.item || "").split(/\s+/)[0] === ob; })[0];
if (!pb) return null;
var qb = String(pb.justificativa == null ? "" : pb.justificativa).trim(), rb = String(pb.responsavel == null ? "" : pb.responsavel).trim();
if (!qb || !rb) {
if (!sa.avisos.some(function (tb) { return tb.texto.indexOf("confirmação da isenção " + ob) === 0; }))
xa("aviso", "confirmação da isenção " + ob + " incompleta (" + (!rb ? "sem responsável" : "sem justificativa") + "): a isenção continua pendente", [], { texto: "preencher justificativa e responsável (nome / CREA) em confirmacoesRT" });
return null;
}
var sb = "isenção " + ob + " confirmada pelo RT " + rb;
if (!sa.premissas.some(function (tb) { return tb.item === sb; })) sa.premissas.push({ item: sb, valor: sb + ": " + qb, origem: "confirmacao_rt", fonte: ua(C.isen, ob) });
return { justificativa: qb, responsavel: rb };
}
var Ea = { aco_galvanizado: 1, galvanizado: 1, aco_preto: 1, aco_preto_seco: 1 };
function Fa(ob, pb, qb) {
if (!Ea[ob]) return null;
var rb = String(pb || H), sb = ra.linhas(C.acoTubo, null, qb);
if (!sb) return null;
var tb = {};
sb.forEach(function (vb) { if (String(vb.serie) === rb) { var wb = d(vb.de_mm, null), xb = d(vb.e_mm, null); if (wb != null && xb != null) tb[d(vb.dn, 0)] = wb - 2 * xb; } });
if (!Object.keys(tb).length) { ra.pendencia(C.acoTubo + "[Sch " + rb + "]", "schedule " + rb + " sem linhas na tabela de tubos de aço", qb); return null; }
if (!pb) va("schedule do tubo de aço", "Sch " + rb + " (padrão para hidrantes/chuveiros; informe rede.schedule) — DI = DE − 2·e (NBR 5590 / ASME B36.10M)", "padrao_motor", ua(C.acoTubo));
if (/galv/.test(ob)) { var ub = ra.consulta(C.zinco, null, "valor", qb); if (ub.ok) va("galvanização do tubo", "camada de zinco ≥ " + ub.valor + " g/m² (média de dois corpos de prova, NBR 5590 5.10.3.2)", "norma", ub.fonte); }
return tb;
}
function Ga(ob, pb, qb, rb, sb) {
var tb = ra.linhas(ob, null, sb); if (!tb) return null;
var ub = tb.filter(function (vb) { return String(vb[pb]) === qb && (!rb || String(vb.regra).indexOf(rb) >= 0); })[0];
if (!ub) { ra.pendencia(ob + "[" + qb + "]", "linha do item " + qb + (rb ? " (\"" + rb + "\")" : "") + " não encontrada em " + ob, sb); return null; }
return { valor: ub.valor, num: typeof ub.valor === "number" ? ub.valor : L(ub.valor), linha: ub, fonte: ua(ob, "item " + qb + (ub.pagina_pdf != null ? ", PDF p." + ub.pagina_pdf : "")) };
}
var Ha = sa.enquadramento = Ja();
Ha.regra = ya;
if (za) Ia();
function Ia() {
var ob = Ha.medidas.hidrantes_mangotinhos, pb = Ba("D.1", "área"), qb = Ba("D.1", "altura");
ob.passos = ["regra NBR 13714 (fora de MG ou escolhida pelo usuário): a exigência de hidrantes sai do Anexo D, não da IT 01"]; ob.notas = []; ob.fonte = ua(C.n13apl, "D.1");
if (!pb || !qb) { ob.exigido = null; return; }
if (Ha.area_m2 == null && Ha.altura_m == null) { ob.exigido = null; ra.pendencia("entrada.incendio.area_m2", "área construída e altura não informadas (NBR 13714 D.1)", "enquadramento — NBR 13714"); return; }
var rb = Ha.area_m2 != null && Ha.area_m2 > pb.num, sb = Ha.altura_m != null && Ha.altura_m > qb.num;
ob.exigido = rb || sb;
ob.passos.push("D.1: área " + f(Ha.area_m2) + " m² " + (rb ? ">" : "≤") + " " + f(pb.num) + " m² e/ou altura " + f(Ha.altura_m) + " m " + (sb ? ">" : "≤") + " " + f(qb.num) + " m → " + (ob.exigido ? "exigido" : "não exigido"));
if (!ob.exigido && (Ha.area_m2 == null || Ha.altura_m == null)) { ob.exigido = null; ra.pendencia("entrada.incendio." + (Ha.area_m2 == null ? "area_m2" : "altura_m"), "a NBR 13714 D.1 depende da área E da altura", "enquadramento — NBR 13714"); }
Ha.status = D.some(function (tb) { return Ha.medidas[tb].exigido === null; }) ? "pendente" : "ok";
xa("info", "regra NBR 13714: extintores e chuveiros seguem a IT 01/IT 16 de MG como referência — fora de MG, conferir a IT do Corpo de Bombeiros do estado", [], { texto: "conferir a regulamentação estadual de extintores e chuveiros" });
}
function Ja() {
var ob = String(la.ocupacao || "").toUpperCase().replace(/\s/g, "");
var pb = { divisao: ob, grupo: null, grupoLetra: ob.charAt(0) || null, descricao: null, area_m2: d(la.area_m2, null), altura_m: d(la.altura_m, null),
construidaAte2005: !!la.construidaAte2005, faixaAltura: null, tabela: null, medidas: {}, isencoes: [], isencoesPossiveis: [], status: "pendente" };
D.forEach(function (Fb) { pb.medidas[Fb] = { exigido: null, valor: null, notas: [], passos: [], fonte: null }; });
if (!ob) { ra.pendencia("entrada.incendio.ocupacao", "divisão de ocupação não informada (Decreto 47.998/2020, Anexo: A-1 … M-8)", "enquadramento"); return pb; }
var qb = ra.linhas(C.classif, null, "enquadramento — classificação da ocupação"), rb = qb && qb.filter(function (Fb) { return Fb.divisao === ob; })[0];
if (!rb) { ra.pendencia(C.classif + "[" + ob + "]", "a divisão " + ob + " não está na classificação do Decreto 47.998/2020", "enquadramento"); return pb; }
pb.grupo = rb.grupo; pb.descricao = rb.descricao + (rb.exemplos ? " (" + rb.exemplos + ")" : "");
var sb = ra.linhas(C.exig, null, "enquadramento — IT 01 Anexo A"), tb = sb && sb.filter(function (Fb) { return c(Fb.divisoes).indexOf(ob) >= 0; })[0];
if (!tb) {
ra.pendencia(C.exig + "[" + ob + "]", "a divisão " + ob + " não tem linha nas tabelas do Anexo A da IT 01 gravadas na base (a IT 01 A.4.1 isenta a residência unifamiliar; o grupo M segue IT/norma específica) — o RT declara as medidas", "enquadramento");
return pb;
}
pb.tabela = { tabela: tb.tabelaIT01, pagina: tb.pagina_pdf };
var ub = c(tb.classes_altura_m), vb = null;
if (pb.altura_m != null) ub.forEach(function (Fb, Gb) { var Hb = N(Fb); if (Hb && (Hb.min == null || pb.altura_m > Hb.min) && (Hb.max == null || pb.altura_m <= Hb.max)) { vb = Gb; pb.faixaAltura = Fb; } });
var wb = ua(C.exig, tb.tabelaIT01 + " (PDF p." + tb.pagina_pdf + ")");
var xb = tb.notas || {};
var yb = pb.area_m2;
D.forEach(function (Fb) {
var Gb = pb.medidas[Fb], Hb = c(tb[Fb]); Gb.fonte = wb;
var Ib = /sem classes de altura/i.test(JSON.stringify(xb));
if (Hb.length === 1 && !Ib && pb.altura_m != null && vb !== 0) {
Gb.passos.push(tb.tabelaIT01 + " só traz a faixa " + ub[0] + " para " + ob + "; altura " + f(pb.altura_m) + " m fora dela");
ra.pendencia(C.exig + "[" + ob + ", H " + pb.altura_m + " m]", "a " + tb.tabelaIT01 + " da IT 01 só tem a faixa " + ub[0] + " para " + ob + " — altura " + f(pb.altura_m) + " m fora da tabela (o RT enquadra)", "enquadramento — " + E[Fb]);
return;
}
var Jb = Hb.length === 1 ? (Ib || vb === 0 ? Hb[0] : null) : (vb == null ? null : Hb[vb]);
if (Jb == null) {
Gb.passos.push("altura da edificação não informada: a " + tb.tabelaIT01 + " separa por altura (" + ub.join(" · ") + ")");
ra.pendencia("entrada.incendio.altura_m", "altura da edificação (IT 01) não informada — a exigência depende da faixa de altura", "enquadramento — " + E[Fb]);
return;
}
Gb.valor = Jb;
Gb.passos.push(tb.tabelaIT01 + " da IT 01 (PDF p." + tb.pagina_pdf + "), " + ob + (Hb.length === 1 ? " (sem faixa de altura)" : ", altura " + f(pb.altura_m) + " m → faixa " + pb.faixaAltura) + ": \"" + Jb + "\"");
if (/^-/.test(String(Jb))) { Gb.exigido = false; Gb.passos.push("não exigido pela tabela"); return; }
var Kb = String(Jb).match(/\(\d+\)/g) || [], Lb = true;
Kb.forEach(function (Nb) {
var Ob = xb[Nb] || "", Pb = Ka(Ob, Fb, ob, yb, pb.construidaAte2005);
Gb.notas.push({ nota: Nb, texto: Ob, efeito: Pb.efeito });
Gb.passos.push("nota " + Nb + ": " + Pb.passo);
if (Pb.exigido === false) Lb = false;
else if (Pb.exigido === null && Lb !== false) Lb = null;
});
if (Lb === null) {
var Mb = la.condicoes && typeof la.condicoes[Fb] === "boolean" ? la.condicoes[Fb] : null;
if (Mb !== null) { Lb = Mb; va("condição da nota da IT 01 (" + E[Fb] + ")", Mb ? "atendida — medida exigida (RT)" : "não se aplica — medida não exigida (RT)", "entrada", wb); Gb.passos.push("condição respondida pelo RT: " + (Mb ? "exigido" : "não exigido")); }
else ra.pendencia("entrada.incendio.condicoes." + Fb, "a exigência de " + E[Fb] + " depende de condição da nota da IT 01 que o motor não avalia (" + Gb.notas.map(function (Nb) { return Nb.nota + " " + Nb.texto; }).join(" | ") + ") — o RT responde em condicoes." + Fb, "enquadramento");
}
Gb.exigido = Lb;
});
var zb = pb.medidas.hidrantes_mangotinhos;
var Ab = ra.linhas(C.isen, null, "enquadramento — isenções da IT 17");
if (Ab) {
pb.isencoesPossiveis = Ab.map(function (Fb) { return { item: Fb.item, caso: Fb.caso, condicao: Fb.condicao }; });
if (zb.exigido === true) {
c(la.isencoes).forEach(function (Fb) {
var Gb = Ab.filter(function (Qb) { return String(Qb.item).split(/\s+e\s+|,\s*/).indexOf(Fb) >= 0 || Qb.item === Fb; })[0];
if (!Gb) { xa("aviso", "isenção \"" + Fb + "\" declarada não existe no Anexo D da IT 17", [], { texto: "corrigir o item (" + Ab.map(function (Qb) { return Qb.item; }).join(", ") + ")" }); return; }
var Hb = String(Gb.item).split(/\s+/)[0], Ib = ua(C.isen, Gb.item), Jb = d(la.cargaIncendio_MJm2, null);
if (Hb === "D.2") {
pb.isencaoD2 = true;
zb.passos.push("D.2 da IT 17 declarada: o SISTEMA continua exigido; só os pontos dos pavimentos marcados (isencaoD2) ficam dispensados, se o hidrante do pavimento vizinho os alcançar (" + Gb.condicao + ")");
if (!ta.some(function (Qb) { return Qb.isencaoD2; })) ra.pendencia("entrada.incendio.pavimentos[].isencaoD2", "isenção D.2 declarada sem marcar o pavimento (edícula, mezanino, sobreloja, zeladoria, duplex/triplex) a que se aplica", "enquadramento — isenção D.2");
return;
}
var Kb = new RegExp("(?:inferior a|até) " + M + " MJ").exec(String(Gb.condicao)), Lb = G[Hb];
if (Lb && Kb) {
var Mb = L(Kb[1]), Nb = pb.grupoLetra === Lb, Ob = Jb != null && Jb <= Mb;
if (Nb && Ob) {
zb.exigido = false; pb.isencoes.push(Gb.item);
zb.passos.push("isento pelo " + Gb.item + " da IT 17: grupo " + Lb + " e carga " + f(Jb) + " ≤ " + f(Mb) + " MJ/m² (conferidos)");
va("isenção de hidrantes (IT 17 " + Gb.item + ")", Gb.caso + " — " + Gb.condicao + " (grupo e carga conferidos)", "entrada", Ib);
} else xa("erro", "isenção " + Gb.item + " recusada: exige " + String(Gb.caso).toLowerCase() + " (grupo " + Lb + ") e " + Gb.condicao + " — a edificação é " + ob + (Jb != null ? " com " + f(Jb) + " MJ/m²" : " sem carga informada"), [],
{ texto: "retirar \"" + Fb + "\" das isenções: o sistema de hidrantes continua exigido" });
return;
}
var Pb = Da(Hb);
if (Pb) { zb.exigido = false; pb.isencoes.push(Gb.item); zb.passos.push("isento pelo " + Gb.item + " da IT 17: condição confirmada pelo RT " + Pb.responsavel + " — " + Pb.justificativa); return; }
zb.exigido = null; pb.isencoesPendentes = (pb.isencoesPendentes || []).concat([Gb.item]);
zb.passos.push("isenção " + Gb.item + " declarada (" + Gb.caso + ": " + Gb.condicao + ") — condição que o motor não confere: PENDENTE de confirmação do RT");
ra.pendencia("entrada.incendio.isencoes." + Hb, "isenção " + Gb.item + " da IT 17 (" + Gb.caso + ": " + Gb.condicao + ") depende de condição que o motor não confere — pendente de confirmação do RT", "enquadramento — isenção");
});
var Bb = d(la.cargaIncendio_MJm2, null), Cb = Ab.filter(function (Fb) { return Fb.item === "D.1.1"; })[0], Db = Cb && new RegExp("inferior a " + M + " MJ").exec(Cb.condicao);
if (zb.exigido === true && pb.grupoLetra === "I" && Bb != null && Db && Bb <= L(Db[1]))
xa("info", "a carga de incêndio informada (" + f(Bb) + " MJ/m²) permite a isenção D.1.1 da IT 17 se a área for exclusivamente industrial", [], { texto: "se for o caso, declarar isencoes: [\"D.1.1\"] (decisão do RT)" });
}
}
var Eb = D.some(function (Fb) { return pb.medidas[Fb].exigido === null; });
pb.status = Eb ? "pendente" : "ok";
return pb;
}
function Ka(ob, pb, qb, rb, sb) {
var tb = String(ob), ub;
if ((ub = new RegExp("Exigido quando a área total for superior a " + M + " m2").exec(tb))) {
var vb = L(ub[1]), wb = new RegExp("área considerada é superior a " + M + " m2").exec(tb);
if (sb && wb) vb = L(wb[1]);
if (rb == null) { ra.pendencia("entrada.incendio.area_m2", "área total da edificação (IT 01 E.5) não informada — a exigência depende dela", "enquadramento — " + E[pb]); return { exigido: null, efeito: "área", passo: "depende da área total (> " + f(vb) + " m²), não informada" }; }
return { exigido: rb > vb, efeito: "área", passo: "área total " + f(rb) + " m² " + (rb > vb ? ">" : "≤") + " " + f(vb) + " m²" + (sb && wb ? " (construção até 01/07/2005)" : "") + " → " + (rb > vb ? "exigido" : "não exigido") };
}
if ((ub = new RegExp("^(Somente|Apenas) para (a )?divis[ãa]o ([A-M]-\\d+)").exec(tb))) {
var xb = ub[ub.length - 1], yb = tb.slice(ub[0].length).replace(/^[.\s]+$/, "");
if (xb !== qb) return { exigido: false, efeito: "divisão", passo: "só para a divisão " + xb + " → não exigido para " + qb };
return yb ? { exigido: null, efeito: "condição", passo: "exigido para " + xb + " com condição: " + tb } : { exigido: true, efeito: "divisão", passo: "exigido para " + xb };
}
return { exigido: true, efeito: "observação", passo: "exigido; observação: " + tb };
}
var La = sa.hidrantes = { exigido: Ha.medidas.hidrantes_mangotinhos.exigido, tipo: null, sistema: null, vazaoMin_lpm: null, mangueira: null, alcance_m: null, esguichosPorPonto: null,
pontos: [], cobertura: [], calculo: null, trechos: [], bomba: null, jockey: null, pocoSuccao: null, componentes: [] };
var Ma = sa.reserva = { hidrantes_m3: null, chuveiros_m3: null, total_m3: null, total_L: null, status: "pendente", passos: [], fonte: [] };
if (La.exigido === true) Na();
else if (La.exigido === false) { Ma.hidrantes_m3 = 0; Ma.passos.push("hidrantes/mangotinhos não exigidos: reserva técnica dos hidrantes = 0"); }
function Na() {
if (za) { Oa(); return; }
var ob = ra.linhas(C.ri, null, "reserva de incêndio (IT 17 Tabela 4)");
if (!ob) return;
var pb = Ha.divisao, qb = Ha.area_m2, rb = d(la.cargaIncendio_MJm2, null);
if (qb == null) { ra.pendencia("entrada.incendio.area_m2", "área total não informada — a Tabela 4 da IT 17 é por faixa de área", "reserva"); return; }
var sb = {}, tb = [];
ob.forEach(function (Db) { if (!sb[Db.grupo_divisao]) { sb[Db.grupo_divisao] = []; tb.push(Db.grupo_divisao); } sb[Db.grupo_divisao].push(Db); });
var ub = null, vb = false;
tb.forEach(function (Db) {
if (ub) return;
P(Db).forEach(function (Eb) {
if (ub || Eb.divisoes.indexOf(pb) < 0) return;
if (!Eb.comCarga) { ub = { grupo: Db, clausula: Eb }; return; }
if (rb == null) { vb = true; return; }
if ((Eb.cargaMin == null || rb > Eb.cargaMin) && (Eb.cargaMax == null || rb <= Eb.cargaMax)) ub = { grupo: Db, clausula: Eb };
});
});
if (!ub) {
if (vb) { ra.pendencia("entrada.incendio.cargaIncendio_MJm2", "a Tabela 4 da IT 17 separa a divisão " + pb + " pela carga de incêndio (IT 09, fora da base) — o RT informa a carga", "reserva");
ra.consulta(C.riFora, null, "valor", "reserva — carga de incêndio por ocupação"); }
else ra.pendencia(C.ri + "[" + pb + "]", "a divisão " + pb + (rb != null ? " com carga " + f(rb) + " MJ/m²" : "") + " não aparece na Tabela 4 da IT 17 (M-2: NBR 17505; M-5/M-8: IT específica)", "reserva");
return;
}
var wb = sb[ub.grupo].map(function (Db) { return { l: Db, f: O(Db.area_edificacao_m2) }; }).filter(function (Db) { return Db.f; })
.sort(function (Db, Eb) { return (Db.f.ate == null ? Infinity : Db.f.ate) - (Eb.f.ate == null ? Infinity : Eb.f.ate); });
var xb = null;
wb.forEach(function (Db) { if (!xb && (Db.f.ate == null ? qb > Db.f.de : qb <= Db.f.ate)) xb = Db.l; });
if (!xb) { ra.pendencia(C.ri + "[" + pb + ", " + qb + " m²]", "faixa de área não encontrada na Tabela 4", "reserva"); return; }
var yb = String(xb.tipo_de_sistema).match(/\d+/g).map(Number), zb = yb[0];
if (yb.length > 1) {
var Ab = d(la.tipoSistema, null);
if (Ab != null && yb.indexOf(Ab) >= 0) { zb = Ab; va("tipo do sistema (IT 17 Tabela 4)", "Tipo " + zb + " — escolha do projetista entre " + xb.tipo_de_sistema, "entrada", ua(C.ri)); }
else { va("tipo do sistema (IT 17 Tabela 4)", "Tipo " + zb + " (a tabela admite " + xb.tipo_de_sistema + "; informe tipoSistema para trocar)", "padrao_motor", ua(C.ri)); if (Ab != null) xa("aviso", "tipoSistema " + Ab + " não é admitido para " + pb + " com " + f(qb) + " m² (" + xb.tipo_de_sistema + ")", [], { texto: "usar " + xb.tipo_de_sistema }); }
}
var Bb = yb.length > 1 && zb === yb[1] ? d(xb.ri_m3_se_tipo2_primeira_coluna, null) : d(xb.ri_m3, null);
var Cb = ua(C.ri, "faixa " + xb.area_edificacao_m2 + " m²");
La.tipo = zb;
Ma.hidrantes_m3 = Bb; Ma.fonte.push(Cb);
Ma.passos.push("IT 17 Tabela 4: " + pb + (ub.clausula.comCarga ? " com carga " + f(rb) + " MJ/m² (" + ub.clausula.texto + ")" : "") + ", área " + f(qb) + " m² → faixa \"" + xb.area_edificacao_m2 + "\" → Tipo " + zb + ", R.I. = " + f(Bb) + " m³");
if (ub.clausula.comCarga) va("carga de incêndio (IT 09)", f(rb) + " MJ/m² — informada pelo RT (IT 09 fora da base)", "entrada");
}
function Oa() {
var ob = ra.linhas(C.n13apl, null, "reserva — NBR 13714 Tabela D.1"); if (!ob) return;
var pb = ob.filter(function (Ab) { var Bb = String(Ab.divisoes).split(/\s+/); return Bb.indexOf(Ha.divisao) >= 0; })[0] || ob.filter(function (Ab) { return String(Ab.divisoes) === Ha.grupoLetra; })[0];
if (!pb) { ra.pendencia(C.n13apl + "[" + Ha.divisao + "]", "a divisão " + Ha.divisao + " não está na Tabela D.1 da NBR 13714 — o RT escolhe o tipo (tipoSistema)", "reserva — NBR 13714"); if (d(la.tipoSistema, null) == null) return; }
var qb = pb ? d(pb.tipo, null) : d(la.tipoSistema, null);
if (pb && d(la.tipoSistema, null) != null && d(la.tipoSistema, null) !== qb) xa("aviso", "tipoSistema " + la.tipoSistema + " diferente do da Tabela D.1 (" + qb + ") para " + Ha.divisao, [], { texto: "usar o tipo " + qb + " da Tabela D.1" });
La.tipo = qb; La.vazao13714 = pb ? d(pb.vazao_lpm, null) : null;
var rb = ua(C.n13apl, pb ? "D.1 (" + pb.divisoes + (pb.nota ? ", " + pb.nota : "") + ")" : "tipo do RT");
if (la.alternativoD7 && qb === 1) {
var sb = ra.linhas(C.n13d7, null, "reserva — NBR 13714 D.7"), tb = d(la.nHidrantes, null);
if (tb == null) tb = la.rede && c(la.rede.hidrantes).length ? c(la.rede.hidrantes).length : ta.reduce(function (Ab, Bb) { return Ab + c(Bb.hidrantes).length; }, 0) || null;
if (tb == null) { ra.pendencia("entrada.incendio.nHidrantes", "D.7: a simultaneidade depende do nº de hidrantes instalados (informe nHidrantes)", "reserva — NBR 13714 D.7"); return; }
var ub = sb && sb.filter(function (Ab) { return tb >= d(Ab.instalados_de, 0) && (Ab.instalados_ate == null || tb <= d(Ab.instalados_ate, 0)); })[0];
if (!ub) return;
La.alternativoD7 = { instalados: tb, simultaneos: d(ub.simultaneos, 0), vazao_lpm: d(ub.vazao_lpm, 0) };
La.vazao13714 = d(ub.vazao_lpm, 0);
Ma.hidrantes_m3 = d(ub.simultaneos, 0) * d(ub.vazao_lpm, 0) * d(ub.duracao_min, 0) / n; Ma.fonte.push(ua(C.n13d7));
Ma.passos.push("NBR 13714 D.7 (alternativo ao tipo 1): " + tb + " hidrante(s) → " + ub.simultaneos + " simultâneo(s) × " + ub.vazao_lpm + " L/min × " + ub.duracao_min + " min = " + f(Ma.hidrantes_m3) + " m³");
if (d(ub.simultaneos, 0) > 2) { ra.pendencia("calculo.hidrantes.simultaneidade_d7", "D.7 pede " + ub.simultaneos + " jatos simultâneos; o cálculo hidráulico do motor considera 2 — o RT confere a rede com " + ub.simultaneos, "hidrantes — NBR 13714 D.7"); }
return;
}
var vb = ra.consulta(C.n13tipos, { tipo: qb }, "vazao_lpm", "reserva — NBR 13714 Tabela 1"), wb = ra.consulta(C.n13dur, { tipo: qb }, "duracao_min", "reserva — NBR 13714 5.4.2");
if (!vb.ok || !wb.ok) return;
var xb = La.vazao13714 != null ? La.vazao13714 : d(vb.valor, null), yb = d(wb.linha.saidas_simultaneas, 0), zb = d(wb.valor, 0);
Ma.hidrantes_m3 = yb * xb * zb / n; Ma.fonte.push(rb); Ma.fonte.push(wb.fonte);
Ma.passos.push("NBR 13714: " + Ha.divisao + " → Tipo " + qb + " (Tabela D.1), " + f(xb) + " L/min por saída; V = Q·t = " + yb + " saídas × " + f(xb) + " L/min × " + zb + " min (5.4.2) = " + f(Ma.hidrantes_m3) + " m³");
}
var Pa = null, Qa = null, Ra = null;
if (La.exigido === true && La.tipo != null) Sa();
else if (La.exigido === true) wa("hidrantes", "sistema de hidrantes/mangotinhos", null, null, "", null, ["pendente: tipo do sistema não determinado (ver pendências da reserva)"], ua(C.ri));
function Sa() {
if (za) { Ta(); Va(La.esguichosPorPonto, null); Ya(); Ua(); return; }
var ob = ra.consulta(C.tipos, { tipo: La.tipo }, "vazao_min_hidrante_mais_desfavoravel_lpm", "hidrantes — Tabela 2");
if (!ob.ok) return;
Ra = ob.linha;
La.sistema = Ra.sistema; La.esguicho = Ra.esguicho; La.expedicoes = Ra.expedicoes;
var pb = d(ob.valor, null), qb = ["IT 17 Tabela 2, Tipo " + La.tipo + " (" + Ra.sistema + "): vazão mínima " + f(pb) + " L/min por saída"];
var rb = new RegExp("Vazão mínima " + M + " L/min para edificações do Grupo ([A-M])").exec(String(Ra.notas || ""));
if (rb && Ha.grupoLetra === rb[2]) { pb = L(rb[1]); qb.push("nota da Tabela 2: Grupo " + rb[2] + " → " + f(pb) + " L/min"); }
La.vazaoMin_lpm = pb; La.passosVazao = qb;
var sb = d(Ra.comprimento_max_mangueira_m, null), tb = ["mangueira: até " + f(sb) + " m (Tabela 2)"];
if ((Ha.divisao === "A-2" || Ha.divisao === "A-3") && La.tipo !== 1) {
var ub = Ga(C.r17, "item_IT17", "5.8.3", null, "hidrantes — mangueira A-2/A-3");
if (ub && ub.num != null && ub.num > sb) { sb = ub.num; tb.push("IT 17 5.8.3 (A-2/A-3): admite " + f(sb) + " m quando o trajeto real passa do da Tabela 2"); va("comprimento de mangueira (A-2/A-3)", f(sb) + " m (IT 17 5.8.3) — o lance real fica no projeto do abrigo", "norma", ub.fonte); }
}
La.mangueira = { comprimento_m: sb, dn: Ra.mangueira_dn_mm, passos: tb };
La.alcance_m = sb;
var vb = Ga(C.r17, "item_IT17", "5.8.2", null, "hidrantes — cobertura"), wb = null;
if (vb) { var xb = /(\d+)\s*\(tipos?\s*([^)]*)\)/g, yb; while ((yb = xb.exec(String(vb.valor)))) { var zb = yb[2].split(/[-–]/).map(Number); if (La.tipo >= zb[0] && La.tipo <= (zb.length > 1 ? zb[1] : zb[0])) wb = Number(yb[1]); } }
La.esguichosPorPonto = wb;
La.componentes = (ra.linhas(C.comp, null, "hidrantes — componentes") || []).filter(function (Bb) { return Bb["tipo" + La.tipo] === "Sim"; }).map(function (Bb) { return Bb.material; });
var Ab = g().consulta(C.n13tipos, { tipo: La.tipo }, "saidas");
if (Ab.ok && wb != null && d(Ab.valor, 0) !== wb) Ca("5.3.2", "cobertura por " + Ab.valor + " esguicho(s) no tipo " + La.tipo + " (a IT 17 5.8.2 pede " + wb + ")");
Va(wb, vb);
Ya();
Ua();
}
function Ta() {
var ob = ra.consulta(C.n13tipos, { tipo: La.tipo }, "vazao_lpm", "hidrantes — NBR 13714 Tabela 1"); if (!ob.ok) return;
Ra = ob.linha;
var pb = La.vazao13714 != null ? La.vazao13714 : d(ob.valor, null);
La.sistema = La.tipo === 1 ? "Mangotinho" : "Hidrante"; La.esguicho = Ra.esguicho; La.expedicoes = d(Ra.saidas, 1) > 1 ? "Duplo" : "Simples";
La.vazaoMin_lpm = pb; La.passosVazao = ["NBR 13714 Tabela 1, Tipo " + La.tipo + ": " + f(pb) + " L/min por saída" + (La.alternativoD7 ? " (alternativo D.7)" : (La.vazao13714 != null ? " (Tabela D.1)" : ""))];
if (La.alternativoD7) { var qb = ua(C.n13d7); var rb = /esguicho de (\d+) mm/.exec(String((qb || {}).tabela || "")) || /esguicho (\d+) mm/.exec(String((qb || {}).tabela || "")); if (rb) Ra = { esguicho: "jato compacto Ø" + rb[1] + " mm", comprimento_max_m: Ra.comprimento_max_m, mangueira_dn_mm: "40", saidas: 1 }; }
var sb = d(Ra.comprimento_max_m, null);
La.mangueira = { comprimento_m: sb, dn: Ra.mangueira_dn_mm, passos: ["mangueira: até " + f(sb) + " m (NBR 13714 Tabela 1)"] };
La.alcance_m = sb;
La.esguichosPorPonto = d(Ra.saidas, 1);
La.componentes = (ra.linhas(C.n13comp, null, "hidrantes — NBR 13714 Tabela 2") || []).filter(function (tb) { return tb["tipo" + La.tipo] === "Sim"; }).map(function (tb) { return tb.material; });
}
function Ua() {
var ob = za ? Ba("4.4.1", null, "hidrantes — alcance do jato") : Ga(C.r17, "item_IT17", "5.12.1 e 5.12.1.1", null, "hidrantes — alcance do jato");
if (ob) { var pb = d((la.esguicho || {}).alcance_m, null);
if (pb == null) { wa("esguicho", "alcance do jato compacto", null, ob.num, "m", null, ["pendente: informe esguicho.alcance_m (curva do fabricante na pressão do esguicho mais desfavorável" + (La.calculo ? ", " + f(La.calculo.PA_esg) + " mca" : "") + ")"], ob.fonte, "min");
ra.pendencia("entrada.incendio.esguicho.alcance_m", "alcance do jato do esguicho (fabricante) não informado — " + (za ? "NBR 13714 4.4.1" : "IT 17 5.12.1") + " pede ≥ " + f(ob.num) + " m", "hidrantes — alcance do jato"); }
else wa("esguicho", "alcance do jato compacto", pb, ob.num, "m", pb >= ob.num, ["alcance do fabricante " + f(pb) + " m na pressão do mais desfavorável" + (La.calculo ? " (" + f(La.calculo.PA_esg) + " mca)" : "") + " ≥ " + f(ob.num) + " m"], ob.fonte, "min"); }
}
function Va(ob, pb) {
var qb = za ? Ba("5.2.1", "acessos", "hidrantes — distância ao acesso") : Ga(C.r17, "item_IT17", "5.7.1 a", null, "hidrantes — distância ao acesso");
var rb = qb ? qb.num : null, sb = za ? Ba("5.2.1", "Altura", "hidrantes — altura da tomada") : Ga(C.r17, "item_IT17", "5.7.1 d", null, "hidrantes — altura da tomada"), tb = null;
if (!za) { var ub = g().consulta(C.r13, { item: "5.2.1" }, "valor"); if (ub.ok && rb != null && d(ub.valor, null) !== rb) Ca("5.2.1", "hidrante a no máximo " + ub.valor + " m dos acessos (a IT 17 5.7.1 a admite " + f(rb) + " m)"); }
if (!pb) pb = { fonte: ua(C.n13tipos, "5.3.2") };
if (sb) { var vb = String(sb.valor).match(/[\d,]+/g); if (vb && vb.length) tb = vb.map(L).reduce(function (wb, xb) { return wb + xb; }, 0) / vb.length; }
if (!ta.length) { wa("hidrantes", "cobertura dos hidrantes", null, La.alcance_m, "m", null, ["pendente: pavimentos sem geometria (polígono) — informe pavimentos[].poligono"], pb && pb.fonte); ra.pendencia("entrada.incendio.pavimentos", "pavimentos não informados — sem geometria não há como verificar a cobertura (IT 17 5.8.2)", "hidrantes"); return; }
ta.forEach(function (wb, xb) {
var yb = wb.nome || ("pavimento " + (xb + 1)), zb = c(wb.hidrantes).map(function (Jb) { return { id: Jb.id, x: d(Jb.x, 0), z: d(Jb.z != null ? Jb.z : Jb.y, 0) }; });
zb.forEach(function (Jb) { La.pontos.push({ id: Jb.id, pavimento: yb, x: Jb.x, z: Jb.z, origem: "modelo" }); });
if (Ha.isencaoD2 && wb.isencaoD2 && Da("D.2")) {
La.cobertura.push({ pavimento: yb, existentes: zb.length, propostos: 0, status: "ok", area_descoberta_m2: null, isencaoD2: true, confirmadoRT: true });
return;
}
if (Ha.isencaoD2 && wb.isencaoD2) {
La.cobertura.push({ pavimento: yb, existentes: zb.length, propostos: 0, status: "pendente", area_descoberta_m2: null, isencaoD2: true });
wa(yb, "cobertura dos hidrantes — " + yb, null, La.alcance_m, "m", null, ["pontos dispensados pela D.2 da IT 17: conferir que o hidrante do pavimento mais próximo alcança " + yb + " em até " + f(La.alcance_m) + " m de mangueira, com acesso sem escada enclausurada (o motor não tem o caminho entre pavimentos)"], ua(C.isen, "D.2"));
ra.pendencia("entrada.incendio.isencoes.D.2[" + yb + "]", "isenção D.2 em " + yb + ": caminhamento a partir do hidrante do pavimento vizinho não conferido pelo motor — pendente de confirmação do RT", "hidrantes — isenção D.2");
return;
}
var Ab = wb.poligono ? U(wb.poligono, wb.obstaculos, la.passoMalha_m) : null;
var Bb = { pavimento: yb, existentes: zb.length, propostos: 0, status: "pendente", area_descoberta_m2: null };
La.cobertura.push(Bb);
if (!Ab || !Ab.lista.length) {
wa(yb, "cobertura dos hidrantes — " + yb, zb.length, null, "pontos", null, ["pendente: " + yb + " sem polígono — só a contagem de pontos (" + zb.length + ") é conhecida; a IT 17 5.8.2 pede a cobertura pelo trajeto real"], pb && pb.fonte);
ra.pendencia("entrada.incendio.pavimentos[" + xb + "].poligono", yb + " sem polígono: cobertura dos hidrantes não verificada", "hidrantes");
return;
}
var Cb = ["malha de " + f(Ab.h) + " m sobre " + f(Ab.area_m2) + " m² (" + Ab.lista.length + " células livres, obstáculos fora); distância = caminho na malha em 16 direções (≥ trajeto real: lado seguro)",
"alcance = comprimento da mangueira " + f(La.alcance_m) + " m pelo trajeto real, SEM o alcance do jato (IT 17 5.8.2); " + ob + " esguicho(s) em cada ponto"];
if (zb.length) {
var Db = Z(Ab, zb, La.alcance_m, ob);
Bb.area_descoberta_m2 = Db.area_descoberta_m2;
var Eb = Db.descobertas === 0;
var Fb = Eb ? null : _(Ab, zb, La.alcance_m, ob, [], null);
Cb.push(Eb ? "todas as células alcançadas" : f(Db.area_descoberta_m2) + " m² sem alcance (ex.: " + Db.exemplos.map(function (Jb) { return "x " + f(Jb.x) + ", z " + f(Jb.z); }).join("; ") + ")");
wa(yb, "cobertura dos hidrantes — " + yb, Db.area_descoberta_m2, 0, "m² descobertos", Eb, Cb, pb && pb.fonte, "max");
Bb.status = Eb ? "ok" : "reprovado";
if (!Eb) {
var Gb = Fb.pontos.map(function (Jb, Kb) { return Xa("inc-hid-" + xb + "-a" + Kb, "hidrante_abrigo", Jb, wb, tb); });
xa("erro", yb + ": " + f(Db.area_descoberta_m2) + " m² fora do alcance das mangueiras (" + f(La.alcance_m) + " m pelo trajeto real)", zb.map(function (Jb) { return Jb.id; }),
{ texto: "acrescentar " + Fb.pontos.length + " ponto(s) de hidrante nas posições sugeridas (ajustar à parede e reverificar)", ops: Gb });
}
Wa(yb, Ab, wb, xb, zb, rb, qb && qb.fonte, "hidrante", "hidrante_abrigo", tb, za ? "NBR 13714 5.2.1" : "IT 17 5.7.1 a");
} else {
var Hb = _(Ab, [], La.alcance_m, ob, wb.acessos, c(wb.acessos).length ? rb : null);
Bb.propostos = Hb.pontos.length; Bb.area_descoberta_m2 = Hb.area_descoberta_m2;
Hb.pontos.forEach(function (Jb, Kb) { var Lb = "inc-hid-" + xb + "-" + Kb; La.pontos.push({ id: Lb, pavimento: yb, x: Jb.x, z: Jb.z, origem: "proposto" }); sa.ops.push(Xa(Lb, "hidrante_abrigo", Jb, wb, tb)); sa.opsDesfazer.push({ op: "apagar", id: Lb }); });
var Ib = Hb.descobertas === 0;
Wa(yb, Ab, wb, xb, Hb.pontos, rb, qb && qb.fonte, "hidrante", "hidrante_abrigo", tb, za ? "NBR 13714 5.2.1" : "IT 17 5.7.1 a");
Cb.push("sem hidrante no modelo: " + Hb.pontos.length + " ponto(s) propostos" + (c(wb.acessos).length && rb != null ? " (o 1º a até " + f(rb) + " m de um acesso, IT 17 5.7.1 a)" : "") + (Ib ? ", cobertura completa" : ", " + f(Hb.area_descoberta_m2) + " m² inalcançáveis"));
wa(yb, "cobertura dos hidrantes — " + yb, Hb.area_descoberta_m2, 0, "m² descobertos", Ib, Cb, pb && pb.fonte, "max");
Bb.status = Ib ? "ok" : "reprovado";
if (!Ib) xa("erro", yb + ": área sem acesso pelos caminhos da malha (" + f(Hb.area_descoberta_m2) + " m²) — compartimento fechado ou obstáculo cobrindo a passagem", [], { texto: "conferir portas/obstáculos do pavimento ou prever ponto dentro do compartimento" });
}
});
}
function Wa(ob, pb, qb, rb, sb, tb, ub, vb, wb, xb, yb) {
if (tb == null) return;
var zb = sb.map(function (Eb) { return Eb.id; }).filter(Boolean);
if (!c(qb.acessos).length) {
wa(ob, vb + " a até " + f(tb) + " m de um acesso — " + ob, null, tb, "m", null, ["pendente: " + ob + " sem acessos (portas/escadas) informados — " + yb], ub, "max");
ra.pendencia("entrada.incendio.pavimentos[" + rb + "].acessos", ob + " sem acessos: distância do " + vb + " ao acesso (" + yb + ") não verificada", vb);
return;
}
var Ab = Infinity;
T(qb.acessos).forEach(function (Eb) { var Fb = Y(pb, Eb); sb.forEach(function (Gb) { var Hb = W(pb, Gb); if (Hb) Ab = Math.min(Ab, Fb[Hb.i] + Hb.d); }); });
var Bb = Ab <= tb;
wa(ob, vb + " a até " + f(tb) + " m de um acesso — " + ob, Ab, tb, "m", Bb, ["menor caminho de um acesso ao " + vb + " mais próximo = " + f(Ab) + " m (" + yb + ")"], ub, "max");
if (!Bb) {
var Cb = _(pb, [], tb, 1, qb.acessos, tb), Db = Cb.pontos[0];
xa("erro", ob + ": nenhum " + vb + " a até " + f(tb) + " m de um acesso (o mais próximo a " + f(Ab) + " m, " + yb + ")", zb,
{ texto: "pôr um " + vb + " junto ao acesso" + (Db ? " (posição sugerida x " + f(Db.x) + ", z " + f(Db.z) + ")" : ""), ops: Db ? [Xa("inc-" + wb + "-acesso-" + rb, wb, Db, qb, xb)] : [] });
}
}
function Xa(ob, pb, qb, rb, sb) {
var tb = d(rb.cota, 0) + (sb == null ? 0 : sb);
var ub = { op: "peca", id: ob, peca: pb, sistema: B, x: Math.round(qb.x * n) / n, y: Math.round(tb * n) / n, z: Math.round(qb.z * n) / n };
if (pb === "extintor" && bb && bb.tipoSugerido && bb.tipoSugerido.capacidadeExigida) ub.capacidade = String(bb.tipoSugerido.capacidadeExigida);
return ub;
}
function Ya() {
var ob = la.rede;
if (!ob || !c(ob.trechos).length) {
wa("rede", "cálculo hidráulico dos hidrantes", null, null, "", null, ["pendente: rede de incêndio não informada (trechos, nós com cota, hidrantes e origem) — traçar a rede e recalcular"], ua(C.r17, "item 5.8"));
ra.pendencia("entrada.incendio.rede", "rede de incêndio não modelada: sem ela não há perda de carga, pressão no esguicho nem bomba", "hidrantes");
return;
}
var pb = La.vazaoMin_lpm, qb = ob.material || "aco_galvanizado";
var rb = ob.tipoTubo || F[qb];
var sb = rb ? ra.consulta(C.hw, { tipo_de_tubo: rb }, "C", "hidrantes — C de Hazen-Williams") : null;
if (!rb) ra.pendencia("entrada.incendio.rede.material", "material \"" + qb + "\" sem linha na Tabela 1 da IT 17 (informe rede.tipoTubo com o nome da tabela)", "hidrantes");
var tb = sb && sb.ok ? d(sb.valor, null) : null;
var ub = la.esguicho || {}, vb = [];
if (d(ub.k_lpm_mca05, null) != null) { Pa = d(ub.k_lpm_mca05, null); vb.push("esguicho: K = " + f(Pa) + " L/min/mca^½ (fabricante, entrada)"); }
else if (d(ub.pressao_mca, null) != null && pb) { Pa = pb / Math.sqrt(d(ub.pressao_mca, 0)); vb.push("esguicho: " + f(ub.pressao_mca) + " mca com " + f(pb) + " L/min (fabricante) → K = " + f(Pa)); }
else if (d(ub.cd, null) != null) {
var wb = /Ø\s*(\d+)\s*mm/.exec(String(Ra.esguicho || "")), xb = d(ub.diametro_mm, wb ? Number(wb[1]) : null);
if (xb != null) { Pa = ga(d(ub.cd, 0), xb); vb.push("esguicho de jato compacto Ø " + f(xb) + " mm (Tabela 2), Cd = " + f(ub.cd) + " (fabricante): K = Cd·A·√(2g) = " + f(Pa) + " L/min/mca^½"); }
}
if (Pa == null) ra.pendencia("entrada.incendio.esguicho", "coeficiente do esguicho não informado (k_lpm_mca05, pressao_mca na vazão mínima, ou cd do requinte) — a IT 17 dá a vazão, não a pressão", "hidrantes — pressão no esguicho");
var yb = la.mangueira || {}, zb = d(yb.c, null), Ab = d(yb.di_mm, null), Bb = d(yb.comprimento_m, La.mangueira.comprimento_m);
if (zb == null || Ab == null) ra.pendencia("entrada.incendio.mangueira", "C de Hazen-Williams e diâmetro interno da mangueira (fabricante; a IT 17 Tabela 1 não traz mangueira) não informados", "hidrantes — perda na mangueira");
if (Bb > La.mangueira.comprimento_m) wa("mangueira", "comprimento da mangueira", Bb, La.mangueira.comprimento_m, "m", false, ["mangueira informada " + f(Bb) + " m > " + f(La.mangueira.comprimento_m) + " m"], ua(C.tipos, "Tipo " + La.tipo), "max");
if (zb != null && Ab != null) va("mangueira de incêndio", "C = " + f(zb) + ", Di = " + f(Ab) + " mm, " + f(Bb) + " m (fabricante; perda pela fórmula da IT 17)", "entrada");
vb.forEach(function (pc) { va("esguicho", pc, "entrada"); });
function Cb(pc) { return Pa == null || zb == null || Ab == null ? null : Math.pow(pc / Pa, 2) + ca(pc, zb, Ab) * Bb; }
Qa = Cb;
if (tb == null || Cb(pb) == null) { wa("rede", "cálculo hidráulico dos hidrantes", null, null, "", null, ["pendente: " + (tb == null ? "C de Hazen-Williams; " : "") + (Cb(pb) == null ? "esguicho/mangueira" : "")], ua(C.r17, "item 5.8")); return; }
var Db = ob.nos || {}, Eb = c(ob.trechos).map(function (pc) { return { id: pc.id, de: pc.de, para: pc.para, L: d(pc.comprimento_m, 0), dn: d(pc.dn, null), dnModelo: d(pc.dn, null), di: d(pc.di_mm, null), conexoes: c(pc.conexoes), travado: !!pc.travado }; });
var Fb = ob.diametros || Fa(qb, ob.schedule, "hidrantes — DI do tubo de aço") || {};
var Gb = ob.diametros ? "entrada (catálogo do fabricante)" : (Ea[qb] ? "NBR 5590 / ASME B36.10M, Sch " + (ob.schedule || H) + ": DI = DE − 2·e" : null);
if (Gb) La.diametrosInternos = { fonte: Gb, dn_di_mm: Fb };
var Hb = ob.origem || {}, Ib = Hb.no;
var Jb = {}; Eb.forEach(function (pc) { (Jb[pc.de] = Jb[pc.de] || []).push(pc); (Jb[pc.para] = Jb[pc.para] || []).push(pc); });
var Kb = {}, Lb = {}, Mb = [Ib], Nb = {}; Nb[Ib] = 1;
while (Mb.length) { var Ob = Mb.shift(); c(Jb[Ob]).forEach(function (pc) { var qc = pc.de === Ob ? pc.para : pc.de; if (Nb[qc]) return; Nb[qc] = 1; Kb[qc] = Ob; Lb[qc] = pc; Mb.push(qc); }); }
function Pb(pc) { var qc = [], rc = pc; while (rc !== Ib && Lb[rc]) { qc.unshift(Lb[rc]); rc = Kb[rc]; } return rc === Ib ? qc : null; }
function Qb(pc) { return Db[pc] && d(Db[pc].cota, null); }
var Rb = c(ob.hidrantes).filter(function (pc) { return Pb(pc.no) && Qb(pc.no) != null; });
c(ob.hidrantes).forEach(function (pc) { if (!Pb(pc.no) || Qb(pc.no) == null) ra.pendencia("entrada.incendio.rede.hidrantes[" + pc.id + "]", "hidrante " + pc.id + " sem ligação com a origem " + Ib + " ou sem cota", "hidrantes"); });
if (!Rb.length || Qb(Ib) == null) { wa("rede", "cálculo hidráulico dos hidrantes", null, null, "", null, ["pendente: nenhum hidrante ligado à origem com cota"], ua(C.r17, "item 5.8")); return; }
var Sb = {}, Tb = {};
function Ub(pc) { var qc = pc.di != null && pc.dn === pc.dnModelo ? pc.di : d(Fb[pc.dn], null); if (qc == null) Sb[pc.dn] = 1; return qc; }
function Vb(pc) { var qc = 0; pc.conexoes.forEach(function (rc) { var sc = d(rc.leq_m, null); if (sc == null) Tb[rc.tipo || "?"] = 1; else qc += sc; }); return qc; }
function Wb(pc, qc) { var rc = Ub(pc); return rc == null ? null : ca(qc, tb, rc) * (pc.L + Vb(pc)); }
function Xb(pc, qc) { var rc = 0; for (var sc = 0; sc < pc.length; sc++) { var tc = Wb(pc[sc], qc); if (tc == null) return null; rc += tc; } return rc; }
var Yb = Ga(C.r17, "item_IT17", "5.8.14", null, "hidrantes — equilíbrio de pressão");
(function () { var pc = fc(); if (!pc) return; var qc = Object.keys(Fb).map(Number).filter(function (rc) { return rc >= pc.valor && d(Fb[rc], null) != null; }).sort(function (rc, sc) { return rc - sc; });
if (qc.length) Eb.forEach(function (rc) { if (!rc.travado && (rc.dn == null || rc.dn < pc.valor)) rc.dn = qc[0]; }); })();
var Zb = null, _b;
for (_b = 0; _b < w; _b++) {
Zb = $b(); if (!Zb) break;
if (!cc(Zb)) break;
}
if (Object.keys(Sb).length) ra.pendencia("entrada.incendio.rede.diametros", "diâmetro interno dos tubos DN " + Object.keys(Sb).join(", ") + " não informado (NBR 5580/5590 fora da base — informe pelo catálogo do fabricante)", "hidrantes — perda de carga");
if (Object.keys(Tb).length) ra.pendencia("entrada.incendio.rede.conexoes.leq_m", "comprimento equivalente das conexões (" + Object.keys(Tb).join(", ") + ") não informado — a IT 17 não traz tabela de Leq e a NBR 13714 está fora da base", "hidrantes — perda localizada");
if (!Zb) { wa("rede", "cálculo hidráulico dos hidrantes", null, null, "", null, ["pendente: diâmetro interno ou comprimento equivalente faltando (ver pendências)"], ua(C.r17, "item 5.8.10")); return; }
La.calculo = Zb;
function $b() {
var pc = Cb(pb);
var qc = Rb.map(function (xc) { var yc = Xb(Pb(xc.no), pb); return yc == null ? null : { h: xc, Hreq: Qb(xc.no) + pc + yc }; });
if (qc.some(function (xc) { return xc === null; })) return null;
qc.sort(function (xc, yc) { return yc.Hreq - xc.Hreq; });
var rc = qc[0].h, sc = qc.length > 1 ? qc[1].h : null, tc = ac(rc, sc);
if (tc && sc && tc.QB < pb) tc = ac(sc, rc);
if (tc && /duplo/i.test(String(La.expedicoes || ""))) {
var uc = Pb(rc.no), vc = Xb(uc, 2 * pb);
if (vc != null) {
var wc = Qb(rc.no) + Cb(pb) + vc;
va("2 jatos no hidrante de expedição dupla", "considerados os 2 cenários (2 saídas do hidrante " + rc.id + " × 2 hidrantes); vale o de maior carga na origem — a IT 17 não define (RT confirma)", "padrao_motor", ua(C.tipos, "Tipo " + La.tipo));
if (wc > tc.E_origem) tc = { A: rc.id, B: rc.id + " (2ª saída)", duplo: true, QA: pb, QB: pb, juncao: rc.no, E_juncao: Qb(rc.no) + Cb(pb), E_origem: wc,
fluxo: bc(uc, [], [], pb, pb), PA_esg: Math.pow(pb / Pa, 2), PB_esg: Math.pow(pb / Pa, 2), desequilibrio_m: 0 };
}
}
if (tc) tc.ranking = qc.map(function (xc) { return { id: xc.h.id, Hreq_m: xc.Hreq }; });
return tc;
}
function ac(pc, qc) {
var rc = Pb(pc.no), sc = Qb(pc.no) + Cb(pb);
if (!qc) { var tc = Xb(rc, pb); return { A: pc.id, B: null, QA: pb, QB: 0, juncao: Ib, E_origem: sc + tc, fluxo: bc(rc, [], [], pb, 0), PA_esg: Math.pow(pb / Pa, 2), PB_esg: null }; }
var uc = Pb(qc.no), vc = 0;
while (vc < rc.length && vc < uc.length && rc[vc] === uc[vc]) vc++;
var wc = rc.slice(0, vc), xc = rc.slice(vc), yc = uc.slice(vc);
var zc = Ib; wc.forEach(function (Fc) { zc = Fc.de === zc ? Fc.para : Fc.de; });
var Ac = sc + Xb(xc, pb);
function Bc(Fc) { return Ac - Xb(yc, Fc) - Qb(qc.no) - Cb(Fc); }
var Cc;
if (Bc(0) <= 0) Cc = 0;
else { var Dc = pb; while (Bc(Dc) > 0) Dc *= 2; Cc = ha(Bc, 0, Dc); }
var Ec = { A: pc.id, B: qc.id, QA: pb, QB: Cc, juncao: zc, E_juncao: Ac, E_origem: Ac + Xb(wc, pb + Cc), fluxo: bc(wc, xc, yc, pb, Cc),
PA_esg: Math.pow(pb / Pa, 2), PB_esg: Math.pow(Cc / Pa, 2), desequilibrio_m: Bc(Cc) };
return Ec;
}
function bc(pc, qc, rc, sc, tc) {
var uc = {}; pc.forEach(function (vc) { uc[vc.id] = sc + tc; }); qc.forEach(function (vc) { uc[vc.id] = sc; }); rc.forEach(function (vc) { uc[vc.id] = tc; }); return uc;
}
function cc(pc) {
var qc = fc(), rc = gc();
if (qc == null || rc == null) return false;
var sc = Object.keys(Fb).map(Number).filter(function (uc) { return uc >= qc.valor && d(Fb[uc], null) != null; }).sort(function (uc, vc) { return uc - vc; });
var tc = false;
Eb.forEach(function (uc) {
var vc = pc.fluxo[uc.id]; if (vc == null || uc.travado || !sc.length) return;
var wc = null;
for (var xc = 0; xc < sc.length; xc++) if (fa(vc, d(Fb[sc[xc]], 0)) <= rc.valor) { wc = sc[xc]; break; }
if (wc == null) wc = sc[sc.length - 1];
if (uc.dn == null || uc.dn < qc.valor || fa(vc, Ub(uc)) > rc.valor) { if (wc !== uc.dn) { uc.dn = wc; tc = true; } }
});
return tc;
}
var dc = null, ec = null;
function fc() {
if (dc) return dc;
if (za) {
var pc = Ba("4.3.1", null, "hidrantes — DN mínimo"); if (!pc) return null;
dc = { valor: pc.num, fonte: pc.fonte, passo: "DN mínimo " + f(pc.num) + " (NBR 13714 4.3.1)" };
if (La.tipo === 1 && la.rede && la.rede.dn50Aprovado) { var qc = Ba("4.3.2", null, "hidrantes — DN mínimo"); if (qc) { dc = { valor: qc.num, fonte: qc.fonte, passo: "DN mínimo " + f(qc.num) + " (NBR 13714 4.3.2: tipo 1, comprovado e aprovado)" }; va("DN 50 no tipo 1 (NBR 13714 4.3.2)", "comprovado e aprovado — informado pelo RT", "entrada", qc.fonte); } }
return dc;
}
var rc = Ga(C.r17, "item_IT17", "5.16.1", null, "hidrantes — DN mínimo"); if (!rc) return null;
dc = { valor: rc.num, fonte: rc.fonte, passo: "DN mínimo " + f(rc.num) + " (IT 17 5.16.1)" };
var sc = K[qb];
if (sc && (La.tipo === 1 || La.tipo === 2)) { var tc = Ga(C.r17, "item_IT17", "5.16.2", sc, "hidrantes — DN mínimo (exceção)"); if (tc && tc.num != null) { dc = { valor: tc.num, fonte: tc.fonte, passo: "DN mínimo " + f(tc.num) + " (IT 17 5.16.2: tipos 1 e 2 em " + sc + ")" }; Ca("4.3.1/4.3.2", "DN mínimo 65; DN 50 só no tipo 1, comprovado e aprovado (a IT 17 5.16.2 admite " + f(tc.num) + " nos tipos 1 e 2 em " + sc + ")"); } }
return dc;
}
function gc() {
if (ec) return ec;
var pc = za ? null : Ga(C.r17, "item_IT17", "5.8.12", null, "hidrantes — velocidade"), qc = Ba("5.3.10", null, "hidrantes — velocidade");
var rc = [pc, qc].filter(function (sc) { return sc && sc.num != null; }).sort(function (sc, tc) { return sc.num - tc.num; })[0];
if (rc) ec = { valor: rc.num, fonte: rc.fonte };
return ec;
}
var hc = fc(), ic = gc();
var jc = {}; jc[Ib] = Zb.E_origem;
var kc = []; (function pc(qc) { c(Jb[qc]).forEach(function (rc) { var sc = rc.de === qc ? rc.para : rc.de; if (Kb[sc] !== qc) return; kc.push({ t: rc, de: qc, para: sc }); pc(sc); }); })(Ib);
kc.forEach(function (pc) {
var qc = pc.t, rc = Zb.fluxo[qc.id] || 0, sc = Ub(qc), tc = ca(rc, tb, sc), uc = tc * (qc.L + Vb(qc)), vc = fa(rc, sc);
if (jc[pc.de] != null && rc > 0) jc[pc.para] = jc[pc.de] - uc;
var wc = { id: qc.id, de: pc.de, para: pc.para, material: qb, dnModelo: qc.dnModelo, dn: qc.dn, di_mm: sc, comprimento_m: qc.L, leq_m: Vb(qc), vazao_lpm: rc, velocidade_ms: vc, J_m_m: tc, perda_m: uc,
pressaoMontante_mca: jc[pc.de] != null && rc > 0 ? jc[pc.de] - Qb(pc.de) : null, pressaoJusante_mca: jc[pc.para] != null && rc > 0 ? jc[pc.para] - Qb(pc.para) : null, status: "ok",
passos: rc > 0 ? ["Q = " + f(rc) + " L/min, Di = " + f(sc) + " mm, C = " + f(tb), "J = 605·Q^1,85·C^-1,85·D^-4,87·10^4 = " + tc.toExponential(z) + " m/m (IT 17 5.8.10 b)",
"hf = J·(L + ΣLeq) = J·(" + f(qc.L) + " + " + f(Vb(qc)) + ") = " + f(uc) + " m", "v = Q/A = " + f(vc) + " m/s"] : ["sem vazão nos 2 jatos de cálculo"] };
La.trechos.push(wc);
if (rc > 0 && ic) { var xc = vc <= ic.valor; wa(qc.id, "velocidade — " + qc.id, vc, ic.valor, "m/s", xc, wc.passos.slice(-1), ic.fonte, "max"); if (!xc) wc.status = "reprovado"; }
if (hc) { var yc = qc.dn != null && qc.dn >= hc.valor; wa(qc.id, "DN mínimo — " + qc.id, qc.dn, hc.valor, "DN", yc, [hc.passo], hc.fonte, "min"); if (!yc) wc.status = "reprovado"; }
if (qc.dn !== qc.dnModelo && qc.dn != null) { sa.ops.push({ op: "instAlterar", id: qc.id, dn: qc.dn }); sa.opsDesfazer.unshift({ op: "instAlterar", id: qc.id, dn: qc.dnModelo }); }
});
var lc = ua(C.r17, "item 5.8.4");
var mc = Ga(C.r17, "item_IT17", "5.8.4", null, "hidrantes — jatos simultâneos");
var nc = La.passosVazao.concat(["2 jatos simultâneos mais desfavoráveis (IT 17 5.8.4" + (mc ? ": " + mc.valor + " jatos" : "") + "): ranking pela carga exigida na origem com 1 jato = " + Zb.ranking.map(function (pc) { return pc.id + " " + f(pc.Hreq_m) + " m"; }).join(" · "),
"âncora " + Zb.A + " com " + f(Zb.QA) + " L/min: pressão no esguicho = (Q/K)² = " + f(Zb.PA_esg) + " mca; na válvula = esguicho + mangueira = " + f(Cb(Zb.QA)) + " mca"]);
if (Zb.B) nc.push("2º jato " + Zb.B + ": vazão pela pressão no nó de junção " + Zb.juncao + " (carga " + f(Zb.E_juncao) + " m) → " + f(Zb.QB) + " L/min, esguicho " + f(Zb.PB_esg) + " mca (desequilíbrio " + f(Math.abs(Zb.desequilibrio_m)) + " m" + (Yb ? " ≤ " + f(Yb.num) + " mca, IT 17 5.8.14" : "") + ")");
else xa("aviso", "a rede tem um só hidrante ligado: o cálculo usa 1 jato, e a IT 17 5.8.4 pede os 2 mais desfavoráveis", [], { texto: "ligar os demais hidrantes à rede e recalcular" });
nc.push("carga necessária na origem " + Ib + " (piezométrica, cota + pressão): " + f(Zb.E_origem) + " m; vazão total " + f(Zb.QA + Zb.QB) + " L/min");
Zb.passos = nc;
var oc = Zb.B ? Zb.QB >= pb - 1e-9 : true;
wa(Zb.B || Zb.A, "vazão no 2º jato mais desfavorável", Zb.QB, pb, "L/min", Zb.B ? oc : null, nc, ua(C.tipos, "Tipo " + La.tipo + " (vazão por saída)"), "min");
Za(Zb, Cb, tb, qb, Ib, Qb, Pb, Rb, Xb);
}
function Za(ob, pb, qb, rb, sb, tb, ub, vb, wb) {
var xb = la.rede.origem || {}, yb = d(xb.nivelAgua_m, null), zb = ob.QA + ob.QB;
var Ab, Bb;
if (za) {
var Cb = Ba("5.3.6", null, "hidrantes — pressão máxima no esguicho"), Db = Ba("5.3.7", null, "hidrantes — pressão de trabalho");
Ab = Cb ? { linha: { regra: Cb.linha.regra }, num: null, fonte: Cb.fonte } : null;
Bb = Db ? { num: h().kpaParaM(Db.num), fonte: Db.fonte, item: "NBR 13714 5.3.7" } : null;
} else {
Ab = Ga(C.r17, "item_IT17", "5.8.8", null, "hidrantes — pressão máxima no esguicho");
Bb = Ga(C.r17, "item_IT17", "5.8.9", null, "hidrantes — pressão de trabalho");
if (Ab) Ca("5.3.6", "pressão em qualquer esguicho ≤ o dobro da do mais desfavorável (a IT 17 5.8.8 admite o triplo, com teto de " + f(Ab.num) + " mca sem brigada intermediária)");
}
if (yb == null) { ra.pendencia("entrada.incendio.rede.origem.nivelAgua_m", "nível mínimo da água da reserva (nível X) não informado", "hidrantes — fonte"); wa("fonte", "carga na origem", null, ob.E_origem, "m", null, ["pendente: nível da reserva"], null); return; }
var Eb = d(xb.nivelMax_m, null);
if (Eb != null && Eb < yb) { xa("aviso", "nível máximo da reserva (" + f(Eb) + " m) abaixo do nível X (" + f(yb) + " m)", [], { texto: "corrigir origem.nivelMax_m (topo da lâmina, extravasor)" }); Eb = yb; }
var Fb = null;
if (xb.tipo === "gravidade") {
var Gb = yb >= ob.E_origem;
wa("fonte", "reservatório elevado: carga disponível ≥ necessária", yb, ob.E_origem, "m", Gb, ["nível mínimo da reserva " + f(yb) + " m ≥ carga necessária na origem " + f(ob.E_origem) + " m"], ua(C.r17, "item 5.8.6"), "min");
if (!Gb) xa("erro", "a reserva elevada não dá pressão aos 2 hidrantes mais desfavoráveis: faltam " + f(ob.E_origem - yb) + " m de carga", [ob.A], { texto: "prever bomba de incêndio com Q ≥ " + f(zb) + " L/min e AMT ≥ " + f(ob.E_origem - yb) + " m (by-pass, IT 17 5.10.1), aumentar o DN ou elevar a reserva" });
if (Eb != null) Fb = function () { return Eb; };
} else {
ab(ob, qb, rb, yb, zb);
var Hb = La.bomba, Ib = Hb && Hb.escolha;
if (Ib && Eb != null) Fb = function (Ub) { var Vb = _a(Ib.curva, Ub); var Wb = Hb.perdaSuccaoDe(Ub); return Vb == null || Wb == null ? null : Eb + Vb - Wb; };
}
if (!Fb && Ab) {
var Jb = Eb == null ? "nível máximo da reserva (origem.nivelMax_m)" : "curva da bomba escolhida";
wa("esguichos", "pressão máxima no esguicho (hidrante sozinho)", null, null, "mca", null, ["pendente: " + Jb + " — a pressão máxima é com a reserva cheia e a fonte real (IT 17 5.8.8)"], Ab.fonte, "max");
if (Eb == null) ra.pendencia("entrada.incendio.rede.origem.nivelMax_m", "nível MÁXIMO da reserva (caixa cheia) não informado — a pressão máxima nos esguichos (IT 17 5.8.8) não é verificada com o nível X", "hidrantes — pressão máxima");
}
if (Fb && Ab) {
var Kb = null, Lb = /(dobro|triplo|quádruplo)/.exec(String(Ab.linha.regra)); if (Lb) Kb = A[Lb[1]] * ob.PA_esg;
var Mb = la.brigadaIntermediaria ? null : Ab.num, Nb = [];
vb.forEach(function (Ub) {
var Vb = ub(Ub.no), Wb = function (_b) { var $b = Fb(_b), ac = wb(Vb, _b); return $b == null || ac == null ? -1 : $b - ac - tb(Ub.no) - pb(_b); };
if (Wb(0) <= 0) return;
var Xb = La.vazaoMin_lpm; while (Wb(Xb) > 0 && Xb < La.vazaoMin_lpm * n) Xb *= 2;
var Yb = ha(Wb, 0, Xb), Zb = Math.pow(Yb / Pa, 2);
Nb.push({ id: Ub.id, q: Yb, p: Zb });
});
Nb.sort(function (Ub, Vb) { return Vb.p - Ub.p; });
var Ob = Nb.length ? Nb[0] : null;
if (Ob) {
var Pb = [Kb, Mb].filter(function (Ub) { return Ub != null; }), Qb = Math.min.apply(null, Pb);
var Rb = Ob.p <= Qb + 1e-9;
wa(Ob.id, "pressão máxima no esguicho (hidrante sozinho)", Ob.p, Qb, "mca", Rb,
["hidrante " + Ob.id + " aberto sozinho com a fonte real: Q = " + f(Ob.q) + " L/min, esguicho = " + f(Ob.p) + " mca",
"limite = " + (Kb != null ? Lb[1] + " da pressão no esguicho mais desfavorável (" + f(ob.PA_esg) + " mca) = " + f(Kb) + " mca" : "") + (Mb != null ? (Kb != null ? "; " : "") + "sem brigada de nível intermediário: " + f(Mb) + " mca" : "") + (za ? " (NBR 13714 5.3.6)" : " (IT 17 5.8.8)")].concat(za ? [] : Aa.filter(function (Ub) { return Ub.indexOf("5.3.6") >= 0; })), Ab.fonte, "max");
if (!Rb) xa("erro", "pressão no esguicho do hidrante " + Ob.id + " = " + f(Ob.p) + " mca acima do limite de " + f(Qb) + " mca (IT 17 5.8.8)", [Ob.id], { texto: "prever dispositivo de redução de pressão comprovado (IT 17 5.8.8) nos hidrantes baixos, ou setorizar a rede" });
}
if (Bb) { var Sb = Math.max.apply(null, La.trechos.map(function (Ub) { return Ub.pressaoMontante_mca || 0; }).concat([La.bomba && La.bomba.AMT_m || 0]));
if (Sb > Bb.num) xa("aviso", "pressão de trabalho " + f(Sb) + " mca acima da recomendada de " + f(Bb.num) + " mca (" + (Bb.item || "IT 17 5.8.9") + ")", [], { texto: "comprovar a classe de pressão dos componentes ou reduzir a pressão (5.8.9)" }); }
}
if (la.brigadaIntermediaria) va("brigada de incêndio de nível intermediário", "sim — sem o teto absoluto de pressão no esguicho (IT 17 5.8.8)", "entrada");
var Tb = Ga(C.r17, "item_IT17", "5.3.2", null, "hidrantes — recalque");
if (Tb && zb > Tb.num) xa("info", "vazão do sistema " + f(zb) + " L/min > " + f(Tb.num) + " L/min: o dispositivo de recalque precisa de registro adicional (IT 17 5.3.2)", [], { texto: "prever o 2º registro de recalque no detalhe" });
}
function _a(ob, pb) {
var qb = c(ob).slice().sort(function (ub, vb) { return ub.q_lpm - vb.q_lpm; });
if (!qb.length || pb < qb[0].q_lpm || pb > qb[qb.length - 1].q_lpm) return null;
for (var rb = 1; rb < qb.length; rb++) if (pb <= qb[rb].q_lpm) { var sb = qb[rb - 1], tb = qb[rb]; return tb.q_lpm === sb.q_lpm ? tb.h_m : sb.h_m + (tb.h_m - sb.h_m) * (pb - sb.q_lpm) / (tb.q_lpm - sb.q_lpm); }
return qb[qb.length - 1].h_m;
}
function $a() {
var ob = c(la.bombas), pb = "entrada";
if (!Array.isArray(la.bombas) && i()) { ob = i().itens({ tipo: "bomba" }).filter(function (qb) { return /inc[eê]ndio/i.test((qb.descricao || "") + " " + JSON.stringify(qb.dados || {})); }); pb = "catálogo"; }
return ob.map(function (qb) {
var rb = qb.curva && qb.curva.pontos ? qb.curva.pontos.map(function (tb) { return { q_m3h: d(tb.Q, 0), h_m: d(tb.H, 0) }; })
: c(qb.curva).map(function (tb) { return { q_m3h: d(tb.q_m3h, 0), h_m: d(tb.h_m, 0) }; });
rb.forEach(function (tb) { tb.q_lpm = tb.q_m3h * n / m; });
var sb = d(qb.potencia_cv, null); if (sb == null && qb.dados) sb = d(qb.dados.potenciaCandidato_cv, null);
return { id: qb.id || qb.codigo, nome: qb.nome || qb.descricao || qb.codigo, fabricante: qb.fabricante || "", potencia_cv: sb, curva: rb, origem: pb,
aConferir: !!(qb.dados && (qb.dados.potenciaCandidato_cv != null || qb.dados.AMTmax_mca_colunaAMT != null)), fonte: qb.fonte || null, pagina: qb.pagina || null };
});
}
function ab(ob, pb, qb, rb, sb) {
var tb = la.rede.origem || {}, ub = tb.succao || {}, vb = La.bomba = { vazao_lpm: sb, AMT_m: null, perdaSuccao_m: null, succao: null, escolha: null, ranking: [], passos: [] };
var wb = d(tb.cotaBomba_m, null), xb = d(ub.di_mm, null), yb = d(ub.comprimento_m, null);
if (xb == null && d(ub.dn, null) != null) { var zb = (la.rede.diametros ? null : Fa(la.rede.material || "aco_galvanizado", la.rede.schedule, "bomba — DI da sucção")); xb = d((la.rede.diametros || zb || {})[d(ub.dn, 0)], null); }
var Ab = 0, Bb = false; c(ub.conexoes).forEach(function (Wb) { var Xb = d(Wb.leq_m, null); if (Xb == null) Bb = true; else Ab += Xb; });
if (wb == null || xb == null || yb == null || Bb) {
ra.pendencia("entrada.incendio.rede.origem.succao", "sucção da bomba incompleta (cotaBomba_m, succao.di_mm, succao.comprimento_m, Leq das conexões)", "bomba");
wa("bomba", "bomba de incêndio", null, null, "", null, ["pendente: sucção da bomba"], ua(C.r17, "Anexo C")); return;
}
vb.perdaSuccaoDe = function (Wb) { return ca(Wb, pb, xb) * (yb + Ab); };
var Cb = vb.perdaSuccaoDe(sb), Db = fa(sb, xb);
vb.perdaSuccao_m = Cb;
vb.AMT_m = ob.E_origem - rb + Cb;
vb.passos.push("Q = " + f(ob.QA) + " + " + f(ob.QB) + " = " + f(sb) + " L/min (" + f(sb * m / n) + " m³/h)");
vb.passos.push("AMT = carga na saída da bomba − nível X + perda na sucção = " + f(ob.E_origem) + " − " + f(rb) + " + " + f(Cb) + " = " + f(vb.AMT_m) + " m");
var Eb = za ? Ba("B.1.10", "acima do nível X", "bomba — sucção") : Ga(C.r17, "item_IT17", "C.1.10", null, "bomba — sucção");
var Fb = wb - rb, Gb = d(tb.alturaUtil_m, null), Hb = null, Ib = "";
if (Eb) { Hb = Gb != null ? Math.min(Eb.num, Gb / I) : (Fb <= 0 ? 0 : null); Ib = Gb != null ? "menor entre " + f(Eb.num) + " m e 1/3 da altura útil " + f(Gb) + " m = " + f(Hb) + " m" : "sem a altura útil da reserva: eixo acima do nível X conta como NEGATIVA (lado seguro)"; }
var Jb = Fb <= 0 || (Hb != null && Fb <= Hb);
vb.succao = { positiva: Jb, eixoAcimaDoNivelX_m: Fb, limitePositiva_m: Hb, velocidade_ms: Db, di_mm: xb };
if (Eb) va("condição de sucção", (Jb ? "positiva" : "negativa") + ": eixo " + f(Fb) + " m em relação ao nível X (" + (za ? "NBR 13714 B.1.10" : "IT 17 C.1.10 = NBR 13714 B.1.10") + ": " + Ib + ")", "norma", Eb.fonte);
var Kb = za ? Ba("5.3.9", null, "bomba — velocidade na sucção") : Ga(C.r17, "item_IT17", "5.8.11", Jb ? "positiva" : "negativa", "bomba — velocidade na sucção");
if (!za) { var Lb = g().consulta(C.r13, { item: "5.3.9" }, "valor"); if (Lb.ok && Kb && d(Lb.valor, null) > Kb.num) Ca("5.3.9", "sucção ≤ " + Lb.valor + " m/s (a IT 17 5.8.11 é mais restritiva: " + f(Kb.num) + " m/s na sucção " + (Jb ? "positiva" : "negativa") + ")"); }
if (Kb) wa("succao", "velocidade na sucção (" + (Jb ? "positiva" : "negativa") + ")", Db, Kb.num, "m/s", Db <= Kb.num, ["v = Q/A = " + f(Db) + " m/s com Di " + f(xb) + " mm (" + (za ? "NBR 13714 5.3.9" : "IT 17 5.8.11") + ")"], Kb.fonte, "max");
var Mb = za ? (function () { var Wb = Ba("B.1.12", null, "bomba — pressão"); return Wb ? { num: h().kpaParaM(Wb.num), fonte: Wb.fonte } : null; })() : Ga(C.r17, "item_IT17", "C.1.12", null, "bomba — pressão");
if (Mb && vb.AMT_m > Mb.num) xa("aviso", "AMT de " + f(vb.AMT_m) + " m acima de " + f(Mb.num) + " mca (IT 17 C.1.12 não recomenda)", [], { texto: "setorizar a rede ou usar bomba por zona de pressão" });
if (d(ub.dn, null) != null) { var Nb = ra.consulta(za ? C.n13poco : C.poco, { dn_tubo_succao_mm: d(ub.dn, 0) }, "dimensao_A_mm", "bomba — poço de sucção");
if (Nb.ok) La.pocoSuccao = { dn: d(ub.dn, 0), A_mm: Nb.linha.dimensao_A_mm, B_mm: Nb.linha.dimensao_B_mm, fonte: Nb.fonte }; }
var Ob = $a(), Pb = Ob.filter(function (Wb) { return Wb.curva.length >= 2; });
if (Ob.length && !Pb.length) ra.pendencia("catalogo.bombas_incendio.curva", Ob.length + " bomba(s) de incêndio no catálogo sem a curva (Q × H) — o gerador do catálogo não exporta curva.pontos; passe as bombas na entrada", "bomba");
if (!Pb.length) {
wa("bomba", "bomba de incêndio do catálogo", null, vb.AMT_m, "m", null, ["pendente: nenhum catálogo de bomba de incêndio carregado (bombas na entrada ou HidCatalogo com aplicação incêndio)", "ponto exigido: " + f(sb) + " L/min a " + f(vb.AMT_m) + " m"], ua(C.r17, "Anexo C"), "min");
ra.pendencia("catalogo.bombas_incendio", "catálogo de bombas de incêndio não carregado: a bomba fica especificada pelo ponto (Q, AMT) sem modelo", "bomba");
} else {
Pb.forEach(function (Wb) { var Xb = _a(Wb.curva, sb); vb.ranking.push({ id: Wb.id, nome: Wb.nome, potencia_cv: Wb.potencia_cv, h_m: Xb, folga_m: Xb == null ? null : Xb - vb.AMT_m, aprovada: Xb != null && Xb >= vb.AMT_m, b: Wb }); });
var Qb = vb.ranking.filter(function (Wb) { return Wb.aprovada; }).sort(function (Wb, Xb) { return ((Wb.potencia_cv == null ? Infinity : Wb.potencia_cv) - (Xb.potencia_cv == null ? Infinity : Xb.potencia_cv)) || (Wb.folga_m - Xb.folga_m); });
var Rb = Qb[0];
if (Rb) {
vb.escolha = { id: Rb.id, nome: Rb.nome, potencia_cv: Rb.potencia_cv, h_m: Rb.h_m, curva: Rb.b.curva, fabricante: Rb.b.fabricante, aConferir: Rb.b.aConferir, fonte: Rb.b.fonte, pagina: Rb.b.pagina };
wa(Rb.id, "bomba de incêndio: H na vazão de projeto ≥ AMT", Rb.h_m, vb.AMT_m, "m", true, ["curva " + Rb.nome + ": H(" + f(sb) + " L/min) = " + f(Rb.h_m) + " m ≥ AMT " + f(vb.AMT_m) + " m (folga " + f(Rb.folga_m) + " m)"], ua(C.r17, "Anexo C, C.1.11"), "min");
if (Rb.b.aConferir) xa("aviso", "bomba " + Rb.nome + ": potência e AMT máxima do catálogo foram lidas de colunas mescladas do PDF (\"a conferir\") — confirmar no catálogo antes de especificar", [Rb.id], { texto: "abrir o catálogo na página " + (Rb.b.pagina || "?") + " e confirmar o modelo" });
} else {
wa("bomba", "bomba de incêndio: H na vazão de projeto ≥ AMT", null, vb.AMT_m, "m", false, vb.ranking.map(function (Wb) { return Wb.nome + ": " + (Wb.h_m == null ? "vazão fora da curva" : "H = " + f(Wb.h_m) + " m"); }), ua(C.r17, "Anexo C, C.1.11"), "min");
xa("erro", "nenhuma bomba do catálogo dá " + f(sb) + " L/min a " + f(vb.AMT_m) + " m", [], { texto: "ampliar o catálogo, aumentar o DN (baixa a AMT) ou reposicionar a reserva" });
}
wa("bomba", "NPSH da bomba de incêndio", null, null, "m", null, ["pendente: o catálogo de incêndio não traz NPSH requerido — conferir na curva do fabricante"], ua(C.r17, "Anexo C"));
}
if (tb.automatica !== false) {
var Sb = za ? Ba("B.1.13", "vazão", "bomba — jockey") : Ga(C.r17, "item_IT17", "C.1.13", null, "bomba — jockey"), Tb = za ? Ba("5.7.7.3", null, "bomba — pressostato") : Ga(C.r17, "item_IT17", "5.17.4", null, "bomba — pressostato");
var Ub = Ba("B.1.13", "diferencial", "bomba — jockey");
var Vb = vb.escolha ? Math.max.apply(null, vb.escolha.curva.map(function (Wb) { return Wb.h_m; })) : null;
La.jockey = { exigida: true, vazaoMax_lpm: Sb ? Sb.num : null, pressao_m: Vb, passos: [
"partida automática por pressostato → bomba de pressurização (jockey) para manter a rede pressurizada (IT 17 C.1.13)",
"vazão máxima " + (Sb ? f(Sb.num) + " L/min" : "—") + "; pressão máxima = shut-off da principal" + (Vb != null ? " (≥ " + f(Vb) + " m: maior altura da tabela de seleção; o shut-off em Q = 0 está na curva do fabricante)" : " (pendente: bomba principal sem curva)"),
Tb ? "pressostato: acionamento a no máximo " + f(Tb.num) + " % da maior pressão de funcionamento (" + (za ? "NBR 13714 5.7.7.3" : "IT 17 5.17.4") + ")" : "",
Ub ? "diferencial recomendado entre os acionamentos sequenciais das bombas ≈ " + f(Ub.num) + " kPa (NBR 13714 B.1.13)" : ""].filter(Boolean), fonte: Sb && Sb.fonte, diferencial_kpa: Ub ? Ub.num : null };
va("bomba jockey", "exigida: bomba principal com partida automática (informe origem.automatica = false para partida manual)", "padrao_motor", Sb && Sb.fonte);
}
}
var bb = sa.extintores = { exigido: Ha.medidas.extintores.exigido, risco: null, classes: null, distanciaMax_m: null, capacidade: null, tipoSugerido: null, porPavimento: [] };
if (bb.exigido === true) cb();
function cb() {
var ob = d(la.cargaIncendio_MJm2, null), pb = la.riscoExtintor || null, qb = null;
if (pb) va("risco para extintores (IT 16 Tabela 3)", pb + " — informado pelo RT", "entrada");
else if (ob != null) {
var rb = ra.linhas(C.risco16, null, "extintores — risco");
var sb = rb && rb.filter(function (Ob) { var Pb = d(Ob.carga_incendio_mj_m2_min_exclusivo, null), Qb = d(Ob.carga_incendio_mj_m2_max, null); return (Pb == null || ob > Pb || (Pb === 0 && ob >= 0)) && (Qb == null || ob <= Qb); })[0];
if (sb) { pb = sb.risco; qb = ua(C.risco16); }
} else ra.pendencia("entrada.incendio.cargaIncendio_MJm2", "carga de incêndio (IT 09, fora da base) não informada — o risco dos extintores (IT 16 Tabela 3) depende dela (ou informe riscoExtintor)", "extintores");
bb.risco = pb;
var tb = c(la.classesFogo).length ? c(la.classesFogo).map(String) : null;
if (!tb) { tb = ["A", "B", "C"]; va("classes de fogo protegidas", "A, B e C (lado seguro: a IT 16 6.2.1 pede pó ABC ou unidades A + BC por pavimento) — informe classesFogo para mudar", "padrao_motor", ua(C.r16, "6.2.1")); }
bb.classes = tb;
if (!pb) { wa("extintores", "distância máxima a percorrer até o extintor", null, null, "m", null, ["pendente: risco (carga de incêndio)"], ua(C.a16)); return; }
var ub = d(la.alternativaRiscoAlto, 0), vb = [], wb = { A: null, B: null }, xb = ["risco " + pb + (qb ? " (carga " + f(ob) + " MJ/m², IT 16 Tabela 3)" : "")];
function yb(Ob, Pb) {
var Qb = ra.linhas(Ob, null, "extintores — classe " + Pb); if (!Qb) return;
var Rb = Qb.filter(function (Tb) { return Tb.risco === pb; }), Sb = Rb[Math.min(ub, Rb.length - 1)];
if (!Sb) { ra.pendencia(Ob + "[" + pb + "]", "risco " + pb + " sem linha", "extintores"); return; }
if (Rb.length > 1) va("alternativa do risco alto (IT 16, classe " + Pb + ")", Sb.capacidade_extintora_minima + " a até " + f(Sb.distancia_max_m) + " m (" + Sb.obs + ") — alternativaRiscoAlto troca", "padrao_motor");
vb.push({ classe: Pb, d: d(Sb.distancia_max_m, null), fonte: ua(Ob) });
wb[Pb] = Q(Sb.capacidade_extintora_minima)[Pb];
xb.push("classe " + Pb + ": " + Sb.capacidade_extintora_minima + ", até " + f(Sb.distancia_max_m) + " m");
}
if (tb.indexOf("A") >= 0) yb(C.a16, "A");
if (tb.indexOf("B") >= 0) yb(C.b16, "B");
var zb = ra.linhas(C.cdk16, null, "extintores — classes C, D, K");
["C", "D", "K"].forEach(function (Ob) { if (tb.indexOf(Ob) < 0 || !zb) return; var Pb = zb.filter(function (Qb) { return Qb.classe === Ob; })[0]; if (Pb) { vb.push({ classe: Ob, d: d(Pb.distancia_max_m, null), fonte: ua(C.cdk16) }); xb.push("classe " + Ob + ": até " + f(Pb.distancia_max_m) + " m (" + Pb.obs + ")"); } });
if (tb.indexOf("D") >= 0 || tb.indexOf("K") >= 0) ra.pendencia("entrada.incendio.extintores.agente_especial", "classe D/K: agente e quantidade pelo combustível específico (IT 16 6.2.4.2/6.2.4.3) — o RT especifica", "extintores");
var Ab = vb.filter(function (Ob) { return Ob.d != null; }).sort(function (Ob, Pb) { return Ob.d - Pb.d; })[0];
if (!Ab) return;
bb.distanciaMax_m = Ab.d; bb.capacidade = wb;
xb.push("um só tipo de extintor cobrindo todas as classes → distância = a menor: " + f(Ab.d) + " m (classe " + Ab.classe + ")");
va("distribuição dos extintores", "um tipo (pó ABC) para todas as classes; distância = a menor das classes (" + f(Ab.d) + " m), pelo percurso real (IT 16 4.11)", "padrao_motor");
var Bb = ra.consulta(C.cap16, { tipo_de_extintor: "portatil", agente: "Pó ABC" }, "capacidade_extintora_minima", "extintores — capacidade");
if (Bb.ok) { var Cb = Q(Bb.valor), Db = (wb.A == null || (Cb.A != null && Cb.A >= wb.A)) && (wb.B == null || (Cb.B != null && Cb.B >= wb.B));
bb.tipoSugerido = { agente: "Pó ABC", tipo: "portátil", capacidadeExigida: (wb.A != null ? wb.A + "-A" : "") + (wb.B != null ? ":" + wb.B + "-B" : "") + (tb.indexOf("C") >= 0 ? ":C" : ""), unidadeMinima: Bb.valor, atendePelaUnidadeMinima: Db };
xb.push("pó ABC: unidade mínima " + Bb.valor + (Db ? " atende" : " NÃO atende a capacidade exigida"));
var Eb = (la.extintor || {}).capacidade, Fb = Eb ? Q(Eb) : Cb, Gb = Eb ? "especificado " + Eb : "pó ABC unidade mínima " + Bb.valor;
var Hb = (wb.A == null || (Fb.A != null && Fb.A >= wb.A)) && (wb.B == null || (Fb.B != null && Fb.B >= wb.B)) && (tb.indexOf("C") < 0 || Fb.C);
if (Eb) va("extintor especificado", Eb + " (RT, catálogo do fabricante)", "entrada");
wa("extintores", "capacidade extintora", Fb.texto, bb.tipoSugerido.capacidadeExigida, "", Hb, ["exigida (risco " + pb + "): " + bb.tipoSugerido.capacidadeExigida + "; " + Gb + (Hb ? " atende" : " NÃO atende")], ua(C.a16, "Tabelas 4 e 5"));
if (!Hb) xa("erro", "capacidade extintora exigida " + bb.tipoSugerido.capacidadeExigida + " maior que a do extintor (" + Gb + ")", [], { texto: "especificar extintor pó ABC com capacidade ≥ " + bb.tipoSugerido.capacidadeExigida + " (informe extintor.capacidade do catálogo)" }); }
var Ib = Ga(C.r16, "item_IT16", "6.2.1", null, "extintores — mínimo por pavimento"), Jb = Ga(C.r16, "item_IT16", "5.2.2.9", null, "extintores — junto ao acesso");
var Kb = Ga(C.r16, "item_IT16", "5.2.2.2", "alça", "extintores — altura"), Lb = Kb ? Kb.num : null;
var Mb = Ib ? Ib.num : null;
var Nb = ta.length ? ta : (d(la.nPavimentos, null) ? Array.apply(null, Array(d(la.nPavimentos, 0))).map(function (Ob, Pb) { return { nome: "pavimento " + (Pb + 1) }; }) : []);
if (!Nb.length) { ra.pendencia("entrada.incendio.pavimentos", "pavimentos não informados — extintores por pavimento", "extintores"); return; }
Nb.forEach(function (Ob, Pb) {
var Qb = Ob.nome || ("pavimento " + (Pb + 1)), Rb = c(Ob.extintores).map(function (ac) { return { id: ac.id, x: d(ac.x, 0), z: d(ac.z != null ? ac.z : ac.y, 0) }; });
var Sb = { pavimento: Qb, minimo: Mb, existentes: Rb.length, propostos: 0, total: Rb.length, status: "pendente", pontos: Rb.map(function (ac) { return { id: ac.id, x: ac.x, z: ac.z, origem: "modelo" }; }) };
bb.porPavimento.push(Sb);
var Tb = Ob.poligono ? U(Ob.poligono, Ob.obstaculos, la.passoMalha_m) : null;
var Ub = xb.slice();
if (!Tb || !Tb.lista.length) {
ra.pendencia("entrada.incendio.pavimentos[" + Pb + "].poligono", Qb + " sem polígono: cobertura dos extintores não verificada (só o mínimo por pavimento)", "extintores");
wa(Qb, "extintores — cobertura por distância — " + Qb, Rb.length, Mb, "un", null, Ub.concat(["pendente: sem polígono; mínimo " + Mb + " unidade(s) por pavimento (IT 16 6.2.1)"]), Ab.fonte);
return;
}
Ub.push("malha de " + f(Tb.h) + " m sobre " + f(Tb.area_m2) + " m²; distância pelo percurso (16 direções, ≥ o real)");
if (Rb.length) {
var Vb = Z(Tb, Rb, Ab.d, 1), Wb = Vb.descobertas === 0, Xb = Mb == null || Rb.length >= Mb;
Ub.push(Wb ? "toda a área a até " + f(Ab.d) + " m de um extintor" : f(Vb.area_descoberta_m2) + " m² além de " + f(Ab.d) + " m");
wa(Qb, "extintores — cobertura por distância — " + Qb, Vb.area_descoberta_m2, 0, "m² descobertos", Wb, Ub, Ab.fonte, "max");
if (Mb != null) wa(Qb, "extintores — mínimo por pavimento — " + Qb, Rb.length, Mb, "un", Xb, [Rb.length + " extintor(es) no modelo; mínimo " + Mb + " (IT 16 6.2.1)"], Ib && Ib.fonte, "min");
if (!Xb) xa("erro", Qb + ": " + Rb.length + " extintor(es), mínimo " + Mb + " por pavimento (IT 16 6.2.1)", Rb.map(function (ac) { return ac.id; }), { texto: "acrescentar " + (Mb - Rb.length) + " extintor(es)" });
Wa(Qb, Tb, Ob, Pb, Rb, Jb ? Jb.num : null, Jb && Jb.fonte, "extintor", "extintor", Lb, "IT 16 5.2.2.9");
Sb.status = Wb && Xb ? "ok" : "reprovado";
if (!Wb) { var Yb = _(Tb, Rb, Ab.d, 1, [], null);
xa("erro", Qb + ": " + f(Vb.area_descoberta_m2) + " m² a mais de " + f(Ab.d) + " m de um extintor", Rb.map(function (ac) { return ac.id; }), { texto: "acrescentar " + Yb.pontos.length + " extintor(es) nas posições sugeridas", ops: Yb.pontos.map(function (ac, bc) { return Xa("inc-ext-" + Pb + "-a" + bc, "extintor", ac, Ob, Lb); }) }); }
} else {
var Zb = _(Tb, [], Ab.d, 1, Ob.acessos, c(Ob.acessos).length && Jb ? Jb.num : null);
var _b = Math.max(Zb.pontos.length, Mb || 0);
Zb.pontos.forEach(function (ac, bc) { var cc = "inc-ext-" + Pb + "-" + bc; Sb.pontos.push({ id: cc, x: ac.x, z: ac.z, origem: "proposto" }); sa.ops.push(Xa(cc, "extintor", ac, Ob, Lb)); sa.opsDesfazer.push({ op: "apagar", id: cc }); });
Sb.propostos = Zb.pontos.length; Sb.total = _b;
var $b = Zb.descobertas === 0;
Ub.push("sem extintor no modelo: " + Zb.pontos.length + " proposto(s)" + (c(Ob.acessos).length && Jb ? " (o 1º a até " + f(Jb.num) + " m do acesso, IT 16 5.2.2.9)" : "") + "; mínimo " + Mb + " por pavimento (IT 16 6.2.1)");
wa(Qb, "extintores — cobertura por distância — " + Qb, Zb.area_descoberta_m2, 0, "m² descobertos", $b, Ub, Ab.fonte, "max");
Wa(Qb, Tb, Ob, Pb, Zb.pontos, Jb ? Jb.num : null, Jb && Jb.fonte, "extintor", "extintor", Lb, "IT 16 5.2.2.9");
Sb.status = $b ? "ok" : "reprovado";
}
});
}
var db = sa.chuveiros = { exigido: Ha.medidas.chuveiros_automaticos.exigido, risco: null, grupo: null, densidade: null, areaOperacao_m2: null, areaPorChuveiro_m2: null,
espacamento: null, nChuveirosArea: null, porRamal: null, k: null, vazaoMinChuveiro_lpm: null, hidraulico: null, demanda: null, ramais: [], pontos: [], status: null };
if (db.exigido === true) eb();
function eb() {
var ob = la.chuveiros || {}, pb = ua(C.r18, "item 5.1 (adota a NBR 10897)");
function qb(Lc, Mc, Nc) { return Ga(C.r10, "item", Lc, Mc, Nc || "chuveiros"); }
var rb = ob.risco ? String(ob.risco).toLowerCase() : null, sb = "entrada";
if (rb === "ordinario") { rb = "ordinario_2"; va("risco dos chuveiros", "\"ordinário\" sem grupo → Grupo 2 (lado seguro)", "padrao_motor"); }
if (!rb && Ha.grupoLetra === "J") rb = "armazenamento";
if (!rb) {
var tb = ra.linhas(C.riscoDiv, null, "chuveiros — risco pela ocupação"), ub = tb && tb.filter(function (Lc) { return Lc.divisao === Ha.divisao; })[0];
if (ub) { rb = ub.risco; sb = "padrao_motor"; va("classe de risco dos chuveiros (NBR 10897)", ub.risco + " — sugerida pela Tabela A.1 (exemplo: " + ub.exemplo_a1 + "); o RT confirma em chuveiros.risco", "padrao_motor", ua(C.riscoDiv)); }
} else va("classe de risco dos chuveiros (NBR 10897)", rb + " — classificada pelo RT (NBR 10897 Seção 4)", "entrada", ua(C.densArea));
if (rb === "armazenamento") { ra.consulta(C.armaz, null, "valor", "chuveiros — armazenamento (NBR 13792)"); wa("chuveiros", "chuveiros em armazenamento (NBR 13792)", null, null, "", null, ["pendente: armazenamento de qualquer altura segue a NBR 13792 (NBR 10897 4.4), fora da base"], ua(C.densArea)); db.status = "pendente"; return; }
if (!rb || !/^(leve|ordinario_1|ordinario_2|extra_1|extra_2)$/.test(rb)) { ra.pendencia("entrada.incendio.chuveiros.risco", "classe de risco dos chuveiros não informada nem sugerida para " + Ha.divisao + " (leve, ordinario_1, ordinario_2, extra_1, extra_2 — NBR 10897 Seção 4 e Tabela A.1)", "chuveiros"); db.status = "pendente"; return; }
var vb = rb.split("_")[0]; db.risco = rb; db.grupo = vb;
var wb = ob.metodo === "tabela" ? "tabela" : "calculo", xb = ob.cobertura === "estendida" ? "estendida" : "padrao";
var yb = d(ob.peDireito_m, null), zb = ["risco " + rb + (sb === "entrada" ? " (RT)" : " (sugerido pela Tabela A.1)") + "; método " + (wb === "tabela" ? "por tabela (8.4)" : "por cálculo hidráulico (8.5)") + "; cobertura " + xb];
var Ab = d(ob.k, null), Bb = ra.linhas(C.fatorK, null, "chuveiros — fator K"), Cb = null;
if (Bb) {
if (Ab == null) { var Db = Bb.filter(function (Lc) { return d(Lc.k_lpm_bar05, 0) === d((qb("9.5.1.2", "fator K") || {}).num, -1); })[0]; if (Db) { Cb = d(Db.k_lpm_bar05, null); va("fator K dos chuveiros", "K " + Cb + " (o da Tabela 1 exigido no método por tabela) — informe chuveiros.k", "padrao_motor", ua(C.fatorK)); } }
else if (Bb.some(function (Lc) { return d(Lc.k_lpm_bar05, null) === Ab; })) Cb = Ab;
else wa("chuveiros", "fator K nominal (Tabela 1)", Ab, null, "L/min/bar^½", false, ["K " + Ab + " não é nominal na Tabela 1 (" + Bb.map(function (Lc) { return Lc.k_lpm_bar05; }).join(", ") + ")"], ua(C.fatorK));
}
db.k = Cb;
var Eb = qb("9.4.4.10"), Fb = Eb ? Eb.num : null;
if (Cb != null && Fb != null) { db.vazaoMinChuveiro_lpm = Cb * Math.sqrt(Fb / l); zb.push("vazão mínima de um chuveiro = K·√P = " + Cb + "·√(" + f(Fb) + " kPa) = " + f(db.vazaoMinChuveiro_lpm) + " L/min (9.4.4.10)"); }
var Gb = qb("8.5.2", "Teto alto"), Hb = null, Ib = null, Jb = null;
if (yb != null && Gb && yb > Gb.num) {
var Kb = ra.linhas(C.kMinTeto, null, "chuveiros — K mínimo em teto alto"), Lb = Kb && Kb.filter(function (Lc) { return Lc.grupo === vb && yb > d(Lc.altura_de_m, 0) && (Lc.altura_ate_m == null || yb <= d(Lc.altura_ate_m, 0)); })[0];
if (Lb && Cb != null) { var Mb = Cb >= d(Lb.k_min, 0) && (Lb.cobertura !== "padrao" || xb === "padrao");
wa("chuveiros", "K mínimo para teto de " + f(yb) + " m (Tabela 23)", Cb, d(Lb.k_min, 0), "L/min/bar^½", Mb, ["teto " + f(yb) + " m, risco " + vb + ": K ≥ " + Lb.k_min + (Lb.cobertura === "padrao" ? ", só cobertura-padrão" : "")], ua(C.kMinTeto), "min"); }
var Nb = xb === "padrao" ? ra.linhas(C.tetoAltoP, null, "chuveiros — teto alto (Tabela 24)") : ra.linhas(C.tetoAltoE, null, "chuveiros — teto alto (Tabela 25)");
var Ob = Nb && Nb.filter(function (Lc) { return Lc.grupo === vb && yb > d(Lc.altura_de_m, 0) && yb <= d(Lc.altura_ate_m, 0) && (xb === "padrao" || (Lc.orientacao === ob.orientacao && d(Lc.k, 0) === Cb)); })[0];
if (!Ob) { ra.pendencia("in.nbr10897.teto_alto[" + vb + ", " + yb + " m, " + xb + "]", "teto de " + f(yb) + " m sem linha nas Tabelas 24/25 da NBR 10897 (acima de 18 m: Tabela 26 com K 360; estendida: orientação e K)", "chuveiros — densidade"); }
else { Hb = d(Ob.densidade, null); Ib = d(Ob.area_m2, null); Jb = ua(xb === "padrao" ? C.tetoAltoP : C.tetoAltoE);
zb.push("teto alto " + f(yb) + " m (> " + f(Gb.num) + " m, 8.5.2): Tabela " + (xb === "padrao" ? "24" : "25") + " → " + f(Hb) + " L/min/m² sobre " + f(Ib) + " m²" + (Ob.min_chuveiros ? " (mín. " + Ob.min_chuveiros + " chuveiros a " + f(Ob.pressao_min_bar) + " bar)" : "")); }
} else {
var Pb = ra.consulta(C.densArea, { risco: rb }, "densidade_1", "chuveiros — densidade × área (Figura 42)");
if (Pb.ok) {
var Qb = Pb.linha, Rb = d(Qb.densidade_1, 0), Sb = d(Qb.area_1, 0), Tb = d(Qb.densidade_2, 0), Ub = d(Qb.area_2, 0), Vb = Math.min(Sb, Ub), Wb = Math.max(Sb, Ub);
var Xb = d(ob.areaOperacao_m2, null), Yb = Xb == null ? Vb : Math.max(Vb, Math.min(Wb, Xb));
if (Xb != null && Xb < Vb) zb.push("área pedida " + f(Xb) + " m² < " + f(Vb) + " m²: vale a densidade da área mínima da curva (8.5.4)");
if (Xb != null && Xb > Wb) zb.push("área pedida " + f(Xb) + " m² além do fim da curva: densidade do ponto de " + f(Wb) + " m²");
Hb = Rb + (Tb - Rb) * (Yb - Sb) / (Ub - Sb);
Ib = Xb != null && Xb > Vb ? Xb : Yb;
Jb = Pb.fonte;
zb.push("Figura 42, curva " + rb + ": reta de (" + f(Rb) + "; " + f(Sb) + " m²) a (" + f(Tb) + "; " + f(Ub) + " m²) — LIDO EM GRÁFICO, ±0,1 L/min/m² (lado seguro: maior densidade lida); em " + f(Yb) + " m² → " + f(Hb) + " L/min/m² (interpolação linear)");
}
}
if (Hb == null || Ib == null) { wa("chuveiros", "densidade × área de operação", null, null, "L/min/m²", null, zb.concat(["pendente: densidade/área não determinadas"]), Jb || pb); db.status = "pendente"; return; }
var Zb = Ib, _b = qb("8.5.5.2.2", "pé-direito máximo"), $b = qb("8.5.5.2.2", "mínimo de chuveiros");
var ac = ob.respostaRapida !== false && vb !== "extra" && ob.tuboMolhado !== false;
if (ac && yb != null && _b && yb <= _b.num) {
var bc = ra.linhas(C.respRap, null, "chuveiros — resposta rápida (Figura 43)"), cc = bc && bc.filter(function (Lc) { return yb > d(Lc.pe_direito_de_m, 0) && (Lc.pe_direito_ate_m == null || yb <= d(Lc.pe_direito_ate_m, 0)); })[0];
if (cc) { var dc = d(cc.a, 0) * yb + d(cc.b, 0); if (dc > 0) { Zb = Zb * (1 - dc / p); zb.push("resposta rápida, tubo molhado, pé-direito " + f(yb) + " m: redução de " + f(dc) + " % (Figura 43) → " + f(Zb) + " m²"); } }
va("chuveiros de resposta rápida", "sim (7.5.1: obrigatórios em sistema novo de risco leve) — informe respostaRapida = false para não reduzir a área", "padrao_motor");
} else if (ac && yb == null) zb.push("resposta rápida sem pé-direito informado: área sem redução (lado seguro)");
var ec = qb("8.5.5.7", "inclinação acima"), fc = qb("8.5.5.7", "Acréscimo");
if (ec && fc && d(ob.inclinacaoTeto_pct, 0) > ec.num) { Zb = Zb * (1 + fc.num / p); zb.push("teto com " + f(ob.inclinacaoTeto_pct) + " % > " + f(ec.num) + " %: área +" + f(fc.num) + " % → " + f(Zb) + " m² (8.5.5.7)"); }
if (fc && ob.acaoPreviaBloqueioDuplo) { Zb = Zb * (1 + fc.num / p); zb.push("ação prévia com bloqueio duplo: área +" + f(fc.num) + " % → " + f(Zb) + " m² (8.5.5.7)"); }
var gc = ob.teto || "nao_combustivel_ou_combustivel_desobstruido", hc = null, ic = null, jc = null;
if (!ob.teto) va("tipo de teto (Tabela 10)", "não combustível ou combustível desobstruído — informe chuveiros.teto", "padrao_motor");
if (xb === "padrao") {
var kc = ra.linhas(C.espPadrao, null, "chuveiros — espaçamento (Tabela 10)"), lc = kc && kc.filter(function (Lc) { return Lc.teto === gc && Lc.metodo === wb && Lc.grupo === vb && (Lc.densidade_de == null || Hb >= d(Lc.densidade_de, 0)) && (Lc.densidade_ate == null || Hb < d(Lc.densidade_ate, 0)); })[0];
if (lc) { hc = d(lc.area_max_m2, null); ic = d(lc.dist_max_m, null); jc = ua(C.espPadrao); zb.push("Tabela 10 (" + gc + ", " + wb + ", " + vb + "): área ≤ " + f(hc) + " m² por chuveiro, distância ≤ " + f(ic) + " m"); }
else ra.pendencia("in.nbr10897.espacamento_padrao[" + gc + ", " + wb + ", " + vb + "]", "combinação sem linha na Tabela 10", "chuveiros — espaçamento");
} else ra.pendencia("in.nbr10897.cobertura_estendida", "cobertura estendida: área e distância pela Tabela 11 dependem do ensaio do chuveiro (listagem do fabricante) — não implementado", "chuveiros — espaçamento");
var mc = d((ob.espacamento || {}).s_m, null), nc = d((ob.espacamento || {}).l_m, null);
if ((mc == null || nc == null) && ic != null && hc != null) { mc = nc = Math.min(ic, Math.sqrt(hc)); va("espaçamento dos chuveiros", "quadrado " + f(mc) + " × " + f(mc) + " m (menor entre a distância máxima e √área máxima da Tabela 10)", "padrao_motor", jc); }
var oc = mc != null && nc != null ? $(mc, nc) : null;
db.densidade = Hb; db.areaOperacao_m2 = Zb; db.espacamento = { s_m: mc, l_m: nc }; db.areaPorChuveiro_m2 = oc;
if (oc != null && hc != null) wa("chuveiros", "área de cobertura por chuveiro (S × L)", oc, hc, "m²", oc <= hc + q, ["S × L = " + f(mc) + " × " + f(nc) + " = " + f(oc) + " m² (Figura 14)"], jc, "max");
if (mc != null && ic != null) wa("chuveiros", "distância entre chuveiros", Math.max(mc, nc), ic, "m", Math.max(mc, nc) <= ic + q, ["maior lado " + f(Math.max(mc, nc)) + " m ≤ " + f(ic) + " m (Tabela 10)"], jc, "max");
var pc = qb("9.4.4.2"), qc = null;
if (oc != null) {
var rc = aa(Zb, oc, mc, pc ? pc.num : null);
qc = rc.n;
if (ac && $b && qc < $b.num && Zb < Ib) { qc = $b.num; zb.push("resposta rápida: nunca menos de " + $b.num + " chuveiros na área (8.5.5.2.2)"); }
db.nChuveirosArea = qc; db.porRamal = rc.porRamal;
zb.push("chuveiros na área de operação = ⌈" + f(Zb) + " / " + f(oc) + "⌉ = " + qc + "; por ramal = ⌈" + f(pc ? pc.num : 0) + "·√" + f(Zb) + " / " + f(mc) + "⌉ = " + rc.porRamal + " (9.4.4.2)");
}
var sc = Hb * (oc || 0), tc = Math.max(sc, db.vazaoMinChuveiro_lpm || 0);
if (oc != null) zb.push("vazão por chuveiro = máx(densidade × área do chuveiro = " + f(sc) + "; mínima pela pressão = " + f(db.vazaoMinChuveiro_lpm) + ") = " + f(tc) + " L/min");
wa("chuveiros", "densidade × área de operação (NBR 10897)", Hb, null, "L/min/m²", true, zb, Jb, "min");
var uc = ob.tipoChuveiro || "spray", vc = d(ob.defletorTeto_mm, null), wc = ra.linhas(C.defletor, null, "chuveiros — defletor");
var xc = wc && wc.filter(function (Lc) { return Lc.tipo_chuveiro === uc && Lc.teto === (ob.tetoObstruido ? "obstruido" : "liso"); })[0];
if (vc == null) { wa("chuveiros", "distância do defletor ao teto", null, xc ? d(xc.max_mm, null) : null, "mm", null, ["pendente: informe chuveiros.defletorTeto_mm (7.8.1)"], ua(C.defletor), "max"); ra.pendencia("entrada.incendio.chuveiros.defletorTeto_mm", "distância do defletor ao teto não informada (NBR 10897 7.8)", "chuveiros — defletor"); }
else if (xc) { var yc = vc >= d(xc.min_mm, 0) && vc <= d(xc.max_mm, 0) && (xc.max_ao_teto_mm == null || d(ob.defletorAoTetoTotal_mm, vc) <= d(xc.max_ao_teto_mm, 0));
wa("chuveiros", "distância do defletor ao teto", vc, d(xc.max_mm, null), "mm", yc, [uc + ", teto " + xc.teto + ": " + xc.min_mm + " a " + xc.max_mm + " mm" + (xc.max_ao_teto_mm != null ? " (abaixo do elemento estrutural; ≤ " + xc.max_ao_teto_mm + " mm do teto)" : "") + "; informado " + f(vc) + " mm"], ua(C.defletor), "max");
if (!yc) xa("erro", "defletor a " + f(vc) + " mm do teto fora de " + xc.min_mm + "–" + xc.max_mm + " mm (NBR 10897 7.8)", [], { texto: "ajustar a altura do chuveiro para " + xc.min_mm + "–" + xc.max_mm + " mm abaixo do teto" }); }
else ra.pendencia("in.nbr10897.defletor_teto[" + uc + "]", "tipo de chuveiro sem linha de distância ao teto", "chuveiros — defletor");
if (!Array.isArray(ob.obstrucoes)) { wa("chuveiros", "obstruções ao jato dos chuveiros (7.10)", null, null, "", null, ["pendente: declare chuveiros.obstrucoes (lista vazia = nenhuma obstrução)"], ua(C.obst)); ra.pendencia("entrada.incendio.chuveiros.obstrucoes", "obstruções (vigas, dutos, luminárias) não declaradas — informe a lista (vazia se não houver)", "chuveiros — obstruções"); }
else {
var zc = ra.linhas(C.obst, null, "chuveiros — obstrução (Tabela 15)"), Ac = xb === "padrao" ? "b_max_padrao_mm" : "b_max_estendida_mm";
ob.obstrucoes.forEach(function (Lc) {
if (Lc.tipo && Lc.tipo !== "lateral") { ra.consulta("in.nbr10897.obstrucoes_tabelas_16_22", null, "valor", "chuveiros — obstrução " + Lc.id);
wa(Lc.id, "obstrução " + Lc.id + " (" + Lc.tipo + ")", null, null, "mm", null, ["pendente: Tabelas 16–22 da NBR 10897 não transcritas — conferir a obstrução no texto da norma (PDF p.59–70)"], ua(C.obst)); return; }
var Mc = d(Lc.a_mm, null), Nc = d(Lc.b_mm, null), Oc = zc && Mc != null && zc.filter(function (Rc) { return Mc >= d(Rc.a_de_mm, 0) && Mc < d(Rc.a_ate_mm, 0); })[0], Pc = Oc ? d(Oc[Ac], null) : null;
if (Pc == null) { wa(Lc.id, "obstrução lateral " + Lc.id + " (Tabela 15)", Nc, null, "mm", null, ["pendente: distância A " + f(Mc) + " mm fora da Tabela 15 ou célula N.A."], ua(C.obst)); ra.pendencia("entrada.incendio.chuveiros.obstrucoes[" + Lc.id + "]", "obstrução sem limite na Tabela 15", "chuveiros — obstruções"); return; }
var Qc = Nc <= Pc;
wa(Lc.id, "obstrução lateral " + Lc.id + " (Tabela 15)", Nc, Pc, "mm", Qc, ["A = " + f(Mc) + " mm → B máx " + Pc + " mm (" + xb + "); B = " + f(Nc) + " mm"], ua(C.obst), "max");
if (!Qc) xa("erro", "obstrução " + Lc.id + ": defletor " + f(Nc) + " mm acima do nível inferior da obstrução (máx. " + Pc + " mm a " + f(Mc) + " mm dela)", [Lc.id], { texto: "afastar o chuveiro da obstrução ou baixar o defletor (Tabela 15)" });
});
}
var Bc = qb("7.7.4", xb === "padrao" ? "cobertura-padrão" : "cobertura estendida"), Cc = qb("7.7.4", "à parede"), Dc = qb("Tabela 8", wb === "tabela" ? "por tabela" : (vb === "extra" ? "extraordinário" : "leve/ordinário por cálculo"));
ta.forEach(function (Lc, Mc) {
var Nc = T(Lc.poligono), Oc = Lc.nome || ("pavimento " + (Mc + 1)); if (Nc.length < x) return;
var Pc = S(Nc);
if (Dc) wa(Oc, "área por coluna de alimentação — " + Oc + " (Tabela 8)", Pc, Dc.num, "m²", Pc <= Dc.num, ["área do pavimento " + f(Pc) + " m² ≤ " + f(Dc.num) + " m² por coluna"], Dc.fonte, "max");
var Qc = c(Lc.chuveiros).map(function (kd) { return { id: kd.id, x: d(kd.x, 0), z: d(kd.z != null ? kd.z : kd.y, 0) }; });
var Rc = Qc;
if (!Qc.length && mc != null) {
var Sc = Math.min.apply(null, Nc.map(function (kd) { return kd.x; })), Tc = Math.max.apply(null, Nc.map(function (kd) { return kd.x; })), Uc = Math.min.apply(null, Nc.map(function (kd) { return kd.z; })), Vc = Math.max.apply(null, Nc.map(function (kd) { return kd.z; }));
var Wc = Math.ceil((Tc - Sc) / mc), Xc = Math.ceil((Vc - Uc) / nc), Yc = (Tc - Sc) / Wc, Zc = (Vc - Uc) / Xc, _c = 0;
for (var $c = 0; $c < Wc; $c++) for (var ad = 0; ad < Xc; ad++) {
var bd = Sc + ($c + 1 / 2) * Yc, cd = Uc + (ad + 1 / 2) * Zc;
if (!R(Nc, bd, cd) || c(Lc.obstaculos).some(function (kd) { return R(T(kd), bd, cd); })) continue;
var dd = "inc-chu-" + Mc + "-" + (_c++); Rc.push({ id: dd, x: bd, z: cd }); db.pontos.push({ id: dd, pavimento: Oc, x: bd, z: cd, origem: "proposto" });
sa.ops.push(Xa(dd, "chuveiro_automatico", { x: bd, z: cd }, Lc, d(Lc.peDireito_m, yb))); sa.opsDesfazer.push({ op: "apagar", id: dd });
}
} else Qc.forEach(function (kd) { db.pontos.push({ id: kd.id, pavimento: Oc, x: kd.x, z: kd.z, origem: "modelo" }); });
if (!Rc.length) return;
if (hc != null) { var ed = Math.ceil(Pc / hc - q); wa(Oc, "número de chuveiros — " + Oc, Rc.length, ed, "un", Rc.length >= ed, ["área " + f(Pc) + " m² / " + f(hc) + " m² por chuveiro → ≥ " + ed], jc, "min"); }
if (Bc) { var fd = Infinity; Rc.forEach(function (kd, ld) { Rc.forEach(function (md, nd) { if (nd > ld) fd = Math.min(fd, Math.sqrt((kd.x - md.x) * (kd.x - md.x) + (kd.z - md.z) * (kd.z - md.z))); }); });
if (Rc.length > 1) wa(Oc, "distância mínima entre chuveiros — " + Oc, fd, Bc.num, "m", fd >= Bc.num - q, ["menor distância " + f(fd) + " m ≥ " + f(Bc.num) + " m (7.7.4)"], Bc.fonte, "min"); }
if (Cc) { var gd = Infinity; Rc.forEach(function (kd) { gd = Math.min(gd, ba(Nc, kd)); });
wa(Oc, "distância mínima do chuveiro à parede — " + Oc, gd, Cc.num / o, "m", gd >= Cc.num / o - q, ["menor distância à parede " + f(gd) + " m ≥ " + f(Cc.num / o) + " m (7.7.4)"], Cc.fonte, "min"); }
if (ic != null) { var hd = U(Nc, Lc.obstaculos, la.passoMalha_m), id = 0;
if (hd) hd.lista.forEach(function (kd) { var ld = V(hd, kd), md = Infinity; Rc.forEach(function (nd) { md = Math.min(md, Math.sqrt((nd.x - ld.x) * (nd.x - ld.x) + (nd.z - ld.z) * (nd.z - ld.z))); }); id = Math.max(id, md); });
var jd = ic / Math.SQRT2;
wa(Oc, "ponto do piso mais longe de um chuveiro — " + Oc, id, jd, "m", id <= jd + (hd ? hd.h : 0), ["maior distância horizontal de um ponto do piso ao chuveiro mais próximo " + f(id) + " m ≤ meia diagonal do quadrado de " + f(ic) + " m (" + f(jd) + " m; critério derivado de S, L ≤ " + f(ic) + " m e parede ≤ metade, 7.7.2)"], jc, "max"); }
});
var Ec = ra.consulta(C.duracao, { risco: rb }, "duracao_min", "chuveiros — duração (Tabela 27)"), Fc = Ec.ok ? d(Ec.valor, null) : null;
var Gc = ra.consulta(C.demHid, { risco: rb }, "demanda_lpm", "chuveiros — demanda de hidrantes (Tabela 29)");
db.demanda = { densidade: Hb, area_m2: Zb, vazaoMinima_lpm: Hb * Zb, duracao_min: Fc, demandaHidrantes10897_lpm: Gc.ok ? d(Gc.valor, null) : null, fonte: Ec.fonte || Jb, passos: [] };
var Hc = null;
if (wb === "calculo") Hc = fb(ob, Hb, oc, Cb, Fb, rb, db);
var Ic = [];
if (Fc != null) {
var Jc = Math.max(Hb * Zb, Hc || 0);
Ic.push({ v: Jc * Fc / n, txt: "Q = " + f(Jc) + " L/min" + (Hc ? " (cálculo hidráulico)" : " (densidade × área: mínimo, sem o cálculo da rede)") + " × " + Fc + " min (Tabela 27)" });
}
if (wb === "tabela") {
var Kc = ra.consulta(C.metTab, { risco: rb }, "vazao_lpm", "chuveiros — método por tabela (Tabela 28)");
if (Kc.ok) { Ic.push({ v: d(Kc.valor, 0) * d(Kc.linha.duracao_min, 0) / n, txt: "método por tabela: " + Kc.valor + " L/min (inclui hidrantes) × " + Kc.linha.duracao_min + " min (Tabela 28)" });
db.demanda.pressaoResidual_kpa = d(Kc.linha.pressao_residual_kpa, null); }
gb(ob, vb, Cb, db);
}
if (Ic.length) {
Ic.sort(function (Lc, Mc) { return Mc.v - Lc.v; });
Ma.chuveiros_m3 = Ic[0].v; Ma.fonte.push(db.demanda.fonte);
db.demanda.passos = Ic.map(function (Lc) { return Lc.txt + " = " + f(Lc.v) + " m³"; }).concat(["reserva dos chuveiros = a maior = " + f(Ic[0].v) + " m³"]);
Ma.passos.push("chuveiros (NBR 10897, risco " + rb + "): " + Ic.map(function (Lc) { return f(Lc.v) + " m³"; }).join(" / ") + " → " + f(Ma.chuveiros_m3) + " m³ (a maior)");
if (db.demanda.demandaHidrantes10897_lpm != null) va("hidrantes junto com chuveiros", "reserva dos hidrantes pela IT 17 Tabela 4 somada (IT 18 5.11); a demanda de hidrantes da NBR 10897 Tabela 29 (" + db.demanda.demandaHidrantes10897_lpm + " L/min) fica só como referência — sem soma dupla", "padrao_motor", ua(C.demHid));
}
db.status = "calculado";
}
function fb(ob, pb, qb, rb, sb, tb, ub) {
var vb = ob.rede, wb = h();
if (!vb || !c(vb.trechos).length) {
wa("chuveiros", "cálculo hidráulico dos chuveiros (9.4)", null, null, "kPa", null, ["pendente: rede dos chuveiros não informada (chuveiros.rede: nós com cota, trechos, chuveiros, origem)"], ua(C.hwC));
ra.pendencia("entrada.incendio.chuveiros.rede", "rede de chuveiros não modelada: sem ela não há pressão na origem nem vazão real (a reserva usa densidade × área, que é o mínimo)", "chuveiros — cálculo hidráulico");
return null;
}
if (rb == null || qb == null || sb == null) { wa("chuveiros", "cálculo hidráulico dos chuveiros (9.4)", null, null, "kPa", null, ["pendente: fator K, área por chuveiro ou pressão mínima"], ua(C.hwC)); return null; }
var xb = vb.material || "aco_preto", yb = vb.tipoTubo || J[xb];
var zb = yb ? ra.consulta(C.hwC, { tipo_de_tubo: yb }, "C", "chuveiros — C de Hazen-Williams (Tabela 30)") : null, Ab = zb && zb.ok ? d(zb.valor, null) : null;
if (!yb) ra.pendencia("entrada.incendio.chuveiros.rede.material", "material \"" + xb + "\" sem linha na Tabela 30 da NBR 10897", "chuveiros");
if (Ab == null) return null;
var Bb = vb.nos || {}, Cb = (vb.origem || {}).no, Db = {}, Eb = {}, Fb = {};
c(vb.trechos).forEach(function (_b) { (Db[_b.de] = Db[_b.de] || []).push(_b); (Db[_b.para] = Db[_b.para] || []).push(_b); });
var Gb = {}, Hb = {}, Ib = [Cb], Jb = {}, Kb = []; Jb[Cb] = 1;
while (Ib.length) { var Lb = Ib.shift(); Kb.push(Lb); c(Db[Lb]).forEach(function (_b) { var $b = _b.de === Lb ? _b.para : _b.de; if (Jb[$b]) return; Jb[$b] = 1; Gb[$b] = Lb; Hb[$b] = _b; Ib.push($b); }); }
function Mb(_b) { var $b = 0, ac = _b; while (ac !== Cb && Hb[ac]) { $b += d(Hb[ac].comprimento_m, 0); ac = Gb[ac]; } return ac === Cb ? $b : null; }
var Nb = c(vb.chuveiros).filter(function (_b) { return Mb(_b.no) != null; });
var Ob = ub.nChuveirosArea || 0, Pb = c(ob.areaOperacaoChuveiros);
var Qb = Pb.length ? Nb.filter(function (_b) { return Pb.indexOf(_b.id) >= 0; }) : Nb.slice().sort(function (_b, $b) { return Mb($b.no) - Mb(_b.no); }).slice(0, Ob);
if (!Pb.length) va("chuveiros da área de operação", "os " + Ob + " mais distantes da origem pelo caminho da rede (informe areaOperacaoChuveiros para fixar a área retangular remota, 9.4.4.2)", "padrao_motor");
if (Qb.length < Ob) { wa("chuveiros", "chuveiros na área de operação", Qb.length, Ob, "un", false, ["a rede tem " + Qb.length + " chuveiros ligados; a área de operação pede " + Ob], ua(C.densArea), "min"); }
var Rb = {}; Qb.forEach(function (_b) { Rb[_b.no] = (Rb[_b.no] || 0) + 1; });
var Sb = Math.max(pb * qb, rb * Math.sqrt(sb / l));
var Tb = vb.diametros || Fa(xb, vb.schedule, "chuveiros — DI do tubo de aço") || {};
function Ub(_b, $b) { var ac = d(_b.di_mm, d(Tb[_b.dn], null)); if (ac == null) { Eb[_b.dn] = 1; return null; } var bc = 0; c(_b.conexoes).forEach(function (cc) { var dc = d(cc.leq_m, null); if (dc == null) Fb[cc.tipo || "?"] = 1; else bc += dc; }); return da($b, Ab, ac) * (d(_b.comprimento_m, 0) + bc); }
function Vb(_b) { return d((Bb[_b] || {}).cota, 0); }
function Wb(_b) {
var $b = [];
if (Rb[_b]) for (var ac = 0; ac < Rb[_b]; ac++) $b.push({ Q: Sb, P: Math.pow(Sb / rb, 2) * l, chuveiro: true });
var bc = c(Db[_b]).filter(function (jc) { var kc = jc.de === _b ? jc.para : jc.de; return Gb[kc] === _b; });
for (var cc = 0; cc < bc.length; cc++) {
var dc = bc[cc], ec = dc.de === _b ? dc.para : dc.de, fc = Wb(ec); if (fc === null) return null; if (!fc) continue;
var gc = Ub(dc, fc.Q); if (gc == null) return null;
$b.push({ Q: fc.Q, P: fc.P + gc + wb.mParaKpa(Vb(ec) - Vb(_b)) });
}
if (!$b.length) return false;
var hc = Math.max.apply(null, $b.map(function (jc) { return jc.P; })), ic = 0;
$b.forEach(function (jc) { ic += jc.P > 0 ? jc.Q * Math.sqrt(hc / jc.P) : jc.Q; });
return { Q: ic, P: hc };
}
var Xb = Wb(Cb);
if (Object.keys(Eb).length) ra.pendencia("entrada.incendio.chuveiros.rede.diametros", "diâmetro interno dos tubos DN " + Object.keys(Eb).join(", ") + " não informado", "chuveiros — cálculo hidráulico");
if (Object.keys(Fb).length) ra.pendencia("in.nbr10897.comprimento_equivalente", "comprimento equivalente das conexões (" + Object.keys(Fb).join(", ") + ") — a NBR 10897 não traz a tabela (9.4.3.4): informe o do fabricante", "chuveiros — cálculo hidráulico");
if (!Xb) { wa("chuveiros", "cálculo hidráulico dos chuveiros (9.4)", null, null, "kPa", null, ["pendente: diâmetro interno ou comprimento equivalente (ver pendências)"], ua(C.hwC)); return null; }
ub.hidraulico = { C: Ab, material: xb, chuveirosOperando: Qb.map(function (_b) { return _b.id; }), vazaoChuveiro_lpm: Sb, Q_lpm: Xb.Q, P_origem_kpa: Xb.P,
passos: ["C = " + Ab + " (Tabela 30, " + yb + ")", "J = 605·Q^1,85/(C^1,85·d^4,87)·10^5 kPa/m (9.4.2.1.1); desnível por ρg", "chuveiro mais remoto: Q = " + f(Sb) + " L/min, P = (Q/K)² = " + f(Math.pow(Sb / rb, 2) * l) + " kPa",
"balanceamento nos nós pelo K do ramo, Q·√(P/Pr) (9.4.3.3); pressão TOTAL (a de velocidade não é descontada: lado seguro)", "origem " + Cb + ": Q = " + f(Xb.Q) + " L/min, P = " + f(Xb.P) + " kPa"] };
va("pressão de velocidade (9.4.2.1.2)", r, "padrao_motor", ua(C.hwC));
wa("chuveiros", "cálculo hidráulico dos chuveiros (9.4)", Xb.P, null, "kPa", true, ub.hidraulico.passos, ua(C.hwC));
var Yb = Ga(C.r10, "item", "9.4.4.11", null, "chuveiros — pressão máxima");
if (/^extra/.test(tb) && Yb) wa("chuveiros", "pressão máxima em risco extra", Xb.P, Yb.num, "kPa", Xb.P <= Yb.num, ["pressão na origem " + f(Xb.P) + " kPa ≤ " + f(Yb.num) + " kPa (9.4.4.11)"], Yb.fonte, "max");
var Zb = d((vb.origem || {}).pressaoDisponivel_kpa, null);
if (Zb == null) { wa("chuveiros", "pressão disponível na origem dos chuveiros", null, Xb.P, "kPa", null, ["pendente: informe chuveiros.rede.origem.pressaoDisponivel_kpa (bomba ou reservatório) para " + f(Xb.Q) + " L/min"], ua(C.hwC), "min"); ra.pendencia("entrada.incendio.chuveiros.rede.origem.pressaoDisponivel_kpa", "pressão disponível na origem dos chuveiros não informada (a bomba é especificada pelo ponto Q × P)", "chuveiros — fonte"); }
else wa("chuveiros", "pressão disponível na origem dos chuveiros", Zb, Xb.P, "kPa", Zb >= Xb.P, ["disponível " + f(Zb) + " kPa ≥ exigida " + f(Xb.P) + " kPa com " + f(Xb.Q) + " L/min"], ua(C.hwC), "min");
return Xb.Q;
}
function gb(ob, pb, qb, rb) {
var sb = Ga(C.r10, "item", "9.5.1.1", null, "chuveiros — método por tabela"), tb = Ga(C.r10, "item", "9.5.1.2", "fator K", "chuveiros — método por tabela"), ub = Ga(C.r10, "item", "9.5.2", null, "chuveiros — método por tabela");
var vb = d(ob.areaSistema_m2, null), wb = [];
if (pb === "extra") wb.push("risco extra é sempre por cálculo hidráulico (9.5.1.2)");
if (sb && vb != null && vb > sb.num) wb.push("área do sistema " + f(vb) + " m² > " + f(sb.num) + " m² (9.5.1.1)");
if (sb && vb == null) { ra.pendencia("entrada.incendio.chuveiros.areaSistema_m2", "área do sistema não informada: o método por tabela só vale até o limite da 9.5.1.1", "chuveiros — método por tabela"); }
if (tb && qb != null && qb !== tb.num) wb.push("K " + qb + " ≠ " + tb.num + " (9.5.1.2)");
c(ob.ramais).forEach(function (xb) { if (!/a[cç]o|cobre|inox/i.test(xb.material || "")) wb.push("ramal " + xb.id + " em " + (xb.material || "material não informado") + " (só aço, aço inoxidável ou cobre, 9.5.1.2)"); });
wa("chuveiros", "método por tabela aplicável (9.5.1)", wb.length, 0, "", wb.length === 0, wb.length ? wb : ["risco " + pb + ", área ≤ limite, K e material conferidos"], sb && sb.fonte, "max");
if (wb.length) xa("erro", "método por tabela não se aplica: " + wb.join("; "), [], { texto: "usar o cálculo hidráulico (chuveiros.metodo = \"calculo\")" });
c(ob.ramais).forEach(function (xb) {
var yb = pb === "leve" ? (xb.acimaAbaixoForro ? C.tubLeveForro : C.tubLeve) : (xb.acimaAbaixoForro ? C.tubOrdForro : (xb.espacamentoMaior ? C.tubOrdEsp : C.tubOrd));
var zb = ra.linhas(yb, null, "chuveiros — tubos por tabela"), Ab = /cobre/i.test(xb.material || "") ? "cobre" : "aco";
var Bb = zb && zb.filter(function (Gb) { return d(Gb.dn, null) === d(xb.dn, null); })[0];
if (!Bb && yb === C.tubOrdEsp) { zb = ra.linhas(C.tubOrd, null, "chuveiros — tubos por tabela"); Bb = zb && zb.filter(function (Gb) { return d(Gb.dn, null) === d(xb.dn, null); })[0]; }
var Cb = Bb ? d(Bb[Ab], null) : null, Db = d(xb.chuveiros, 0);
if (Cb == null) { wa(xb.id, "chuveiros por DN — " + xb.id, Db, null, "un", null, ["pendente: DN " + xb.dn + " sem limite na tabela"], ua(yb)); return; }
var Eb = Db <= Cb; rb.ramais.push({ id: xb.id, dn: xb.dn, chuveiros: Db, max: Cb, ok: Eb });
wa(xb.id, "chuveiros por DN — " + xb.id, Db, Cb, "un", Eb, ["DN " + xb.dn + " (" + Ab + "): até " + Cb + " chuveiros (" + (ua(yb) || {}).tabela + "); a jusante " + Db], ua(yb), "max");
if (!Eb) { var Fb = zb.filter(function (Gb) { var Hb = d(Gb[Ab], null); return Hb != null && Hb >= Db; })[0];
xa("erro", "ramal " + xb.id + " DN " + xb.dn + " com " + Db + " chuveiros (máx. " + Cb + ")", [xb.id], { texto: Fb ? "trocar para DN " + Fb.dn : "dividir o ramal", ops: Fb ? [{ op: "instAlterar", id: xb.id, dn: d(Fb.dn, 0) }] : [] }); }
if (ub && d(xb.porLado, null) != null) wa(xb.id, "chuveiros por lado da subgeral — " + xb.id, d(xb.porLado, 0), ub.num, "un", d(xb.porLado, 0) <= ub.num, ["≤ " + ub.num + " por lado (9.5.2)"], ub.fonte, "max");
});
}
var hb = db.exigido === true ? Ga(C.r18, "item_IT18", "5.11", null, "reserva — hidrantes e chuveiros") : null;
var ib = [Ma.hidrantes_m3, db.exigido === true ? Ma.chuveiros_m3 : 0];
if (La.exigido === null || ib.some(function (ob) { return ob == null; })) {
Ma.status = "pendente";
wa("reserva", "reserva técnica de incêndio", null, null, "m³", null, Ma.passos.concat(["pendente: " + (La.exigido === null ? "exigência de hidrantes não determinada" : (Ma.hidrantes_m3 == null ? "reserva dos hidrantes" : "reserva dos chuveiros"))]), Ma.fonte[0] || ua(C.ri));
} else {
Ma.chuveiros_m3 = db.exigido === true ? Ma.chuveiros_m3 : 0;
Ma.total_m3 = Ma.hidrantes_m3 + Ma.chuveiros_m3; Ma.total_L = Ma.total_m3 * n; Ma.status = "ok";
if (db.exigido === true) Ma.passos.push("hidrantes + chuveiros somados" + (hb ? " (IT 18 5.11: " + hb.valor + ")" : "") + " = " + f(Ma.total_m3) + " m³");
Ma.passos.push("reserva técnica de incêndio = " + f(Ma.total_m3) + " m³ = " + f(Ma.total_L) + " L (somada à reservação da água fria pelo orquestrador)");
}
if (La.exigido === true && La.tipo != null) jb();
function jb() {
var ob = La.requisitos13714 = [], pb = Ma.hidrantes_m3;
function qb(Pb, Qb, Rb) { ob.push({ item: "NBR 13714 " + Pb, texto: Qb, valor: Rb == null ? null : Rb, fonte: ua(C.r13, Pb) }); }
var rb = Ba("A.1.3", null, "reservatório"), sb = Ba("A.1.8", null, "reservatório");
if (rb) qb("A.1.3", "reservatório em 2 células interligadas, cada uma com ≥ " + f(rb.num) + " % da reserva" + (pb != null ? " (≥ " + f(pb * rb.num / p) + " m³ cada)" : ""), pb != null ? pb * rb.num / p : null);
if (sb && pb != null) qb("A.1.8", "reposição recomendada " + f(sb.num) + " L/min por m³ → " + f(pb * sb.num) + " L/min", pb * sb.num);
var tb = (la.rede || {}).origem || {};
if (rb && tb.celulas != null) wa("reservatorio", "reservatório em células (limpeza sem esvaziar)", d(tb.celulas, 0), 2, "células", d(tb.celulas, 0) >= 2, ["NBR 13714 A.1.3: manter ≥ " + f(rb.num) + " % da reserva na limpeza → 2 células interligadas"], rb.fonte, "min");
if (sb && pb != null && tb.reposicao_lpm != null) wa("reservatorio", "reposição da reserva", d(tb.reposicao_lpm, 0), pb * sb.num, "L/min", d(tb.reposicao_lpm, 0) >= pb * sb.num, ["recomendada " + f(sb.num) + " L/min × " + f(pb) + " m³ = " + f(pb * sb.num) + " L/min (NBR 13714 A.1.8)"], sb.fonte, "min");
var ub = Ba("5.7.6.3", "espaçamento"), vb = Ba("5.7.6.3", "massa"), wb = Ba("5.7.6.3", "parcela fixa");
if (ub && vb && wb) qb("5.7.6.3", "suportes metálicos rígidos a cada ≤ " + f(ub.num) + " m; cada fixação resiste a " + f(vb.num) + " × a massa do tubo cheio + " + f(wb.num) + " kg", ub.num);
var xb = Ba("4.2.1"), yb = Ba("4.2.3", "caixa"), zb = Ba("4.2.4");
if (xb && yb && zb) qb("4.2", "recalque: prolongamento com o DN da principal (DN " + xb.valor + "); no passeio, caixa " + yb.valor + " m; na fachada/muro a " + zb.valor + " m do piso" + (za ? "" : " — em MG o engate DN 65 e a caixa seguem a IT 17 5.3"), null);
var Ab = Ba("B.1.9"), Bb = Ba("B.2.18");
if (La.bomba) {
if (Ab) qb("B.1.9", "bomba em pleno regime em cerca de " + f(Ab.num) + " s", Ab.num);
if (Bb) qb("B.2.18", "recirculação por tubo ou orifício de " + f(Bb.num) + " mm", Bb.num);
if (tb.motor === "combustao") { var Cb = Ba("B.3.6", "tanque"), Db = Ba("B.3.6", "bacia"), Eb = Ba("B.3.2"); if (Cb && Db) qb("B.3", "motor a combustão: " + (Eb ? f(Eb.num) + " h a plena carga; " : "") + "tanque ≥ " + f(Cb.num) + " × o tempo de funcionamento; bacia ≥ " + f(Db.num) + " × o tanque", null); }
}
var Fb = Ba("C.1.2", "fator"), Gb = Ba("C.1.2", "mínima"), Hb = Ba("C.1.2", "duração");
if (Fb && Gb && Hb) { var Ib = La.trechos.length ? h().mParaKpa(Math.max.apply(null, La.trechos.map(function (Pb) { return Pb.pressaoMontante_mca || 0; }).concat([La.bomba && La.bomba.AMT_m || 0]))) : null;
var Jb = Ib != null ? Math.max(Fb.num * Ib, Gb.num) : Gb.num;
qb("C.1.2", "ensaio de estanqueidade a " + f(Jb) + " kPa (" + f(Fb.num) + " × a pressão máxima de trabalho ou " + f(Gb.num) + " kPa, o maior) por " + f(Hb.num) + " h, sem vazamento", Jb); }
var Kb = Ba("C.2"), Lb = Ba("C.3.1");
if (Kb && Lb) qb("C.2/C.3", "vistoria a cada ≤ " + f(Kb.num) + " meses; plano de manutenção com ciclo ≤ " + f(Lb.num) + " ano", null);
var Mb = (la.rede || {}).material;
if (/pvc|cpvc|ppr|plastic/i.test(String(Mb || ""))) {
var Nb = Ba("5.7.6.4"), Ob = (la.rede || {}).enterradaForaProjecao;
wa("rede", "tubulação termoplástica só enterrada e fora da projeção", Ob === true ? "sim" : (Ob === false ? "não" : null), "sim", "", Ob === true ? true : (Ob === false ? false : null),
[Ob == null ? "pendente: declare rede.enterradaForaProjecao (NBR 13714 5.7.6.4 / IT 17 5.16.11)" : "rede de " + Mb + (Ob ? "" : " NÃO") + " enterrada fora da projeção"], Nb && Nb.fonte);
if (Ob == null) ra.pendencia("entrada.incendio.rede.enterradaForaProjecao", "rede termoplástica: só é admitida enterrada e fora da projeção da edificação", "hidrantes — material");
else if (!Ob) xa("erro", "tubulação termoplástica fora das condições (só enterrada e fora da projeção)", [], { texto: "trocar por aço/cobre nos trechos aparentes ou dentro da projeção" });
}
}
(function () {
if (La.exigido !== true) return;
var ob = g().tabela(C.hw), pb = g().tabela(C.n13hw), qb = g().tabela(C.poco), rb = g().tabela(C.n13poco), sb = [];
if (ob && pb) { if (ob.linhas.length !== pb.linhas.length) sb.push("C: " + ob.linhas.length + " × " + pb.linhas.length + " linhas"); else ob.linhas.forEach(function (tb, ub) { if (d(tb.C, null) !== d(pb.linhas[ub].C, null)) sb.push("C de " + tb.tipo_de_tubo + ": " + tb.C + " (IT 17) × " + pb.linhas[ub].C + " (13714)"); }); }
if (qb && rb) qb.linhas.forEach(function (tb) { var ub = rb.linhas.filter(function (vb) { return d(vb.dn_tubo_succao_mm, null) === d(tb.dn_tubo_succao_mm, null); })[0]; if (!ub || d(ub.dimensao_A_mm, null) !== d(tb.dimensao_A_mm, null) || d(ub.dimensao_B_mm, null) !== d(tb.dimensao_B_mm, null)) sb.push("poço DN " + tb.dn_tubo_succao_mm); });
if (sb.length) xa("aviso", "IT 17 × NBR 13714 divergem: " + sb.join("; ") + (za ? " — vale a 13714 (regra escolhida)" : " — em MG vale a IT 17"), [], { texto: "conferir as duas tabelas no texto" });
else va("conferência IT 17 × NBR 13714", "Hazen-Williams: a forma da IT 17 5.8.10 b (J m/m, ×10^4) é a da 13714 5.3.8 (J kPa/m, ×10^5) com 1 mca = 10 kPa; Tabela 1 da IT 17 = Tabela 3 da 13714 (" + (ob ? ob.linhas.length : 0) + " C iguais); poço de sucção B.1 = A.1", "norma", ua(C.n13hw));
})();
if (Aa.length) sa.premissas.push({ item: "NBR 13714 × IT 17 (MG: vale a IT)", valor: Aa.join(" | "), origem: "norma", fonte: ua(C.r13) });
if (sa.ops.length && !sa.aplicavel) xa("info", sa.ops.length + " operação(ões) de incêndio para o modelo (hidrantes, extintores, chuveiros, DN): o biminst desta instalação não tem o sistema \"incendio\"", [],
{ texto: "aplicar o patch de " + sa.patch + " para as ops entrarem no modelo" });
var kb = sa.verificacoes.filter(function (ob) { return ob.fonte && ob.fonte.tipo === "secundaria"; }).length;
if (kb) xa("aviso", kb + " verificação(ões) de incêndio com fonte SECUNDÁRIA (manual Tigre / artigo): conferir na NBR 10897 antes de assinar", [], { texto: "consultar a NBR 10897 (convênio Confea) e trocar a fonte" });
xa("info", "ITs 16 e 17 citam os Decretos 44.746/2008 e 44.270/2006, revogados pelo Decreto 47.998/2020 (vigente); a IT 16 cita a NBR 12693:2013 e a vigente é a 2021 — o memorial declara",
[], { texto: "manter a declaração no memorial; conferir decreto posterior antes de emitir o PSCIP (in.decreto.alteracoes_recentes)" });
sa.pendencias = pa;
sa.normas = oa.normas();
var lb = sa.verificacoes.filter(function (ob) { return ob.status === "reprovado"; }).length, mb = sa.verificacoes.filter(function (ob) { return ob.status === "pendente"; }).length;
var nb = sa.avisos.filter(function (ob) { return ob.gravidade === "erro"; }).length;
sa.status = lb || nb ? "reprovado" : (mb || pa.length || Ha.status !== "ok" ? "pendente" : "ok");
sa.ok = sa.status === "ok" && !sa.fixture;
sa.resumo = { exigencias: D.reduce(function (ob, pb) { ob[pb] = Ha.medidas[pb].exigido; return ob; }, {}), tipoSistema: La.tipo, reserva_m3: Ma.total_m3,
hidrantes: La.pontos.length, extintores: bb.porPavimento.reduce(function (ob, pb) { return ob + pb.total; }, 0), chuveiros: db.pontos.length,
reprovadas: lb, pendentes: mb + pa.length, erros: nb };
return sa;
}
function ja(la, ma, na) {
if (!la || !la.incendio) return la;
var oa = ia(la.incendio, ma), pa = oa.reserva, qa = la, ra = [];
function sa(xa, ya, za) { oa.avisos.push({ id: "in-" + oa.avisos.length, sistema: B, gravidade: xa, texto: ya, elementos: [], corrigir: za }); oa.problemas.push({ texto: ya, elementos: [], acao: za }); }
if (pa && pa.total_L != null) {
var ta = la.programa, ua = ta ? d(ta.reservaIncendio_L, null) : null;
if (!ta)
sa("aviso", "reserva técnica de incêndio de " + pa.total_L + " L calculada, mas NÃO somada à reservação: a entrada não tem programa de necessidades", { texto: "informar o programa (ou somar " + pa.total_L + " L ao reservatório à mão)" });
else if (ua == null) {
qa = {}; Object.keys(la).forEach(function (xa) { qa[xa] = la[xa]; });
qa.programa = {}; Object.keys(ta).forEach(function (xa) { qa.programa[xa] = ta[xa]; });
qa.programa.reservaIncendio_L = pa.total_L;
qa.programa.reservaIncendioOrigem = "calculada pela IT 17 (reserva técnica de incêndio)";
ra.push({ item: "reserva de incêndio somada à reservação", valor: pa.total_L + " L (" + pa.passos.join("; ") + ")", origem: "norma", fonte: pa.fonte[0] || null });
} else {
var va = ua >= pa.total_L;
var wa = { id: "in-v" + oa.verificacoes.length, sistema: B, alvo: "reserva", nome: "reserva de incêndio informada ≥ calculada", valor: ua, limite: pa.total_L, unidade: "L",
eta: ua > 0 ? pa.total_L / ua : null, ok: va, status: va ? "ok" : "reprovado",
passos: ["informada no programa: " + ua + " L; calculada: " + pa.total_L + " L (" + pa.passos.join("; ") + ")"], fonte: pa.fonte[0] || null };
oa.verificacoes.push(wa);
if (!va) { sa("erro", "reserva de incêndio informada (" + ua + " L) menor que a exigida pela IT 17 (" + pa.total_L + " L)", { texto: "usar " + pa.total_L + " L (programa.reservaIncendio_L)" });
oa.status = "reprovado"; oa.ok = false; if (oa.resumo) { oa.resumo.reprovadas++; oa.resumo.erros++; } }
else ra.push({ item: "reserva de incêndio informada", valor: ua + " L ≥ " + pa.total_L + " L calculados", origem: "entrada", fonte: pa.fonte[0] || null });
}
}
ra.forEach(function (xa) { oa.premissas.push(xa); });
if (na) {
na.sistemas = na.sistemas || {};
na.sistemas.incendio = oa;
oa.verificacoes.forEach(function (xa) { na.verificacoes.push(xa); });
oa.avisos.forEach(function (xa) { na.avisos.push(xa); });
oa.premissas.forEach(function (xa) { if (!na.premissas.some(function (ya) { return ya.item === xa.item; })) na.premissas.push(xa); });
}
return qa;
}
var ka = { VERSAO: 1, SISTEMA: B, calcular: ia, gancho: ja,
jHW: ca, velocidade: fa, kEsguicho: ga, numBR: L, faixaAltura: N, faixaArea: O,
clausulasRI: P, capacidade: Q, areaCobertura: $, numeroNaArea: aa, jNBR10897: da, pressaoVelocidade: ea, malha: U, caminhos: Y, cobertura: Z, propor: _, TUBO_HW: F };
a.HidInc = ka;
if (typeof module !== "undefined" && module.exports) module.exports = ka;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
