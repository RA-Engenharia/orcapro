/*RA:3688daf13100c205a736c24fd8af809c:4d5b3dd6b3f1021c0dbe9b1ed117c6bc*/
(function (a) {
"use strict";
function b(P, Q) { if (a[P]) return a[P]; if (typeof require === "function") { try { return require(Q); } catch (R) {} } return null; }
function c() { return b("BimCobertura", "./bimcobertura.js"); }
function d() { return b("BimEdit", "./bimedit.js"); }
function e(P) { return Array.isArray(P) ? P : []; }
function f(P) { return typeof P === "number" && isFinite(P); }
function g(P, Q) { var R = Number(P); return P != null && P !== "" && isFinite(R) ? R : Q; }
function h(P) { return Math.round(P * 10000) / 10000; }
function i(P) { return (Math.round(P * 100) / 100).toFixed(2).replace(".", ","); }
function j(P, Q) { var R = P.x - Q.x, S = P.z - Q.z; return Math.sqrt(R * R + S * S); }
var k = 0.10;
var l = 0.15;
var m = 0.15;
var n = 0.30;
var o = /garagem|varanda|quintal|p[aá]tio|deck|jardim|passagem|[aá]rea externa|piscina|calçada|calcada|passeio|terraço|terraco|sacada/i;
function p(P, Q) { var R = d(); return R.aplicar(R.sanear(e(P).concat(e(Q)))); }
function q(P, Q) { return e(P && P.condutores).filter(function (R) { return R && String(R.id) === String(Q); })[0] || null; }
function r(P, Q) { return c().listarCalhas(P).filter(function (R) { return String(R.id) === String(Q); })[0] || null; }
function s(P) {
return e(P && P.caixas).filter(function (Q) { return Q && Q.tipo === "parede" && g(Q.comprimento, 0) > 0 && !(Q.faseDemolida && Q.faseDemolida !== "Nenhum"); }).map(function (Q) {
var R = Math.cos(g(Q.rotY, 0)), S = Math.sin(g(Q.rotY, 0)), T = g(Q.comprimento, 0), U = T / 2, V = g(Q.altura, 0);
return { id: String(Q.id), p1: { x: g(Q.cx, 0) - U * R, z: g(Q.cz, 0) + U * S }, u: { x: R, z: -S }, L: T, hw: g(Q.espessura, 0) / 2, base: g(Q.cy, 0) - V / 2, topo: g(Q.cy, 0) + V / 2 };
});
}
function t(P, Q) {
var R = Q.x - P.p1.x, S = Q.z - P.p1.z, T = Math.max(0, Math.min(P.L, R * P.u.x + S * P.u.z)), U = { x: P.p1.x + P.u.x * T, z: P.p1.z + P.u.z * T };
return { s: T, q: U, face: j(Q, U) - P.hw };
}
function u(P, Q) {
var R = 0, S = 0, T = null, U = 0, V = 0, W = [], X = e(P.segs);
X.forEach(function (ba) { R += j(ba.a, ba.b); });
if (!(R > 0)) return null;
X.forEach(function (ba, ca) {
if (ca && j(X[ca - 1].b, ba.a) > 0.05) { W.push([U, V]); U = V; }
var da = j(ba.a, ba.b); V += da; if (!(da > 0)) return;
var ea = Math.max(0, Math.min(1, ((Q.x - ba.a.x) * (ba.b.x - ba.a.x) + (Q.z - ba.a.z) * (ba.b.z - ba.a.z)) / (da * da)));
var fa = j(Q, { x: ba.a.x + (ba.b.x - ba.a.x) * ea, z: ba.a.z + (ba.b.z - ba.a.z) * ea });
if (!T || fa < T.d - 1e-9) T = { d: fa, s: S + ea * da, k: W.length };
S += da;
});
W.push([U, V]);
var Y = W.length === 1 && j(X[0].a, X[X.length - 1].b) <= 0.05;
if (!Y) { var Z = W[T.k], _ = Math.min(m, (Z[1] - Z[0]) / 4); T.s = Math.max(Z[0] + _, Math.min(Z[1] - _, T.s)); }
var $ = h(T.s / R), aa = c().pontoNaCalha(P, $);
return { pos: $, s: T.s, tot: R, q: aa, d: j(Q, aa) };
}
function v(P, Q, R) {
var S = null;
s(P).forEach(function (W) { var X = t(W, R); if (X.face <= k && (!S || X.face < S.n.face)) S = { w: W, n: X }; });
var T = u(Q, R), U = T && T.d <= Math.max(l, g(Q.largura, 0) / 2);
if (S && !(U && S.n.face > 0)) { var V = u(Q, S.n.q); return { x: h(S.n.q.x), z: h(S.n.q.z), na: V, parede: S.w.id }; }
if (U) return { x: h(T.q.x), z: h(T.q.z), na: T, parede: null };
return { x: h(R.x), z: h(R.z), na: T, parede: null };
}
function w(P, Q, R, S) {
var T = c(), U = [], V = b("HidNormas", "./hidnormas.js"), W = b("BimInst", "./biminst.js");
var X = e(P.condutores).filter(function (da) { return da.ok && String(da.calha) === String(Q.id); });
if (!X.length || !X.some(function (da) { return da.dnEf != null; })) return U;
if (!V) { S.erro = "As tabelas da NBR 10844 ainda não carregaram: sem elas o DN não se confere. Espere um instante e clique de novo. Nada foi mudado."; return U; }
if (T.kVento && T.kVento() == null) { S.push("Tabela do vento (NBR 10844 5.1.5, ap.chuva_inclinada) não carregada: o DN das descidas NÃO foi conferido — pendente. Recarregue as tabelas e rode de novo \"Rufos, calhas e descidas\"."); return U; }
var Y = T.saidasComoGerador(P, Q); if (!Y) { S.push("Há trecho da calha com água e sem descida: rode \"Rufos, calhas e descidas\" para conferir o DN."); return U; }
R = R || {};
var Z = null;
if (f(Number(R.intensidade_mm_h)) && R.intensidade_mm_h != null && R.fonteIntensidade) Z = Number(R.intensidade_mm_h);
else {
var _ = T.periodoCobertura(Q.tipo === "embutida" ? "sem_extravasamento" : R.situacao), $ = T.intensidadeNBR(R.cidade || T.cidadeDaObra(R.obra, R.cliente).cidade, _, { postoReferencia: R.postoReferencia, postoConfirmado: R.postoConfirmado });
Z = $.valor_mm_h; if ($.aviso) S.push($.aviso);
}
if (Z == null) { S.push("Sem intensidade de chuva: DN não conferido."); return U; }
var aa = V.consulta("ap.condutor_vertical.di_minimo_mm", null, "valor"), ba = W && W.MATERIAIS && W.MATERIAIS.pvc_serie_r ? W.MATERIAIS.pvc_serie_r.dns : null;
var ca = g(Q.laminaMm, g(Q.altura, 0) * 1000 / 2);
X.forEach(function (da) {
var ea = Y[da.id]; if (!ea) return;
var fa = Z * ea.areaInfluencia_m2 / 60, ga = da.alturaM + (da.desvioCalc ? da.desvioCalc.bocal.y - da.yTopo : 0);
var ha = T.dnPeloAbaco(fa, ca, ga, { dnsMat: ba, diMin: aa.ok ? g(aa.valor, null) : null }), ia = ha ? ha.dn : null;
if (ia != null && da.desvioCalc) { var ja = T.dnDoDesvio(fa); ia = ja == null ? null : Math.max(ia, ja); }
if (ia == null) { S.push("A descida " + da.id + " recebe " + i(fa) + " L/min nesta posição e nenhum DN da tabela leva: ponha mais uma descida nesta calha."); return; }
if (ia > g(da.dnEf, 0)) U.push({ op: "condutor", id: da.id, dn: ia });
});
return U;
}
function x(P, Q, R, S, T) {
var U = c(), V = [], W = {}, X = false, Y = false;
function Z(ea, fa) { return ea && fa && j(ea, fa) < 1e-3 && Math.abs(g(ea.y, 0) - g(fa.y, 0)) < 1e-3; }
function _(ea) {
var fa = W[ea.id], ga = ea.id.replace(/-(dv|v)$/, "");
[ga, ga + "-dv", ga + "-v"].forEach(function (ha) { if (W[ha] && g(W[ha].dn, 0) > ea.dn) ea.dn = g(W[ha].dn, 0); });
if (!(fa && g(fa.dn, 0) === ea.dn && Z(fa.p1, ea.p1) && Z(fa.p2, ea.p2))) V.push(ea);
}
e(P.instalacoes && P.instalacoes.trechos).forEach(function (ea) { W[String(ea.id)] = ea; });
e(P.condutores).forEach(function (ea) {
if (!ea.ok || String(ea.calha) !== String(Q) || ea.trecho == null) return;
var fa = String(ea.trecho);
if (!W[fa] && !W[fa + "-v"] && !W[fa + "-dv"]) return;
if (fa.indexOf(U.PREFIXO + "ap-") === 0) Y = true;
if (/^ap-/.test(fa)) { X = true; return; }
if (fa.indexOf(U.PREFIXO + "ap-") !== 0) { R.push("O tubo " + fa + " desta descida foi lançado à mão no hidro: mova-o junto."); return; }
var ga = U.trechosDaDescida(ea, fa), ha = {};
ga.forEach(function (ia) { ha[ia.id] = 1; });
[fa + "-dv", fa + "-v"].forEach(function (ia) { if (W[ia] && !ha[ia]) V.push({ op: "apagar", id: ia }); });
ga.forEach(_);
});
var $ = T != null ? q(P, T) : null;
if ($ && $.ok && Y && !X) {
var aa = U.PREFIXO + "ap-m-" + $.id; U.trechosDaDescida($, aa).forEach(_); V.push({ op: "condutor", id: $.id, trecho: aa });
}
if (X) {
var ba = b("HidPluvial", "./hidpluvial.js"), ca = null;
if (!ba) return { erro: "As ferramentas do pluvial ainda não carregaram: espere um instante e clique de novo. Nada foi mudado." };
try { ca = ba ? ba.planejar(P, { avaliarFam: S && S.avaliarFam, parametros: {} }) : null; } catch (ea) { ca = null; }
if (!ca || !e(ca.ops).length || !ca.ok) return { erro: "A rede pluvial até a rua não se refaz com a descida neste ponto" + (ca && ca.pendencias && ca.pendencias[0] ? ": " + ca.pendencias[0].motivo : "") + ". Nada foi mudado." };
var da = {}; Object.keys(W).forEach(function (ea) { var fa = (ea.match(/^ap-d\d+/) || [ea])[0]; da[fa] = Math.max(da[fa] || 0, g(W[ea].dn, 0)); });
ca.ops.forEach(function (ea) { var fa = ea.op === "trecho" ? da[(String(ea.id).match(/^ap-d\d+/) || [ea.id])[0]] : 0; if (fa && fa > g(ea.dn, 0)) { ea = JSON.parse(JSON.stringify(ea)); ea.dn = fa; } V.push(ea); });
R.push("A rede pluvial até a rua foi refeita com a nova posição: rode o Dimensionar (ou Corrigir sozinho) para conferir os DN.");
}
return { ops: V, rua: X };
}
function y(P, Q, R, S, T, U) {
var V = [], W = Q.slice(), X = p(P), Y = r(X, S), Z = p(P, W), _ = q(Z, R), $ = r(Z, S);
if (!_ || !_.ok || !$) return { ok: false, motivo: "A descida ficou sem calha." };
if (!(_.alturaM > 0.05)) return { ok: false, motivo: "Neste ponto o desvio chega abaixo do piso: escolha um ponto mais perto da calha." };
if (Y && c().saidasComoGerador(X, Y) && !c().saidasComoGerador(Z, $)) return { ok: false, motivo: "Assim um trecho da calha fica sem nenhuma descida e a água dele não tem por onde sair. Crie antes outra descida nesse trecho (clique na calha, longe das descidas) ou escolha um ponto no mesmo trecho. Nada foi mudado." };
W = W.concat(w(Z, $, T, V));
if (V.erro) return { ok: false, motivo: V.erro };
Z = p(P, W);
var aa = x(Z, S, V, T, U); if (aa.erro) return { ok: false, motivo: aa.erro };
W = W.concat(aa.ops);
Z = p(P, W); _ = q(Z, R);
e(_.avisos).forEach(function (ba) { if (!/a dimensionar/.test(ba)) V.push(ba); });
return { ok: true, ops: W, estado: Z, condutor: _, avisos: V, rua: aa.rua };
}
function z(P, Q, R) { return e(P.condutores).filter(function (S) { return String(S.calha) === String(Q.calha) && String(S.id) !== String(R) && !S.manual; }).map(function (S) { return { op: "condutor", id: S.id, manual: true }; }); }
function A(P, Q) {
return (P.parede && (Q.desvioCalc || j(Q, P) < 0.03) ? "Descida na parede " + P.parede : "Descida no ponto escolhido") + (Q.desvioCalc ? ", com " + i(Q.desvioCalc.comprimento) + " m de desvio sob a calha" : ", direto do bocal") + (Q.dnEf != null ? ", DN " + Q.dnEf : "");
}
function B(P) { return j(P, P.na.q) <= l ? { manual: true, direto: true, desvio: null } : { manual: true, direto: null, desvio: { x: P.x, z: P.z } }; }
function C(P, Q) { var R = B(Q), S; P.pos = Q.na.pos; for (S in R) P[S] = R[S]; return P; }
function D(P, Q, R, S) {
return e(P.condutores).filter(function (T) { return T && T.ok && String(T.calha) === String(Q.id) && String(T.id) !== String(S) && Math.abs(g(T.posEf, 0.5) * R.na.tot - R.na.pos * R.na.tot) < 0.20; })[0] || null;
}
function E(P, Q, R, S) {
if (!R || !f(R.x) || !f(R.z)) return { ok: false, motivo: "Clique um ponto válido." };
var T = p(P), U = q(T, Q); if (!U || !U.ok) return { ok: false, motivo: "Não achei a descida (ou a calha dela não existe mais)." };
var V = r(T, U.calha); if (!V) return { ok: false, motivo: "A calha desta descida não existe mais." };
var W = v(T, V, R); if (!W.na) return { ok: false, motivo: "A calha não tem comprimento." };
var X = D(T, V, W, U.id); if (X) return { ok: false, motivo: "A descida " + X.id + " já sai deste ponto da calha: escolha um ponto a 20 cm ou mais dela." };
var Y = y(P, [C({ op: "condutor", id: U.id }, W)].concat(z(T, U, U.id)), U.id, U.calha, S);
if (Y.ok) Y.texto = A(W, Y.condutor);
return Y;
}
function F(P, Q, R, S) {
var T = p(P), U = r(T, Q); if (!U) return { ok: false, motivo: "Não achei a calha." };
var V = v(T, U, R); if (!V.na) return { ok: false, motivo: "A calha não tem comprimento." };
var W = {}, X = 1; e(T.condutores).forEach(function ($) { W[String($.id)] = 1; });
while (W["cd-" + U.id + "-m" + X]) X++;
var Y = "cd-" + U.id + "-m" + X;
var Z = D(T, U, V, Y); if (Z) return { ok: false, motivo: "A descida " + Z.id + " já sai deste ponto da calha: escolha um ponto a 20 cm ou mais dela." };
var _ = y(P, [C({ op: "condutor", id: Y, calha: String(U.id) }, V)].concat(z(T, { calha: U.id }, Y)), Y, U.id, S, Y);
if (_.ok) { _.id = Y; _.texto = "Nova descida. " + A(V, _.condutor); }
return _;
}
function G(P, Q, R) {
var S = p(P), T = q(S, Q); if (!T) return { ok: false, motivo: "Não achei a descida." };
var U = e(S.condutores).filter(function (W) { return String(W.calha) === String(T.calha) && (W.manual || W.desvio || W.direto); }).map(function (W) { return { op: "condutor", id: W.id, manual: null, desvio: null, direto: null }; });
var V = y(P, U, Q, T.calha, R); if (V.ok) V.texto = "Posição escolhida retirada: rode \"Rufos, calhas e descidas\" para o arranjo automático.";
return V;
}
function H(P, Q) {
var R = String(Q == null ? "" : Q).replace(/^edit:/, ""), S = R.replace(/-(dv|v)$/, "");
return e(P && P.condutores).filter(function (T) { return T && T.ok && (String(T.id) === R || (T.trecho != null && (String(T.trecho) === R || String(T.trecho) === S))); })[0] || null;
}
function I(P, Q, R) {
var S = null;
e(P && P.condutores).forEach(function (T) {
if (!T || !T.ok) return;
var U = Math.min(j(Q, T), T.desvioCalc ? j(Q, T.desvioCalc.bocal) : Infinity); if (U <= R && (!S || U < S.d)) S = { d: U, c: T };
});
return S ? S.c : null;
}
function J(P, Q, R) {
var S = null;
c().listarCalhas(P).forEach(function (T) { var U = u(T, Q); if (U && U.d <= R && (!S || U.d < S.d)) S = { d: U.d, cal: T }; });
return S ? S.cal : null;
}
function K(P, Q) {
var R = false, S, T;
for (S = 0, T = Q.length - 1; S < Q.length; T = S++) if (((Q[S].z > P.z) !== (Q[T].z > P.z)) && P.x < (Q[T].x - Q[S].x) * (P.z - Q[S].z) / (Q[T].z - Q[S].z) + Q[S].x) R = !R;
return R;
}
function L(P) {
var Q = s(P), R = [];
e(P && P.condutores).forEach(function (S) {
if (!S || !S.ok || !(S.alturaM > 0.05)) return;
if (Q.some(function (U) { return t(U, S).face <= n; })) return;
var T = e(P.ambientes).filter(function (U) { return U && U.calc && e(U.calc.contorno).length >= 3 && !o.test(String(U.nome || "")) && K(S, U.calc.contorno); })[0];
if (T) R.push({ id: S.id, ambiente: String(T.nome || "ambiente") });
});
return R;
}
function M(P) {
var Q = [];
e(P && P.condutores).forEach(function (R) {
if (!R || !R.ok || !R.desvioCalc) return;
var S = r(P, R.calha), T = S && u(S, R); if (!T) return;
var U = R.desvioCalc.comprimento - T.d; if (U > 0.5) Q.push({ id: R.id, sobra: h(U), ponto: { x: R.x, z: R.z } });
});
return Q;
}
function N(P, Q, R, S) {
var T = q(P, Q), U = T && r(P, T.calha); if (!U || !e(R).length) return null;
var V = [], W = b("HidRota", "./hidrota.js"), X = s(P), Y = T.yBase, Z = T.desvioCalc ? T.desvioCalc.bocal.y : T.yTopo, _ = null;
try { V = W ? e(W.obstaculosDoBim(P, null).aberturas) : []; } catch (ca) { V = []; }
function $(ca) { return V.some(function (da) { if (!da.p1 || !da.p2) return false; var ea = j(da.p1, da.p2) || 1, fa = Math.max(0, Math.min(1, ((ca.x - da.p1.x) * (da.p2.x - da.p1.x) + (ca.z - da.p1.z) * (da.p2.z - da.p1.z)) / (ea * ea))); return j(ca, { x: da.p1.x + (da.p2.x - da.p1.x) * fa, z: da.p1.z + (da.p2.z - da.p1.z) * fa }) < 0.20; }); }
function aa(ca) { var da = 0, ea; for (ea = Y + 0.3; ea < Z - 0.5; ea += 1) if (!X.some(function (fa) { return ea >= fa.base && ea <= fa.topo && t(fa, ca).face <= 0; })) da++; return da; }
X.forEach(function (ca) {
for (var da = 0.2; da <= ca.L - 0.2 + 1e-9; da += 0.25) {
var ea = { x: ca.p1.x + ca.u.x * da, z: ca.p1.z + ca.u.z * da }, fa = u(U, ea); if (!fa || $(ea)) continue;
var ga = fa.d + j(ea, T) * 0.2 + aa(ea) * 10;
if (!_ || ga < _.custo) _ = { custo: ga, q: ea };
}
});
if (!_) return null;
var ba = E(R, Q, _.q, S || {});
return ba.ok && !ba.rua ? { ok: true, ops: ba.ops, texto: ba.texto } : null;
}
var O = { reposicionar: E, nova: F, automatico: G, donaDe: H, maisPerto: I, calhaPerto: J, destino: v, calhaDe: r, noMeioDoAmbiente: L, bocalLonge: M, paraParede: N };
a.BimDescida = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
