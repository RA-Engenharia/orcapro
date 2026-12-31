/*RA:20723da1ec76e8504e6600027138c7f7:49cabcaa02b25e82c78dc141f6239199*/
(function (a) {
"use strict";
function b(p, q) { if (a[p]) return a[p]; if (typeof require === "function") { try { return require(q); } catch (r) { return null; } } return null; }
function c(p) { return Array.isArray(p) ? p : []; }
function d(p, q) { var r = Number(p); return p != null && p !== "" && isFinite(r) ? r : q; }
function e(p) { return Math.round(p * 1e4) / 1e4; }
function f(p, q) { return Math.sqrt((p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1])); }
function g(p, q, r) { return [p[0] + q[0] * r, p[1] + q[1] * r]; }
function h(p) { return Number(p).toFixed(2).replace(".", ","); }
var i = "CBMMG IT 14, 2ª ed. (portaria 61/2020), ";
var j = {
distancia: { valor: 30, un: "m", fonte: i + "5.8", nivel: "N" }, alturaMin: { valor: 0.9, un: "m", fonte: i + "5.10", nivel: "N" }, alturaMax: { valor: 1.35, un: "m", fonte: i + "5.10", nivel: "N" },
alturaAcionador: { valor: 1.2, un: "m", fonte: "critério RA, dentro da faixa do 5.10", nivel: "C" }, centralMin: { valor: 1.4, un: "m", fonte: i + "5.6.3", nivel: "N" }, centralMax: { valor: 1.6, un: "m", fonte: i + "5.6.3", nivel: "N" },
alturaCentral: { valor: 1.5, un: "m", fonte: "critério RA, dentro da faixa do 5.6.3", nivel: "C" }, frenteCentral: { valor: 1.0, un: "m²", fonte: i + "5.6.6", nivel: "N" },
alturaSirene: { valor: 2.3, un: "m", fonte: "critério RA (acima das portas)", nivel: "C" }, raioSirene: { valor: 15, un: "m", fonte: "critério RA de lançamento; a IT 14 5.7 pede alarme audível em toda a edificação, sem dar distância", nivel: "C" }
};
var k = [{ codigo: "INC_ALARME_NBR17240", texto: "PENDENTE: conferir. Espaçamento dos detectores, laços e nível sonoro são da NBR 17240, que não foi lida. Os detectores não são lançados sozinhos.", fonte: "NBR 17240 (não lida)" }];
function l(p, q, r) {
var s = { acionador: [], sirene: [], central: [], detector: [] };
c(q && q.familias).forEach(function (t) {
var u = { "inc-acionador": "acionador", "inc-avisador": "sirene", "inc-central": "central", "inc-detector": "detector" }[t && t.famId]; if (!u) return;
var v = null; try { v = r ? r(t.famId, t.tipoId, t.inst) : null; } catch (y) { v = null; }
var w = (v && v.valores) || {}, x = d(t.rotY, 0); if (u === "acionador" && w.Funcao === "Bomba") return; if (u === "central" && w.Equipamento && w.Equipamento !== "Central") return;
s[u].push({ id: String(t.id), p: [d(t.x, 0), d(t.z, 0)], dir: [Math.sin(x), Math.cos(x)], pav: p.pavDe(d(t.y, 0)), h: d(w.Altura_montagem, d((t.inst || {}).Altura_montagem, null)), va: w });
});
return s;
}
function m(p) {
p = p || {}; var q = b("IncAuto", "./incauto.js"), r = b("IncGeo", "./incgeo.js"); if (!q || !r) return { ok: false, motivo: "O lançador de incêndio não carregou.", ops: [], itens: [], avisos: [], pendencias: [] };
var s = p.estado, t = p.avaliarFam, u = p.L || q.leitura(s, t, p.dados || {}), v = [], w = [], x = [], y = {};
if (!u.ambientes.length) return { ok: false, motivo: "Não há ambiente delimitado no modelo: lance os ambientes e rode de novo.", ops: [], itens: [], avisos: [], pendencias: [] };
var z = q.medidasDoModelo(u), A = l(u, s, t);
c(s && s.familias).concat(c(s && s.caixas)).forEach(function (M) { if (M) y[String(M.id)] = 1; });
function B(M) { var N = 1; while (y[M + "-" + N]) N++; y[M + "-" + N] = 1; return M + "-" + N; }
function C(M, N, O, P, Q, R, S) {
var T = B(N), U = g(Q.P, Q.dir, 0.005); v.push({ op: "familia", id: T, famId: O, tipoId: P, x: e(U[0]), y: e(Q.amb.base), z: e(U[1]), rotY: Q.rotY, inst: { Altura_montagem: R } });
w.push({ id: T, tipo: M, tipoId: P, ambiente: Q.amb.id, ambienteNome: Q.amb.nome, altura: R, regras: [S] });
}
var D = { banheiro: 1, lavabo: 1, poco: 1, despensa: 1 };
function E(M) { return !(D[M.tipo.id] && (M.tipo.id === "poco" || q.pequeno(M))) && !M.especial; }
function F(M, N) { var O = Infinity; c(u.saidas[N]).forEach(function (P) { if (P.interno) O = Math.min(O, f(P.interno, M.P)); }); return O; }
z.pavimentos.forEach(function (M) {
var N = u.rede(M), O = u.pavs[M] ? u.pavs[M].nome : "pavimento " + (M + 1); if (!N) { x.push(O + ": sem ambiente delimitado, nada lançado."); return; }
var P = N.lista.slice(), Q = function (aa) { return g(aa.p, aa.dir, 0.15); };
var R = A.acionador.filter(function (aa) { return aa.pav === M; }), S = j.alturaAcionador.valor;
var T = u.extintores.filter(function (aa) { return aa.pav === M; });
var U = q.candidatos(u, s, t, M, E, S - 0.07, S + 0.07).filter(function (aa) { return !T.some(function (ba) { return f(ba.p, aa.P) < 0.25; }); });
var V = function (aa) { var ba = 1; if (F(aa, M) <= 2) ba += 0.5; if (aa.amb.tipo.id === "circulacao") ba += 0.25; if (T.some(function (ca) { return f(ca.p, aa.P) <= 1.5; })) ba += 0.25; return ba; };
var W = q.cobrir(N, P, R.map(Q), U, j.distancia.valor, { peso: V }), X = W.escolhidos;
if (!R.length && !X.length && U.length) X = [U[0]];
X.forEach(function (aa) { C("acionador", "inc-aci", "inc-acionador", "alarme", aa, S, i + "5.8 e 5.10: todo ponto a até 30 m de um acionador, a " + h(S) + " m do piso"); });
if (W.descobertas.length) x.push(O + ": " + W.descobertas.length + " ponto(s) ainda a mais de 30 m de um acionador, sem parede livre perto.");
var Y = j.alturaSirene.valor, Z = A.sirene.filter(function (aa) { return aa.pav === M; }), _ = q.candidatos(u, s, t, M, E, Y - 0.07, Y + 0.07);
var $ = q.cobrir(N, P, Z.map(Q), _, j.raioSirene.valor, { peso: function (aa) { return aa.amb.tipo.id === "circulacao" ? 1.5 : 1; } });
$.escolhidos.forEach(function (aa) { C("avisador", "inc-sir", "inc-avisador", "audiovisual", aa, Y, i + "5.7: alarme audível em toda a edificação (um a cada " + j.raioSirene.valor + " m de percurso é critério RA)"); });
});
if (!A.central.length) {
var G = z.pavimentos[0], H = null, I = Infinity, J = j.alturaCentral.valor;
z.pavimentos.some(function (M) { if (c(u.saidas[M]).some(function (N) { return N.principal && !N.escada; })) { G = M; return true; } return false; });
var K = c(u.saidas[G]).filter(function (M) { return M.principal; })[0];
q.candidatos(u, s, t, G, E, J - 0.2, J + 0.2).forEach(function (M) {
if (v.some(function (O) { return Math.abs(O.y - M.amb.base) < 0.5 && f([O.x, O.z], M.P) < 0.4; }) || u.extintores.some(function (O) { return O.pav === G && f(O.p, M.P) < 0.45; })) return;
var N = K && K.interno ? f(K.interno, M.P) + (K.amb && K.amb.id === M.amb.id ? 0 : 5) : 0; if (N < I) { I = N; H = M; }
});
if (H) C("central", "inc-cen", "inc-central", "central", H, J, i + "5.6.1 e 5.6.3: central junto da entrada principal, interface a " + h(J) + " m do piso; manter 1,0 m² livre à frente (5.6.6)");
else x.push("Sem parede livre perto da entrada para a central de alarme.");
}
function L(M) { return w.filter(function (N) { return N.tipo === M; }).length; }
return { ok: true, L: u, lote: v.length ? { op: "lote", id: "inc-alarme-" + (p.loteId || Date.now().toString(36)), origem: "inc-alarme", pedido: "Lançar o alarme de incêndio", ops: v } : null, ops: v, itens: w, avisos: x, pendencias: k.slice(), criterios: j, resumo: { acionadores: L("acionador"), avisadores: L("avisador"), centrais: L("central") } };
}
function n(p) {
p = p || {}; var q = b("IncAuto", "./incauto.js"), r = b("IncGeo", "./incgeo.js"), s = []; if (!q || !r) return s;
var t = p.L || q.leitura(p.estado, p.avaliarFam, p.dados || {}), u = l(t, p.estado, p.avaliarFam);
if (!u.acionador.length && !u.sirene.length && !u.central.length && !u.detector.length) return s;
function v(w, x, y, z, A) { s.push({ codigo: w, gravidade: x, texto: y, fonte: z, ids: A || [] }); }
u.acionador.forEach(function (w) { if (w.h != null && (w.h < j.alturaMin.valor - 1e-6 || w.h > j.alturaMax.valor + 1e-6)) v("INC_ALARME_ALTURA", "erro", "Acionador a " + h(w.h) + " m do piso; o permitido é de 0,90 a 1,35 m.", j.alturaMin.fonte, [w.id]); });
u.central.forEach(function (w) { if (w.h != null && (w.h < j.centralMin.valor - 1e-6 || w.h > j.centralMax.valor + 1e-6)) v("INC_CENTRAL_ALTURA", "aviso", "Central a " + h(w.h) + " m do piso; para operar em pé, de 1,40 a 1,60 m.", j.centralMin.fonte, [w.id]); });
if (t.ambientes.length) q.medidasDoModelo(t).pavimentos.forEach(function (w) {
var x = t.pavs[w] ? t.pavs[w].nome : "pavimento " + (w + 1), y = u.acionador.filter(function (C) { return C.pav === w; }), z = t.rede(w);
if (!y.length) { v("INC_ALARME_SEM_ACIONADOR", "erro", x + " sem acionador manual.", i + "5.11"); return; } if (!z) return;
var A = r.distancias(z, y.map(function (C) { return g(C.p, C.dir, 0.15); })), B = 0; z.lista.forEach(function (C) { if (isFinite(A[C])) B = Math.max(B, A[C]); });
if (B > j.distancia.valor + 1e-6) v("INC_ALARME_DISTANCIA", "erro", x + ": há ponto a " + h(B) + " m do acionador mais próximo; o máximo é 30 m.", j.distancia.fonte, y.map(function (C) { return C.id; }));
});
if (!u.central.length) v("INC_ALARME_SEM_CENTRAL", "erro", "Há peças de alarme no modelo e nenhuma central.", i + "5.6");
if (!u.sirene.length) v("INC_ALARME_SEM_AVISADOR", "erro", "Há peças de alarme no modelo e nenhum avisador sonoro.", i + "5.7");
if (u.detector.length) v("INC_ALARME_NBR17240", "pendente", k[0].texto, k[0].fonte, u.detector.map(function (w) { return w.id; }));
return s;
}
var o = { gerar: m, conferir: n, REGRAS: j };
a.IncAlarme = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
