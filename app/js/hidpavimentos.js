/*RA:255c15f62c907675008ba97c6f5e6b2e:1f2e407c6527872f78554994b52197a6*/
(function (a) {
"use strict";
function b(Q, R) { if (a[Q]) return a[Q]; if (typeof require === "function") { try { return require(R); } catch (S) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidTransformar", "./hidtransformar.js"); }
function e() { return b("HidCadTubo", "./hidcadtubo.js"); }
function f() { return b("HidEditar", "./hideditar.js"); }
function g() { return b("HidPrumadas", "./hidprumadas.js"); }
function h(Q) { return Array.isArray(Q) ? Q : []; }
function i(Q, R) { if (Q === null || Q === undefined || Q === "") return R; var S = Number(Q); return isFinite(S) ? S : R; }
function j(Q) { return Math.round(Q * 1e6) / 1e6; }
function k(Q) { return JSON.parse(JSON.stringify(Q)); }
function l(Q, R, S) { return Q + " " + (Q === 1 ? R : S); }
function m(Q) { return String(Math.round(Q * 1000) / 10).replace(".", ","); }
function n(Q, R) { var S = Q.x - R.x, T = Q.y - R.y, U = Q.z - R.z; return Math.sqrt(S * S + T * T + U * U); }
function o(Q, R, S) {
var T = S.x - R.x, U = S.y - R.y, V = S.z - R.z, W = T * T + U * U + V * V;
if (W < 1e-12) return n(Q, R);
var X = ((Q.x - R.x) * T + (Q.y - R.y) * U + (Q.z - R.z) * V) / W; X = Math.max(0, Math.min(1, X));
return n(Q, { x: R.x + T * X, y: R.y + U * X, z: R.z + V * X });
}
var p = {
folgaOrigem: 0.5,
tolDy: 0.01,
tolLiga: 0.01,
raioAviso: 1,
folgaFaixa: 0.05,
sobrePrumada: 0.05,
tolPonta: 0.005,
tolDerivado: 0.01,
foraDosNiveis: /terreno|funda|sondag|cobertura|telhado/i
};
function q(Q) { return { ok: false, motivo: Q, erro: Q, ops: [], lote: null, avisos: [], resumo: "", destinos: [] }; }
function r(Q) {
var R = [], S = {};
h(Q).forEach(function (T) {
if (!T || !isFinite(+T.elevacao) || p.foraDosNiveis.test(String(T.nome || ""))) return;
var U = j(+T.elevacao), V = String(U); if (S[V]) return; S[V] = 1;
R.push({ id: T.id != null ? String(T.id) : null, nome: String(T.nome || "Nível"), cota: U });
});
R.sort(function (T, U) { return T.cota - U.cota; });
return R;
}
function s(Q, R) {
var S = d(); if (!S || !S._int) return null;
var T = S._int.colher(Q, R), U = [];
T.familias.forEach(function (W) { U.push(i(W.y, 0)); });
T.pecas.forEach(function (W) { U.push(i(W.y, 0)); });
if (!U.length) { T.trechos.forEach(function (W) { U.push(i(W.p1.y, 0), i(W.p2.y, 0)); }); if (!U.length) return null; return Math.max.apply(null, U); }
U.sort(function (W, X) { return W - X; });
var V = Math.floor(U.length / 2);
return U.length % 2 ? U[V] : (U[V - 1] + U[V]) / 2;
}
function t(Q, R) {
if (Q == null || Q === "") return null;
var S = r(R), T = null; S.forEach(function (V) { if (V.id != null && String(V.id) === String(Q)) T = V; });
if (!T) return null;
var U = null; h(R).forEach(function (V) { if (!V || !isFinite(+V.elevacao)) return; var W = +V.elevacao; if (W > T.cota + p.tolDy && (U === null || W < U)) U = W; });
return { lo: T.cota - p.folgaOrigem, hi: U === null ? Infinity : U - p.folgaOrigem, nivel: T };
}
function u(Q, R) {
if (!R || !Q.length) return false;
for (var S = 0; S < Q.length; S++) { var T = Number(Q[S]); if (!isFinite(T) || T < R.lo - p.tolPonta || T >= R.hi - p.tolPonta) return false; }
return true;
}
function v(Q, R, S) { return u(h(R), t(Q, S)); }
function w(Q, R) { var S = null; R.forEach(function (T) { if (T.cota <= Q + p.folgaOrigem) S = T; }); return S || R[0]; }
function x(Q, R, S) { var T = s(Q, R); return T == null ? null : w(T, S); }
function y(Q, R, S) {
var T = d(); if (!T || !T._int || !S.length) return null;
var U = T._int.colher(Q, R), V = {}, W = {}, X = 0, Y = 0, Z = !U.familias.length && !U.pecas.length, _ = Z ? x(Q, R, S) : null;
S.forEach(function (ba) { if (ba.id != null) V[String(ba.id)] = ba; });
function $(ba, ca) { if (!ba) return; var da = String(ba.id); W[da] = (W[da] || 0) + 1; Y++; if (ca) X++; }
function aa(ba, ca, da) {
if (!ba) return;
if (ba.nivelId != null && V[String(ba.nivelId)]) { $(V[String(ba.nivelId)], true); return; }
if (da) { if (Z) $(_, false); return; }
var ea = ca.map(function (fa) { return w(i(fa, 0), S); });
if (ea.some(function (fa) { return fa !== ea[0]; })) return;
$(ea[0], false);
}
U.familias.forEach(function (ba) { aa(ba, [ba.y], false); });
U.pecas.forEach(function (ba) { aa(ba, [ba.y], false); });
U.trechos.forEach(function (ba) { aa(ba, [ba.p1.y, ba.p2.y], true); });
return { votos: W, marcados: X, total: Y, porId: V };
}
function z(Q, R, S) {
var T = r(S); if (!T.length) return null;
var U = x(Q, R, T), V = y(Q, R, T);
if (!V || !V.marcados) return U;
var W = Object.keys(V.votos), X = 0, Y = [];
W.forEach(function (Z) { if (V.votos[Z] > X) X = V.votos[Z]; });
W.forEach(function (Z) { if (V.votos[Z] === X) Y.push(Z); });
if (Y.length === 1) return V.porId[Y[0]];
return U || V.porId[Y[0]];
}
function A(Q, R, S) {
var T = r(S), U = z(Q, R, S), V = T.length ? y(Q, R, T) : null, W = null, X = [];
if (V && V.marcados) {
X = Object.keys(V.votos).map(function (Z) { return { id: Z, nome: V.porId[Z].nome, n: V.votos[Z] }; }).sort(function (Z, _) { return _.n - Z.n || V.porId[Z.id].cota - V.porId[_.id].cota; });
var Y = x(Q, R, T);
if (X.length > 1) W = "A seleção tem peças de pavimentos diferentes (" + X.map(function (Z) { return Z.nome + ": " + l(Z.n, "peça", "peças"); }).join("; ") + "): usei " + (U ? U.nome : "o mais citado") + " (o mais citado) como origem" + (Y && U && Y.id !== U.id ? ", embora pela cota fosse " + Y.nome : "") + ". Troque a origem se não for esse.";
else if (Y && U && String(Y.id) !== String(U.id)) W = "A seleção está gravada em " + U.nome + ", mas pela cota ela seria de " + Y.nome + ": usei " + U.nome + " (o pavimento gravado) como origem. Troque a origem se não for esse.";
}
return { origem: U, mistura: X, aviso: W };
}
function B(Q) { return !!(Q && Q.vertical); }
function C(Q) { return [Math.min(i(Q.p1.y, 0), i(Q.p2.y, 0)), Math.max(i(Q.p1.y, 0), i(Q.p2.y, 0))]; }
function D(Q, R, S, T, U) {
var V = null;
h(Q && Q.instalacoes && Q.instalacoes.trechos).forEach(function (W) {
if (V || !B(W) || W.sistema !== R.sistema) return;
if (Math.abs(W.p1.x - R.p1.x) > U || Math.abs(W.p1.z - R.p1.z) > U) return;
var X = C(W), Y = Math.min(X[1], T) - Math.max(X[0], S);
if (Y > p.sobrePrumada) V = W;
});
return V;
}
function E(Q, R) {
var S = {}, T = Infinity, U = -Infinity, V = (Q && Q.instalacoes) || {};
R.forEach(function (_) { S[String(_)] = 1; });
h(V.trechos).forEach(function (_) { if (S[String(_.id)]) { var $ = C(_); T = Math.min(T, $[0]); U = Math.max(U, $[1]); } });
var W = {}, X = h(V.trechos).filter(function (_) { var $ = C(_), aa = !!S[String(_.id)] || ($[1] >= T - p.folgaFaixa && $[0] <= U + p.folgaFaixa); if (aa) W[String(_.id)] = 1; return aa; });
var Y = {}; Object.keys(V).forEach(function (_) { Y[_] = V[_]; });
Y.trechos = X;
if (V.acessorios) Y.acessorios = h(V.acessorios).filter(function (_) { return W[String(_.trecho)] && W[String(_.novoId)]; });
var Z = {}; Object.keys(Q || {}).forEach(function (_) { Z[_] = Q[_]; });
Z.instalacoes = Y;
return Z;
}
function F(Q, R) { return n(Q.p1, R) <= p.tolPonta ? "p1" : (n(Q.p2, R) <= p.tolPonta ? "p2" : null); }
function G(Q, R, S) {
var T = null; try { T = Q.rede(R, S || null); } catch (W) { T = null; }
var U = {}; h(R && R.instalacoes && R.instalacoes.trechos).forEach(function (W) { U[String(W.id)] = W; });
var V = [];
if (T) h(T.pontasLivres).forEach(function (W) { var X = U[String(W.trecho)]; if (!X) return; var Y = F(X, W); if (Y) V.push({ id: String(X.id), lado: Y, p: { x: W.x, y: W.y, z: W.z } }); });
return V;
}
function H(Q, R) { return Q && Q.SISTEMAS && Q.SISTEMAS[R] ? Q.SISTEMAS[R].nome.toLowerCase() : String(R); }
function I(Q, R, S, T) {
T = T || {};
var U = c(), V = d(), W = e(), X = f(), Y = g();
if (!U || !V || !V._int || !W || !X || !X._int || !Y) return q("Os motores das instalações (cópia, ligação ou prumadas) não carregaram.");
var Z = T.origem; if (!Z || !isFinite(+Z.cota)) return q("Escolha o pavimento de origem.");
var _ = T.avaliarFam || null, $ = i(T.tolLiga, p.tolLiga);
var aa = V._int.colher(Q, R), ba = aa.trechos.length + aa.pecas.length + aa.acessorios.length;
if (!ba && !aa.familias.length) return q("Selecione tubos, conexões, registros ou louças para copiar.");
var ca = h(S).filter(function (ta) { return ta && isFinite(+ta.cota); }).map(function (ta) { return { id: ta.id, nome: String(ta.nome || "Pavimento"), cota: +ta.cota }; });
ca.sort(function (ta, ua) { return ta.cota - ua.cota; });
if (!ca.length) return q("Marque ao menos um pavimento de destino.");
var da = Y.nomear(Q, _, {}).porTrecho, ea = Y.K.tolNo_m;
var fa = Q, ga = {}, ha = h(T.ops).slice(), ia = [], ja = [], ka = [], la = [];
ca.forEach(function (ta) {
var ua = j(ta.cota - i(Z.cota, 0)), va = ta.nome + ": ";
var wa = { nome: ta.nome, cota: ta.cota, dy: ua, ids: [], ligados: 0, soltas: 0, recusadas: [], copiou: false };
ka.push(wa);
if (Math.abs(ua) < p.tolDy) { ja.push(va + "é o mesmo pavimento da origem: nada copiado."); return; }
var xa = {}, ya = {};
aa.trechos.forEach(function (Wa) {
var Xa = B(Wa) ? da[String(Wa.id)] : null; if (!Xa) return;
var Ya = C(Wa), Za = D(fa, Wa, Ya[0] + ua, Ya[1] + ua, ea);
if (Za) { xa[String(Wa.id)] = { t: Wa, u: Za, p: Xa }; }
else if (!Xa.auto) {
if (!ya[Xa.nome]) { ya[Xa.nome] = 1; ja.push(va + "a prumada \"" + Xa.nome + "\" continua neste pavimento (a mesma prumada, o mesmo nome)."); }
}
});
var za = {};
Object.keys(xa).forEach(function (Wa) {
var Xa = xa[Wa], Ya = Xa.p.nome; za[Ya] = (za[Ya] || 0) + 1;
wa.recusadas.push({ trecho: Wa, prumada: Ya, existente: String(Xa.u.id) });
});
Object.keys(za).forEach(function (Wa) {
ja.push(va + "a prumada " + Wa + " já passa neste pavimento: não copiei " + l(za[Wa], "trecho dela", "trechos dela") + " (a cópia ficaria em cima do tubo que existe); os ramais ligam nela.");
});
var Aa = h(R).filter(function (Wa) { return !xa[String(Wa).replace(/^edit:/, "")]; });
var Ba = V._int.colher(fa, Aa), Ca = Ba.trechos.length + Ba.pecas.length + Ba.acessorios.length;
if (!Ca && !Ba.familias.length) { ja.push(va + "nada para copiar (só prumada que já passa aqui)."); return; }
var Da = null, Ea = [], Fa = [], Ga = {};
if (Ca) {
Da = V.opsTransformar(fa, Aa, { tipo: "mover", dx: 0, dz: 0 }, "copiar", { avaliarFam: _, dy: ua, usados: ga, ops: ha, semTudo: true });
if (!Da.ok) { ja.push(va + (Da.motivo || Da.erro || "o motor da cópia recusou") + " Nada foi copiado para este pavimento."); return; }
Da.avisos.forEach(function (Wa) { if (/ponta(s)? (ficou|ficaram) solta/.test(Wa)) return; ja.push(va + Wa); });
Ea = Da.ops.slice(); Ga = Da.mapaIds || {};
Ea.forEach(function (Wa) { if (Wa && (Wa.op === "trecho" || Wa.op === "peca")) { if (ta.id != null) Wa.nivelId = String(ta.id); else delete Wa.nivelId; } });
}
var Ha = [], Ia = {};
Ba.familias.forEach(function (Wa) {
var Xa = String(Wa.id).replace(/(-c\d+)+$/, ""), Ya = U.idLivre(fa, Xa, { sufixo: "-c", usados: ga, ops: ha.concat(ia, Ea) });
Ia[String(Wa.id)] = Ya; var Za = k(Wa); Za.id = Ya; Za.y = j(i(Wa.y, 0) + ua); delete Za.fixo;
if (ta.id != null) Za.nivelId = String(ta.id); else delete Za.nivelId;
Fa.push(Za);
});
if (Ba.familias.length) {
Ha.push({ op: "transformar", ids: Ba.familias.map(function (Wa) { return String(Wa.id); }), T: { tipo: "mover", dx: 0, dz: 0 }, copia: true, novos: Ia });
Ba.familias.forEach(function (Wa) { Ha.push({ op: "instancia", id: Ia[String(Wa.id)], y: j(i(Wa.y, 0) + ua), nivelId: ta.id != null ? String(ta.id) : "" }); });
}
var Ja = Ha.concat(Ea);
var Ka = null; try { Ka = X._int.estadoCom(fa, Ea); } catch (Wa) { Ka = null; }
if (!Ka) { ja.push(va + "o editor recusaria as ops da cópia. Nada foi copiado para este pavimento."); return; }
Ka.familias = h(fa.familias).concat(Fa);
var La = {}; h(fa.instalacoes && fa.instalacoes.trechos).forEach(function (Wa) { La[String(Wa.id)] = 1; });
var Ma = []; h(Ka.instalacoes && Ka.instalacoes.trechos).forEach(function (Wa) { if (!La[String(Wa.id)]) Ma.push(String(Wa.id)); });
var Na = null;
if (Ma.length) {
try { Na = W.ligarPontas(E(Ka, Ma), Ma, { avaliarFam: _, ops: ha.concat(ia, Ja), tol: $, soExistentes: true }); }
catch (Wa) { Na = null; ja.push(va + "a ligação aos tubos que já existem não rodou (" + (Wa && Wa.message ? Wa.message : Wa) + "): os ramais ficam soltos."); }
}
var Oa = Ka;
if (Na && Na.ok) {
Ja = Ja.concat(Na.ops);
try { Oa = X._int.estadoCom(Ka, Na.ops) || Ka; } catch (Wa) { Oa = Ka; }
Oa.familias = Ka.familias;
wa.ligados = Na.ligados.length;
Na.avisos.forEach(function (Wa) { if (/^Não liguei o tubo novo/.test(Wa)) return; ja.push(va + Wa); });
}
var Pa = {}; Object.keys(Ga).forEach(function (Wa) { Pa[String(Ga[Wa])] = Wa; });
var Qa = G(U, fa, _), Ra = {}; Qa.forEach(function (Wa) { Ra[Wa.id + "|" + Wa.lado] = 1; });
var Sa = {}; Ma.forEach(function (Wa) { Sa[Wa] = 1; });
var Ta = h(Na && Na.recusados), Ua = Y.nomear(Oa, _, {});
var Va = h(Oa.instalacoes && Oa.instalacoes.trechos);
G(U, Oa, _).forEach(function (Wa) {
if (!Sa[Wa.id]) return;
var Xa = Pa[Wa.id]; if (Xa == null || Ra[Xa + "|" + Wa.lado]) return;
var Ya = null; Va.forEach(function (cb) { if (String(cb.id) === Wa.id) Ya = cb; });
var Za = null;
Va.forEach(function (cb) { if (Sa[String(cb.id)] || !Ya || cb.sistema !== Ya.sistema) return; var db = o(Wa.p, cb.p1, cb.p2); if (!Za || db < Za.d) Za = { u: cb, d: db }; });
wa.soltas++;
var _a = va + "ramal do " + ta.nome + ": ponta solta";
if (Za && Za.d <= p.raioAviso) {
var $a = Ua.de(String(Za.u.id)), ab = $a ? $a.nome : String(Za.u.id);
_a += " a " + m(Za.d) + " cm da " + ab;
var bb = null; Ta.forEach(function (cb) { if (cb.novo === Wa.id && cb.lado === Wa.lado && String(cb.alvo) === String(Za.u.id)) bb = cb; });
if (bb) _a += " (" + String(bb.motivo).replace(/\.$/, "") + ")";
else if (Za.d > $) _a += " (a ligação automática só alcança " + m($) + " cm: a cópia não pode se afastar da louça); ligue com Ligar A→B";
else _a += "; ligue com Ligar A→B";
} else _a += ": não há tubo de " + (Ya ? H(U, Ya.sistema) : "mesmo sistema") + " por perto neste pavimento; ligue com Ligar A→B";
ja.push(_a.replace(va + va, va));
});
wa.ids = Ma.concat(Object.keys(Ia).map(function (Wa) { return Ia[Wa]; }));
wa.copiou = true; wa.itens = Da ? Da.itens : { trechos: 0, pecas: 0, acessorios: 0 }; wa.loucas = Ba.familias.length;
ia = ia.concat(Ja); la.push({ destino: ta.nome, mapaIds: Ga, novasLoucas: Ia });
fa = Oa;
});
var ma = ka.filter(function (ta) { return ta.copiou; });
if (!ma.length) return { ok: true, vazio: true, motivo: ja[0] || "Nada foi copiado.", ops: [], lote: null, avisos: ja, resumo: "", destinos: ka, mapas: la };
var na = Y.nomear(fa, _, {}).lista, oa = {}, pa = [];
na.forEach(function (ta) { if (ta.segue) return; oa[ta.nome] = (oa[ta.nome] || 0) + 1; });
Object.keys(oa).forEach(function (ta) { if (oa[ta] > 1) pa.push(ta); });
if (pa.length) ja.push("Atenção: o nome " + pa.join(", ") + " ficou em mais de uma prumada depois da cópia — confira com Nome da prumada.");
var qa = { t: 0, p: 0, a: 0, f: 0, l: 0, s: 0 };
ma.forEach(function (ta) { qa.t += ta.itens.trechos; qa.p += ta.itens.pecas; qa.a += ta.itens.acessorios; qa.f += ta.loucas; qa.l += ta.ligados; qa.s += ta.soltas; });
var ra = []; if (qa.t) ra.push(l(qa.t, "tubo", "tubos")); if (qa.p) ra.push(l(qa.p, "peça", "peças")); if (qa.a) ra.push(l(qa.a, "registro", "registros")); if (qa.f) ra.push(l(qa.f, "louça", "louças"));
var sa = "Copiado para " + l(ma.length, "pavimento", "pavimentos") + " (" + ma.map(function (ta) { return ta.nome; }).join(", ") + "): " + ra.join(", ") + " por pavimento"
+ (qa.l ? "; " + l(qa.l, "ponta ligada", "pontas ligadas") + " nos tubos que já passam" : "") + (qa.s ? "; " + l(qa.s, "ponta solta", "pontas soltas") + " (veja os avisos)" : "") + ".";
return { ok: true, ops: ia, lote: M(ia, "Copiar para " + ma.map(function (ta) { return ta.nome; }).join(", ")), avisos: ja, resumo: sa, destinos: ka, mapas: la, estadoDepois: fa };
}
function J(Q, R, S, T) {
T = T || {}; var U = d();
if (!U || !U._int) return q("O motor das instalações não carregou.");
if (!S || S.id == null || S.id === "") return q("Escolha o pavimento.");
if (T.niveis && !r(T.niveis).some(function (ba) { return String(ba.id) === String(S.id); })) return q("Esse pavimento não existe mais no projeto.");
var V = U._int.colher(Q, R), W = String(S.id), X = [], Y = 0, Z = 0, _ = 0, $ = 0;
V.trechos.forEach(function (ba) { if (String(ba.nivelId) === W) { Y++; return; } X.push({ op: "instAlterar", id: String(ba.id), nivelId: W }); Z++; });
V.pecas.forEach(function (ba) { if (String(ba.nivelId) === W) { Y++; return; } X.push({ op: "instAlterar", id: String(ba.id), nivelId: W }); _++; });
V.familias.forEach(function (ba) { if (String(ba.nivelId) === W) { Y++; return; } X.push({ op: "instancia", id: String(ba.id), nivelId: W }); $++; });
if (!X.length) return { ok: true, vazio: true, motivo: Y ? "Tudo o que foi selecionado já está em " + S.nome + "." : "Selecione tubos, peças ou louças para atribuir ao pavimento.", ops: [], lote: null, n: 0, jaTem: Y, resumo: "" };
var aa = []; if (Z) aa.push(l(Z, "tubo", "tubos")); if (_) aa.push(l(_, "peça", "peças")); if ($) aa.push(l($, "louça", "louças"));
return { ok: true, vazio: false, ops: X, lote: M(X, "Atribuir pavimento: " + S.nome, "atribuir-pavimento"), n: X.length, jaTem: Y, registros: V.acessorios.length,
resumo: aa.join(", ") + " atribuído" + (X.length === 1 ? "" : "s") + " a " + S.nome + " (nada mudou de lugar)." + (V.acessorios.length ? " " + l(V.acessorios.length, "registro não tem", "registros não têm") + " pavimento próprio: " + (V.acessorios.length === 1 ? "acompanha" : "acompanham") + " os tubos que dividem." : "") };
}
function K(Q, R, S, T) {
if (!Q || R == null || R === "") return 0;
var U = t(R, T); if (!U) return 0;
var V = {}, W = (S && S.instalacoes) || {}, X = h(W.trechos);
[W.trechos, W.pecas, S && S.familias].forEach(function (_) { h(_).forEach(function ($) { if ($ && $.id != null) V[String($.id)] = 1; }); });
function Y(_) {
if (!_.p1 || !_.p2) return null;
for (var $ = 0; $ < X.length; $++) {
var aa = X[$]; if (!aa || !aa.p1 || !aa.p2) continue;
if (o(_.p1, aa.p1, aa.p2) <= p.tolDerivado && o(_.p2, aa.p1, aa.p2) <= p.tolDerivado) return aa;
}
return null;
}
var Z = 0;
(function _($) {
if (!$) return;
if ($.op === "lote") { h($.ops).forEach(_); return; }
var aa = $.op === "trecho" || $.op === "peca" || ($.op === "familia" && !$.host && /^hid-/.test(String($.famId || "")));
if (!aa || $.id == null || V[String($.id)]) return;
if ($.nivelId != null && $.nivelId !== "") return;
var ba;
if ($.op === "trecho") {
var ca = Y($);
if (ca) { if (ca.nivelId != null && ca.nivelId !== "") $.nivelId = String(ca.nivelId); return; }
if (!$.p1 || !$.p2) return;
ba = [$.p1.y, $.p2.y];
} else ba = [$.y];
if (!u(ba, U)) return;
$.nivelId = String(R); Z++;
})(Q);
return Z;
}
function L() { return "pv" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function M(Q, R, S) { return { op: "lote", id: L(), origem: S || "copiar-pavimentos", pedido: R || "Copiar para pavimentos", ops: h(Q).slice() }; }
function N(Q, R) {
var S = d(); if (!S || !S._int) return { gravaveis: 0, registros: 0 };
var T = S._int.colher(Q, R);
return { gravaveis: T.trechos.length + T.pecas.length + T.familias.length, registros: T.acessorios.length };
}
function O(Q, R, S) {
var T = r(S); if (!T.length || !R || !Q) return null;
var U = null, V = null;
if (R.tipo === "aparelho" && R.famInst != null) {
U = h(Q.familias).filter(function (Z) { return Z && String(Z.id) === String(R.famInst); })[0] || null;
V = U ? i(U.y, null) : null;
} else if (R.tipo === "peca" && R.id != null) {
U = h((Q.instalacoes || {}).pecas).filter(function (Z) { return Z && String(Z.id) === String(R.id); })[0] || null;
V = U ? i(U.y, null) : null;
}
if (!U || V == null || !isFinite(V)) return null;
T = T.filter(function (Z) { return !/forro/i.test(Z.nome); }); if (!T.length) return null;
var W = R.tipo === "aparelho";
if (U.nivelId != null && U.nivelId !== "") {
var X = t(U.nivelId, S);
if (X && X.nivel && !/forro/i.test(X.nivel.nome) && V >= X.lo - p.tolPonta && V < X.hi + p.folgaOrigem - p.tolPonta) return { id: X.nivel.id, nome: X.nivel.nome, cota: X.nivel.cota, porMarca: true };
}
var Y = null;
if (W) { T.forEach(function (Z) { if (Z.cota <= V + p.tolDy) Y = Z; }); Y = Y || T[0]; }
else Y = w(V, T);
return Y ? { id: Y.id, nome: Y.nome, cota: Y.cota, porMarca: false } : null;
}
var P = { VERSAO: 2, K: p, niveisDe: r, nivelDaPeca: O, origemDe: z, origemInfo: A, opsCopiar: I, opsAtribuir: J, carimbar: K, lote: M, referenciaY: s, faixaDoNivel: t, marcaVale: v, contarAtribuivel: N };
a.HidPavimentos = P;
if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
