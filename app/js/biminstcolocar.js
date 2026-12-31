/*RA:ee4bdd56397274c77f00cd1147125b90:53bedd3aa41b7462ca8f066950e626df*/
(function (a) {
"use strict";
function b(ga, ha) { if (a[ga]) return a[ga]; if (typeof require === "function") { try { return require(ha); } catch (ia) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidPecas", "./hidpecas.js"); }
function e() { return a.HidNivel || null; }
function f() { return a.BIM || null; }
function g(ga) { return Array.isArray(ga) ? ga : []; }
function h(ga, ha) { if (ga === null || ga === undefined || ga === "") return ha; var ia = Number(ga); return isFinite(ia) ? ia : ha; }
function i(ga) { return Math.round(ga * 10000) / 10000; }
function j(ga, ha) { return Math.sqrt(Math.pow(ga.x - ha.x, 2) + Math.pow(ga.y - ha.y, 2) + Math.pow(ga.z - ha.z, 2)); }
function k(ga, ha) { var ia = Math.pow(10, ha == null ? 2 : ha); return (Math.round(ga * ia) / ia).toFixed(ha == null ? 2 : ha).replace(".", ","); }
function l(ga) { var ha = Math.sqrt(ga.x * ga.x + ga.y * ga.y + ga.z * ga.z) || 1; return { x: ga.x / ha, y: ga.y / ha, z: ga.z / ha }; }
function m(ga, ha) { return ga.x * ha.x + ga.y * ha.y + ga.z * ha.z; }
function n(ga, ha) { return { x: ga.y * ha.z - ga.z * ha.y, y: ga.z * ha.x - ga.x * ha.z, z: ga.x * ha.y - ga.y * ha.x }; }
function o(ga, ha, ia) { return { x: ga.x + ha.x * ia, y: ga.y + ha.y * ia, z: ga.z + ha.z * ia }; }
var p = Math.PI * 2;
function q(ga) { ga = ga % p; if (ga < 0) ga += p; return i(ga > p - 1e-4 ? 0 : ga); }
function r(ga, ha, ia) {
var ja = Math.cos(ia), ka = Math.sin(ia), la = n(ha, ga), ma = m(ha, ga);
return { x: ga.x * ja + la.x * ka + ha.x * ma * (1 - ja), y: ga.y * ja + la.y * ka + ha.y * ma * (1 - ja), z: ga.z * ja + la.z * ka + ha.z * ma * (1 - ja) };
}
var s = {
pxTubo: 10,
encaixeParede: 0.80,
encostada: 0.03,
cotaMax: 4.0,
ramal: 0.30,
margemPonta: 0.05,
pontaSolta: 0.10,
quaseLigado: 0.30
};
var t = {
"cx:luva": { tipo: "luva", nome: "Luva" },
"cx:reducao": { tipo: "reducao", nome: "Redução" },
"cx:te": { tipo: "te", nome: "Tê", ramal: 90 },
"cx:juncao": { tipo: "juncao", nome: "Junção", ramal: 45, so: ["esgoto", "pluvial", "ventilacao"] },
"cx:uniao": { tipo: "uniao", nome: "União", so: ["agua_fria", "agua_quente"], pecaLinha: "uniao" },
"cx:te_inspecao": { tipo: "te_inspecao", nome: "Tê de inspeção", so: ["esgoto", "pluvial", "ventilacao"], pecaLinha: "te_inspecao" },
"cx:curva_transposicao": { tipo: "curva_transposicao", nome: "Curva de transposição", so: ["agua_fria", "agua_quente"], pecaLinha: "curva_transposicao", transposicao: true, semFicha: true }
};
var u = ["ra-registro-gaveta", "ra-registro-pressao", "ra-registro-esfera", "ra-valvula-retencao", "cx:luva", "cx:reducao", "cx:te", "cx:juncao", "cx:uniao", "cx:te_inspecao", "cx:curva_transposicao"];
function v(ga) { var ha = c(); if (ha && ha.ACESSORIO_DA_FAM && ha.ACESSORIO_DA_FAM[ga]) return "acessorio"; if (t[ga]) return "conexao"; return null; }
function w(ga) { var ha = c(); if (v(ga) === "acessorio") return ha.ACESSORIOS[ha.ACESSORIO_DA_FAM[ga]].nome; return t[ga] ? t[ga].nome : ga; }
function x(ga) { var ha = []; (function ia(ja) { g(ja).forEach(function (ka) { if (!ka) return; if (ka.op === "lote") ia(ka.ops); else ha.push(ka); }); })(ga); return ha; }
function y(ga, ha) {
var ia = {}, ja = (ga && ga.instalacoes) || {};
g(ja.trechos).concat(g(ja.pecas), g(ja.acessorios), g(ga && ga.familias)).forEach(function (ka) { if (ka && ka.id != null) ia[String(ka.id)] = 1; });
(function ka(la) { g(la).forEach(function (ma) { if (!ma) return; if (ma.id != null) ia[String(ma.id)] = 1; if (ma.novoId != null) ia[String(ma.novoId)] = 1; if (ma.op === "lote") ka(ma.ops); }); })(ha);
return ia;
}
function z(ga, ha) { for (var ia = 1; ia < 100000; ia++) { var ja = ga + ia; if (!ha[ja]) { ha[ja] = 1; return ja; } } return ga + Date.now(); }
var A = { op: 1, id: 1, p1: 1, p2: 1, sistema: 1, material: 1, dn: 1, continua: 1 };
function B(ga, ha) {
var ia = null; x(ga).forEach(function (ka) { if (ka.op === "trecho" && String(ka.id) === String(ha)) ia = ka; });
var ja = {}; if (ia) Object.keys(ia).forEach(function (ka) { if (!A[ka] && ia[ka] !== undefined) ja[ka] = JSON.parse(JSON.stringify(ia[ka])); });
return ja;
}
function C(ga, ha) { return g(ga && ga.instalacoes && ga.instalacoes.trechos).filter(function (ia) { return String(ia.id) === String(ha); })[0] || null; }
var D = 32, E = 24;
function F(ga, ha, ia) {
function ja(ya) { return { x: ga.p1.x + (ga.p2.x - ga.p1.x) * ya, y: ga.p1.y + (ga.p2.y - ga.p1.y) * ya, z: ga.p1.z + (ga.p2.z - ga.p1.z) * ya }; }
function ka(ya) { var za = ha(ja(ya)); return za ? Math.sqrt(Math.pow(ia.x - za.x, 2) + Math.pow(ia.y - za.y, 2)) : Infinity; }
var la = -1, ma = Infinity, na;
for (na = 0; na <= D; na++) { var oa = ka(na / D); if (oa < ma) { ma = oa; la = na; } }
if (la < 0 || !isFinite(ma)) return null;
var pa = Math.max(0, (la - 1) / D), qa = Math.min(1, (la + 1) / D), ra = (Math.sqrt(5) - 1) / 2;
var sa = qa - ra * (qa - pa), ta = pa + ra * (qa - pa), ua = ka(sa), va = ka(ta);
for (na = 0; na < E; na++) {
if (ua < va) { qa = ta; ta = sa; va = ua; sa = qa - ra * (qa - pa); ua = ka(sa); }
else { pa = sa; sa = ta; ua = va; ta = pa + ra * (qa - pa); va = ka(ta); }
}
var wa = (pa + qa) / 2, xa = ka(wa);
return isFinite(xa) ? { s: wa, d: xa } : null;
}
function G(ga, ha, ia) {
ia = ia || {};
var ja = ia.proj || function (pa) { return { x: pa.x, y: pa.z }; }, ka = ia.proj ? ha : { x: ha.x, y: ha.z }, la = h(ia.tol, 0.25), ma = null;
g(ga && ga.instalacoes && ga.instalacoes.trechos).forEach(function (pa) {
if (ia.filtro && !ia.filtro(pa)) return;
var qa = ja(pa.p1), ra = ja(pa.p2); if (!qa || !ra) return;
var sa = ra.x - qa.x, ta = ra.y - qa.y, ua = sa * sa + ta * ta, va, wa;
if (ua < 1e-10) { va = ia.yTrab != null ? Math.max(0, Math.min(1, (ia.yTrab - pa.p1.y) / ((pa.p2.y - pa.p1.y) || 1))) : 0.5; wa = Math.sqrt(Math.pow(ka.x - qa.x, 2) + Math.pow(ka.y - qa.y, 2)); }
else { va = Math.max(0, Math.min(1, ((ka.x - qa.x) * sa + (ka.y - qa.y) * ta) / ua)); wa = Math.sqrt(Math.pow(ka.x - (qa.x + sa * va), 2) + Math.pow(ka.y - (qa.y + ta * va), 2)); }
if (ia.proj && ua >= 1e-10) { var xa = F(pa, ja, ka); if (xa) { va = xa.s; wa = xa.d; } }
if (wa <= la && (!ma || wa < ma.d)) ma = { trecho: pa, s: va, d: wa };
});
if (!ma) return null;
var na = ma.trecho, oa = l({ x: na.p2.x - na.p1.x, y: na.p2.y - na.p1.y, z: na.p2.z - na.p1.z });
ma.q = { x: i(na.p1.x + (na.p2.x - na.p1.x) * ma.s), y: i(na.p1.y + (na.p2.y - na.p1.y) * ma.s), z: i(na.p1.z + (na.p2.z - na.p1.z) * ma.s) };
ma.u = oa;
return ma;
}
function H(ga, ha, ia, ja) {
var ka = c(), la = typeof ga === "function" ? ga(ha, ia, { DN: ja }) : null;
if (!la || !la.conectores || la.conectores.length < 2) return ka.ACESSORIO_PADRAO;
var ma = la.conectores[0], na = la.conectores[1], oa = Math.sqrt(Math.pow(ma.x - na.x, 2) + Math.pow(ma.y - na.y, 2) + Math.pow(ma.z - na.z, 2));
return i(Math.min(ka.ACESSORIO_MAX, Math.max(ka.ACESSORIO_MIN, oa)));
}
function I(ga) { var ha = { x: ga.z, y: 0, z: -ga.x }, ia = Math.sqrt(ha.x * ha.x + ha.z * ha.z); return ia < 1e-6 ? { x: 1, y: 0, z: 0 } : { x: ha.x / ia, y: 0, z: ha.z / ia }; }
function J(ga) {
var ha = h(ga && ga.giro, 0); if (!ga || !ga.dir || Math.abs(ha % 360) < 1e-6) return null;
var ia = l(ga.dir), ja = Math.abs(ia.y) > 0.9 ? { x: 0, y: 0, z: 1 } : I(ia), ka = r(ja, ia, ha * Math.PI / 180);
return [i(ka.x), i(ka.y), i(ka.z)];
}
function K(ga, ha) {
if (!ga || !ha) return 0;
var ia = l(ga), ja = Math.abs(ia.y) > 0.9 ? { x: 0, y: 0, z: 1 } : I(ia), ka = { x: h(ha.x, 0), y: h(ha.y, 0), z: h(ha.z, 0) };
var la = m(ka, ia), ma = { x: ka.x - ia.x * la, y: ka.y - ia.y * la, z: ka.z - ia.z * la };
if (Math.sqrt(m(ma, ma)) < 1e-6) return 0;
ma = l(ma);
var na = Math.atan2(m(ia, n(ja, ma)), m(ja, ma)) * 180 / Math.PI, oa = Math.round(((na % 360) + 360) % 360 * 100) / 100;
return oa >= 360 - 1e-9 ? 0 : oa;
}
var L = 0.40;
function M(ga, ha) { var ia = false; for (var ja = 0, ka = ha.length - 1; ja < ha.length; ka = ja++) { var la = ha[ja], ma = ha[ka]; if (((la.z > ga.z) !== (ma.z > ga.z)) && (ga.x < (ma.x - la.x) * (ga.z - la.z) / (ma.z - la.z) + la.x)) ia = !ia; } return ia; }
var N = /^hid-(bacia|lavatorio|cuba|chuveiro|pia|tanque-lavar|mictorio|torneira|misturador|ducha|valvula-descarga|caixa-descarga|bebedouro)|^ra-(bacia|lavatorio|chuveiro|tanque)/;
function O(ga, ha) {
var ia = String(ga && ga.famId);
if (/registro|porta|janela/.test(ia)) return false;
if (N.test(ia)) return true;
if (/^hid-|^ra-/.test(ia) || typeof ha !== "function") return false;
try { var ja = ha(ga.famId, ga.tipoId, ga.inst || {}); return g(ja && ja.conectores).some(function (ka) { return ka && (ka.sistema === "agua_fria" || ka.sistema === "agua_quente"); }); } catch (ka) { return false; }
}
function P(ga, ha) {
var ia = null;
Y(ga).forEach(function (ja) {
var ka = _(ja), la = ha.x - ja.cx, ma = ha.z - ja.cz, na = la * ka.a.x + ma * ka.a.z, oa = la * ka.n.x + ma * ka.n.z;
if (Math.abs(na) > ja.comprimento / 2 + 1e-6 || Math.abs(oa) > h(ja.espessura, 0) / 2 + 1e-6) return;
if (!ia || Math.abs(oa) < ia.ww) ia = { c: ja, E: ka, ww: Math.abs(oa) };
});
return ia;
}
function Q(ga, ha, ia) {
var ja = P(ga, ha);
if (!ja) return null;
var ka = g(ga.familias).filter(function (qa) { return O(qa, ia); });
var la = g(ga.ambientes).filter(function (qa) { return qa && qa.calc && g(qa.calc.contorno).length >= 3 && ka.some(function (ra) { return M(ra, qa.calc.contorno); }); });
var ma = h(ja.c.espessura, 0) / 2 + L, na = [1, -1].map(function (qa) { var ra = { x: ha.x + ja.E.n.x * qa * ma, z: ha.z + ja.E.n.z * qa * ma }; return { sg: qa, amb: la.some(function (sa) { return M(ra, sa.calc.contorno); }) }; });
var oa = na[0].amb !== na[1].amb ? (na[0].amb ? 1 : -1) : 0;
if (!oa) { var pa = null; ka.forEach(function (qa) { var ra = Math.hypot(qa.x - ha.x, qa.z - ha.z), sa = (qa.x - ha.x) * ja.E.n.x + (qa.z - ha.z) * ja.E.n.z; if (Math.abs(sa) > 1e-6 && (!pa || ra < pa.d)) pa = { d: ra, s: sa > 0 ? 1 : -1 }; }); oa = pa ? pa.s : 0; }
return oa ? { x: ja.E.n.x * oa, y: 0, z: ja.E.n.z * oa } : null;
}
var R = /caixa-dagua|reservatorio|cisterna|cavalete|hidrometro/;
var S = /aquecedor|boiler|acumulador|coletor-solar/;
var T = { est: null, nOps: -1, aval: null, sis: null, val: null };
function U(ga, ha, ia, ja) {
var ka = T;
if (ka.est === ga && ka.nOps === ja && ka.aval === ha && ka.sis === ia) return ka.val;
var la = c(), ma = b("HidGrafo", "./hidgrafo.js"), na = null;
if (la && ma && la.rede && ma.montar) {
try { var oa = la.rede(ga, ha); na = { R: oa, G: ma.montar(oa, ga, [ia]) }; } catch (pa) { na = null; }
}
T = { est: ga, nOps: ja, aval: ha, sis: ia, val: na };
return na;
}
function V(ga, ha, ia, ja, ka) {
if (!ia || !ja) return null;
var la = P(ga, ja); if (!la) return null;
var ma = c(), na = U(ga, ha, ia.sistema, ka); if (!ma || !na || !na.G) return null;
var oa = na.G, pa = ma.TOL;
var qa = null, ra = Infinity;
g(oa.partes && oa.partes[ia.id]).forEach(function (za) {
var Aa = oa.arestas[za], Ba = { x: Aa.pb.x - Aa.pa.x, y: Aa.pb.y - Aa.pa.y, z: Aa.pb.z - Aa.pa.z }, Ca = m(Ba, Ba); if (!(Ca > 0)) return;
var Da = Math.max(0, Math.min(1, m({ x: ja.x - Aa.pa.x, y: ja.y - Aa.pa.y, z: ja.z - Aa.pa.z }, Ba) / Ca)), Ea = o(Aa.pa, Ba, Da);
var Fa = Math.sqrt(Math.pow(Ea.x - ja.x, 2) + Math.pow(Ea.y - ja.y, 2) + Math.pow(Ea.z - ja.z, 2));
if (Fa < ra) { ra = Fa; qa = Aa; }
});
if (!qa) return null;
var sa = {}; g(ga.familias).forEach(function (za) { sa[String(za.id)] = za; });
var ta = {};
g(na.R && na.R.continuacoes).forEach(function (za) {
var Aa = C(ga, za.trecho); if (!Aa || Aa.sistema !== ia.sistema) return;
oa.ordemN.forEach(function (Ba) { var Ca = oa.nos[Ba]; if (Math.sqrt(Math.pow(Ca.x - za.x, 2) + Math.pow(Ca.y - za.y, 2) + Math.pow(Ca.z - za.z, 2)) <= pa) ta[Ba] = 1; });
});
function ua(za) {
var Aa = {}, Ba = [za], Ca = { pontos: [], fonte: false }; Aa[za] = 1;
while (Ba.length) {
var Da = Ba.shift(), Ea = oa.nos[Da];
if (ta[Da]) Ca.fonte = true;
if (Ea.aparelho) {
var Fa = sa[String(Ea.aparelho.famInst)];
if (Fa && (R.test(String(Fa.famId)) || (ia.sistema === "agua_quente" && S.test(String(Fa.famId))))) Ca.fonte = true;
else if (Fa && O(Fa, ha)) Ca.pontos.push({ f: Fa, no: Ea });
}
g(Ea.arestas).forEach(function (Ga) { if (Ga === qa.id) return; var Ha = oa.arestas[Ga], Ia = oa.outro(Ha, Da); if (!Aa[Ia]) { Aa[Ia] = 1; Ba.push(Ia); } });
}
return Ca;
}
var va = ua(qa.a), wa = ua(qa.b), xa = null;
if (va.fonte !== wa.fonte) xa = va.fonte ? wa : va;
else xa = wa.pontos.length || !va.pontos.length ? wa : va;
if (!xa.pontos.length) return null;
var ya = null;
xa.pontos.forEach(function (za) {
var Aa = za.f, Ba = (h(Aa.x, 0) - la.c.cx) * la.E.n.x + (h(Aa.z, 0) - la.c.cz) * la.E.n.z;
if (Math.abs(Ba) < 1e-3) { var Ca = h(Aa.rotY, 0); Ba = Math.sin(Ca) * la.E.n.x + Math.cos(Ca) * la.E.n.z; }
if (Math.abs(Ba) < 1e-6) return;
var Da = Math.sqrt(Math.pow(za.no.x - ja.x, 2) + Math.pow(za.no.y - ja.y, 2) + Math.pow(za.no.z - ja.z, 2));
if (!ya || Da < ya.d) ya = { d: Da, s: Ba > 0 ? 1 : -1 };
});
return ya ? { x: la.E.n.x * ya.s, y: 0, z: la.E.n.z * ya.s } : null;
}
function W(ga, ha, ia, ja, ka) {
var la = c(); ka = ka || {};
function ma(wb) { return { ok: false, motivo: wb }; }
if (!la) return ma("O motor de instalações não carregou.");
var na = v(ka.famId); if (!na) return ma("Escolha um acessório (registro, válvula) ou uma conexão (luva, redução, tê, junção).");
var oa = ja && ja.trecho ? (typeof ja.trecho === "object" ? ja.trecho : C(ga, ja.trecho)) : null;
if (!oa) return ma("Passe o mouse EM CIMA de um tubo.");
oa = C(ga, oa.id) || oa;
var pa = la.MATERIAIS[oa.material] || {};
if (pa.secao || pa.flexivel) return ma("O trecho " + oa.id + " é " + (pa.secao ? "de seção retangular" : "flexível") + ": não leva acessório nem conexão no meio.");
var qa = l({ x: oa.p2.x - oa.p1.x, y: oa.p2.y - oa.p1.y, z: oa.p2.z - oa.p1.z }), ra = Math.sqrt(Math.pow(oa.p2.x - oa.p1.x, 2) + Math.pow(oa.p2.y - oa.p1.y, 2) + Math.pow(oa.p2.z - oa.p1.z, 2));
var sa = ja.q || { x: (oa.p1.x + oa.p2.x) / 2, y: (oa.p1.y + oa.p2.y) / 2, z: (oa.p1.z + oa.p2.z) / 2 };
var ta = m({ x: sa.x - oa.p1.x, y: sa.y - oa.p1.y, z: sa.z - oa.p1.z }, qa);
var ua = y(ga, ia), va = [], wa = h(ka.giro, 0) % 360, xa = d();
function ya(wb) { return { x: i(oa.p1.x + qa.x * wb), y: i(oa.p1.y + qa.y * wb), z: i(oa.p1.z + qa.z * wb) }; }
if (na === "acessorio") {
var za = la.ACESSORIO_DA_FAM[ka.famId], Aa = la.ACESSORIOS[za];
if (Aa.sistemas.indexOf(oa.sistema) < 0) return ma(Aa.nome + " é de tubo de água (fria ou quente): o trecho " + oa.id + " é de " + la.SISTEMAS[oa.sistema].nome.toLowerCase() + ".");
var Ba = Object.keys(Aa.variantes), Ca = ka.tipoId && Aa.variantes[ka.tipoId] ? ka.tipoId : (la.varianteAuto ? la.varianteAuto(za, oa) : Ba[0]);
var Da = null;
if (xa && xa.acessorio) {
try { Da = xa.acessorio(za, Ca, oa.dn); } catch (wb) { Da = null; }
if (!Da) {
var Ea = Ba.filter(function (wb) { try { return !!xa.acessorio(za, wb, oa.dn); } catch (xb) { return false; } })[0];
if (Ea) { va.push(Aa.nome + " " + Aa.variantes[Ca].rot + " não tem DN " + oa.dn + " no catálogo: usei " + Aa.variantes[Ea].rot + "."); Ca = Ea; Da = xa.acessorio(za, Ea, oa.dn); }
else va.push(Aa.nome + ": nenhum tipo do catálogo tem DN " + oa.dn + " — a peça entra PENDENTE (sem ficha).");
}
}
var Fa = H(ha, ka.famId, Ca, oa.dn), Ga = Fa / 2 + la.TOL + 0.005;
if (ra < 2 * Ga) return ma("O trecho " + oa.id + " (" + k(ra, 3) + " m) é curto demais para o " + Aa.nome.toLowerCase() + " (" + k(Fa, 3) + " m de face a face).");
ta = Math.max(Ga, Math.min(ra - Ga, ta));
var Ha = null;
if (Math.abs(qa.y) > 0.9 && ka.piso != null && isFinite(h(ka.piso, NaN))) {
var Ia = { registro_gaveta: "hid-registro-gaveta", registro_pressao: "hid-registro-pressao", registro_esfera: "hid-registro-esfera" }[za];
var Ja = a.HidKit || (typeof require === "function" ? (function () { try { return require("./hidkit.js"); } catch (wb) { return null; } })() : null);
var Ka = Ia && Ja && Ja.alturaInstalacao ? Ja.alturaInstalacao(Ia, "") : null;
if (Ka && Ka.ok && !Ka.piso) {
var La = h(ka.piso, 0) + Ka.valor, Ma = (La - oa.p1.y) / qa.y;
if (Ma >= Ga - 1e-6 && Ma <= ra - Ga + 1e-6) { ta = Ma; Ha = { valor: Ka.valor, texto: Ka.texto }; }
else va.push(Aa.nome + ": a altura padrão (" + k(Ka.valor, 2) + " m do piso — " + Ka.texto + ") fica fora deste tubo; ficou onde o cursor está.");
}
}
var Na = ya(ta);
var Oa = { op: "acessorio", id: z("ac", ua), famId: ka.famId, tipoId: Ca, trecho: oa.id, novoId: z("t", ua), x: Na.x, y: Na.y, z: Na.z, comprimento: Fa };
if (ka.tipoId && !Aa.variantes[ka.tipoId]) Oa.produto = String(ka.tipoId);
if (/registro/.test(String(za))) { var Pa = V(ga, ha, oa, Na, g(ia).length) || Q(ga, Na, ha); if (Pa) wa = ((K(qa, Pa) + wa) % 360 + 360) % 360; }
if (wa) Oa.giro = wa;
if (Ha) { Oa.alturaPiso = i(Ha.valor); va.push(Aa.nome + " na altura padrão: " + k(Ha.valor, 2) + " m do piso (" + Ha.texto + ")."); }
return { ok: true, oQue: na, nome: Aa.nome, alturaPadrao: Ha, op: Oa, trecho: oa.id, dn: oa.dn, tipoId: Ca, ficha: Da ? Da.id : null, avisos: va, q: Na, u: qa,
previa: { centro: Na, dir: qa, comprimento: Fa, dn: oa.dn, material: oa.material, sistema: oa.sistema, acessorio: za, variante: Ca, giro: wa } };
}
var Qa = t[ka.famId];
if (Qa.pendente) return ma(Qa.nome + ": " + Qa.pendente + ".");
if (Qa.so && Qa.so.indexOf(oa.sistema) < 0) return ma(Qa.nome + " é de " + Qa.so.join("/") + ": o trecho " + oa.id + " é de " + la.SISTEMAS[oa.sistema].nome.toLowerCase() + " (use o tê).");
var Ra = s.margemPonta + la.TOL, Sa = null;
if (Qa.transposicao) {
var Ta = b("HidTransp", "./biminsttransp.js"), Ua = b("HidRota", "./hidrota.js"), Va = ka.outro ? (typeof ka.outro === "object" ? ka.outro : C(ga, ka.outro)) : null;
if (!Ta) return ma("A regra da curva de transposição não carregou.");
if (!Va) {
var Wa = null;
g(ga && ga.instalacoes && ga.instalacoes.trechos).forEach(function (wb) { if (wb.id === oa.id) return; var xb = Ta.cruzamento3(oa, wb); if (xb && xb.toca && (!Wa || Math.abs(xb.sa - ta) < Math.abs(Wa.c.sa - ta))) Wa = { t: wb, c: xb }; });
if (!Wa) return ma("Passe o mouse no tubo de água, perto do ponto em que ele encosta em outro tubo.");
Va = Wa.t;
}
var Xa = Math.round(wa / 90) % 4, Ya = h(ka.lado, 0);
if (Xa) {
var Za = {}; Object.keys(ka).forEach(function (wb) { Za[wb] = ka[wb]; }); Za.giro = 0; Za.outro = Xa === 3 ? Va.id : oa.id;
var _a = Ta.par(g(ga.instalacoes.trechos), Xa === 3 ? oa : Va, Xa === 3 ? Va : oa, {}); Za.lado = (_a.lado || 1) * (Xa === 1 ? 1 : -1);
return W(ga, ha, ia, { trecho: Xa === 3 ? oa.id : Va.id }, Za);
}
var $a = ka.margem != null ? h(ka.margem, 0) : Ua && Ua.GEO && Ua.GEO.margemNo != null ? Ua.GEO.margemNo : 0.08;
var ab = Ta.par(g(ga && ga.instalacoes && ga.instalacoes.trechos), oa, Va, { lado: Ya, margem: $a, tol: la.TOL });
if (!ab.ok) return ma("Curva de transposição não cabe aqui: " + ab.motivo);
ta = ab.sa; Sa = ab.dir;
}
ta = Math.max(Ra, Math.min(ra - Ra, ta));
var bb = ya(ta), cb = la.dividirTrecho(ga, oa.id, bb);
if (cb.length !== 2) return ma("Não consegui dividir o trecho " + oa.id + " nesse ponto.");
var db = B(ia, oa.id), eb = cb[0], fb = cb[1];
Object.keys(db).forEach(function (wb) { if (eb[wb] === undefined) eb[wb] = db[wb]; if (fb[wb] === undefined) fb[wb] = JSON.parse(JSON.stringify(db[wb])); });
fb.id = z("t", ua);
delete eb.pecaFim; delete fb.pecaIni;
if (Qa.pecaLinha) eb.pecaFim = Qa.pecaLinha;
if (Sa) { delete eb.transpLado; delete fb.transpLado; if (Sa.y < 0.999) eb.transpLado = { x: i(Sa.x), y: i(Sa.y), z: i(Sa.z) }; }
var gb = [eb, fb], hb = Qa.tipo, ib = oa.dn, jb = g(pa.dns).map(Number), kb = null, lb = null;
if (Qa.tipo === "reducao") {
var mb = h(ka.dnNovo, NaN);
if (!(jb.indexOf(mb) >= 0) || mb === oa.dn) mb = jb.filter(function (wb) { return wb < oa.dn; }).pop();
if (!(mb > 0)) return ma("Redução: o " + (pa.nome || oa.material) + " não tem DN menor que " + oa.dn + ".");
fb.dn = mb;
delete fb.aplicacao;
}
if (Qa.ramal) {
var nb = h(ka.dnRamal, oa.dn);
if (jb.indexOf(nb) < 0 || nb > oa.dn) { if (nb > oa.dn) va.push("ramal maior que o tubo: ficou no DN " + oa.dn + "."); nb = oa.dn; }
var ob = I(qa);
if (ka.cursor) { var pb = { x: ka.cursor.x - bb.x, y: 0, z: ka.cursor.z - bb.z }; if (m(pb, ob) < 0) ob = { x: -ob.x, y: 0, z: -ob.z }; }
if (wa) ob = r(ob, qa, wa * Math.PI / 180);
var qb = Qa.ramal === 45 ? l(o({ x: -qa.x * Math.SQRT1_2, y: -qa.y * Math.SQRT1_2, z: -qa.z * Math.SQRT1_2 }, ob, Math.SQRT1_2)) : ob;
var rb = h(ka.ramal, s.ramal), sb = o(bb, qb, rb), tb = !!(la.SISTEMAS[oa.sistema] && la.SISTEMAS[oa.sistema].gravidade);
if (tb && Math.abs(qb.y) < 0.5) { var ub = Math.sqrt(Math.pow(sb.x - bb.x, 2) + Math.pow(sb.z - bb.z, 2)); sb.y = bb.y + ub * la.inclinacaoMinima(oa.sistema, nb) / 100; }
sb = { x: i(sb.x), y: i(sb.y), z: i(sb.z) };
kb = { op: "trecho", id: z("t", ua), sistema: oa.sistema, material: oa.material, dn: nb, p1: tb ? sb : bb, p2: tb ? bb : sb };
gb.push(kb); lb = qb;
if (Qa.tipo === "te" && nb < oa.dn) hb = "te_reducao";
}
var vb = null;
if (xa && xa.conexao) { try { vb = xa.conexao(hb, oa.material, ib); } catch (wb) { vb = null; } if (!vb) va.push(Qa.nome + " DN " + ib + " de " + (pa.nome || oa.material) + " não está no catálogo: entra PENDENTE (sem ficha)."); }
if (Qa.pecaLinha && !Qa.semFicha && xa && xa.conexao && !vb) return ma(Qa.nome + " DN " + ib + " de " + (pa.nome || oa.material) + " não existe no catálogo (ficha da peça): escolha outro DN ou outra peça.");
return { ok: true, oQue: na, nome: Qa.nome, op: { op: "lote", id: z("ins", ua), ops: gb }, trecho: oa.id, novoTrecho: fb.id, ramal: kb ? kb.id : null, dn: oa.dn, avisos: va, q: bb, u: qa,
ficha: vb ? vb.id : null, previa: { conexao: Qa.tipo, centro: bb, dir: qa, ramal: lb, ramalL: kb ? h(ka.ramal, s.ramal) : 0, dn: oa.dn, sistema: oa.sistema, material: oa.material, ops: gb } };
}
function X(ga, ha) {
if (!ga || !ha || ha.snap === false || !ha.grade || (ha.tipos && ha.tipos.grade === false)) return null;
var ia = h(ha.passo, 0); if (!(ia > 0) || !isFinite(h(ga.x, NaN)) || !isFinite(h(ga.z, NaN))) return null;
return { x: i(Math.round(ga.x / ia) * ia), z: i(Math.round(ga.z / ia) * ia), passo: ia };
}
function Y(ga) { return g(ga && ga.caixas).filter(function (ha) { return ha && ha.tipo === "parede" && h(ha.comprimento, 0) > 0; }); }
function Z(ga) { return /^(caixa_sifonada|ralo_)/.test(String(ga || "")) ? 45 : 90; }
function _(ga) { var ha = h(ga.rotY, 0); return { a: { x: Math.cos(ha), z: -Math.sin(ha) }, n: { x: Math.sin(ha), z: Math.cos(ha) } }; }
function $(ga, ha, ia) {
var ja = null;
Y(ga).forEach(function (ka) {
if (ia != null && String(ka.id) === String(ia)) return;
var la = _(ka), ma = ha.x - ka.cx, na = ha.z - ka.cz, oa = ma * la.a.x + na * la.a.z, pa = ma * la.n.x + na * la.n.z;
if (Math.abs(oa) > ka.comprimento / 2 + 1e-6) return;
var qa = Math.abs(pa) - ka.espessura / 2; if (!(qa > 0.005) || qa > s.cotaMax) return;
var ra = pa >= 0 ? 1 : -1, sa = { x: i(ka.cx + la.a.x * oa + la.n.x * ra * ka.espessura / 2), z: i(ka.cz + la.a.z * oa + la.n.z * ra * ka.espessura / 2) };
if (!ja || qa < ja.d) ja = { a: { x: ha.x, z: ha.z }, b: sa, d: i(qa), parede: ka.id };
});
return ja;
}
function aa(ga, ha, ia, ja) {
ja = ja || {};
var ka = { x: i(ia.x), y: h(ja.base, 0), z: i(ia.z), rotY: q(h(ja.rot, 0)), encaixe: null };
var la = e();
if (ja.nivel && la && la.em) { try { var ma = la.em(ga, { x: ia.x, z: ia.z }, h(ja.base, 0), ja.par || la.parametros || {}); if (ma && isFinite(ma.y)) { ka.y = i(ma.y); ka.encaixe = "piso"; ka.nivel = ma.origem || ma.fonte; } } catch (za) {} }
var na = ja.altura;
if (na && na.ok && !na.piso && na.valor > 0) {
var oa = h(ja.base, 0);
if (la && la.em && ja.pisoNivel) { try { var pa = la.em(ga, { x: ia.x, z: ia.z }, oa, ja.par || la.parametros || {}); if (pa && isFinite(pa.y)) oa = pa.y; } catch (za) {} }
ka.y = i(oa + na.valor); ka.alturaPadrao = { valor: na.valor, origem: na.origem, fonte: na.fonte, texto: na.texto };
}
if (ja.louca && ha && isFinite(ha.z0)) {
var qa = null;
Y(ga).forEach(function (za) {
var Aa = _(za), Ba = ia.x - za.cx, Ca = ia.z - za.cz, Da = Ba * Aa.a.x + Ca * Aa.a.z, Ea = Ba * Aa.n.x + Ca * Aa.n.z;
if (Math.abs(Da) > za.comprimento / 2 + 1e-6) return;
var Fa = Math.max(0, Math.abs(Ea) - za.espessura / 2); if (Fa > s.encaixeParede) return;
if (!qa || Fa < qa.d) qa = { c: za, E: Aa, uu: Da, sg: Ea >= 0 ? 1 : -1, d: Fa };
});
if (qa) {
var ra = qa.c, sa = qa.E, ta = { x: sa.n.x * qa.sg, z: sa.n.z * qa.sg }, ua = q(Math.atan2(ta.x, ta.z) + h(ja.rot, 0));
var va = Math.cos(ua), wa = Math.sin(ua), xa = Infinity;
[[ha.x0, ha.z0], [ha.x1, ha.z0], [ha.x0, ha.z1], [ha.x1, ha.z1]].forEach(function (za) { var Aa = za[0] * va + za[1] * wa, Ba = -za[0] * wa + za[1] * va, Ca = Aa * ta.x + Ba * ta.z; if (Ca < xa) xa = Ca; });
var ya = ra.espessura / 2 - xa;
ka.x = i(ra.cx + sa.a.x * qa.uu + ta.x * ya); ka.z = i(ra.cz + sa.a.z * qa.uu + ta.z * ya); ka.rotY = ua;
ka.encaixe = ka.encaixe === "piso" ? "piso+parede" : "parede"; ka.parede = ra.id;
}
}
ka.cota = $(ga, ka, ka.parede);
return ka;
}
function ba(ga, ha, ia) {
var ja = ia && (ia.caixaObstaculo || ia.caixa); if (!ja || !isFinite(ja.z0)) return null;
var ka = h(ha.rotY, 0), la = Math.cos(ka), ma = Math.sin(ka), na = (ja.x0 + ja.x1) / 2;
var oa = { x: ha.x + na * la + ja.z0 * ma, z: ha.z - na * ma + ja.z0 * la }, pa = { x: ma, z: la }, qa = null;
Y(ga).forEach(function (ra) {
var sa = _(ra), ta = oa.x - ra.cx, ua = oa.z - ra.cz, va = ta * sa.a.x + ua * sa.a.z, wa = ta * sa.n.x + ua * sa.n.z;
if (Math.abs(va) > ra.comprimento / 2 + 1e-6 || Math.abs(Math.abs(wa) - ra.espessura / 2) > s.encostada) return;
var xa = wa >= 0 ? 1 : -1; if (sa.n.x * xa * pa.x + sa.n.z * xa * pa.z < 0.9) return;
qa = { parede: ra, E: sa, sg: xa };
});
return qa;
}
function ca(ga, ha, ia, ja, ka) {
ka = ka || {}; var la = c(), ma = String(ia || "").replace(/^edit:/, ""), na = ja < 0 ? -1 : 1;
function oa(Wa) { return { ok: false, motivo: Wa }; }
var pa = (ga && ga.instalacoes) || {}, qa = y(ga, ka.ops);
var ra = g(ga && ga.familias).filter(function (Wa) { return String(Wa.id) === ma; })[0];
if (ra) {
if (ra.host) return oa("Peça hospedada na parede (porta, janela): vire pelas setas.");
var sa = typeof ha === "function" ? ha(ra.famId, ra.tipoId, ra.inst || {}) : null;
var ta = typeof ka.categoria === "function" && ka.categoria(ra.famId) === "loucas", ua = ta ? ba(ga, ra, sa) : null;
var va = { id: ra.id, famId: ra.famId, tipoId: ra.tipoId, inst: ra.inst, x: ra.x, y: ra.y, z: ra.z, rotY: q(h(ra.rotY, 0) + na * Math.PI / 2) }, wa = "90";
if (ua) {
var xa = ua.parede, ya = ua.E, za = (ra.x - xa.cx) * ya.n.x + (ra.z - xa.cz) * ya.n.z;
va.x = i(ra.x - 2 * za * ya.n.x); va.z = i(ra.z - 2 * za * ya.n.z); va.rotY = q(h(ra.rotY, 0) + Math.PI); wa = "lado";
}
var Aa = [];
if (va.x !== ra.x || va.z !== ra.z) Aa.push({ op: "mover", id: ra.id, cx: va.x, cz: va.z });
Aa.push({ op: "instancia", id: ra.id, rotY: va.rotY });
var Ba = 0;
var Ca = 0, Da = [];
if (sa && g(sa.conectores).length && la) {
var Ea = la.conectoresDe(sa, ra), Fa = la.conectoresDe(sa, va), Ga = la.TOL_CONECTOR || 0.03, Ha = la.TOL || 0.01;
var Ia = g(pa.trechos), Ja = Ea.map(function () { return false; });
var Ka = function (Wa, Xa, Ya) { return Math.abs(Wa.x - Xa.x) <= Ya && Math.abs(Wa.y - Xa.y) <= Ya && Math.abs(Wa.z - Xa.z) <= Ya; };
Ia.forEach(function (Wa) { ["p1", "p2"].forEach(function (Xa) { Ea.forEach(function (Ya, Za) { if (Ka(Wa[Xa], Ya, Ga)) Ja[Za] = true; }); }); });
var La = [];
g(ga && ga.familias).forEach(function (Wa) {
if (!Wa || String(Wa.id) === String(ra.id) || typeof ha !== "function") return;
var Xa = null; try { Xa = ha(Wa.famId, Wa.tipoId, Wa.inst || {}); } catch (Ya) { Xa = null; }
if (Xa && g(Xa.conectores).length) La = La.concat(la.conectoresDe(Xa, Wa));
});
var Ma = function (Wa, Xa) {
if (Ia.some(function (Ya) { return Ya !== Wa && (Ka(Ya.p1, Xa, Ha) || Ka(Ya.p2, Xa, Ha)); })) return false;
if (La.some(function (Ya) { return Ka(Xa, Ya, Ga); })) return false;
return !g(pa.pecas).some(function (Ya) { var Za = la.PECAS && la.PECAS[Ya.peca]; return Math.hypot(Ya.x - Xa.x, Ya.z - Xa.z) <= Math.max(Ha, h(Za && Za.captura, 0)) && Math.abs(Ya.y - Xa.y) <= s.pontaSolta; });
};
var Na = {};
Ia.forEach(function (Wa) {
["p1", "p2"].forEach(function (Xa) {
var Ya = Wa[Xa];
Ea.forEach(function (Za, _a) {
if (Ja[_a] || !Fa[_a] || Za.sistema !== Wa.sistema) return;
var $a = Math.sqrt(Math.pow(Ya.x - Za.x, 2) + Math.pow(Ya.y - Za.y, 2) + Math.pow(Ya.z - Za.z, 2));
if ($a > s.pontaSolta || !Ma(Wa, Ya)) return;
if (!Na[_a] || $a < Na[_a].d) Na[_a] = { t: Wa, pp: Xa, d: $a };
});
});
});
var Oa = {}, Pa = {};
var Qa = function (Wa) { var Xa = String(Wa.id); if (!Oa[Xa]) Oa[Xa] = la.opDoTrecho(Wa); return Oa[Xa]; };
Ia.forEach(function (Wa) {
["p1", "p2"].forEach(function (Xa) { Ea.forEach(function (Ya, Za) { if (Fa[Za] && Ka(Wa[Xa], Ya, Ga)) { Qa(Wa)[Xa] = { x: i(Fa[Za].x), y: i(Fa[Za].y), z: i(Fa[Za].z) }; Pa[String(Wa.id) + ":" + Xa] = 1; } }); });
});
Object.keys(Na).forEach(function (Wa) {
var Xa = Na[Wa], Ya = String(Xa.t.id) + ":" + Xa.pp; if (Pa[Ya]) return;
Qa(Xa.t)[Xa.pp] = { x: i(Fa[Wa].x), y: i(Fa[Wa].y), z: i(Fa[Wa].z) }; Pa[Ya] = 1; Ja[Wa] = true; Ca++;
});
Ia.forEach(function (Wa) {
var Xa = Oa[String(Wa.id)]; if (!Xa) return;
var Ya = B(ka.ops, Wa.id); Object.keys(Ya).forEach(function (Za) { if (Xa[Za] === undefined) Xa[Za] = Ya[Za]; }); Aa.push(Xa); Ba++;
});
var Ra = Ja.some(function (Wa) { return Wa; });
Ea.forEach(function (Wa, Xa) {
if (Ja[Xa] || Wa.opcional) return;
var Ya = Ia.some(function (Za) { return Za.sistema === Wa.sistema && [Za.p1, Za.p2].some(function (_a) { return j(_a, Wa) <= s.quaseLigado; }); });
if (Ra || Ya) Da.push(Wa.nome || Wa.sistema);
});
}
return { ok: true, tipo: "familia", modo: wa, tubos: Ba, soltasLigadas: Ca, semTubo: Da, de: { x: ra.x, z: ra.z, rotY: h(ra.rotY, 0) }, para: { x: va.x, z: va.z, rotY: va.rotY },
op: Aa.length === 1 ? Aa[0] : { op: "lote", id: z("giro", qa), ops: Aa } };
}
var Sa = g(pa.pecas).filter(function (Wa) { return String(Wa.id) === ma; })[0];
if (Sa) { var Ta = q(h(Sa.rotY, 0) + na * Z(Sa.peca) * Math.PI / 180); return { ok: true, tipo: "peca", de: { rotY: h(Sa.rotY, 0) }, para: { rotY: Ta }, op: Z(Sa.peca) === 45 ? { op: "instAlterar", id: Sa.id, rotY: Ta, saidaGirada: true } : { op: "instAlterar", id: Sa.id, rotY: Ta } }; }
var Ua = g(pa.acessorios).filter(function (Wa) { return String(Wa.id) === ma; })[0];
if (Ua) { var Va = ((h(Ua.giro, 0) + na * 90) % 360 + 360) % 360; return { ok: true, tipo: "acessorio", de: { giro: h(Ua.giro, 0) }, para: { giro: Va }, op: { op: "instAlterar", id: Ua.id, giro: Va } }; }
if (C(ga, ma)) return oa("Tubo não gira: arraste a ponta ou use Mover.");
return oa("Selecione UMA peça de instalação (louça, equipamento, caixa, ralo, registro) para girar.");
}
function da(ga) {
if (!ga || !ga.ok) return "";
var ha = ga.tubos ? "; " + ga.tubos + " tubo(s) acompanharam" : "";
if (ga.soltasLigadas) ha += "; " + ga.soltasLigadas + " ponta(s) solta(s) perto do ponto foram ligadas nele";
if (ga.semTubo && ga.semTubo.length) ha += ". ⚠ Sem tubo: " + ga.semTubo.join(", ") + " (ligue pelo + do ponto)";
return ha;
}
var ea = {
ctx: null, grupo: null, cota: null, realce: null, hover: null, rot: 0, giro: 0, _cache: {}, _t: 0, _mat: null, _matErro: null,
ativo: function () { var ga = a.BimInstUI; return !(ga && ga._previaHidro && !ga._previaHidro()); },
precisao: function () { var ga = a.BimBarraOpcoes; try { return ga && typeof ga.precisao === "function" ? ga.precisao() : null; } catch (ha) { return null; } },
naGrade: function (ga) { var ha = X(ga, ea.precisao()); return ha ? { x: ha.x, y: ga.y, z: ha.z, grade: ha.passo } : ga; },
modo: function () {
var ga = ea.ctx, ha = ga && ga.edit; if (!ha || !ha.on || !ha.sub || !ea.ativo()) return null;
if (ha.sub === "familia") { var ia = ha.famSel, ja = ia && ga.familia ? ga.familia(ia.famId) : null; return ja && ja.hospedagem !== "parede" ? "familia" : null; }
if (ha.sub === "inst") { var ka = a.BimInstUI, la = ka && ka.cfg; if (!la) return null; if (la.ferramenta === "peca") return "peca"; if (la.ferramenta === "acessorio") return "tubo"; if (la.ferramenta === "conexao-manual" && la.tipoConexao) return "no"; }
return null;
},
estado: function () { var ga = ea.ctx && ea.ctx.edit; return (ga && ga.estado) || { instalacoes: { trechos: [], pecas: [] }, familias: [], caixas: [] }; },
ops: function () { var ga = ea.ctx && ea.ctx.edit; return (ga && ga.ops) || []; },
base: function () { var ga = ea.ctx && ea.ctx.edit; return ga && isFinite(ga.base) ? ga.base : 0; },
categoria: function (ga) { var ha = ea.ctx && ea.ctx.familia ? ea.ctx.familia(ga) : null; return ha ? ha.categoria : null; },
alturaPadrao: function (ga, ha) {
var ia = a.HidKit; if (!ia || !ia.alturaInstalacao || !/^hid-/.test(String(ga))) return null;
try { return ia.alturaInstalacao(ga, ha && ha.tipo ? ha.tipo.nome : ""); } catch (ja) { return null; }
},
ehNivel: function (ga) { var ha = e(); return !!(ha && ha.FAMILIAS_NIVEL && ha.FAMILIAS_NIVEL[ga]); },
poseFamiliaEm: function (ga, ha) {
var ia = ea.ctx.edit, ja = ia.famSel; if (!ja) return null;
var ka = ea.ima("familia", ga, ha) || ea.liga("familia", ga, ha); if (ka) return ka;
if (!ga) return null;
var la = ea.ctx.famAval(ja.famId, ja.tipoId, ja.inst || {}); if (!la) return null;
ga = ea.naGrade(ga);
return aa(ea.estado(), la.caixaObstaculo || la.caixa, ga, { base: ea.base(), rot: h(ia.famRot, 0), louca: ea.categoria(ja.famId) === "loucas", nivel: ea.ehNivel(ja.famId), pisoNivel: true, altura: ea.alturaPadrao(ja.famId, la) });
},
posePecaEm: function (ga, ha) {
var ia = a.BimInstUI, ja = ia && ia.cfg, ka = c(); if (!ja || !ka) return null;
var la = ea.ima("peca", ga, ha) || ea.liga("peca", ga, ha); if (la) return la;
if (!ga) return null;
ga = ea.naGrade(ga);
var ma = ka.PECAS[ja.peca], na = e(), oa = ea.base();
if (ma && ma.sistemas[0] === "eletrica") oa = ja.peca === "caixa_octogonal" ? ea.base() + h(ja.cota, 2.75) : ea.base() + h(ja.alturaPiso, 0.30);
var pa = { x: i(ga.x), y: i(oa), z: i(ga.z), rotY: q(ea.rot * Math.PI / 180), encaixe: null };
if (na && na.PECAS_NIVEL && na.PECAS_NIVEL[ja.peca] && na.em) { try { var qa = na.em(ea.estado(), ga, ea.base(), na.parametros || {}); if (qa && isFinite(qa.y)) { pa.y = i(qa.y); pa.encaixe = "piso"; } } catch (ra) {} }
pa.cota = $(ea.estado(), pa, null);
return pa;
},
trocar: {}, trocarEm: null,
itemArmado: function (ga) {
var ha = ea.ctx, ia = ha && ha.edit, ja = a.BimInstUI, ka = ja && ja.cfg;
if (ga === "familia") {
var la = ia && ia.famSel; if (!la) return null; var ma = ha.famAval(la.famId, la.tipoId, la.inst || {}); if (!ma) return null;
return { item: { tipo: "familia", famId: la.famId, tipoId: la.tipoId, inst: la.inst || {} }, av: ma, inst: la.inst || {}, altura: h((la.inst || {}).Altura_montagem, h(ma.valores && ma.valores.Altura_montagem, 0.30)) };
}
if (ga !== "peca" || !ka) return null;
return { item: { tipo: "peca", peca: ka.peca }, av: null, altura: h(ka.alturaPiso, 0.30) };
},
ima: function (ga, ha, ia) {
var ja = a.EleManual; if (!ja) return null;
var ka = ea.itemArmado(ga); if (!ka || !ja.classeDe(ka.item, ka.av)) return null;
var la = !!(ia && isFinite(ia.clientX) && !ia.toque2d), ma = ia && ia.toque2d ? ia.toque2d : (la && ea.ctx.paredeSob ? ea.ctx.paredeSob(ia.clientX, ia.clientY) : null);
var na = f(), oa = ha ? ea.naGrade(ha) : null;
if (la && !(ma && ma.parede != null) && ea._planoY) { var pa = ea._planoY(ia, ea.base()); if (pa) oa = ea.naGrade(pa); }
var qa = ja.pose({ estado: ea.estado(), avaliar: ea.ctx.famAval, item: ka.item, av: ka.av, p: oa ? { x: oa.x, z: oa.z } : null, toque: ma,
camera: la && ea.ctx.olho ? ea.ctx.olho() : null, altura: ka.altura, base: ea.base(),
alturaCursor: la && ia.shiftKey && ma && ma.parede != null ? ma.y - ea.base() : null,
tela: la && na && na.telaDe ? function (ta, ua, va) { var wa = na.telaDe(ta, ua, va); return wa && !wa.atras ? wa : null; } : null,
cursor: la ? { x: ia.clientX, y: ia.clientY } : null, trocar: ea.trocar });
if (!qa) return null;
if (ea.trocarEm && qa.parede !== ea.trocarEm) { ea.trocar = {}; ea.trocarEm = null; }
var ra = { x: qa.x, y: qa.y, z: qa.z, rotY: qa.rotY, encaixe: "parede", parede: qa.parede, ima: qa, cota: qa.cota, yCota: i(ea.base() + qa.altura) };
if (ga === "familia" && Math.abs(qa.altura - ka.altura) > 1e-6) { var sa = {}; Object.keys(ka.inst).forEach(function (ta) { sa[ta] = ka.inst[ta]; }); sa.Altura_montagem = qa.altura; ra.inst = sa; }
return ra;
},
liga: function (ga, ha, ia) {
var ja = a.HidLigaCaixaUI; if (!ja || !ja.ativo()) return null; var ka = ea.itemArmado(ga), la = ka && ja.item(ka.item, ga === "peca" ? a.BimInstUI.cfg : null); if (!la) return null;
var ma = !!(ia && isFinite(ia.clientX) && !ia.toque2d), na = (ma && ea._cursorNoTubo(ia, la)) || ha; if (!na) return null;
var oa = e(), pa = ea.base(); if (oa && oa.em) { try { var qa = oa.em(ea.estado(), na, ea.base(), oa.parametros || {}); if (qa && isFinite(qa.y)) pa = i(qa.y); } catch (sa) {} }
var ra = ja.pose({ estado: ea.estado(), avaliarFam: ea.ctx.famAval, ops: ea.ops() }, la, { x: na.x, z: na.z }, { yPiso: pa, raio: ma || !ea._esc2d ? undefined : Math.min(0.6, Math.max(0.2, 70 / ea._esc2d)) });
if (!ra) { if (ja.motivo) ea._status("Aqui a caixa não liga no tubo: " + ja.motivo + ". Clique para deixá-la solta, ou mude o lugar."); return null; }
return { x: ra.pose.x, y: ra.pose.y, z: ra.pose.z, rotY: ra.pose.rotY, inst: ra.pose.inst, encaixe: "tubo", liga: ra, item: la, yPiso: pa, cur: { x: na.x, z: na.z }, n: ea.ops().length, ev: ma ? { x: ia.clientX, y: ia.clientY } : null, cota: null };
},
_cursorNoTubo: function (ga, ha) {
var ia = f(), ja = a.HidCaixa90, ka = a.HidLigaCaixa; if (!ia || !ia.telaDe || !ja || !ka) return null; var la = ha.sistema ? [ha.sistema] : ["esgoto", "pluvial"];
var ma = G(ea.estado(), { x: ga.clientX, y: ga.clientY }, { proj: function (na) { var oa = ia.telaDe(na.x, na.y, na.z); return oa && !oa.atras ? oa : null; }, tol: 48, filtro: function (na) { return la.indexOf(na.sistema) >= 0 && ja._int.deitado(na); } });
return ma ? ea._planoY(ga, ma.q.y) : null;
},
naTela2d: function (ga, ha) {
var ia = a.Bim2D, ja = a.BimInstCon, ka = ia && ia._cache ? ia._cache[ga] : null, la = ia && ia.def ? ia.def(ga) : null; if (!ka || !ka.svg || !la || !ja) return null;
var ma = ja.noDesenho(la, ha), na = ka.svg.getScreenCTM(); if (!ma || !na) return null; return { x: na.a * ma.x + na.c * ma.y + na.e, y: na.b * ma.x + na.d * ma.y + na.f };
},
engatado: function () { if (ea.ctx && ea.hoverNo && ea.modo() === "no") return true; return !!(ea.ctx && ea._pose && (ea._pose.ima || ea._pose.liga) && ea.modo() && (ea._vista === "2d" || (ea.grupo && ea.grupo.visible))); },
faceNoCorte: function (ga, ha) {
var ia = a.BimInstCon, ja = a.EleManual; if (!ia || !ia.profundidade || !ja || !ha) return null;
var ka = ia.profundidade(ga, ha), la = ia.profundidade(ga, ia.noPlano(ga, ia.noDesenho(ga, ha), 1)); if (ka == null || la == null) return null;
var ma = ia.noPlano(ga, ia.noDesenho(ga, ha), 1), na = ma.x - ha.x, oa = ma.z - ha.z, pa = h((ga.corte || ga).prof, 0) || 1e9, qa = null;
ja.paredes(ea.estado()).forEach(function (ra) {
var sa = na * ra.n[0] + oa * ra.n[1]; if (Math.abs(sa) < 0.5 || ha.y < ra.y0 || ha.y > ra.y1) return;
var ta = sa > 0 ? -1 : 1, ua = (ha.x - ra.c[0]) * ra.n[0] + (ha.z - ra.c[1]) * ra.n[1], va = (ta * ra.e - ua) / sa; if (va < -ra.e * 2 || va > pa) return;
var wa = ha.x + na * va, xa = ha.z + oa * va; if (Math.abs((wa - ra.c[0]) * ra.u[0] + (xa - ra.c[1]) * ra.u[1]) > ra.h) return;
if (!qa || va < qa.k) qa = { k: va, parede: ra.id, x: wa, y: ha.y, z: xa };
});
return qa;
},
cfgTubo: function (ga) { var ha = a.BimInstUI, ia = (ha && ha.cfg) || {}, ja = ea.ctx && ea.ctx.edit; return { famId: ia.famId, tipoId: ia.tipoId, giro: ea.giro, dnNovo: ia.dnNovo, dnRamal: ia.dnRamal, cursor: ga || null, piso: ja && isFinite(h(ja.base, NaN)) ? h(ja.base, 0) : null }; },
filtroTubo: function (ga) { var ha = c(), ia = v(ga); return function (ja) { var ka = ha.SISTEMAS[ja.sistema]; if (!ka) return false; return ia === "acessorio" ? ka.grupo === "agua" : (ka.grupo !== "eletrica" && ka.grupo !== "bandeja" && ka.grupo !== "ar"); }; },
matFantasma: function (ga) {
var ha = ea.ctx.THREE;
if (!ea._mat) ea._mat = new ha.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0b5d80, transparent: true, opacity: 0.55, depthWrite: false, side: ha.DoubleSide });
if (!ea._matErro) ea._matErro = new ha.MeshStandardMaterial({ color: 0xef4444, emissive: 0x7f1d1d, transparent: true, opacity: 0.55, depthWrite: false, side: ha.DoubleSide });
return ga ? ea._matErro : ea._mat;
},
_matPeca: function (ga) {
var ha = ea.ctx.THREE, ia; if (Array.isArray(ga)) return ga.map(ea._matPeca); if (!ga || !ga.color || ga === ea._mat) return ea.matFantasma(false);
ia = ga.uuid || String(ga.color.getHex()); ea._matsP = ea._matsP || {}; if (ea._matsP[ia]) return ea._matsP[ia];
var ja = new ha.MeshStandardMaterial({ color: ga.color.getHex(), map: ga.map || null, transparent: true, opacity: 0.72 * (ga.opacity != null ? Math.max(0.5, ga.opacity) : 1), roughness: 0.7, metalness: 0.05, side: ha.DoubleSide, depthWrite: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
ea._matsP[ia] = ja; return ja;
},
_quinas: function (ga) {
var ha = ea.ctx.THREE, ia = ea.ctx.S, ja = ia && ia._arestasDe && ha.LineSegments && ga.geometry ? ia._arestasDe(ga.geometry) : null; if (!ja || !ja.length) return;
if (!ea._matQ) ea._matQ = new ha.LineBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.9 });
var ka = new ha.BufferGeometry(); ka.setAttribute("position", new ha.BufferAttribute(ja, 3)); var la = new ha.LineSegments(ka, ea._matQ); la.renderOrder = 998; la.userData.colocarQuinas = true; la.raycast = function () {}; ga.add(la);
},
_limparGrupo: function () { if (ea.grupo) { ea.ctx.scene.remove(ea.grupo); ea.grupo = null; } ea._chave = null; },
limpar: function () {
if (!ea.ctx) return;
ea._limparGrupo();
if (ea.cota) { ea.ctx.scene.remove(ea.cota); ea.cota = null; }
if (ea.marcas) { ea.ctx.scene.remove(ea.marcas); ea.marcas = null; }
if (a.HidLigaCaixaUI) a.HidLigaCaixaUI.trocar = false;
if (ea.realce) ea.realce.visible = false;
ea.hover = null; ea.hoverNo = null; ea._fam = null; ea._pose = null; ea._u2d = null;
ea._limpar2d();
},
_malhasFamilia: function (ga) {
var ha = ea.ctx.famAval(ga.famId, ga.tipoId, ga.inst || {}); if (!ha || !ha.solidos || !ha.solidos.length || !ea.ctx.famMalhas) return [];
return ea.ctx.famMalhas(ha, { x: 0, y: 0, z: 0, rotY: 0 }, null);
},
_malhasInst: function (ga, ha) {
var ia = a.BimInstUI, ja = a.BimEdit, ka = ea.ctx.THREE; if (!ia || !ja || !ia.malhas) return [];
var la = a.HidKitUI, ma = la ? la.aoReconstruir : null, na = { r: ia._ultimaRede, c: ia._corVerif, n: ia._nivelFeito, s: ia._segsDe }, oa = [];
try {
if (la) la.aoReconstruir = function () {};
ia._corVerif = null;
var pa = ja.aplicar(ga);
ia.malhas(pa, ea.ctx.famAval, ka).forEach(function (qa) { if (qa.marcador || (ha && !ha[qa.id] && !/^c/.test(String(qa.id)))) return; qa.malhas.forEach(function (ra) { oa.push(ra); }); });
} catch (qa) { oa = []; }
finally { if (la) la.aoReconstruir = ma; ia._ultimaRede = na.r; ia._corVerif = na.c; ia._nivelFeito = na.n; ia._segsDe = na.s; }
return oa;
},
_grupoCom: function (ga, ha) {
if (ea.grupo && ea._chave === ga) return ea.grupo;
ea._limparGrupo();
var ia = ea.ctx.THREE, ja = new ia.Group();
ha().forEach(function (ka) { ka.material = ea._matPeca(ka.material); ka.userData = ka.userData || {}; ka.userData.colocarMat = ka.material; ka.renderOrder = 997; ja.add(ka); try { ea._quinas(ka); } catch (la) {} });
ja.userData.colocarFantasma = true; ja.name = "inst-colocar-fantasma";
ea.ctx.scene.add(ja); ea.grupo = ja; ea._chave = ga;
return ja;
},
_naFace: function (ga) {
if (!ea.grupo || !ga.ima) return;
var ha = Math.sin(ga.rotY), ia = Math.cos(ga.rotY), ja = ea.ctx.olho ? ea.ctx.olho() : null;
ea.grupo.position.set(ga.x + ha * 0.006, ga.y, ga.z + ia * 0.006);
if (ea.cota && ja) ea.cota.visible = (ja.x - ga.x) * ha + (ja.z - ga.z) * ia > 0;
},
_pintarErro: function (ga) { if (!ea.grupo) return; ea.grupo.traverse(function (ha) { if (ha.isMesh) ha.material = ga ? ea.matFantasma(true) : (ha.userData && ha.userData.colocarMat) || ea.matFantasma(false); }); },
_cota3d: function (ga, ha) {
var ia = ea.ctx.THREE;
if (ea.cota) { ea.ctx.scene.remove(ea.cota); ea.cota = null; }
if (!ga) return;
var ja = new ia.Group(), ka = ha + 0.02;
var la = new ia.BufferGeometry().setFromPoints([new ia.Vector3(ga.a.x, ka, ga.a.z), new ia.Vector3(ga.b.x, ka, ga.b.z)]);
var ma = new ia.Line(la, new ia.LineDashedMaterial({ color: 0xf59e0b, dashSize: 0.05, gapSize: 0.03, depthTest: false })); ma.computeLineDistances(); ma.renderOrder = 999; ja.add(ma);
if (typeof document !== "undefined") {
var na = document.createElement("canvas"); na.width = 160; na.height = 48; var oa = na.getContext("2d");
oa.fillStyle = "rgba(255,255,255,.92)"; oa.fillRect(0, 0, 160, 48); oa.strokeStyle = "#f59e0b"; oa.lineWidth = 3; oa.strokeRect(1.5, 1.5, 157, 45);
oa.fillStyle = "#92400e"; oa.font = "bold 28px sans-serif"; oa.textAlign = "center"; oa.textBaseline = "middle"; oa.fillText(k(ga.d, 2) + " m", 80, 25);
var pa = new ia.Sprite(new ia.SpriteMaterial({ map: new ia.CanvasTexture(na), depthTest: false, transparent: true }));
pa.position.set((ga.a.x + ga.b.x) / 2, ka + 0.08, (ga.a.z + ga.b.z) / 2); pa.scale.set(0.32, 0.096, 1); pa.renderOrder = 1000; ja.add(pa);
}
ja.userData.colocarCota = true; ea.ctx.scene.add(ja); ea.cota = ja;
},
_realce3d: function (ga) {
var ha = ea.ctx.THREE;
if (!ga) { if (ea.realce) ea.realce.visible = false; return; }
if (!ea.realce) {
ea.realce = new ha.Mesh(new ha.CylinderGeometry(1, 1, 1, 16, 1, true), new ha.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.45, depthTest: false, depthWrite: false, side: ha.DoubleSide }));
ea.realce.renderOrder = 996; ea.realce.userData.colocarRealce = true; ea.ctx.scene.add(ea.realce);
}
var ia = new ha.Vector3(ga.p1.x, ga.p1.y, ga.p1.z), ja = new ha.Vector3(ga.p2.x, ga.p2.y, ga.p2.z), ka = ia.distanceTo(ja), la = Math.max(0.012, (h(ga.dn, 25) / 1000) * 0.75);
ea.realce.scale.set(la, ka, la); ea.realce.position.copy(ia).add(ja).multiplyScalar(0.5);
ea.realce.quaternion.setFromUnitVectors(new ha.Vector3(0, 1, 0), ja.clone().sub(ia).normalize());
ea.realce.visible = true; ea.realce.userData.trecho = ga.id;
},
_planoY: function (ga, ha) {
var ia = ea.ctx.THREE, ja = ea.ctx.camera ? ea.ctx.camera() : null, ka = ea.ctx.canvas; if (!ja || !ka) return null;
var la = ka.getBoundingClientRect(), ma = new ia.Vector2(((ga.clientX - la.left) / la.width) * 2 - 1, -((ga.clientY - la.top) / la.height) * 2 + 1), na = new ia.Raycaster();
na.setFromCamera(ma, ja); var oa = new ia.Vector3(); return na.ray.intersectPlane(new ia.Plane(new ia.Vector3(0, 1, 0), -ha), oa) ? { x: oa.x, y: ha, z: oa.z } : null;
},
mover: function (ga) {
var ha = ea.modo();
if (!ha) {
var ia = ea.ctx && ea.ctx.edit && ea.ctx.edit.on && ea.ctx.edit.sub === "familia" ? ea.ctx.edit.famSel : null;
if (ia && ea._chave && ea._chave.indexOf("h|" + ia.famId + "|") === 0) return false;
if (ea.grupo || ea.cota || (ea.realce && ea.realce.visible)) ea.limpar(); return false;
}
ea._ev = { x: ga.clientX, y: ga.clientY, shift: !!ga.shiftKey }; ea._vista = "3d";
var ja = Date.now();
if (ja - ea._t < 30) { if (!ea._rastro) ea._rastro = setTimeout(function () { ea._rastro = null; var na = ea._ev; if (na && ea.modo()) ea.mover({ clientX: na.x, clientY: na.y, shiftKey: na.shift }); }, 32); return false; }
ea._t = ja;
if (ha === "tubo") return ea._moverTubo3d(ga);
if (ha === "no") { var ka = f(), la = ka && ka.telaDe ? function (na) { var oa = ka.telaDe(na.x, na.y, na.z); return oa && !oa.atras ? oa : null; } : null; ea._mostrarNo(la ? ea._noSob({ x: ga.clientX, y: ga.clientY }, la, 26) : null, "3d"); return false; }
var ma = ea.ctx.planoPonto ? ea.ctx.planoPonto(ga.clientX, ga.clientY) : null;
if (!ea._mostrarPose(ha, ma, { clientX: ga.clientX, clientY: ga.clientY, shiftKey: !!ga.shiftKey })) { if (ea.grupo) ea.grupo.visible = false; ea._marcas3d(null); }
return false;
},
_mostrarPose: function (ga, ha, ia) {
var ja, ka;
if (ga === "familia") {
var la = ea.ctx.edit.famSel; ja = ea.poseFamiliaEm(ha, ia); if (!ja) return null;
var ma = ja.inst ? { famId: la.famId, tipoId: la.tipoId, inst: ja.inst } : la;
ka = ea._grupoCom("f|" + ma.famId + "|" + ma.tipoId + "|" + JSON.stringify(ma.inst || {}), function () { return ea._malhasFamilia(ma); });
} else {
var na = a.BimInstUI.cfg; ja = ea.posePecaEm(ha, ia); if (!ja) return null;
var oa = { op: "peca", id: "__colocar", peca: na.peca, sistema: (c().PECAS[na.peca].sistemas.indexOf(na.sistema) >= 0 ? na.sistema : c().PECAS[na.peca].sistemas[0]), x: 0, y: 0, z: 0, rotY: 0 };
if (na.pecaDn) oa.dn = na.pecaDn; if (c().PECAS[na.peca].materiais) oa.material = na.pecaMat;
ka = ea._grupoCom("k|" + JSON.stringify(oa), function () { return ea._malhasInst([oa], { __colocar: 1 }); });
}
ka.position.set(ja.x, ja.y, ja.z); ka.rotation.set(0, ja.rotY, 0); ka.visible = true;
ea._pose = ja; ea._cota3d(ja.cota, ja.yCota != null ? ja.yCota : ja.y); ea._naFace(ja); ea._marcas3d(ea._bocasDe(ga, ja));
if (ja.liga) { ea._status(a.HidLigaCaixaUI.dica(ja.liga)); if (a.HidSelecaoUI && a.HidSelecaoUI.esconder) a.HidSelecaoUI.esconder(); }
if (ja.ima) ea._status(ja.ima.texto + ". Clique para colocar; Espaço troca a face; Shift + mouse muda a altura; Esc encerra.");
if (ja.alturaPadrao) ea._status("Entra a " + String(Math.round(ja.alturaPadrao.valor * 100) / 100).replace(".", ",") + " m do piso (altura padrão de instalação: " + ja.alturaPadrao.texto + "). Mude em Propriedades › Elevação.");
return ja;
},
_bocasDe: function (ga, ha) {
if (ha.liga) return ha.liga.bocas; var ia = a.BimInstPrevia; if (!ia || ga !== "familia") return null;
var ja = ea.ctx.edit.famSel, ka = ja && ea.ctx.famAval(ja.famId, ja.tipoId, ha.inst || ja.inst || {}); return ka ? ia.bocasDaFamilia(ka.conectores, ha) : null;
},
_marcas3d: function (ga) {
var ha = a.BimInstPrevia, ia = ea.ctx.THREE; if (!ha || !ga || !ga.length || typeof document === "undefined") { if (ea.marcas) ea.marcas.visible = false; return; }
var ja = ga[0], ka = JSON.stringify(ga.map(function (ma) { return [ma.papel, i(ma.x - ja.x), i(ma.y - ja.y), i(ma.z - ja.z), i(ma.d.x), i(ma.d.y || 0), i(ma.d.z), ma.ligado ? 1 : 0]; }));
if (!ea.marcas || ea.marcas.userData.ch !== ka) {
if (ea.marcas) ea.ctx.scene.remove(ea.marcas); var la = new ia.Group(); la.userData.ch = ka; la.userData.colocarMarcas = true; ea.marcas = la; ea.ctx.scene.add(la);
ga.forEach(function (ma) {
var na = ha.PAPEL[ma.papel].cor, oa = new ia.MeshBasicMaterial({ color: na, transparent: true, opacity: ma.ligado ? 0.95 : 0.6, depthTest: false, toneMapped: false }), pa = ma.papel === "entrada", qa = new ia.Vector3(ma.d.x, ma.d.y || 0, ma.d.z), ra = new ia.Vector3(ma.x - ja.x, ma.y - ja.y, ma.z - ja.z), sa = new ia.Vector3(0, 1, 0);
var ta = new ia.Group(), ua = new ia.Vector3(); ta.position.copy(ra); ta.userData.seta = true; la.add(ta);
var va = new ia.Mesh(new ia.CylinderGeometry(0.012, 0.012, 0.16, 10), oa), wa = new ia.Mesh(new ia.ConeGeometry(0.035, 0.08, 14), oa);
va.position.copy(ua).addScaledVector(qa, pa ? 0.21 : 0.12); wa.position.copy(ua).addScaledVector(qa, pa ? 0.09 : 0.24); va.quaternion.setFromUnitVectors(sa, qa); wa.quaternion.setFromUnitVectors(sa, pa ? qa.clone().negate() : qa);
[va, wa].forEach(function (Aa) { Aa.renderOrder = 1001; ta.add(Aa); });
var xa = document.createElement("canvas"); xa.width = 176; xa.height = 52; var ya = xa.getContext("2d"); ya.fillStyle = "rgba(255,255,255,.94)"; ya.fillRect(0, 0, 176, 52); ya.strokeStyle = na; ya.lineWidth = 4; ya.strokeRect(2, 2, 172, 48); ya.fillStyle = na; ya.font = "bold 32px sans-serif"; ya.textAlign = "center"; ya.textBaseline = "middle"; ya.fillText(ha.PAPEL[ma.papel].rotulo, 88, 28);
var za = new ia.Sprite(new ia.SpriteMaterial({ map: ea._texRotulo(xa), depthTest: false, transparent: true, toneMapped: false })); za.position.copy(ua).addScaledVector(qa, 0.38); za.position.y += 0.03; za.userData.rotulo = true; za.scale.set(0.2, 0.059, 1); za.renderOrder = 1002; ta.add(za);
});
}
ea.marcas.position.set(ja.x, ja.y, ja.z); ea.marcas.visible = true; ea._tamanhoMarcas(ja);
},
_texRotulo: function (ga) { var ha = ea.ctx.THREE, ia = new ha.CanvasTexture(ga); if (ha.SRGBColorSpace) ia.colorSpace = ha.SRGBColorSpace; return ia; },
_tamanhoMarcas: function (ga) {
var ha = ea.ctx.camera ? ea.ctx.camera() : null, ia = ea.ctx.canvas, ja = ia && ia.clientHeight ? ia.clientHeight : 600; if (!ha) return;
var ka = ha.isOrthographicCamera ? (ha.top - ha.bottom) / (ha.zoom || 1) : 2 * Math.tan((ha.fov || 50) * Math.PI / 360) * Math.sqrt(Math.pow(ha.position.x - ga.x, 2) + Math.pow(ha.position.y - ga.y, 2) + Math.pow(ha.position.z - ga.z, 2));
var la = ka / ja * 18, ma = Math.max(1, Math.min(4, la / 0.059));
ea.marcas.children.forEach(function (na) { if (na.userData && na.userData.seta) na.scale.setScalar(ma); });
},
_corParte: function (ga, ha) {
var ia = a.BimInstUI, ja = null; try { ja = ia && ia._matRegistro ? ia._matRegistro(ea.ctx.THREE, ha.material, ha.sistema, ga.acab || ga.papel) : null; } catch (ka) { ja = null; } return ja || ea.matFantasma(false);
},
aposClique: function () { if (ea.grupo) ea.grupo.visible = false; if (ea.marcas) ea.marcas.visible = false; if (ea.cota) { ea.ctx.scene.remove(ea.cota); ea.cota = null; } ea._pose = null; ea._limpar2d(); },
hospedada: function (ga, ha, ia) {
if (!ea.ctx || !ea.ativo()) return false; if (!ha) { if (ea.grupo) ea.grupo.visible = false; return true; }
var ja = ea._grupoCom("h|" + ga.famId + "|" + ga.tipoId + "|" + JSON.stringify(ga.inst || {}), function () { return ea._malhasFamilia(ga); }); if (!ja.children.length) { ea._limparGrupo(); return false; }
ja.position.set(ha.x, ha.y, ha.z); ja.rotation.set(0, ia, 0); ja.visible = true; return true;
},
_moverTubo3d: function (ga) {
var ha = f(), ia = a.BimInstUI, ja = ia && ia.cfg; if (!ha || !ha.telaDe || !ja) return false;
var ka = ea.estado(), la = G(ka, { x: ga.clientX, y: ga.clientY }, { proj: function (ma) { var na = ha.telaDe(ma.x, ma.y, ma.z); return na && !na.atras ? na : null; }, tol: s.pxTubo, filtro: ea.filtroTubo(ja.famId) });
return ea._mostrarTubo(la, function (ma) { return ea._planoY(ga, ma.y); }, "3d");
},
_noSob: function (ga, ha, ia) {
var ja = a.BimInstUI, ka = ja && ja._ultimaRede, la = null; if (!ka) { try { ka = c().rede(ea.estado(), ea.ctx.famAval); } catch (ma) { ka = null; } }
g(ka && ka.conexoes).forEach(function (ma) { var na = ha(ma); if (!na) return; var oa = Math.hypot(na.x - ga.x, na.y - ga.y); if (oa <= ia && (!la || oa < la.d - 1e-9 || (oa < la.d + 1e-9 && ma.y > la.c.y))) la = { d: oa, c: ma }; });
return la && la.c;
},
_mostrarNo: function (ga, ha) {
var ia = a.BimInstUI, ja = a.HidComponentes, ka = c(), la = ia.cfg, ma = ea.estado(); ea.hoverNo = null;
if (!ga || !ja) { if (ea.grupo) ea.grupo.visible = false; ea._status(ia.dicaConexaoManual()); return null; }
var na = ja.opsForcar(ma, ga, la.tipoConexao), oa = ka.nomeConexao(la.tipoConexao, ga.material); if (!na.ok) { if (ea.grupo) ea.grupo.visible = false; ea._status(na.motivo); return { no: ga, erro: na.motivo }; }
var pa = g(ga.ramos).map(String), qa = g(ma.instalacoes && ma.instalacoes.trechos).filter(function (za) { return pa.indexOf(String(za.id)) >= 0; }), ra = qa.map(function (za) { return ka.opDoTrecho(za); }).concat(na.op.op === "lote" ? na.op.ops : [na.op]);
function sa(za) { return [i(za.x - ga.x), i(za.y - ga.y), i(za.z - ga.z)]; }
var ta = "n|" + la.tipoConexao + "|" + JSON.stringify(qa.map(function (za) { var Aa = sa(za.p1), Ba = sa(za.p2), Ca = Math.max(0.3, Math.hypot(Ba[0] - Aa[0], Ba[1] - Aa[1], Ba[2] - Aa[2])); return [za.sistema, za.material, za.dn, Aa.map(function (Da) { return Math.abs(Da) < 0.03 ? 0 : i(Da / Ca); }), Ba.map(function (Da) { return Math.abs(Da) < 0.03 ? 0 : i(Da / Ca); })]; })), ua = ta + "|" + [i(ga.x), i(ga.y), i(ga.z)].join(",");
ea._grupoCom(ua, function () { return ea._malhasInst(ra, {}); });
if (!ea._noRes || ea._noRes.chave !== ua) {
var va = null; try { var wa = ka.rede(a.BimEdit.aplicar(ra), ea.ctx.famAval), xa = ja.noEm(wa, ga, 0.05), ya = g(wa.avisos).filter(function (za) { return za.x != null && j(za, ga) < 0.05; }); if (!xa || xa.tipo !== la.tipoConexao) va = ya.length ? ya[ya.length - 1].texto : oa + " não serve neste nó: fica a conexão automática."; } catch (za) { va = null; }
ea._noRes = { chave: ua, erro: va };
}
ea.grupo.position.set(0, 0, 0); ea.grupo.rotation.set(0, 0, 0); ea.grupo.visible = true; ea._pintarErro(!!ea._noRes.erro);
ea.hoverNo = { t: Date.now(), no: ga, vista: ha };
ea._status(ea._noRes.erro || oa + " no nó dos tubos " + pa.join(", ") + " · DN " + ga.dn + ". Clique para colocar; Esc encerra."); return { no: ga, erro: ea._noRes.erro, forma: ta, trs: qa };
},
_mostrarTubo: function (ga, ha, ia) {
var ja = a.BimInstUI, ka = ja && ja.cfg;
if (!ga) { ea.hover = null; if (ea.grupo) ea.grupo.visible = false; ea._realce3d(null); if (ea.cota) { ea.ctx.scene.remove(ea.cota); ea.cota = null; } ea._status("Passe o mouse EM CIMA de um tubo: ele realça e a peça aparece no eixo, no DN dele. Espaço gira em torno do tubo; Esc encerra."); return false; }
var la = ha ? ha(ga.q) : null, ma = W(ea.estado(), ea.ctx.famAval, ea.ops(), { trecho: ga.trecho.id, q: ga.q }, ea.cfgTubo(la));
ea.hover = { t: Date.now(), trecho: ga.trecho.id, q: ga.q, res: ma, vista: ia, cursor: la };
ea._realce3d(ga.trecho);
if (!ma.ok) { if (ea.grupo) ea.grupo.visible = false; ea._status(ma.motivo); return false; }
var na = ma.previa, oa = "t|" + ka.famId + "|" + JSON.stringify(na);
if (ma.oQue === "acessorio") {
ea._grupoCom(oa, function () {
var pa = a.HidGeo, qa = c(), ra = ea.ctx.THREE; if (!pa || !ja._malhaG) return [];
var sa = qa.ACESSORIOS[na.acessorio].variantes[na.variante] || {}, ta = pa.registro({ centro: na.centro, dir: na.dir, comprimento: na.comprimento, dn: na.dn, material: na.material, variante: na.variante, acessorio: na.acessorio, varMaterial: sa.material }, { lod: "perto", frente: J(na) });
return ta.partes.filter(function (ua) { return ua.papel !== "marca"; }).map(function (ua) { return ja._malhaG(ra, ua.malha, ea._corParte(ua, na)); });
});
} else ea._grupoCom(oa, function () { return ea._malhasInst(na.ops, null); });
ea.grupo.position.set(0, 0, 0); ea.grupo.rotation.set(0, 0, 0); ea.grupo.visible = true; ea._pintarErro(false);
ea._status(ma.nome + " no trecho " + ma.trecho + " · DN " + ma.dn + (ma.avisos.length ? " — " + ma.avisos.join(" ") : "") + ". Clique para colocar (o tubo é dividido); Espaço gira em torno do tubo; Esc encerra.");
return true;
},
_status: function (ga) { var ha = Date.now(); if (ga === ea._ultStatus && ha - (ea._ultStT || 0) < 500) return; ea._ultStatus = ga; ea._ultStT = ha;
try { if (a.BimShell && BimShell.status) BimShell.status(ga); } catch (ia) {} },
_limpar2d: function () { if (typeof document === "undefined" || !ea._tem2d) return; ea._tem2d = false; Array.prototype.forEach.call(document.querySelectorAll("g.ic-cam"), function (ga) { ga.parentNode.removeChild(ga); }); },
mover2d: function (ga, ha, ia) {
var ja = ea.ctx ? ea.modo() : null, ka = a.Bim2D, la = a.BimInstCon, ma = ka && ka._cache ? ka._cache[ga] : null;
if (!ja || !ma || !ma.svg || !ia || !la) { if (!ja) ea._limpar2d(); return; }
var na = ka.def ? ka.def(ga) : null; if (!na) return;
var oa = na.tipo === "planta", pa = oa ? { x: ia[0], y: ea.base(), z: ia[1] } : la.doDesenho(na, { x: ia[0], y: ia[1] });
if (!pa) return;
var qa = ma.svg.getScreenCTM(), ra = qa ? Math.abs(qa.a) || 1 : 1;
var sa = function (vb) { return la.noDesenho(na, vb); }, ta = "http://www.w3.org/2000/svg";
var ua = ma.svg.querySelector("g.ic-cam");
if (!ua) { ua = document.createElementNS(ta, "g"); ua.setAttribute("class", "ic-cam"); ua.setAttribute("pointer-events", "none"); ua.setAttribute("data-colocar", "1"); }
if (ua.parentNode !== ma.svg || ma.svg.lastChild !== ua) ma.svg.appendChild(ua);
while (ua.firstChild) ua.removeChild(ua.firstChild);
ea._tem2d = true; ea._vista = "2d"; ea._u2d = { id: ga, p: [ia[0], ia[1]] }; ea._esc2d = oa ? ra : null; var va = a.performance ? a.performance.now() : 0;
function wa() { if (a.performance) { ea._ms2d = a.performance.now() - va; } }
function xa(vb, wb) { var xb = document.createElementNS(ta, vb); Object.keys(wb).forEach(function (yb) { xb.setAttribute(yb, wb[yb]); }); if (vb !== "text") xb.setAttribute("vector-effect", "non-scaling-stroke"); ua.appendChild(xb); return xb; }
function ya(vb, wb) { var xb = ""; vb.forEach(function (yb, zb) { var Ab = sa(yb); if (Ab) xb += (zb ? "L" : "M") + i(Ab.x) + " " + i(Ab.y); }); return xb ? xa("path", Object.assign({ d: xb }, wb)) : null; }
var za = { fill: "rgba(56,189,248,.28)", stroke: "#0284c7", "stroke-width": "1.6" }, Aa = { stroke: "#d97706", "stroke-width": "1", "stroke-dasharray": "10 3 2 3", fill: "none", "data-previa-eixo": "1" };
if (ja === "tubo") {
var Ba = a.BimInstUI.cfg, Ca = oa ? null : pa;
var Da = G(ea.estado(), { x: ia[0], y: ia[1] }, { proj: sa, tol: s.pxTubo / ra, filtro: ea.filtroTubo(Ba.famId), yTrab: Ca ? Ca.y : null });
ea._mostrarTubo(Da, function () { return oa ? { x: ia[0], y: 0, z: ia[1] } : pa; }, ga);
if (!Da) return;
ya([Da.trecho.p1, Da.trecho.p2], { stroke: "#facc15", "stroke-width": "9", "stroke-opacity": ".55", fill: "none", "stroke-linecap": "round", "data-colocar-realce": Da.trecho.id });
var Ea = ea.hover && ea.hover.res;
if (Ea && Ea.ok) {
var Fa = Ea.previa, Ga = Math.max(0.02, Fa.dn / 1000);
if (Ea.oQue === "acessorio") {
var Ha = Fa.comprimento / 2, Ia = I(Fa.dir), Ja = J(Fa), Ka = Ja ? { x: Ja[0], y: Ja[1], z: Ja[2] } : Ia;
var La = Fa.centro, Ma = o(La, Fa.dir, -Ha), Na = o(La, Fa.dir, Ha), Oa = Ga * 0.9;
if (!ea._real2d(ua, na, oa, sa, La, 0, ea._chaveTubo(Fa, Ba), La)) ya([o(Ma, Ia, Oa), o(Na, Ia, Oa), o(Na, Ia, -Oa), o(Ma, Ia, -Oa), o(Ma, Ia, Oa)], za);
ya([La, o(La, Ka, Ga * 2.4)], { stroke: "#0284c7", "stroke-width": "2", fill: "none" });
ya([o(La, Fa.dir, -Ha - 0.12), o(La, Fa.dir, Ha + 0.12)], Aa);
} else {
var Pa = ea._real2d(ua, na, oa, sa, Fa.centro, 0, ea._chaveTubo(Fa, Ba), Fa.centro), Qa = Pa ? null : sa(Fa.centro); if (Qa) xa("circle", { cx: i(Qa.x), cy: i(Qa.y), r: i(6 / ra), fill: "rgba(56,189,248,.5)", stroke: "#0284c7", "stroke-width": "1.6" });
if (Fa.ramal && !Pa) ya([Fa.centro, o(Fa.centro, Fa.ramal, Fa.ramalL)], { stroke: "#0284c7", "stroke-width": "4", "stroke-opacity": ".7", fill: "none" });
if (Fa.ramal && Pa) ya([Fa.centro, o(Fa.centro, Fa.ramal, Fa.ramalL)], Aa);
}
} else if (Ea && !Ea.ok) { var Ra = sa(Da.q); if (Ra) xa("circle", { cx: i(Ra.x), cy: i(Ra.y), r: i(7 / ra), fill: "rgba(239,68,68,.4)", stroke: "#dc2626" }); }
wa(); return;
}
if (ja === "no") {
var Sa = ea._mostrarNo(ea._noSob({ x: ia[0], y: ia[1] }, sa, 26 / ra), ga); if (!Sa) { wa(); return; }
var Ta = sa(Sa.no), Ua = Sa.forma && ea._real2d(ua, na, oa, sa, Sa.no, 0, Sa.forma + (Sa.erro ? "|x" : ""), Sa.no, !!Sa.erro);
if (Sa.trs) Sa.trs.forEach(function (vb) { var wb = j(vb.p1, Sa.no) < j(vb.p2, Sa.no) ? vb.p1 : vb.p2, xb = wb === vb.p1 ? vb.p2 : vb.p1, yb = j(wb, xb) || 1, zb = Math.min(1, 0.25 / yb); ya([Sa.no, o(Sa.no, { x: xb.x - wb.x, y: xb.y - wb.y, z: xb.z - wb.z }, zb)], Aa); });
if (!Ua && Ta) xa("circle", { cx: i(Ta.x), cy: i(Ta.y), r: i(7 / ra), fill: Sa.erro ? "rgba(239,68,68,.4)" : "rgba(56,189,248,.5)", stroke: Sa.erro ? "#dc2626" : "#0284c7", "stroke-width": "1.6" });
wa(); return;
}
var Va = oa ? null : ea.faceNoCorte(na, pa), Wa = Va ? { toque2d: Va } : null;
ea._vista = "2d"; ea._corte = Va ? { x: pa.x, z: pa.z, e: Wa } : null;
var Xa = ja === "familia" ? ea.poseFamiliaEm({ x: pa.x, z: pa.z }, Wa) : ea.posePecaEm({ x: pa.x, z: pa.z }, Wa);
if (!Xa) return;
ea._pose = Xa;
if (ea.ctx.scene && ja) ea._mostrarPose(ja, { x: pa.x, z: pa.z }, Wa);
var Ya = Math.cos(Xa.rotY), Za = Math.sin(Xa.rotY);
function _a(vb, wb, xb) { return { x: Xa.x + vb * Ya + xb * Za, y: Xa.y + wb, z: Xa.z - vb * Za + xb * Ya }; }
var $a = ea._real2d(ua, na, oa, sa, Xa, Xa.rotY, ea._chave || "", null), ab = 0.08;
if (ja === "familia") {
var bb = ea.ctx.edit.famSel, cb = ea.ctx.famAval(bb.famId, bb.tipoId, Xa.inst || bb.inst || {}), db = cb && (cb.caixaObstaculo || cb.caixa);
if (db && $a) { if (!Xa.liga) { if (oa) ya([_a(db.x0 - ab, 0, 0), _a(db.x1 + ab, 0, 0)], Aa); else ya([_a(0, db.y0 - ab, 0), _a(0, db.y1 + ab, 0)], Aa); ya([_a(0, 0, db.z0 - ab), _a(0, 0, db.z1 + ab * 2)], Aa); } }
else if (db) {
if (oa) ya([_a(db.x0, 0, db.z0), _a(db.x1, 0, db.z0), _a(db.x1, 0, db.z1), _a(db.x0, 0, db.z1), _a(db.x0, 0, db.z0)], za);
else { var eb = [], fb = [], gb = []; [db.x0, db.x1].forEach(function (vb) { [db.y0, db.y1].forEach(function (wb) { [db.z0, db.z1].forEach(function (xb) { var yb = sa(_a(vb, wb, xb)); if (yb) { fb.push(yb.x); gb.push(yb.y); } }); }); }); if (fb.length) xa("rect", Object.assign({ x: i(Math.min.apply(null, fb)), y: i(Math.min.apply(null, gb)), width: i(Math.max.apply(null, fb) - Math.min.apply(null, fb)), height: i(Math.max.apply(null, gb) - Math.min.apply(null, gb)) }, za)); }
if (oa && ea.categoria(bb.famId) === "loucas") { var hb = []; for (var ib = 0; ib <= 24; ib++) { var jb = p * ib / 24; hb.push(_a((db.x0 + db.x1) / 2 + (db.x1 - db.x0) * 0.36 * Math.cos(jb), db.y1, (db.z0 + db.z1) / 2 + (db.z1 - db.z0) * 0.36 * Math.sin(jb))); } ya(hb, { fill: "none", stroke: "#0284c7", "stroke-width": "1.2" }); }
ya([_a(0, 0, 0), _a(0, 0, Math.max(db.z1, 0.15))], { stroke: "#0284c7", "stroke-width": "1.2", "stroke-dasharray": "4 3", fill: "none" });
}
} else {
var kb = c().PECAS[a.BimInstUI.cfg.peca] || {};
if ($a) { if (!Xa.liga) { var lb = kb.forma === "cil" ? kb.r : h(kb.w, 0.15) / 2, mb = kb.forma === "cil" ? kb.r : h(kb.d, kb.w || 0.15) / 2; ya([_a(-lb - ab, 0, 0), _a(lb + ab, 0, 0)], Aa); ya([_a(0, 0, -mb - ab), _a(0, 0, mb + ab * 2)], Aa); } }
else if (kb.forma === "cil") { var nb = []; for (var ob = 0; ob <= 24; ob++) { var pb = p * ob / 24; nb.push(_a(kb.r * Math.cos(pb), 0, kb.r * Math.sin(pb))); } ya(nb, za); }
else { var qb = h(kb.w, 0.15) / 2, rb = h(kb.d, kb.w || 0.15) / 2; ya([_a(-qb, 0, -rb), _a(qb, 0, -rb), _a(qb, 0, rb), _a(-qb, 0, rb), _a(-qb, 0, -rb)], za); ya([_a(0, 0, 0), _a(0, 0, rb * 1.6)], { stroke: "#0284c7", "stroke-width": "1.2", "stroke-dasharray": "4 3", fill: "none" }); }
}
if (Xa.liga) Xa.liga.bocas.forEach(function (vb) { var wb = { x: vb.x, y: vb.y, z: vb.z }; ya([{ x: Xa.x, y: vb.y, z: Xa.z }, o(wb, { x: vb.d.x, y: 0, z: vb.d.z }, 0.25)], Aa); });
ea._setas2d(ea._bocasDe(ja, Xa), Xa, sa, ra, xa);
wa();
if (oa && Xa.cota) {
var sb = sa({ x: Xa.cota.a.x, y: Xa.y, z: Xa.cota.a.z }), tb = sa({ x: Xa.cota.b.x, y: Xa.y, z: Xa.cota.b.z });
if (sb && tb) { xa("line", { x1: i(sb.x), y1: i(sb.y), x2: i(tb.x), y2: i(tb.y), stroke: "#d97706", "stroke-width": "1.2", "stroke-dasharray": "5 3", "data-colocar-cota": "1" });
var ub = xa("text", { x: i((sb.x + tb.x) / 2), y: i((sb.y + tb.y) / 2 - 4 / ra), "font-size": i(12 / ra), fill: "#92400e", "text-anchor": "middle", "paint-order": "stroke", stroke: "#fff", "stroke-width": i(3 / ra), "letter-spacing": "0", style: "letter-spacing:0;word-spacing:0" }); ub.textContent = k(Xa.cota.d, 2) + " m"; }
}
},
_real2d: function (ga, ha, ia, ja, ka, la, ma, na, oa) {
var pa = a.BimInstPrevia, qa = a.BimInstCon, ra = ea.ctx && ea.ctx.S; if (!pa || !qa || !ea.grupo || !ma) return false;
var sa = ha.corte || ha, ta = Math.cos(la), ua = Math.sin(la), va = ia ? "pl" + (ha.p6 === "forro" || ha.p6base === "forro" ? "f" : "") : [sa.ax, sa.az, sa.bx, sa.bz, sa.inv ? 1 : 0].join(","), wa = ma + "|" + va + "|" + i(la);
function xa(Ea) { return { x: Ea.x * ta + Ea.z * ua, y: Ea.y, z: -Ea.x * ua + Ea.z * ta }; }
var ya = pa.guardado(wa, function () {
var Ea = pa.doGrupo(ea.grupo, ra && ra._arestasDe ? ra._arestasDe : null, ia); if (!Ea) return null;
if (na) [Ea.tri, Ea.seg].forEach(function (Fa) { for (var Ga = 0; Ga < Fa.length; Ga += 3) { Fa[Ga] -= na.x; Fa[Ga + 1] -= na.y; Fa[Ga + 2] -= na.z; } });
return pa.desenho({ tri: Ea.tri, seg: Ea.seg, fixas: Ea.fixas, proj: function (Fa) { return qa.noDesenho(ha, xa(Fa)); }, fundo: function (Fa) { var Ga = xa(Fa); return ia ? -Ga.y : (qa.profundidade(ha, Ga) || 0); } });
});
var za = ya && ja(ka); if (!za) return false;
if (!ea._no2d || ea._no2d.ch !== wa) {
var Aa = "http://www.w3.org/2000/svg", Ba = document.createElementNS(Aa, "g"), Ca = document.createElementNS(Aa, "path"), Da = document.createElementNS(Aa, "path"); Ba.setAttribute("data-previa-real", ma.slice(0, 80));
Ca.setAttribute("d", ya.mancha || "M0 0"); Ca.setAttribute("fill", oa ? "rgba(239,68,68,.30)" : "rgba(56,189,248,.30)"); Ca.setAttribute("stroke", "none");
Da.setAttribute("d", ya.linhas || "M0 0"); Da.setAttribute("fill", "none"); Da.setAttribute("stroke", oa ? "#dc2626" : "#0284c7"); Da.setAttribute("stroke-width", "1.2"); Da.setAttribute("stroke-linecap", "round"); Da.setAttribute("vector-effect", "non-scaling-stroke");
Ba.appendChild(Ca); Ba.appendChild(Da); ea._no2d = { ch: wa, no: Ba };
}
ea._no2d.no.setAttribute("transform", "translate(" + i(za.x) + " " + i(za.y) + ")"); ga.appendChild(ea._no2d.no); return true;
},
_chaveTubo: function (ga, ha) {
var ia = JSON.parse(JSON.stringify(ga)), ja = ga.centro || { x: 0, y: 0, z: 0 }; delete ia.centro; delete ia.trecho;
function ka(la) { if (la && isFinite(la.x) && isFinite(la.y) && isFinite(la.z)) { la.x = i(la.x - ja.x); la.y = i(la.y - ja.y); la.z = i(la.z - ja.z); } }
g(ia.ops).forEach(function (la) { delete la.id; ka(la); ka(la.p1); ka(la.p2); ka(la.centro); ka(la.a); ka(la.b); }); return "t|" + ha.famId + "|" + JSON.stringify(ia);
},
_setas2d: function (ga, ha, ia, ja, ka) {
var la = a.BimInstPrevia; if (!la || !ga || !ga.length) return; var ma = ia(ha);
ga.forEach(function (na) {
var oa = ia(na), pa = ia({ x: na.x + na.d.x, y: na.y + (na.d.y || 0), z: na.z + na.d.z }), qa = oa && pa ? { x: pa.x - oa.x, y: pa.y - oa.y } : null; if (!qa) return; var ra = Math.hypot(qa.x, qa.y);
if (ra < 0.3) { qa = { x: oa.x - ma.x, y: oa.y - ma.y }; ra = Math.hypot(qa.x, qa.y); }
if (ra < 1e-3) return; qa.x /= ra; qa.y /= ra; var sa = la.seta(na.papel, oa, qa, 1 / ja), ta = la.PAPEL[na.papel].cor, ua = na.ligado ? "1" : ".6";
ka("path", { d: sa.corpo, stroke: ta, "stroke-width": "2.4", "stroke-opacity": ua, fill: "none", "data-previa-boca": na.papel, "data-ligado": na.ligado || "" }); ka("path", { d: sa.ponta, fill: ta, "fill-opacity": ua, stroke: "none" });
var va = ka("text", { x: sa.texto.x, y: sa.texto.y, "text-anchor": sa.texto.ancora, "font-size": i(12 / ja), "font-weight": "700", fill: ta, "paint-order": "stroke", stroke: "#fff", "stroke-width": i(3 / ja), style: "letter-spacing:0;word-spacing:0" }); va.textContent = la.PAPEL[na.papel].rotulo;
});
},
pose: function (ga, ha) { if (!ea.ctx || ea.modo() !== "familia") return null; return ea.poseNoClique("familia", ga, ha); },
poseNoClique: function (ga, ha, ia) {
var ja = ga === "familia" ? ea.poseFamiliaEm : ea.posePecaEm, ka = ha ? { x: ha.x, z: ha.z } : null, la = ea._pose, ma = !!(ia && !ia._planta && isFinite(ia.clientX));
if (la && la.liga && la.n === ea.ops().length && (ma ? la.ev && Math.abs(la.ev.x - ia.clientX) < 4 && Math.abs(la.ev.y - ia.clientY) < 4 : !la.ev && ka && Math.sqrt((la.cur.x - ka.x) * (la.cur.x - ka.x) + (la.cur.z - ka.z) * (la.cur.z - ka.z)) < 0.15)) return la;
if (ma && a.HidLigaCaixaUI) { var na = ea.ctx.planoPonto ? ea.ctx.planoPonto(ia.clientX, ia.clientY) : null, oa = ea.liga(ga, na ? { x: na.x, z: na.z } : ka, { clientX: ia.clientX, clientY: ia.clientY, shiftKey: !!ia.shiftKey }); if (oa) return oa; }
if (ia && !ia._planta && isFinite(ia.clientX)) { var pa = ea.itemArmado(ga); if (pa && a.EleManual && a.EleManual.classeDe(pa.item, pa.av)) { var qa = ea.ctx.planoPonto ? ea.ctx.planoPonto(ia.clientX, ia.clientY) : null; var ra = ja(qa ? { x: qa.x, z: qa.z } : null, { clientX: ia.clientX, clientY: ia.clientY, shiftKey: !!ia.shiftKey }); if (ra) return ra; } }
if (!ka) return null;
var sa = ea._corte; return ja(ka, sa && ia && ia._planta && Math.abs(sa.x - ka.x) < 0.05 && Math.abs(sa.z - ka.z) < 0.05 ? sa.e : null);
},
_noDesenho: function (ga, ha) {
var ia = a.Bim2D, ja = a.BimInstCon, ka = ia && ia.def ? ia.def(ga) : null; if (!ha || !ka) return null;
if (ka.tipo === "planta") return [ha.x, ha.z];
var la = ja && ja.noDesenho && isFinite(ha.y) ? ja.noDesenho(ka, ha) : null; return la ? [la.x, la.y] : null;
},
cliqueTubo: function (ga, ha) {
var ia = a.BimInstUI, ja = ia && ia.cfg, ka = ga.edit, la = ka.estado, ma = ka.ops || [];
if (ea.hover && ea.hover.vista === "3d" && ea._ev && ea.modo() === "tubo") { try { ea._moverTubo3d({ clientX: ea._ev.x, clientY: ea._ev.y }); } catch (sa) {} }
if (ea._vista === "2d" && ea._u2d && !(ea.hover && Date.now() - ea.hover.t < 4000)) { try { ea.mover2d(ea._u2d.id, null, ea._noDesenho(ea._u2d.id, ha) || ea._u2d.p); } catch (sa) {} }
var na = ea.hover && Date.now() - ea.hover.t < 4000 ? ea.hover : null, oa = null;
if (na) { var pa = C(la, na.trecho); if (pa) oa = { trecho: pa, q: na.q }; }
if (!oa && ha) oa = G(la, ha, { tol: 0.25, filtro: ea.filtroTubo(ja.famId) });
if (!oa) { ga.hint("Passe o mouse EM CIMA de um tubo (ele fica realçado) e clique."); return true; }
var qa = W(la, ga.famAval, ma, { trecho: oa.trecho.id, q: oa.q }, ea.cfgTubo(na ? na.cursor : (ha ? { x: ha.x, y: ha.y, z: ha.z } : null)));
if (!qa.ok) { ga.hint(qa.motivo); return true; }
if (qa.op.op === "lote") { var ra = f(); if (!ra || !ra.editarLote || !ra.editarLote(qa.op)) { ga.hint("Não consegui gravar a " + qa.nome.toLowerCase() + "."); return true; } }
else ga.op(qa.op);
ea.hover = null;
ga.hint(qa.nome + " no trecho " + qa.trecho + " (DN " + qa.dn + "): o tubo foi dividido" + (qa.oQue === "acessorio" ? " e o acessório entrou ligado nos dois lados" : (qa.ramal ? ", com o ramal " + qa.ramal : "")) + (qa.avisos.length ? " — " + qa.avisos.join(" ") : "") + ". Clique em outro tubo, ou Esc.");
ga.marcar();
return true;
},
tecla: function (ga) {
if (!ga || (ga.key !== " " && ga.code !== "Space") || ga.ctrlKey || ga.metaKey || ga.altKey || !ea.ativo()) return;
var ha = ga.target || {}; if (/^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(ha.tagName || "") || ha.isContentEditable) return;
if (!ea.ctx || !ea.ctx.S || !ea.ctx.S.alive) return;
var ia = ga.shiftKey ? -1 : 1, ja = ea.modo();
if ((ja === "familia" || ja === "peca") && ea._pose && ea._pose.ima) {
var ka = ea._pose.parede; if (ea.trocar[ka]) { ea.trocar = {}; ea.trocarEm = null; } else { ea.trocar = {}; ea.trocar[ka] = true; ea.trocarEm = ka; }
ea._status("Outra face da parede — Espaço volta.");
} else if ((ja === "familia" || ja === "peca") && ea._pose && ea._pose.liga && a.HidLigaCaixaUI) {
a.HidLigaCaixaUI.trocar = !a.HidLigaCaixaUI.trocar;
} else if (ja === "familia") {
var la = ea.ctx.edit; la.famRot = q(h(la.famRot, 0) + ia * Math.PI / 2);
ea._status("Giro " + Math.round(la.famRot * 180 / Math.PI) + "° — Espaço gira 90°, Shift+Espaço volta.");
} else if (ja === "peca") { var ma = a.BimInstUI, na = ma && ma.cfg ? String(ma.cfg.peca || "") : "", oa = Z(na); ea.rot = ((ea.rot + ia * oa) % 360 + 360) % 360; ea.girouPeca = true; ea._status("Giro " + ea.rot + "°" + (oa === 45 ? " (sentido da saída)" : "") + " — Espaço gira " + oa + "°, Shift+Espaço volta."); }
else if (ja === "tubo") { ea.giro = ((ea.giro + ia * 90) % 360 + 360) % 360; ea._status("Giro em torno do tubo: " + ea.giro + "°."); }
else if (!ja && !(ea.ctx.edit && ea.ctx.edit.on && ea.ctx.edit.sub)) { if (!ea.girarSelecionada(ia)) return; }
else return;
ga.preventDefault(); ga.stopImmediatePropagation();
ea._repintar();
},
_repintar: function () {
var ga = ea.modo(), ha = ea._ev; ea._t = 0;
if (ga === "tubo" && ea.hover && ea.hover.vista === "3d" && ha) ea._moverTubo3d({ clientX: ha.x, clientY: ha.y });
else if ((ga === "familia" || ga === "peca") && ea._vista === "3d" && ha) ea._mostrarPose(ga, ea.ctx.planoPonto ? ea.ctx.planoPonto(ha.x, ha.y) : null, { clientX: ha.x, clientY: ha.y, shiftKey: ha.shift });
else if ((ga === "familia" || ga === "peca") && ea._pose) { var ia = ea._pose.cur || ea._pose; ea._mostrarPose(ga, { x: ia.x, z: ia.z }); }
var ja = a.Bim2D, ka = a.BimPlantaModelar; if (ea._ult2d && ja && ka) ea.mover2d(ea._ult2d.id, null, ea._ult2d.p);
},
girarSelecionada: function (ga) {
var ha = f(); if (!ha || !ha.selecao || !ha.editarEstado) return false;
var ia = (ha.selecao().uids || []).filter(function (la) { return /^edit:/.test(la); }); if (ia.length !== 1) return false;
var ja = ha.editarEstado(); if (!ja || !ja.estado) return false;
var ka = ca(ja.estado, function (la, ma, na) { return ha.familiaAvaliar(la, ma, na); }, ia[0], ga, { ops: ha.editarOps ? ha.editarOps() : [], categoria: ea.categoria });
if (!ka.ok) { if (/^Tubo/.test(ka.motivo)) { ea._status(ka.motivo); return true; } return false; }
if (ka.op.op === "lote") ha.editarLote(ka.op); else ha.instOp(ka.op);
try { ha.selecionar([ia[0]], "trocar"); } catch (la) {}
ea._status(ka.tipo === "familia" ? (ka.modo === "lado" ? "Passou para o outro lado da parede" : "Girada " + (ga > 0 ? "90°" : "−90°")) + da(ka) + ". Ctrl+Z desfaz." :
(ka.tipo === "peca" ? "Girada para " + Math.round(ka.para.rotY * 180 / Math.PI) + "°. Ctrl+Z desfaz." : "Girado em torno do tubo: " + ka.para.giro + "°. Ctrl+Z desfaz."));
ea._ultimoGiro = ka;
return true;
},
montar3d: function (ga) {
ea.ctx = ga; ea.instalar();
return { mover: ea.mover, pose: ea.pose, familia: function () { return !!ea.modo(); }, limpar: ea.limpar, tela: ea, hospedada: ea.hospedada };
},
instalar: function () {
if (ea._instalado || typeof document === "undefined") return;
var ga = a.BimInstUI, ha = a.BimPlantaModelar; if (!ga) return;
ea._instalado = true;
document.addEventListener("keydown", ea.tecla, true);
document.addEventListener("keydown", function (na) { if (na.key === "Escape") setTimeout(function () { if (!ea.modo()) ea.limpar(); }, 0); }, true);
var ia = ga.cliqueAcessorio;
ga.cliqueAcessorio = function (na, oa) { if (ea.ctx && ea.ativo() && ea.cliqueTubo(na, oa)) return; return ia.apply(this, arguments); };
var ja = ga.clique;
ga.clique = function (na, oa, pa) {
if (ea.ctx && ea.ativo() && this.cfg && this.cfg.ferramenta === "conexao-manual" && ea.hoverNo && Date.now() - ea.hoverNo.t < 4000) { var qa = ea.hoverNo.no; ea.aposClique(); ea.hoverNo = null; return ja.call(this, na, { x: qa.x, y: qa.y, z: qa.z }, pa); }
if (ea.ctx && ea.ativo() && this.cfg && this.cfg.ferramenta === "peca" && na) {
var ra = ea.poseNoClique("peca", oa, pa), sa = na.op;
if (!oa && ra && ra.ima) oa = { x: ra.x, y: ra.y, z: ra.z };
var ta = a.HidLigaCaixaUI;
if (ra && ra.liga && ta) {
var ua = false; na = Object.assign({}, na, { op: function (wa) { if (!wa || wa.op !== "peca") return sa(wa); var xa = f(), ya = ta.aoColocar(wa, ra.liga, { estado: ea.estado(), avaliarFam: ea.ctx.famAval, ops: ea.ops() }, ra.item, ra.cur, { yPiso: ra.yPiso }); ua = !!(xa && xa.editarLote && xa.editarLote(ya)); if (!ua) return sa(wa); } });
var va = ja.call(this, na, oa || { x: ra.x, y: ra.y, z: ra.z }, pa); if (ua) { ea.aposClique(); ta.depois(); } return va;
}
if (ra) na = Object.assign({}, na, { op: function (wa) { if (wa && wa.op === "peca") { wa.rotY = ra.rotY; if (!ra.ima && ea.girouPeca && Z(wa.peca) === 45) wa.saidaGirada = true; wa.x = ra.x; wa.z = ra.z; if (ra.encaixe === "piso") wa.y = ra.y; if (ra.ima) { wa.y = ra.y; wa.alturaPiso = ra.ima.altura; } } return sa(wa); } });
}
return ja.call(this, na, oa, pa);
};
var ka = ga.esquemaAcessorio;
ga.esquemaAcessorio = function () {
var na = ka.apply(this, arguments), oa = c(), pa = ga.cfg || {};
if (!ea.ativo()) return na;
try {
var qa = na.secoes[0], ra = qa.params.filter(function (ua) { return ua.id === "i:famId"; })[0];
if (ra) ra.opcoes = u.map(function (ua) { return { id: ua, rotulo: w(ua) + (t[ua] && t[ua].pendente ? " (pendente)" : "") }; });
if (v(pa.famId) === "conexao") {
qa.params = qa.params.filter(function (ua) { return ua.id !== "i:tipoId"; });
var sa = (oa.MATERIAIS.pvc_soldavel.dns || []).concat(oa.MATERIAIS.pvc_esgoto.dns || []).filter(function (ua, va, wa) { return wa.indexOf(ua) === va; }).sort(function (ua, va) { return ua - va; });
if (pa.famId === "cx:reducao") qa.params.push({ id: "i:dnNovo", rotulo: "DN de saída (jusante)", tipo: "lista", valor: String(pa.dnNovo || ""), opcoes: [{ id: "", rotulo: "o DN abaixo do tubo" }].concat(sa.map(function (ua) { return { id: String(ua), rotulo: "DN " + ua }; })) });
if (t[pa.famId] && t[pa.famId].ramal) qa.params.push({ id: "i:dnRamal", rotulo: "DN do ramal", tipo: "lista", valor: String(pa.dnRamal || ""), opcoes: [{ id: "", rotulo: "o DN do tubo" }].concat(sa.map(function (ua) { return { id: String(ua), rotulo: "DN " + ua }; })) });
na.titulo = "Conexão no tubo";
}
} catch (ua) {}
var ta = na.onMudar;
na.onMudar = function (ua, va) { if (ua === "i:dnNovo" || ua === "i:dnRamal") { ga.cfg[ua.slice(2)] = va === "" ? null : +va; return ga.esquemaFerramenta(); } return ta.apply(this, arguments); };
return na;
};
var la = ga.dicaAcessorio;
ga.dicaAcessorio = function () { var na = ga.cfg || {}; if (!ea.ativo()) return la.apply(this, arguments); if (v(na.famId) === "conexao") return w(na.famId) + ": passe o mouse EM CIMA do tubo e clique — ele é dividido e a conexão sai da rede no DN dele" + (t[na.famId].ramal ? " (o ramal vai para o lado do cursor)" : "") + ". Espaço gira; Esc encerra."; return la.apply(this, arguments).replace("clique EM CIMA de um tubo de água", "passe o mouse EM CIMA de um tubo de água (ele realça e o registro aparece no eixo) e clique") + " Espaço gira o volante em torno do tubo."; };
if (ha && ha.mover2d && !ha._colocarEmb) {
var ma = ha.mover2d; ha._colocarEmb = true;
ha.mover2d = function (na, oa, pa) { var qa = ma.apply(this, arguments); try { if (ea.ctx && ea.modo()) { ea._ult2d = { id: na, p: pa }; ea.mover2d(na, oa, pa); } else ea._limpar2d(); } catch (ra) {} return qa; };
}
}
};
var fa = {
VERSAO: 1, GEO: s, CONEXOES: t, ORDEM_INLINE: u,
passoGiroPeca: Z, oQue: v, nomeInline: w, tuboSob: G, marcasDe: B, encaixeGrade: X, inserir: W, girar: ca, textoGiro: da, poseFamilia: aa, cotaParede: $,
paredeAtras: ba, frenteAcessorio: J, giroPara: K, ladoComodo: Q, ladoJusante: V, idsUsados: y, novoId: z,
montar3d: ea.montar3d, tela: ea
};
a.BimInstColocar = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
