/*RA:8e433f971ea22ec8f3a4417db183935c:4b44646567e073e052ede04521decc2d*/
(function (a) {
"use strict";
function b(ha, ia) { if (a[ha]) return a[ha]; if (typeof require === "function") { try { return require(ia); } catch (ja) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidEmbutido", "./biminstembutido.js"); }
function e() { return b("HidImplantacao", "./hidimplantacao.js"); }
function f() { return b("HidRota", "./hidrota.js"); }
function g() { return b("HidRede", "./hidrede.js"); }
function h() { return b("HidNormas", "./hidnormas.js"); }
function i() { return b("HidGeo", "./biminstgeo.js"); }
function j(ha) { return Array.isArray(ha) ? ha : []; }
function k(ha, ia) { if (ha === null || ha === undefined || ha === "") return ia; var ja = Number(ha); return isFinite(ja) ? ja : ia; }
function l(ha) { return ha == null ? "" : String(ha); }
function m(ha) { return ha == null ? ha : JSON.parse(JSON.stringify(ha)); }
var n = 1e-6;
var o = 10000;
var p = 0.5;
function q(ha) { return Math.round(ha * o) / o; }
function r(ha) { return (Math.round(ha * 100) / 100).toFixed(2).replace(".", ","); }
function s(ha, ia) { var ja = ha.x - ia.x, ka = ha.z - ia.z; return Math.sqrt(ja * ja + ka * ka); }
function t(ha, ia) { return ha + "," + ia; }
var u = {
desvioMax: 1.0,
margemParede: 0.15,
folgaAbertura: 0.10,
passoBusca: 0.10,
toleranciaTopo: 0.30,
larguraShaft: 0.30,
profPe: 0.30,
afastCaixa: 0.40,
raioCaixa: 0.30,
folgaBaldrame: 0.05,
afastEsgoto: 0.50,
folgaCruzamento: 0.20,
margemDecl: 1.1,
passoMalha: 0.30,
margemLote: 0.20,
caixaPeDentro: 0,
buscaPeRaio: 1.2,
buscaPePasso: 0.05,
buscaPeMin: 0.3,
custoInterior: 6,
custoParede: 4,
custoEmParede: 10,
custoEsgoto: 8,
custoCurva: 0.5,
distCaixas: 0.60,
folgaRalo: 1.5,
esperaSaida: 0.60,
saidaParede: 0.20,
afastBordaPiscina: 0.45,
insetRalo: 0.40,
profMaxRede: 1.2
};
function v(ha, ia) { var ja = ha && ha.pluvial; if (ja && ja[ia] != null && isFinite(Number(ja[ia]))) return Number(ja[ia]); if (ha && ha[ia] != null && isFinite(Number(ha[ia]))) return Number(ha[ia]); return u[ia]; }
function w(ha) {
var ia = d(), ja = {};
j(ha && ha.caixas).forEach(function (ka) { if (ka && ka.tipo === "parede" && ka.faseDemolida && ka.faseDemolida !== "Nenhum") ja[String(ka.id)] = 1; });
return (ia ? ia.paredes(ha) : []).filter(function (ka) { return !ja[ka.id]; });
}
function x(ha, ia) {
var ja = false;
for (var ka = 0, la = ia.length - 1; ka < ia.length; la = ka++) {
var ma = ia[ka], na = ia[la];
if (((ma.z > ha.z) !== (na.z > ha.z)) && (ha.x < (na.x - ma.x) * (ha.z - ma.z) / ((na.z - ma.z) || n) + ma.x)) ja = !ja;
}
return ja;
}
function y(ha, ia, ja) { var ka = ja.x - ia.x, la = ja.z - ia.z, ma = ka * ka + la * la, na = ma > 0 ? ((ha.x - ia.x) * ka + (ha.z - ia.z) * la) / ma : 0; na = Math.max(0, Math.min(1, na)); return Math.sqrt(Math.pow(ha.x - (ia.x + ka * na), 2) + Math.pow(ha.z - (ia.z + la * na), 2)); }
function z(ha, ia) { var ja = Infinity; for (var ka = 0; ka < ia.length; ka++) ja = Math.min(ja, y(ha, ia[ka], ia[(ka + 1) % ia.length])); return ja; }
function A(ha, ia, ja, ka) {
var la = ia.x - ha.x, ma = ia.z - ha.z, na = ka.x - ja.x, oa = ka.z - ja.z, pa = la * oa - ma * na;
if (Math.abs(pa) < n) return null;
var qa = ((ja.x - ha.x) * oa - (ja.z - ha.z) * na) / pa, ra = ((ja.x - ha.x) * ma - (ja.z - ha.z) * la) / pa;
if (qa < -n || qa > 1 + n || ra < -n || ra > 1 + n) return null;
return { t: qa, u: ra, x: ha.x + la * qa, z: ha.z + ma * qa };
}
function B(ha) { var ia = Infinity, ja = -Infinity, ka = Infinity, la = -Infinity; ha.forEach(function (ma) { ia = Math.min(ia, ma.x); ja = Math.max(ja, ma.x); ka = Math.min(ka, ma.z); la = Math.max(la, ma.z); }); return { x0: ia, x1: ja, z0: ka, z1: la }; }
function C(ha, ia) {
ia = ia || {};
var ja = { estado: ha, o: ia, par: ia.parametros || {}, aval: ia.avaliarFam || null, avisos: [], pend: [], premissas: [], decisoes: [], ops: [] };
ja.aviso = function (ra, sa) { ja.avisos.push({ texto: ra, elementos: j(sa) }); };
ja.pendencia = function (ra, sa, ta) { ja.pend.push({ chave: ra, motivo: sa, texto: sa, elementos: j(ta) }); };
ja.premissa = function (ra, sa) { if (!ja.premissas.some(function (ta) { return ta.item === ra; })) ja.premissas.push({ item: ra, valor: sa, origem: "pluvial" }); };
ja.decide = function (ra, sa) { ja.decisoes.push({ id: ra, texto: sa }); };
ja.HE = d(); ja.HI = e(); ja.HR = f(); ja.HRd = g(); ja.NR = h(); ja.B = c();
ja.Ws = w(ha);
ja.wsHI = ja.Ws.map(function (ra) { return { id: ra.id, p1: ra.p1, p2: ra.p2, esp: ra.esp, base: ra.base, altura: ra.topo - ra.base }; });
try { ja.obst = ja.HR ? ja.HR.obstaculosDoBim(ha, ja.aval) : { aberturas: [], familias: [], pilares: [], divisas: [] }; } catch (ra) { ja.obst = { aberturas: [], familias: [], pilares: [], divisas: [] }; }
ja.lote = ja.HI ? ja.HI.lote(ha) : null;
var ka = /garagem|varanda|quintal|p[aá]tio|deck|jardim|passagem|[aá]rea externa|piscina|calçada|calcada|passeio/i;
var la = j(ha && ha.ambientes).filter(function (ra) { return ra && ra.calc && j(ra.calc.contorno).length >= 3 && !ka.test(l(ra.nome)); }).map(function (ra) { return ra.calc.contorno.map(function (sa) { return { x: k(sa.x, 0), z: k(sa.z, 0) }; }); });
var ma = null;
ja.dentro = function (ra) {
if (ma == null) { ma = []; Q(ja).forEach(function (sa) { sa.polis.forEach(function (ta) { ma.push(ta); }); }); }
if (ma.some(function (sa) { return x(ra, sa); })) return false;
if (ja.Ws.some(function (sa) { return y(ra, sa.p1, sa.p2) < sa.hw - n; })) return true;
return la.some(function (sa) { return x(ra, sa); });
};
var na = null; try { na = ja.HRd ? ja.HRd.terrenoDe(ha, ja.par) : null; } catch (ra) { na = null; }
ja.Ty = na && isFinite(Number(na.y)) ? Number(na.y) : k(ja.par.cotaTerreno, 0);
if (!na) ja.premissa("cota do terreno", "sem referência no modelo: adotado " + r(ja.Ty) + " m (piso do térreo)");
var oa = ja.NR ? ja.NR.contexto() : null; ja.ctxN = oa;
var pa = oa ? oa.consulta("ap.condutor_horizontal.declividade_minima", null, "valor", "pluvial: declividade mínima do condutor horizontal") : { ok: false };
ja.decMin = pa.ok ? k(pa.valor, null) : null;
if (ja.decMin == null) { ja.pendencia("ap.condutor_horizontal.declividade_minima", "declividade mínima do condutor horizontal sem tabela: a rede horizontal não foi cotada"); }
ja.decAdot = ja.decMin != null ? ja.decMin * v(ja.par, "margemDecl") : null;
var qa = oa ? oa.consulta("ap.inspecao.distancia_max_m", null, "valor", "pluvial: distância entre inspeções") : { ok: false };
ja.distInsp = qa.ok ? k(qa.valor, null) : null;
if (ja.distInsp == null) ja.pendencia("ap.inspecao.distancia_max_m", "distância máxima entre inspeções do pluvial sem tabela: nenhuma caixa intercalada");
ja.dnH = k(ja.par.dnPluvial, (ja.B && ja.B.MATERIAIS && ja.B.MATERIAIS.pvc_serie_r) ? ja.B.MATERIAIS.pvc_serie_r.dn : null);
return ja;
}
function D(ha) { var ia = i(), ja = null; try { ja = ia && ia.cotasTubo ? ia.cotasTubo("pvc_serie_r", ha) : null; } catch (ka) { ja = null; } return ja && ja.de > 0 ? ja.de / 1000 : ha / 1000; }
function E(ha, ia) {
var ja = ha.par, ka = ha.lote, la = ha.HI ? ha.HI.contorno(ha.estado, { paredes: ha.wsHI }) : null, ma = ja.ladoSaida && ["z0", "x1", "z1", "x0"].indexOf(ja.ladoSaida) >= 0 ? ja.ladoSaida : null, na = "parâmetro ladoSaida";
if (!ma && la && ha.HI) { var oa = ha.HI._int.ladoFrente(ha.estado, la, ia, { parametros: ja, paredes: ha.wsHI }); ma = oa.lado; na = oa.origem; if (oa.pendente) ha.pendencia("pluvial.rua", "lado da rua: " + oa.origem + " — informe parametros.ladoSaida (z0, x1, z1 ou x0)"); }
if (!ma) { ma = "z1"; na = "sem paredes: adotado z1"; ha.pendencia("pluvial.rua", "lado da rua não identificado: informe parametros.ladoSaida"); }
var pa = ka ? ka.contorno : (la ? [{ x: la.x0, z: la.z0 }, { x: la.x1, z: la.z0 }, { x: la.x1, z: la.z1 }, { x: la.x0, z: la.z1 }] : []);
var qa = B(pa), ra = ma.charAt(0), sa = ma.charAt(1) === "1";
var ta = ra === "z" ? (sa ? qa.z1 : qa.z0) : (sa ? qa.x1 : qa.x0), ua = sa ? 1 : -1;
return { lado: ma, eixo: ra, borda: ta, sinal: ua, origem: na, bbox: qa, poli: pa, comLote: !!ka };
}
function F(ha, ia, ja) { return ha.eixo === "z" ? { x: ia, z: ha.borda + ha.sinal * ja } : { x: ha.borda + ha.sinal * ja, z: ia }; }
function G(ha) { return j(ha.obst.aberturas); }
function H(ha, ia, ja) {
var ka = { x: ia.p1.x + ia.u.x * ja, z: ia.p1.z + ia.u.z * ja }, la = { x: -ia.u.z, z: ia.u.x }, ma = ia.hw + v(ha.par, "afastCaixa"), na = [];
[1, -1].forEach(function (pa) {
var qa = { x: ka.x + la.x * pa * ma, z: ka.z + la.z * pa * ma }, ra = ha.dentro(qa);
na.push({ n: { x: la.x * pa, z: la.z * pa }, dentro: ra, q: qa });
});
var oa = na.filter(function (pa) { return !pa.dentro; });
return { n: (oa[0] || na[0]).n, ambos: oa.length === 2, nenhum: oa.length === 0 };
}
function I(ha, ia, ja, ka, la) {
var ma = ha.HE, na = v(ha.par, "passoBusca"), oa = v(ha.par, "toleranciaTopo"), pa = ja, qa = true, ra = {};
while (pa <= ka - oa + n) {
var sa = null;
for (var ta = 0; ta < ha.Ws.length && !sa; ta++) {
var ua = ha.Ws[ta]; if (pa < ua.base - n || pa > ua.topo + n) continue;
var va = ia.x - ua.p1.x, wa = ia.z - ua.p1.z, xa = va * ua.u.x + wa * ua.u.z, ya = -va * ua.u.z + wa * ua.u.x;
if (xa < v(ha.par, "margemParede") - n || xa > ua.L - v(ha.par, "margemParede") + n) continue;
var za = ma.encaixe(ua.esp, la, {}); if (!za.cabe) continue;
if (Math.abs(ya) > (ua.esp - za.precisa) * p + n) continue;
sa = ua;
}
if (!sa) { qa = false; break; }
ra[sa.id] = 1;
pa += na;
}
return { ok: qa, paredes: Object.keys(ra) };
}
function J(ha, ia, ja) {
var ka = v(ha.par, "folgaAbertura"), la = true;
G(ha).forEach(function (ma) { if (y(ia, ma.p1, ma.p2) < ka + k(ma.espessura, 0) * p + n && y(ia, ja.p1, ja.p2) < k(ma.espessura, 0) + ja.hw + n) la = false; });
return la;
}
function K(ha, ia, ja, ka, la) {
var ma = v(ha.par, "desvioMax"), na = v(ha.par, "passoBusca"), oa = null;
ha.Ws.forEach(function (pa) {
var qa = ia.x - pa.p1.x, ra = ia.z - pa.p1.z, sa = qa * pa.u.x + ra * pa.u.z, ta = -qa * pa.u.z + ra * pa.u.x;
if (Math.abs(ta) - pa.hw > ma + n) return;
var ua = v(ha.par, "margemParede");
for (var va = 0; va <= Math.ceil(pa.L / na); va++) {
var wa = sa + (va % 2 === 0 ? 1 : -1) * Math.ceil(va / 2) * na;
if (wa < ua - n || wa > pa.L - ua + n) continue;
var xa = { x: pa.p1.x + pa.u.x * wa, z: pa.p1.z + pa.u.z * wa }, ya = s(ia, xa);
if (ya > ma + n) continue;
if (oa && ya >= oa.dist - n) continue;
if (!J(ha, xa, pa)) continue;
var za = I(ha, xa, ka, ja, la);
if (!za.ok) continue;
oa = { P: xa, w: pa, s: wa, dist: ya, paredes: za.paredes };
break;
}
});
return oa;
}
function L(ha, ia, ja, ka, la, ma) {
var na = ha.HE, oa = null;
ha.Ws.forEach(function (Fa) {
if (ka > Fa.topo || ja < Fa.base) return;
var Ga = ia.x - Fa.p1.x, Ha = ia.z - Fa.p1.z, Ia = Math.max(v(ha.par, "margemParede"), Math.min(Fa.L - v(ha.par, "margemParede"), Ga * Fa.u.x + Ha * Fa.u.z));
var Ja = { x: Fa.p1.x + Fa.u.x * Ia, z: Fa.p1.z + Fa.u.z * Ia }, Ka = s(ia, Ja) - Fa.hw;
if (!oa || Ka < oa.dist - n) oa = { w: Fa, s: Ia, P: Ja, dist: Math.max(0, Ka) };
});
if (!oa) return null;
var pa = oa.w, qa = H(ha, pa, oa.s), ra = qa.n;
var sa = na.enchimento({ id: pa.id, esp: 0 }, la, {});
var ta = sa.precisa ? sa.espessura : na.encaixe(0, la, {}).precisa, ua = Math.max(v(ha.par, "larguraShaft"), la + 2 * v(ha.par, "folgaAbertura"));
var va = Math.max(0, oa.s - ua * p), wa = Math.min(pa.L, oa.s + ua * p);
var xa = { x: q(pa.p1.x + pa.u.x * va + ra.x * pa.hw), z: q(pa.p1.z + pa.u.z * va + ra.z * pa.hw) }, ya = { x: q(pa.p1.x + pa.u.x * wa + ra.x * pa.hw), z: q(pa.p1.z + pa.u.z * wa + ra.z * pa.hw) };
var za = { x: q((xa.x + ya.x) * p + ra.x * ta * p), z: q((xa.z + ya.z) * p + ra.z * ta * p) };
var Aa = { x: -ra.x, z: -ra.z };
var Ba = q(ja + v(ha.par, "passoBusca") * p), Ca = q(ka);
var Da = { pluvial: ma };
var Ea = na.opsEnchimento("ap-shaft-" + ma, { id: pa.id }, xa, ya, Aa, Ca, Ba, { precisa: true, solucao: "shaft", espessura: q(ta), falta: q(ta), sinapi: sa.sinapi || (na.enchimento({ id: pa.id, esp: 0 }, la, {}).sinapi) }, Da);
return { P: za, w: pa, parede: pa.id, ops: Ea, esp: q(ta), largura: q(wa - va), dist: s(ia, za), ambosLados: qa.ambos, nenhumFora: qa.nenhum };
}
function M(ha, ia, ja, ka, la) {
var ma = ha.HRd; if (!ma || !ma.baldrames) return { y: ka, cruza: [] };
if (ha._BL == null) { try { ha._BL = ma.baldrames(ha.estado, ha.par); } catch (pa) { ha._BL = { lista: [] }; } if (!ha._BL.lista.length) ha.pendencia("pluvial.baldrame", "nenhuma viga baldrame no modelo nem parâmetro (altura, largura e topo): a travessia do pé do condutor pela fundação não foi verificada"); }
var na = []; try { na = ma.cruzamentos({ x: ia.x, y: ka, z: ia.z }, { x: ja.x, y: ka, z: ja.z }, la, ha._BL.lista); } catch (pa) { na = []; }
var oa = ka;
na.forEach(function (pa) { var qa = pa.b.yBase - v(ha.par, "folgaBaldrame") - la; if (oa > qa + n) oa = qa; });
return { y: q(oa), cruza: na.map(function (pa) { return pa.b.id; }) };
}
function N(ha, ia, ja, ka) {
var la = 0.7071;
var ma = [ja, { x: -ja.x, z: -ja.z }, { x: -ja.z, z: ja.x }, { x: ja.z, z: -ja.x }].concat([[1, 1], [1, -1], [-1, 1], [-1, -1]].map(function (qa) { return { x: qa[0] * la, z: qa[1] * la }; })), na = null, oa = v(ha.par, "passoBusca"), pa = v(ha.par, "raioCaixa") + v(ha.par, "folgaAbertura");
ma.forEach(function (qa, ra) {
for (var sa = oa; sa <= 25; sa += oa) {
var ta = { x: ia.x + qa.x * sa, z: ia.z + qa.z * sa };
if (ha.dentro(ta) || ka(ta)) continue;
if (ha.Ws.some(function (ua) { return y(ta, ua.p1, ua.p2) < ua.hw + pa; })) continue;
if (!na || sa < na.t - n) na = { Q: { x: q(ta.x), z: q(ta.z) }, t: sa, k: ra };
break;
}
});
return na;
}
function O(ha, ia) {
var ja = ha.HE, ka = [], la = {}, ma = j(ha.estado.condutores).filter(function (na) { return na && na.ok && k(na.alturaM, 0) > v(ha.par, "passoBusca") * p; });
ma.sort(function (na, oa) { return String(na.id) < String(oa.id) ? -1 : 1; });
j(ha.estado.condutores).forEach(function (na) { if (na && !na.ok) ha.aviso("O condutor " + na.id + " não tem calha válida (calha órfã ou sem comprimento): ficou de fora do pluvial.", [na.id]); });
ma.forEach(function (na, oa) {
var pa = "d" + (oa + 1), qa = na.desvioCalc ? { x: na.desvioCalc.bocal.x, z: na.desvioCalc.bocal.z } : { x: na.x, z: na.z }, ra = na.desvioCalc ? na.desvioCalc.bocal.y : na.yTopo, sa = na.yBase, ta = k(na.dnEf, ha.dnH), ua = D(ta), va = ha.decAdot != null ? ha.decAdot : 0;
var wa = !!(na.desvio || na.direto), xa = wa ? null : K(ha, qa, ra, sa, ua), ya = { id: pa, condutor: na.id, trechoAntigo: na.trecho || null, calha: na.calha, bocal: { x: q(qa.x), y: q(ra), z: q(qa.z) }, declDesvio: na.desvioCalc ? k(na.desvioCalc.declPct, 0) : 0, dn: ta, ops: [], via: null };
if (na.dnEf == null) ha.premissa("DN do condutor " + na.id, "DN " + ta + " (o DN final vem do dimensionamento da NBR 10844 — ábaco; autocorreção do dimensionamento)");
var za;
if (wa) {
za = { x: na.x, z: na.z }; var Aa = null, Ba = Infinity; ya.dist = q(s(qa, za));
ha.Ws.forEach(function (Ya) { var Za = y(za, Ya.p1, Ya.p2) - Ya.hw; if (Za < Ba) { Ba = Za; Aa = Ya; } });
if (Aa) ya.parede = Aa.id;
var Ca = I(ha, za, sa, ra, ua), Da = Ca.ok && Aa && J(ha, za, Aa);
ya.via = Da ? "embutido" : "escolhida"; if (Da) ya.paredes = Ca.paredes;
ya.nota = "posição escolhida pelo projetista" + (Da ? ", embutida na parede " + Aa.id : ": tubo aparente");
if (!Da) ha.aviso("A descida " + na.id + " fica onde foi posicionada, com o tubo aparente (a parede dali não a embute).", [na.id]);
if (ya.dist > v(ha.par, "desvioMax") + n) ha.aviso("O desvio da descida " + na.id + " tem " + r(ya.dist) + " m (mais que " + r(v(ha.par, "desvioMax")) + " m): é condutor horizontal — prever inspeção e conferir o DN.", [na.id]);
} else if (xa) {
ya.via = "embutido"; ya.parede = xa.w.id; ya.paredes = xa.paredes; za = xa.P; ya.dist = q(xa.dist);
ya.nota = "embutido no eixo da parede " + xa.w.id + (xa.paredes.length > 1 ? " e nas que a empilham (" + xa.paredes.join(", ") + ")" : "");
} else {
var Ea = L(ha, qa, ra, sa, ua, pa);
if (!Ea) { ha.pendencia("pluvial.descida." + na.id, "o condutor " + na.id + " não tem parede ao alcance nem onde apoiar um shaft: sem desenho embutido", [na.id]); ya.via = "pendente"; ka.push(ya); return; }
ya.via = "shaft"; ya.parede = Ea.parede; za = Ea.P; ya.dist = q(Ea.dist); ya.shaft = { parede: Ea.parede, esp: Ea.esp, largura: Ea.largura };
Ea.ops.forEach(function (Ya) { ya.ops.push(Ya); });
ya.nota = "SHAFT de drywall (" + r(Ea.esp * 100) + " cm × " + r(Ea.largura * 100) + " cm) na face de fora da parede " + Ea.parede + ": a parede não comporta o DE " + r(ua * 1000) + " mm com cobrimento ou não cobre a altura toda";
if (Ea.nenhumFora) ha.aviso("Shaft do condutor " + na.id + ": os dois lados da parede " + Ea.parede + " são ambiente fechado — confirmar o lado do shaft.", [na.id]);
if (Ea.dist > v(ha.par, "desvioMax") + n) ha.aviso("Shaft do condutor " + na.id + " a " + r(Ea.dist) + " m do bocal (mais que o desvio de " + r(v(ha.par, "desvioMax")) + " m): o desvio da calha vira condutor horizontal — conferir.", [na.id]);
}
ya.Pv = { x: q(za.x), z: q(za.z) };
var Fa = (ha.Ws.filter(function (Ya) { return Ya.id === ya.parede; })[0]) || null, Ga, Ha = 0, Ia = ya.via === "escolhida" && Aa ? Math.max(0, Ba) : 0;
if (Fa) { Ha = (za.x - Fa.p1.x) * Fa.u.x + (za.z - Fa.p1.z) * Fa.u.z; Ga = H(ha, Fa, Math.max(0, Math.min(Fa.L, Ha))).n; }
else Ga = { x: 0, z: 1 };
var Ja = ya.via === "shaft" ? (ya.shaft.esp + Fa.hw) : (Ia > 0 ? 0 : (Fa ? Fa.hw : 0));
var Ka = { x: q(za.x + Ga.x * (Ja + v(ha.par, "afastCaixa"))), z: q(za.z + Ga.z * (Ja + v(ha.par, "afastCaixa"))) };
var La = T(ha, ia);
if (v(ha.par, "caixaPeDentro") && La(Ka)) {
var Ma = v(ha.par, "raioCaixa") + v(ha.par, "folgaAbertura"), Na = null;
var Oa = v(ha.par, "buscaPeRaio"), Pa = v(ha.par, "buscaPePasso"), Qa = v(ha.par, "buscaPeMin");
for (var Ra = -Oa; Ra <= Oa + n; Ra = q(Ra + Pa)) {
for (var Sa = -Oa; Sa <= Oa + n; Sa = q(Sa + Pa)) {
var Ta = { x: q(za.x + Ra), z: q(za.z + Sa) }, Ua = Math.sqrt(Ra * Ra + Sa * Sa);
if (Ua > Oa + n || Ua < Qa - n || (Na && Ua >= Na.d - n)) continue;
if (La(Ta) || ha.Ws.some(function (Ya) { return y(Ta, Ya.p1, Ya.p2) < Ya.hw + Ma; })) continue;
Na = { x: Ta.x, z: Ta.z, d: Ua };
}
}
if (Na) { Ka = { x: Na.x, z: Na.z }; ha.aviso("A descida " + na.id + ": o ponto padrão da caixa do pé está ocupado; a caixa CP fica em (" + r(Ka.x) + "; " + r(Ka.z) + "), a " + r(s(za, Ka)) + " m do pé (premissa do lote sem faixa externa).", [na.id]); }
}
if (v(ha.par, "caixaPeDentro") && ha.dentro(Ka) && !La(Ka)) {
ya.caixaDentro = true;
ha.aviso("A descida " + na.id + " termina em ambiente fechado: a caixa de inspeção CP do pé fica a " + r(v(ha.par, "afastCaixa")) + " m da parede, sob o piso (tampa de ferro fundido reforçada — premissa do lote sem faixa externa); a rede segue daí.", [na.id]);
} else if (ha.dentro(Ka) || La(Ka)) {
var Va = N(ha, za, Ga, La);
if (Va) { Ka = Va.Q; ya.sobPiso_m = q(Va.t); ha.aviso("A descida " + na.id + " termina no lado de dentro: o tubo sai em linha reta por BAIXO do piso (" + r(Va.t) + " m) até a caixa CP do lado de fora — conferir os baldrames no caminho com o estrutural.", [na.id]); }
else { ha.pendencia("pluvial.pe." + na.id, "o pé da descida " + na.id + " não tem saída livre até o lado de fora em 25 m", [na.id]); ya.via = "pendente"; ka.push(ya); return; }
}
ya.n = Ga; ya.Q = Ka;
var Wa = q(ha.Ty - v(ha.par, "profPe")), Xa = M(ha, za, Ka, Wa, ua * p);
ya.yPe = Xa.y; ya.baldrames = Xa.cruza; ya.de = ua;
if (Xa.cruza.length) ha.decide("pluvial.pe.baldrame", "Pé do condutor " + na.id + ": sai da parede POR BAIXO do baldrame " + Xa.cruza.join(", ") + " (" + r(v(ha.par, "folgaBaldrame")) + " m de folga) — mesma regra do esgoto.");
ka.push(ya); la[na.id] = ya;
});
return ka;
}
function P(ha) {
var ia = ha && ha.receita; if (!ia || ia.forma !== "extrusao" || j(ia.contorno).length < 3) return null;
var ja = ia.plano || { o: [0, 0, 0], u: [1, 0, 0], v: [0, 0, 1] }, ka = ja.o || [0, 0, 0], la = ja.u || [1, 0, 0], ma = ja.v || [0, 0, 1];
return ia.contorno.map(function (na) { return { x: ka[0] + la[0] * na[0] + ma[0] * na[1], z: ka[2] + la[2] * na[0] + ma[2] * na[1] }; });
}
function Q(ha) {
var ia = ha.o, ja = [];
j(ia.areasExternas).forEach(function (ra, sa) { if (j(ra.contorno).length >= 3) ja.push({ id: l(ra.id) || "area" + (sa + 1), nome: l(ra.nome) || l(ra.id), poli: ra.contorno.map(function (ta) { return { x: k(ta.x, 0), z: k(ta.z, 0) }; }), origem: "informada" }); });
if (!ja.length && ia.areasExternas !== false) {
j(ha.estado.volumes).forEach(function (ra) {
var sa = l(ra.nome);
if (!(/^piso externo:/i.test(sa) || /deck/i.test(sa))) return;
if (/jardim|paisag|passeio|grama|calcada|calçada/i.test(sa)) return;
var ta = P(ra); if (!ta) return;
ja.push({ id: l(ra.id), nome: sa, poli: ta, origem: "volume do modelo" });
});
}
var ka = ja.map(function (ra) { return { ids: [ra.id], nomes: [ra.nome], polis: [ra.poli], b: B(ra.poli), origem: ra.origem }; });
var la = true, ma = 0.05;
while (la) {
la = false;
for (var na = 0; na < ka.length && !la; na++) for (var oa = na + 1; oa < ka.length && !la; oa++) {
var pa = ka[na].b, qa = ka[oa].b;
if (pa.x0 <= qa.x1 + ma && qa.x0 <= pa.x1 + ma && pa.z0 <= qa.z1 + ma && qa.z0 <= pa.z1 + ma) {
ka[na] = { ids: ka[na].ids.concat(ka[oa].ids), nomes: ka[na].nomes.concat(ka[oa].nomes), polis: ka[na].polis.concat(ka[oa].polis), b: { x0: Math.min(pa.x0, qa.x0), x1: Math.max(pa.x1, qa.x1), z0: Math.min(pa.z0, qa.z0), z1: Math.max(pa.z1, qa.z1) }, origem: ka[na].origem };
ka.splice(oa, 1); la = true;
}
}
}
return ka;
}
function R(ha) {
var ia = [];
j(ha.o.piscinas).forEach(function (ja) { ia.push({ id: l(ja.id) || "piscina", x: k(ja.x, 0), z: k(ja.z, 0), L: k(ja.L, 0), W: k(ja.W, 0), rotY: k(ja.rotY, 0) }); });
if (!ia.length) j(ha.estado.familias).forEach(function (ja) {
if (!/piscina/i.test(l(ja.famId)) || /maquina|máquina/i.test(l(ja.famId))) return;
var ka = null; try { ka = ha.aval ? ha.aval(ja.famId, ja.tipoId, ja.inst || {}) : null; } catch (ma) { ka = null; }
var la = ka && ka.caixa; if (!la) { ha.pendencia("pluvial.piscina." + ja.id, "a piscina " + ja.id + " não tem dimensões avaliáveis: informe o.piscinas para o ralo da borda", [ja.id]); return; }
ia.push({ id: ja.id, x: k(ja.x, 0), z: k(ja.z, 0), L: k(la.x1, 0) - k(la.x0, 0), W: k(la.z1, 0) - k(la.z0, 0), rotY: k(ja.rotY, 0) });
});
return ia;
}
function S(ha, ia) {
var ja = [], ka = Q(ha), la = R(ha), ma = 0, na = ha.Ty - v(ha.par, "saidaParede");
function oa(ra) { return !ha.dentro(ra); }
function pa(ra, sa, ta, ua) { ma++; var va = { id: "ralo" + ma, tipo: ra, nome: sa, x: q(ta.x), z: q(ta.z), yTampa: q(ha.Ty), yEixo: q(na) }; Object.keys(ua || {}).forEach(function (wa) { va[wa] = ua[wa]; }); ja.push(va); return va; }
var qa = {};
la.forEach(function (ra) {
var sa = Math.cos(ra.rotY), ta = Math.sin(ra.rotY), ua = { x: sa, z: -ta }, va = { x: ta, z: sa }, wa = ra.L * p, xa = ra.W * p, ya = v(ha.par, "afastBordaPiscina");
var za = [{ n: ua, h: wa }, { n: { x: -ua.x, z: -ua.z }, h: wa }, { n: va, h: xa }, { n: { x: -va.x, z: -va.z }, h: xa }], Aa = null;
za.forEach(function (Da) {
var Ea = { x: ra.x + Da.n.x * (Da.h + ya), z: ra.z + Da.n.z * (Da.h + ya) }, Fa = (ia.eixo === "z" ? Ea.z : Ea.x) * ia.sinal;
if (!oa(Ea) || (ha.lote && !x(Ea, ha.lote.contorno))) return;
if (!Aa || Fa > Aa.dr + n) Aa = { q: Ea, dr: Fa };
});
if (!Aa) { ha.pendencia("pluvial.ralo.piscina." + ra.id, "não achei lugar livre para o ralo ao lado da piscina " + ra.id, [ra.id]); return; }
var Ba = pa("piscina", "ralo da piscina " + ra.id, Aa.q, { piscina: ra.id });
Ba.nota = "a " + r(ya) + " m da borda do tanque, no lado da rua";
grupos: for (var Ca = 0; Ca < ka.length; Ca++) { if (ka[Ca].polis.some(function (Da) { return x(Aa.q, Da); })) { qa[Ca] = 1; break grupos; } }
});
ka.forEach(function (ra, sa) {
if (qa[sa]) return;
var ta = ra.b, ua = ia.sinal > 0, va = v(ha.par, "insetRalo");
var wa = (ta.x0 + ta.x1) * p, xa = (ta.z0 + ta.z1) * p, ya = ia.eixo === "z" ? { x: wa, z: ua ? ta.z1 - va : ta.z0 + va } : { x: ua ? ta.x1 - va : ta.x0 + va, z: xa };
if (!ra.polis.some(function (Aa) { return x(ya, Aa); })) ya = { x: (B(ra.polis[0]).x0 + B(ra.polis[0]).x1) * p, z: (B(ra.polis[0]).z0 + B(ra.polis[0]).z1) * p };
if (!oa(ya)) { ha.pendencia("pluvial.ralo." + ra.ids[0], "o ponto do ralo da área " + ra.nomes[0] + " cai em ambiente fechado: informe o lugar", [ra.ids[0]]); return; }
var za = pa("area", "ralo da área " + ra.nomes[0].replace(/^piso externo:\s*/i, ""), ya, { area: ra.ids });
za.nota = "um ralo para a área externa contínua (" + ra.ids.length + " peça(s)), no lado da rua";
});
if (ja.length) ha.premissa("ralos pluviais", "um ralo por área externa descoberta contínua e um ao lado da piscina; a norma de cálculo do acervo (NBR 10844) dá a área de contribuição para o dimensionamento do condutor, não o número de ralos — sem regra de espaçamento no acervo: adotado 1 ralo por área impermeável contínua (premissa; conferir a declividade do piso na obra)");
return ja;
}
function T(ha, ia, ja) {
var ka = v(ha.par, "margemLote"), la = j(ha.obst.familias), ma = j(ha.obst.pilares), na = R(ha), oa = [];
j(ha.estado.instalacoes && ha.estado.instalacoes.pecas).forEach(function (pa) { if (pa.sistema === "pluvial" && /^ap-/.test(l(pa.id))) return; if (pa.sistema === "esgoto" || pa.peca === "caixa_inspecao" || pa.peca === "caixa_gordura") oa.push({ x: pa.x, z: pa.z }); });
j(ha.estado.familias).forEach(function (pa) { if (/caixa-(inspecao|gordura|areia)/.test(l(pa.famId))) oa.push({ x: pa.x, z: pa.z }); });
return function (pa) {
if (ia && ia.comLote && (!x(pa, ia.poli) || z(pa, ia.poli) < ka - n)) return true;
if (!ja && ha.Ws.some(function (qa) { return y(pa, qa.p1, qa.p2) < qa.hw + ka * p - n; })) return true;
if (la.some(function (qa) { var ra = pa.x - qa.cx, sa = pa.z - qa.cz, ta = ra * qa.ux + sa * qa.uz, ua = -ra * qa.uz + sa * qa.ux; return Math.abs(ta) <= qa.hl + ka * p && Math.abs(ua) <= qa.hw + ka * p && qa.y0 < ha.Ty + 1 && qa.y1 > ha.Ty - 1; })) return true;
if (ma.some(function (qa) { return Math.abs(pa.x - qa.x) <= qa.largura * p + ka * p && Math.abs(pa.z - qa.z) <= qa.profundidade * p + ka * p; })) return true;
if (na.some(function (qa) { var ra = Math.cos(qa.rotY), sa = Math.sin(qa.rotY), ta = pa.x - qa.x, ua = pa.z - qa.z, va = ta * ra - ua * sa, wa = ta * sa + ua * ra; return Math.abs(va) <= qa.L * p + ka && Math.abs(wa) <= qa.W * p + ka; })) return true;
if (oa.some(function (qa) { return s(pa, qa) < v(ha.par, "raioCaixa") + ka; })) return true;
return false;
};
}
function U(ha, ia, ja) {
var ka = v(ha.par, "passoMalha"), la = ia.bbox, ma = {}, na = Math.floor((la.x1 - la.x0) / ka), oa = Math.floor((la.z1 - la.z0) / ka), pa = v(ha.par, "afastEsgoto"), qa = T(ha, ia, true), ra = v(ha.par, "raioCaixa") + v(ha.par, "folgaAbertura");
var sa = { h: ka, x0: la.x0 + (la.x1 - la.x0 - na * ka) * p + ka * p, z0: la.z0 + (la.z1 - la.z0 - oa * ka) * p + ka * p, nx: na, nz: oa, cel: {}, R: ia };
for (var ta = 0; ta < na; ta++) for (var ua = 0; ua < oa; ua++) {
var va = { x: sa.x0 + ta * ka, z: sa.z0 + ua * ka }, wa = { p: va, bloq: qa(va), dentro: false, esg: false, emParede: ha.Ws.some(function (xa) { return y(va, xa.p1, xa.p2) < xa.hw; }), perto: ha.Ws.some(function (xa) { return y(va, xa.p1, xa.p2) < xa.hw + ra; }) };
if (!wa.bloq) {
wa.dentro = ha.dentro(va);
wa.esg = ja.some(function (xa) { return y(va, xa.a, xa.b) < pa; });
}
sa.cel[t(ta, ua)] = wa;
}
return sa;
}
function V(ha, ia) {
var ja = null;
for (var ka = 0; ka < ha.nx; ka++) for (var la = 0; la < ha.nz; la++) {
var ma = ha.cel[t(ka, la)]; if (ma.bloq) continue;
var na = s(ma.p, ia); if (!ja || na < ja.d) ja = { i: ka, j: la, d: na };
}
return ja;
}
function W(ha, ia, ja) { var ka = 0; ha.Ws.forEach(function (la) { if (A(ia, ja, la.p1, la.p2)) ka++; }); return ka; }
function X(ha, ia, ja, ka, la) {
var ma = ia.h, na = [[1, 0], [-1, 0], [0, 1], [0, -1]], oa = {}, pa = {}, qa = [];
function ra(Ma, Na) { qa.push({ k: Ma, d: Na }); var Oa = qa.length - 1; while (Oa > 0) { var Pa = (Oa - 1) >> 1; if (qa[Pa].d <= qa[Oa].d) break; var Qa = qa[Pa]; qa[Pa] = qa[Oa]; qa[Oa] = Qa; Oa = Pa; } }
function sa() { var Ma = qa[0], Na = qa.pop(); if (qa.length) { qa[0] = Na; var Oa = 0; for (;;) { var Pa = 2 * Oa + 1, Qa = Pa + 1, Ra = Oa; if (Pa < qa.length && qa[Pa].d < qa[Ra].d) Ra = Pa; if (Qa < qa.length && qa[Qa].d < qa[Ra].d) Ra = Qa; if (Ra === Oa) break; var Sa = qa[Ra]; qa[Ra] = qa[Oa]; qa[Oa] = Sa; Oa = Ra; } } return Ma; }
var ta = {}; ka.forEach(function (Ma) { ta[t(Ma.i, Ma.j)] = 1; });
var ua = t(ja.i, ja.j) + ",-1"; oa[ua] = 0; ra(ua, 0);
var va = null;
while (qa.length) {
var wa = sa(); if (wa.d > (oa[wa.k] == null ? Infinity : oa[wa.k]) + n) continue;
var xa = wa.k.split(","), ya = Number(xa[0]), za = Number(xa[1]), Aa = Number(xa[2]);
if (ta[t(ya, za)]) { va = wa.k; break; }
var Ba = ia.cel[t(ya, za)];
for (var Ca = 0; Ca < na.length; Ca++) {
var Da = ya + na[Ca][0], Ea = za + na[Ca][1], Fa = ia.cel[t(Da, Ea)]; if (!Fa || Fa.bloq) continue;
var Ga = ma * (1 + (la && la[t(Da, Ea)] ? Y : 0) + (Fa.dentro ? v(ha.par, "custoInterior") : 0) + (Fa.esg ? v(ha.par, "custoEsgoto") : 0) + (Fa.emParede ? v(ha.par, "custoEmParede") : 0));
if (Ba.dentro !== Fa.dentro) Ga += 0;
Ga += W(ha, Ba.p, Fa.p) * v(ha.par, "custoParede");
if (Aa >= 0 && Aa !== Ca) Ga += v(ha.par, "custoCurva") + (Fa.perto ? v(ha.par, "custoParede") : 0);
if (Fa.perto) Ga += ma * p;
var Ha = t(Da, Ea) + "," + Ca, Ia = wa.d + Ga;
if (oa[Ha] == null || Ia < oa[Ha] - n) { oa[Ha] = Ia; pa[Ha] = wa.k; ra(Ha, Ia); }
}
}
if (!va) return null;
var Ja = [], Ka = va;
while (Ka) { var La = Ka.split(","); Ja.push({ i: Number(La[0]), j: Number(La[1]) }); Ka = pa[Ka]; }
Ja.reverse();
return Ja.filter(function (Ma, Na) { return Na === 0 || Ma.i !== Ja[Na - 1].i || Ma.j !== Ja[Na - 1].j; });
}
var Y = 50;
function Z(ha, ia, ja, ka, la) {
var ma = U(ha, ia, ka), na = { adj: {}, fontes: [], falhas: [] }, oa = ma.h;
function pa(Aa, Ba) { var Ca = t(Aa.i, Aa.j), Da = t(Ba.i, Ba.j); (na.adj[Ca] = na.adj[Ca] || {})[Da] = 1; (na.adj[Da] = na.adj[Da] || {})[Ca] = 1; }
var qa = ja.map(function (Aa) { var Ba = V(ma, Aa.p); return { f: Aa, c: Ba, d: Ba ? (ia.eixo === "z" ? (ma.cel[t(Ba.i, Ba.j)].p.z - ia.borda) * -ia.sinal : (ma.cel[t(Ba.i, Ba.j)].p.x - ia.borda) * -ia.sinal) : 0 }; });
qa.sort(function (Aa, Ba) { var Ca = Aa.f.tipo === "ralo" ? 1 : 0, Da = Ba.f.tipo === "ralo" ? 1 : 0; return Ca - Da || Ba.d - Aa.d; });
var ra = {}; qa.forEach(function (Aa) { if (Aa.f.tipo === "ralo" && Aa.c) ra[t(Aa.c.i, Aa.c.j)] = 1; });
var sa = []; for (var ta = 0; ta < ma.nx; ta++) for (var ua = 0; ua < ma.nz; ua++) { var va = ma.cel[t(ta, ua)]; if (va.bloq) continue; sa.push({ i: ta, j: ua, e: ia.eixo === "z" ? va.p.z * ia.sinal : va.p.x * ia.sinal }); }
var wa = -Infinity; sa.forEach(function (Aa) { if (Aa.e > wa) wa = Aa.e; });
var xa = sa.filter(function (Aa) { return Aa.e >= wa - n; });
if (la != null) { var ya = xa.slice().sort(function (Aa, Ba) { return Math.abs((ia.eixo === "z" ? ma.cel[t(Aa.i, Aa.j)].p.x : ma.cel[t(Aa.i, Aa.j)].p.z) - la) - Math.abs((ia.eixo === "z" ? ma.cel[t(Ba.i, Ba.j)].p.x : ma.cel[t(Ba.i, Ba.j)].p.z) - la); }); xa = ya.slice(0, 1); }
var za = null;
qa.forEach(function (Aa, Ba) {
if (!Aa.c) { na.falhas.push(Aa.f.id); return; }
var Ca = Ba === 0 || !Object.keys(na.adj).length ? xa : Object.keys(na.adj).map(function (Ga) { var Ha = Ga.split(","); return { i: Number(Ha[0]), j: Number(Ha[1]) }; });
var Da = X(ha, ma, Aa.c, Ca, ra);
if (!Da) { na.falhas.push(Aa.f.id); return; }
if (Ba === 0 || za == null) za = Da[Da.length - 1];
if (Da.length === 1) { var Ea = t(Da[0].i, Da[0].j); na.adj[Ea] = na.adj[Ea] || {}; }
for (var Fa = 1; Fa < Da.length; Fa++) pa(Da[Fa - 1], Da[Fa]);
na.fontes.push({ f: Aa.f, key: t(Aa.c.i, Aa.c.j) });
});
na.G = ma; na.raiz = za ? t(za.i, za.j) : null; na.h = oa;
return na;
}
function _(ha, ia, ja) {
var ka = ja.G, la = ja.adj, ma = ja.raiz; if (!ma) return null;
var na = function (Ea) { var Fa = Ea.split(","); return ka.cel[t(Number(Fa[0]), Number(Fa[1]))].p; };
var oa = {}; ja.fontes.forEach(function (Ea) { oa[Ea.key] = Ea.f; });
var pa = {}, qa = [], ra = [ma]; pa[ma] = null;
while (ra.length) { var sa = ra.shift(); qa.push(sa); Object.keys(la[sa] || {}).forEach(function (Ea) { if (!(Ea in pa)) { pa[Ea] = sa; ra.push(Ea); } }); }
var ta = {}; qa.forEach(function (Ea) { ta[Ea] = []; });
qa.forEach(function (Ea) { if (pa[Ea]) ta[pa[Ea]].push(Ea); });
function ua(Ea) {
if (Ea === ma || oa[Ea]) return true;
if (ta[Ea].length !== 1 || !pa[Ea]) return true;
var Fa = na(pa[Ea]), Ga = na(Ea), Ha = na(ta[Ea][0]);
return Math.abs((Ga.x - Fa.x) * (Ha.z - Ga.z) - (Ga.z - Fa.z) * (Ha.x - Ga.x)) > n;
}
var va = {}, wa = [];
qa.forEach(function (Ea) { if (ua(Ea)) { var Fa = na(Ea); va[Ea] = { key: Ea, x: q(Fa.x), z: q(Fa.z), origem: oa[Ea] || null, tipo: Ea === ma ? "saida" : (oa[Ea] ? (oa[Ea].tipo === "ralo" ? "ralo" : "origem") : (ta[Ea].length > 1 ? "juncao" : "curva")), pai: null, L: 0 }; wa.push(va[Ea]); } });
wa.forEach(function (Ea) {
if (Ea.key === ma) return;
var Fa = pa[Ea.key], Ga = s(na(Ea.key), na(Fa));
while (!va[Fa]) { var Ha = pa[Fa]; Ga += s(na(Fa), na(Ha)); Fa = Ha; }
Ea.pai = Fa; Ea.L = Ga;
});
var xa = v(ha.par, "distCaixas"), ya = true, za = 0;
function Aa(Ea) { delete va[Ea.key]; wa.splice(wa.indexOf(Ea), 1); }
while (ya && za++ < 500) {
ya = false;
for (var Ba = 0; Ba < wa.length && !ya; Ba++) {
var Ca = wa[Ba]; if (Ca.pai == null) continue;
var Da = va[Ca.pai]; if (!Da || Ca.L >= xa - n) continue;
if (Ca.tipo === "curva" || Ca.tipo === "juncao") {
wa.forEach(function (Ea) { if (Ea.pai === Ca.key) { Ea.pai = Da.key; Ea.L = s(Ea, Da); } });
Aa(Ca); ya = true;
} else if (Ca.tipo === "origem" && Da.tipo === "origem") {
Da.extras = (Da.extras || []).concat([Ca.origem]).concat(Ca.extras || []);
wa.forEach(function (Ea) { if (Ea !== Ca && Ea.pai === Ca.key) { Ea.pai = Da.key; Ea.L = s(Ea, Da); } });
Aa(Ca); ya = true;
} else if (Ca.tipo === "origem" && (Da.tipo === "curva" || Da.tipo === "juncao")) {
wa.forEach(function (Ea) { if (Ea !== Ca && Ea.pai === Da.key) { Ea.pai = Ca.key; Ea.L = s(Ea, Ca); } });
Ca.pai = Da.pai; Ca.L = Da.pai != null ? s(Ca, va[Da.pai]) : 0;
Aa(Da); ya = true;
}
}
}
wa.forEach(function (Ea) { if (Ea.pai != null && Ea.L < xa - n) ha.aviso("As caixas " + (Ea.origem ? Ea.origem.id : Ea.tipo) + " e a vizinha ficam a " + r(Ea.L) + " m (menos que o diâmetro da caixa de " + r(xa) + " m): ajustar à mão.", []); });
return { nos: va, lista: wa, raizKey: ma };
}
function $(ha, ia, ja, ka, la, ma, na) {
var oa = { ops: [], caixas: [], tubos: [], redes: [] };
var pa = ha.decAdot, qa = "pvc_serie_r", ra = ha.dnH, sa = v(ha.par, "raioCaixa");
var ta = la.nos, ua = la.lista;
var va = {};
ua.forEach(function (Aa) {
if (!Aa.origem) return;
var Ba = [Aa.origem].concat(j(Aa.extras)).map(function (Ca) { return Ca.tipo === "pe" ? Ca.yPe : q(ha.Ty - v(ha.par, "profPe")); });
va[Aa.key] = Math.min.apply(null, Ba);
});
var wa = {}; ua.forEach(function (Aa) { wa[Aa.key] = []; });
ua.forEach(function (Aa) { if (Aa.pai != null) wa[Aa.pai].push(Aa); });
var xa = {}, ya = {};
function za(Aa) {
var Ba = []; if (va[Aa.key] != null) Ba.push(va[Aa.key]);
wa[Aa.key].forEach(function (Ca) { za(Ca); ya[Ca.key] = q(xa[Ca.key] - pa * Ca.L / 100); Ba.push(ya[Ca.key]); });
xa[Aa.key] = Ba.length ? Math.min.apply(null, Ba) : q(ha.Ty - v(ha.par, "profPe"));
}
if (pa != null && ta[la.raizKey]) za(ta[la.raizKey]);
return { inv: xa, entrada: ya, filhosDe: wa };
}
function aa(ha) {
var ia = [];
j(ha && ha.instalacoes && ha.instalacoes.trechos).forEach(function (ja) {
if (ja.sistema !== "esgoto" && ja.sistema !== "ventilacao") return;
if (Math.abs(ja.p2.y - ja.p1.y) > s({ x: ja.p1.x, z: ja.p1.z }, { x: ja.p2.x, z: ja.p2.z }) * 2 && s({ x: ja.p1.x, z: ja.p1.z }, { x: ja.p2.x, z: ja.p2.z }) < 0.05) return;
ia.push({ id: ja.id, a: { x: ja.p1.x, z: ja.p1.z }, b: { x: ja.p2.x, z: ja.p2.z }, ya: ja.p1.y, yb: ja.p2.y, dn: ja.dn, sistema: ja.sistema });
});
return ia;
}
function ba(ha, ia) {
var ja = C(ha, ia), ka = { ok: false, ops: [], descidas: [], caixas: [], ralos: [], redes: [], saida: null, avisos: ja.avisos, pendencias: ja.pend, premissas: ja.premissas, decisoes: ja.decisoes, normas: [] };
if (!ja.B || !ja.HE || !ja.HI) { ja.pendencia("pluvial.motores", "os motores do biminst/embutido/implantação não carregaram"); return ka; }
var la = j(ha.condutores).filter(function (ta) { return ta && ta.ok; });
var ma = aa(ha);
var na = E(ja, la.length ? la.map(function (ta) { return { x: ta.x, z: ta.z }; }) : [{ x: 0, z: 0 }]);
var oa = O(ja, na);
ja.premissa("rua", "lado " + na.lado + " do lote (" + na.origem + "), divisa em " + (na.eixo === "z" ? "z" : "x") + " = " + r(na.borda) + " m");
var pa = S(ja, na);
var qa = [];
oa.forEach(function (ta) { if (ta.Q && ta.yPe != null) qa.push({ id: "pe-" + ta.id, tipo: "pe", p: ta.Q, yPe: ta.yPe, ref: ta }); });
pa.forEach(function (ta) { qa.push({ id: ta.id, tipo: "ralo", p: { x: ta.x, z: ta.z }, ref: ta }); });
var ra = null, sa = null;
if (qa.length && ja.decAdot != null) {
ra = Z(ja, na, qa, ma.filter(function (ta) { return true; }), ia && ia.saidaAlong != null ? ia.saidaAlong : (ja.par.saidaAlong != null ? ja.par.saidaAlong : null));
ra.falhas.forEach(function (ta) { ja.pendencia("pluvial.rede." + ta, "sem caminho livre da origem " + ta + " até a rua: traçar à mão", [ta]); });
sa = _(ja, na, ra);
}
if (sa) da(ja, na, oa, pa, sa, ma, ka);
else if (qa.length && ja.decAdot != null) ja.pendencia("pluvial.rede", "não consegui traçar a rede até a rua");
ka.descidas = oa.map(function (ta) { return { id: ta.id, condutor: ta.condutor, calha: ta.calha, via: ta.via, parede: ta.parede || null, dist: ta.dist, nota: ta.nota || null, shaft: ta.shaft || null, dn: ta.dn, de: ta.de, bocal: ta.bocal, Pv: ta.Pv || null, Q: ta.Q || null, yPe: ta.yPe == null ? null : ta.yPe, baldrames: ta.baldrames || [] }; });
ka.ralos = pa; ka.rua = { lado: na.lado, borda: na.borda, origem: na.origem };
ka.normas = ja.ctxN ? ja.ctxN.normas() : [];
if (ja.ctxN) ja.ctxN.pendencias().forEach(function (ta) { ja.pendencia(ta.chave, ta.motivo, []); });
ka.ok = ka.ops.length > 0 && oa.every(function (ta) { return ta.via !== "pendente"; });
return ka;
}
function ca(ha, ia) { return (ha.origem && ha.origem.id === ia) || j(ha.extras).some(function (ja) { return ja && ja.id === ia; }); }
function da(ha, ia, ja, ka, la, ma, na) {
var oa = la.nos, pa = la.lista, qa = ha.decAdot, ra = ha.dnH, sa = v(ha.par, "raioCaixa");
var ta = $(ha, ia, ja, ka, la, ma);
var ua = ta.inv, va = ta.entrada, wa = ta.filhosDe;
var xa = {};
function ya(Xa) { if (xa[Xa.key] != null) return xa[Xa.key]; var Ya = Xa.pai == null ? 0 : Xa.L + ya(oa[Xa.pai]); xa[Xa.key] = Ya; return Ya; }
pa.forEach(ya);
var za = pa.slice().sort(function (Xa, Ya) { return xa[Ya.key] - xa[Xa.key] || (Xa.x - Ya.x) || (Xa.z - Ya.z); });
var Aa = v(ha.par, "distCaixas"), Ba = T(ha, ia), Ca = Aa * v(ha.par, "folgaRalo");
pa.forEach(function (Xa) {
if (Xa.tipo !== "ralo" || Xa.pai == null) return;
var Ya = oa[Xa.pai], Za = pa.filter(function (gb) { return gb.tipo !== "ralo"; });
function _a(gb) { return !ha.dentro(gb) && !Ba(gb) && Za.every(function (hb) { return s(gb, hb) >= Ca - n; }); }
if (_a(Xa)) return;
var $a = Za.slice().sort(function (gb, hb) { return s(Xa, gb) - s(Xa, hb); })[0] || Ya, ab = s(Xa, $a);
var bb = ab > n ? { x: (Xa.x - $a.x) / ab, z: (Xa.z - $a.z) / ab } : { x: 0, z: 1 }, cb = null;
var db = [bb, { x: -bb.z, z: bb.x }, { x: bb.z, z: -bb.x }, { x: -bb.x, z: -bb.z }];
for (var eb = 1; eb <= 8 && !cb; eb++) {
var fb = Ca + eb * v(ha.par, "passoBusca");
db.forEach(function (gb) { if (cb) return; var hb = { x: q($a.x + gb.x * fb), z: q($a.z + gb.z * fb) }; if (_a(hb)) cb = hb; });
}
if (cb) { Xa.x = cb.x; Xa.z = cb.z; Xa.L = s(Xa, Ya); ha.aviso("O ralo " + (Xa.origem && Xa.origem.id) + " foi afastado das caixas (mínimo " + r(Ca) + " m): o ralo não pode cair na captura da caixa.", []); }
else ha.pendencia("pluvial.ralo.perto." + (Xa.origem && Xa.origem.id), "o ralo está a menos de " + r(Ca) + " m de uma caixa e não achei lugar livre para afastá-lo", []);
});
var Da = za.filter(function (Xa) { return Xa.tipo !== "ralo"; });
Da.forEach(function (Xa, Ya) { Xa.idx = Ya + 1; Xa.nome = "CP-" + (Ya + 1 < 10 ? "0" : "") + (Ya + 1); Xa.id = "ap-cx" + (Ya + 1); });
var Ea = [], Fa = [];
ja.forEach(function (Xa) { j(Xa.ops).forEach(function (Ya) { Ea.push(Ya); }); });
var Ga = q(ha.Ty), Ha = D(ra) * p;
pa.forEach(function (Xa) {
if (Xa.tipo === "ralo") return;
var Ya = [ua[Xa.key]]; (wa[Xa.key] || []).forEach(function (ab) { Ya.push(va[ab.key]); });
var Za = Math.min.apply(null, Ya), _a = q(Ga - Za + Ha + v(ha.par, "folgaBaldrame") * 2);
[Xa.origem].concat(j(Xa.extras)).forEach(function (ab) { if (ab && ab.tipo === "pe") _a = Math.max(_a, q(Ga - ab.yPe + Ha + v(ha.par, "folgaBaldrame") * 2)); });
var $a = { op: "peca", id: Xa.id, peca: "caixa_inspecao", sistema: "pluvial", x: Xa.x, y: Ga, z: Xa.z, prof: _a, tipoCaixa: ha.par.tipoCaixa && ha.par.tipoCaixa !== "tigre" ? ha.par.tipoCaixa : "alvenaria", tampa: ha.par.tampa === "ferro" ? "ferro" : "concreto", nome: Xa.nome };
Ea.push($a);
na.caixas.push({ id: Xa.id, nome: Xa.nome, tipo: Xa.tipo, x: Xa.x, z: Xa.z, yTampa: Ga, prof: _a, invert: ua[Xa.key], origem: Xa.origem ? [Xa.origem.id].concat(j(Xa.extras).map(function (ab) { return ab.id; })) : null });
});
var Ia = 0;
pa.forEach(function (Xa) {
if (Xa.pai == null) return;
var Ya = oa[Xa.pai], Za = ua[Xa.key], _a = q(Za - qa * Xa.L / 100);
var $a = "ap-r" + (++Ia);
Ea.push({ op: "trecho", id: $a, sistema: "pluvial", material: "pvc_serie_r", dn: ra, p1: { x: Xa.x, y: Za, z: Xa.z }, p2: { x: Ya.x, y: _a, z: Ya.z } });
na.redes.push({ id: $a, de: Xa.nome || ("ralo " + (Xa.origem && Xa.origem.id)), para: Ya.nome, comprimento: q(s(Xa, Ya)), dn: ra, declividade_pct: q(qa), y1: Za, y2: _a });
});
var Ja = oa[la.raizKey], Ka = ua[Ja.key];
var La = ha.o.calcada != null ? k(ha.o.calcada, null) : (ha.par.calcada != null ? k(ha.par.calcada, null) : null), Ma = La != null ? La : v(ha.par, "esperaSaida");
var Na = ia.eixo === "z" ? { x: Ja.x, z: ia.borda } : { x: ia.borda, z: Ja.z }, Oa = ia.eixo === "z" ? { x: Ja.x, z: ia.borda + ia.sinal * Ma } : { x: ia.borda + ia.sinal * Ma, z: Ja.z };
var Pa = s(Ja, Oa), Qa = q(Ka - qa * Pa / 100);
Ea.push({ op: "trecho", id: "ap-saida", sistema: "pluvial", material: "pvc_serie_r", dn: ra, p1: { x: Ja.x, y: Ka, z: Ja.z }, p2: { x: q(Oa.x), y: Qa, z: q(Oa.z) }, continua: "p2" });
na.saida = { caixa: Ja.nome, x: q(Oa.x), z: q(Oa.z), y: Qa, divisa: { x: q(Na.x), z: q(Na.z) }, espera_m: q(Pa), profundidade: q(ha.Ty - Qa), lado: ia.lado, calcada_informada: La != null };
ha.pendencia("pluvial.saida", "ESPERA na " + (La != null ? "guia (largura do passeio informada: " + r(La) + " m)" : "divisa + " + r(Ma) + " m (largura do passeio NÃO informada)") + " em (" + r(Oa.x) + "; " + r(Oa.z) + "), cota do eixo " + r(Qa) + " m: a posição e a cota da sarjeta/boca de lobo da rua não estão no modelo — confirmar por levantamento antes de executar", [Ja.nome]);
if (ha.Ty - Qa > v(ha.par, "profMaxRede") + n) ha.aviso("A rede chega à saída com o eixo a " + r(ha.Ty - Qa) + " m abaixo do terreno (acima de " + r(v(ha.par, "profMaxRede")) + " m): rever o traçado ou rebaixar a rua.", [Ja.nome]);
ja.forEach(function (Xa) {
if (Xa.via === "pendente" || !Xa.Q) return;
var Ya = pa.filter(function (jb) { return ca(jb, "pe-" + Xa.id); })[0]; if (!Ya) return;
var Za = ua[Ya.key], _a = Xa.Pv, $a = Xa.bocal, ab = qa, bb = s(_a, Ya), cb = q(Za + ab * bb / 100);
var db = $a.y, eb = s($a, _a), fb = eb > v(ha.par, "passoBusca") * p ? q(Math.max(ab, Xa.declDesvio || 0) * eb / 100) : 0;
var gb = { jog: "ap-" + Xa.id + "-jog", v: "ap-" + Xa.id + "-v", s: "ap-" + Xa.id + "-s" }, hb = null;
if (fb > 0) { Ea.push({ op: "trecho", id: gb.jog, sistema: "pluvial", material: "pvc_serie_r", dn: Xa.dn, p1: { x: $a.x, y: $a.y, z: $a.z }, p2: { x: _a.x, y: q($a.y - fb), z: _a.z }, continua: "p1" }); hb = gb.jog; }
var ib = fb > 0 ? q($a.y - fb) : $a.y;
Ea.push({ op: "trecho", id: gb.v, sistema: "pluvial", material: "pvc_serie_r", dn: Xa.dn, p1: { x: _a.x, y: ib, z: _a.z }, p2: { x: _a.x, y: cb, z: _a.z }, continua: fb > 0 ? undefined : "p1" });
if (!hb) hb = gb.v;
Ea.push({ op: "trecho", id: gb.s, sistema: "pluvial", material: "pvc_serie_r", dn: Xa.dn, p1: { x: _a.x, y: cb, z: _a.z }, p2: { x: Ya.x, y: Za, z: Ya.z } });
Ea.push({ op: "condutor", id: Xa.condutor, trecho: hb });
Xa.trechos = [fb > 0 ? gb.jog : null, gb.v, gb.s].filter(Boolean);
Xa.caixa = Ya.nome;
na.redes.push({ id: gb.s, de: "descida " + Xa.id, para: Ya.nome, comprimento: q(bb), dn: Xa.dn, declividade_pct: q(ab), y1: cb, y2: Za });
});
ka.forEach(function (Xa) {
var Ya = pa.filter(function (Za) { return ca(Za, Xa.id); })[0]; if (!Ya) return;
Xa.x = Ya.x; Xa.z = Ya.z; Xa.caixa = oa[Ya.pai] ? oa[Ya.pai].nome : null; Xa.yEixo = ua[Ya.key];
Ea.push({ op: "peca", id: "ap-" + Xa.id, peca: "ralo_sifonado", sistema: "pluvial", x: Xa.x, y: Xa.yTampa, z: Xa.z, nome: Xa.nome });
});
var Ra = {}; Ea.forEach(function (Xa) { Ra[Xa.id] = 1; });
var Sa = {}; ja.forEach(function (Xa) { if (Xa.via !== "pendente" && Xa.Q && Xa.trechoAntigo) Sa[l(Xa.trechoAntigo)] = 1; });
var Ta = [];
j(ha.estado.instalacoes && ha.estado.instalacoes.trechos).concat(j(ha.estado.instalacoes && ha.estado.instalacoes.pecas)).forEach(function (Xa) {
if (Xa.sistema !== "pluvial") return;
if (/^ap-/.test(l(Xa.id)) || Sa[l(Xa.id)] || Sa[l(Xa.id).replace(/-(dv|v)$/, "")]) Ta.push(Xa.id);
});
j(ha.estado.caixas).forEach(function (Xa) { if (Xa && /^ap-shaft-/.test(l(Xa.id)) && !Ra[Xa.id]) Ta.push(Xa.id); });
var Ua = Ta.filter(function (Xa) { return !Ra[Xa]; }).map(function (Xa) { return { op: "apagar", id: Xa }; });
var Va = Ta.filter(function (Xa) { return Ra[Xa]; }).map(function (Xa) { return { op: "apagar", id: Xa }; });
na.ops = Ua.concat(Va).concat(Ea);
ha.decide("pluvial.rede", na.caixas.length + " caixa(s) pluvial(is) CP-01…CP-" + (na.caixas.length < 10 ? "0" : "") + na.caixas.length + " de montante para jusante; " + na.redes.length + " trecho(s); saída no lado " + ia.lado + ".");
ha.premissa("declividade da rede", r(qa) + " % (mínima da NBR 10844 × " + r(v(ha.par, "margemDecl")) + " para absorver o arredondamento); DN inicial " + ra + " — o dimensionamento (NBR 10844) corrige o DN");
ha.premissa("cobrimento", "eixo do tubo a " + r(v(ha.par, "profPe")) + " m do terreno na origem (critério de projeto; sem valor de norma no acervo)");
ha.premissa("afastamento do esgoto", "mínimo " + r(v(ha.par, "afastEsgoto")) + " m em planta e " + r(v(ha.par, "folgaCruzamento")) + " m na vertical (critério; cruzamento só em cotas diferentes)");
ha.premissa("pluvial nunca ligado ao esgoto", "rede própria, caixas próprias (CP), saída própria");
var Wa = 0;
pa.forEach(function (Xa) { if (Xa.pai == null) return; var Ya = oa[Xa.pai], Za = Math.max(1, Math.ceil(s(Xa, Ya) / 0.10)); for (var _a = 0; _a < Za; _a++) { var $a = { x: Xa.x + (Ya.x - Xa.x) * (_a + p) / Za, z: Xa.z + (Ya.z - Xa.z) * (_a + p) / Za }; if (ha.dentro($a)) Wa += s(Xa, Ya) / Za; } });
if (Wa > n) { na.sobCasa_m = q(Wa); ha.aviso("A rede passa SOB a edificação em " + r(Wa) + " m: não achei caminho todo pela área externa. Verificar o cruzamento com baldrames/fundação e manter as caixas de inspeção do lado de fora.", []); }
na.cruzamentos = ea(ha, na, ma);
na.cruzamentos.forEach(function (Xa) { if (!Xa.ok) ha.aviso("Cruzamento pluvial " + Xa.pluvial + " × esgoto " + Xa.esgoto + ": separação vertical de " + r(Xa.dy) + " m (mínimo " + r(Xa.min) + " m) — mudar a cota ou o traçado.", [Xa.pluvial, Xa.esgoto]); });
}
function ea(ha, ia, ja) {
var ka = ia.ops.filter(function (ma) { return ma.op === "trecho" && ma.sistema === "pluvial"; }), la = [];
ka.forEach(function (ma) {
var na = { x: ma.p1.x, z: ma.p1.z }, oa = { x: ma.p2.x, z: ma.p2.z };
if (s(na, oa) < v(ha.par, "passoBusca") * p) return;
ja.forEach(function (pa) {
var qa = A(na, oa, pa.a, pa.b); if (!qa) return;
var ra = ma.p1.y + (ma.p2.y - ma.p1.y) * qa.t, sa = pa.ya + (pa.yb - pa.ya) * qa.u, ta = Math.abs(ra - sa) - (D(ma.dn || 100) + D(k(pa.dn, 100))) * p, ua = v(ha.par, "folgaCruzamento");
la.push({ pluvial: ma.id, esgoto: pa.id, x: q(qa.x), z: q(qa.z), yPluvial: q(ra), yEsgoto: q(sa), dy: q(ta), min: ua, ok: ta >= ua - n });
});
});
return la;
}
function fa(ha, ia) {
ia = ia || {};
var ja = ia.parametros || {}, ka = { ok: true, achados: [], pluvial: 0, cruzamentos: [], ligadoAoEsgoto: [], perto: [], semSaida: [] };
var la = ha && ha.instalacoes || {}, ma = j(la.trechos).filter(function (ra) { return ra.sistema === "pluvial" && l(ra.id).indexOf("ap-") === 0; });
var na = aa(ha);
ka.pluvial = ma.length;
var oa = 0.30;
var pa = j(la.pecas).filter(function (ra) { return ra.sistema === "esgoto" || ra.peca === "caixa_gordura"; });
ma.forEach(function (ra) {
[ra.p1, ra.p2].forEach(function (ua) {
na.forEach(function (va) { [va.a, va.b].forEach(function (wa) { if (s({ x: ua.x, z: ua.z }, wa) < n * 100 && Math.abs(ua.y - (wa === va.a ? va.ya : va.yb)) < oa) ka.ligadoAoEsgoto.push(ra.id + " × " + va.id); }); });
pa.forEach(function (va) { if (s({ x: ua.x, z: ua.z }, va) < oa && Math.abs(ua.y - va.y) < k(va.prof, 0.6) + 0.1) ka.ligadoAoEsgoto.push(ra.id + " × peça " + va.id); });
});
var sa = { x: ra.p1.x, z: ra.p1.z }, ta = { x: ra.p2.x, z: ra.p2.z };
if (s(sa, ta) < n * 100) return;
na.forEach(function (ua) {
var va = A(sa, ta, ua.a, ua.b);
if (va) {
var wa = ra.p1.y + (ra.p2.y - ra.p1.y) * va.t, xa = ua.ya + (ua.yb - ua.ya) * va.u, ya = Math.abs(wa - xa) - (D(ra.dn || 100) + D(k(ua.dn, 100))) * p, za = v(ja, "folgaCruzamento");
ka.cruzamentos.push({ pluvial: ra.id, esgoto: ua.id, dy: q(ya), ok: ya >= za - n });
} else {
var Aa = Math.min(y(sa, ua.a, ua.b), y(ta, ua.a, ua.b), y(ua.a, sa, ta), y(ua.b, sa, ta));
if (Aa < v(ja, "afastEsgoto") - n) ka.perto.push({ pluvial: ra.id, esgoto: ua.id, dist: q(Aa) });
}
});
});
var qa = {}; ma.forEach(function (ra) { var sa = q(ra.p1.x) + "," + q(ra.p1.z); (qa[sa] = qa[sa] || []).push(ra); });
ma.forEach(function (ra) {
if (Math.abs(ra.p2.y - ra.p1.y) > 0 && s({ x: ra.p1.x, z: ra.p1.z }, { x: ra.p2.x, z: ra.p2.z }) < n * 100) return;
var sa = {}, ta = ra, ua = false, va = 0;
while (ta && va++ < 400) {
if (ta.continua === "p2") { ua = true; break; }
if (sa[ta.id]) break; sa[ta.id] = 1;
var wa = q(ta.p2.x) + "," + q(ta.p2.z), xa = (qa[wa] || []).filter(function (ya) { return ya.id !== ta.id && Math.abs(ya.p1.y - ta.p2.y) < 0.6 && s({ x: ya.p1.x, z: ya.p1.z }, { x: ta.p2.x, z: ta.p2.z }) < n * 100; })[0];
ta = xa;
}
if (!ua) ka.semSaida.push(ra.id);
});
if (ka.ligadoAoEsgoto.length) ka.achados.push("pluvial ligado ao esgoto: " + ka.ligadoAoEsgoto.join("; "));
ka.cruzamentos.filter(function (ra) { return !ra.ok; }).forEach(function (ra) { ka.achados.push("cruzamento sem afastamento vertical: " + ra.pluvial + " × " + ra.esgoto + " (" + r(ra.dy) + " m)"); });
if (ka.perto.length) ka.achados.push(ka.perto.length + " trecho(s) a menos de " + r(v(ja, "afastEsgoto")) + " m do esgoto em planta");
if (ka.semSaida.length) ka.achados.push("trechos que não chegam à saída: " + ka.semSaida.join(", "));
ka.ok = ka.achados.length === 0;
return ka;
}
var ga = { VERSAO: 1, GEO_PLUV: u, planejar: ba, verificar: fa,
_int: { paredesVivas: w, acharPontoNaParede: K, viaShaft: L, contexto: C, ruaDe: E, cruzamentosComEsgoto: ea, esgotoDoEstado: aa, poligonoDoVolume: P, regioesExternas: Q } };
a.HidPluvial = ga;
if (typeof module !== "undefined" && module.exports) module.exports = ga;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
