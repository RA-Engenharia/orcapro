/*RA:a743abaf10e4c013065de42a2231a4f3:cf8e23fac916529b34b5a0d02ad5ed14*/
(function (a) {
"use strict";
function b(q, r) { if (a[q]) return a[q]; if (typeof require === "function") { try { return require(r); } catch (s) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidFamilias", "./hidfamilias.js"); }
function e(q) { return Array.isArray(q) ? q : []; }
var f = { "hid-caixa-sifonada": 1, "hid-caixa-gordura": 1, "hid-caixa-inspecao": 1, "hid-ralo": 1 }, g = "hid-caixa-sifonada", h = 0.02, i = "-ficha";
function j(q) {
if (!q || !f[q.famId] || /-ficha$/.test(String(q.tipoId || ""))) return null;
if ((q.famId === "hid-caixa-gordura" || q.famId === "hid-caixa-inspecao") && /amanco/.test(String(q.tipoId || ""))) return null;
var r = d() && d().porId(q.famId), s = String(q.tipoId || "");
function t(u) { return !!r && r.tipos.some(function (v) { return v.id === u; }); }
return t(s + "-tgc" + i) ? s + "-tgc" + i : (t(s + "-tg" + i) ? s + "-tg" + i : (t(s + i) ? s + i : null));
}
function k(q, r) { return e(q && q.familias).filter(function (s) { return s.id === r; })[0] || null; }
function l(q, r, s) { return e(c().conectoresDoEstado(q, r)).filter(function (t) { return t.famInst === s; }); }
function m(q) { return JSON.parse(JSON.stringify(q)); }
function n(q, r, s) {
var t = c(); if (!t) return { ok: false, erro: "motor do hidro não carregou", ops: [] };
var u = k(q, s), v = j(u);
if (!v) return { ok: false, erro: "esta caixa já está com as medidas da ficha (ou não tem versão da ficha)", ops: [] };
var w = l(q, r, s);
var x = m(q), y = k(x, s); y.tipoId = v;
var z = l(x, r, s), A = [{ op: "instancia", id: s, tipoId: v }], B = [];
var C = e(x.instalacoes && x.instalacoes.trechos), D = e(x.instalacoes && x.instalacoes.pecas);
function E(ga, ha) { return Math.hypot(ga.x - ha.x, ga.y - ha.y, ga.z - ha.z) <= h; }
function F(ga) { return { ok: false, erro: ga + " — mantida a geometria antiga", ops: [] }; }
function G(ga, ha, ia) {
var ja = ga[ha];
return C.some(function (ka) { return ka.id !== ga.id && (E(ka.p1, ja) || E(ka.p2, ja)); }) || D.some(function (ka) { return E(ka, ja); }) ||
e(t.conectoresDoEstado(x, r)).some(function (ka) { return ka.famInst !== s && E(ka, ja); });
}
function H(ga, ha) { var ia = { x: ha.x - ga.x, y: ha.y - ga.y, z: ha.z - ga.z }, ja = Math.hypot(ia.x, ia.y, ia.z) || 1; return { x: ia.x / ja, y: ia.y / ja, z: ia.z / ja }; }
function I(ga, ha) {
var ia = ga.p1, ja = { x: ga.p2.x - ia.x, y: ga.p2.y - ia.y, z: ga.p2.z - ia.z }, ka = ja.x * ja.x + ja.y * ja.y + ja.z * ja.z;
function la(ma) { if (E(ga.p1, ma) || E(ga.p2, ma) || ka < 1e-8) return false; var na = ((ma.x - ia.x) * ja.x + (ma.y - ia.y) * ja.y + (ma.z - ia.z) * ja.z) / ka; return na > 0 && na < 1 && E({ x: ia.x + na * ja.x, y: ia.y + na * ja.y, z: ia.z + na * ja.z }, ma); }
return C.some(function (ma) { return ma.id !== ga.id && (la(ma.p1) || la(ma.p2)); }) || D.some(la) || ha.some(la);
}
for (var J = 0; J < w.length; J++) {
var K = w[J], L = z.filter(function (ga) { return ga.id === K.id; })[0];
var M = [], N = [];
C.forEach(function (ga) { ["p1", "p2"].forEach(function (ha) { if (E(ga[ha], K)) M.push({ t: ga, ponta: ha }); }); });
D.forEach(function (ga) { if (E(ga, K)) N.push(ga); });
if (!M.length && !N.length) continue;
if (!L) return F("a boca " + K.id + " tem tubo ou peça ligada e não existe na geometria da ficha");
for (var O = 0; O < N.length; O++) {
var P = N[O], Q = C.some(function (ga) { return !M.some(function (ha) { return ha.t.id === ga.id; }) && (Math.hypot(ga.p1.x - P.x, ga.p1.y - P.y, ga.p1.z - P.z) <= 0.3 || Math.hypot(ga.p2.x - P.x, ga.p2.y - P.y, ga.p2.z - P.z) <= 0.3) && Math.hypot((ga.p1.x + ga.p2.x) / 2 - K.x, (ga.p1.z + ga.p2.z) / 2 - K.z) > h; });
if (Q) return { ok: false, erro: "a peça na boca tem tubo do outro lado; ajuste à mão", ops: [] };
}
var R = { x: L.x - K.x, y: L.y - K.y, z: L.z - K.z }; if (Math.hypot(R.x, R.y, R.z) < 1e-4) continue;
for (var S = 0; S < M.length; S++) {
var T = M[S], U = T.ponta === "p1" ? "p2" : "p1", V = m(T.t), W = H(V[U], V[T.ponta]);
if (I(T.t, e(t.conectoresDoEstado(x, r)).filter(function (ga) { return ga.famInst !== s; }))) return F("o tubo " + T.t.id + " tem ramal ou peça ligada no meio dele, que ficaria solta; refaça a ligação desta boca");
V[T.ponta] = { x: V[T.ponta].x + R.x, y: V[T.ponta].y + R.y, z: V[T.ponta].z + R.z };
if ((V[T.ponta].x - V[U].x) * (T.t[T.ponta].x - T.t[U].x) + (V[T.ponta].z - V[U].z) * (T.t[T.ponta].z - T.t[U].z) < 0) return F("o tubo " + T.t.id + " é curto demais e viraria ao contrário; refaça a ligação desta boca");
var X = H(V[U], V[T.ponta]), Y = W.x * X.x + W.y * X.y + W.z * X.z;
if (Y < 0.99985 && G(T.t, U)) return F("o tubo " + T.t.id + " está preso na outra ponta e sairia do eixo da conexão (" + (Math.acos(Math.min(1, Y)) * 180 / Math.PI).toFixed(1).replace(".", ",") + "°); refaça a ligação desta boca");
var Z = Math.hypot(T.t.p2.x - T.t.p1.x, T.t.p2.z - T.t.p1.z), _ = Math.hypot(V.p2.x - V.p1.x, V.p2.z - V.p1.z);
if (Z < 1e-3 && _ >= 1e-3) return F("o tubo vertical " + T.t.id + " ficaria inclinado");
if (/^(esgoto|pluvial)$/.test(V.sistema) && _ >= 1e-3 && Math.abs(V.p2.y - V.p1.y) / _ < 1) {
var $ = V[T.ponta], aa = V[U], ba = /saida/.test(K.id) && !/entrada/.test(K.id), ca = ba ? $.y - aa.y : aa.y - $.y;
var da = ca / _ * 100, ea = t.declMinDn ? t.declMinDn(V.sistema, V.dn) : 0;
if (da + 1e-6 < ea) return F("o tubo " + V.id + " (DN " + V.dn + ") ficaria com " + da.toFixed(2).replace(".", ",") + " % de declividade no sentido do fluxo, abaixo da mínima de " + String(ea).replace(".", ",") + " %");
}
var fa = t.opDoTrecho ? t.opDoTrecho(V) : null; if (!fa) { fa = { op: "trecho" }; Object.keys(V).forEach(function (ga) { if (ga !== "comprimento" && ga !== "uid") fa[ga] = V[ga]; }); }
A.push(fa); T.t[T.ponta] = V[T.ponta];
B.push({ trecho: V.id, boca: K.id, d: R });
}
N.forEach(function (ga) {
var ha = { op: "peca" }; Object.keys(ga).forEach(function (ia) { if (ia !== "uid") ha[ia] = ga[ia]; });
ha.x = ga.x + R.x; ha.y = ga.y + R.y; ha.z = ga.z + R.z; A.push(ha); ga.x = ha.x; ga.y = ha.y; ga.z = ha.z;
B.push({ peca: ga.id, boca: K.id, d: R });
});
}
return { ok: true, ops: A, movidos: B };
}
function o(q) {
if (e(q).length !== 1 || !a.BIM || !a.BIM.editarEstado) return null;
var r = String(q[0]).replace(/^edit:/, ""), s = null; try { s = a.BIM.editarEstado().estado; } catch (u) { return null; }
var t = k(s, r); if (!j(t)) return null;
return { nome: "Medidas da ficha", params: [
{ id: "hcf:info", rotulo: "Geometria", leitura: true, valor: "a de antes (projeto salvo): bocas e corpo antigos" },
{ id: "hcf:atualizar", rotulo: "Caixa", tipo: "botao", rotuloBotao: "Atualizar para as medidas da ficha", fn: function () {
var u; try { var v = a.BIM.editarEstado(); u = v && v.estado ? n(v.estado, a.BIM.familiaAvaliar, r) : { ok: false, erro: "o editor não está aberto" }; } catch (x) { u = { ok: false, erro: "falha ao ler o modelo (" + x.message + ")" }; }
var w = u.ok ? "Caixa atualizada para as medidas da ficha (" + u.movidos.length + " tubo(s) levados para as bocas novas). Ctrl+Z desfaz." : "Não atualizei: " + u.erro;
if (u.ok && a.BimPropsUI && a.BimPropsUI.despachar && !a.BimPropsUI.despachar(u.ops, "Atualizar caixa para a ficha")) w = "O editor recusou a atualização.";
try { if (a.BimShell && a.BimShell.status) a.BimShell.status(w); else if (a.alert) a.alert(w); } catch (x) {}
} }] };
}
var p = { FAM: g, SUF: i, ehLegada: j, atualizar: n, secaoPaleta: o };
a.HidCaixaFicha = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
