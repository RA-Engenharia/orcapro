/*RA:72d8e762820582fcefd4050a6d1c4233:5d4ed85146a4f1de1c255a33395d619a*/
(function (a) {
"use strict";
function b(Z, _) { if (a[Z]) return a[Z]; if (typeof require === "function") { try { return require(_); } catch ($) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidEditar", "./hideditar.js"); }
function e() { return b("HidGeo", "./biminstgeo.js"); }
function f() { return b("HidFotos", "./hidfotos.js"); }
function g(Z) { return Array.isArray(Z) ? Z : []; }
function h(Z) { return JSON.parse(JSON.stringify(Z)); }
function i(Z) { return Math.round(Z * 10000) / 10000; }
function j(Z) { return Math.round(Z * 1e6) / 1e6; }
function k(Z) { return { x: i(Z.x), y: j(Z.y), z: i(Z.z) }; }
function l(Z, _) { return Z.x * _.x + Z.y * _.y + Z.z * _.z; }
function m(Z, _) { return Math.sqrt((Z.x - _.x) * (Z.x - _.x) + (Z.y - _.y) * (Z.y - _.y) + (Z.z - _.z) * (Z.z - _.z)); }
function n(Z) { var _ = Math.sqrt(l(Z, Z)) || 1; return { x: Z.x / _, y: Z.y / _, z: Z.z / _ }; }
function o(Z) { return { x: -Z.x, y: -Z.y, z: -Z.z }; }
function p(Z, _) { return { x: Z.y * _.z - Z.z * _.y, y: Z.z * _.x - Z.x * _.z, z: Z.x * _.y - Z.y * _.x }; }
function q(Z, _, $) { return { x: Z.x + _.x * $, y: Z.y + _.y * $, z: Z.z + _.z * $ }; }
var r = 0.021;
var s = 0.06;
var t = 0.9;
var u = 0.95;
var v = 0.98;
var w = Math.SQRT1_2;
var x = 0.906, y = 0.423;
var z = 0.5;
var A = 3, B = 4;
var C = /CONTRA o fluxo|sem dois alinhados|não existe|desdobre a ligação|nenhuma conexão|não existe tê|o DN não pode reduzir|boca|bocas/;
function D(Z) { return /^(esgoto|pluvial)$/.test(String(Z)); }
function E(Z) { var _ = c(); return (_ && _.SISTEMAS[Z] && _.SISTEMAS[Z].nome ? _.SISTEMAS[Z].nome : String(Z)).toLowerCase(); }
function F(Z) { return { ok: false, motivo: Z, saidas: [], recusas: [], fechar: [] }; }
function G(Z) {
if (!Z) return "Clique numa conexão da rede.";
if (/^(eletrica|ar|frigorigeno|bandeja)$/.test(Z.sistema)) return "Vale para conexão hidrossanitária (esta é de " + E(Z.sistema) + ").";
var _ = (c().MATERIAIS || {})[Z.material]; if (!_ || _.flexivel || _.secao || _.larguras) return "Vale para tubo rígido redondo.";
return null;
}
function H(Z, _) {
var $ = {}, aa = [], ba = g(((Z || {}).instalacoes || {}).trechos);
g(_.ramos).forEach(function (ca) { $[String(ca && ca.trecho != null ? ca.trecho : ca)] = 1; });
ba.forEach(function (ca) {
if (!$[String(ca.id)] || ca.sistema !== _.sistema) return;
var da = m(ca.p1, _) <= r, ea = m(ca.p2, _) <= r;
if (da || ea) {
var fa = da ? ca.p1 : ca.p2, ga = da ? ca.p2 : ca.p1;
aa.push({ t: ca, k: da ? "p1" : "p2", dir: n({ x: ga.x - fa.x, y: ga.y - fa.y, z: ga.z - fa.z }), L: m(fa, ga), solta: I(ba, ca, ga, Z) });
} else {
var ha = n({ x: ca.p2.x - ca.p1.x, y: ca.p2.y - ca.p1.y, z: ca.p2.z - ca.p1.z });
aa.push({ t: ca, k: null, dir: ha, L: m(_, ca.p2), solta: false }); aa.push({ t: ca, k: null, dir: o(ha), L: m(_, ca.p1), solta: false });
}
});
return aa;
}
function I(Z, _, $, aa) {
var ba = c(), ca = aa.__redeLados;
if (!ca) { try { ca = ba.rede(aa, aa.__avalLados); } catch (da) { ca = null; } }
if (ca) return g(ca.pontasLivres).some(function (da) { return String(da.trecho) === String(_.id) && m(da, $) <= r; });
return !Z.some(function (da) { return da !== _ && (m(da.p1, $) <= r || m(da.p2, $) <= r); });
}
function J(Z, _, $) {
var aa = c(), ba = f(), ca = {}, da = D(_) || _ === "ventilacao" ? ["juncao", "juncao_reducao"] : ["te", "te_reducao"];
function ea(ga, ha) {
if (aa.conexaoNoCatalogo(Z, ga, ha)) return true;
var ia = ba && ba.itens ? ba.itens().filter(function (ja) { return ja.tipo === ga && ja.mat === Z; })[0] : null;
return !!(ia && ia.cod && ia.cod[ha] != null);
}
var fa = g((aa.MATERIAIS[Z] || {}).dns);
fa.forEach(function (ga) {
if (ga > $ + z) return;
if (Math.abs(ga - $) < z) { ca[ga] = 1; return; }
if (ea(da[1], $ + "x" + ga) || ea(da[1], $ + "x" + ga + "x" + $)) ca[ga] = 1;
});
return Object.keys(ca).map(Number).sort(function (ga, ha) { return ha - ga; });
}
function K(Z, _, $) {
var aa = c(), ba = d(), ca = {}, da = [];
Z.forEach(function (ia) { if (!ca[ia.t.id]) { ca[ia.t.id] = 1; var ja = h(ia.t); if (ja.pecaIni || ja.pecaFim) L(ja, _); da.push(ja); } });
var ea = ba._int.estadoCom({ instalacoes: { trechos: da, pecas: [] }, familias: [] }, $ ? [$] : []);
if (!ea) return null;
var fa = aa.rede(ea), ga = g(fa.conexoes).filter(function (ia) { return ia.juntaDe == null && !ia.extra && m(ia, _) <= r * 2 && /^(te|juncao|cruzeta)/.test(ia.tipo); })[0];
var ha = g(fa.avisos).filter(function (ia) { return m(ia, _) <= r * 2; }).map(function (ia) { return ia.texto; });
return { cx: ga || null, avisos: ha };
}
function L(Z, _) { if (m(Z.p1, _) <= r) delete Z.pecaIni; if (m(Z.p2, _) <= r) delete Z.pecaFim; }
function M(Z, _, $, aa) {
var ba = e(), ca = null; try { ca = ba && ba.cotasConexao ? ba.cotasConexao(Z, /^juncao/.test(_) ? "juncao" : "te", $, 0, $) : null; } catch (ea) { ca = null; }
var da = ca ? Math.max(+ca.zb || 0, +ca.zr || 0, +ca.zp || 0, +ca.z || 0) : 0;
return da > 0 ? da / 1000 : 1.3 * $ / 1000 + 0.01;
}
function N(Z, _, $, aa, ba, ca) {
var da = c(), ea = D(_.sistema), fa = $[0].t, ga = { x: _.x, y: _.y, z: _.z };
$.forEach(function (ma) { if (ma.k) ga = ma.t[ma.k]; });
var ha = Math.ceil((M(_.material, ca, _.dn, ba) + s) * 100) / 100, ia = q(ga, aa, ha);
if (ea && Math.abs(aa.y) < u) ia.y = ga.y + Math.sqrt(Math.max(0, 1 - aa.y * aa.y)) * ha * Math.max(Math.abs(aa.y) > 0.001 ? Math.abs(aa.y) : 0, da.inclinacaoMinima(_.sistema, ba) / 100);
var ja = {}, ka; g(Z.instalacoes.trechos).forEach(function (ma) { ja[ma.id] = 1; });
ka = da.idLivre ? da.idLivre(Z, fa.id, { sufixo: "-s", usados: ja }) : fa.id + "-s" + (Object.keys(ja).length + 1);
var la = { op: "trecho", id: ka, sistema: _.sistema, material: _.material, dn: ba, p1: k(ea ? ia : ga), p2: k(ea ? ga : ia) };
if (fa.juntaPadrao) la.juntaPadrao = fa.juntaPadrao;
return la;
}
function O(Z, _) {
var $ = [], aa = D(Z.sistema), ba = _.map(function (pa) { return pa.dir; }), ca;
function da(pa) {
pa = n(pa);
if (aa && pa.y < -0.05) return;
if (ba.some(function (qa) { return l(qa, pa) > t; })) return;
if ($.some(function (qa) { return l(qa, pa) > 0.97; })) return;
$.push(pa);
}
ba.forEach(function (pa) { da(o(pa)); });
if ((aa || Z.sistema === "ventilacao") && ba.length === A) {
var ea = null, fa, ga;
for (fa = 0; fa < A; fa++) for (ga = fa + 1; ga < A; ga++) if (l(ba[fa], ba[ga]) < -v) ea = [fa, ga];
if (ea) {
var ha = ba[ea[0]], ia = ba[A - ea[0] - ea[1]], ja = 2 * l(ia, ha);
if (Math.abs(l(ia, ha)) > y && Math.abs(l(ia, ha)) < x) da({ x: ja * ha.x - ia.x, y: ja * ha.y - ia.y, z: ja * ha.z - ia.z });
}
}
if (ba.length === 2 && l(ba[0], ba[1]) < -v) {
var ka = ba[0], la, ma;
if (Math.abs(ka.y) > u) { la = { x: 1, y: 0, z: 0 }; ma = { x: 0, y: 0, z: 1 }; } else { la = { x: 0, y: 1, z: 0 }; ma = n(p(ka, la)); la = n(p(ma, ka)); if (la.y < 0) la = o(la); }
var na = [ma, o(ma), la, o(la)];
if (aa || Z.sistema === "ventilacao") {
var oa = null; _.forEach(function (pa) { if (pa.k === "p1") oa = pa.dir; });
if (oa) na.forEach(function (pa) { da({ x: (pa.x - oa.x) * w, y: (pa.y - oa.y) * w, z: (pa.z - oa.z) * w }); });
}
if (!aa || Math.abs(ka.y) > u) na.forEach(da);
}
return $;
}
function P(Z) { var _ = Z.filter(function ($) { return C.test($); })[0]; return _ || null; }
function Q(Z) { var _ = c(), $ = Z.nome || (_.NOMES_CONEXAO || {})[Z.tipo] || Z.tipo; return $ + " DN " + Z.dn + (Z.dn2 ? " × " + Z.dn2 : ""); }
function R(Z) { return Z.y > u ? "para cima" : (Z.y < -u ? "para baixo" : (Math.abs(Z.y) > 0.3 ? (Z.y > 0 ? "de lado, subindo" : "de lado, descendo") : "de lado")); }
function S(Z, _, $) {
var aa = G(_); if (aa) return { erro: aa };
var ba = { instalacoes: Z.instalacoes, familias: Z.familias }; Object.keys(Z).forEach(function (da) { if (!(da in ba)) ba[da] = Z[da]; });
ba.__redeLados = $ && $.rede; ba.__avalLados = $ && $.avaliar;
var ca = H(ba, _);
if (ca.length < 2) return { erro: "Esta peça tem um tubo só: comece o tubo pelo \"+\" da ponta." };
return { ramos: ca };
}
function T(Z, _, $) {
var aa = S(Z, _, $); if (aa.erro) return F(aa.erro);
var ba = aa.ramos, ca = { ok: true, no: _, saidas: [], recusas: [], fechar: [], motivo: null }, da = Math.max.apply(null, ba.map(function (fa) { return fa.t.dn; }));
var ea = ba.every(function (fa) { return Math.abs(fa.t.dn - da) < z; });
if (ba.length < B) O(_, ba).forEach(function (fa) {
var ga = ba.length === A, ha = ga ? [da] : J(_.material, _.sistema, da), ia = ga ? "cruzeta" : (D(_.sistema) || _.sistema === "ventilacao" ? "juncao" : "te");
var ja = N(Z, _, ba, fa, da, ia), ka = K(ba, _, ja), la = ka ? P(ka.avisos) : "a peça não pôde ser conferida", ma = m(ja.p1, _) > r ? ja.p1 : ja.p2;
if (ka && ka.cx && !la && ka.cx.tipo === "cruzeta") {
var na = (c().CRUZETA_DN || {})[_.material] || [];
if (D(_.sistema) || _.sistema === "ventilacao") la = "No esgoto a segunda entrada é outra junção, não cruzeta: " +
(c().conexaoNoCatalogo(_.material, "juncao_dupla", String(da)) ? "para a junção dupla use o lado espelhado do ramal, ou continue o tubo e ponha a junção adiante." : "continue o tubo e ponha a junção adiante.");
else if (!ea || na.indexOf(da) < 0) la = "Cruzeta de " + (c().MATERIAIS[_.material] || {}).nome + (na.length ? " só existe no catálogo em DN " + na.join(" e ") + (ea ? "" : ", com as quatro bocas iguais") : " não existe no catálogo") + ": use dois tês seguidos.";
}
if (!ka || !ka.cx || la) { if (ga || (ka && ka.cx)) ca.recusas.push({ dir: fa, P: ma, motivo: la || "Não há peça de catálogo para este lado." }); return; }
ha = ha.filter(function (oa) { if (oa === da) return true; var pa = K(ba, _, N(Z, _, ba, fa, oa, ia)); return !!(pa && pa.cx && !P(pa.avisos)); });
ca.saidas.push({ dir: fa, P: ma, tipo: ka.cx.tipo, dn: da, dns: ha, op: ja, nome: Q(ka.cx) + ", saída " + R(fa) });
});
if (ba.length >= A) ba.forEach(function (fa) {
if (!fa.k || !fa.solta) return;
var ga = ba.filter(function (ia) { return ia !== fa && l(ia.dir, fa.dir) < -v; }).length > 0 && ba.length === A, ha = ga ? [fa.t.dn] : J(_.material, _.sistema, da);
if (ha.indexOf(fa.t.dn) < 0) ha.push(fa.t.dn);
ca.fechar.push({ trecho: fa.t.id, dir: fa.dir, P: fa.t[fa.k === "p1" ? "p2" : "p1"], dn: fa.t.dn, dns: ha, comp: i(fa.L), nome: "Tirar esta saída (o tubo " + fa.t.id + ", " + String(Math.round(fa.L * 100)) + " cm)", op: { op: "apagar", id: fa.t.id } });
});
if (!ca.saidas.length && !ca.recusas.length && !ca.fechar.length) ca.motivo = "Nenhum lado desta peça tem saída de catálogo.";
return ca;
}
function U(Z, _, $) { return $.length === 1 ? $[0] : { op: "lote", id: Z, origem: "saida-conexao", pedido: _, ops: $ }; }
function V(Z, _, $, aa, ba) {
var ca = T(Z, _, ba); if (!ca.ok) return ca;
var da = ca.saidas[$]; if (!da) return F("Este lado não tem saída de catálogo.");
aa = aa || da.dn; if (da.dns.indexOf(aa) < 0) return F("Não há peça de catálogo com saída DN " + aa + " na linha DN " + da.dn + " (há " + da.dns.join(", ") + ").");
var ea = S(Z, _, ba).ramos, fa = N(Z, _, ea, da.dir, aa, da.tipo), ga = [], ha = K(ea, _, fa);
ea.forEach(function (ia) { var ja = ia.k === "p1" ? "pecaIni" : (ia.k === "p2" ? "pecaFim" : null); if (ja && ia.t[ja] && !/^(te|juncao|cruzeta)/.test(ia.t[ja])) { var ka = { op: "instAlterar", id: ia.t.id }; ka[ja] = ""; ga.push(ka); } });
ga.push(fa);
return { ok: true, op: U("sd" + fa.id, "Abrir saída na conexão", ga), trecho: fa.id, tipo: ha.cx.tipo, nome: Q(ha.cx), ponta: m(fa.p1, _) > r ? fa.p1 : fa.p2 };
}
function W(Z, _, $, aa) {
var ba = T(Z, _, aa); if (!ba.ok) return ba;
var ca = ba.fechar.filter(function (da) { return String(da.trecho) === String($); })[0];
if (!ca) return F("Esta saída tem tubo ligado na outra ponta: selecione o ramal e apague por ele.");
return { ok: true, op: ca.op, nome: ca.nome };
}
function X(Z, _, $, aa, ba) {
var ca = T(Z, _, ba); if (!ca.ok) return ca;
var da = ca.fechar.filter(function (ka) { return String(ka.trecho) === String($); })[0];
if (!da) return F("Só a saída com a ponta solta muda de medida por aqui: no ramal ligado, troque o DN do tubo.");
if (da.dns.indexOf(+aa) < 0) return F("Não há peça de catálogo com saída DN " + aa + ".");
var ea = g(Z.instalacoes.trechos).filter(function (ka) { return String(ka.id) === String($); })[0], fa = c(), ga = ea ? Math.hypot(ea.p1.x - ea.p2.x, ea.p1.z - ea.p2.z) : 0;
if (ea && D(ea.sistema) && ga > r && fa.opDoTrecho) {
var ha = i(ea.p2.y + ga * fa.inclinacaoMinima(ea.sistema, +aa) / 100 + 0.00005), ia = m(ea.p2, _) <= r;
if (ia && ea.p1.y < ha) { var ja = fa.opDoTrecho(ea); ja.dn = +aa; ja.p1 = { x: ea.p1.x, y: ha, z: ea.p1.z }; return { ok: true, op: ja }; }
}
return { ok: true, op: { op: "instAlterar", id: $, dn: +aa } };
}
var Y = { lados: T, abrir: V, fechar: W, mudarSaida: X, dnsDaSaida: J };
a.HidLados = Y;
if (typeof module !== "undefined" && module.exports) module.exports = Y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
