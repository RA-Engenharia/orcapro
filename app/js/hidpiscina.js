/*RA:3db1c21fcf3290154bb7b1d5e7d1d5be:3ee243cc5166437482e337584bef2519*/
(function (a) {
"use strict";
function b(ka, la) { if (a[ka]) return a[ka]; if (typeof require === "function") { try { return require(la); } catch (ma) {} } return null; }
function c() { return b("HidNormas", "./hidnormas.js"); }
function d() { return b("HidHidraulica", "./hidhidraulica.js"); }
function e() { return b("HidPiscinaDados", "./hidpiscinadados.js") || { itens: [], regras: [], catalogos: [] }; }
function f() { return b("BimInst", "./biminst.js"); }
function g() { return b("BimVolume", "./bimvolume.js"); }
function h(ka) { return Array.isArray(ka) ? ka : []; }
function i(ka, la) { if (ka === null || ka === undefined || ka === "") return la; var ma = Number(ka); return isFinite(ma) ? ma : la; }
function j(ka) { return ka == null ? "" : String(ka); }
function k(ka) { return ka == null ? ka : JSON.parse(JSON.stringify(ka)); }
var l = 10000;
function m(ka) { return Math.round(ka * l) / l; }
function n(ka, la) { var ma = Math.pow(10, la); return Math.round(ka * ma) / ma; }
function o(ka) { return ka == null || !isFinite(ka) ? "—" : (Math.round(ka * 100) / 100).toFixed(2).replace(".", ","); }
function p(ka) { return ka == null || !isFinite(ka) ? "—" : (Math.round(ka * 10) / 10).toFixed(1).replace(".", ","); }
var q = 1e-9;
var r = 3600;
var s = {
bordaLivre: 0.15,
tempAguaSemAquec: 25,
folgaTaxaFiltro: 1,
fracaoSuperficie: 0.5,
ramoDrenoTotal: 1,
margemAmt: 0
};
function t(ka, la) { var ma = ka && ka.geo; return ma && ma[la] != null && isFinite(Number(ma[la])) ? Number(ma[la]) : s[la]; }
function u(ka) { var la = 0; for (var ma = 0; ma < ka.length; ma++) { var na = ka[ma], oa = ka[(ma + 1) % ka.length]; la += na.x * oa.z - oa.x * na.z; } return la / 2; }
function v(ka, la) { var ma = ka.x - la.x, na = ka.z - la.z; return Math.sqrt(ma * ma + na * na); }
function w(ka) {
var la = [];
h(ka).forEach(function (ma) { var na = { x: m(i(ma.x, 0)), z: m(i(ma.z, 0)) }, oa = la[la.length - 1]; if (!oa || v(oa, na) > q) la.push(na); });
if (la.length > 2 && v(la[0], la[la.length - 1]) <= q) la.pop();
return la;
}
function x(ka) {
var la = u(ka), ma = 0, na = 0;
if (Math.abs(la) < q) { ka.forEach(function (ta) { ma += ta.x; na += ta.z; }); return { x: ma / ka.length, z: na / ka.length }; }
for (var oa = 0; oa < ka.length; oa++) { var pa = ka[oa], qa = ka[(oa + 1) % ka.length], ra = pa.x * qa.z - qa.x * pa.z; ma += (pa.x + qa.x) * ra; na += (pa.z + qa.z) * ra; }
var sa = 6;
return { x: ma / (sa * la), z: na / (sa * la) };
}
function y(ka) {
var la = null;
for (var ma = 0; ma < ka.length; ma++) {
var na = ka[ma], oa = ka[(ma + 1) % ka.length], pa = v(na, oa); if (pa < q) continue;
var qa = { x: (oa.x - na.x) / pa, z: (oa.z - na.z) / pa }, ra = { x: -qa.z, z: qa.x }, sa = Infinity, ta = -Infinity, ua = Infinity, va = -Infinity;
ka.forEach(function (xa) { var ya = xa.x * qa.x + xa.z * qa.z, za = xa.x * ra.x + xa.z * ra.z; if (ya < sa) sa = ya; if (ya > ta) ta = ya; if (za < ua) ua = za; if (za > va) va = za; });
var wa = (ta - sa) * (va - ua);
if (!la || wa < la.ar - q) la = { ar: wa, u: qa, v: ra, s0: sa, s1: ta, t0: ua, t1: va };
}
if (!la) return null;
if (la.t1 - la.t0 > la.s1 - la.s0 + q) la = { ar: la.ar, u: la.v, v: { x: -la.v.z, z: la.v.x }, s0: la.t0, s1: la.t1, t0: -la.s1, t1: -la.s0 };
return { u: la.u, v: la.v, s0: la.s0, s1: la.s1, t0: la.t0, t1: la.t1, comprimento: la.s1 - la.s0, largura: la.t1 - la.t0 };
}
function z(ka) {
ka = ka || {};
var la = w(ka.contorno), ma = { ok: false, erros: [] };
if (la.length < 3) { ma.erros.push("contorno com menos de 3 pontos"); return ma; }
if (u(la) < 0) la.reverse();
var na = u(la); if (!(na > q)) { ma.erros.push("contorno sem área"); return ma; }
var oa = y(la), pa = [], qa = 0;
for (var ra = 0; ra < la.length; ra++) {
var sa = la[ra], ta = la[(ra + 1) % la.length], ua = v(sa, ta); if (ua < q) continue;
var va = { x: (ta.x - sa.x) / ua, z: (ta.z - sa.z) / ua };
pa.push({ i: pa.length, a: sa, b: ta, L: m(ua), dir: va, n: { x: va.z, z: -va.x }, meio: { x: (sa.x + ta.x) / 2, z: (sa.z + ta.z) / 2 } });
qa += ua;
}
var wa = i(ka.yBorda, null), xa = i(ka.bordaLivre, null);
var ya = i(ka.profRasa, null), za = i(ka.profFunda, null);
if (ya == null && za != null) ya = za;
if (za == null && ya != null) za = ya;
if (wa == null) ma.erros.push("sem a cota da borda (topo do tanque)");
if (ya == null || !(ya > 0)) ma.erros.push("sem a profundidade da água (rasa/funda)");
var Aa = x(la), Ba = !!ka.fundoInvertido;
function Ca(Ha) {
if (ya == null) return null;
var Ia = Ha.x * oa.u.x + Ha.z * oa.u.z, Ja = oa.comprimento > q ? (Ia - oa.s0) / oa.comprimento : 0;
if (Ba) Ja = 1 - Ja;
Ja = Math.max(0, Math.min(1, Ja));
return ya + (za - ya) * Ja;
}
var Da = Ca(Aa);
ma.ok = !ma.erros.length;
ma.contorno = la; ma.lados = pa; ma.area = m(na); ma.perimetro = m(qa); ma.centroide = { x: m(Aa.x), z: m(Aa.z) }; ma.eixo = oa;
ma.yBorda = wa; ma.bordaLivre = xa; ma.profRasa = ya; ma.profFunda = za; ma.fundoInvertido = Ba;
ma.yAgua = wa != null ? m(wa - (xa != null ? xa : s.bordaLivre)) : null;
ma.bordaLivreAdotada = xa == null;
ma.profMedia = Da != null ? m(Da) : null;
ma.volume = Da != null ? m(na * Da) : null;
ma.prof = Ca;
var Ea = Ba ? oa.s0 : oa.s1, Fa = Ba ? oa.s1 : oa.s0, Ga = (oa.t0 + oa.t1) / 2;
ma.pontoFundo = { x: m(Ea * oa.u.x + Ga * oa.v.x), z: m(Ea * oa.u.z + Ga * oa.v.z) };
ma.pontoRaso = { x: m(Fa * oa.u.x + Ga * oa.v.x), z: m(Fa * oa.u.z + Ga * oa.v.z) };
return ma;
}
function A(ka, la) {
var ma = false;
for (var na = 0, oa = ka.length - 1; na < ka.length; oa = na++) {
var pa = ka[na], qa = ka[oa];
if ((pa.z > la.z) !== (qa.z > la.z) && la.x < (qa.x - pa.x) * (la.z - pa.z) / (qa.z - pa.z) + pa.x) ma = !ma;
}
return ma;
}
var B = /piscin|pool|(^|[^a-zà-ÿ])spa(?![a-zà-ÿ])|ofur/i;
var C = /^\s*(borda|deck|at[eé]rmic|pingadeira|revestim|rejunte|guarda|cerca|escada|parede|muro|tampa|capa|casa de m[aá]q|filtro|bomba|piso|cal[cç]ada)/i, D = 0.8;
function E(ka, la, ma) {
if (ma !== "subtracao" && C.test(j(ka))) return false;
var na = h(la && la.contorno), oa = Infinity;
if (na.length < 3) return false;
na.forEach(function (pa, qa) {
var ra = na[(qa + 1) % na.length], sa = ra.x - pa.x, ta = ra.z - pa.z, ua = Math.sqrt(sa * sa + ta * ta); if (!(ua > q)) return;
var va = Infinity, wa = -Infinity; na.forEach(function (xa) { var ya = ((xa.x - pa.x) * ta - (xa.z - pa.z) * sa) / ua; va = Math.min(va, ya); wa = Math.max(wa, ya); });
oa = Math.min(oa, wa - va);
});
return oa >= D;
}
function F(ka) {
var la = g(); if (!la || !la.prismaDe) return null;
var ma = null; try { ma = la.prismaDe(ka); } catch (ra) { ma = null; }
if (!ma || !ma.plano || !ma.plano.n) return null;
var na = ma.plano.n; if (Math.abs(Math.abs(na[1]) - 1) > 1e-6) return null;
var oa = ma.contorno.map(function (ra) { var sa = la.doPlano(ma.plano, ra); return { x: sa[0], z: sa[2] }; });
var pa = ma.plano.o[1], qa = pa + na[1] * ma.altura;
return { contorno: oa, yTopo: Math.max(pa, qa), yFundo: Math.min(pa, qa) };
}
function G(ka) {
var la = Math.cos(i(ka.rotY, 0)), ma = Math.sin(i(ka.rotY, 0)), na = i(ka.comprimento, 0) / 2, oa = i(ka.espessura, 0) / 2;
if (!(na > 0) || !(oa > 0)) return null;
var pa = [[-na, -oa], [na, -oa], [na, oa], [-na, oa]].map(function (qa) { return { x: ka.cx + qa[0] * la + qa[1] * ma, z: ka.cz - qa[0] * ma + qa[1] * la }; });
return { contorno: pa, yTopo: ka.cy + i(ka.altura, 0) / 2, yFundo: ka.cy - i(ka.altura, 0) / 2 };
}
function H(ka, la) {
var ma = [];
h(ka && ka.volumes).forEach(function (na) {
var oa = B.test(j(na.nome)) || B.test(j(na.material));
if (oa) { var pa = F(na.receita); if (pa) ma.push({ origem: "volume", ref: { tipo: "volume", id: na.id }, nome: na.nome || "Piscina", prisma: pa, confianca: "alta", motivo: "volume \"" + (na.nome || na.id) + "\" (extrusão horizontal)" }); }
var qa = na.receita;
if (qa && qa.forma === "bool" && qa.tipo === "subtracao") {
var ra = F(qa.b);
if (ra) ma.push({ origem: "subtracao", ref: { tipo: "volume", id: na.id }, nome: (na.nome || "Volume") + " (recorte)", prisma: ra, confianca: oa ? "alta" : "media", motivo: "recorte (subtração) em \"" + (na.nome || na.id) + "\" — confirme se é a piscina", subtracao: true });
}
});
h(ka && ka.caixas).forEach(function (na) {
if (!na || !B.test(j(na.nome) + " " + j(na.descricao) + " " + j(na.tipoNome))) return;
var oa = G(na); if (oa) ma.push({ origem: "caixa", ref: { tipo: "caixa", id: na.id }, nome: na.nome || "Piscina", prisma: oa, confianca: "alta", motivo: na.tipo + " \"" + (na.nome || na.id) + "\"" });
});
h(la && la.elementosIfc).forEach(function (na) {
if (!na || !B.test(j(na.nome)) || !Array.isArray(na.min) || !Array.isArray(na.max)) return;
var oa = i(na.min[0], 0), pa = i(na.max[0], 0), qa = i(na.min[2], 0), ra = i(na.max[2], 0);
if (!(pa - oa > q) || !(ra - qa > q)) return;
ma.push({ origem: "ifc", ref: { tipo: "ifc", id: na.uid }, nome: na.nome, prisma: { contorno: [{ x: oa, z: qa }, { x: pa, z: qa }, { x: pa, z: ra }, { x: oa, z: ra }], yTopo: i(na.max[1], 0), yFundo: i(na.min[1], 0) },
confianca: "media", motivo: "elemento IFC \"" + na.nome + "\" — contorno pela CAIXA ENVOLVENTE (forma curva/irregular: desenhe o contorno)" });
});
return ma;
}
function I(ka, la, ma) {
var na = { contorno: ka.contorno, yBorda: ka.yBorda, bordaLivre: ka.bordaLivre, profRasa: ka.profRasa, profFunda: ka.profFunda, fundoInvertido: !!(ka.params && ka.params.fundoInvertido) }, oa = "desenhado";
if (ka.ref) {
var pa = H(la, ma).filter(function (ta) { return ta.ref.tipo === ka.ref.tipo && String(ta.ref.id) === String(ka.ref.id); })[0];
if (pa) {
oa = pa.origem;
na.contorno = pa.prisma.contorno;
if (na.yBorda == null) na.yBorda = m(pa.prisma.yTopo);
var qa = pa.prisma.yTopo - pa.prisma.yFundo, ra = na.bordaLivre != null ? na.bordaLivre : s.bordaLivre;
if (na.profRasa == null) na.profRasa = m(qa - ra);
if (na.profFunda == null) na.profFunda = m(qa - ra);
} else if (!na.contorno) return { ok: false, erros: ["a piscina aponta para " + ka.ref.tipo + " " + ka.ref.id + ", que não está mais no modelo"], id: ka.id };
}
var sa = z(na);
sa.id = ka.id; sa.nome = ka.nome || "Piscina"; sa.origem = oa; sa.ref = ka.ref || null; sa.params = k(ka.params || {}); sa.cm = ka.cm ? k(ka.cm) : null;
return sa;
}
function J(ka, la) {
var ma = h(ka && ka.hidPiscinas).map(function (pa) { return I(pa, ka, la); });
var na = {}; h(ka && ka.hidPiscinas).forEach(function (pa) { if (pa.ref) na[pa.ref.tipo + ":" + pa.ref.id] = 1; });
var oa = H(ka, la).filter(function (pa) { return !na[pa.ref.tipo + ":" + pa.ref.id] && E(pa.nome, pa.prisma, pa.origem); }).map(function (pa) {
var qa = pa.prisma.yTopo - pa.prisma.yFundo, ra = z({ contorno: pa.prisma.contorno, yBorda: pa.prisma.yTopo, profRasa: qa - s.bordaLivre, profFunda: qa - s.bordaLivre });
ra.origem = pa.origem; ra.ref = pa.ref; ra.nome = pa.nome; ra.confianca = pa.confianca; ra.motivo = pa.motivo; ra.alturaTanque = m(qa);
return ra;
});
return { piscinas: ma, candidatos: oa };
}
function K(ka, la, ma) { var na = ka.linhas(la, null, ma); return na || null; }
function L(ka, la, ma, na) {
var oa = K(ka, la, na); if (!oa) return null;
var pa = oa.filter(function (qa) { return qa.parametro === ma; })[0];
if (!pa || pa.valor == null || !isFinite(Number(pa.valor))) { ka.pendencia(la + "." + ma, "sem o valor \"" + ma + "\" em " + la, na); return null; }
return Number(pa.valor);
}
function M(ka) { var la = c(), ma = la && la.fonte(ka); if (!ma) return ka; var na = ma.tipo === "secundaria"; return (!na && ma.norma ? ma.norma + (ma.edicao ? ":" + ma.edicao : "") : (ma.doc || ma.norma)) + (ma.pagina ? ", " + ma.pagina : "") + (ma.tabela ? ", " + ma.tabela : "") + (na ? " (fonte secundária)" : ""); }
function N(ka) { return h(e().itens).filter(function (la) { return !ka || la.tipo === ka; }); }
function O(ka) { return ka ? (ka.documento || ka.fabricante) + ", " + ka.pagina : ""; }
function P(ka, la, ma) {
var na = K(ka, la, ma); if (!na || !na.length) return null;
return na[0];
}
function Q(ka, la, ma) {
var na = K(ka, "materiais.diametro_interno", ma); if (!na) return null;
var oa = na.filter(function (pa) { return pa.material === "pvc_soldavel" && Number(pa.dn) === Number(la); })[0];
return oa ? Number(oa.di_mm) / 1000 : null;
}
function R() { var ka = f(); return ka && ka.MATERIAIS && ka.MATERIAIS.pvc_soldavel ? ka.MATERIAIS.pvc_soldavel.dns.slice() : []; }
function S(ka, la, ma, na, oa) {
var pa = K(ka, "pisc.velocidade_maxima", na), qa = null;
if (pa) { var ra = pa.filter(function (xa) { return xa.conjunto === ma; })[0]; qa = ra ? Number(ra.v_max_m_s) : null; }
var sa = { conjunto: ma, Q: la, vmax: qa, dn: null, di: null, v: null, ok: null };
if (qa == null || !(la > 0)) { sa.ok = null; return sa; }
var ta = R();
for (var ua = 0; ua < ta.length; ua++) {
if (oa != null && ta[ua] < oa) continue;
var va = Q(ka, ta[ua], na); if (!va) continue;
var wa = (la / r) / (Math.PI * va * va / 4);
if (wa <= qa + q) { sa.dn = ta[ua]; sa.di = va; sa.v = m(wa); sa.ok = true; return sa; }
}
sa.ok = false; return sa;
}
function T(ka) {
var la = { "0.5": "1/2", "0.75": "3/4", "1": "1", "1.25": "1 1/4", "1.5": "1 1/2", "2": "2", "2.5": "2 1/2", "3": "3", "4": "4" };
if (typeof ka === "number") ka = la[String(ka)] || String(ka);
var ma = f(), na = ma && ma.BITOLA_REF && ma.BITOLA_REF.pvc_soldavel, oa = String(ka == null ? "" : ka).replace(/["”]/g, "").trim(), pa = null;
if (na) Object.keys(na).forEach(function (qa) { if (na[qa] === oa) pa = Number(qa); });
return pa;
}
function U(ka, la) { return (ka / r) / (Math.PI * la * la / 4); }
function V(ka, la, ma) {
var na = K(ka, "tubo.nbr5648.dimensoes", ma); if (!na) return null;
var oa = na.filter(function (pa) { return Number(pa.de) === Number(la); })[0];
return oa ? Number(oa.dn) : null;
}
function W(ka, la, ma, na) {
var oa = V(ka, la, na), pa = K(ka, "af.comprimento_equivalente_conexoes", na); if (!pa || oa == null) return null;
var qa = pa.filter(function (ta) { return Number(ta.dn_mm) === oa; })[0]; if (!qa) return null;
var ra = 0, sa = [];
Object.keys(ma || {}).forEach(function (ta) { var ua = i(ma[ta], 0); if (!ua) return; if (qa[ta] == null) sa.push(ta); else ra += ua * Number(qa[ta]); });
if (sa.length) ka.pendencia("af.comprimento_equivalente_conexoes", "sem comprimento equivalente de " + sa.join(", ") + " para DN " + oa, na);
return ra;
}
function X(ka, la) {
var ma = K(ka, "materiais.rugosidade", la); if (!ma) return null;
var na = ma.filter(function (oa) { return oa.material === "pvc_soldavel"; })[0];
return na ? Number(na.epsilon_mm) / 1000 : null;
}
function Y(ka, la, ma, na, oa, pa, qa) {
var ra = d(), sa = Q(ka, ma, qa), ta = X(ka, qa), ua = W(ka, ma, oa, qa);
if (!ra || !sa || ta == null) return { ok: false, motivo: "sem DI/rugosidade do PVC soldável DN " + ma };
var va = ra.agua(i(pa, s.tempAguaSemAquec)), wa = i(na, 0) + i(ua, 0);
var xa = ra.darcy(la / r, sa, wa, ta, va.nu);
return { ok: true, hf: m(xa.hf), J: xa.J, v: m(U(la, sa)), L: m(i(na, 0)), Leq: m(i(ua, 0)), di: sa, re: xa.Re, f: xa.f };
}
function Z(ka, la) {
var ma = h(ka).filter(function (ra) { return isFinite(i(ra.q_m3h, NaN)) && isFinite(i(ra.h_mca, NaN)); }).sort(function (ra, sa) { return ra.q_m3h - sa.q_m3h; });
if (ma.length < 2) return null;
if (la < ma[0].q_m3h - q || la > ma[ma.length - 1].q_m3h + q) return null;
for (var na = 1; na < ma.length; na++) if (la <= ma[na].q_m3h + q) { var oa = ma[na - 1], pa = ma[na], qa = (la - oa.q_m3h) / ((pa.q_m3h - oa.q_m3h) || 1); return oa.h_mca + (pa.h_mca - oa.h_mca) * qa; }
return null;
}
function _(ka, la, ma) {
var na = h(ka).filter(function (ya) { return isFinite(i(ya.q_m3h, NaN)); }).sort(function (ya, za) { return ya.q_m3h - za.q_m3h; });
if (na.length < 2) return null;
function oa(ya) { var za = Z(na, ya); return za == null ? null : za - (la + ma * ya * ya); }
var pa = na[0].q_m3h, qa = na[na.length - 1].q_m3h, ra = oa(pa), sa = oa(qa);
if (ra == null || sa == null) return null;
if (ra < 0) return { Q: pa, H: Z(na, pa), foraDaCurva: "abaixo" };
if (sa > 0) return { Q: qa, H: Z(na, qa), foraDaCurva: "acima" };
var ta = 60;
for (var ua = 0; ua < ta; ua++) { var va = (pa + qa) / 2, wa = oa(va); if (wa > 0) pa = va; else qa = va; }
var xa = (pa + qa) / 2;
return { Q: m(xa), H: m(Z(na, xa)) };
}
function $(ka, la, ma) {
var na = K(ka, "pisc.tipologia_coluna", ma); if (!na) return null;
return na.filter(function (oa) { return oa.uso === la; })[0] || null;
}
function aa(ka, la, ma, na) {
var oa = K(ka, "pisc.tempo_filtracao", na); if (!oa) return null;
var pa = oa.filter(function (qa) { return qa.coluna === la && ma > i(qa.prof_de_m, 0) - q && (qa.prof_ate_m == null || ma <= Number(qa.prof_ate_m) + q); });
pa.sort(function (qa, ra) { return i(qa.prof_de_m, 0) - i(ra.prof_de_m, 0); });
return pa[0] || null;
}
function ba(ka, la, ma, na, oa, pa, qa, ra) {
var sa = N(ka).filter(function (xa) { return i(xa.norm.vazao_max_m3h, 0) > 0 && (!na || na.test(xa.descricao)); });
var ta = sa.filter(function (xa) { return new RegExp(ma, "i").test(xa.descricao); });
if (ta.length) sa = ta;
var ua = sa.filter(function (xa) { return i(xa.norm.vazao_max_m3h, 0) >= la - q; }).sort(function (xa, ya) { return i(xa.norm.vazao_max_m3h, 0) - i(ya.norm.vazao_max_m3h, 0) || i(xa.norm.massa_kg, 0) - i(ya.norm.massa_kg, 0); });
var va = ua[0] || sa.sort(function (xa, ya) { return i(ya.norm.vazao_max_m3h, 0) - i(xa.norm.vazao_max_m3h, 0); })[0] || null;
if (!va) return null;
var wa = i(va.norm.vazao_max_m3h, 0);
ra("pisc.disp." + ka, oa + " — " + va.fabricante + " " + va.codigo, o(la), "≤ " + o(wa) + " (vazão máxima do produto)", "m³/h", la <= wa + q, O(va) + "; " + M(pa));
return { id: va.id, fabricante: va.fabricante, codigo: va.codigo, descricao: va.descricao, norm: va.norm, fonte: O(va), q: m(la) };
}
function ca(ka, la) {
var ma = la || {}, na = c(), oa = na.contexto();
var pa = { ok: false, piscina: null, params: k(ma), verificacoes: [], decisoes: [], pendencias: [], avisos: [], memoria: [], normas: [], linhas: {}, dispositivos: {}, equipamentos: {} };
function qa(nc, oc) { pa.decisoes.push({ id: nc, texto: oc }); }
function ra(nc, oc) { pa.avisos.push({ texto: nc, acao: oc || null }); }
function sa(nc, oc, pc, qc, rc, sc, tc, uc) { pa.verificacoes.push({ id: nc, nome: oc, valor: pc, limite: qc, unidade: rc || "", ok: sc, status: sc === true ? "atende" : (sc === false ? "nao_atende" : "pendente"), fonte: tc || "", obs: uc || "" }); }
function ta(nc, oc, pc, qc, rc) { pa.memoria.push({ rotulo: nc, formula: oc, valor: pc, unidade: qc || "", fonte: rc || "" }); }
if (!ka || !ka.ok) { pa.pendencias.push({ chave: "pisc.geometria", motivo: "geometria da piscina incompleta: " + h(ka && ka.erros).join("; ") }); return pa; }
pa.piscina = { id: ka.id, nome: ka.nome, area: ka.area, perimetro: ka.perimetro, volume: ka.volume, profMedia: ka.profMedia, profRasa: ka.profRasa, profFunda: ka.profFunda, yBorda: ka.yBorda, yAgua: ka.yAgua, comprimento: m(ka.eixo.comprimento), largura: m(ka.eixo.largura), origem: ka.origem };
var ua = ma.uso || "residencial_privativa";
ta("Área da superfície da água", "A (contorno do modelo)", o(ka.area), "m²", ka.origem === "desenhado" ? "contorno desenhado" : "modelo (" + ka.origem + ")");
ta("Profundidade média", "fundo plano inclinado: prof(centroide) = " + o(ka.profRasa) + " → " + o(ka.profFunda) + " m", o(ka.profMedia), "m", "geometria");
ta("Volume", "V = A × p_média", o(ka.volume), "m³", "geometria");
if (ka.bordaLivreAdotada) qa("pisc.borda_livre", "Nível da água " + o(s.bordaLivre) + " m abaixo do topo da borda (critério do projetista, o modelo não informa; a NBR 10339 limita a distância a " + o(L(oa, "pisc.tanque", "borda_agua_max_m", "borda livre")) + " m).");
var va = L(oa, "pisc.tanque", "borda_agua_max_m", "borda livre"), wa = ka.bordaLivre != null ? ka.bordaLivre : s.bordaLivre;
sa("pisc.borda_livre", "Distância entre a superfície da água e o topo da borda", o(wa), va != null ? "≤ " + o(va) : "—", "m", va == null ? null : wa <= va + q, M("pisc.tanque"));
var xa = $(oa, ua, "tipologia");
if (!xa) { pa.pendencias.push({ chave: "pisc.tipologia_coluna", motivo: "uso \"" + ua + "\" sem tipologia na tabela" }); }
var ya = xa ? xa.coluna_t4 : null, za = !!ma.altaOcupacao;
if (za && ua !== "residencial_privativa") ya = "alta_ocupacao";
var Aa = ya ? aa(oa, ya, ka.profMedia, "vazão de recirculação") : null, Ba = Aa ? Number(Aa.t_max_h) : null;
if (za && ua === "residencial_privativa") {
var Ca = na.valor("pisc.renovacao_residencial_alta_ocupacao"); oa.consulta("pisc.renovacao_residencial_alta_ocupacao", null, "valor", "alta ocupação residencial");
if (Ca != null) { var Da = 24 / Ca; if (Ba == null || Da < Ba) Ba = Da; qa("pisc.alta_ocupacao", "Residencial privativa com ocupação acima de 1 usuário/2 m²/12 h: renovação mínima de " + Ca + " vezes por dia (Tabela 4, nota a) → tempo máximo " + p(Da) + " h."); }
}
if (ua === "terapeutica") qa("pisc.terapeutica", "Piscina terapêutica tratada como de hospedaria (a NBR 10339 põe hospitais nessa tipologia, 4.2.1 c): tempo de filtração da coluna 'Pública/Coletiva/Hospedaria' e temperatura de hidroterapia.");
var Ea = Ba ? m(ka.volume / Ba) : null;
pa.vazao = { Q_m3h: Ea, t_max_h: Ba, coluna: ya, uso: ua, fonte: M("pisc.tempo_filtracao") };
if (Ea == null) { pa.pendencias.push({ chave: "pisc.tempo_filtracao", motivo: "sem o tempo máximo de filtração: a vazão de recirculação não foi calculada" }); }
else ta("Vazão de recirculação (projeto)", "Q = V / t_máx = " + o(ka.volume) + " / " + p(Ba), o(Ea), "m³/h", M("pisc.tempo_filtracao") + " — coluna " + ya + ", profundidade média " + o(ka.profMedia) + " m");
var Fa = L(oa, "pisc.filtro_areia", "taxa_filtracao_min", "filtro"), Ga = L(oa, "pisc.filtro_areia", "taxa_filtracao_max", "filtro");
var Ha = N("filtro").filter(function (nc) { return i(nc.norm.area_filtrante_m2, 0) > 0 || i(nc.norm.vazao_m3h, 0) > 0; });
var Ia = null;
if (Ea && Ga) {
var Ja = Ha.map(function (nc) {
var oc = i(nc.norm.area_filtrante_m2, null), pc = i(nc.norm.vazao_m3h, null);
if (oc == null && pc != null) oc = null;
return { it: nc, A: oc, qn: pc };
}).filter(function (nc) { return nc.A != null && Ea / nc.A <= Ga + q; });
if (ma.filtro) Ja = Ja.filter(function (nc) { return nc.it.id === ma.filtro; }).concat(Ja.filter(function (nc) { return nc.it.id !== ma.filtro; }));
Ja.sort(function (nc, oc) { return (ma.filtro ? 0 : 0) || nc.A - oc.A; });
if (ma.filtro) { var Ka = Ja.filter(function (nc) { return nc.it.id === ma.filtro; })[0]; if (Ka) Ja = [Ka].concat(Ja.filter(function (nc) { return nc !== Ka; })); }
var La = Ja[0]; pa._candsFiltro = Ja;
if (La) {
Ia = { id: La.it.id, item: La.it, area: La.A, vazaoNominal: La.qn, taxa: m(Ea / La.A) };
var Ma = Ia.taxa <= Ga + q && Ia.taxa >= Fa - q;
sa("pisc.filtro.taxa", "Taxa de filtração na vazão de projeto (" + La.it.fabricante + " " + La.it.codigo + ")", p(Ia.taxa), p(Fa) + " a " + p(Ga), "m³/h/m²", Ma, M("pisc.filtro_areia") + "; filtro: " + O(La.it));
if (Ia.taxa < Fa - q) ra("O menor filtro do catálogo que atende fica com taxa " + p(Ia.taxa) + " m³/h/m² (abaixo de " + p(Fa) + "): filtro grande demais para a vazão — confira com o fabricante ou aumente a vazão.", { tipo: "parametro", campo: "filtro" });
ta("Área filtrante mínima", "A_mín = Q / taxa_máx = " + o(Ea) + " / " + p(Ga), o(Ea / Ga), "m²", M("pisc.filtro_areia"));
ta("Filtro adotado", La.it.fabricante + " " + La.it.codigo + " — área " + o(La.A) + " m²", p(Ia.taxa), "m³/h/m²", O(La.it));
} else if (Ha.length) pa.pendencias.push({ chave: "pisc.catalogo.filtro", motivo: "nenhum filtro do catálogo (com área filtrante impressa) atende " + o(Ea) + " m³/h na taxa máxima de " + p(Ga) + " m³/h/m²" });
else pa.pendencias.push({ chave: "pisc.catalogo.filtro", motivo: "catálogo de filtros de piscina não carregado (dados-fonte/hidro/catalogos/piscina-*.json)" });
}
pa.equipamentos.filtro = Ia ? { id: Ia.id, fabricante: Ia.item.fabricante, codigo: Ia.item.codigo, descricao: Ia.item.descricao, area: Ia.area, taxa: Ia.taxa, vazaoNominal: Ia.vazaoNominal, norm: Ia.item.norm, fonte: O(Ia.item) } : null;
var Na = { n: null }, Oa = L(oa, "pisc.bocal_retorno", "velocidade_saida_min", "retornos"), Pa = L(oa, "pisc.bocal_retorno", "area_por_bocal_m2", "retornos"),
Qa = L(oa, "pisc.bocal_retorno", "volume_por_bocal_m3", "retornos"), Ra = L(oa, "pisc.bocal_retorno", "minimo", "retornos");
if (Pa && Qa && Ra != null) {
var Sa = Math.ceil(ka.area / Pa - q), Ta = Math.ceil(ka.volume / Qa - q);
Na.n = Math.max(Ra, Sa, Ta);
qa("pisc.retornos", "Bocais de retorno: " + Na.n + " (1 a cada " + p(Pa) + " m² dá " + Sa + "; 1 a cada " + p(Qa) + " m³ dá " + Ta + "; mínimo " + Ra + ") — a norma diz 'ou': adotado o MAIOR (lado seguro).");
ta("Bocais de retorno", "n = máx(" + Ra + "; ⌈A/" + p(Pa) + "⌉ = " + Sa + "; ⌈V/" + p(Qa) + "⌉ = " + Ta + ")", Na.n, "un", M("pisc.bocal_retorno"));
}
var Ua = null, Va = xa ? i(xa.area_por_coadeira_m2, null) : null, Wa = ma.succao || "dois_drenos";
if (Va) {
Ua = Math.max(1, Math.ceil(ka.area / Va - q));
if (Wa === "coadeiras") { var Xa = L(oa, "pisc.succao_seguranca", "coadeiras_min_so_coadeira", "sucção só por coadeira"); if (Xa && Ua < Xa) Ua = Xa; }
ta("Coadeiras (skimmers)", "n = ⌈A / " + p(Va) + "⌉" + (Wa === "coadeiras" ? " (sucção só pela superfície: no mínimo 2)" : ""), Ua, "un", M("pisc.coadeira") + " e " + M("pisc.tipologia_coluna"));
}
var Ya = null, Za = L(oa, "pisc.succao_seguranca", "distancia_drenos_min_m", "ralos de fundo");
if (Wa === "dois_drenos") { Ya = L(oa, "pisc.succao_seguranca", "drenos_min_opcao_a", "ralos de fundo"); qa("pisc.succao", "Sucção segura pela opção a) da NBR 10339 5.4.4.8.2: " + Ya + " ralos de fundo com grelha antiaprisionamento, interligados, a no mínimo " + o(Za) + " m de centro a centro, equilibrados (mesmo DN e comprimento de ramo)."); }
else if (Wa === "coadeiras") { Ya = 0; qa("pisc.succao", "Sucção só pela superfície (opção b): " + Ua + " coadeiras, sem ralo de fundo de sucção."); }
else if (Wa === "grelha_nao_bloqueavel") { Ya = 1; qa("pisc.succao", "Sucção por UM ralo de fundo com grelha NÃO BLOQUEÁVEL (opção d): grelha de no mínimo " + o(L(oa, "pisc.succao_seguranca", "grelha_nao_bloqueavel_lado1_m", "grelha")) + " × " + o(L(oa, "pisc.succao_seguranca", "grelha_nao_bloqueavel_lado2_m", "grelha")) + " m."); }
else if (Wa === "tanque_intermediario") { Ya = 1; qa("pisc.succao", "Sucção por um ralo de fundo com TANQUE INTERMEDIÁRIO de sucção indireta (opção c) — o tanque fica a projetar (pendência)."); pa.pendencias.push({ chave: "pisc.tanque_intermediario", motivo: "o tanque intermediário de sucção indireta (Figura 14) não é dimensionado pelo OrçaPRO: projetar à parte" }); }
if (ka.eixo.comprimento < i(Za, 0) && Ya >= 2) pa.pendencias.push({ chave: "pisc.succao_seguranca", motivo: "a piscina tem " + o(ka.eixo.comprimento) + " m no eixo maior: não cabem 2 ralos a " + o(Za) + " m — use a opção b), c) ou d) da NBR 10339 5.4.4.8.2" });
var _a = i(ma.aspiracoes, null);
var $a = P(oa, "pisc.fab.mangueira_aspiracao", "aspiração");
if (_a == null) {
if ($a && i($a.valor, 0) > 0) {
_a = Math.max(1, Math.ceil(ka.eixo.comprimento / (2 * i($a.valor, 1)) - q));
qa("pisc.aspiracao", "Aspirações: " + _a + " — o alcance de cada uma é a mangueira de " + p(i($a.valor, 0)) + " m (" + M("pisc.fab.mangueira_aspiracao") + "); a distribuição confere o ponto mais longe.");
} else {
_a = 1; pa.aspiracaoPorAlcance = true;
qa("pisc.aspiracao", "Aspirações: 1 — o fabricante não publica o comprimento da mangueira; a mangueira do aspirador fica ESPECIFICADA pelo alcance que o tanque exige (do dispositivo ao ponto mais longe, mais a profundidade), para alcançar todas as partes do tanque (NBR 10339 5.4.4.12.3 c).");
}
}
pa.dispositivos = { retornos: Na.n, coadeiras: Ua, ralosFundo: Ya, aspiracoes: _a, distanciaRalos: Za, succao: Wa };
if (Ea) {
var ab = ma.construcao || "alvenaria", bb = L(oa, "pisc.coadeira", "fracao_vazao_tubulacao_min", "coadeiras") || 1;
var cb = Ea * bb, db = Ea * t(ma, "ramoDrenoTotal"), eb = Na.n ? Ea / Na.n : null;
pa.equipamentos.coadeira = ba("skimmer", cb, ab, null, "Coadeira", "pisc.coadeira", pa, sa);
var fb = pa.equipamentos.coadeira, gb = fb ? i(fb.norm.vazao_max_m3h, 0) : 0;
if (Ua && gb > 0 && cb > gb + q) {
var hb = Math.ceil(cb / gb - q);
if (hb > Ua) {
ta("Coadeiras pela vazão", "n = ⌈" + o(cb) + " / " + o(gb) + "⌉ (vazão das coadeiras / vazão máxima do produto)", hb, "un", fb.fonte);
qa("pisc.coadeiras.vazao", "Coadeiras: " + hb + " — pela área seriam " + Ua + ", mas a vazão das coadeiras (" + o(cb) + " m³/h) passa da vazão máxima do produto (" + o(gb) + " m³/h): vale o MAIOR.");
Ua = hb; pa.dispositivos.coadeiras = Ua;
pa.verificacoes = pa.verificacoes.filter(function (nc) { return nc.id !== "pisc.disp.skimmer"; });
pa.equipamentos.coadeira = ba("skimmer", cb / Ua, ab, null, "Coadeira (" + Ua + " em paralelo: a vazão dividida)", "pisc.coadeira", pa, sa);
}
}
if (Ya) pa.equipamentos.ralo = ba("ralo_fundo", db, ab, /aprisionamento/i, "Ralo de fundo (um obstruído: a vazão toda do fundo)", "pisc.ralo_fundo", pa, sa);
pa.equipamentos.aspiracao = ba("aspiracao", Ea, ab, null, "Dispositivo de aspiração (o aspirador puxa a vazão toda)", "pisc.bocal_aspiracao", pa, sa);
if (eb) pa.equipamentos.retorno = ba("retorno", eb, ab, null, "Dispositivo de retorno (Q / n)", "pisc.bocal_retorno", pa, sa);
if (Ya && !pa.equipamentos.ralo) pa.pendencias.push({ chave: "pisc.catalogo.ralo", motivo: "nenhum ralo de fundo com grelha ANTIAPRISIONAMENTO no catálogo atende " + o(db) + " m³/h a 0,5 m/s nas aberturas — use mais ralos ou grelha maior" });
}
if (Ea) {
var ib = L(oa, "pisc.coadeira", "fracao_vazao_tubulacao_min", "coadeiras") || 1;
var jb = Ia ? T(Ia.item.norm.conexao_pol) : null;
function dnDisp(nc) { var oc = pa.equipamentos[nc]; return oc ? T(oc.norm.conexao_pol) : null; }
if (jb) qa("pisc.dn_minimo", "Linhas principais com no mínimo o DN da conexão do filtro (" + Ia.item.codigo + ": " + Ia.item.norm.conexao_pol + "\" = DE " + jb + "): o DN pela velocidade da norma é o MÍNIMO; menor que o bocal do equipamento, nunca.");
pa.linhas.succaoGeral = S(oa, Ea, "succao", "sucção geral (barrilete)", jb);
pa.linhas.coadeira = S(oa, Ea * ib, "succao", "linha de cada coadeira", dnDisp("coadeira") || jb);
qa("pisc.linha_coadeira", "Cada linha de coadeira conduz " + Math.round(ib * 100) + " % da vazão de projeto (NBR 10339 5.4.4.11 d: a tubulação das coadeiras conduz pelo menos isso) — lado seguro: vale para CADA coadeira.");
if (Ya) {
pa.linhas.fundo = S(oa, Ea * t(ma, "ramoDrenoTotal"), "succao", "ralos de fundo", dnDisp("ralo") || jb);
qa("pisc.linha_fundo", "Ramo de cada ralo de fundo e linha do fundo dimensionados para a vazão TOTAL (" + o(Ea) + " m³/h): com um ralo obstruído o outro leva tudo (critério do projetista, lado seguro).");
}
pa.linhas.aspiracao = S(oa, Ea, "succao", "aspiração", dnDisp("aspiracao") || jb);
pa.linhas.recalque = S(oa, Ea, "recalque", "recalque (bomba → filtro → retornos)", jb);
if (Na.n) pa.linhas.retornoRamal = S(oa, Ea / Na.n, "recalque", "ramal de cada retorno", dnDisp("retorno") || jb);
Object.keys(pa.linhas).forEach(function (nc) {
var oc = pa.linhas[nc]; if (!oc) return;
sa("pisc.v." + nc, "Velocidade — " + ({ succaoGeral: "sucção geral", coadeira: "linha de coadeira", fundo: "linha do fundo", aspiracao: "aspiração", recalque: "recalque", retornoRamal: "ramal de retorno" })[nc] + (oc.dn ? " (DN " + oc.dn + ")" : ""), oc.v != null ? o(oc.v) : "—", oc.vmax != null ? "≤ " + p(oc.vmax) : "—", "m/s", oc.ok, M("pisc.velocidade_maxima"));
});
}
var kb = N("retorno")[0] || null;
if (kb && Na.n && Ea) {
var lb = i(kb.norm.orificio_mm, null);
if (lb) { var mb = U(Ea / Na.n, lb / 1000); sa("pisc.retorno.v_saida", "Velocidade na saída do bocal de retorno (" + kb.codigo + ", orifício " + lb + " mm)", o(mb), Oa != null ? "≥ " + p(Oa) : "—", "m/s", Oa == null ? null : mb >= Oa - q, M("pisc.bocal_retorno") + "; bocal: " + O(kb)); }
else sa("pisc.retorno.v_saida", "Velocidade na saída do bocal de retorno", "—", Oa != null ? "≥ " + p(Oa) : "—", "m/s", null, M("pisc.bocal_retorno"), "o catálogo do bocal não imprime o diâmetro do orifício: regular a vazão no próprio bocal (5.4.4.12.2 c) e conferir na obra");
} else if (Na.n) sa("pisc.retorno.v_saida", "Velocidade na saída do bocal de retorno", "—", Oa != null ? "≥ " + p(Oa) : "—", "m/s", null, M("pisc.bocal_retorno"), "sem bocal de retorno no catálogo");
pa.equipamentos.bocalRetorno = kb ? { id: kb.id, fabricante: kb.fabricante, codigo: kb.codigo, norm: kb.norm, fonte: O(kb) } : null;
var nb = ma.hidro || {};
if (nb.ativo && i(nb.bocais, 0) > 0) {
var ob = Math.round(i(nb.bocais, 0)), pb = ma.construcao || "alvenaria";
var qb = N("hidro_bocal").filter(function (nc) { return i(nc.norm.vazao_por_bocal_m3h, 0) > 0 && !/blower/i.test(nc.descricao); });
var rb = qb.filter(function (nc) { return new RegExp(pb, "i").test(nc.descricao); })[0] || qb[0] || null;
var sb = L(oa, "pisc.fab.hidro_bocal", "vazao_min_m3h", "hidromassagem"), tb = L(oa, "pisc.fab.hidro_bocal", "vazao_max_m3h", "hidromassagem"), ub = L(oa, "pisc.fab.hidro_bocal", "profundidade_max_m", "hidromassagem");
var vb = i(nb.vazaoBocal, sb);
var wb = vb != null ? m(ob * vb) : null;
pa.hidro = { bocais: ob, q_bocal: vb, q_min: sb, q_max: tb, prof_max: ub, Q_m3h: wb, bocal: rb ? { id: rb.id, fabricante: rb.fabricante, codigo: rb.codigo, descricao: rb.descricao, norm: rb.norm, fonte: O(rb) } : null, pressao_mca: rb ? i(rb.norm.pressao_mca, null) : null };
if (wb == null) pa.pendencias.push({ chave: "pisc.fab.hidro_bocal", motivo: "sem a vazão por bocal de hidromassagem (fabricante): bomba de hidro não dimensionada" });
else {
ta("Vazão da hidromassagem", "Q_h = n × q_bocal = " + ob + " × " + o(vb) + " (vazão mínima por dispositivo do fabricante)", o(wb), "m³/h", M("pisc.fab.hidro_bocal"));
if (rb) sa("pisc.hidro.bocal", "Vazão por bocal (" + rb.fabricante + " " + rb.codigo + ")", o(vb), "≤ " + o(i(rb.norm.vazao_por_bocal_m3h, 0)) + " (máxima do produto)", "m³/h", vb <= i(rb.norm.vazao_por_bocal_m3h, 0) + q, O(rb));
var xb = T((N("hidro_bomba")[0] || { norm: {} }).norm.conexao_pol) || null;
pa.linhas.hidroSuccao = S(oa, wb, "succao", "sucção da hidro", xb);
pa.linhas.hidroRecalque = S(oa, wb, "recalque", "recalque da hidro", xb);
pa.linhas.hidroRamal = S(oa, vb, "recalque", "ramal de cada bocal de hidro");
["hidroSuccao", "hidroRecalque", "hidroRamal"].forEach(function (nc) { var oc = pa.linhas[nc]; sa("pisc.v." + nc, "Velocidade — " + ({ hidroSuccao: "sucção da hidro", hidroRecalque: "recalque da hidro", hidroRamal: "ramal de bocal de hidro" })[nc] + (oc.dn ? " (DN " + oc.dn + ")" : ""), oc.v != null ? o(oc.v) : "—", oc.vmax != null ? "≤ " + p(oc.vmax) : "—", "m/s", oc.ok, M("pisc.velocidade_maxima")); });
}
qa("pisc.hidro", "Hidromassagem com " + ob + " bocais em circuito PRÓPRIO (2 sucções de parede interligadas, bomba dedicada e linha de distribuição com um tê por bocal), independente da filtração; acionamento pelo botão pneumático na borda; uma válvula de ar independente por bocal (" + M("pisc.fab.hidro_bocal") + ").");
}
var yb = ma.aquecimento || {}, zb = null;
if (yb.tipo && yb.tipo !== "nenhum") {
var Ab = yb.atividade || (ua === "terapeutica" ? "bebes_hidroterapia" : "recreacao"), Bb = K(oa, "pisc.temperatura_agua", "aquecimento"), Cb = Bb ? Bb.filter(function (nc) { return nc.atividade === Ab; })[0] : null;
zb = i(yb.temperatura, Cb ? (Number(Cb.t_min_c) + Number(Cb.t_max_c)) / 2 : null);
pa.aquecimento = { tipo: yb.tipo, atividade: Ab, tAgua: zb, faixa: Cb ? [Number(Cb.t_min_c), Number(Cb.t_max_c)] : null, capa: !!yb.capa };
if (Cb) sa("pisc.temp", "Temperatura de projeto da água (" + Cb.nome + ")", p(zb), p(Cb.t_min_c) + " a " + p(Cb.t_max_c), "°C", zb >= Number(Cb.t_min_c) - q && zb <= Number(Cb.t_max_c) + q, M("pisc.temperatura_agua"));
if (yb.tipo === "solar") {
var Db = K(oa, "pisc.fab.solar_area", "aquecimento solar") || [], Eb = i(yb.tMediaAnual, null), Fb = null, Gb = null;
Db = Db.slice().sort(function (nc, oc) { return Number(nc.diferencial_c) - Number(oc.diferencial_c); });
if (Eb != null && zb != null) { Gb = zb - Eb; Fb = Db.filter(function (nc) { return Number(nc.diferencial_c) >= Gb - q; })[0] || null; if (!Fb) pa.pendencias.push({ chave: "pisc.fab.solar_area", motivo: "diferencial de " + p(Gb) + " °C acima da tabela do fabricante (até +" + p(Number((Db[Db.length - 1] || {}).diferencial_c)) + " °C): dimensionar à parte (NBR 15569) ou usar capa térmica" }); }
else { var Hb = yb.clima || "medio"; Fb = Db.filter(function (nc) { return nc.clima === Hb; })[0] || null; if (Fb) pa.pendencias.push({ chave: "pisc.solar.t_media", motivo: "temperatura média anual do local não informada: usado o clima \"" + Hb + "\" do fabricante (média " + p(Number(Fb.t_media_anual_c)) + " °C) — informe a média do local para o diferencial real" }); }
var Ib = N("coletor_solar_piscina").filter(function (nc) { return i(nc.norm.area_m2, 0) > 0; }).sort(function (nc, oc) { return i(oc.norm.area_m2, 0) - i(nc.norm.area_m2, 0); });
var ya = Ib[0] || null;
if (Fb) {
var Jb = Number(Fb.fator), Kb = m(ka.area * Jb), Lb = ya ? i(ya.norm.area_m2, null) : null, Mb = Lb ? Math.ceil(Kb / Lb - q) : null;
pa.aquecimento.solar = { fator: Jb, diferencial: Gb != null ? m(Gb) : Number(Fb.diferencial_c), linha: Fb, areaColetores: Kb, placa: ya ? { id: ya.id, fabricante: ya.fabricante, codigo: ya.codigo, norm: ya.norm, fonte: O(ya) } : null, nPlacas: Mb };
ta("Área de coletores (solar)", "A_col = fator × A = " + o(Jb) + " × " + o(ka.area) + " (diferencial " + (Gb != null ? p(Gb) : "+" + Fb.diferencial_c) + " °C → linha +" + Fb.diferencial_c + " °C)", o(Kb), "m²", M("pisc.fab.solar_area"));
if (Mb) ta("Placas coletoras", "n = ⌈A_col / " + o(Lb) + "⌉ (" + ya.fabricante + " " + ya.codigo + ")", Mb, "un", O(ya));
else pa.pendencias.push({ chave: "pisc.catalogo.coletor", motivo: "sem placa coletora de piscina com área no catálogo: número de placas a definir" });
var Nb = na.valor("pisc.fab.solar_vazao"); oa.consulta("pisc.fab.solar_vazao", null, "valor", "circuito solar");
if (Mb && Nb != null) {
var Ob = m(Nb * Mb * Lb); pa.aquecimento.solar.Q_m3h = Ob;
pa.linhas.solar = S(oa, Ob, "recalque", "circuito solar", jb);
ta("Vazão do circuito solar", "Q_s = " + o(Nb) + " × n × A_placa = " + o(Nb) + " × " + Mb + " × " + o(Lb), o(Ob), "m³/h", M("pisc.fab.solar_vazao"));
var Pb = na.valor("pisc.fab.aquecedor_bomba"); oa.consulta("pisc.fab.aquecedor_bomba", null, "valor", "bomba do aquecimento");
if (Pb === "sim") qa("pisc.aquec.bomba", "Circuito solar com BOMBA EXCLUSIVA (o fabricante recomenda motobomba própria para o aquecedor: " + M("pisc.fab.aquecedor_bomba") + "), escolhida na curva com o desnível até as placas e as perdas do circuito traçado.");
} else pa.pendencias.push({ chave: "pisc.fab.solar_vazao", motivo: "sem a vazão por m² de coletor: a vazão do circuito solar fica a definir com o fabricante" });
}
} else if (yb.tipo === "bomba_calor") {
var Qb = N("bomba_calor").filter(function (nc) { return i(nc.norm.volume_piscina_m3, 0) > 0; }).sort(function (nc, oc) { return i(nc.norm.volume_piscina_m3, 0) - i(oc.norm.volume_piscina_m3, 0) || i(oc.norm.largura_mm, 0) - i(nc.norm.largura_mm, 0); });
var Rb = Qb.filter(function (nc) { return i(nc.norm.volume_piscina_m3, 0) >= ka.volume - q; })[0] || null;
if (Rb) { pa.aquecimento.bombaCalor = { id: Rb.id, fabricante: Rb.fabricante, codigo: Rb.codigo, norm: Rb.norm, fonte: O(Rb) }; ta("Bomba de calor (seleção pelo volume do fabricante)", Rb.fabricante + " " + Rb.codigo + " — até " + p(Rb.norm.volume_piscina_m3) + " m³", p(i(Rb.norm.capacidade_kw, null)), "kW", O(Rb)); }
else pa.pendencias.push({ chave: "pisc.catalogo.bomba_calor", motivo: "nenhuma bomba de calor do catálogo com volume de piscina ≥ " + p(ka.volume) + " m³ (ou catálogo sem a tabela de seleção)" });
} else pa.pendencias.push({ chave: "pisc.aquecimento." + yb.tipo, motivo: "aquecimento por " + yb.tipo + ": sem catálogo/regra de seleção — dimensionar com o fabricante" });
pa.pendencias.push({ chave: "pisc.perda_termica", motivo: "potência pela PERDA TÉRMICA (evaporação, convecção, radiação): o método achado é de fonte acadêmica (Novaes, USP 2019, eq. 15-16, que cita a NBR 15569) e o exemplo dela não fecha no recálculo — o dimensionamento fica pela regra/seleção do FABRICANTE até a NBR 15569 ser lida" });
}
pa.equipamentos.bomba = null;
if (Ea) {
var Sb = i(ma.perdaFiltroSujo_mca, null), Tb = Ia ? i(Ia.item.norm.perda_sujo_mca, null) : null, Ub = L(oa, "pisc.filtro_areia", "perda_inicial_max", "filtro");
if (Sb == null) Sb = Tb;
if (Sb == null) {
var Vb = P(oa, "pisc.fab.filtro_sujo", "filtro sujo");
if (Vb && i(Vb.valor_mca, null) != null) { Sb = i(Vb.valor_mca, null); qa("pisc.filtro_sujo", "Perda do filtro SUJO = " + p(Sb) + " mca (retrolavagem quando a diferença entre os manômetros chega a " + p(i(Vb.valor, null)) + " kgf/cm² — " + M("pisc.fab.filtro_sujo") + "); a NBR 10339 manda a bomba atender com o filtro sujo (5.4.4.1.4 e)."); }
}
if (Sb == null) { Sb = Ub; pa.pendencias.push({ chave: "pisc.filtro.perda_sujo", motivo: "perda de carga do filtro SUJO (na iminência da lavagem) não publicada pelo fabricante: usada a perda inicial máxima da NBR 10339 (" + p(Ub) + " mca) — a bomba fica PENDENTE de conferência (5.4.4.1.4 e)" }); }
var Wb = k(ma); Wb.dnSuccao = Wb.dnSuccao || (pa.linhas.succaoGeral || {}).dn; Wb.dnRecalque = Wb.dnRecalque || (pa.linhas.recalque || {}).dn;
pa.estimativa = ea(oa, ka, Wb, Ea, Sb, zb);
if (pa.estimativa.seletoraModelada) { var Xb = pa.estimativa.seletoraModelada; qa("pisc.seletora.perda", "Perda da válvula seletora (não publicada pelo fabricante): modelada como 2 tês de saída lateral + 2 joelhos de 90° no DN " + Xb.dn + " (Leq = " + o(Xb.Leq) + " m, h = " + o(Xb.hf) + " mca), somada à altura manométrica — critério conservador do projetista; com o valor da ficha do modelo comprado, informe perdaSeletora_mca."); }
pa.amt = pa.estimativa.amt;
var Yb = ga(oa, Ea, pa.estimativa, Ia, Ga, ma, "bomba de recirculação");
if (!Yb && Ia && h(pa._candsFiltro).length > 1) {
var Zb = pa._candsFiltro.map(function (nc) { return nc.it.id; }).indexOf(Ia.id);
for (var _b = Zb + 1; _b < pa._candsFiltro.length && !Yb; _b++) {
var $b = pa._candsFiltro[_b], ac = { id: $b.it.id, item: $b.it, area: $b.A, vazaoNominal: $b.qn, taxa: m(Ea / $b.A) };
if (ac.taxa < Fa - q) break;
Yb = ga(oa, Ea, pa.estimativa, ac, Ga, ma, "bomba de recirculação");
if (Yb) {
qa("pisc.filtro_bomba", "Filtro " + Ia.item.codigo + " trocado pelo " + $b.it.codigo + ": com o menor, nenhuma motobomba do catálogo opera entre a vazão de projeto e a taxa máxima de filtração; com este a bomba " + Yb.codigo + " cai na faixa.");
Ia = ac;
pa.equipamentos.filtro = { id: ac.id, fabricante: $b.it.fabricante, codigo: $b.it.codigo, descricao: $b.it.descricao, area: $b.A, taxa: ac.taxa, vazaoNominal: $b.qn, norm: $b.it.norm, fonte: O($b.it) };
pa.verificacoes = pa.verificacoes.filter(function (nc) { return nc.id !== "pisc.filtro.taxa"; });
sa("pisc.filtro.taxa", "Taxa de filtração na vazão de projeto (" + $b.it.fabricante + " " + $b.it.codigo + ")", p(ac.taxa), p(Fa) + " a " + p(Ga), "m³/h/m²", ac.taxa <= Ga + q && ac.taxa >= Fa - q, M("pisc.filtro_areia") + "; filtro: " + O($b.it));
pa.memoria = pa.memoria.filter(function (nc) { return nc.rotulo !== "Filtro adotado"; });
ta("Filtro adotado", $b.it.fabricante + " " + $b.it.codigo + " — área " + o($b.A) + " m²", p(ac.taxa), "m³/h/m²", O($b.it));
}
}
}
pa.equipamentos.bomba = Yb;
if (Yb && Yb.op) {
ta("Altura manométrica no projeto (estimada)", "H = H_est + Σh_f (sucção + recalque + filtro sujo + seletora + retorno)", o(pa.estimativa.amt), "mca", "Darcy-Weisbach; " + M("af.comprimento_equivalente_conexoes"));
ta("Ponto de operação (" + Yb.fabricante + " " + Yb.codigo + ")", "curva da bomba × curva do sistema", o(Yb.op.Q) + " m³/h × " + o(Yb.op.H) + " mca", "", Yb.fonte);
sa("pisc.bomba.vazao", "Vazão de operação ≥ vazão de projeto (" + Yb.codigo + ")", o(Yb.op.Q), "≥ " + o(Ea), "m³/h", Yb.op.Q >= Ea - q && !Yb.op.foraDaCurva, Yb.fonte + "; " + M("pisc.tempo_filtracao"));
if (Ia) sa("pisc.filtro.taxa_op", "Taxa de filtração na vazão de OPERAÇÃO", p(Yb.op.Q / Ia.area), "≤ " + p(Ga), "m³/h/m²", Yb.op.Q / Ia.area <= Ga + q, M("pisc.filtro_areia"));
if (pa.vazao && pa.vazao.t_max_h) {
var bc = ka.volume / Yb.op.Q;
sa("pisc.tempo_filtracao", "Tempo de filtração na vazão de operação (" + (xa ? xa.nome : ua) + ", profundidade média " + o(ka.profMedia) + " m)", p(bc), "≤ " + p(pa.vazao.t_max_h), "h", bc <= pa.vazao.t_max_h + q, M("pisc.tempo_filtracao"));
}
sa("pisc.bomba.filtro_sujo", "Altura manométrica com o filtro SUJO (na iminência da lavagem)", p(Sb), "incluída", "mca", Sb != null ? true : null, M("pisc.selecao_bomba") + (Tb == null ? "; valor: " + M("pisc.fab.filtro_sujo") : ""));
var cc = Ia ? i(Ia.item.norm.perda_limpo_mca, null) : null;
sa("pisc.filtro.perda_inicial", "Perda de carga inicial do filtro (limpo, sem seletora e registros)", cc != null ? p(cc) : "—", "< " + p(Ub), "mca", cc != null ? cc < Ub : null, M("pisc.filtro_areia"), cc == null ? "o catálogo do filtro não publica a perda com o filtro limpo: pedir ao fabricante (NOTA 2 de 5.4.4.4)" : "");
} else if (!N("motobomba").length) pa.pendencias.push({ chave: "pisc.catalogo.motobomba", motivo: "catálogo de motobombas de piscina (com curva) não carregado" });
else pa.pendencias.push({ chave: "pisc.bomba", motivo: "nenhuma motobomba do catálogo atende " + o(Ea) + " m³/h a " + o(pa.estimativa.amt) + " mca dentro da taxa máxima do filtro" });
pa.npsh = ia(oa, ma, pa.estimativa, Yb, zb);
if (pa.npsh) sa("pisc.npsh", "NPSH disponível × requerido" + (Yb ? " (" + Yb.codigo + ")" : ""), o(pa.npsh.disp), pa.npsh.req != null ? "> " + o(pa.npsh.req) : "NPSHr do fabricante", "m", pa.npsh.ok, "física (HidHidraulica: pressão atmosférica ISO 2533, pressão de vapor CRC/IAPWS)" + (Yb ? "; bomba: " + Yb.fonte : ""), pa.npsh.obs);
if (pa.npsh && pa.npsh.alturaSuccao) sa("pisc.autoescorva", "Bomba acima do nível da água × autoescorva do fabricante", o(pa.npsh.alturaSuccao.valor), pa.npsh.alturaSuccao.limite != null ? "≤ " + o(pa.npsh.alturaSuccao.limite) : "fabricante", "m", pa.npsh.alturaSuccao.ok, pa.npsh.alturaSuccao.fonte);
if (pa.hidro && pa.hidro.Q_m3h) {
var dc = fa(oa, ka, ma, pa.hidro, zb);
pa.hidro.estimativa = dc;
var ec = ga(oa, pa.hidro.Q_m3h, dc, null, null, { bomba: ma.bombaHidro, tipos: ["hidro_bomba"] }, "bomba da hidromassagem");
pa.equipamentos.bombaHidro = ec;
if (ec && ec.op) sa("pisc.hidro.bomba", "Bomba da hidro: vazão de operação ≥ n × q (" + ec.codigo + ")", o(ec.op.Q), "≥ " + o(pa.hidro.Q_m3h), "m³/h", ec.op.Q >= pa.hidro.Q_m3h - q && !ec.op.foraDaCurva, ec.fonte);
else pa.pendencias.push({ chave: "pisc.hidro.bomba", motivo: "nenhuma bomba do catálogo atende a hidromassagem (" + o(pa.hidro.Q_m3h) + " m³/h a " + o(dc.amt) + " mca)" });
if (pa.hidro.pressao_mca == null) pa.pendencias.push({ chave: "pisc.fab.hidro_pressao", motivo: "pressão de trabalho no bocal de hidromassagem não publicada: a bomba da hidro foi escolhida pelas perdas do circuito + a carga cinética no bocal — confirme a pressão com o fabricante" });
}
if (Yb && Yb.op) { var fc = ka.volume / Yb.op.Q; pa.dreno = { tempo_h: m(fc), Q_m3h: Yb.op.Q, dn: pa.linhas.recalque ? pa.linhas.recalque.dn : null }; ta("Esvaziamento (seletora em 'drenar')", "t = V / Q_op = " + o(ka.volume) + " / " + o(Yb.op.Q), p(fc), "h", "cálculo"); }
var gc = L(oa, "pisc.esgoto_separacao", "minimo_m", "descarte"), hc = L(oa, "pisc.esgoto_separacao", "fator_diametro", "descarte");
if (gc != null && hc != null && pa.linhas.recalque && pa.linhas.recalque.dn) { var ic = Math.max(gc, hc * pa.linhas.recalque.dn / 1000); pa.dreno = pa.dreno || {}; pa.dreno.separacao_m = m(ic); ta("Separação livre do descarte (ar)", "máx(" + o(gc) + "; " + hc + " × DN)", o(ic), "m", M("pisc.esgoto_separacao")); }
}
if (xa) {
var jc = xa.cm_restricoes === "sim", kc = K(oa, "pisc.casa_maquinas", "casa de máquinas") || [];
pa.casaMaquinas = { acessoMin: jc ? L(oa, "pisc.casa_maquinas", "acesso_min_m", "casa de máquinas") : null, peDireitoRec: jc ? L(oa, "pisc.casa_maquinas", "pe_direito_rec_m", "casa de máquinas") : null,
requisitos: kc.map(function (nc) { return nc.texto; }), fonte: M("pisc.casa_maquinas") };
pa.exigencias = { tratamentoObrigatorio: xa.tratamento_obrigatorio === "sim", bombaReserva: xa.bomba_reserva === "sim", medidorVazao: xa.medidor_vazao === "sim" };
if (pa.exigencias.bombaReserva) qa("pisc.bomba_reserva", "Tipologia " + xa.nome + ": bomba de recirculação RESERVA instalada (NBR 10339 5.4.4.6.2 d).");
if (pa.exigencias.medidorVazao) qa("pisc.medidor", "Medidor de vazão na tubulação de retorno (NBR 10339 5.4.4.15).");
if (pa.exigencias.tratamentoObrigatorio && (!ma.tratamento || ma.tratamento === "manual")) pa.pendencias.push({ chave: "pisc.tratamento", motivo: "piscina " + xa.nome.toLowerCase() + ": equipamento de tratamento químico e desinfecção instalado no sistema é obrigatório (NBR 10339 5.4.4.3.1) — escolha clorador, gerador de cloro, ozônio ou UV" });
}
var lc = L(oa, "pisc.emergencia", "distancia_min_borda_m", "parada de emergência");
if (lc != null) qa("pisc.emergencia", "Botão de parada de emergência do sistema de circulação a no mínimo " + p(lc) + " m da borda, visível e de fácil acesso (NBR 10339 5.4.4.13).");
oa.pendencias().forEach(function (nc) { pa.pendencias.push({ chave: nc.chave, motivo: nc.motivo }); });
var mc = {}; pa.pendencias = pa.pendencias.filter(function (nc) { var oc = String(nc.chave).split("[")[0]; if (mc[oc]) return false; mc[oc] = 1; return true; });
if (pa.aspiracaoPorAlcance) pa.pendencias = pa.pendencias.filter(function (nc) { return String(nc.chave).split("[")[0] !== "pisc.fab.mangueira_aspiracao"; });
pa.normas = oa.normas();
pa.ok = Ea != null;
pa.status = pa.verificacoes.some(function (nc) { return nc.status === "nao_atende"; }) ? "nao_atende" : (pa.pendencias.length || pa.verificacoes.some(function (nc) { return nc.status === "pendente"; }) ? "pendente" : "atende");
return pa;
}
function da(ka, la) {
if (ka.cm) return { x: ka.cm.x, z: ka.cm.z };
return { x: ka.pontoFundo.x, z: ka.pontoFundo.z };
}
function ea(ka, la, ma, na, oa, pa) {
var qa = da(la, ma), ra = h(ma.linhasReais);
var sa = 0, ta = 0, ua = [], va = i(ma.Lsuccao, null), wa = i(ma.Lrecalque, null);
var xa = (ma.dnSuccao) || (S(ka, na, "succao", "estimativa")).dn, ya = (ma.dnRecalque) || (S(ka, na, "recalque", "estimativa")).dn;
if (ra.length) {
ra.forEach(function (Oa) {
var Pa = Y(ka, Oa.Q, Oa.dn, Oa.L, Oa.pecas, pa, "perda " + Oa.papel);
if (!Pa.ok) return;
if (Oa.conjunto === "succao") sa = Math.max(sa, Pa.hf); else ta += Pa.hf;
ua.push({ papel: Oa.papel, Q: Oa.Q, dn: Oa.dn, L: Pa.L, Leq: Pa.Leq, v: Pa.v, hf: Pa.hf });
});
} else {
var za = Math.abs(qa.x - la.centroide.x) + Math.abs(qa.z - la.centroide.z);
if (va == null) va = za + la.eixo.comprimento / 2;
if (wa == null) wa = za + la.perimetro / 2;
var Aa = Y(ka, na, xa, va, { joelho_90: 4, te90_passagem_direta: 1, registro_gaveta_aberto: 1 }, pa, "perda sucção (estimada)");
var Ba = Y(ka, na, ya, wa, { joelho_90: 6, te90_passagem_direta: 2, registro_gaveta_aberto: 1, retencao_leve: 0 }, pa, "perda recalque (estimada)");
if (Aa.ok) { sa = Aa.hf; ua.push({ papel: "sucção (estimada)", Q: na, dn: xa, L: Aa.L, Leq: Aa.Leq, v: Aa.v, hf: Aa.hf }); }
if (Ba.ok) { ta = Ba.hf; ua.push({ papel: "recalque (estimado)", Q: na, dn: ya, L: Ba.L, Leq: Ba.Leq, v: Ba.v, hf: Ba.hf }); }
}
var Ca = d(), Da = null;
var Ea = L(ka, "pisc.bocal_retorno", "velocidade_saida_min", "retornos"), Fa = Ea != null && Ca ? Ca.cargaCinetica(Ea) : 0;
var Ga = i(ma.perdaSeletora_mca, null), Ha = i(ma.perdaAquecedor_mca, null);
var Ia = null;
if (Ga == null) {
var Ja = Y(ka, na, ya, 0, { te90_saida_lado: 2, joelho_90: 2 }, pa, "perda da válvula seletora (modelada)");
if (Ja.ok) { Ga = Ja.hf; Ia = { Leq: Ja.Leq, hf: Ja.hf, dn: ya }; }
else { Ga = 0; ka.pendencia("pisc.seletora.perda", "perda de carga da válvula seletora não publicada (o filtro é medido sem ela: NBR 10339 5.4.4.4.2 NOTA 1) e sem Leq para modelá-la — não somada", "altura manométrica"); }
}
var Ka = i(ma.yBomba, null), La = la.yAgua;
var Ma = i(ma.hEstatico, 0);
var Na = sa + ta + i(oa, 0) + Ga + i(Ha, 0) + Fa + Ma;
Na = Na * (1 + t(ma, "margemAmt"));
return { amt: m(Na), hs: m(sa), hr: m(ta), filtro: i(oa, 0), seletora: Ga, seletoraModelada: Ia, aquecedor: i(Ha, 0), bocal: m(Fa), estatica: Ma, detalhe: ua, Ls: va, Lr: wa, dnS: xa, dnR: ya, yBomba: Ka, yAgua: La, K: na > 0 ? (Na - Ma) / (na * na) : 0 };
}
function fa(ka, la, ma, na, oa) {
var pa = h(ma.linhasHidro), qa = 0, ra = 0, sa = [];
if (pa.length) pa.forEach(function (Ca) { var Da = Y(ka, Ca.Q, Ca.dn, Ca.L, Ca.pecas, oa, "perda " + Ca.papel); if (!Da.ok) return; if (Ca.conjunto === "succao") qa = Math.max(qa, Da.hf); else ra += Da.hf; sa.push({ papel: Ca.papel, Q: Ca.Q, dn: Ca.dn, L: Da.L, Leq: Da.Leq, v: Da.v, hf: Da.hf }); });
else {
var ta = la.perimetro / 2, ua = S(ka, na.Q_m3h, "succao", "hidro").dn, va = S(ka, na.Q_m3h, "recalque", "hidro").dn;
var wa = Y(ka, na.Q_m3h, ua, ta, { joelho_90: 4, registro_gaveta_aberto: 1 }, oa, "hidro sucção (estimada)"), xa = Y(ka, na.Q_m3h, va, ta, { joelho_90: 6, te90_passagem_direta: na.bocais }, oa, "hidro recalque (estimado)");
if (wa.ok) { qa = wa.hf; sa.push({ papel: "sucção da hidro (estimada)", Q: na.Q_m3h, dn: ua, L: wa.L, Leq: wa.Leq, v: wa.v, hf: wa.hf }); }
if (xa.ok) { ra = xa.hf; sa.push({ papel: "recalque da hidro (estimado)", Q: na.Q_m3h, dn: va, L: xa.L, Leq: xa.Leq, v: xa.v, hf: xa.hf }); }
}
var ya = d(), za = 0; sa.forEach(function (Ca) { if (/recalque/.test(Ca.papel)) za = Math.max(za, Ca.v); });
var Aa = i(na.pressao_mca, null); if (Aa == null) Aa = ya ? ya.cargaCinetica(za) : 0;
var Ba = qa + ra + Aa;
return { amt: m(Ba), hs: m(qa), hr: m(ra), bocal: Aa, detalhe: sa, K: na.Q_m3h > 0 ? Ba / (na.Q_m3h * na.Q_m3h) : 0 };
}
function ga(ka, la, ma, na, oa, pa, qa) {
var ra = (pa && pa.tipos) || ["motobomba"], sa = pa && (pa.bomba || pa.bombaRecirculacao);
var ta = [];
ra.forEach(function (xa) { N(xa).forEach(function (ya) { if (h(ya.norm.curva).length >= 2) ta.push(ya); }); });
var ua = ta.map(function (xa) {
var ya = _(xa.norm.curva, ma.estatica || 0, ma.K);
return { b: xa, op: ya };
}).filter(function (xa) {
if (!xa.op || xa.op.foraDaCurva === "abaixo") return false;
if (xa.op.Q < la - q) return false;
if (na && oa && xa.op.Q / na.area > oa + q) return false;
if (ma.yBomba != null && ma.yAgua != null && ma.yBomba > ma.yAgua + q) {
var ya = ha(ka, { fabricante: xa.b.fabricante, codigo: xa.b.codigo, norm: xa.b.norm, fonte: O(xa.b) });
if (ya.lim == null || ma.yBomba - ma.yAgua > ya.lim + q) return false;
}
return true;
});
ua.sort(function (xa, ya) { return i(xa.b.norm.potencia_cv, 0) - i(ya.b.norm.potencia_cv, 0) || xa.op.Q - ya.op.Q; });
if (sa) { var va = ua.filter(function (xa) { return xa.b.id === sa; })[0]; if (va) ua = [va].concat(ua.filter(function (xa) { return xa !== va; })); }
var wa = ua[0]; if (!wa) return null;
return { id: wa.b.id, fabricante: wa.b.fabricante, codigo: wa.b.codigo, descricao: wa.b.descricao, norm: wa.b.norm, op: wa.op, fonte: O(wa.b), alternativas: ua.length - 1 };
}
function ha(ka, la) {
if (!la) return { lim: null, fonte: "" };
var ma = la.norm ? i(la.norm.altura_succao_max_m, null) : null, na = la.fonte || "";
if (ma == null) {
var oa = ka.linhas("pisc.fab.autoescorva", null, "autoescorva") || [], pa = String(la.codigo || "").toUpperCase(), qa = null;
oa.forEach(function (ra) { if (String(ra.fabricante) === String(la.fabricante) && pa.indexOf(String(ra.prefixo).toUpperCase()) === 0 && (!qa || String(ra.prefixo).length > String(qa.prefixo).length)) qa = ra; });
if (qa) { ma = i(qa.altura_max_m, null); na = M("pisc.fab.autoescorva") + " — linha " + qa.prefixo; }
}
return { lim: ma, fonte: na };
}
function ia(ka, la, ma, na, oa) {
var pa = d(); if (!pa) return null;
var qa = i(la.altitude_m, null), ra = i(oa, s.tempAguaSemAquec), sa = pa.agua(ra), ta = pa.pressaoAtmosferica(qa == null ? 0 : qa);
var ua = pa.G, va = sa.rho, wa = ta * 1000 / (va * ua), xa = sa.pv_kpa * 1000 / (va * ua);
var ya = ma.yBomba, za = ma.yAgua, Aa = (ya != null && za != null) ? za - ya : null;
var Ba = [];
if (qa == null) Ba.push("altitude do local não informada: pressão atmosférica ao nível do mar (o NPSH real é MENOR em altitude) — informe a altitude");
if (Aa == null) Ba.push("cota da bomba ainda não definida (a casa de máquinas não foi lançada): desnível não somado");
var Ca = wa - xa + i(Aa, 0) - i(ma.hs, 0);
var Da = na && na.norm ? i(na.norm.npshr_m, null) : null;
if (Da == null) Ba.push("NPSH requerido não publicado em tabela pelo fabricante: conferir na curva (pendente)");
var Ea = Da != null && qa != null && Aa != null ? Ca > Da + q : null;
var Fa = { disp: m(Ca), req: Da, ok: Ea, hAtm: m(wa), hVapor: m(xa), desnivel: Aa == null ? null : m(Aa), hfSuccao: m(i(ma.hs, 0)), afogada: Aa != null ? Aa > 0 : null, obs: Ba.join("; ") };
if (Aa != null && Aa < 0) {
var Ga = ha(ka, na), Ha = Ga.lim, Ia = Ga.fonte;
Fa.alturaSuccao = { valor: m(-Aa), limite: Ha, ok: Ha == null ? null : -Aa <= Ha + q, fonte: Ia };
}
return Fa;
}
var ja = {
VERSAO: 1, GEO: s,
geometria: z, reconhecer: J, candidatosDoModelo: H, daOp: I, dentro: A, area2: u, centroide: x, eixoPrincipal: y,
dimensionar: ca, linhaDn: S, deConexao: T, perdaLinha: Y, hDaCurva: Z, pontoOperacao: _, escolherBomba: ga, npsh: ia,
estimativaAmt: ea, catalogo: N, fonteItem: O, fonteTxt: M,
_int: { velocidade: U, diDe: Q, leq: W, tempoMax: aa, tipologia: $, param: L }
};
a.HidPiscina = ja;
if (typeof module !== "undefined" && module.exports) module.exports = ja;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
