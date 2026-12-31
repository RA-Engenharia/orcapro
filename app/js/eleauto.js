/*RA:464aec97f2f55f0aeac3282ea123308f:c041370c94c156d0215e92316984ce3d*/
(function (a) {
"use strict";
function b(K, L) { if (a[K]) return a[K]; if (typeof require === "function") { try { return require(L); } catch (M) {} } return null; }
function c() { return b("EleRegras", "./eleregras.js"); }
function d() { return b("EsqAuto", "./esqauto.js"); }
function e() { return b("EsqRegras", "./esqregras.js"); }
function f() { return b("BimVaoArr", "./bimvaoarr.js"); }
function g() { return b("EleMobiliario", "./elemobiliario.js"); }
function h(K) { return Array.isArray(K) ? K : []; }
function i(K, L) { var M = Number(K); return K != null && K !== "" && isFinite(M) ? M : L; }
function j(K) { return K == null ? "" : String(K); }
function k(K) { return Math.round(K * 10000) / 10000; }
function l(K) { return (Math.round(K * 100) / 100).toFixed(2).replace(".", ","); }
function m(K, L) { return K[0] * L[0] + K[1] * L[1]; }
function n(K, L) { return [K[0] - L[0], K[1] - L[1]]; }
function o(K, L, M) { return [K[0] + L[0] * M, K[1] + L[1] * M]; }
function p(K, L) { var M = n(K, L); return Math.sqrt(m(M, M)); }
function q(K, L, M) { var N = n(M, L), O = m(N, N), P = O > 0 ? Math.max(0, Math.min(1, m(n(K, L), N) / O)) : 0; return p(K, o(L, N, P)); }
function r(K, L, M) { if (M(K, L)) return 0; var N = Infinity; for (var O = 0; O < L.length; O++) N = Math.min(N, q(K, L[O], L[(O + 1) % L.length])); return N; }
function s(K, L, M) { return Math.max(L, Math.min(M, K)); }
function t(K) { var L = i(K.rotY, 0); return [Math.sin(L), Math.cos(L)]; }
function u(K, L, M) { var N = i(K.rotY, 0), O = Math.cos(N), P = Math.sin(N); return [i(K.x, 0) + L * O + M * P, i(K.z, 0) - L * P + M * O]; }
var v = /^ele[ltie]-/;
function w(K, L) {
var M = [];
h(K && K.familias).forEach(function (da) {
if (!da || da.id == null) return;
var ea = String(da.famId || ""), fa = /^ra-(tomada|interruptor|luminaria)/.test(ea);
if (!fa && typeof L === "function") { try { var ga = L(da.famId, da.tipoId, da.inst), ha = ga && ga.mep && ga.mep.peca; fa = ha === "tomada" || ha === "interruptor" || ha === "luminaria" || /^ra-(tomada|interruptor|luminaria)/.test(String((ga && ga.famBase) || "")); } catch (ia) { fa = false; } }
if (fa) M.push({ x: i(da.x, 0), y: i(da.y, 0), z: i(da.z, 0) });
});
var N = d(), O = c(), P = N.leitura(K, L, { pavimentosPor: "ambientes", pontosEle: M }), Q = N.dentro;
var R = {}; h(K && K.familias).forEach(function (da) { if (da && da.id != null) R[String(da.id)] = da; });
function S(da) { try { return typeof L === "function" ? L(da.famId, da.tipoId, da.inst) : null; } catch (ea) { return null; } }
var T = {}; h(K && K.forros).forEach(function (da) { if (da && da.ambienteId != null) T[String(da.ambienteId)] = true; });
P.ambientes.forEach(function (da) {
da.cls = O.classificar(da.nome);
var ea = da.pts, fa = 0, ga = null;
for (var ha = 0; ha < ea.length; ha++) { var ia = ea[(ha + 1) % ea.length], ja = p(ea[ha], ia); fa += ja; if (!ga || ja > ga.l) ga = { l: ja, u: [(ia[0] - ea[ha][0]) / (ja || 1), (ia[1] - ea[ha][1]) / (ja || 1)] }; }
da.perimetro = k(fa);
var ka = ga ? ga.u : [1, 0], la = [-ka[1], ka[0]], ma = Infinity, na = -Infinity, oa = Infinity, pa = -Infinity;
ea.forEach(function (ua) { var va = m(ua, ka), wa = m(ua, la); ma = Math.min(ma, va); na = Math.max(na, va); oa = Math.min(oa, wa); pa = Math.max(pa, wa); });
da.quadro = { u: ka, v: la, s0: ma, s1: na, t0: oa, t1: pa };
var qa = na - ma, ra = pa - oa, sa = Math.max(qa, ra), ta = Math.max(0.01, Math.min(qa, ra));
da.comprimento = k(sa);
da.alongado = da.tipo.id === "circulacao" || da.tipo.id === "escada" || sa / ta >= O.CRITERIOS.alongado.valor - 1e-9;
da.forro = !!T[da.id];
da._paredes = da.trechos.map(function (ua) { return P.porParede[ua.paredeId]; }).filter(Boolean);
if (!(da.pe > 1.5)) da.pe = 2.6;
});
var U = {}; h(P.vaos).forEach(function (da) { U[String(da.id)] = 1; });
h(K && K.familias).forEach(function (da) {
if (!da || da.id == null || !da.host || U[String(da.id)] || (da.faseDemolida && da.faseDemolida !== "Nenhum")) return;
var ea = P.porParede[String(da.host.id)]; if (!ea) return;
var fa = null; try { fa = typeof L === "function" ? L(da.famId, da.tipoId, da.inst) : null; } catch (ka) { fa = null; }
var ga = fa && fa.abertura; if (!(ga && i(ga.largura, 0) > 0.3 && i(ga.altura, 0) > 0.3)) return;
var ha = i(ga.largura, 0), ia = i(ga.altura, 0), ja = i(ga.peitoril, 0);
P.vaos.push({ id: String(da.id), tipo: "vao", famId: j(da.famId), tipoId: j(da.tipoId), parede: String(da.host.id), t: i(da.host.t, 0), largura: k(ha), altura: k(ia), peitoril: k(ja), topo: k(ja + ia), folha: k(ha),
abreFora: false, maoDireita: false, correr: false, pav: ea.pav, auto: false, fixo: !!da.fixo, abre: 0, abreIncerto: true, abreInfo: "vão sem esquadria" });
});
function V(da, ea) { for (var fa = 0; fa < P.ambientes.length; fa++) { var ga = P.ambientes[fa]; if (ga.pav === ea && Q(da, ga.pts)) return ga.id; } return null; }
function W(da) { var ea = 0; h(P.pavimentos).forEach(function (fa, ga) { if (da >= fa.cota - 0.3) ea = ga; }); return ea; }
P.ambDe = V; P.pavDe = W;
P.pontos = []; P.caixas = []; P.aparelhos = []; P.chuveirosIndef = []; P.fixos = []; P.boxes = []; P.chuveiros = []; P.pias = []; P.lavatorios = []; P.bancadas = []; P.bacias = []; P.banheiras = []; P.camas = [];
var X = {}; P.moveis.forEach(function (da) { X[da.id] = da; });
h(K && K.familias).forEach(function (da) {
if (!da || da.id == null) return;
var ea = S(da), fa = (ea && ea.valores) || {}, ga = da.inst || {}, ha = String((ea && ea.famBase) || da.famId || ""), ia = String(da.id);
var ja = ea && ea.mep && ea.mep.peca ? ea.mep.peca : (/^ra-tomada/.test(ha) ? "tomada" : /^ra-interruptor/.test(ha) ? "interruptor" : /^ra-luminaria/.test(ha) ? "luminaria" : null);
var ka = i(da.y, 0), la = W(ka);
if (ja === "tomada" || ja === "interruptor" || ja === "luminaria") {
var ma = i(ga.Altura_montagem, i(fa.Altura_montagem, ja === "luminaria" ? 2.6 : 0.3));
var na = [i(da.x, 0), i(da.z, 0)], oa = t(da), pa = ja === "luminaria" ? V(na, la) : (V(o(na, oa, 0.08), la) || V(na, la) || V(o(na, oa, -0.08), la));
if (pa && ja !== "luminaria") { var qa = P.ambientes.filter(function (Ha) { return Ha.id === pa; })[0]; if (qa && ka + ma > i(qa.base, 0) + i(qa.pe, 3) + 0.3) pa = null; }
P.pontos.push({ id: ia, kind: ja, famId: ha, tipoId: j(da.tipoId), x: na[0], z: na[1], p: na, y: ka, h: ma, rotY: i(da.rotY, 0), dir: oa, amb: pa, pav: la, auto: v.test(ia), corrente: i(fa.Corrente_A, 10), fixo: !!da.fixo, sanca: O.FITA.test(ha) ? j(ga.Sanca) : "" });
return;
}
var ra = X[ia];
var sa = ka - i((h(P.pavimentos)[la] || {}).cota, 0);
var ta = ea && ea.caixa, ua = sa + (ta && isFinite(ta.y0) ? ta.y0 : 0), va = sa + (ta && isFinite(ta.y1) ? ta.y1 : 2.2);
var wa = null;
if (ra && O.BANCADA.test(ha)) {
wa = sa + i(fa.Altura, i(fa.Altura_borda, ta && isFinite(ta.y1) ? Math.min(ta.y1, 1.0) : 0.9));
P.bancadas.push({ id: ia, famId: ha, nome: ra.nome, pts: ra.pts, topo: wa, pav: ra.pav });
}
if (ra && O.FIXO.test(ha)) P.fixos.push({ id: ia, famId: ha, nome: ra.nome, pts: ra.pts, y0: ua, y1: wa != null ? Math.min(va, wa) : va, pav: ra.pav });
if (ra && O.BOX.test(ha)) P.boxes.push({ id: ia, pts: ra.pts, pav: ra.pav });
if (O.BACIA.test(ha)) P.bacias.push({ id: ia, p: o([i(da.x, 0), i(da.z, 0)], t(da), 0.2), pav: la });
if (O.BANHEIRA.test(ha)) P.banheiras.push({ id: ia, p: [i(da.x, 0), i(da.z, 0)], pav: la });
if (O.CAMA.test(ha)) P.camas.push({ id: ia, p: [i(da.x, 0), i(da.z, 0)], pav: la });
if (O.CHUVEIRO.test(ha)) P.chuveiros.push({ id: ia, f: da, p: [i(da.x, 0), i(da.z, 0)], dir: t(da), pav: la });
if (O.PIA.test(ha) && !(ha === "ra-coz-inferior" && fa.Com_cuba === false)) {
var xa = i(fa.Comprimento, 0), ya = ha === "ra-coz-inferior" ? (fa.Com_cooktop ? -xa / 2 + Math.min(0.55, xa * 0.3) : 0) : 0;
var za = ha === "ra-coz-inferior" ? i(fa.Profundidade, 0.6) / 2 : 0;
P.pias.push({ id: ia, p: u(da, ya, za), pav: la, estimada: ha !== "hid-pia-cozinha" });
}
if (O.LAVATORIO.test(ha)) {
var Aa = ta && isFinite(ta.z0) ? ta.z0 : 0, Ba = i(fa.Comprimento, 0) / 4, Ca = Math.round(i(fa.Cubas, 1)) >= 2 && Ba > 0 ? [-Ba, Ba] : [0];
var Da = O.BANCADA.test(ha) && /bancada/.test(ha), Ea = ra && ra.pts.length ? ra.pts.reduce(function (Ha, Ia) { return [Ha[0] + Ia[0] / ra.pts.length, Ha[1] + Ia[1] / ra.pts.length]; }, [0, 0]) : u(da, 0, 0.2);
var Fa = Da || !ra ? 0.22 : Math.min(0.30, ra.pts.reduce(function (Ha, Ia) { return Math.max(Ha, Math.abs(m(n(Ia, Ea), [Math.cos(i(da.rotY, 0)), -Math.sin(i(da.rotY, 0))]))); }, 0));
P.lavatorios.push({ id: ia, cubas: Ca.map(function (Ha) { return { p: Da ? u(da, Ha, i(fa.Profundidade, 0.5) / 2) : Ea, r: Fa }; }), nome: ra ? ra.nome : j(ea && ea.nome), p: u(da, 0, ta && isFinite(ta.z0) && ta.z0 < -0.05 ? 0 : 0.2), costas: u(da, 0, Aa), torneiras: Ca.map(function (Ha) { return u(da, Ha, Aa); }), pav: la });
}
var Ga = O.aparelhosDe(ha, fa, ga);
Ga.forEach(function (Ha) {
var Ia = Ha.lateral || 0, Ja = Ha.posLocal === "cooktop" ? u(da, i(fa.Comprimento, 0) / 2 - Math.min(0.55, i(fa.Comprimento, 0) * 0.25), 0) : u(da, Ia, 0);
P.aparelhos.push({ chave: ia + (Ha.sufixo ? "-" + Ha.sufixo : ""), id: ia, def: Ha, irmaos: Ga.length, f: da, va: fa, p: Ja, dir: t(da), pav: la, amb: V(o(Ja, t(da), 0.3), la) || V(Ja, la), pts: ra ? ra.pts : null });
});
if (O.chuveiroIndefinido(ha, ga)) P.chuveirosIndef.push({ id: ia, p: [i(da.x, 0), i(da.z, 0)], pav: la, amb: V(o([i(da.x, 0), i(da.z, 0)], t(da), 0.3), la) });
});
P.pias.forEach(function (da) { da.semBancada = !P.bancadas.some(function (ea) { return ea.pav === da.pav && Q(da.p, ea.pts); }); });
P.condensadorasSemPonto = [];
var Y = P.aparelhos.filter(function (da) { return da.def.id === "ar_condicionado"; });
P.aparelhos = P.aparelhos.filter(function (da) {
if (da.def.id !== "ar_condensadora") return true;
var ea = Y.filter(function (fa) { return fa.pav === da.pav && p(fa.p, da.p) <= 15; })[0];
if (ea) P.condensadorasSemPonto.push({ id: da.id, evaporadora: ea.id });
return !ea;
});
var Z = (K && K.instalacoes) || {};
P.pontasTubo = [];
h(Z.trechos).forEach(function (da) {
if (!da || da.sistema === "eletrica" || !da.p1 || !da.p2) return;
[da.p1, da.p2].forEach(function (ea) { P.pontasTubo.push({ id: String(da.id), sistema: da.sistema, p: [i(ea.x, 0), i(ea.z, 0)], y: i(ea.y, 0) }); });
});
h(Z.pecas).forEach(function (da) {
if (!da || !/^caixa_/.test(String(da.peca)) || (da.sistema && da.sistema !== "eletrica")) return;
P.caixas.push({ id: String(da.id), peca: da.peca, p: [i(da.x, 0), i(da.z, 0)], y: i(da.y, 0), h: i(da.alturaPiso, null), rotY: i(da.rotY, 0), dir: [Math.sin(i(da.rotY, 0)), Math.cos(i(da.rotY, 0))], pav: W(i(da.y, 0) - 0.5), auto: v.test(String(da.id)) });
});
var _ = {}; P.caixas.forEach(function (da) { _[da.id] = 1; });
var $ = O.pontoDaSanca(P.pontos.filter(function (da) { return da.sanca; }), function (da) { return !!_[da + "-cx"]; });
P.ladosSanca = {}; Object.keys($.dono).forEach(function (da) { if ($.dono[da] !== da) P.ladosSanca[da] = $.dono[da]; });
P.caixasLadoSanca = [];
P.pontos = P.pontos.filter(function (da) {
if ($.lados[da.id]) da.fitas = $.lados[da.id];
if (!P.ladosSanca[da.id]) return true;
P.caixas.forEach(function (ea) { if (/^lig-/.test(ea.id) && /octogonal/.test(String(ea.peca)) && p(da.p, ea.p) <= 0.10 && Math.abs(da.y + da.h - ea.y) <= 0.12) { ea.ladoSanca = da.sanca; P.caixasLadoSanca.push({ id: ea.id, sanca: da.sanca, amb: da.amb }); } });
return false;
});
var aa = [];
P.caixas.forEach(function (da, ea) {
da.dono = null;
P.pontos.forEach(function (fa, ga) { var ha = p(fa.p, da.p); if (ha <= 0.10 && Math.abs(fa.y + fa.h - da.y) <= 0.12) aa.push({ ic: ea, ip: ga, d: ha + Math.abs(fa.y + fa.h - da.y) }); });
da.amb = P.ambDe(o(da.p, da.dir, 0.1), da.pav) || P.ambDe(da.p, da.pav);
});
aa.sort(function (da, ea) { return da.d - ea.d || da.ic - ea.ic; }).forEach(function (da) {
var ea = P.caixas[da.ic], fa = P.pontos[da.ip];
if (ea.dono || fa.caixa) return;
ea.dono = fa.id; fa.caixa = ea.id;
});
P.chuveiros.forEach(function (da) {
if (P.boxes.some(function (ja) { return ja.pav === da.pav && r(da.p, ja.pts, Q) < 0.5; })) return;
var ea = O.CRITERIOS.raioVolume1.valor, fa = o(da.p, da.dir, O.CRITERIOS.saidaChuveiro.valor), ga = [];
for (var ha = 0; ha < 16; ha++) { var ia = Math.PI * 2 * ha / 16; ga.push([fa[0] + ea / Math.cos(Math.PI / 16) * Math.cos(ia), fa[1] + ea / Math.cos(Math.PI / 16) * Math.sin(ia)]); }
P.boxes.push({ id: da.id, pts: ga, pav: da.pav, estimado: true });
});
P.boxes.forEach(function (da) { var ea = da.pts.reduce(function (fa, ga) { return [fa[0] + ga[0] / da.pts.length, fa[1] + ga[1] / da.pts.length]; }, [0, 0]); da.amb = V(ea, da.pav); });
function ba(da, ea) { return da.filter(function (fa) { return fa.pav === ea.pav && (fa.amb || V(fa.p, fa.pav)) === ea.id; }).length; }
P.chuveiros.forEach(function (da) { da.amb = V(o(da.p, da.dir, 0.3), da.pav) || V(da.p, da.pav); });
P.lavatorios.forEach(function (da) { da.amb = V(da.p, da.pav); });
var ca = e();
P.ambientes.forEach(function (da) {
var ea = { grupo: da.cls.grupo, area: da.area, chuveiros: ba(P.chuveiros, da) + (ba(P.chuveiros, da) ? 0 : P.boxes.filter(function (ka) { return ka.amb === da.id && !ka.estimado; }).length), banheiras: ba(P.banheiras, da), bacias: ba(P.bacias, da), lavatorios: ba(P.lavatorios, da), camas: ba(P.camas, da) };
if (ea.banheiras && !ba(P.chuveiros, da)) ea.chuveiros = 0;
da.temBanho = ea.chuveiros + ea.banheiras > 0;
var fa = O.usoPelasPecas(ea); da.banhoIntegrado = !!fa.integrado; da.usoPecas = fa.id || fa.integrado ? fa.motivo : "";
if (!fa.id) return;
var ga = ca && ca.porId ? ca.porId(fa.id) : null;
da.clsNome = da.cls; da.cls = O.classeDe(fa.id, fa.motivo);
if (ga) da.tipo = { id: ga.id, rotulo: ga.rotulo, classe: ga.classe, casou: true, termo: fa.motivo, def: ga };
var ha = da.quadro, ia = Math.max(ha.s1 - ha.s0, ha.t1 - ha.t0), ja = Math.max(0.01, Math.min(ha.s1 - ha.s0, ha.t1 - ha.t0)); da.alongado = ia / ja >= O.CRITERIOS.alongado.valor - 1e-9;
});
return P;
}
function x(K, L, M, N, O) {
var P = d(), Q = f(), R = [], S = O.folgaCanto.valor;
N.trechos.forEach(function (T, U) {
var V = K.porParede[T.paredeId]; if (!V) return;
var W = Q ? Q.referencias(L, M, T.paredeId) : null, X = W ? W.livres.map(function ($) { return [$.a, $.b]; }) : [[T.t0, T.t1]];
var Y = P.eixoN(V.rotY), Z = [Y[0] * T.lado, Y[1] * T.lado], _ = Math.atan2(Z[0], Z[1]);
X.forEach(function ($) {
var aa = Math.max($[0], T.t0) + S, ba = Math.min($[1], T.t1) - S; if (ba - aa < 0.02) return;
var ca = Math.max(1, Math.round((ba - aa) / 0.1));
for (var da = 0; da <= ca; da++) {
var ea = aa + (ba - aa) * da / ca, fa = P.ptParede(V, ea, T.lado * V.espessura / 2);
R.push({ tr: T, kt: U, w: V, t: k(ea), P: fa, dir: Z, rotY: k(_), s: y(N.pts, fa) });
}
});
});
return R;
}
function y(K, L) {
var M = null, N = 0;
for (var O = 0; O < K.length; O++) {
var P = K[O], Q = K[(O + 1) % K.length], R = n(Q, P), S = Math.sqrt(m(R, R)), T = S > 0 ? s(m(n(L, P), R) / (S * S), 0, 1) : 0, U = p(L, o(P, R, T));
if (!M || U < M.d) M = { d: U, s: N + T * S };
N += S;
}
return M ? M.s : 0;
}
function z(K, L, M, N, O) {
O = O || {};
var P = d(), Q = P.dentro, R = M.w, S = L.folgaVao.valor, T;
var U = K.ambDe ? K.ambDe(o(M.P, M.dir, 0.08), M.pav) : null;
for (T = 0; T < K.vaos.length; T++) {
var V = K.vaos[T]; if (!R || V.parede !== R.id) continue;
if (Math.abs(M.t - V.t) < V.largura / 2 + S + 0.0375 && N >= V.peitoril - S - 1e-6 && N <= V.peitoril + V.altura + S + 1e-6) return "no vão " + (V.tipo === "porta" ? "da porta " : (V.tipo === "vao" ? "livre " : "da janela ")) + V.id;
}
for (T = 0; T < K.vaos.length; T++) {
var W = K.vaos[T]; if (W.tipo !== "porta" || W.correr || W.pav !== M.pav) continue;
var X = K.porParede[W.parede]; if (!X) continue;
var Y = P.eixoU(X.rotY), Z = P.eixoN(X.rotY), _ = W.maoDireita ? 1 : -1, $ = W.abreFora ? 1 : -1;
var aa = P.ptParede(X, W.t + _ * W.folha / 2, $ * X.espessura / 2), ba = [-_ * Y[0], -_ * Y[1]], ca = [$ * Z[0], $ * Z[1]];
var da = U && K.ambDe ? K.ambDe(o(o(aa, ca, W.folha / 2), ba, W.folha / 2), W.pav) : null;
if (U && da && da !== U) continue;
var ea = n(M.P, aa), fa = m(ea, ba), ga = m(ea, ca);
if (fa >= -L.atrasPorta.valor && fa <= 0.02 && ga >= -0.02 && ga <= W.folha + 0.05) return "atrás da folha aberta da porta " + W.id;
if (fa > 0.02 && ga > 0.02 && fa * fa + ga * ga <= W.folha * W.folha) return "na varredura da porta " + W.id;
}
var ha = o(M.P, M.dir, 0.08);
for (T = 0; T < K.fixos.length; T++) {
var ia = K.fixos[T]; if (ia.pav !== M.pav || ia.id === O.exceto) continue;
if (Q(ha, ia.pts) && N >= ia.y0 - 0.06 && N <= ia.y1 + 0.06) return "atrás de " + (ia.nome || ia.id);
}
for (T = 0; T < h(K.lavatorios).length; T++) {
var ja = K.lavatorios[T]; if (O.semTorneira || ja.pav !== M.pav || ja.id === O.exceto || (U && ja.amb && ja.amb !== U)) continue;
var ka = h(ja.torneiras).reduce(function (pa, qa) { return Math.min(pa, p(M.P, qa)); }, Infinity);
if (N < L.alturaTugBanheiro.valor - 0.30 + 1e-6 && ka < L.baixaLavatorio.valor - 1e-6) return "baixa (" + l(N) + " m) junto do lavatório " + (ja.nome || ja.id);
if (ka < L.afastTorneira.valor - 1e-6 || h(ja.cubas).some(function (pa) { return p(M.P, pa.p) < pa.r + L.afastCuba.valor - 1e-6; })) return "junto da torneira do lavatório " + (ja.nome || ja.id);
}
for (T = 0; T < h(K.pontasTubo).length; T++) {
var la = K.pontasTubo[T];
if (Math.abs(la.y - N) < 0.15 && p(M.P, la.p) < 0.15) return "junto da ponta do tubo " + la.id + " (" + la.sistema + ")";
}
if (!O.semBox) for (T = 0; T < K.boxes.length; T++) {
var ma = K.boxes[T]; if (ma.pav !== M.pav || (U && ma.amb && ma.amb !== U)) continue;
if (r(M.P, ma.pts, Q) < L.afastBox.valor - 1e-6) return "a menos de " + l(L.afastBox.valor) + " m do box";
}
var na = K.pontos.map(function (pa) { return { id: pa.id, P: pa.p, y: pa.kind === "luminaria" ? null : pa.h, pav: pa.pav, dir: pa.dir }; }).concat(h(O.novos));
for (T = 0; T < na.length; T++) {
var oa = na[T]; if (oa.y == null || oa.pav !== M.pav || oa.id === O.ignorar || (oa.dir && m(oa.dir, M.dir) < 0.5)) continue;
if (p(oa.P, M.P) < L.entrePontos.valor - 1e-6 && Math.abs(oa.y - N) < 0.15) return "colado no ponto " + oa.id;
}
return null;
}
function A(K, L) {
var M = K.trechos.filter(function (Q) { return Q.paredeId === L.paredeId && Q.lado === L.lado; }).sort(function (Q, R) { return Q.t0 - R.t0; });
var N = L.t0, O = L.t1, P = true;
while (P) { P = false; M.forEach(function (Q) { if (Q.t1 >= N - 0.03 && Q.t0 < N - 1e-6) { N = Q.t0; P = true; } if (Q.t0 <= O + 0.03 && Q.t1 > O + 1e-6) { O = Q.t1; P = true; } }); }
return { paredeId: L.paredeId, lado: L.lado, t0: N, t1: O, vizinho: L.vizinho };
}
function B(K, L) {
var M = K.pts, N = [], O = 0;
for (var P = 0; P < M.length; P++) {
var Q = M[P], R = M[(P + 1) % M.length], S = p(Q, R), T = O; O += S; if (S < 0.3) continue;
var U = [(Q[0] + R[0]) / 2, (Q[1] + R[1]) / 2];
var V = Math.min(0.3, S / 3) / S, W = o(Q, n(R, Q), V), X = o(R, n(Q, R), V);
if (!K.trechos.length || !L.some(function (Z) { return q(Z.P, W, X) < 0.2; })) { var Y = [Q, R, U]; Y.s0 = T; Y.s1 = T + S; N.push(Y); }
}
return N;
}
function C(K, L) {
var M = d();
return !K.trechos.some(function (N) {
var O = null; h(K._paredes).some(function (U) { if (U.id === N.paredeId) { O = U; return true; } return false; });
if (!O) return false;
var P = M.eixoU(O.rotY), Q = M.eixoN(O.rotY), R = n(L, [O.cx, O.cz]), S = m(R, P), T = m(R, Q);
return S >= N.t0 - 0.05 && S <= N.t1 + 0.05 && Math.abs(T) <= O.espessura / 2 + 0.05;
});
}
function D(K, L, M) {
L = L.slice().sort(function (R, S) { return R - S; }); if (L.length < 2) return 0;
function N(R, S) { var T = 0; h(M).forEach(function (U) { T += Math.max(0, Math.min(S, U.s1) - Math.max(R, U.s0)); }); return T; }
var O = 0;
for (var P = 0; P < L.length; P++) {
var Q = P + 1 < L.length ? (L[P + 1] - L[P]) - N(L[P], L[P + 1]) : (K - L[P]) - N(L[P], K) + L[0] - N(0, L[0]);
O = Math.max(O, Q);
}
return O;
}
function E(K, L) {
if (!L) return false;
if (/^elecp-/.test(String(L.id))) return false;
var M = L.peca != null && L.kind == null;
if (K.tom.ligacao === "direta") return M;
if (M) return true;
return i(L.corrente, 10) >= (K.tom.tipoId === "t20" ? 20 : 10) - 1e-9;
}
function F(K, L, M) {
var N = b("BimInst", "./biminst.js"), O = h(K && K.instalacoes && K.instalacoes.trechos).filter(function (R) { return R && R.sistema === "agua_quente"; }), P = null;
if (!O.length || !N || !N.conectoresDe) return false;
try { P = typeof L === "function" ? L(M.famId, M.tipoId, M.inst || {}) : null; } catch (R) { P = null; }
function Q(R, S) { return !!R && Math.abs(i(R.x, 0) - S.x) <= 0.1 && Math.abs(i(R.y, 0) - S.y) <= 0.1 && Math.abs(i(R.z, 0) - S.z) <= 0.1; }
return h(N.conectoresDe(P, M)).some(function (R) { return R.sistema === "agua_quente" && O.some(function (S) { return Q(S.p1, R) || Q(S.p2, R); }); });
}
function G(K, L) {
var M = K[1] - K[0], N = K[3] - K[2], O = [], P = Math.max(1, Math.round(Math.sqrt(L * M / Math.max(0.1, N)))), Q = Math.max(1, Math.ceil(L / P));
if (P > L) P = L;
for (var R = 0; R < Q; R++) { var S = Math.min(P, L - O.length); for (var T = 0; T < S; T++) O.push([K[0] + (T + 0.5) * M / S, K[2] + (R + 0.5) * N / Q]); }
return O;
}
function H(K, L, M) {
var N = K.quadro, O = N.s1 - N.s0, P = N.t1 - N.t0, Q = [], R;
function S(na) { return [N.u[0] * na[0] + N.v[0] * na[1], N.u[1] * na[0] + N.v[1] * na[1]]; }
if (K.alongado) {
var T = O >= P;
for (R = 0; R < L; R++) { var U = (R + 0.5) / L; Q.push(T ? [N.s0 + U * O, (N.t0 + N.t1) / 2] : [(N.s0 + N.s1) / 2, N.t0 + U * P]); }
} else {
var V = Math.max(1, Math.round(Math.sqrt(L * O / Math.max(0.1, P)))), W = Math.max(1, Math.ceil(L / V));
for (var X = 0; X < W; X++) for (var Y = 0; Y < V; Y++) if (Q.length < L) Q.push([N.s0 + (Y + 0.5) * O / V, N.t0 + (X + 0.5) * P / W]);
}
var Z = Q.map(S).filter(function (na) { return M(na, K.pts); });
if (Z.length >= L || L < 2) return Z;
var _ = Math.max(0.15, Math.sqrt(Math.max(1, i(K.area, 0))) / 30), $ = [];
for (var aa = N.s0 + _ / 2; aa < N.s1; aa += _) for (var ba = N.t0 + _ / 2; ba < N.t1; ba += _) { var ca = S([aa, ba]); if (M(ca, K.pts)) $.push([aa, ba, ca]); }
function da(na) { return $.reduce(function (oa, pa) { return Math.max(oa, na.reduce(function (qa, ra) { return Math.min(qa, p(pa[2], ra)); }, Infinity)); }, 0); }
var ea = K.pts.map(function (na) { return [m(na, N.u), m(na, N.v)]; }), fa = ea.every(function (na, oa) { var pa = ea[(oa + 1) % ea.length]; return Math.abs(na[0] - pa[0]) < 0.03 || Math.abs(na[1] - pa[1]) < 0.03; });
var ga = [];
if (fa) [0, 1].forEach(function (na) {
function oa(Ca) { return ea.map(function (Da) { return Da[Ca]; }).sort(function (Da, Ea) { return Da - Ea; }).filter(function (Da, Ea, Fa) { return !Ea || Da - Fa[Ea - 1] > 0.03; }); }
var pa = oa(na), qa = oa(1 - na), ra = [];
for (var sa = 0; sa + 1 < pa.length; sa++) {
var ta = null, ua = (pa[sa] + pa[sa + 1]) / 2;
for (var va = 0; va < qa.length; va++) {
var wa = va + 1 < qa.length ? (qa[va] + qa[va + 1]) / 2 : null, xa = wa != null && M(S(na ? [wa, ua] : [ua, wa]), K.pts);
if (xa && ta == null) ta = qa[va];
if (!xa && ta != null) {
var ya = null; ra.forEach(function (Ca) { if (Math.abs(Ca[1] - pa[sa]) < 1e-6 && Math.abs(Ca[2] - ta) < 0.03 && Math.abs(Ca[3] - qa[va]) < 0.03) ya = Ca; });
if (ya) ya[1] = pa[sa + 1]; else ra.push([pa[sa], pa[sa + 1], ta, qa[va]]);
ta = null;
}
}
}
var za = ra.reduce(function (Ca, Da) { return Ca + (Da[1] - Da[0]) * (Da[3] - Da[2]); }, 0); if (!(za > 0)) return;
ra.forEach(function (Ca) { Ca.q = L * (Ca[1] - Ca[0]) * (Ca[3] - Ca[2]) / za; Ca.n = Math.floor(Ca.q + 1e-9); });
var Aa = L - ra.reduce(function (Ca, Da) { return Ca + Da.n; }, 0);
ra.slice().sort(function (Ca, Da) { return (Da.q - Da.n) - (Ca.q - Ca.n); }).slice(0, Aa).forEach(function (Ca) { Ca.n++; });
var Ba = []; ra.forEach(function (Ca) { if (Ca.n) G(na ? [Ca[2], Ca[3], Ca[0], Ca[1]] : Ca, Ca.n).forEach(function (Da) { Ba.push(S(Da)); }); });
if (Ba.length === L && Ba.every(function (Ca) { return M(Ca, K.pts); })) ga.push(Ba);
});
if (!ga.length && $.length >= L) {
var ha = [$.slice().sort(function (na, oa) { return p(na[2], [K.cx, K.cz]) - p(oa[2], [K.cx, K.cz]); })[0][2]];
while (ha.length < L) { var ia = null, ja = -1; $.forEach(function (na) { var oa = ha.reduce(function (pa, qa) { return Math.min(pa, p(na[2], qa)); }, Infinity); if (oa > ja) { ja = oa; ia = na[2]; } }); ha.push(ia); }
for (var ka = 0; ka < 25; ka++) {
var la = ha.map(function () { return [0, 0, 0]; });
$.forEach(function (na) { var oa = 0, pa = Infinity; ha.forEach(function (qa, ra) { var sa = p(na[2], qa); if (sa < pa) { pa = sa; oa = ra; } }); la[oa][0] += na[2][0]; la[oa][1] += na[2][1]; la[oa][2]++; });
ha = la.map(function (na, oa) { var pa = na[2] ? [na[0] / na[2], na[1] / na[2]] : ha[oa]; return M(pa, K.pts) ? pa : $.slice().sort(function (qa, ra) { return p(qa[2], pa) - p(ra[2], pa); })[0][2]; });
}
ga.push(ha);
}
if (!ga.length) return Z;
var ma = ga.map(function (na) { return { L: na, d: da(na) }; }).sort(function (na, oa) { return na.d - oa.d; })[0];
if (fa) [0, 1].forEach(function (na) {
var oa = ma.L.map(function (sa) { return [m(sa, N.u), m(sa, N.v)]; }), pa = oa.slice().sort(function (sa, ta) { return sa[na] - ta[na]; }), qa = [];
pa.forEach(function (sa, ta) { if (qa.length && sa[na] - qa[qa.length - 1][0][na] <= 0.45) qa[qa.length - 1].push(sa); else qa.push([sa]); });
qa.forEach(function (sa) { var ta = sa.reduce(function (ua, va) { return ua + va[na]; }, 0) / sa.length; sa.forEach(function (ua) { ua[na] = ta; }); });
var ra = oa.map(S); if (ra.every(function (sa) { return M(sa, K.pts); }) && da(ra) <= ma.d + 0.20) ma.L = ra;
});
return ma.L;
}
function I(K) {
K = K || {};
var L = c(), M = d(), N = e(), O = K.estado, P = K.avaliarFam, Q = L.criterios(K.criterios), R = w(O, P), S = M.dentro;
var T = b("EleTracado", "./eletracado.js"), U = T && T.tetos && O ? T.tetos(O) : null, V = {};
Q.mobiliario = !(K.criterios && (K.criterios.mobiliario === false || K.criterios.mobiliario === 0));
var W = [], X = [], Y = [], Z = [], _ = [], $ = {}, aa = [];
var ba = !(K.criterios && (K.criterios.luzExterna === false || K.criterios.luzExterna === 0)), ca = {};
var da = !(K.criterios && (K.criterios.fitaSanca === false || K.criterios.fitaSanca === 0)), ea = {};
if (!(K.criterios && (K.criterios.chuveiroTodos === false || K.criterios.chuveiroTodos === 0))) {
var fa = L.APARELHOS.filter(function (ta) { return ta.id === "chuveiro_220"; })[0], ga = {};
R.aparelhos.forEach(function (ta) { ga[ta.id] = 1; });
var ha = [];
R.chuveiros.forEach(function (ta) {
if (ga[ta.id] || !fa) return;
if (F(O, P, ta.f)) { ha.push(ta.id); return; }
W.push({ op: "instancia", id: ta.id, inst: { Eletrico: true } });
var ua = [i(ta.f.x, 0), i(ta.f.z, 0)];
R.aparelhos.push({ chave: ta.id, id: ta.id, def: fa, irmaos: 1, f: ta.f, va: {}, p: ua, dir: ta.dir, pav: ta.pav, amb: R.ambDe(o(ua, ta.dir, 0.3), ta.pav) || R.ambDe(ua, ta.pav), pts: null, porOpcao: true });
});
if (ha.length) Y.push((ha.length > 1 ? ha.length + " chuveiros recebem" : "O chuveiro " + ha[0] + " recebe") + " água quente do aquecedor: não " + (ha.length > 1 ? "viraram elétricos nem ganharam" : "virou elétrico nem ganhou") + " ponto de 220 V" + (ha.length > 1 ? " (" + ha.join(", ") + ")" : "") + ".");
R.chuveirosIndef = R.chuveirosIndef.filter(function (ta) { return !R.aparelhos.some(function (ua) { return ua.id === ta.id; }); });
R.boxes.forEach(function (ta) {
if (R.chuveiros.some(function (wa) { return wa.pav === ta.pav && S(wa.p, ta.pts); })) return;
var ua = ta.pts.reduce(function (wa, xa) { return [wa[0] + xa[0] / ta.pts.length, wa[1] + xa[1] / ta.pts.length]; }, [0, 0]), va = R.ambDe(ua, ta.pav);
Z.push({ ambiente: va, texto: "box " + ta.id + " sem chuveiro modelado: coloque o chuveiro do Hidro no box (com a opção \"todo chuveiro é elétrico\" ligada, o ponto sai sozinho na próxima rodada)." });
});
}
h(O && O.familias).forEach(function (ta) { if (ta) $[String(ta.id)] = 1; });
h(O && O.caixas).forEach(function (ta) { if (ta) $[String(ta.id)] = 1; });
h(O && O.instalacoes && O.instalacoes.pecas).forEach(function (ta) { if (ta) $[String(ta.id)] = 1; });
h(O && O.instalacoes && O.instalacoes.trechos).forEach(function (ta) { if (ta) $[String(ta.id)] = 1; });
function ia(ta) { var ua = 1, va = ta; while ($[va] || $[va + "-cx"]) va = ta + "-" + (++ua); $[va] = 1; $[va + "-cx"] = 1; return va; }
if (!R.ambientes.length) return { ok: false, motivo: "Não há ambiente delimitado no modelo: lance os ambientes (Arquitetura › Ambiente) e rode de novo.", ops: [], itens: [], avisos: [], pendencias: [], porAmbiente: [], criterios: Q };
var ja = K.ambientes ? K.ambientes.map(String) : null, ka = R.ambientes.filter(function (ta) { return !ja || ja.indexOf(String(ta.id)) >= 0; });
if (!ka.length) return { ok: false, motivo: "Selecione um ambiente (ou use \"todos\").", ops: [], itens: [], avisos: [], pendencias: [], porAmbiente: [], criterios: Q };
var la = {}; R.ambientes.forEach(function (ta) { la[ta.id] = ta; });
function ma(ta, ua, va, wa, xa, ya, za) {
var Aa = ia(ua), Ba = va.base, Ca = o(wa.P, wa.dir, 0.005), Da = o(wa.P, wa.dir, -0.025);
var Ea = za && za.origem ? za.origem : null;
var Fa = Ea ? { Altura_montagem: k(xa), Origem: Ea } : { Altura_montagem: k(xa) };
if (za && za.inst) Object.keys(za.inst).forEach(function (Ha) { Fa[Ha] = za.inst[Ha]; });
if (ta !== "direta") W.push({ op: "familia", id: Aa, famId: za && za.famId ? za.famId : (ta === "tomada" ? "ra-tomada" : "ra-interruptor"), tipoId: ya, x: k(Ca[0]), y: k(Ba), z: k(Ca[1]), rotY: wa.rotY, inst: Fa });
W.push({ op: "peca", id: ta === "direta" ? Aa : Aa + "-cx", peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: k(Da[0]), y: k(Ba + xa), z: k(Da[1]), rotY: wa.rotY, alturaPiso: k(xa) });
aa.push({ id: Aa, P: wa.P, y: xa, pav: va.pav, kind: ta, t: wa.t, parede: wa.w.id, dir: wa.dir });
var Ga = { id: Aa, tipo: ta, ambiente: va.id, ambienteNome: va.nome, tipoId: ya || null, altura: k(xa), parede: wa.w.id, caixa: ta === "direta" ? Aa : Aa + "-cx", regras: [] };
Object.keys(za || {}).forEach(function (Ha) { if (Ha !== "inst") Ga[Ha] = za[Ha]; });
X.push(Ga);
return Ga;
}
function na(ta) { return Math.abs(ta - Q.alturaBaixa.valor) < 0.06 ? "baixa " + l(ta) + " m (" + L.rotuloNivel(Q.alturaBaixa.nivel) + ")" : Math.abs(ta - Q.alturaAlta.valor) < 0.06 ? "alta " + l(ta) + " m (" + L.rotuloNivel(Q.alturaAlta.nivel) + ")" : l(ta) + " m"; }
function oa(ta, ua) { return R.pontos.filter(function (va) { return va.amb === ta.id && va.kind === ua; }); }
function pa(ta) { return R.caixas.filter(function (ua) { return ua.amb === ta.id && !ua.dono; }); }
ka.forEach(function (ta) {
var ua = ta.cls, va = ua.grupo, wa = x(R, O, P, ta, Q).map(function (cc) { cc.pav = ta.pav; return cc; });
var xa = { ambiente: ta.id, nome: ta.nome, grupo: va, grupoRotulo: ua.grupoRotulo, area: k(ta.area), perimetro: ta.perimetro, luz: {}, tug: {}, tue: [], interruptores: {} };
if (ua.porPecas) Y.push("\"" + ta.nome + "\": tem " + ta.usoPecas + " em " + l(ta.area) + " m² — tratei como " + ua.rotulo.toLowerCase() + " (tomada a " + l(Q.alturaTugBanheiro.valor) + " m junto do lavatório, DR no circuito), e não pelo nome. Renomeie o ambiente para o nome sair certo nas folhas.");
if (ta.banhoIntegrado) Y.push("\"" + ta.nome + "\": tem " + ta.usoPecas + " no mesmo ambiente do quarto (" + l(ta.area) + " m²) — as tomadas seguem a regra do quarto, longe do box e do lavatório, e os circuitos daqui levam DR (" + "NBR 5410 5.1.3.2.2 a). Se o banho é fechado, separe-o num ambiente próprio.");
if (!ua.casou) Y.push("\"" + ta.nome + "\": nome sem tipo conhecido — usei a regra dos \"demais cômodos\". Nomeie o ambiente (Sala, Quarto, Cozinha, Banheiro…).");
var ya = false;
function za(cc, dc, ec) { return z(R, Q, cc, dc, { exceto: ec && ec.exceto, semBox: ec && ec.semBox, novos: aa, semTorneira: ya }); }
var Aa = {};
R.aparelhos.filter(function (cc) { return cc.amb === ta.id; }).forEach(function (cc) {
var dc = L.comPlaca ? L.comPlaca(cc.def, cc.f && cc.f.inst, cc.va, cc.irmaos) : cc.def, ec = i(cc.f.inst && cc.f.inst.Capacidade_BTUh, i(cc.va.Capacidade_BTUh, 0)), fc = L.tueDe(dc, ec, Q), gc = fc.potW, hc = fc.pAr;
var ic = fc.tom, jc = "elee-" + cc.chave, kc = Q.distTue.valor;
var lc = function (xc) { return (xc.id === jc || !xc.auto) && p(xc.p, cc.p) <= kc + 1e-6; };
R.pontos.concat(R.caixas).filter(function (xc) { return xc.id === jc && p(xc.p, cc.p) > kc + 1e-6; }).slice(0, 1).forEach(function (xc) {
Y.push("\"" + ta.nome + "\": o ponto " + xc.id + " ficou a " + l(p(xc.p, cc.p)) + " m de " + dc.rotulo + " (o aparelho foi movido?) — lancei outro junto dele; apague o " + xc.id + " se não for usado.");
});
var mc = R.pontos.filter(function (xc) { return xc.kind === "tomada" && xc.pav === cc.pav && !Aa[xc.id] && lc(xc) && E(fc, xc); })[0] ||
R.caixas.filter(function (xc) { return !xc.dono && xc.pav === cc.pav && !Aa[xc.id] && lc(xc) && E(fc, xc); })[0];
var nc = { aparelho: cc.id, nome: dc.rotulo, potencia_W: gc, tensao_V: dc.tensao, ligacao: ic.ligacao };
xa.tue.push(nc);
if (mc) { Aa[mc.id] = 1; nc.existente = mc.id; return; }
R.pontos.filter(function (xc) { return xc.kind === "tomada" && xc.pav === cc.pav && !Aa[xc.id] && lc(xc) && !E(fc, xc); }).slice(0, 1).forEach(function (xc) {
Y.push("\"" + ta.nome + "\": a tomada " + xc.id + " (" + i(xc.corrente, 10) + " A) junto de " + dc.rotulo + " não serve a ele (" + (ic.ligacao === "direta" ? "ligação direta, sem tomada" : "tomada de " + (ic.tipoId === "t20" ? "20" : "10") + " A") + "): lancei o ponto certo; a " + xc.id + " ficou como tomada de uso geral.");
});
if (dc.semParede) { Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": " + dc.rotulo + " (" + cc.id + ") fica no meio do ambiente — o ponto vem pelo piso: lance à mão." }); return; }
var oc = L.alturaDe(dc.altura, Q), pc = { exceto: cc.id, semBox: !!dc.noVolume };
var qc = wa.filter(function (xc) { return p(xc.P, cc.p) <= kc + 1e-6; }).sort(function (xc, yc) { return p(xc.P, cc.p) - p(yc.P, cc.p); });
var rc = null, sc = null;
for (var tc = 0; tc < qc.length && !rc; tc++) { var uc = za(qc[tc], oc, pc); if (!uc) rc = qc[tc]; else if (!sc) sc = uc; }
if (!rc) { Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": não achei parede livre a ≤ " + l(kc) + " m de " + dc.rotulo + " (" + cc.id + ")" + (sc ? " — " + sc : "") + ". Lance o ponto à mão." }); return; }
var vc = {}; vc[jc] = 1; vc[jc + "-cx"] = 1;
h(O && O.familias).forEach(function (xc) { if (xc && ((xc.inst && String(xc.inst.Lig) === "apar-" + cc.id) || String(xc.lig) === "apar-" + cc.id)) vc[String(xc.id)] = 1; });
h(O && O.instalacoes && O.instalacoes.pecas).forEach(function (xc) { if (xc && String(xc.lig) === "apar-" + cc.id) vc[String(xc.id)] = 1; });
Object.keys(vc).forEach(function (xc) {
var yc = R.pontos.concat(R.caixas).filter(function (zc) { return zc.id === xc; })[0];
if (!yc || !$[xc] || p(yc.p, cc.p) <= kc + 1e-6) return;
W.push({ op: "apagar", id: xc }); $[xc] = 0;
});
var wc = ma(ic.ligacao === "direta" ? "direta" : "tomada", jc, ta, rc, oc, ic.tipoId, { aparelho: cc.id, uso: "TUE", aparelhoNome: dc.rotulo, origem: "aparelho " + dc.rotulo.toLowerCase() });
Aa[wc.id] = 1; nc.lancado = wc.id;
wc.regras.push((fc.exclusivo ? "circuito independente do aparelho (acima de 10 A — " + L.citar(Q.correnteExclusivo) + ")" : "ponto dedicado ao aparelho (" + L.rotuloNivel("C") + "; até 10 A a 9.5.3.1 não exige circuito independente)") + (ic.corrente ? "; I ≈ " + l(ic.corrente) + " A" : ""));
wc.regras.push(gc && dc.placa && dc.placa.potW ? "potência " + gc + " W em " + dc.tensao + " V: a PLACA informada no parâmetro Potencia_W do aparelho" : gc ? "potência típica " + gc + " W em " + dc.tensao + " V (" + L.FONTES.CEMIG + ", " + dc.cemig + (hc ? ", " + hc.btuTabela + " BTU/h" : "") + " — " + L.rotuloNivel("A") + "; a placa do aparelho manda)" : "potência: a da placa do aparelho (pendente)");
if (cc.porOpcao) wc.regras.push("chuveiro marcado como elétrico pela opção \"todo chuveiro do projeto é elétrico\" (Critérios dos pontos elétricos) — " + L.rotuloNivel("C"));
wc.regras.push(ic.ligacao === "direta" ? "ligação direta (sem tomada" + (/^(chuveiro|boiler|aquecedor)/.test(dc.id) ? ": aquecedor elétrico de água, NBR 5410 9.5.2.3 — " + L.rotuloNivel("N") : "") + "): caixa 4×2 " + na(oc) : "tomada 2P+T " + (ic.tipoId === "t20" ? "20" : "10") + " A, " + na(oc) + " (corte 10/20 A: " + L.rotuloNivel(Q.correnteT20.nivel) + ")");
wc.regras.push("a ≤ " + l(kc) + " m do aparelho (" + L.citar(Q.distTue) + "); potência atribuída = a nominal do aparelho (NBR 5410 4.2.1.2.3 c — " + L.rotuloNivel("N") + ")");
if (dc.confirmar) Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": " + dc.confirmar + " (" + wc.id + ")." });
if (!gc) Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": " + dc.rotulo + " (" + cc.id + ") sem potência conhecida — informe a da placa." + (dc.potW === "btu" ? " (Capacidade em BTU/h não informada: rode o dimensionamento da climatização.)" : "") });
});
R.chuveirosIndef.filter(function (cc) { return cc.amb === ta.id; }).forEach(function (cc) {
Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": o chuveiro " + cc.id + " não diz se é elétrico. Use o chuveiro do Hidro com \"Elétrico\" = sim (o ponto sai sozinho) ou lance o ponto à mão." });
});
var Ba = oa(ta, "tomada").filter(function (cc) { return !Aa[cc.id] && !/^elee-/.test(cc.id); });
var Ca = L.nTug(va, ta.area, ta.perimetro, Q), Da = L.regraTug(va, Q), Ea = Math.max(0, Ca - Ba.length), Fa = [];
xa.tug = { exigido: Ca, existente: Ba.length, lancado: 0, regra: Da.item, va: L.vaTug(va, Math.max(Ca, Ba.length), Q) };
function Ga(cc) {
if (va !== "cozinha_servico" && va !== "banheiro") return { h: Q.alturaBaixa.valor };
var dc = o(cc.P, cc.dir, 0.08), ec = R.bancadas.filter(function (gc) { return gc.pav === ta.pav && gc.topo <= 1.05 && S(dc, gc.pts); })[0];
if (ec) return { h: k(s(ec.topo + Q.sobreBancada.valor, 1.10, Q.alturaMedia.valor)), bancada: ec.id };
if (va === "cozinha_servico") {
var fc = R.pias.filter(function (gc) { return gc.pav === ta.pav && gc.semBancada && S(gc.p, ta.pts) && p(cc.P, gc.p) <= 2.0; })[0];
if (fc) return { h: k(s(0.9 + Q.sobreBancada.valor, 1.10, Q.alturaMedia.valor)), bancada: "pia " + fc.id };
}
if (va === "banheiro") return { h: Q.alturaTugBanheiro.valor, lavatorio: true };
return { h: Q.alturaBaixa.valor };
}
var Ha = [];
wa.forEach(function (cc) { var dc = Ga(cc); if (!za(cc, dc.h)) Ha.push({ c: cc, h: dc.h, bancada: dc.bancada || null, lavatorio: !!dc.lavatorio }); });
function Ia(cc, dc, ec) {
var fc = ma("tomada", "elet-" + ta.id, ta, cc.c, cc.h, "t10", { uso: "TUG", origem: (ec && ec.origem) || (cc.bancada ? (va === "banheiro" ? "bancada do lavatório 9.5.2.2.1 a)" : "bancada da pia 9.5.2.2.1 b)") : cc.lavatorio ? "lavatório 9.1.4.3" : "perímetro " + L.citar(Da).split(" — ")[0].replace("NBR 5410 ", "")) });
Fa.push({ s: cc.c.s, id: fc.id }); xa.tug.lancado++;
fc.regras.push("tomadas do ambiente (" + ua.grupoRotulo + "): mínimo " + Ca + " — " + L.citar(Da));
fc.regras.push(dc + "; " + (cc.bancada || cc.lavatorio ? (cc.bancada ? "sobre a bancada, " : "na altura do lavatório, ") + l(cc.h) + " m (" + L.rotuloNivel(Q.sobreBancada.nivel) + "; orçada como média — " + L.rotuloNivel("A") + ")" : na(cc.h)));
Object.keys(ec || {}).forEach(function (hc) { fc[hc] = ec[hc]; });
Ha = Ha.filter(function (hc) { return !gc(hc); });
function gc(hc) { return hc.c.w.id === cc.c.w.id && Math.abs(hc.c.t - cc.c.t) < Q.entrePontos.valor - 1e-6; }
return fc;
}
xa.mobiliario = []; var Ja = [];
if (Q.mobiliario && g()) {
var Ka = g().pedidos({ estado: O, aval: P, L: R, a: ta, dentro: S });
Ka.avisos.forEach(function (cc) { Y.push(cc); });
Ka.pendencias.forEach(function (cc) { Z.push(cc); });
Ka.pedidos.forEach(function (cc) {
var dc = Ba.concat(aa.filter(function (hc) { return hc.kind === "tomada"; }).map(function (hc) { return { id: hc.id, p: hc.P, h: hc.y }; }))
.filter(function (hc) { return hc.p && Math.abs(i(hc.h, -9) - cc.h) <= 0.25 && cc.ancoras.some(function (ic) { return p(hc.p, ic) <= cc.alcance + 1e-6; }); })[0];
if (dc) { xa.mobiliario.push({ movel: cc.movel, origem: cc.origem, existente: dc.id }); return; }
var ec = null, fc = null;
cc.ancoras.forEach(function (hc) {
if (ec) return;
wa.filter(function (ic) { return p(ic.P, hc) <= cc.alcance + 1e-6; }).sort(function (ic, jc) { return p(ic.P, hc) - p(jc.P, hc); }).forEach(function (ic) {
if (ec) return;
var jc = za(ic, cc.h); if (!jc) ec = ic; else if (!fc) fc = jc;
});
});
if (!ec) { Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": não coube a tomada \"" + cc.origem + "\" a " + l(cc.h) + " m" + (fc ? " — " + fc : " — sem parede perto") + ". Lance à mão." }); return; }
var gc = Ia({ c: ec, h: cc.h }, cc.texto, { origem: cc.origem.replace(/ \([^)]*\)$/, "") });
gc.regras.push("pedida pelo móvel " + cc.movel + " (" + L.rotuloNivel(cc.nivel) + ")");
xa.mobiliario.push({ movel: cc.movel, origem: cc.origem, lancado: gc.id });
if (!Ja.some(function (hc) { return p(hc, ec.P) < 1.0; })) Ea = Math.max(0, Ea - 1);
Ja.push(ec.P);
});
}
if (va === "cozinha_servico" && ta.tipo.id !== "area_servico") {
var La = R.pias.filter(function (cc) { return cc.pav === ta.pav && S(cc.p, ta.pts); });
if (La.length) {
var Ma = La[0], Na = Ba.filter(function (cc) { return cc.h >= 1.0 && p(cc.p, Ma.p) <= 2.0; }).length;
var Oa = Math.max(0, Q.tugMinBancadaPia.valor - Na);
xa.tug.bancadaPia = { exigido: Q.tugMinBancadaPia.valor, existente: Na };
for (var Pa = 0; Pa < Oa; Pa++) {
var Qa = Ha.filter(function (cc) { return cc.bancada && p(cc.c.P, Ma.p) >= Q.afastAgua.valor - 1e-6 && p(cc.c.P, Ma.p) <= 2.0; }).sort(function (cc, dc) { return p(cc.c.P, Ma.p) - p(dc.c.P, Ma.p); })[0];
if (!Qa) { Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": não coube a " + (Pa + 1) + "ª tomada acima da bancada da pia (≥ " + l(Q.afastAgua.valor) + " m da torneira, sem janela) — " + L.citar(Q.tugMinBancadaPia) + "." }); break; }
var Ra = Ia(Qa, "acima da bancada da pia (mínimo " + Q.tugMinBancadaPia.valor + " — " + L.citar(Q.tugMinBancadaPia) + "), a " + l(p(Qa.c.P, Ma.p)) + " m da torneira (≥ " + l(Q.afastAgua.valor) + ", " + L.rotuloNivel(Q.afastAgua.nivel) + ")" + (Ma.estimada ? " — torneira no centro da cuba do desenho da bancada" : ""), { bancadaPia: true });
Ea = Math.max(0, Ea - 1); void Ra;
}
} else Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": sem bancada da pia modelada — as " + Q.tugMinBancadaPia.valor + " tomadas acima dela (" + L.citar(Q.tugMinBancadaPia) + ") ficam para quando a bancada for lançada (rode de novo)." });
}
if (va === "banheiro" && Ea > 0) {
var Sa = R.lavatorios.filter(function (cc) { return cc.pav === ta.pav && S(cc.p, ta.pts); }), Ta = function (cc) { return Sa.reduce(function (dc, ec) { return ec.torneiras.reduce(function (fc, gc) { return Math.min(fc, p(cc, gc)); }, dc); }, Infinity); };
if (Sa.length) {
var Ua = Ha.filter(function (cc) { return Ta(cc.c.P) <= Q.distLavatorio.valor + 1e-6; }).sort(function (cc, dc) { return Ta(cc.c.P) - Ta(dc.c.P); })[0];
if (Ua) { var Va = Ia(Ua, "próximo ao lavatório (" + L.citar(Q.tugBanheiro) + "); fora dos volumes 0, 1 e 2 — ≥ " + l(Q.afastBox.valor) + " m do box/volume 1 (" + L.citar(Q.afastBox) + ")"); Va.regras.push("no volume 3 a tomada pede DR ≤ 30 mA (NBR 5410 9.1.4.3.2 c) — entra com os circuitos"); Ea--; }
else Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": não coube a tomada junto ao lavatório (≥ " + l(Q.afastBox.valor) + " m do box, fora de vão). Lance à mão." });
} else Y.push("\"" + ta.nome + "\": sem lavatório modelado — a tomada foi para a parede livre" + (R.boxes.some(function (cc) { return cc.pav === ta.pav && cc.amb === ta.id; }) ? " mais longe do box" : "") + " (a norma pede junto ao lavatório: lance o lavatório e reveja).");
}
var Wa = ta.perimetro || 1, Xa = ta.aberto ? B(ta, wa) : [];
function Ya(cc, dc) { var ec = Math.abs(cc - dc) % Wa; return Math.min(ec, Wa - ec); }
var Za = Ba.map(function (cc) { return y(ta.pts, cc.p); }).concat(Fa.map(function (cc) { return cc.s; }));
if (!Za.length && Ea >= 2 && Ha.length >= Ea) {
var _a = null, $a = Wa / Ea, ab = Math.min(60, Ha.length);
for (var bb = 0; bb < ab; bb++) {
var cb = Ha[Math.floor(bb * Ha.length / ab)].c.s, db = [], eb = true;
for (var fb = 0; fb < Ea && eb; fb++) {
var gb = (cb + fb * $a) % Wa, hb = null;
Ha.forEach(function (cc, dc) { if (db.indexOf(dc) >= 0) return; if (db.some(function (fc) { return Ha[fc].c.w.id === cc.c.w.id && Math.abs(Ha[fc].c.t - cc.c.t) < Q.entrePontos.valor; })) return; var ec = Ya(cc.c.s, gb); if (!hb || ec < hb.d) hb = { ix: dc, d: ec }; });
if (hb) db.push(hb.ix); else eb = false;
}
if (!eb) continue;
var ib = D(Wa, db.map(function (cc) { return Ha[cc].c.s; }), Xa);
if (!_a || ib < _a.gap - 1e-9) _a = { gap: ib, ix: db.slice() };
}
if (_a) {
var jb = _a.ix.map(function (cc) { return Ha[cc]; });
jb.forEach(function (cc) { Ia(cc, "distribuída pelo perímetro em passos iguais (\"tão uniformemente quanto possível\" — " + L.citar(Q.tugPerimSalaDorm) + ")"); Za.push(cc.c.s); Ea--; });
}
}
while (Ea > 0) {
if (!Ha.length) { Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": faltam " + Ea + " tomada(s) (" + L.citar(Da) + ") e não há trecho livre de parede (vãos, móveis, box ou porta). Lance à mão ou reveja o layout." }); break; }
var kb = null;
Ha.forEach(function (cc) {
var dc;
if (Za.length) { dc = Infinity; Za.forEach(function (ec) { dc = Math.min(dc, Ya(cc.c.s, ec)); }); }
else if (va === "banheiro") { dc = 0; R.boxes.forEach(function (ec) { if (ec.pav === ta.pav) dc += r(cc.c.P, ec.pts, S); }); }
else dc = (cc.c.tr.t1 - cc.c.tr.t0) * 10 - Math.abs(cc.c.t - (cc.c.tr.t0 + cc.c.tr.t1) / 2);
if (!kb || dc > kb.sc + 1e-9) kb = { x: cc, sc: dc };
});
var lb = Ia(kb.x, "distribuída pelo perímetro, o mais longe possível das outras (\"tão uniformemente quanto possível\" — " + L.citar(Q.tugPerimSalaDorm) + ")");
Za.push(kb.x.c.s); Ea--; void lb;
}
if (va === "sala_dormitorio" && Za.length) for (var mb = 0; mb < 12; mb++) {
var nb = Za.slice().sort(function (cc, dc) { return cc - dc; }), ob = null;
nb.forEach(function (cc, dc) {
var ec = dc + 1 < nb.length ? nb[dc + 1] : nb[0] + Wa, fc = 0;
Xa.forEach(function (hc) { [0, Wa].forEach(function (ic) { fc += Math.max(0, Math.min(ec, hc.s1 + ic) - Math.max(cc, hc.s0 + ic)); }); });
var gc = ec - cc - fc; if (gc > Q.tugPerimSalaDorm.valor + 1e-6 && (!ob || gc > ob.d)) ob = { s1: cc, d: ec - cc, mid: (cc + (ec - cc) / 2) % Wa };
});
if (!ob) break;
var pb = Ha.filter(function (cc) { var dc = (cc.c.s - ob.s1 + Wa) % Wa; return dc > 0.5 && dc < ob.d - 0.5; }).sort(function (cc, dc) { return Ya(cc.c.s, ob.mid) - Ya(dc.c.s, ob.mid); })[0];
if (!pb) break;
Ia(pb, "completa o trecho do perímetro com mais de " + l(Q.tugPerimSalaDorm.valor) + " m sem tomada (\"tão uniformemente quanto possível\" — " + L.citar(Q.tugPerimSalaDorm) + ")"); Za.push(pb.c.s);
}
var qb = Ba.map(function (cc) { return y(ta.pts, cc.p); }).concat(Fa.map(function (cc) { return cc.s; })).sort(function (cc, dc) { return cc - dc; });
if (qb.length >= 2 && (va === "sala_dormitorio")) xa.tug.maiorTrecho = k(D(Wa, qb, Xa));
var rb = oa(ta, "luminaria"), sb = L.nLuminarias(ta.area, ta.alongado, ta.comprimento, Q), tb = L.vaIluminacao(ta.area, Q);
xa.luz = { exigidoNorma: Q.luzMinimo.valor, sugeridoRA: sb, existente: rb.length, lancado: 0, vaMinimo: tb };
var ub = String(ta.nome || "").toLowerCase().normalize ? String(ta.nome || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : String(ta.nome || "").toLowerCase();
var vb = S([ta.cx, ta.cz], ta.pts) ? [ta.cx, ta.cz] : null;
var wb = ba && !rb.length && U && h(U.sup).length && (va === "externa" || /descobert/.test(ub)) && !(vb && U.emAmb(vb[0], vb[1], i(ta.base, 0), ta));
if (wb) {
var xb = Math.max(1, Math.ceil(i(ta.area, 0) / Q.luzExtAreaPorPonto.valor - 1e-9)), yb = Q.alturaRefletor.valor, zb = [];
var Ab = wa.filter(function (cc) { return !za(cc, yb); });
for (var Bb = 0; Bb < xb; Bb++) {
var gb = (Bb + 0.5) * Wa / xb;
var Cb = Ab.filter(function (cc) { return zb.every(function (dc) { return p(dc.P, cc.P) >= 2.0; }); }).sort(function (cc, dc) { return Ya(cc.s, gb) - Ya(dc.s, gb); })[0];
if (Cb) zb.push(Cb);
}
zb.forEach(function (cc) {
var dc = ma("luminaria", "elel-" + ta.id, ta, cc, yb, "w50", { famId: "ele-lum-refletor", externa: true, origem: "iluminação externa (padrão RA)" });
xa.luz.lancado++;
dc.regras.push("área externa sem teto no modelo: refletor LED 50 W na parede, virado para a área — " + L.rotuloNivel("C") + " (padrão RA: 1 a cada " + l(Q.luzExtAreaPorPonto.valor) + " m², espalhados pelo contorno, a " + l(yb) + " m do piso)");
dc.regras.push("carga mínima de iluminação: " + tb + " VA para " + l(ta.area) + " m² (" + L.citar(Q.luzVaPasso) + ")");
});
if (!zb.length) Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": área externa sem teto e sem parede livre para o refletor — lance balizadores de piso ou postes (Infraestrutura › Iluminação) à mão." });
else if (zb.length < xb) Y.push("\"" + ta.nome + "\": couberam " + zb.length + " de " + xb + " refletores nas paredes livres da área externa.");
}
if (!rb.length && !wb) {
var Db = H(ta, sb, S);
if (!Db.length) Db = [S([ta.cx, ta.cz], ta.pts) ? [ta.cx, ta.cz] : ta.pts.reduce(function (cc, dc) { return [cc[0] + dc[0] / ta.pts.length, cc[1] + dc[1] / ta.pts.length]; }, [0, 0])];
if (Db.length < sb) Y.push("\"" + ta.nome + "\": a grade de " + sb + " luminárias não cabe no contorno — lancei " + Db.length + ".");
var Eb = ta.forro ? "pq18e" : "pq24s";
Db.forEach(function (cc) {
var dc = ia("elel-" + ta.id);
var ec = U ? U.emAmb(cc[0], cc[1], i(ta.base, 0), ta) : null, fc = ec && ec.y > i(ta.base, 0) + 1.5 ? ec.y - i(ta.base, 0) : ta.pe;
if (U && !ec && !V[ta.id] && U.dominante(ta, i(ta.base, 0))) { V[ta.id] = 1; Y.push("\"" + ta.nome + "\": sem forro, laje nem telhado no modelo por cima de parte dele — a luminária " + dc + " ficou no pé-direito (" + l(ta.pe) + " m); modele o teto para ela acompanhar."); }
var gc = { op: "familia", id: dc, famId: "ra-luminaria", tipoId: Eb, x: k(cc[0]), y: k(ta.base), z: k(cc[1]), rotY: 0, inst: { Altura_montagem: k(fc), Origem: "iluminação do ambiente 9.5.2.1.1" } };
W.push(gc);
var hc = ta.base + fc, ic = b("BimInst", "./biminst.js");
try { var jc = typeof P === "function" ? P(gc.famId, gc.tipoId, gc.inst) : null, kc = jc && ic && ic.conectoresDe ? ic.conectoresDe(jc, gc).filter(function (lc) { return lc.sistema === "eletrica"; })[0] : null; if (ta.forro && kc && isFinite(Number(kc.y)) && Math.abs(Number(kc.y) - hc) <= 0.10) hc = Number(kc.y); } catch (lc) {}
W.push({ op: "peca", id: dc + "-cx", peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: k(cc[0]), y: k(hc), z: k(cc[1]), rotY: 0 });
xa.luz.lancado++;
X.push({ id: dc, tipo: "luminaria", ambiente: ta.id, ambienteNome: ta.nome, tipoId: Eb, altura: k(fc), caixa: dc + "-cx", origem: "iluminação do ambiente 9.5.2.1.1",
regras: ["ao menos " + Q.luzMinimo.valor + " ponto de luz no teto, comandado por interruptor (" + L.citar(Q.luzMinimo) + ")",
"carga mínima de iluminação do ambiente: " + tb + " VA para " + l(ta.area) + " m² (100 VA até 6 m² + 60 VA a cada 4 m² inteiros — " + L.citar(Q.luzVaPasso) + "); é carga para o circuito, não a potência da lâmpada",
sb + " ponto(s) " + (ta.alongado ? "ao longo do corredor (1 a cada " + l(Q.luzCorredorPasso.valor) + " m)" : (ta.area <= Q.luzAreaUmPonto.valor ? "central" : "em grade (1 a cada " + l(Q.luzAreaPorPonto.valor) + " m²)")) + " — " + L.rotuloNivel("C"),
(ta.forro ? "plafon LED 18 W de embutir (forro)" : "plafon LED 24 W de sobrepor (laje)") + " — tipo orçado pela SINAPI (" + L.rotuloNivel("A") + "); caixa octogonal no teto"] });
});
}
if (da) h(O && O.sancas).forEach(function (cc) {
if (!cc || !cc.ok || cc.luzEf === false || ea[cc.id]) return;
var dc = h(cc.interno); if (dc.length < 3) return;
var ec = dc.reduce(function (Ac, Bc) { return [Ac[0] + i(Bc.x, 0) / dc.length, Ac[1] + i(Bc.z, 0) / dc.length]; }, [0, 0]);
if (!S(ec, ta.pts) || i(cc.cota, 0) < i(ta.base, 0) || i(cc.cota, 0) > i(ta.base, 0) + 8) return;
ea[cc.id] = 1;
if (h(O.familias).some(function (Ac) { return Ac && Ac.famId === "ra-ilum-fita" && Ac.inst && String(Ac.inst.Sanca) === String(cc.id); })) return;
var fc = k(i(cc.cotaFaixa, 0) - 0.015 - i(ta.base, 0)), gc = "sinapi650-3000", hc = [], ic = 0, jc = null, kc = null;
for (var lc = 0; lc < dc.length; lc++) {
var mc = dc[lc], nc = dc[(lc + 1) % dc.length], oc = i(nc.x, 0) - i(mc.x, 0), pc = i(nc.z, 0) - i(mc.z, 0), qc = Math.sqrt(oc * oc + pc * pc);
if (!(qc > 0.05)) continue;
var rc = -pc / qc, sc = oc / qc, tc = i(mc.x, 0) - rc * 0.035, uc = i(mc.z, 0) - sc * 0.035, vc = ia("elef-" + cc.id);
W.push({ op: "familia", id: vc, famId: "ra-ilum-fita", tipoId: gc, x: k(tc), y: k(ta.base), z: k(uc), rotY: k(Math.atan2(-pc, oc)),
inst: { Comprimento: k(qc), Altura_montagem: fc, Direcao: "cima", Sanca: String(cc.id), Origem: "fita de LED da sanca " + cc.id + " (padrão RA)" } });
if (jc === null) { jc = tc; kc = uc; }
hc.push(vc); ic += qc;
}
if (!hc.length) return;
var wc = k(i(ta.base, 0) + fc + 0.02);
W.push({ op: "peca", id: hc[0] + "-cx", peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: k(jc), y: wc, z: k(kc), rotY: 0 });
var xc = null; try { xc = typeof P === "function" ? P("ra-ilum-fita", gc, { Comprimento: 1 }) : null; } catch (Ac) { xc = null; }
var yc = i(xc && xc.valores && xc.valores.Potencia_W_m, 0), zc = yc * ic;
xa.luz.lancado++; xa.sanca = { id: cc.id, fitas: hc.length, metros: k(ic), potenciaW: k(zc) };
X.push({ id: hc[0], tipo: "luminaria", ambiente: ta.id, ambienteNome: ta.nome, tipoId: gc, altura: fc, caixa: hc[0] + "-cx", origem: "sanca " + cc.id, fitas: hc,
regras: ["sanca " + cc.id + " com luz indireta: fita de LED em " + hc.length + " lado(s), " + l(ic) + " m, atrás da testeira e acendendo para a faixa de cima — " + L.rotuloNivel("C") + " (padrão RA: fita LED 3000 K, 650 lm/m, 12 V, a da SINAPI 105547)",
yc ? "potência " + l(yc) + " W/m × " + l(ic) + " m = " + l(zc) + " W (na família); driver de no mínimo " + l(zc * 1.2) + " W (folga de 20 % — " + L.rotuloNivel("C") + ")" : "potência (W/m): a SINAPI não publica — informe a da ficha na fita (Potencia_W_m) para contar os drivers 105549 (12 V, 72 W, um a cada 72 W com folga de 20 %)",
"o ponto do driver: caixa octogonal acima da faixa, no começo do 1º lado; driver slim 12 V, 72 W (SINAPI 105549); o comprimento máximo por alimentação vem da ficha da fita — confira antes de comprar",
"comando próprio (\"Ligar a iluminação\" faz o comando Sanca: uma tecla a mais no interruptor do ambiente)"] });
});
var Fb = oa(ta, "interruptor");
xa.interruptores = { existente: Fb.length, lancado: 0 };
if (!Fb.length) {
var Gb = [];
ta.trechos.forEach(function (cc) { R.vaos.forEach(function (dc) { if (dc.tipo === "porta" && dc.parede === cc.paredeId && dc.t >= cc.t0 - 0.02 && dc.t <= cc.t1 + 0.02 && Gb.every(function (ec) { return ec.v.id !== dc.id; })) Gb.push({ v: dc, tr: cc, viz: cc.vizinho }); }); });
if (!Gb.length) {
var Hb = B(ta, wa).filter(function (cc) { return ta.aberto || C(ta, cc[2]); }), Ib = Q.alturaInterruptor.valor, Jb = null;
Hb.forEach(function (cc) {
wa.forEach(function (dc) {
var ec = Math.min(p(dc.P, cc[0]), p(dc.P, cc[1]));
if (ec > 1.5 || (Jb && ec >= Jb.d)) return;
if (!za(dc, Ib)) Jb = { c: dc, d: ec };
});
});
if (Jb) {
var Kb = ma("interruptor", "elei-" + ta.id, ta, Jb.c, Ib, "s1", { porta: null, passagem: true, origem: "passagem do ambiente" });
xa.interruptores.lancado++;
Kb.regras.push("comanda o ponto de luz do ambiente (" + L.citar(Q.luzMinimo) + ")");
Kb.regras.push("ambiente integrado, sem porta: junto à passagem, a " + l(Jb.d) + " m dela (" + L.rotuloNivel("C") + ")");
Kb.regras.push("altura " + l(Ib) + " m (" + L.rotuloNivel(Q.alturaInterruptor.nivel) + ")");
} else if (ta.aberto || ta.tipo.def.semPortaPropria) Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": sem porta (integrado) e sem parede livre junto à passagem — lance o interruptor à mão." });
else Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": sem porta — lance as portas (Portas e janelas automáticas) e rode de novo para o interruptor." });
} else {
Gb.forEach(function (cc) { var dc = cc.viz && la[cc.viz]; cc.pub = dc ? N.privacidade(dc.tipo.id) : 99; });
Gb.sort(function (cc, dc) { return dc.pub - cc.pub; });
var Lb = ["circulacao", "escada", "sala_estar", "sala_jantar", "cozinha"].indexOf(ta.tipo.id) >= 0 && Gb.length >= 2;
var Mb = Lb ? 2 : 1, Nb = Q.alturaInterruptor.valor;
for (var Ob = 0; Ob < Gb.length && xa.interruptores.lancado < Mb; Ob++) {
var Pb = Gb[Ob].v, Qb = A(ta, Gb[Ob].tr), Rb = Pb.maoDireita ? 1 : -1, Sb = Pb.largura / 2 + Q.distBatente.valor + 0.0375 + 0.005;
var Tb = Pb.t + Rb * Pb.folha / 2, Ub = Pb.correr ? [Pb.t - Sb, Pb.t + Sb] : [Pb.t - Rb * Sb, Tb + Rb * (Q.atrasPorta.valor + 0.0375 + 0.02)], Vb = null, Wb = null;
for (var Xb = 0; Xb < 2 && !Vb; Xb++) {
ya = Xb === 1;
Ub.forEach(function (cc, dc) {
if (Vb) return;
var ec = R.porParede[Pb.parede];
if (cc < Qb.t0 + Q.folgaCanto.valor - 1e-6 || cc > Qb.t1 - Q.folgaCanto.valor + 1e-6) { if (!Wb) Wb = "sem parede do lado da maçaneta"; return; }
var fc = M.ptParede(ec, cc, Qb.lado * ec.espessura / 2), gc = M.eixoN(ec.rotY), hc = [gc[0] * Qb.lado, gc[1] * Qb.lado];
var ic = { tr: Qb, w: ec, t: k(cc), P: fc, dir: hc, rotY: k(Math.atan2(hc[0], hc[1])), pav: ta.pav };
var jc = za(ic, Nb); if (jc) { if (!Wb) Wb = jc; return; }
Vb = { c: ic, lado: dc === 0 || Pb.correr ? "maçaneta" : "dobradiça" };
});
if (!Vb) {
var Yb = R.porParede[Pb.parede], Zb = null;
(Pb.correr ? [-1, 1] : [-Rb, Rb]).forEach(function (cc, dc) {
if (Zb && dc > 0) return;
var ec = M.ptParede(Yb, Pb.t + cc * Pb.largura / 2, Qb.lado * Yb.espessura / 2);
wa.forEach(function (fc) {
if (fc.w.id === Pb.parede) return;
var gc = p(fc.P, ec); if (gc > Q.intVizinha.valor + 1e-6 || (Zb && gc >= Zb.d)) return;
if (!za(fc, Nb)) Zb = { c: fc, d: gc, lado: dc === 0 ? "vizinha" : "vizinha-dobradica" };
});
});
if (Zb) Vb = { c: Zb.c, lado: Zb.lado, d: Zb.d };
}
if (!Vb) {
var _b = M.ptParede(R.porParede[Pb.parede], Pb.t, Qb.lado * R.porParede[Pb.parede].espessura / 2), $b = null;
wa.forEach(function (cc) { var dc = p(cc.P, _b); if (dc <= Pb.largura / 2 + 1.5 && (!$b || dc < $b.d) && !za(cc, Nb)) $b = { c: cc, d: dc }; });
if ($b) Vb = { c: $b.c, lado: "perto", d: $b.d };
}
}
ya = false;
if (Vb && Xb === 2) Y.push("\"" + ta.nome + "\": o interruptor da porta " + Pb.id + " ficou junto do lavatório — não há outra parede livre perto da porta. Confira a posição.");
if (!Vb) { if (Ob === Gb.length - 1 && !xa.interruptores.lancado) Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": não coube o interruptor junto à porta " + Pb.id + " (" + Wb + "). Lance à mão." }); continue; }
var ac = ma("interruptor", "elei-" + ta.id, ta, Vb.c, Nb, Lb ? "p1" : "s1", { porta: Pb.id, origem: "porta " + Pb.id });
xa.interruptores.lancado++;
ac.regras.push("comanda o ponto de luz do ambiente (" + L.citar(Q.luzMinimo) + ")");
if (/^vizinha/.test(Vb.lado)) ac.regras.push("junto à porta " + Pb.id + ", na parede ao lado" + (Vb.lado === "vizinha" ? " (lado da maçaneta)" : " (lado da dobradiça)") + ", a " + l(Vb.d) + " m do batente: a parede da porta não tinha espaço (" + L.citar(Q.intVizinha) + ")");
else if (Vb.lado === "perto") ac.regras.push("na parede livre mais perto da porta " + Pb.id + " (a " + l(Vb.d) + " m do meio dela): nem o lado da maçaneta, nem além da folha, nem a parede ao lado cabiam");
else ac.regras.push("junto à porta " + Pb.id + ", do lado " + (Vb.lado === "maçaneta" ? "da maçaneta" : "da DOBRADIÇA (o da maçaneta não tinha parede livre)") + ", a " + l(Q.distBatente.valor) + " m do batente (" + L.rotuloNivel(Q.distBatente.nivel) + ")");
ac.regras.push("altura " + l(Nb) + " m (" + L.rotuloNivel(Q.alturaInterruptor.nivel) + ")" + (Lb ? "; ambiente de passagem com 2 acessos: interruptor paralelo (three-way) nas 2 portas — " + L.rotuloNivel("C") : ""));
if (Vb.lado === "dobradiça" || Vb.lado === "vizinha-dobradica") Y.push("\"" + ta.nome + "\": o interruptor " + ac.id + " ficou do lado da dobradiça da porta " + Pb.id + ".");
}
if (Lb && xa.interruptores.lancado === 1) {
var bc = X.filter(function (cc) { return cc.tipo === "interruptor" && cc.ambiente === ta.id; })[0];
W.forEach(function (cc) { if (bc && cc.id === bc.id) cc.tipoId = "s1"; });
if (bc) { bc.tipoId = "s1"; bc.regras.push("só uma porta comportou interruptor: simples (o paralelo precisa do par)"); }
Y.push("\"" + ta.nome + "\": é passagem com " + Gb.length + " portas, mas só uma comportou interruptor — lancei um simples.");
}
}
}
if (ba && va !== "externa") ta.trechos.filter(M.externo).forEach(function (cc) {
var dc = R.porParede[cc.paredeId]; if (!dc) return;
R.vaos.filter(function (ec) { return ec.tipo === "porta" && ec.parede === cc.paredeId && ec.t >= cc.t0 - 0.02 && ec.t <= cc.t1 + 0.02 && !ca[ec.id]; }).forEach(function (ec) {
ca[ec.id] = 1;
var fc = M.eixoN(dc.rotY), gc = [-fc[0] * cc.lado, -fc[1] * cc.lado], hc = k(Math.atan2(gc[0], gc[1])), ic = -cc.lado * dc.espessura / 2, jc = M.ptParede(dc, ec.t, ic);
var kc = function (yc) { return m(n(yc, jc), gc) >= -0.05; };
var lc = h(O && O.familias).some(function (yc) { return yc && /^(ele-lum-|ra-luminaria|ra-ilum-)/.test(String(yc.famId || "")) && Math.abs(i(yc.y, 0) - i(ta.base, 0)) < 1.5 && p([i(yc.x, 0), i(yc.z, 0)], jc) <= 1.5 && kc([i(yc.x, 0), i(yc.z, 0)]); });
if (h(O && O.familias).some(function (yc) { return yc && yc.inst && String(yc.inst.Origem || "").indexOf("iluminação externa da porta " + ec.id + " ") === 0; })) return;
if (lc || R.pontos.some(function (yc) { return yc.kind === "luminaria" && yc.pav === ta.pav && p(yc.p, jc) <= 1.5 && kc(yc.p); }) || aa.some(function (yc) { return yc.kind === "luminaria" && yc.pav === ta.pav && p(yc.P, jc) <= 1.5 && kc(yc.P); })) return;
var mc = Q.alturaArandelaExt.valor, nc = ec.maoDireita ? 1 : -1, oc = ec.largura / 2 + Q.afastArandela.valor, pc = i(dc.comprimento, 0) / 2 - 0.10, qc = null;
var rc = function (yc, zc) { return R.vaos.some(function (Ac) { return Ac.parede === ec.parede && Math.abs(Ac.t - yc) < Ac.largura / 2 + 0.12 && zc > Ac.peitoril - 0.15 && zc < Ac.topo + 0.15; }); };
[ec.t - nc * oc, ec.t + nc * oc].forEach(function (yc, zc) { if (!qc && yc >= -pc && yc <= pc && !rc(yc, mc)) qc = { t: yc, h: mc, lado: zc === 0 ? "do lado da maçaneta" : "do lado da dobradiça" }; });
for (var sc = 1; sc <= 12 && !qc; sc++) [ec.t - nc * (oc + sc * 0.1), ec.t + nc * (oc + sc * 0.1)].forEach(function (yc) { if (!qc && yc >= -pc && yc <= pc && !rc(yc, mc)) qc = { t: yc, h: mc, lado: "na mesma parede, a " + l(Math.abs(yc - ec.t) - ec.largura / 2) + " m do batente" }; });
var tc = k(i(ec.topo, 2.1) + 0.30), uc = ec.correr || /vidro|correr|sacada/i.test(String(ec.famId || "") + " " + String(ec.tipoId || ""));
if (!qc && !uc && tc <= Q.alturaArandelaMax.valor + 1e-6 && tc + 0.12 < i(dc.altura, 2.8)) qc = { t: ec.t, h: tc, lado: "acima da porta" };
if (!qc) { Z.push({ ambiente: ta.id, texto: "\"" + ta.nome + "\": a porta " + ec.id + " dá para fora, mas não há parede livre para a arandela externa ao lado nem acima dela — lance à mão." }); return; }
var vc = ma("luminaria", "elel-ext-" + ta.id, ta, { w: dc, t: k(qc.t), P: M.ptParede(dc, qc.t, ic), dir: gc, rotY: hc, s: 0 }, qc.h, "led6",
{ famId: "ele-lum-tartaruga", externa: true, porta: ec.id, origem: "iluminação externa da porta " + ec.id + " (padrão RA)", inst: { Ambiente_ligacao: String(ta.id) } });
xa.externa = (xa.externa || 0) + 1;
vc.regras.push("porta " + ec.id + " dá para fora: arandela externa (tartaruga E27, LED 6 W — SINAPI 97607) do lado de fora, " + qc.lado + ", a " + l(qc.h) + " m do piso — " + L.rotuloNivel("C") + " (padrão RA de iluminação externa)");
vc.regras.push("comando: o interruptor do " + ta.nome + " junto a esta porta, tecla própria (\"Ligar a iluminação\" faz o comando Externa)");
var wc = X.filter(function (yc) { return yc.tipo === "interruptor" && yc.ambiente === ta.id && yc.porta === ec.id; })[0];
if (wc && (wc.tipoId === "s1" || wc.tipoId === "s2")) {
var xc = wc.tipoId === "s1" ? "s2" : "s3";
W.forEach(function (yc) { if (yc.op === "familia" && yc.id === wc.id) yc.tipoId = xc; });
wc.tipoId = xc; wc.regras.push("uma tecla a mais para a arandela externa " + vc.id + " (padrão RA)");
}
});
});
xa.caixas = { retiradas: [], levadas: [] };
R.caixas.filter(function (cc) { return cc.auto && !cc.dono && /-cx$/.test(cc.id) && cc.amb === ta.id && !Aa[cc.id]; }).forEach(function (cc) {
var dc = R.pontos.filter(function (hc) { return hc.id === cc.id.replace(/-cx$/, ""); })[0];
if (dc && !dc.caixa) {
var ec = dc.kind === "luminaria", fc = ec ? dc.p : o(dc.p, dc.dir, -0.03);
var gc = { op: "peca", id: cc.id, peca: cc.peca, sistema: "eletrica", material: "pvc", x: k(fc[0]), y: k(dc.y + dc.h), z: k(fc[1]), rotY: ec ? 0 : k(dc.rotY) };
if (!ec) gc.alturaPiso = k(dc.h);
W.push(gc); dc.caixa = cc.id; xa.caixas.levadas.push(cc.id);
Y.push("\"" + ta.nome + "\": a caixa " + cc.id + " foi para trás do ponto " + dc.id + " (o ponto tinha sido movido sem ela).");
} else {
W.push({ op: "apagar", id: cc.id }); xa.caixas.retiradas.push(cc.id);
Y.push("\"" + ta.nome + "\": a caixa " + cc.id + " estava sem o ponto (apagado) — retirada, para não ser orçada à toa.");
}
});
_.push(xa);
});
var qa = {};
R.aparelhos.filter(function (ta) { return !ta.amb; }).forEach(function (ta) {
var ua = L.comPlaca ? L.comPlaca(ta.def, ta.f && ta.f.inst, ta.va, ta.irmaos) : ta.def, va = L.tueDe(ua, i(ta.f.inst && ta.f.inst.Capacidade_BTUh, i(ta.va.Capacidade_BTUh, 0)), Q), wa = Q.distTue.valor;
var xa = "elee-" + ta.chave, ya = function (Aa) { return (Aa.id === xa || !Aa.auto) && Aa.pav === ta.pav && p(Aa.p, ta.p) <= wa + 1e-6; };
var za = R.pontos.filter(function (Aa) { return Aa.kind === "tomada" && !qa[Aa.id] && ya(Aa) && E(va, Aa); })[0] ||
R.caixas.filter(function (Aa) { return !Aa.dono && !qa[Aa.id] && ya(Aa) && E(va, Aa); })[0];
if (za) { qa[za.id] = 1; return; }
Z.push({ ambiente: null, aparelho: ta.id, texto: ua.rotulo + " (" + ta.id + ") fica fora de todo ambiente do modelo (sobre a laje, no telhado ou na área externa sem ambiente): o lançador não põe ponto fora de cômodo — lance à mão " +
(va.tom && va.tom.ligacao === "direta" ? "a ligação direta" : "a tomada de uso específico") + " a até " + l(wa) + " m dele" + (va.potW ? " (" + l(va.potW) + " W)" : "") + "." });
});
var ra = W.length ? { op: "lote", id: "ele-" + (K.loteId || Date.now().toString(36)), origem: "pontos-eletricos", pedido: "Lançar pontos elétricos", ops: W } : null;
var sa = { luminarias: 0, tug: 0, tue: 0, interruptores: 0, ambientes: ka.length };
X.forEach(function (ta) { if (ta.tipo === "luminaria") sa.luminarias++; else if (ta.tipo === "interruptor") sa.interruptores++; else if (ta.uso === "TUE") sa.tue++; else sa.tug++; });
Z.push({ ambiente: null, texto: "Circuitos, quadro de distribuição, eletroduto, cabo e disjuntor: rode Instalações › Circuitos e quadro (NBR 5410:2004). O orçamento dos pontos tem o dispositivo e a caixa; eletroduto, cabo, disjuntor, DR e DPS entram com os circuitos." });
return { ok: true, lote: ra, ops: W, itens: X, porAmbiente: _, avisos: Y, pendencias: Z, criterios: Q, leitura: R, resumo: sa };
}
var J = { leitura: w, candidatos: x, verificar: z, perimetroDe: y, passagens: B, maiorTrecho: D, gerar: I, posicoesLuz: H, PREFIXO: v, distPol: r, serveTue: E };
a.EleAuto = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
