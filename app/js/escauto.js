/*RA:e7dfa87879160e4f1f3a57d8a1385008:eadf4dccd626e790daa7424f150f71c8*/
(function (a) {
"use strict";
function b(ga, ha) { if (a[ga]) return a[ga]; if (typeof require === "function") { try { return require(ha); } catch (ia) {} } return null; }
function c() { return b("BimArq", "./bimarq.js"); }
function d() { return b("BimEstrut", "./bimestrut.js"); }
function e() { return b("EscadaFormas", "./escadaformas.js"); }
function f() { return b("IncRegras", "./incregras.js"); }
function g(ga) { return Array.isArray(ga) ? ga : []; }
function h(ga, ha) { var ia = Number(ga); return ga != null && ga !== "" && typeof ga !== "boolean" && isFinite(ia) ? ia : ha; }
function i(ga) { return Math.round(ga * 1e4) / 1e4; }
function j(ga) { return (Math.round(ga * 100) / 100).toFixed(2).replace(".", ","); }
function k(ga) { return (Math.round(ga * 10) / 10).toFixed(1).replace(".", ","); }
function l(ga) { var ha = (Math.round(ga * 1000) / 1000).toFixed(3).replace(".", ","); return ha.replace(/0$/, ""); }
function m(ga, ha) { return Math.sqrt(ga * ga + ha * ha); }
var n = "NBR 9050:2020 ", o = "IT 08 CBMMG ";
var p = {
espelho: { v: [0.16, 0.18], f: n + "6.8.2 e " + o + "5.7.3.1 a" }, piso: { v: [0.28, 0.32], f: n + "6.8.2" }, soma: { v: [0.63, 0.64], f: o + "5.7.3.1 b (a NBR 9050 aceita até 0,65 m)" },
patamarH: { v: 3.20, f: n + "6.8.7" }, patamarC: { v: 1.20, f: n + "6.8.8" }, larguraAcs: { v: 1.20, f: n + "6.8.3" }, larguraUni: { v: 0.80, f: o + "5.7.5.1 b (acesso restrito)" }, larguraSaida: { v: 1.10, f: o + "5.4" }, entreLances: { v: 0.10, f: o + "5.7.2.1 c" },
corrimao: { v: [0.92, 0.70], f: n + "6.9.3.2" }, prolonga: { v: 0.30, f: n + "6.9.3.2" }, secao: { v: [0.038, 0.045], f: o + "5.8.2.3 (38 a 60 mm) e " + n + "4.6.5 (30 a 45 mm)" }, afasta: { v: 0.04, f: o + "5.8.2.4 e " + n + "4.6.5" },
guarda: { v: 1.10, f: "NBR 14718 (1,10 m), maior que os 1,05 m da " + o + "5.8.1.2" }, guardaExt: { v: 1.30, f: o + "5.8.1.3" }, vaoLuz: { v: 0.11, f: "NBR 14718 4.4.2.1" }, desnivelGuarda: { v: 0.19, f: o + "5.8.1.1" },
cabeca: { v: 2.10, f: "critério RA" }, tatilEscada: { v: 0.25, f: "NBR 16537 6.4" }, tatilRampa: { v: [0.25, 0.60], f: "NBR 16537 6.4.4" }, minDegraus: { v: 3, f: o + "5.7.3.2" }, estreitoSaida: { v: 0.15, f: o + "5.7.3.1 c" }, estreitoUni: { v: 0.07, f: o + "5.7.5.1 f" },
espelhoVazado: { f: n + "6.7.1" }, raio: { v: 3.00, f: n + "6.6.2.4" }, guia: { v: 0.05, f: n + "6.6.2.8 e 6.6.3" }, transv: { v: [0.02, 0.03], f: n + "6.6.2.3" }, rampaL: { v: 1.20, f: n + "6.6.2.5" }, rampaP: { v: 1.20, f: n + "6.6.4" }
};
var q = "Só como acesso restrito: até 20 pessoas e 3,70 m de altura (IT 08, 5.7.5.1).";
var r = [
{ id: "reta", nome: "Reta", tipo: "escada", forma: "reta", rota: true, grupo: "Escadas de lance reto" },
{ id: "reta-patamar", nome: "Reta com patamar", tipo: "escada", forma: "retaP", rota: true, grupo: "Escadas de lance reto" },
{ id: "l", nome: "Em L", tipo: "escada", forma: "L", rota: true, grupo: "Escadas de lance reto" },
{ id: "u", nome: "Em U", tipo: "escada", forma: "U", vao: 0.10, rota: true, grupo: "Escadas de lance reto" },
{ id: "u-vao", nome: "Em U com vão central", tipo: "escada", forma: "U", vao: 0.60, rota: true, grupo: "Escadas de lance reto" },
{ id: "tres", nome: "Três lances", tipo: "escada", forma: "tres", rota: true, grupo: "Escadas de lance reto" },
{ id: "leque", nome: "Em L com leque", tipo: "escada", forma: "leque", rota: false, estreito: 0.07, saida: q, grupo: "Escadas curvas" },
{ id: "caracol", nome: "Caracol", tipo: "escada", forma: "caracol", rota: false, estreito: 0.07, largura: 0.80, material: "aco", saida: q, grupo: "Escadas curvas" },
{ id: "helicoidal", nome: "Helicoidal", tipo: "escada", forma: "helicoidal", rota: false, estreito: 0.15, saida: "Serve de saída não enclausurada até 12 m de altura, com largura de 1,10 a 1,65 m, menos em F-3 (IT 08, 5.7.7.3).", grupo: "Escadas curvas" },
{ id: "enclausurada", nome: "Enclausurada (EP)", tipo: "escada", forma: "U", vao: 0.10, rota: true, caixa: "EP", grupo: "Escadas de emergência" },
{ id: "fumaca", nome: "À prova de fumaça (PF)", tipo: "escada", forma: "U", vao: 0.10, rota: true, caixa: "PF", grupo: "Escadas de emergência" },
{ id: "externa", nome: "Externa aberta", tipo: "escada", forma: "U", vao: 0.10, rota: true, externa: true, material: "aco", grupo: "Escadas de emergência" },
{ id: "premoldada", nome: "Pré-moldada em U", tipo: "escada", forma: "U", vao: 0.10, rota: true, premoldada: true, grupo: "Escadas de lance reto" },
{ id: "marinheiro", nome: "Marinheiro", tipo: "comando", comando: "met-ac-marinheiro", rota: false, saida: "Acesso técnico (NR-12). Não conta como saída.", grupo: "Acesso técnico" },
{ id: "rampa-reta", nome: "Rampa reta", tipo: "rampa", forma: "reta", rota: true, grupo: "Rampas" },
{ id: "rampa-l", nome: "Rampa em L", tipo: "rampa", forma: "L", rota: true, grupo: "Rampas" },
{ id: "rampa-u", nome: "Rampa em U", tipo: "rampa", forma: "U", vao: 0.10, rota: true, grupo: "Rampas" },
{ id: "rampa-curva", nome: "Rampa em curva", tipo: "rampa", forma: "curva", raio: 3, rota: true, grupo: "Rampas" },
{ id: "rampa-acesso", nome: "Rampa de acesso à edificação", tipo: "rampa", forma: "reta", largura: 1.50, externa: true, rota: true, grupo: "Rampas" },
{ id: "rampa-soleira", nome: "Rampa de soleira (até 7,5 cm)", tipo: "rampa", forma: "reta", soleira: true, rota: true, grupo: "Rampas" },
{ id: "rampa-metalica", nome: "Rampa metálica removível", tipo: "rampa", forma: "reta", material: "aco", rota: true, grupo: "Rampas" },
{ id: "rampa-calcada", nome: "Rebaixo de calçada", tipo: "familia", famId: "acs-rebaixo", tipoId: "150", rota: true, grupo: "Rampas" }
];
function s(ga) { return r.filter(function (ha) { return ha.id === ga; })[0] || null; }
function t(ga, ha) { return e().degraus(ga, ha); }
function u(ga, ha) { var ia = false, ja, ka, la, ma; for (ja = 0, ka = ha.length - 1; ja < ha.length; ka = ja++) { la = ha[ja]; ma = ha[ka]; if (((la[1] > ga[1]) !== (ma[1] > ga[1])) && (ga[0] < (ma[0] - la[0]) * (ga[1] - la[1]) / (ma[1] - la[1]) + la[0])) ia = !ia; } return ia; }
function v(ga, ha, ia) { return (ha[0] - ga[0]) * (ia[1] - ga[1]) - (ha[1] - ga[1]) * (ia[0] - ga[0]); }
function w(ga, ha, ia, ja) { return v(ga, ha, ia) * v(ga, ha, ja) < -1e-12 && v(ia, ja, ga) * v(ia, ja, ha) < -1e-12; }
function x(ga, ha) { var ia, ja; if (ga.some(function (ka) { return u(ka, ha); }) || ha.some(function (ka) { return u(ka, ga); })) return true; for (ia = 0; ia < ga.length; ia++) for (ja = 0; ja < ha.length; ja++) if (w(ga[ia], ga[(ia + 1) % ga.length], ha[ja], ha[(ja + 1) % ha.length])) return true; return u(y(ga), ha) || u(y(ha), ga); }
function y(ga) { var ha = 0, ia = 0; ga.forEach(function (ja) { ha += ja[0]; ia += ja[1]; }); return [ha / ga.length, ia / ga.length]; }
function z(ga, ha) { var ia = y(ga); return ga.map(function (ja) { var ka = m(ja[0] - ia[0], ja[1] - ia[1]) || 1, la = Math.max(0, ka - ha) / ka; return [ia[0] + (ja[0] - ia[0]) * la, ia[1] + (ja[1] - ia[1]) * la]; }); }
function A(ga) { var ha = Math.cos(h(ga.rotY, 0)), ia = Math.sin(h(ga.rotY, 0)), ja = h(ga.comprimento, 0) / 2, ka = h(ga.espessura, 0) / 2; return [[-ja, -ka], [ja, -ka], [ja, ka], [-ja, ka]].map(function (la) { return [h(ga.cx, 0) + la[0] * ha + la[1] * ia, h(ga.cz, 0) - la[0] * ia + la[1] * ha]; }); }
function B(ga) { return h(ga.cy, 0) - h(ga.altura, 0) / 2; }
function C(ga) { return h(ga.cy, 0) + h(ga.altura, 0) / 2; }
function D(ga, ha, ia) { var ja = ia[0] - ha[0], ka = ia[1] - ha[1], la = ja * ja + ka * ka, ma = la ? Math.max(0, Math.min(1, ((ga[0] - ha[0]) * ja + (ga[1] - ha[1]) * ka) / la)) : 0; return m(ga[0] - ha[0] - ma * ja, ga[1] - ha[1] - ma * ka); }
function E(ga, ha) { if (u(ga, ha)) return 0; var ia = Infinity, ja; for (ja = 0; ja < ha.length; ja++) ia = Math.min(ia, D(ga, ha[ja], ha[(ja + 1) % ha.length])); return ia; }
function F(ga, ha, ia, ja, ka) {
var la = null; g(ga && ga.caixas).forEach(function (ma) { if (!ma || ma.tipo !== "laje") return; var na = ma.contorno ? ma.contorno.map(function (pa) { return [pa.x, pa.z]; }) : A(ma), oa = C(ma); if (Math.abs(oa - ja) > 0.20 || ka != null && oa < ka || !u([ha, ia], na)) return; if (la == null || oa > la) la = oa; });
return la == null ? { y: ja, lido: false } : { y: i(la), lido: true };
}
function G(ga, ha, ia) {
var ja = ha.map(function (na) { return [na.x, na.z]; }), ka = ia, la = false, ma = null;
g(ga && ga.caixas).forEach(function (na) { if (!na || na.tipo !== "laje" || C(na) > ia + 0.06 || C(na) < ia - 0.8) return; var oa = na.contorno ? na.contorno.map(function (pa) { return [pa.x, pa.z]; }) : A(na); if (x(ja, oa)) { la = true; ka = Math.min(ka, B(na)); } });
g(ga && ga.forros).forEach(function (na) { var oa = g(na && na.contorno).map(function (pa) { return Array.isArray(pa) ? pa : [pa.x, pa.z]; }); if (oa.length > 2 && h(na.cota, 0) < ia && h(na.cota, 0) > ia - 1.0 && x(ja, oa)) ma = na; });
return { esp: la ? i(ia - ka) : null, forro: ma };
}
function H(ga) {
var ha = ga.escada || ga.rampa, ia = [], ja = !!ga.rampa;
g(ha.lances).forEach(function (ka) {
if (ka.curvo) { var la = ha.calc, ma = la.ex, na = la.ey, oa = [], pa, qa = 10, ra = function (wa, xa) { return [la.centro.x + wa * (Math.cos(xa) * ma[0] + Math.sin(xa) * na[0]), la.centro.z + wa * (Math.cos(xa) * ma[1] + Math.sin(xa) * na[1])]; }; for (pa = 0; pa <= qa; pa++) oa.push(ra(la.raio + ka.largura, ka.a0 + ka.da * pa / qa)); for (pa = qa; pa >= 0; pa--) oa.push(ra(la.raio, ka.a0 + ka.da * pa / qa)); ia.push(oa); return; }
var sa = [Math.cos(ka.ang), Math.sin(ka.ang)], ta = [-sa[1], sa[0]], ua = ka.largura / 2, va = ja ? h(ha.calc.comprimentoSegmento, 0) : (ka.k - 1) * ha.calc.p;
ia.push([[0, -ua], [va, -ua], [va, ua], [0, ua]].map(function (wa) { return [ka.x + wa[0] * sa[0] + wa[1] * ta[0], ka.z + wa[0] * sa[1] + wa[1] * ta[1]]; }));
});
g(ha.prismas).forEach(function (ka) { if (ka.papel === "patamar" || ka.papel === "degrau" || ka.papel === "coluna") ia.push(ka.pts.map(function (la) { return [la.x, la.z]; })); });
if (ha.patamar) ia.push(ha.patamar.pts.map(function (ka) { return [ka.x, ka.z]; }));
g(ha.patamares).forEach(function (ka) { ia.push(ka.pts.map(function (la) { return [la.x, la.z]; })); });
return ia;
}
function I(ga) { return e().pontas(ga); }
function J(ga, ha, ia, ja) { var ka = [-ga.dz, ga.dx]; return [[ha, -ja / 2], [ia, -ja / 2], [ia, ja / 2], [ha, ja / 2]].map(function (la) { return [ga.x + la[0] * ga.dx + la[1] * ka[0], ga.z + la[0] * ga.dz + la[1] * ka[1]]; }); }
function K(ga, ha, ia) {
var ja = (ha.escada || ha.rampa).par, ka = ja.base, la = ka + ja.desnivel, ma = ja.largura, na = I(ha), oa = H(ha), pa = [], qa = 1.20;
var ra = oa.map(function (ta) { return { P: z(ta, 0.012), a: ka + 0.05, b: la - 0.35, nome: ha.rampa ? "a rampa" : "a escada" }; });
ra.push({ P: z(J(na.ini, -qa, 0, ma), 0.012), a: ka + 0.05, b: ka + 2, nome: "a saída" }, { P: z(J(na.fim, 0, qa, ma), 0.012), a: la + 0.05, b: la + 2, nome: "a chegada" });
g(ia && ia.zonas).forEach(function (ta) { ra.push(ta); });
var sa = [na.ini.x, na.ini.z];
g(ga && ga.caixas).forEach(function (ta) {
if (!ta || (ta.tipo !== "parede" && ta.tipo !== "pilar") || (ia && ia.ignorar && ia.ignorar[ta.id])) return; var ua = A(ta), va = B(ta), wa = C(ta), xa = 0, ya = null;
ra.forEach(function (za) {
if (wa < za.a || va > za.b) return; if (!x(za.P, ua)) return;
var Aa = Math.cos(h(ta.rotY, 0)), Ba = Math.sin(h(ta.rotY, 0)), Ca = [Ba, Aa], Da = (sa[0] - ta.cx) * Ca[0] + (sa[1] - ta.cz) * Ca[1], Ea = Da >= 0 ? 1 : -1, Fa = h(ta.espessura, 0) / 2, Ga = 0;
za.P.forEach(function (Ha) { var Ia = ((Ha[0] - ta.cx) * Ca[0] + (Ha[1] - ta.cz) * Ca[1]) * Ea; Ga = Math.max(Ga, Fa - Ia); });
if (Ga > xa) { xa = Ga; ya = za.nome; }
});
if (xa > 0.005) pa.push({ id: ta.id, tipo: ta.tipo, m: i(xa + 0.012), onde: ya, texto: "Faltam " + j(xa + 0.012) + " m para " + ya + " passar " + (ta.tipo === "parede" ? "da parede " : "do pilar ") + ta.id });
});
return pa.sort(function (ta, ua) { return ua.m - ta.m; });
}
function L(ga, ha, ia, ja, ka) {
var la = ga.estado, ma = h(ga.largura, h(ha.largura, 1.20)), na = ga._base, oa = ga._topo;
if (ha.tipo === "rampa") {
var pa = h(ga.inclinacao, null), qa = oa - na; if (pa == null) pa = ha.soleira && qa <= 0.075 + 1e-9 && ga.reforma ? 12.5 : 8.33;
if (ha.forma === "curva" && ga.inclinacao == null) { var ra = Math.max(3, h(ga.raio, ha.raio)); pa = Math.floor(8.33 * ra / (ra + ma / 2) * 100) / 100; }
var sa = d().rampa({ x: ia, z: ja, ang: ga.ang, base: na, desnivel: i(qa), largura: ma, inclinacao: pa, patamar: Math.max(1.20, h(ga.patamar, 1.50)), espessura: ha.material === "aco" ? 0.06 : 0.12, forma: ha.forma, giro: ka, vao: ha.vao, raio: h(ga.raio, ha.raio), material: ga.material || ha.material, reforma: ga.reforma, modelo: ha.id, nivelId: ga.nivelId });
if (!sa) { var ta = d().rampaCalc(qa, { inclinacao: pa, reforma: ga.reforma, largura: ma }); return { ok: false, motivo: ta.motivo || "A rampa não fecha com essas medidas." }; }
return { ok: true, c: sa };
}
var ua = t(oa - na, { n: ga.n }); if (!ua.ok) return { ok: false, motivo: ua.motivo };
var va = ga.material || ha.material || "concreto", wa = { x: ia, z: ja, ang: ga.ang, base: na, desnivel: i(oa - na), n: ua.n, piso: ua.p, pmin: Math.min(ua.p, 0.28), emax: 0.18, largura: ma, larguraMin: ha.rota ? 1.20 : 0.80, autoNorma: !ga.n, forma: ha.forma, giro: ka, vao: h(ga.vao, ha.vao), estreito: h(ga.estreito, ha.estreito), espessura: h(ga.espessura, 0.12), material: va, modelo: ha.id, raio: ga.raio, coluna: ga.coluna, k1: ga.k1, abrirLaje: ga.semVao ? null : { esp: h(ga._esp, 0.15), folga: 0.02 }, faixa: 0.03 };
var xa = c().escada(wa); if (!xa) return { ok: false, motivo: "Com " + ua.n + " espelhos este modelo não fecha: são degraus demais no trecho em curva ou de menos por lance. Escolha outro modelo." };
return { ok: true, c: xa };
}
function M(ga, ha) {
if (ga.nivelId == null) return ha; ha.nivelId = String(ga.nivelId); if (!ha.escada || ga.nivelTopoId == null) return ha; var ia = ha.escada.par;
ha.v = 2; ha.nivelBase = ha.nivelId; ha.deslocBase = i(ia.base - h(ga.base, 0)); ha.restricaoSuperior = String(ga.nivelTopoId); ha.deslocSuperior = i(ia.base + ia.desnivel - h(ga.topo, 0)); ha.alturaNaoConectada = i(ia.desnivel); return ha;
}
function N(ga, ha, ia, ja, ka) {
var la = c(), ma = ia.escada || ia.rampa, na = ma.caminhos, oa = Object.keys(na), pa = [], qa = ga.estado, ra = ma.par.largura, sa = ha.externa ? p.guardaExt.v : p.guarda.v, ta = { guarda: 0, corrimao: 0 }, ua = ma.par.base, va = ua + ma.par.desnivel;
var wa = g(qa && qa.caixas).filter(function (ya) { return ya && ya.tipo === "parede"; }).concat(g(ga._paredes)), xa = ma.par.desnivel <= p.desnivelGuarda.v + 1e-9;
oa.forEach(function (ya, za) {
var Aa = na[ya], Ba = /^vao/.test(ya), Ca = Ba ? va : ua, Da, Ea = 0, Fa = 0, Ga = 0;
for (Da = 0; Da + 1 < Aa.length; Da++) for (var Ha = 0.1; Ha < 1; Ha += 0.2) {
var Ia = [Aa[Da].x + (Aa[Da + 1].x - Aa[Da].x) * Ha, Aa[Da].z + (Aa[Da + 1].z - Aa[Da].z) * Ha], Ja = Aa[Da].y + (Aa[Da + 1].y - Aa[Da].y) * Ha, Ka = m(Aa[Da + 1].x - Aa[Da].x, Aa[Da + 1].z - Aa[Da].z); Ga += Ka;
if (wa.some(function (Wa) { return B(Wa) <= Ja + 0.1 && C(Wa) >= Ja + 0.9 && E(Ia, A(Wa)) < (Ba ? 0.12 : 0.25); })) Fa += Ka; Ea++;
}
var La = Fa > 0.8 * Ga; void Ea; void Ca;
if (Ba && La) return;
if (!Ba && xa && ia.rampa && ma.par.desnivel < 0.05) return;
var Ma = { altura: sa, espac: 1.20, balaustre: p.vaoLuz.v };
if (!Ba) {
var Na = I(ia).ini, Oa = Aa[0], Pa = Aa[1], Qa = -(Pa.z - Oa.z), Ra = Pa.x - Oa.x, Sa = m(Qa, Ra) || 1, Ta = ((Na.x - Oa.x) * Qa + (Na.z - Oa.z) * Ra) / Sa > 0 ? 1 : -1, Ua = La ? 0.03 : 0.08;
Ma.c1Altura = p.corrimao.v[0]; Ma.c2Altura = p.corrimao.v[1]; Ma.c1Desloc = Ma.c2Desloc = Ta * Ua; Ma.cProlonga = p.prolonga.v;
if (La) { Ma.soCorrimao = true; Ma.lado = -Ta; }
else if (ia.rampa) Ma.guia = p.guia.v;
if (xa && ia.rampa) Ma.soCorrimao = true;
}
var Va = la.guarda(Aa, Ma); if (!Va) return; Va.guarda.host = { id: ja, lado: ya, ordem: za }; if (ia.nivelId != null) Va.nivelId = ia.nivelId;
if (Ma.soCorrimao) ta.corrimao++; else ta.guarda++;
pa.push({ op: "criar", id: ka("g"), caixa: la.paraOp(Va) });
});
void ra; return { ops: pa, resumo: ta };
}
function O(ga, ha, ia, ja) {
var ka = ia.escada || ia.rampa, la = I(ia), ma = ka.par.largura, na = 0.30, oa = [], pa = ia.escada ? ka.calc.p : 0;
if (ia.rampa && h(ka.calc.inclinacao, 0) < 5) return oa; var qa = -(pa + na / 2), ra = (ia.escada ? pa : 0.25) + na / 2;
[[la.ini, qa, ka.par.base, "ini"], [la.fim, ra, ka.par.base + ka.par.desnivel, "fim"]].forEach(function (sa) { var ta = sa[0]; oa.push({ op: "familia", id: ja("t"), famId: "acs-piso-tatil", tipoId: "alerta", x: i(ta.x + sa[1] * ta.dx), y: i(sa[2]), z: i(ta.z + sa[1] * ta.dz), rotY: i(Math.atan2(-ta.dx, -ta.dz)), inst: { Comprimento: i(ma), Largura: na }, segue: { id: ia.id, ponta: sa[3], u: i(sa[1] - (sa[3] === "fim" ? pa : -pa)), k: ia.escada ? (sa[3] === "fim" ? 1 : -1) : 0 } }); });
return oa;
}
function P(ga) {
if (ga && ga.caixa === "EP") return [["Paredes da caixa", "2 h de fogo", "bloco de 15 cm: conferir a classe com o fabricante", null, o + "5.7.8.1 a"], ["Portas", "PCF P-60", "PCF P-60", true, o + "5.7.8.1 b"], ["Janela em cada pavimento", "0,80 m² no mínimo, a até 15 cm do teto", "lançar na parede externa", null, o + "5.7.8.2"], ["Ventilação embaixo", "1,20 m² junto ao piso", "lançar", null, o + "5.7.8.4"]];
if (ga && ga.caixa === "PF") return [["Paredes da caixa", "4 h de fogo", "bloco de 20 cm: conferir a classe com o fabricante", null, o + "5.7.9.1 a"], ["Portas", "PCF P-60 na antecâmara e na escada", "2 por pavimento", true, o + "5.7.9.1 c e 5.7.10.1 c"], ["Antecâmara", "1,80 m de comprimento", "1,80 m", true, o + "5.7.10.1 a"], ["Dutos de entrada e de saída de ar", "0,84 m² cada um, no mínimo", "lançar os dois dutos", null, o + "5.7.11"]];
if (ga && ga.id === "externa") return [["Porta de acesso", "PCF P-60 em cada pavimento", "lançar", null, o + "5.7.14.1 a"], ["Parede do prédio junto à escada", "2 h de fogo", "conferir a classe da parede", null, o + "5.7.14.1 d"], ["Janelas do prédio até a escada", "3 m (altura até 12 m) ou 8 m (acima de 12 m)", "conferir", null, o + "5.7.14.1 e"], ["Estrutura da escada", "incombustível, 2 h de fogo", "aço: conferir a proteção com o responsável pela estrutura", null, o + "5.7.14.1 g"], ["Altura da edificação", "até 30 m", "conferir", null, o + "5.7.14.1 i"]];
return [];
}
function Q(ga, ha, ia) { var ja = [], ka = 0; R(ga, ha, ia, function (la) { return la + (++ka); }).paredes.forEach(function (la) { ja.push({ P: z(A(la), 0.012), a: B(la) + 0.05, b: C(la) - 0.05, nome: "a caixa da escada" }); }); return ja; }
function R(ga, ha, ia, ja) {
var ka = b("BimEdit", "./bimedit.js"), la = ia.escada.par, ma = la.largura, na = ia.escada.calc, oa = la.giro === "esquerda" ? -1 : 1, pa = [Math.cos(la.ang), Math.sin(la.ang)], qa = [-pa[1], pa[0]], ra = ha.caixa === "PF" ? 0.20 : 0.15, sa = 0.02, ta = 1.30, ua = (ia.escada.k[0] - 1) * na.p + ma + sa, va = -oa * (ma / 2 + sa), wa = oa * (ma * 1.5 + la.vao + sa), xa = [], ya = [], za = [];
var Aa = [[la.base, la.base + la.desnivel], [la.base + la.desnivel, la.base + la.desnivel + h(ga.peCima, la.desnivel)]];
function Ba(Ca, Da) { return { x: la.x + Ca * pa[0] + Da * qa[0], z: la.z + Ca * pa[1] + Da * qa[1] }; }
Aa.forEach(function (Ca, Da) {
var Ea = ra / 2, Fa = [-ta - Ea, ua + Ea], Ga = [va - oa * Ea, wa + oa * Ea], Ha = Fa[0], Ia = [[Ba(Ha, Ga[0]), Ba(Fa[1], Ga[0])], [Ba(Fa[1], Ga[0]), Ba(Fa[1], Ga[1])], [Ba(Fa[1], Ga[1]), Ba(Ha, Ga[1])], [Ba(Ha, Ga[1]), Ba(Ha, Ga[0])]], Ja;
Ia.forEach(function (Qa, Ra) { var Sa = ka.parede(Qa[0], Qa[1], ra, i(Ca[1] - Ca[0]), Ca[0]); if (!Sa) return; if (ia.nivelId != null && !Da) Sa.nivelId = ia.nivelId; var Ta = ja("p"); xa.push({ op: "criar", id: Ta, caixa: Sa }); za.push(Sa); if (Ra === 3) Ja = Ta; });
var Ka = Da ? oa * (ma + la.vao) : 0, La = (Ga[0] + Ga[1]) / 2;
function Ma(Qa, Ra) { xa.push({ op: "familia", id: ja("d"), famId: "ra-porta-corta-fogo", tipoId: "p60-90b", host: { id: Qa, t: i(Ra) }, inst: {} }); }
Ma(Ja, (La - Ka) * (Ga[1] > Ga[0] ? 1 : -1));
if (ha.caixa === "PF") {
var Na = Ha - 1.80 - ra, Oa = [[Ba(Ha, Ga[0]), Ba(Na, Ga[0])], [Ba(Na, Ga[1]), Ba(Ha, Ga[1])], [Ba(Na, Ga[1]), Ba(Na, Ga[0])]], Pa; Oa.forEach(function (Qa, Ra) { var Sa = ka.parede(Qa[0], Qa[1], ra, i(Ca[1] - Ca[0]), Ca[0]); if (!Sa) return; var Ta = ja("p"); xa.push({ op: "criar", id: Ta, caixa: Sa }); za.push(Sa); if (Ra === 2) Pa = Ta; });
Ma(Pa, (La - Ka) * (Ga[1] > Ga[0] ? 1 : -1));
}
});
return { ops: xa, paredes: za, conf: P(ha) };
}
function S(ga, ha) {
var ia = [], ja = ga.escada || ga.rampa, ka = ja.par, la = ja.calc, ma = s(ka.modelo) || {}, na = ka.largura, oa = ma.rota !== false && ["leque", "caracol", "helicoidal"].indexOf(ka.forma) < 0;
function pa(Fa, Ga, Ha, Ia, Ja) { ia.push({ item: Fa, exigido: Ga, projeto: Ha, ok: Ia, fonte: Ja }); }
var qa = g(ha && ha.caixas).filter(function (Fa) { return Fa && Fa.tipo === "guarda" && Fa.guarda && Fa.guarda.host && String(Fa.guarda.host.id) === String(ga.id); }), ra = Object.keys(ja.caminhos).filter(function (Fa) { return !/^vao/.test(Fa); }), sa = qa.filter(function (Fa) { var Ga = Fa.guarda.par; return ra.indexOf(Fa.guarda.host.lado) >= 0 && Math.abs(h(Ga.c1Altura, 0) - 0.92) < 0.011 && Math.abs(h(Ga.c2Altura, 0) - 0.70) < 0.011; }), ta = qa.filter(function (Fa) { return !Fa.guarda.par.soCorrimao; }).reduce(function (Fa, Ga) { return Math.min(Fa, h(Ga.guarda.par.altura, 0)); }, Infinity);
if (ga.escada) {
var ua = ja.geo || {}, va = 0, wa = oa ? p.larguraAcs : (ka.forma === "helicoidal" ? p.larguraSaida : p.larguraUni);
pa("Espelho", "16 a 18 cm", k(la.e * 100) + " cm", la.e >= 0.16 - 1e-4 && la.e <= 0.18 + 1e-4, p.espelho.f); pa("Piso", "28 a 32 cm", k(la.p * 100) + " cm", la.p >= 0.28 - 1e-6 && la.p <= 0.32 + 1e-6, p.piso.f);
pa("Piso + 2 espelhos", "63 a 64 cm", k((2 * la.e + la.p) * 100) + " cm", 2 * la.e + la.p >= 0.63 - 1e-4 && 2 * la.e + la.p <= 0.64 + 1e-4, p.soma.f);
pa("Largura", "≥ " + j(wa.v) + " m", j(na) + " m", na >= wa.v - 1e-6, wa.f);
(ja.lances.length && ka.forma !== "leque" ? ja.lances.map(function (Fa) { return Fa.k * la.e; }) : [ka.desnivel]).forEach(function (Fa) { va = Math.max(va, Fa); }); pa("Altura entre patamares", "≤ 3,20 m", j(va) + " m", va <= p.patamarH.v + 1e-6, p.patamarH.f);
var xa = g(ja.prismas).filter(function (Fa) { return Fa.papel === "patamar"; }).concat(ja.patamar ? [ja.patamar] : []); if (xa.length) { var ya = ka.forma === "retaP" ? h(ua.patamar, 0) : na; pa("Patamar", "≥ 1,20 m", j(ya) + " m", ya >= 1.2 - 1e-6, ka.forma === "retaP" ? p.patamarC.f + " e " + o + "5.7.3.3 a" : p.patamarC.f + " e " + o + "5.7.3.3 b"); }
if (ka.forma === "U") pa("Espaço entre lances", "≥ 10 cm", k(h(ka.vao, 0) * 100) + " cm", h(ka.vao, 0) >= 0.1 - 1e-6, p.entreLances.f);
if (ua.estreito != null) { var za = ka.forma === "helicoidal" ? p.estreitoSaida : p.estreitoUni; pa("Parte estreita do degrau", "≥ " + k(za.v * 100) + " cm", k(ua.estreito * 100) + " cm", ua.estreito >= za.v - 1e-4, za.f); }
pa("Espelho", oa ? "fechado" : "livre no acesso restrito", ka.forma === "caracol" ? "aberto" : "fechado", !oa || ka.forma !== "caracol", p.espelhoVazado.f);
var Aa = T(ga, ha); pa("Altura livre sobre os degraus", "≥ 2,10 m", Aa == null ? "sem laje em cima" : j(Aa) + " m", Aa == null ? true : Aa >= p.cabeca.v - 0.005, p.cabeca.f);
pa("Rota acessível", "", oa ? "serve" : "não serve como rota acessível", null, oa ? n + "6.8" : (ma.saida || q));
} else {
var Ba = la.faixa, Ca = la.h; pa("Inclinação", "≤ " + (ka.reforma ? "12,50" : "8,33") + "%", j(la.inclinacao) + "%", true, n + "6.6.2.1"); pa("Desnível por segmento", "≤ " + j(la.hMax) + " m (" + Ba + ")", j(Ca) + " m", Ca <= la.hMax + 1e-6, n + "6.6.2.1, tabela " + (/reforma/.test(Ba) ? "5" : "4")); pa("Segmentos", la.inclinacao > 6.25 && !ka.reforma ? "≤ 15" : "sem limite", String(la.segmentos), la.inclinacao <= 6.25 || la.segmentos <= 15, n + "tabela 4");
pa("Largura", "≥ 1,20 m", j(na) + " m", na >= 1.2 - 1e-6, p.rampaL.f); if (la.segmentos > 1) pa("Patamar", "≥ 1,20 m", j(ka.forma === "L" ? Math.min(ka.patamar, Math.max(na, 1.2)) : ka.patamar) + " m", ka.patamar >= 1.2 - 1e-6, p.rampaP.f); if (ka.forma === "curva") pa("Raio interno", "≥ 3,00 m", j(la.raio) + " m", la.raio >= 3 - 1e-6, p.raio.f);
pa("Inclinação transversal", "≤ " + (ma.externa ? "3" : "2") + "%", "0%", true, p.transv.f);
}
var Da = ka.desnivel <= p.desnivelGuarda.v + 1e-9; if (!(ga.rampa && ka.desnivel < 0.05)) pa("Corrimão", "duplo, 0,92 e 0,70 m, nos 2 lados", sa.length >= Math.min(2, ra.length) || ga.rampa && sa.length >= ra.length ? "duplo, dos 2 lados" : (ka.forma === "caracol" && sa.length ? "duplo, do lado de fora" : sa.length + " de " + ra.length + " lado(s)"), ka.forma === "caracol" ? sa.length > 0 : sa.length >= ra.length, p.corrimao.f);
if (!Da && isFinite(ta)) { var Ea = ma.externa ? p.guardaExt : p.guarda; pa("Guarda-corpo", "≥ " + j(Ea.v) + " m", j(ta) + " m", ta >= Ea.v - 1e-6, Ea.f); }
return ia;
}
function T(ga, ha) {
var ia = ga.escada, ja = null, ka = ia.calc, la = ia.par.base, ma = la + ia.par.desnivel, na = e().eixo(ga), oa = 0, pa, qa = [];
var ra = g(ha && ha.caixas).filter(function (sa) { return sa && sa.tipo === "laje" && B(sa) > la + 1 && B(sa) < ma + 0.01; }); if (!ra.length) return null;
for (pa = 0; pa + 1 < na.length; pa++) { qa.push(oa); oa += m(na[pa + 1][0] - na[pa][0], na[pa + 1][1] - na[pa][1]); } void qa;
U(ga).forEach(function (sa) { sa.pts.forEach(function (ta) { ra.forEach(function (ua) { var va = ua.contorno ? ua.contorno.map(function (xa) { return [xa.x, xa.z]; }) : A(ua); if (!u(ta, va) || g(ua.furos).some(function (xa) { return u(ta, g(xa.pts || xa).map(function (ya) { return [ya.x, ya.z]; })); })) return; var wa = B(ua) - sa.y; if (wa > 0 && (ja == null || wa < ja)) ja = wa; }); }); }); void ka;
return ja == null ? null : i(ja);
}
function U(ga) {
var ha = ga.escada, ia = ha.calc, ja = [], ka = 0, la = ha.par.base, ma;
ha.lances.forEach(function (na) { var oa = [Math.cos(na.ang), Math.sin(na.ang)], pa = [-oa[1], oa[0]]; for (ma = 1; ma < na.k; ma++) { var qa = (ma - 0.5) * ia.p; ja.push({ y: na.y + ma * ia.e, pts: [-0.45, -0.2, 0, 0.2, 0.45].map(function (ra) { return [na.x + qa * oa[0] + ra * na.largura * pa[0], na.z + qa * oa[1] + ra * na.largura * pa[1]]; }) }); } ka += na.k; });
g(ha.prismas).concat(ha.patamar ? [{ papel: "patamar", pts: ha.patamar.pts, y1: ha.patamar.y1 }] : []).forEach(function (na) { if (na.papel === "patamar" || na.papel === "degrau") ja.push({ y: na.y1, pts: [y(na.pts.map(function (oa) { return [oa.x, oa.z]; }))] }); }); void la; void ka;
return ja;
}
function V(ga, ha, ia, ja, ka) {
var la = L(ga, ha, ia, ja, ka); if (!la.ok) return la; var ma = la.c, na = ga.estado, oa = ga._ignorar;
if (ma.escada && !ga.semVao && ma.escada.vao) { var pa = G(na, ma.escada.vao, ga._topo); if (pa.esp != null && Math.abs(pa.esp - h(ga._esp, 0.15)) > 1e-4) { ga._esp = pa.esp; la = L(ga, ha, ia, ja, ka); if (!la.ok) return la; ma = la.c; } la.temLaje = pa.esp != null; la.forro = pa.forro; }
ma.id = ga._id; la.c = ma; la.faltam = K(na, ma, { ignorar: oa, zonas: ha.caixa ? Q(ga, ha, ma) : null });
if (ma.escada && ma.escada.vao) { var qa = c().vaoNaLaje(g(na && na.caixas).filter(function (ra) { return !(ra && oa[ra.id]); }), ma, ma.escada.vao); la.conflitos = qa.conflitos; } else la.conflitos = [];
la.livre = !la.faltam.length && !la.conflitos.length; return la;
}
function W(ga) {
ga = Object.assign ? Object.assign({}, ga) : JSON.parse(JSON.stringify(ga)); var ha = s(ga.modelo), ia = ga.estado; if (!ha) return { ok: false, motivo: "Escolha um modelo." };
if (ha.tipo === "comando") return { ok: false, comando: ha.comando, motivo: "A escada de marinheiro sai pela ferramenta de acessos metálicos." };
var ja = String(ga.id || $(ia, ha.tipo === "escada" ? "ESC" : "RMP")), ka = {}, la = {}; g(ia && ia.caixas).forEach(function (Ea) { if (Ea && (String(Ea.id) === ja || String(Ea.id).indexOf(ja + "-") === 0)) la[Ea.id] = 1; }); ga._ignorar = la; ga._id = ja;
function ma(Ea) { ka[Ea] = (ka[Ea] || 0) + 1; return ja + "-" + Ea + ka[Ea]; }
if (ha.tipo === "familia") { var na = { op: "familia", id: ja, famId: ha.famId, tipoId: ha.tipoId, x: i(ga.x), y: i(h(ga.base, 0)), z: i(ga.z), rotY: i(Math.atan2(-Math.cos(ga.ang), -Math.sin(ga.ang))), inst: {} }; return { ok: true, modelo: ha, ops: [na], lote: { op: "lote", id: "esc-auto-" + ja, origem: "escada", pedido: ha.nome, ops: _(ia, ja).concat([na]) }, medidas: [], conferencia: [], avisos: [], faltam: [], alternativas: [] }; }
var oa = h(ga.base, 0), pa = h(ga.topo, oa + 2.88), qa = F(ia, ga.x, ga.z, oa), ra = []; ga._base = qa.y; ga._topo = pa; ga._esp = h(ga.espLaje, 0.15); var sa = ga.giro === "esquerda" ? "esquerda" : "direita";
var ta = L(ga, ha, ga.x, ga.z, sa); if (ta.ok) { var ua = I(ta.c).fim, va = F(ia, ua.x + ua.dx * 0.3, ua.z + ua.dz * 0.3, pa, (qa.y + pa) / 2); if (va.lido) ga._topo = va.y; else if (ha.tipo === "escada") ra.push("Não achei laje no ponto de chegada: usei a cota do nível (" + j(pa) + " m)."); }
ta = V(ga, ha, ga.x, ga.z, sa); if (!ta.ok) return { ok: false, modelo: ha, motivo: ta.motivo, avisos: ra, alternativas: ca(ga, ha), faltam: [] };
var wa = M(ga, ta.c), xa = { ok: true, id: ja, modelo: ha, peca: wa, calc: (wa.escada || wa.rampa).calc, avisos: ra, faltam: ta.faltam, bloqueio: ta.conflitos, alternativas: [] };
if (!ta.livre && !ga.forcar) {
xa.ok = false; xa.sugestao = ba(ga, ha, sa); xa.alternativas = ca(ga, ha);
xa.motivo = ta.faltam.length ? "Não cabe aqui. " + ta.faltam[0].texto + "." : "O vão da laje não pode abrir aqui: " + ta.conflitos.map(function (Ea) { return Ea.texto; }).join("; ") + ".";
if (ta.conflitos.length) ra.push("Nada foi cortado. Se a escada tiver de ficar aqui, o calculista precisa prever viga de borda em volta do vão.");
}
var ya = wa.escada || wa.rampa; ra.push.apply(ra, g(ya.avisos).concat(g(ya.calc && ya.calc.avisos).filter(function (Ea) { return wa.rampa && !/recomend/.test(Ea); })));
if (wa.escada && !ta.temLaje && !ga.semVao) ra.push("Não há laje em cima deste ponto: nenhum vão foi aberto.");
if (!ha.rota) ra.push("Este modelo não serve como rota acessível. " + (ha.saida || "")); if (ha.premoldada) ra.push("Peça pré-moldada: conferir içamento e apoio com o fabricante.");
var za = _(ia, ja), Aa = ha.caixa ? R(ga, ha, wa, ma) : null; if (Aa) ga._paredes = Aa.paredes; if (ga.forcar && ta.conflitos.length) { delete wa.escada.par.abrirLaje; wa = c().escada(wa.escada.par); wa.id = ja; M(ga, wa); xa.peca = wa; }
za.push({ op: "criar", id: ja, caixa: X((wa.escada ? c() : d()).paraOp(wa)) }); var Ba = N(ga, ha, wa, ja, ma); za = za.concat(Ba.ops, O(ga, ha, wa, ma), Aa ? Aa.ops : []);
xa.ops = za; xa.lote = { op: "lote", id: "esc-auto-" + ja, origem: "escada", pedido: ha.nome, ops: za }; xa.guardas = Ba.resumo;
xa.vaoArea = wa.escada && wa.escada.vao && ta.temLaje && !ta.conflitos.length ? i(Math.abs(Y(wa.escada.vao))) : 0;
var Ca = aa(ia, za), Da = Ca && g(Ca.caixas).filter(function (Ea) { return Ea && String(Ea.id) === ja; })[0]; xa.medidas = S(Da || wa, Ca || ia); P(ha).forEach(function (Ea) { xa.medidas.push({ item: Ea[0], exigido: Ea[1], projeto: Ea[2], ok: Ea[3], fonte: Ea[4] }); });
xa.conferencia = Z(ha, wa); if (!xa.ok) { xa.lotePronto = xa.lote; xa.lote = null; }
return xa;
}
function X(ga) { delete ga.id; return ga; }
function Y(ga) { var ha = 0, ia, ja, ka; for (ia = 0; ia < ga.length; ia++) { ja = ga[ia]; ka = ga[(ia + 1) % ga.length]; ha += ja.x * ka.z - ka.x * ja.z; } return ha / 2; }
function Z(ga, ha) {
var ia = []; if (ga.tipo === "escada") { ia.push("Estrutura da escada: calcular (peso próprio, sobrecarga e apoio nos patamares).", "Largura pela população: a unidade de passagem é 0,55 m (IT 08, 5.4). Confira em Auditar incêndio."); if (ha.escada && ha.escada.vao) ia.push("Reforço das bordas do vão da laje: definir com o calculista.");
ia.push("Faixa do degrau: 3 cm em cor contrastante é medida de partida. O item 5.4.4 da NBR 9050 não foi lido: conferir."); }
ia.push("Placa de pavimento e luz de emergência: use Lançar extintores, placas e luminárias depois de colocar a escada."); return ia;
}
function _(ga, ha) { var ia = []; g(ga && ga.caixas).concat(g(ga && ga.familias)).forEach(function (ja) { if (ja && ja.id != null && (String(ja.id) === ha || String(ja.id).indexOf(ha + "-") === 0)) ia.push({ op: "apagar", id: ja.id }); }); return ia; }
function $(ga, ha) { var ia = 1, ja = {}; g(ga && ga.caixas).concat(g(ga && ga.familias)).forEach(function (ka) { if (ka) ja[ka.id] = 1; }); while (ja[ha + ia]) ia++; return ha + ia; }
function aa(ga, ha) {
try { var ia = JSON.parse(JSON.stringify(g(ga && ga.caixas))), ja = {}; ia.forEach(function (la) { ja[la.id] = la; }); ha.forEach(function (la) { if (la.op === "apagar") { ia = ia.filter(function (na) { return na.id !== la.id; }); } else if (la.op === "criar") { var ma = JSON.parse(JSON.stringify(la.caixa)); ma.id = la.id; ia.push(ma); } }); void ja; var ka = { caixas: ia, familias: [] }; c().derivar(ka); return ka; } catch (la) { return null; }
}
function ba(ga, ha, ia) {
var ja = [Math.cos(ga.ang), Math.sin(ga.ang)], ka = [-ja[1], ja[0]], la = [], ma, na; for (ma = -30; ma <= 30; ma++) for (na = -30; na <= 30; na++) if ((ma || na) && (m(ma, na) <= 15 || ma % 2 === 0 && na % 2 === 0)) la.push([ma / 10, na / 10, m(ma, na)]); la.sort(function (sa, ta) { return sa[2] - ta[2]; });
for (ma = 0; ma < la.length; ma++) { var oa = ga.x + la[ma][0] * ja[0] + la[ma][1] * ka[0], pa = ga.z + la[ma][0] * ja[1] + la[ma][1] * ka[1], qa = V(ga, ha, oa, pa, ia); if (qa.ok && qa.livre) { var ra = []; if (la[ma][0]) ra.push(j(Math.abs(la[ma][0])) + " m para " + (la[ma][0] > 0 ? "a frente" : "trás")); if (la[ma][1]) ra.push(j(Math.abs(la[ma][1])) + " m para a " + (la[ma][1] > 0 ? "direita" : "esquerda")); return { x: i(oa), z: i(pa), giro: ia, texto: "Mover " + ra.join(" e ") }; } }
return null;
}
function ca(ga, ha) {
var ia = []; r.forEach(function (ja) { if (ia.length >= 4 || ja.id === ha.id && 0 || ja.tipo !== ha.tipo || ja.caixa || ja.externa || ja.premoldada || ja.soleira || ja.material && ja.tipo === "rampa" || (ha.rota && !ja.rota)) return; ["direita", "esquerda"].some(function (ka) { if (ja.id === ha.id && ka === (ga.giro || "direita")) return false; var la = V(ga, ja, ga.x, ga.z, ka); if (la.ok && la.livre) { ia.push({ modelo: ja.id, giro: ka, nome: ja.nome + (ja.forma === "reta" || ja.forma === "retaP" ? "" : ", virando à " + ka) }); return true; } return false; }); });
return ia;
}
function da(ga, ha) {
var ia = s(ha.modelo) || {}, ja = h(ha.largura, h(ia.largura, 1.20)), ka = [Math.cos(ha.ang), Math.sin(ha.ang)], la = [-ka[1], ka[0]], ma = null, na = h(ha.base, 0);
g(ga && ga.caixas).forEach(function (oa) {
if (!oa || oa.tipo !== "parede" || B(oa) > na + 0.5 || C(oa) < na + 1) return; var pa = [Math.cos(h(oa.rotY, 0)), -Math.sin(h(oa.rotY, 0))]; if (Math.abs(pa[0] * ka[1] - pa[1] * ka[0]) > 0.03) return;
var qa = (ha.x + ka[0] - oa.cx) * pa[0] + (ha.z + ka[1] - oa.cz) * pa[1]; if (Math.abs(qa) > h(oa.comprimento, 0) / 2 + 0.3) return; var ra = (oa.cx - ha.x) * la[0] + (oa.cz - ha.z) * la[1], sa = ra >= 0 ? 1 : -1, ta = Math.abs(ra) - h(oa.espessura, 0) / 2 - ja / 2; if (Math.abs(ta) <= 0.40 && (!ma || Math.abs(ta) < Math.abs(ma.g))) ma = { g: ta, L: sa };
});
return ma ? { x: i(ha.x + la[0] * ma.L * ma.g), z: i(ha.z + la[1] * ma.L * ma.g), encostou: true } : { x: ha.x, z: ha.z };
}
function ea(ga, ha, ia) {
var ja = ga.peca; if (!ja) return ""; var ka = H(ja), la = ja.escada || ja.rampa, ma = la.vao, na = [Infinity, -Infinity, Infinity, -Infinity], oa = I(ja), pa = la.par.largura; ka.concat(ia ? [] : [J(oa.ini, -1.2, 0, pa), J(oa.fim, 0, 1.2, pa)]).forEach(function (xa) { xa.forEach(function (ya) { na[0] = Math.min(na[0], ya[0]); na[1] = Math.max(na[1], ya[0]); na[2] = Math.min(na[2], ya[1]); na[3] = Math.max(na[3], ya[1]); }); });
var qa = ia ? 0.12 : 0.8; na = [na[0] - qa, na[1] + qa, na[2] - qa, na[3] + qa]; var ra = 100, sa = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + [na[0] * ra, na[2] * ra, (na[1] - na[0]) * ra, (na[3] - na[2]) * ra].map(Math.round).join(" ") + '" style="width:100%;' + (ia ? "height:74px" : "max-height:340px") + ';background:#fff">', ta = la.par.base + 1.2, ua = {}; g(ga.faltam).forEach(function (xa) { ua[xa.id] = 1; }); g(ga.bloqueio).forEach(function (xa) { ua[xa.id] = 1; });
function va(xa, ya) { return '<polygon points="' + xa.map(function (za) { return (za[0] * ra).toFixed(1) + "," + (za[1] * ra).toFixed(1); }).join(" ") + '" ' + ya + "/>"; }
g(ha && ha.caixas).forEach(function (xa) { if (!xa) return; if ((xa.tipo === "parede" || xa.tipo === "pilar") && B(xa) < ta && C(xa) > ta - 1) sa += va(A(xa), 'fill="' + (ua[xa.id] ? "#d9534f" : "#8d949c") + '"'); if (xa.tipo === "viga" && ua[xa.id]) sa += va(A(xa), 'fill="none" stroke="#d9534f" stroke-width="3" stroke-dasharray="10 6"'); });
if (ma && !ia) sa += va(ma.map(function (xa) { return [xa.x, xa.z]; }), 'fill="rgba(47,111,235,.08)" stroke="#2f6feb" stroke-width="2.5" stroke-dasharray="10 6"');
if (ja.escada) la.lances.forEach(function (xa) { var ya = [Math.cos(xa.ang), Math.sin(xa.ang)], za = [-ya[1], ya[0]], Aa = xa.largura / 2, Ba; for (Ba = 0; Ba < xa.k - 1; Ba++) sa += va([[Ba, -Aa], [Ba + 1, -Aa], [Ba + 1, Aa], [Ba, Aa]].map(function (Ca) { return [xa.x + Ca[0] * la.calc.p * ya[0] + Ca[1] * za[0], xa.z + Ca[0] * la.calc.p * ya[1] + Ca[1] * za[1]]; }), 'fill="#fff" fill-opacity=".6" stroke="#1d242c" stroke-width="1.5"'); });
ka.slice(ja.escada ? la.lances.length : 0).forEach(function (xa) { sa += va(xa, 'fill="#fff" fill-opacity=".6" stroke="#1d242c" stroke-width="1.5"'); });
var wa = ja.escada ? e().eixo(ja) : [[oa.ini.x, oa.ini.z]].concat(la.lances.map(function (xa) { var ya = h(la.calc.comprimentoSegmento, 0); return xa.curvo ? null : [xa.x + ya * Math.cos(xa.ang), xa.z + ya * Math.sin(xa.ang)]; }).filter(Boolean)); if (wa.length > 1) sa += '<polyline points="' + wa.map(function (xa) { return (xa[0] * ra).toFixed(1) + "," + (xa[1] * ra).toFixed(1); }).join(" ") + '" fill="none" stroke="#2f6feb" stroke-width="2.5"/>'; sa += '<circle cx="' + oa.ini.x * ra + '" cy="' + oa.ini.z * ra + '" r="6" fill="#2f6feb"/>' + va([[oa.fim.x, oa.fim.z], [oa.fim.x - oa.fim.dx * 0.2 - oa.fim.dz * 0.09, oa.fim.z - oa.fim.dz * 0.2 + oa.fim.dx * 0.09], [oa.fim.x - oa.fim.dx * 0.2 + oa.fim.dz * 0.09, oa.fim.z - oa.fim.dz * 0.2 - oa.fim.dx * 0.09]], 'fill="#2f6feb"');
return sa + "</svg>";
}
var fa = { exigencias: P, MODELOS: r, N: p, modelo: s, degraus: t, resolver: W, encostar: da, quadro: S, alturaLivre: T, cotaPiso: F, pegada: H, pontas: I, svg: ea, _int: { conferirEspaco: K, simular: aa, ret: A, dentro: u, faixa: J } };
a.EscadaAuto = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
