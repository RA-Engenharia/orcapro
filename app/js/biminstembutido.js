/*RA:ee70e4b75d1ebd093e2c9b74471b78bc:2018aba29af47c1be410ca52365805e1*/
(function (a) {
"use strict";
function b(U, V) { if (a[U]) return a[U]; if (typeof require === "function") { try { return require(V); } catch (W) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidRota", "./hidrota.js"); }
function e() { return b("HidCriterios", "./hidcriterios.js"); }
function f() { return b("HidKit", "./hidkit.js"); }
function g(U) { return Array.isArray(U) ? U : []; }
function h(U, V) { if (U === null || U === undefined || U === "") return V; var W = Number(U); return isFinite(W) ? W : V; }
function i(U) { return U == null ? "" : String(U); }
var j = 1e-6;
var k = 10000;
function l(U) { return Math.round(U * k) / k; }
function m(U) { return (Math.round(U * 100) / 100).toFixed(2).replace(".", ","); }
function n(U) { return String(Math.round(U * 100)); }
function o(U) { return Math.ceil(U * 100 - j) / 100; }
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
function q(U, V) {
if (U && U[V] != null && isFinite(Number(U[V]))) return Number(U[V]);
if (V === "cobrimento") { var W = e(); return W && W.GEO && W.GEO.cobrimentoParede != null ? W.GEO.cobrimentoParede : 0.015; }
if (V === "embutir") { var X = d(); return X && X.GEO && X.GEO.embutir != null ? X.GEO.embutir : 0.05; }
if (V === "alcance") { var Y = b("HidAmbiente", "./hidambiente.js"); return Y && Y.GEO_AMB && Y.GEO_AMB.paredeAtrasMax != null ? Y.GEO_AMB.paredeAtrasMax : 0.60; }
if (V === "alturaForro") { var Z = e(); return Z && Z.GEO && Z.GEO.alturaForro != null ? Z.GEO.alturaForro : 2.0; }
return p[V];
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
function t(U, V) { var W = r[U], X = { status: "ok", chave: "embutido|" + U, codigo: W[0], unidade: W[1], descricao: W[2], rotulo: W[2].split(",")[0].replace(/\. AF_.*$/, "").toLowerCase(), alternativas: 0 }; Object.keys(V || {}).forEach(function (Y) { X[Y] = V[Y]; }); return X; }
function u(U) {
var V = h(U, 0);
if (V <= s[0] + j) return [t("rasgo40"), t("chumb40")];
if (V <= s[1] + j) return [t("rasgo75"), t("chumb75")];
var W = "PROVISÓRIO: a SINAPI 06/2026 não tem rasgo/chumbamento em alvenaria para DN " + V + " — adotada a de maior custo entre as linhas de rasgo/chumbamento desse diâmetro na base SP 06/2026 (conferir; troque por composição própria)";
if (V <= s[2] + j) return [t("rasgo100", { provisorio: true, observacao: W }), t("chumb75", { provisorio: true, observacao: W })];
return [{ status: "pendente", chave: "embutido|rasgo|" + V, rotulo: "Rasgo e chumbamento em alvenaria DN " + V, motivo: "DN " + V + " embutido em alvenaria: a SINAPI 06/2026 não tem composição acima de 100 mm (tubo desse DN vai em shaft, não em rasgo)" }];
}
function v(U) {
var V = U && U.tipoParede, W = V && g(V.camadas).filter(function (X) { return X && X.face === "nucleo"; })[0];
return !!(U && U.drywall) || /drywall|gesso acartonado|steel ?frame/i.test(i(V && V.rotulo) + " " + i(W && (W.material + " " + W.rotulo)));
}
function w(U) {
return g(U && U.caixas).filter(function (V) { return V && V.tipo === "parede"; }).map(function (V) {
var W = Math.cos(h(V.rotY, 0)), X = Math.sin(h(V.rotY, 0)), Y = h(V.comprimento, 0) / 2, Z = h(V.altura, 0);
var _ = { x: h(V.cx, 0) - Y * W, z: h(V.cz, 0) + Y * X }, $ = { x: h(V.cx, 0) + Y * W, z: h(V.cz, 0) - Y * X };
var aa = 2 * Y; if (!(aa > j)) return null;
return { id: String(V.id), p1: _, p2: $, u: { x: ($.x - _.x) / aa, z: ($.z - _.z) / aa }, L: aa, esp: h(V.espessura, 0), hw: h(V.espessura, 0) / 2,
base: h(V.cy, 0) - Z / 2, topo: h(V.cy, 0) + Z / 2, drywall: v(V), enchimento: !!V.enchimento };
}).filter(Boolean);
}
function x(U, V) { var W = V.x - U.p1.x, X = V.z - U.p1.z; return { s: W * U.u.x + X * U.u.z, v: -W * U.u.z + X * U.u.x }; }
function y(U, V, W) { var X = x(U, V); return X.s >= -j && X.s <= U.L + j && Math.abs(X.v) <= U.hw + h(W, 0) + j && V.y >= U.base - j && V.y <= U.topo + j; }
function z(U, V, W, X) {
X = X || {};
var Y = h(W && W.x, 0), Z = h(W && W.z, 0), _ = Math.sqrt(Y * Y + Z * Z); if (!(_ > j)) return null;
Y /= _; Z /= _;
var $ = q(X, "alcance"), aa = null, ba = X.paredes || w(U), ca = h(V.y, 0);
ba.forEach(function (fa) {
if (ca < fa.base - j || ca > fa.topo + j) return;
var ga = { x: -fa.u.z, z: fa.u.x }, ha = Y * ga.x + Z * ga.z; if (Math.abs(ha) < 0.9) return;
var ia = x(fa, V), ja = -ia.v / ha, ka = ja - fa.hw / Math.abs(ha);
if (ka < -fa.hw - j || ja < -j || ka > $ + j) return;
var la = ia.s + ja * (Y * fa.u.x + Z * fa.u.z); if (la < -j || la > fa.L + j) return;
var ma = Math.max(0, ka);
if (!aa || ma < aa.face - j) aa = { w: fa, face: l(ma), eixo: l(Math.max(0, ja)), esp: fa.esp, n: { x: l(Y), z: l(Z) } };
});
if (aa && aa.w.enchimento && !X._semSoma) {
var da = { x: V.x + Y * (aa.face + aa.esp + 0.005), y: ca, z: V.z + Z * (aa.face + aa.esp + 0.005) };
var ea = z(U, da, { x: Y, z: Z }, { paredes: ba, alcance: 0.01, _semSoma: true });
if (ea && ea.w.id !== aa.w.id) aa.esp = l(aa.esp + ea.esp + ea.face);
}
return aa;
}
function A(U, V, W) {
var X = q(W, "cobrimento"), Y = q(W, "embutir"), Z = h(V, 0) / 2, _ = h(U, 0), $ = l(2 * Z + 2 * X);
var aa = _ + j >= $, ba = aa ? Math.min(Math.max(Y, X + Z), _ - X - Z) : _ / 2;
return { cabe: aa, profundidade: l(ba), precisa: $, esp: l(_), falta: aa ? 0 : l(o($ - _)), cobrimento: X };
}
function B(U, V, W) {
var X = A(U ? U.esp : 0, V, W); if (X.cabe) return { precisa: false, encaixe: X };
var Y = X.falta, Z = Y <= q(W, "blocoEnchimento") + j, _ = Z ? q(W, "blocoEnchimento") : Y;
var $ = Z ? r.alvenaria9 : r.drywallFace;
return { precisa: true, encaixe: X, falta: Y, espessura: l(_), solucao: Z ? "enchimento" : "shaft",
rotulo: Z ? "enchimento de alvenaria (bloco cerâmico de 9 cm)" : "shaft de drywall (face simples)", sinapi: { codigo: $[0], unidade: $[1], descricao: $[2] } };
}
function C(U, V, W, X, Y, Z, _, $, aa) {
var ba = b("BimEdit", "./bimedit.js"); if (!ba || !ba.parede || !$ || !$.precisa) return [];
var ca = $.espessura, da = h(Y.x, 0), ea = h(Y.z, 0);
var fa = { x: l(W.x - da * ca / 2), z: l(W.z - ea * ca / 2) }, ga = { x: l(X.x - da * ca / 2), z: l(X.z - ea * ca / 2) };
var ha = ba.parede(fa, ga, ca, l(_ - Z), Z); if (!ha) return [];
ha.enchimento = { de: V ? V.id : null, solucao: $.solucao, falta: $.falta };
var ia = Math.sqrt(Math.pow(ga.x - fa.x, 2) + Math.pow(ga.z - fa.z, 2)), ja = $.solucao === "shaft" && ia > j ? l((ia + 2 * ca) / ia) : 1;
if ($.solucao === "shaft") ha.drywall = true;
var ka = { op: "criar", id: U, caixa: ha }, la = { op: "orcar", id: U, servicos: [{ codigo: $.sinapi.codigo, medida: "area", fator: ja, rotulo: ($.solucao === "shaft" ? "Shaft de drywall" : "Enchimento hidráulico") + " (" + n(ca) + " cm)" }] };
Object.keys(aa || {}).forEach(function (ma) { ka[ma] = aa[ma]; la[ma] = aa[ma]; });
return [ka, la];
}
var D = "Instalacao_aparente";
function E(U) { var V = U && U.inst ? U.inst[D] : null; return V === true || V === 1 || V === "1" || V === "sim"; }
var F = { esgoto: 1, ventilacao: 1, agua_fria: 1, agua_quente: 1 };
function G(U, V, W) {
var X = c(), Y = w(U), Z = [], _ = [];
try { Z = X && X.volumesFamilias ? X.volumesFamilias(U, V) : []; } catch (ca) { Z = []; }
try { if (X && typeof V === "function") X.conectoresDoEstado(U, V).forEach(function (ca) { _.push({ x: ca.x, y: ca.y, z: ca.z, famInst: String(ca.famInst), sistema: ca.sistema }); }); } catch (ca) {}
var $ = {}; g(U && U.familias).forEach(function (ca) { $[String(ca.id)] = ca; });
var aa = []; try { var ba = d() && d().obstaculosDoBim ? d().obstaculosDoBim(U, V) : null; aa = ba ? g(ba.lajes) : []; } catch (ca) {}
return { Ws: Y, vols: Z, pts: _, famPor: $, lajes: aa, opcoes: W || {} };
}
function H(U, V, W) {
var X = V.x - h(U.cx, 0), Y = V.z - h(U.cz, 0), Z = X * h(U.ux, 1) + Y * h(U.uz, 0), _ = -X * h(U.uz, 0) + Y * h(U.ux, 1);
return Math.abs(Z) <= h(U.hl, 0) - W + j && Math.abs(_) <= h(U.hw, 0) - W + j && V.y >= h(U.y0, 0) + W - j && V.y <= h(U.y1, 0) - W + j;
}
function I(U, V) {
var W = [[1, 0], [-1, 0], [0, 1], [0, -1]], X = 0, Y = -Infinity, Z = q(U.opcoes, "alcanceCasa");
W.forEach(function (_) {
var $ = null;
(U.WsC || U.Ws).forEach(function (aa) {
if (V.y < aa.base - j || V.y > aa.topo + j) return;
var ba = aa.p2.x - aa.p1.x, ca = aa.p2.z - aa.p1.z, da = _[0] * ca - _[1] * ba; if (Math.abs(da) < j) return;
var ea = aa.p1.x - V.x, fa = aa.p1.z - V.z, ga = (ea * ca - fa * ba) / da, ha = (ea * _[1] - fa * _[0]) / da;
if (ga < -j || ga > Z || ha < -j || ha > 1 + j) return;
if (!$ || ga < $.t) $ = { t: ga, w: aa };
});
if ($) { X++; Y = Math.max(Y, $.w.base); }
});
return { dentro: X >= q(U.opcoes, "ladosCasa"), piso: Y };
}
function J(U, V) { return U.pts.filter(function (W) { return Math.abs(W.x - V.x) <= q(U.opcoes, "tolPonto") && Math.abs(W.z - V.z) <= q(U.opcoes, "tolPonto") && Math.abs(W.y - V.y) <= q(U.opcoes, "tolPonto"); })[0] || null; }
function K(U) {
var V = b("HidGeo", "./biminstgeo.js");
try { var W = V && V.cotasTubo ? V.cotasTubo(U.material, U.dn) : null; if (W && W.de > 0) return W.de / 1000; } catch (X) {}
return h(U.dn, 0) / 1000;
}
function L(U, V, W) {
var X = Math.min(V.x, W.x), Y = Math.max(V.x, W.x), Z = Math.min(V.z, W.z), _ = Math.max(V.z, W.z), $ = h(q(U.opcoes, "tolFace"), 0) + 0.01, aa = h(q(U.opcoes, "alcanceCasa"), 0) + 0.01;
if (!isFinite(X + Y + Z + _ + $ + aa)) return U;
function ba(ea, fa, ga, ha, ia) { return !(fa + ia < X || ea - ia > Y || ha + ia < Z || ga - ia > _); }
var ca = {}, da; for (da in U) ca[da] = U[da];
ca.WsC = U.Ws.filter(function (ea) { return ba(Math.min(ea.p1.x, ea.p2.x), Math.max(ea.p1.x, ea.p2.x), Math.min(ea.p1.z, ea.p2.z), Math.max(ea.p1.z, ea.p2.z), aa); });
ca.Ws = ca.WsC.filter(function (ea) { return ba(Math.min(ea.p1.x, ea.p2.x), Math.max(ea.p1.x, ea.p2.x), Math.min(ea.p1.z, ea.p2.z), Math.max(ea.p1.z, ea.p2.z), $ + ea.hw); });
ca.vols = U.vols.filter(function (ea) { var fa = Math.abs(h(ea.hl, 0)) + Math.abs(h(ea.hw, 0)) + 0.01, ga = h(ea.cx, 0), ha = h(ea.cz, 0); var ia = Math.hypot(h(ea.ux, 1), h(ea.uz, 0)); return !(ia > 0.99) || ba(ga, ga, ha, ha, fa); });
return ca;
}
function M(U, V) {
var W = V.p1, X = V.p2, Y = X.x - W.x, Z = X.y - W.y, _ = X.z - W.z, $ = Math.sqrt(Y * Y + Z * Z + _ * _), aa = Math.sqrt(Y * Y + _ * _);
var ba = { id: String(V.id), sistema: V.sistema, dn: V.dn, material: V.material, L: l($), partes: { parede: 0, piso: 0, forro: 0, volume: 0, ligacao: 0, fora: 0, ar: 0 }, ar: [], paredes: {}, alvenaria: {}, aparente: V.aparente === true };
if (!($ > j)) return ba;
U = L(U, W, X);
var ca = K(V) / 2, da = Math.max(1, Math.ceil($ / q(U.opcoes, "amostra"))), ea = $ / da;
var fa = J(U, W) || J(U, X);
var ga = !!fa && ((aa > j && Math.abs(Z) <= q(U.opcoes, "inclLigacao") * aa + j && aa <= q(U.opcoes, "alcance") + 0.30) ||
$ <= q(U.opcoes, "ligacaoCurta"));
for (var ha = 0; ha < da; ha++) {
var ia = (ha + 0.5) / da, ja = { x: W.x + Y * ia, y: W.y + Z * ia, z: W.z + _ * ia }, ka = null;
var la = U.Ws.filter(function (oa) { return y(oa, ja, q(U.opcoes, "tolFace")); })[0];
if (la) {
ka = "parede"; ba.paredes[la.id] = l((ba.paredes[la.id] || 0) + ea);
var ma = $ > j && Math.abs((Y * -la.u.z + _ * la.u.x) / $) > q(U.opcoes, "cosTravessia");
if (!la.drywall && !ma) ba.alvenaria[la.id] = l((ba.alvenaria[la.id] || 0) + ea);
}
else if (U.vols.some(function (oa) { return H(oa, ja, 0); })) ka = "volume";
else if (ga) ka = "ligacao";
else {
var na = I(U, ja);
if (!na.dentro) ka = ja.y < 0 ? "piso" : "fora";
else if (ja.y + ca <= na.piso + j) ka = "piso";
else if (ja.y - ca >= na.piso + q(U.opcoes, "alturaForro") - j) ka = "forro";
else if (U.lajes.some(function (oa) { var pa = h(oa.topo, NaN), qa = h(oa.espessura, 0); return isFinite(pa) && ja.x >= Math.min(oa.x0, oa.x1) - j && ja.x <= Math.max(oa.x0, oa.x1) + j && ja.z >= Math.min(oa.z0, oa.z1) - j && ja.z <= Math.max(oa.z0, oa.z1) + j && ja.y <= pa + j && ja.y >= pa - qa - j; })) ka = "piso";
else ka = "ar";
}
ba.partes[ka] = l(ba.partes[ka] + ea);
if (ka === "ar") ba.ar.push({ x: l(ja.x), y: l(ja.y), z: l(ja.z) });
}
return ba;
}
function N(U, V) {
var W = V && V.ids ? {} : null; if (W) g(V.ids).forEach(function (X) { W[String(X)] = 1; });
return g(U && U.instalacoes && U.instalacoes.trechos).filter(function (X) { return X && X.p1 && X.p2 && (!W || W[String(X.id)]); });
}
function O(U, V, W) {
var X = G(U, V, W);
return N(U, W).map(function (Y) { return M(X, Y); });
}
function P(U, V) {
var W = b("HidFamilias", "./hidfamilias.js"), X = q(U.opcoes, "ligacaoEquip"), Y = q(U.opcoes, "tolPonto"), Z = {};
function _(aa, ba) { return Math.abs(aa.x - ba.x) <= Y && Math.abs(aa.y - ba.y) <= Y && Math.abs(aa.z - ba.z) <= Y; }
function $(aa) { return Math.sqrt(Math.pow(aa.p2.x - aa.p1.x, 2) + Math.pow(aa.p2.y - aa.p1.y, 2) + Math.pow(aa.p2.z - aa.p1.z, 2)); }
U.pts.forEach(function (aa) {
var ba = U.famPor[aa.famInst], ca = ba && W && W.porId ? W.porId(ba.famId) : null; if (!ca || ca.categoria !== "equipamento") return;
var da = [{ p: aa, L: 0 }], ea = {};
while (da.length) {
var fa = da.shift();
V.forEach(function (ga) {
if (ea[ga.id] || ga.sistema !== aa.sistema) return;
var ha = _(ga.p1, fa.p) ? ga.p2 : (_(ga.p2, fa.p) ? ga.p1 : null); if (!ha) return;
var ia = fa.L + $(ga); if (ia > X + j) return;
ea[ga.id] = 1; Z[String(ga.id)] = 1; da.push({ p: ha, L: ia });
var ja = /b$/.test(String(ga.id)) ? String(ga.id).slice(0, -1) : String(ga.id) + "b", ka = V.filter(function (ma) { return String(ma.id) === ja; })[0];
if (ka && !ea[ka.id]) { var la = ia + $(ka); if (la <= X + j) { ea[ka.id] = 1; Z[String(ka.id)] = 1; [ka.p1, ka.p2].forEach(function (ma) { da.push({ p: ma, L: la }); }); } }
});
}
});
return Z;
}
function Q(U, V, W) {
var X = G(U, V, W), Y = [];
var Z = {}; g(U && U.familias).forEach(function ($) { if (E($)) Z[String($.id)] = 1; });
var _ = P(X, N(U, {}));
N(U, W).forEach(function ($) {
if (!F[$.sistema] || $.aparente === true || _[String($.id)]) return;
if ([$.p1, $.p2].some(function (ca) { var da = J(X, ca); return da && Z[da.famInst]; })) return;
var aa = M(X, $);
if (!(aa.partes.ar > q(X.opcoes, "amostra") + j)) return;
var ba = aa.ar[Math.floor(aa.ar.length / 2)];
Y.push({ id: aa.id, sistema: aa.sistema, dn: aa.dn, comprimento: aa.partes.ar, L: aa.L, ponto: ba, vertical: Math.abs($.p2.y - $.p1.y) >= 0.95 * aa.L });
});
return Y;
}
function R(U, V, W, X) {
X = X || {};
var Y = c(); if (!W || !W.p1 || !W.p2) return { ok: false, motivo: "trecho não encontrado" };
var Z = Math.sqrt(Math.pow(W.p2.x - W.p1.x, 2) + Math.pow(W.p2.y - W.p1.y, 2) + Math.pow(W.p2.z - W.p1.z, 2));
if (W.sistema === "ventilacao") return { ok: false, motivo: "a ventilação " + W.id + " sobe no ar: refaça pelo Traçar automaticamente (o ramal de ventilação tem o aclive da NBR 8160, não a descida do esgoto)" };
if (!(Math.abs(W.p2.y - W.p1.y) >= 0.95 * Z)) return { ok: false, motivo: "o trecho " + W.id + " não é vertical: refaça pelo Traçar automaticamente (o traçado do aparelho é refeito embutido)" };
var _ = w(U), $ = W.p1.y >= W.p2.y ? W.p1 : W.p2, aa = $ === W.p1 ? W.p2 : W.p1, ba = { x: (W.p1.x + W.p2.x) / 2, y: (W.p1.y + W.p2.y) / 2, z: (W.p1.z + W.p2.z) / 2 };
var ca = null;
[[1, 0], [-1, 0], [0, 1], [0, -1]].concat(_.map(function (sa) { return [-sa.u.z, sa.u.x]; }), _.map(function (sa) { return [sa.u.z, -sa.u.x]; })).forEach(function (sa) {
var ta = z(U, ba, { x: sa[0], z: sa[1] }, { paredes: _, alcance: q(X, "alcance") });
if (ta && (!ca || ta.face < ca.face)) ca = ta;
});
if (!ca) return { ok: false, motivo: "nenhuma parede a até " + n(q(X, "alcance")) + " cm do trecho " + W.id + ": leve o tubo à parede (ou faça um shaft) e trace de novo" };
var da = K(W), ea = A(ca.esp, da, X), fa = ca.face + ea.profundidade;
var ga = l(ba.x + ca.n.x * fa), ha = l(ba.z + ca.n.z * fa), ia = W.sistema === "esgoto" && Y && Y.declMinDn ? Y.declMinDn("esgoto", W.dn) / 100 : 0;
var ja = Math.floor(($.y - ia * fa) * k - j) / k, ka = Math.ceil((aa.y + ia * fa) * k + j) / k;
if (!(ja > ka + j)) return { ok: false, motivo: "o trecho " + W.id + " é curto demais para ir à parede com a declividade" };
var la = null; (function sa(ta) { g(ta).forEach(function (ua) { if (!ua) return; if (ua.op === "lote") sa(ua.ops); else if (ua.op === "trecho" && String(ua.id) === String(W.id)) la = ua; }); })(X.ops);
function ma(sa, ta, ua, va) {
var wa = la ? JSON.parse(JSON.stringify(la)) : (Y && Y.opDoTrecho ? Y.opDoTrecho(W) : { op: "trecho", sistema: W.sistema, material: W.material, dn: W.dn });
["kit", "kitParte", "kitAss", "kitTipo", "amb", "ambInfo", "passantes"].forEach(function (xa) { delete wa[xa]; });
if (!va) delete wa.continua;
wa.op = "trecho"; wa.id = sa; wa.p1 = { x: l(ta.x), y: l(ta.y), z: l(ta.z) }; wa.p2 = { x: l(ua.x), y: l(ua.y), z: l(ua.z) }; return wa;
}
var na = { x: ga, y: ja, z: ha }, oa = { x: ga, y: ka, z: ha }, pa = W.p1 === $, qa;
if (pa) qa = [ma(W.id + "-e1", $, na), ma(W.id, na, oa, true), ma(W.id + "-e2", oa, aa)];
else qa = [ma(W.id + "-e1", aa, oa), ma(W.id, oa, na, true), ma(W.id + "-e2", na, $)];
var ra = la && la.continua; if (ra) { qa[1].continua = undefined; delete qa[1].continua; if (ra === "p1" || ra === "ambos") qa[0].continua = "p1"; if (ra === "p2" || ra === "ambos") qa[2].continua = "p2"; }
return { ok: true, ops: qa, parede: ca.w.id, texto: "o trecho " + W.id + " (" + n(Z) + " cm) vai para dentro da parede " + ca.w.id + " (eixo a " + n(ea.profundidade) + " cm da face), com um toco em cada ponta até onde ele ligava" + (ea.cabe ? "" : " — a parede tem " + n(ca.esp) + " cm e o tubo pede " + n(ea.precisa) + ": veja o enchimento") };
}
function S(U, V) {
var W = G(U, V, {}), X = [];
N(U, {}).forEach(function (Y) {
if (!F[Y.sistema] && Y.sistema !== "pluvial") return;
var Z = M(W, Y), _ = 0;
Object.keys(Z.alvenaria).forEach(function ($) {
var aa = W.Ws.filter(function (ba) { return ba.id === $; })[0];
if (aa && aa.enchimento) return;
_ += Z.alvenaria[$];
});
if (!(_ > q({}, "amostra") + j)) return;
X.push({ id: Z.id, sistema: Y.sistema, material: Y.material, dn: Y.dn, metros: l(_), linhas: u(Y.dn) });
});
return X;
}
var T = {
VERSAO: 1, GEO: p, SINAPI: r, CHAVE_APARENTE: D,
paredes: w, paredeAtras: z, encaixe: A, enchimento: B, opsEnchimento: C,
classificar: O, aparentes: Q, correcaoEmbutir: R, rasgos: S, rasgoDe: u, aparente: E,
_int: { cercado: I, contexto: G, classificarTrecho: M, local: x, g: q }
};
a.HidEmbutido = T;
if (typeof module !== "undefined" && module.exports) module.exports = T;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
