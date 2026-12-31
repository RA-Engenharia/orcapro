/*RA:ce61737262be1ef8fe9d077fccadca63:ce27e96a511b927fdc5b08e463f5784f*/
(function (a) {
"use strict";
function b(T, U) { if (a[T]) return a[T]; if (typeof require === "function") { try { return require(U); } catch (V) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidRota", "./hidrota.js"); }
function e() { return b("HidCriterios", "./hidcriterios.js"); }
function f() { return b("HidKit", "./hidkit.js"); }
function g(T) { return Array.isArray(T) ? T : []; }
function h(T, U) { if (T === null || T === undefined || T === "") return U; var V = Number(T); return isFinite(V) ? V : U; }
function i(T) { return T == null ? "" : String(T); }
var j = 1e-6;
var k = 10000;
function l(T) { return Math.round(T * k) / k; }
function m(T) { return (Math.round(T * 100) / 100).toFixed(2).replace(".", ","); }
function n(T) { return String(Math.round(T * 100)); }
function o(T) { return Math.ceil(T * 100 - j) / 100; }
var p = {
amostra: 0.05,
tolFace: 0.005,
alcanceCasa: 15,
ladosCasa: 3,
tolPonto: 0.02,
inclLigacao: 0.15,
blocoEnchimento: 0.09,
folgaEnchimento: 0.10,
cosTravessia: 0.70,
ligacaoEquip: 0.50,
ligacaoCurta: 0.30,
cavidadeDrywall: 0.09
};
function q(T, U) {
if (T && T[U] != null && isFinite(Number(T[U]))) return Number(T[U]);
if (U === "cobrimento") { var V = e(); return V && V.GEO && V.GEO.cobrimentoParede != null ? V.GEO.cobrimentoParede : 0.015; }
if (U === "embutir") { var W = d(); return W && W.GEO && W.GEO.embutir != null ? W.GEO.embutir : 0.05; }
if (U === "alcance") { var X = b("HidAmbiente", "./hidambiente.js"); return X && X.GEO_AMB && X.GEO_AMB.paredeAtrasMax != null ? X.GEO_AMB.paredeAtrasMax : 0.60; }
if (U === "alturaForro") { var Y = e(); return Y && Y.GEO && Y.GEO.alturaForro != null ? Y.GEO.alturaForro : 2.0; }
return p[U];
}
var r = {
rasgo40: ["90443", "M", "RASGO LINEAR MANUAL EM ALVENARIA, PARA RAMAIS/ DISTRIBUIÇÃO DE INSTALAÇÕES HIDRÁULICAS, DIÂMETROS MENORES OU IGUAIS A 40 MM. AF_09/2023"],
rasgo75: ["91222", "M", "RASGO LINEAR MANUAL EM ALVENARIA, PARA RAMAIS/ DISTRIBUIÇÃO DE INSTALAÇÕES HIDRÁULICAS, DIÂMETROS MAIORES QUE 40 MM E MENORES OU IGUAIS A 75 MM. AF_09/2023"],
rasgo100: ["90446", "M", "RASGO LINEAR MECANIZADO EM CONTRAPISO, PARA RAMAIS/ DISTRIBUIÇÃO DE INSTALAÇÕES HIDRÁULICAS, DIÂMETROS MAIORES QUE 75 MM E MENORES OU IGUAIS A 100 MM. AF_09/2023_PS"],
chumb40: ["90466", "M", "CHUMBAMENTO LINEAR EM ALVENARIA PARA RAMAIS/DISTRIBUIÇÃO DE INSTALAÇÕES HIDRÁULICAS COM DIÂMETROS MENORES OU IGUAIS A 40 MM. AF_09/2023"],
chumb75: ["90467", "M", "CHUMBAMENTO LINEAR EM ALVENARIA PARA RAMAIS/DISTRIBUIÇÃO DE INSTALAÇÕES HIDRÁULICAS COM DIÂMETROS MAIORES QUE 40 MM E MENORES OU IGUAIS A 75 MM. AF_09/2023"],
alvenaria9: ["103329", "M2", "ALVENARIA DE VEDAÇÃO DE BLOCOS CERÂMICOS FURADOS NA HORIZONTAL DE 9X19X19 CM (ESPESSURA 9 CM) E ARGAMASSA DE ASSENTAMENTO COM PREPARO MANUAL. AF_12/2021"],
drywallFace: ["96370", "M2", "PAREDE COM SISTEMA EM CHAPAS DE GESSO PARA DRYWALL, USO INTERNO, COM UMA FACE SIMPLES E ESTRUTURA METÁLICA COM GUIAS SIMPLES, SEM VÃOS. AF_07/2023_PS"]
};
var s = [40, 75, 100];
function t(T, U) { var V = r[T], W = { status: "ok", chave: "embutido|" + T, codigo: V[0], unidade: V[1], descricao: V[2], rotulo: V[2].split(",")[0].replace(/\. AF_.*$/, "").toLowerCase(), alternativas: 0 }; Object.keys(U || {}).forEach(function (X) { W[X] = U[X]; }); return W; }
function u(T) {
var U = h(T, 0);
if (U <= s[0] + j) return [t("rasgo40"), t("chumb40")];
if (U <= s[1] + j) return [t("rasgo75"), t("chumb75")];
var V = "PROVISÓRIO: a SINAPI 06/2026 não tem rasgo/chumbamento em alvenaria para DN " + U + " — adotada a de maior custo entre as linhas de rasgo/chumbamento desse diâmetro na base SP 06/2026 (conferir; troque por composição própria)";
if (U <= s[2] + j) return [t("rasgo100", { provisorio: true, observacao: V }), t("chumb75", { provisorio: true, observacao: V })];
return [{ status: "pendente", chave: "embutido|rasgo|" + U, rotulo: "Rasgo e chumbamento em alvenaria DN " + U, motivo: "DN " + U + " embutido em alvenaria: a SINAPI 06/2026 não tem composição acima de 100 mm (tubo desse DN vai em shaft, não em rasgo)" }];
}
function v(T) {
var U = T && T.tipoParede, V = U && g(U.camadas).filter(function (W) { return W && W.face === "nucleo"; })[0];
return !!(T && T.drywall) || /drywall|gesso acartonado|steel ?frame/i.test(i(U && U.rotulo) + " " + i(V && (V.material + " " + V.rotulo)));
}
function w(T) {
return g(T && T.caixas).filter(function (U) { return U && U.tipo === "parede"; }).map(function (U) {
var V = Math.cos(h(U.rotY, 0)), W = Math.sin(h(U.rotY, 0)), X = h(U.comprimento, 0) / 2, Y = h(U.altura, 0);
var Z = { x: h(U.cx, 0) - X * V, z: h(U.cz, 0) + X * W }, _ = { x: h(U.cx, 0) + X * V, z: h(U.cz, 0) - X * W };
var $ = 2 * X; if (!($ > j)) return null;
return { id: String(U.id), p1: Z, p2: _, u: { x: (_.x - Z.x) / $, z: (_.z - Z.z) / $ }, L: $, esp: h(U.espessura, 0), hw: h(U.espessura, 0) / 2,
base: h(U.cy, 0) - Y / 2, topo: h(U.cy, 0) + Y / 2, drywall: v(U), enchimento: !!U.enchimento };
}).filter(Boolean);
}
function x(T, U) { var V = U.x - T.p1.x, W = U.z - T.p1.z; return { s: V * T.u.x + W * T.u.z, v: -V * T.u.z + W * T.u.x }; }
function y(T, U, V) { var W = x(T, U); return W.s >= -j && W.s <= T.L + j && Math.abs(W.v) <= T.hw + h(V, 0) + j && U.y >= T.base - j && U.y <= T.topo + j; }
function z(T, U, V, W) {
W = W || {};
var X = h(V && V.x, 0), Y = h(V && V.z, 0), Z = Math.sqrt(X * X + Y * Y); if (!(Z > j)) return null;
X /= Z; Y /= Z;
var _ = q(W, "alcance"), $ = null, aa = W.paredes || w(T), ba = h(U.y, 0);
aa.forEach(function (ea) {
if (ba < ea.base - j || ba > ea.topo + j) return;
var fa = { x: -ea.u.z, z: ea.u.x }, ga = X * fa.x + Y * fa.z; if (Math.abs(ga) < 0.9) return;
var ha = x(ea, U), ia = -ha.v / ga, ja = ia - ea.hw / Math.abs(ga);
if (ja < -ea.hw - j || ia < -j || ja > _ + j) return;
var ka = ha.s + ia * (X * ea.u.x + Y * ea.u.z); if (ka < -j || ka > ea.L + j) return;
var la = Math.max(0, ja);
if (!$ || la < $.face - j) $ = { w: ea, face: l(la), eixo: l(Math.max(0, ia)), esp: ea.esp, n: { x: l(X), z: l(Y) } };
});
if ($ && $.w.enchimento && !W._semSoma) {
var ca = { x: U.x + X * ($.face + $.esp + 0.005), y: ba, z: U.z + Y * ($.face + $.esp + 0.005) };
var da = z(T, ca, { x: X, z: Y }, { paredes: aa, alcance: 0.01, _semSoma: true });
if (da && da.w.id !== $.w.id) $.esp = l($.esp + da.esp + da.face);
}
return $;
}
function A(T, U, V) {
var W = q(V, "cobrimento"), X = q(V, "embutir"), Y = h(U, 0) / 2, Z = h(T, 0), _ = l(2 * Y + 2 * W);
var $ = Z + j >= _, aa = $ ? Math.min(Math.max(X, W + Y), Z - W - Y) : Z / 2;
return { cabe: $, profundidade: l(aa), precisa: _, esp: l(Z), falta: $ ? 0 : l(o(_ - Z)), cobrimento: W };
}
function B(T, U, V) {
var W = A(T ? T.esp : 0, U, V); if (W.cabe) return { precisa: false, encaixe: W };
var X = W.falta, Y = X <= q(V, "blocoEnchimento") + j, Z = Y ? q(V, "blocoEnchimento") : X;
var _ = Y ? r.alvenaria9 : r.drywallFace;
return { precisa: true, encaixe: W, falta: X, espessura: l(Z), solucao: Y ? "enchimento" : "shaft",
rotulo: Y ? "enchimento de alvenaria (bloco cerâmico de 9 cm)" : "shaft de drywall (face simples)", sinapi: { codigo: _[0], unidade: _[1], descricao: _[2] } };
}
function C(T, U, V, W, X, Y, Z, _, $) {
var aa = b("BimEdit", "./bimedit.js"); if (!aa || !aa.parede || !_ || !_.precisa) return [];
var ba = _.espessura, ca = h(X.x, 0), da = h(X.z, 0);
var ea = { x: l(V.x - ca * ba / 2), z: l(V.z - da * ba / 2) }, fa = { x: l(W.x - ca * ba / 2), z: l(W.z - da * ba / 2) };
var ga = aa.parede(ea, fa, ba, l(Z - Y), Y); if (!ga) return [];
ga.enchimento = { de: U ? U.id : null, solucao: _.solucao, falta: _.falta };
var ha = Math.sqrt(Math.pow(fa.x - ea.x, 2) + Math.pow(fa.z - ea.z, 2)), ia = _.solucao === "shaft" && ha > j ? l((ha + 2 * ba) / ha) : 1;
if (_.solucao === "shaft") ga.drywall = true;
var ja = { op: "criar", id: T, caixa: ga }, ka = { op: "orcar", id: T, servicos: [{ codigo: _.sinapi.codigo, medida: "area", fator: ia, rotulo: (_.solucao === "shaft" ? "Shaft de drywall" : "Enchimento hidráulico") + " (" + n(ba) + " cm)" }] };
Object.keys($ || {}).forEach(function (la) { ja[la] = $[la]; ka[la] = $[la]; });
return [ja, ka];
}
var D = "Instalacao_aparente";
function E(T) { var U = T && T.inst ? T.inst[D] : null; return U === true || U === 1 || U === "1" || U === "sim"; }
var F = { esgoto: 1, ventilacao: 1, agua_fria: 1, agua_quente: 1 };
function G(T, U, V) {
var W = c(), X = w(T), Y = [], Z = [];
try { Y = W && W.volumesFamilias ? W.volumesFamilias(T, U) : []; } catch (ba) { Y = []; }
try { if (W && typeof U === "function") W.conectoresDoEstado(T, U).forEach(function (ba) { Z.push({ x: ba.x, y: ba.y, z: ba.z, famInst: String(ba.famInst), sistema: ba.sistema }); }); } catch (ba) {}
var _ = {}; g(T && T.familias).forEach(function (ba) { _[String(ba.id)] = ba; });
var $ = []; try { var aa = d() && d().obstaculosDoBim ? d().obstaculosDoBim(T, U) : null; $ = aa ? g(aa.lajes) : []; } catch (ba) {}
return { Ws: X, vols: Y, pts: Z, famPor: _, lajes: $, opcoes: V || {} };
}
function H(T, U, V) {
var W = U.x - h(T.cx, 0), X = U.z - h(T.cz, 0), Y = W * h(T.ux, 1) + X * h(T.uz, 0), Z = -W * h(T.uz, 0) + X * h(T.ux, 1);
return Math.abs(Y) <= h(T.hl, 0) - V + j && Math.abs(Z) <= h(T.hw, 0) - V + j && U.y >= h(T.y0, 0) + V - j && U.y <= h(T.y1, 0) - V + j;
}
function I(T, U) {
var V = [[1, 0], [-1, 0], [0, 1], [0, -1]], W = 0, X = -Infinity, Y = q(T.opcoes, "alcanceCasa");
V.forEach(function (Z) {
var _ = null;
T.Ws.forEach(function ($) {
if (U.y < $.base - j || U.y > $.topo + j) return;
var aa = $.p2.x - $.p1.x, ba = $.p2.z - $.p1.z, ca = Z[0] * ba - Z[1] * aa; if (Math.abs(ca) < j) return;
var da = $.p1.x - U.x, ea = $.p1.z - U.z, fa = (da * ba - ea * aa) / ca, ga = (da * Z[1] - ea * Z[0]) / ca;
if (fa < -j || fa > Y || ga < -j || ga > 1 + j) return;
if (!_ || fa < _.t) _ = { t: fa, w: $ };
});
if (_) { W++; X = Math.max(X, _.w.base); }
});
return { dentro: W >= q(T.opcoes, "ladosCasa"), piso: X };
}
function J(T, U) { return T.pts.filter(function (V) { return Math.abs(V.x - U.x) <= q(T.opcoes, "tolPonto") && Math.abs(V.z - U.z) <= q(T.opcoes, "tolPonto") && Math.abs(V.y - U.y) <= q(T.opcoes, "tolPonto"); })[0] || null; }
function K(T) {
var U = b("HidGeo", "./biminstgeo.js");
try { var V = U && U.cotasTubo ? U.cotasTubo(T.material, T.dn) : null; if (V && V.de > 0) return V.de / 1000; } catch (W) {}
return h(T.dn, 0) / 1000;
}
function L(T, U) {
var V = U.p1, W = U.p2, X = W.x - V.x, Y = W.y - V.y, Z = W.z - V.z, _ = Math.sqrt(X * X + Y * Y + Z * Z), $ = Math.sqrt(X * X + Z * Z);
var aa = { id: String(U.id), sistema: U.sistema, dn: U.dn, material: U.material, L: l(_), partes: { parede: 0, piso: 0, forro: 0, volume: 0, ligacao: 0, fora: 0, ar: 0 }, ar: [], paredes: {}, alvenaria: {}, aparente: U.aparente === true };
if (!(_ > j)) return aa;
var ba = K(U) / 2, ca = Math.max(1, Math.ceil(_ / q(T.opcoes, "amostra"))), da = _ / ca;
var ea = J(T, V) || J(T, W);
var fa = !!ea && (($ > j && Math.abs(Y) <= q(T.opcoes, "inclLigacao") * $ + j && $ <= q(T.opcoes, "alcance") + 0.30) ||
_ <= q(T.opcoes, "ligacaoCurta"));
for (var ga = 0; ga < ca; ga++) {
var ha = (ga + 0.5) / ca, ia = { x: V.x + X * ha, y: V.y + Y * ha, z: V.z + Z * ha }, ja = null;
var ka = T.Ws.filter(function (na) { return y(na, ia, q(T.opcoes, "tolFace")); })[0];
if (ka) {
ja = "parede"; aa.paredes[ka.id] = l((aa.paredes[ka.id] || 0) + da);
var la = _ > j && Math.abs((X * -ka.u.z + Z * ka.u.x) / _) > q(T.opcoes, "cosTravessia");
if (!ka.drywall && !la) aa.alvenaria[ka.id] = l((aa.alvenaria[ka.id] || 0) + da);
}
else if (T.vols.some(function (na) { return H(na, ia, 0); })) ja = "volume";
else if (fa) ja = "ligacao";
else {
var ma = I(T, ia);
if (!ma.dentro) ja = ia.y < 0 ? "piso" : "fora";
else if (ia.y + ba <= ma.piso + j) ja = "piso";
else if (ia.y - ba >= ma.piso + q(T.opcoes, "alturaForro") - j) ja = "forro";
else if (T.lajes.some(function (na) { var oa = h(na.topo, NaN), pa = h(na.espessura, 0); return isFinite(oa) && ia.x >= Math.min(na.x0, na.x1) - j && ia.x <= Math.max(na.x0, na.x1) + j && ia.z >= Math.min(na.z0, na.z1) - j && ia.z <= Math.max(na.z0, na.z1) + j && ia.y <= oa + j && ia.y >= oa - pa - j; })) ja = "piso";
else ja = "ar";
}
aa.partes[ja] = l(aa.partes[ja] + da);
if (ja === "ar") aa.ar.push({ x: l(ia.x), y: l(ia.y), z: l(ia.z) });
}
return aa;
}
function M(T, U) {
var V = U && U.ids ? {} : null; if (V) g(U.ids).forEach(function (W) { V[String(W)] = 1; });
return g(T && T.instalacoes && T.instalacoes.trechos).filter(function (W) { return W && W.p1 && W.p2 && (!V || V[String(W.id)]); });
}
function N(T, U, V) {
var W = G(T, U, V);
return M(T, V).map(function (X) { return L(W, X); });
}
function O(T, U) {
var V = b("HidFamilias", "./hidfamilias.js"), W = q(T.opcoes, "ligacaoEquip"), X = q(T.opcoes, "tolPonto"), Y = {};
function Z($, aa) { return Math.abs($.x - aa.x) <= X && Math.abs($.y - aa.y) <= X && Math.abs($.z - aa.z) <= X; }
function _($) { return Math.sqrt(Math.pow($.p2.x - $.p1.x, 2) + Math.pow($.p2.y - $.p1.y, 2) + Math.pow($.p2.z - $.p1.z, 2)); }
T.pts.forEach(function ($) {
var aa = T.famPor[$.famInst], ba = aa && V && V.porId ? V.porId(aa.famId) : null; if (!ba || ba.categoria !== "equipamento") return;
var ca = [{ p: $, L: 0 }], da = {};
while (ca.length) {
var ea = ca.shift();
U.forEach(function (fa) {
if (da[fa.id] || fa.sistema !== $.sistema) return;
var ga = Z(fa.p1, ea.p) ? fa.p2 : (Z(fa.p2, ea.p) ? fa.p1 : null); if (!ga) return;
var ha = ea.L + _(fa); if (ha > W + j) return;
da[fa.id] = 1; Y[String(fa.id)] = 1; ca.push({ p: ga, L: ha });
var ia = /b$/.test(String(fa.id)) ? String(fa.id).slice(0, -1) : String(fa.id) + "b", ja = U.filter(function (la) { return String(la.id) === ia; })[0];
if (ja && !da[ja.id]) { var ka = ha + _(ja); if (ka <= W + j) { da[ja.id] = 1; Y[String(ja.id)] = 1; [ja.p1, ja.p2].forEach(function (la) { ca.push({ p: la, L: ka }); }); } }
});
}
});
return Y;
}
function P(T, U, V) {
var W = G(T, U, V), X = [];
var Y = {}; g(T && T.familias).forEach(function (_) { if (E(_)) Y[String(_.id)] = 1; });
var Z = O(W, M(T, {}));
M(T, V).forEach(function (_) {
if (!F[_.sistema] || _.aparente === true || Z[String(_.id)]) return;
if ([_.p1, _.p2].some(function (ba) { var ca = J(W, ba); return ca && Y[ca.famInst]; })) return;
var $ = L(W, _);
if (!($.partes.ar > q(W.opcoes, "amostra") + j)) return;
var aa = $.ar[Math.floor($.ar.length / 2)];
X.push({ id: $.id, sistema: $.sistema, dn: $.dn, comprimento: $.partes.ar, L: $.L, ponto: aa, vertical: Math.abs(_.p2.y - _.p1.y) >= 0.95 * $.L });
});
return X;
}
function Q(T, U, V, W) {
W = W || {};
var X = c(); if (!V || !V.p1 || !V.p2) return { ok: false, motivo: "trecho não encontrado" };
var Y = Math.sqrt(Math.pow(V.p2.x - V.p1.x, 2) + Math.pow(V.p2.y - V.p1.y, 2) + Math.pow(V.p2.z - V.p1.z, 2));
if (V.sistema === "ventilacao") return { ok: false, motivo: "a ventilação " + V.id + " sobe no ar: refaça pelo Traçar automaticamente (o ramal de ventilação tem o aclive da NBR 8160, não a descida do esgoto)" };
if (!(Math.abs(V.p2.y - V.p1.y) >= 0.95 * Y)) return { ok: false, motivo: "o trecho " + V.id + " não é vertical: refaça pelo Traçar automaticamente (o traçado do aparelho é refeito embutido)" };
var Z = w(T), _ = V.p1.y >= V.p2.y ? V.p1 : V.p2, $ = _ === V.p1 ? V.p2 : V.p1, aa = { x: (V.p1.x + V.p2.x) / 2, y: (V.p1.y + V.p2.y) / 2, z: (V.p1.z + V.p2.z) / 2 };
var ba = null;
[[1, 0], [-1, 0], [0, 1], [0, -1]].concat(Z.map(function (ra) { return [-ra.u.z, ra.u.x]; }), Z.map(function (ra) { return [ra.u.z, -ra.u.x]; })).forEach(function (ra) {
var sa = z(T, aa, { x: ra[0], z: ra[1] }, { paredes: Z, alcance: q(W, "alcance") });
if (sa && (!ba || sa.face < ba.face)) ba = sa;
});
if (!ba) return { ok: false, motivo: "nenhuma parede a até " + n(q(W, "alcance")) + " cm do trecho " + V.id + ": leve o tubo à parede (ou faça um shaft) e trace de novo" };
var ca = K(V), da = A(ba.esp, ca, W), ea = ba.face + da.profundidade;
var fa = l(aa.x + ba.n.x * ea), ga = l(aa.z + ba.n.z * ea), ha = V.sistema === "esgoto" && X && X.declMinDn ? X.declMinDn("esgoto", V.dn) / 100 : 0;
var ia = Math.floor((_.y - ha * ea) * k - j) / k, ja = Math.ceil(($.y + ha * ea) * k + j) / k;
if (!(ia > ja + j)) return { ok: false, motivo: "o trecho " + V.id + " é curto demais para ir à parede com a declividade" };
var ka = null; (function ra(sa) { g(sa).forEach(function (ta) { if (!ta) return; if (ta.op === "lote") ra(ta.ops); else if (ta.op === "trecho" && String(ta.id) === String(V.id)) ka = ta; }); })(W.ops);
function la(ra, sa, ta, ua) {
var va = ka ? JSON.parse(JSON.stringify(ka)) : (X && X.opDoTrecho ? X.opDoTrecho(V) : { op: "trecho", sistema: V.sistema, material: V.material, dn: V.dn });
["kit", "kitParte", "kitAss", "kitTipo", "amb", "ambInfo", "passantes"].forEach(function (wa) { delete va[wa]; });
if (!ua) delete va.continua;
va.op = "trecho"; va.id = ra; va.p1 = { x: l(sa.x), y: l(sa.y), z: l(sa.z) }; va.p2 = { x: l(ta.x), y: l(ta.y), z: l(ta.z) }; return va;
}
var ma = { x: fa, y: ia, z: ga }, na = { x: fa, y: ja, z: ga }, oa = V.p1 === _, pa;
if (oa) pa = [la(V.id + "-e1", _, ma), la(V.id, ma, na, true), la(V.id + "-e2", na, $)];
else pa = [la(V.id + "-e1", $, na), la(V.id, na, ma, true), la(V.id + "-e2", ma, _)];
var qa = ka && ka.continua; if (qa) { pa[1].continua = undefined; delete pa[1].continua; if (qa === "p1" || qa === "ambos") pa[0].continua = "p1"; if (qa === "p2" || qa === "ambos") pa[2].continua = "p2"; }
return { ok: true, ops: pa, parede: ba.w.id, texto: "o trecho " + V.id + " (" + n(Y) + " cm) vai para dentro da parede " + ba.w.id + " (eixo a " + n(da.profundidade) + " cm da face), com um toco em cada ponta até onde ele ligava" + (da.cabe ? "" : " — a parede tem " + n(ba.esp) + " cm e o tubo pede " + n(da.precisa) + ": veja o enchimento") };
}
function R(T, U) {
var V = G(T, U, {}), W = [];
M(T, {}).forEach(function (X) {
if (!F[X.sistema] && X.sistema !== "pluvial") return;
var Y = L(V, X), Z = 0;
Object.keys(Y.alvenaria).forEach(function (_) {
var $ = V.Ws.filter(function (aa) { return aa.id === _; })[0];
if ($ && $.enchimento) return;
Z += Y.alvenaria[_];
});
if (!(Z > q({}, "amostra") + j)) return;
W.push({ id: Y.id, sistema: X.sistema, material: X.material, dn: X.dn, metros: l(Z), linhas: u(X.dn) });
});
return W;
}
var S = {
VERSAO: 1, GEO: p, SINAPI: r, CHAVE_APARENTE: D,
paredes: w, paredeAtras: z, encaixe: A, enchimento: B, opsEnchimento: C,
classificar: N, aparentes: P, correcaoEmbutir: Q, rasgos: R, rasgoDe: u, aparente: E,
_int: { cercado: I, contexto: G, classificarTrecho: L, local: x, g: q }
};
a.HidEmbutido = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
