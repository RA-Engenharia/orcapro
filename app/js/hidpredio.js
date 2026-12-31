/*RA:1b04d5577fc4e917706fdf05f6c41e25:de78f15e28617e253bb24243536459ef*/
(function (a) {
"use strict";
function b(F, G) { if (a[F]) return a[F]; if (typeof require === "function") { try { return require(G); } catch (H) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("BimEdit", "./bimedit.js"); }
function e() { return b("HidNormas", "./hidnormas.js"); }
function f() { return b("HidKit", "./hidkit.js"); }
function g() { return b("HidAmbiente", "./hidambiente.js"); }
function h() { return b("HidRota", "./hidrota.js"); }
function i() { return b("HidRede", "./hidrede.js"); }
function j(F) { return Array.isArray(F) ? F : []; }
function k(F, G) { if (F === null || F === undefined || F === "") return G; var H = Number(F); return isFinite(H) ? H : G; }
function l(F) { return F == null ? F : JSON.parse(JSON.stringify(F)); }
var m = 10000;
function n(F) { return Math.round(F * m) / m; }
function o(F) { return (Math.round(F * 100) / 100).toFixed(2).replace(".", ","); }
var p = 1e-6;
function q(F, G) { var H = F.x - G.x, I = F.z - G.z; return Math.sqrt(H * H + I * I); }
function r(F) { return F / 1000 / 2; }
var s = {
recuoShaft: 0.10,
buscaLado: 1.50,
meiaBacia: 0.20,
passoShaft: 0.10,
lugaresShaft: 12,
afastPrumadas: 0.20,
peQueda: 0.40,
peMin: 0.50,
buscaParede: 0.80,
passoBusca: 0.01,
tolNivel: 0.10,
raioUnidade: 4.0,
margemNo: 0.05,
acimaUltimoPiso: 0.30,
tocoAF: 0.10,
afBase: 0.10,
registroAcima: 0.20,
tocoBarrilete: 0.15
};
function t(F, G) { return F && F[G] != null && isFinite(Number(F[G])) ? Number(F[G]) : s[G]; }
function u(F, G) {
if (!G) return { x: F.x, z: F.z };
var H = G.p1, I = G.p2, J = I.x - H.x, K = I.z - H.z, L = Math.sqrt(J * J + K * K); if (!(L > p)) return { x: F.x, z: F.z };
var M = J / L, N = K / L, O = F.x - H.x, P = F.z - H.z, Q = O * M + P * N;
return { x: n(H.x + 2 * Q * M - O), z: n(H.z + 2 * Q * N - P) };
}
function v(F, G) {
if (!G) return F;
var H = G.p2.x - G.p1.x, I = G.p2.z - G.p1.z, J = Math.sqrt(H * H + I * I); if (!(J > p)) return F;
var K = H / J, L = I / J, M = Math.sin(F), N = Math.cos(F), O = M * K + N * L;
return n(Math.atan2(2 * O * K - M, 2 * O * L - N));
}
function w(F) {
return j(F.caixas).filter(function (G) { return G && G.tipo === "parede" && !G.shaft; }) .map(function (G) {
var H = Math.cos(k(G.rotY, 0)), I = Math.sin(k(G.rotY, 0)), J = k(G.comprimento, 0) / 2, K = k(G.altura, 0);
return { id: G.id, p1: { x: G.cx - J * H, z: G.cz + J * I }, p2: { x: G.cx + J * H, z: G.cz - J * I }, espessura: k(G.espessura, 0), base: n(G.cy - K / 2), altura: K, topo: n(G.cy + K / 2) };
});
}
function x(F, G, H, I) {
var J = 0, K = 0; G.forEach(function (O) { J += k(O.x, 0); K += k(O.z, 0); }); J /= G.length || 1; K /= G.length || 1;
var L = t(I, "raioUnidade"), M = t(I, "tolNivel"), N = [];
w(F).forEach(function (O) {
var P = { x: (O.p1.x + O.p2.x) / 2, z: (O.p1.z + O.p2.z) / 2 };
if (q(P, { x: J, z: K }) > L || O.base < H - M) return;
if (!N.some(function (Q) { return Math.abs(Q - O.base) <= M; })) N.push(O.base);
});
N.sort(function (O, P) { return O - P; });
if (!N.length || Math.abs(N[0] - H) > M) N.unshift(H); else N[0] = H;
return N;
}
function y(F, G, H, I) {
var J = f(), K = H.filter(function (ua) { return /^bacia/.test(String(J.tipoDaFamilia(ua.famId, ua.tipoId) || "")); })[0];
if (!K) return { erro: "a unidade não tem bacia sanitária: informe o shaft (parametros.shaft)", lista: [] };
var L = k(K.rotY, 0), M = { x: -Math.sin(L), z: -Math.cos(L) }, N = k(K.y, 0) + t(I, "margemNo") * 2, O = null;
var P = { x: k(K.x, 0), z: k(K.z, 0) };
for (var Q = 0; Q <= t(I, "buscaParede") + p && !O; Q += t(I, "passoBusca")) O = J._int.paredeDe(F, { x: P.x + M.x * Q, z: P.z + M.z * Q }, N);
if (!O) return { erro: "nenhuma parede atrás da bacia " + K.id + " (até " + o(t(I, "buscaParede")) + " m): informe o shaft (parametros.shaft)", lista: [] };
var R = O.p2.x - O.p1.x, S = O.p2.z - O.p1.z, T = Math.sqrt(R * R + S * S), U = { x: R / T, z: S / T };
var V = (P.x - O.p1.x) * U.x + (P.z - O.p1.z) * U.z, W = { x: O.p1.x + U.x * V, z: O.p1.z + U.z * V }, X = { x: W.x - M.x * O.esp / 2, z: W.z - M.z * O.esp / 2 };
var Y = { x: -M.x, z: -M.z }, Z = t(I, "recuoShaft"), _ = t(I, "afastPrumadas"), $ = t(I, "passoShaft"), aa = null, ba = [];
[1, -1].forEach(function (ua) {
for (var va = 0; va <= t(I, "buscaLado") + p; va += t(I, "passoBusca")) {
var wa = { x: X.x + Y.x * Z + U.x * ua * va, z: X.z + Y.z * Z + U.z * ua * va }, xa = J._int.paredeDe(F, wa, N);
if (xa && xa.id !== O.id) { if (!aa || va < aa.d) aa = { sg: ua, d: va, w: xa }; return; }
}
});
function ca(ua, va, wa) { return { x: n(ua.x + va.x * wa), z: n(ua.z + va.z * wa) }; }
if (aa) {
var da = ca(X, U, aa.sg * aa.d), ea = ca(da, { x: -U.x * aa.sg, z: -U.z * aa.sg }, Z), fa = 0;
for (var ga = Z; ga <= t(I, "buscaLado") + p; ga += t(I, "passoBusca")) { var ha = J._int.paredeDe(F, ca(ea, Y, ga), N); if (ha && ha.id !== O.id && ha.id !== aa.w.id) { fa = ga; break; } fa = ga; }
for (var ia = Z; ia + 2 * _ <= fa - Z + p; ia += $) {
var ja = ca(ea, Y, ia + 2 * _);
ba.push({ tq: ja, cv: ca(ja, Y, -_), af: ca(ja, Y, -2 * _), parede: O.id, onde: "ao longo da parede " + aa.w.id + " (canto com a " + O.id + "), a " + o(ia + 2 * _) + " m da parede de trás", atras: M, bacia: K.id });
}
}
var ka = 0, la = 0;
H.forEach(function (ua) { J._int.conectores(G, ua).forEach(function (va) { if (va.sistema === "agua_fria") { ka += (va.x - P.x) * U.x + (va.z - P.z) * U.z; la++; } }); });
var ma = I && (I._ladoShaft === 1 || I._ladoShaft === -1) ? I._ladoShaft : (la && ka / la > 0 ? -1 : 1), na = G ? G(K.famId, K.tipoId, K.inst || {}) : null, oa = na && na.caixa ? Math.max(Math.abs(k(na.caixa.x0, 0)), Math.abs(k(na.caixa.x1, 0))) : t(I, "meiaBacia");
var pa = { x: U.x * ma, z: U.z * ma };
var qa = [];
for (var ra = 0; ra < t(I, "lugaresShaft"); ra++) {
var sa = ca(ca(X, Y, Z), pa, oa + Z + 2 * _ + ra * $);
if (aa && ma === aa.sg && q(sa, P) > q(ca(X, U, aa.sg * aa.d), P) + p) break;
qa.push({ tq: sa, cv: ca(sa, pa, -_), af: ca(sa, pa, -2 * _), parede: O.id, onde: "contra a parede " + O.id + ", ao lado da bacia", atras: M, bacia: K.id });
}
var ta = I && (I._ladoShaft === 1 || I._ladoShaft === -1) ? qa.concat(ba) : ba.concat(qa);
return { lista: ta.slice(0, t(I, "lugaresShaft")) };
}
function z(F, G) {
var H = u(F.tq, G), I = F.atras ? u({ x: F.tq.x + F.atras.x, z: F.tq.z + F.atras.z }, G) : null;
return { tq: H, af: u(F.af, G), cv: u(F.cv, G), parede: F.parede, onde: F.onde, atras: I ? { x: n(I.x - H.x), z: n(I.z - H.z) } : null, espelhado: true };
}
function A(F) { var G = {}; F.forEach(function (H, I) { if (H && (H.op === "apagar" || H.op === "desanotar") && H.id != null) G[H.id] = I; }); return G; }
function B(F, G) {
var H = f(), I = H.achatar(F), J = A(I), K = {}, L = {}, M = {}, N = { acessorio: 0, trecho: 1, peca: 2, familia: 3, anotar: 4, criar: 5 }, O = [];
I.forEach(function (P, Q) { if (P && P.predio === G && P.predioParte === "copia" && P.op === "familia" && !(J[P.id] > Q)) { K[String(P.id)] = 1; L["amb" + P.id] = 1; } });
I.forEach(function (P, Q) {
if (!P || P.id == null || P.op === "apagar" || P.op === "desanotar" || N[P.op] == null || J[P.id] > Q) return;
if (P.predio === G || (P.kit != null && K[String(P.kit)]) || (P.amb != null && L[String(P.amb)])) M[P.id] = P.op;
});
Object.keys(M).sort(function (P, Q) { return N[M[P]] - N[M[Q]]; }).forEach(function (P) { O.push({ op: M[P] === "anotar" ? "desanotar" : "apagar", id: P, predio: G, predioParte: "limpar" }); });
return O;
}
function C(F, G) {
var H = f(), I = b("HidEmbutido", "./biminstembutido.js"), J = d(), K = G.S, L = G.par, M = G.pid, N = [];
if (!(I && J && J.parede && G.atras)) return null;
var O = G.atras, P = Math.sqrt(O.x * O.x + O.z * O.z); if (!(P > p)) return null;
O = { x: O.x / P, z: O.z / P };
var Q = { x: -O.x, z: -O.z }, R = { x: -O.z, z: O.x }, S = I.GEO.folgaEnchimento;
var T = b("HidGeo", "./biminstgeo.js");
function U($, aa) { try { var ba = T && T.cotasTubo ? T.cotasTubo($, aa) : null; if (ba && ba.de > 0) return ba.de / 2000; } catch (ca) {} return aa / 2000; }
var V = j(G.pts).map(function ($) { return { p: $.p, r: U($.mat, $.dn) }; });
function W($) { var aa = $.x - K.x, ba = $.z - K.z; return { s: aa * R.x + ba * R.z, f: aa * Q.x + ba * Q.z }; }
var X = Infinity, Y = -Infinity, Z = Infinity, _ = -Infinity;
V.forEach(function ($) { var aa = W($.p); X = Math.min(X, aa.s - $.r - S); Y = Math.max(Y, aa.s + $.r + S); Z = Math.min(Z, aa.f - $.r - S); _ = Math.max(_, aa.f + $.r + S); });
j(G.pavs).forEach(function ($, aa) {
var ba = n($ + t(L, "margemNo") * 4), ca = I.paredeAtras(F, { x: K.x, y: ba, z: K.z }, O, { alcance: _ - Z + 1 });
if (!ca) return;
var da = -ca.face, ea = X, fa = Y, ga = { "1": false, "-1": false };
[1, -1].forEach(function (ta) { var ua = I.paredeAtras(F, { x: K.x, y: ba, z: K.z }, { x: R.x * ta, z: R.z * ta }, { alcance: Math.abs(ta > 0 ? Y : X) + S }); if (ua) { ga[String(ta)] = true; if (ta > 0) fa = ua.face; else ea = -ua.face; } });
var ha = H._int.tetoDe(F, { x: K.x, z: K.z }, $), ia = n(ha.y);
if (!(ia > $ + t(L, "margemNo"))) return;
var ja = (ea + fa) / 2, ka = n(fa - ea), la = _ - da;
var ma = { x: n(K.x + R.x * ja + Q.x * da), z: n(K.z + R.z * ja + Q.z * da) }, na = { x: n(K.x + R.x * ja + Q.x * _), z: n(K.z + R.z * ja + Q.z * _) };
var oa = J.parede(ma, na, ka, n(ia - $), $); if (!oa) return;
oa.drywall = true; oa.shaft = { prumada: M, faces: 1 + (ga["1"] ? 0 : 1) + (ga["-1"] ? 0 : 1) };
var pa = ka + (ga["1"] ? 0 : la) + (ga["-1"] ? 0 : la), qa = n(pa / Math.max(la, p));
var ra = M + "-shaft-p" + aa, sa = I.SINAPI.drywallFace;
N.push(G.marca({ op: "criar", id: ra, caixa: oa }));
N.push(G.marca({ op: "orcar", id: ra, servicos: [{ codigo: sa[0], medida: "area", fator: qa, rotulo: (G.rotulo || "Shaft " + M) + " (drywall, face simples)" }] }));
});
return { ops: N, fol: S, sinapi: I.SINAPI.drywallFace };
}
function D(F) {
F = F || {};
var G = F.parametros || {}, H = String(F.id || "predio1"), I = j(F.ops), J = F.avaliarFam;
var K = { ok: false, id: H, ops: [], unidades: [], prumadas: [], ambientes: [], avisos: [], pendencias: [], decisoes: [], normas: [] };
function L(Ta, Ua, Va, Wa) { K.pendencias.push({ chave: Ta, motivo: Ua, texto: Ua, elementos: j(Va), acao: Wa || null }); }
function M(Ta, Ua, Va) { K.avisos.push({ texto: Ta, elementos: j(Ua), acao: Va || null }); }
function N(Ta, Ua) { var Va = K.decisoes.filter(function (Wa) { return Wa.id === Ta; })[0]; if (Va) { Va.texto += " " + Ua; return; } K.decisoes.push({ id: Ta, texto: Ua }); }
var O = f(), P = g(), Q = c(), R = h(), S = i(), T = e();
if (!O || !P || !Q || !R || !d() || !T) { L("predio.motores", "motores não carregados (HidKit, HidAmbiente, BimInst, HidRota, BimEdit, HidNormas)"); return K; }
var U = T.contexto();
var V = B(I, H);
function W() { return d().aplicar(V.length ? I.concat([{ op: "lote", id: "previa-" + H, ops: V }]) : I); }
function X() { return I.concat([{ op: "lote", id: "previa-" + H, ops: V.slice() }]); }
var Y = W();
var Z = j(F.unidade).map(function (Ta) { return j(Y.familias).filter(function (Ua) { return String(Ua.id) === String(Ta); })[0]; }).filter(function (Ta) { return Ta && O.tipoDaFamilia(Ta.famId, Ta.tipoId); });
if (!Z.length) { L("predio.unidade", "selecione os aparelhos da unidade (o apartamento) a replicar"); return K; }
var _ = Z.filter(function (Ta) { return /^bacia/.test(String(O.tipoDaFamilia(Ta.famId, Ta.tipoId) || "")); })[0] || Z[0];
var $ = O._int.pisoDe(Y, J, _, null); if (!$.ok) { L("predio.piso", $.motivo, [_.id]); return K; }
var aa = $.y;
var ba = j(F.pavimentos).length ? j(F.pavimentos).map(function (Ta) { return n(k(Ta, 0)); }).sort(function (Ta, Ua) { return Ta - Ua; }) : x(Y, Z, aa, G);
if (Math.abs(ba[0] - aa) > t(G, "tolNivel")) ba.unshift(aa);
var ca = F.eixo && F.eixo.p1 && F.eixo.p2 ? { p1: { x: k(F.eixo.p1.x, 0), z: k(F.eixo.p1.z, 0) }, p2: { x: k(F.eixo.p2.x, 0), z: k(F.eixo.p2.z, 0) } } : null;
if (ba.length < 2 && !ca) { L("predio.pavimentos", "nenhum outro pavimento com paredes na planta da unidade e nenhum eixo de espelho: modele as paredes do pavimento-tipo (ou escolha o eixo)", Z.map(function (Ta) { return Ta.id; })); return K; }
var da = [{ id: "p0", k: 0, y: aa, esp: false, base: true, fams: Z.map(function (Ta) { return String(Ta.id); }) }];
ba.forEach(function (Ta, Ua) {
if (Ua > 0) da.push({ id: "p" + Ua, k: Ua, y: Ta, esp: false, fams: [] });
if (ca) da.push({ id: "p" + Ua + "e", k: Ua, y: Ta, esp: true, fams: [] });
});
da.forEach(function (Ta) {
if (Ta.base) return;
Z.forEach(function (Ua) {
var Va = u({ x: k(Ua.x, 0), z: k(Ua.z, 0) }, Ta.esp ? ca : null), Wa = Ta.id + "-" + Ua.id;
var Xa = { op: "familia", id: Wa, famId: Ua.famId, tipoId: Ua.tipoId, x: Va.x, y: n(k(Ua.y, 0) - aa + Ta.y), z: Va.z, rotY: v(k(Ua.rotY, 0), Ta.esp ? ca : null), inst: l(Ua.inst || {}), predio: H, predioParte: "copia", predioUn: Ta.id };
V.push(Xa); Ta.fams.push(Wa);
});
});
N("predio.unidades", "Unidade " + Z.map(function (Ta) { return Ta.id; }).join(", ") + " (piso " + o(aa) + " m) replicada em " + (ba.length - 1) + " pavimento(s) acima (" + ba.slice(1).map(o).join("; ") + " m)" + (ca ? " e ESPELHADA pelo eixo (" + o(ca.p1.x) + "; " + o(ca.p1.z) + ") – (" + o(ca.p2.x) + "; " + o(ca.p2.z) + ") em todos os pavimentos" : "") + ": " + (da.length - 1) + " unidade(s) nova(s).");
Y = W();
da.forEach(function (Ta) {
if (Ta.base) return;
Ta.fams.forEach(function (Ua) {
var Va = O.gerar({ estado: Y, avaliarFam: J, famInst: Ua, parametros: G });
Va.pendencias.forEach(function (Wa) { L(Wa.chave, Ua + ": " + Wa.motivo, [Ua]); });
if (Va.ops.length) { Va.ops.forEach(function (Wa) { V.push(Wa); }); Y = W(); }
});
});
var ea = S ? S.terrenoDe(Y, G) : null, fa = ea ? ea.y : aa;
var ga = j(Y.caixas).filter(function (Ta) { return Ta && (Ta.tipo === "parede" || Ta.tipo === "laje"); }).map(function (Ta) { return Ta.cy + k(Ta.altura, 0) / 2; });
var ha = ga.length ? n(Math.max.apply(null, ga)) : n(ba[ba.length - 1] + O._int.geo(null, "peDireito"));
var ia = { terminal: function (Ta, Ua) { var Va = U.consulta("es8160.terminal_ventilacao", { parametro: Ta }, "valor", Ua); return Va.ok ? k(Va.valor, null) : null; } };
var ja = P._int.topoVentilacao(Y, ba[ba.length - 1], O._int.tetoDe(Y, Z[0], ba[ba.length - 1]), ia);
if (ja.pend) L(ja.pend.chave, ja.pend.motivo, [H]);
var ka = n(ja.y), la = U.linhas("es.tubo_queda", null, "tubo de queda"), ma = U.linhas("es.coluna_ventilacao", null, "coluna de ventilação");
var na = null, oa = Q.MATERIAIS.pvc_esgoto, pa = Q.MATERIAIS.pvc_soldavel, qa = U.consulta("es8160.ventilacao_regras", { parametro: "aclive_min_pct" }, "valor", "ventilação: aclive");
var ra = qa.ok ? k(qa.valor, 0) / 100 : 0;
var sa = S ? S.baldrames(Y, G) : { lista: [] }, ta = G.baldrameModo === "atravessar" ? "atravessar" : "por_baixo";
var ua = P._int.noPavimento(R.obstaculosDoBim(Y, null), fa, G).paredes;
var va = ba.length > 1 ? n(fa + (ba[1] - fa) / 2) : null;
function wa(Ta, Ua) {
function Va(Eb, Fb) { if (Ua) N(Eb, Fb); }
function Wa(Eb, Fb, Gb, Hb) { if (Ua) L(Eb, Fb, Gb, Hb); }
function Xa(Eb, Fb, Gb) { if (Ua) M(Eb, Fb, Gb); }
var Ya = Ta.unidades.filter(function (Eb) { return Eb.y > fa + t(G, "tolNivel"); });
if (!Ya.length) { if (Ta.unidades.length && Ua) Va("predio.sem_prumada", "Unidade(s) " + Ta.unidades.map(function (Eb) { return Eb.id; }).join(", ") + " só no térreo: sem tubo de queda (cada uma vai à rede pela espera própria)."); return null; }
var Za = 0, _a = 0, $a = {};
Ya.forEach(function (Eb) {
$a[Eb.k] = 1;
Eb.fams.forEach(function (Fb) {
var Gb = j(Y.familias).filter(function (Jb) { return String(Jb.id) === Fb; })[0] || Z.filter(function (Jb) { return Eb.base && String(Jb.id) === Fb; })[0]; if (!Gb) return;
var Hb = O.tipoDaFamilia(Gb.famId, Gb.tipoId), Ib = U.consulta("es.aparelhos", { aparelho: Hb }, "uhc", "tubo de queda: UHC de " + Hb); if (Ib.ok) Za += k(Ib.valor, 0);
O._int.conectores(J, Gb).forEach(function (Jb) { if (Jb.sistema === "esgoto") _a = Math.max(_a, k(Jb.dn, 0)); });
});
});
var ab = Object.keys($a).length;
var bb = j(la).filter(function (Eb) { return Eb.pavimentos_max !== "*" && k(Eb.pavimentos_max, -1) >= ab; }).length ? function (Eb) { return Eb.pavimentos_max !== "*" && k(Eb.pavimentos_max, -1) >= ab; } : function (Eb) { return Eb.pavimentos_max === "*"; };
var cb = j(la).filter(function (Eb) { return bb(Eb) && k(Eb.uhc_max, -1) >= Za && k(Eb.dn, 0) >= _a; }).sort(function (Eb, Fb) { return Eb.dn - Fb.dn; })[0];
if (!cb) { Wa("es.tubo_queda", "DN do tubo de queda " + Ta.id + " sem linha na Tabela 6 para " + Za + " UHC", [Ta.id]); return null; }
var db = (oa.dns || []).filter(function (Eb) { return Eb >= cb.dn; })[0] || cb.dn;
na = Q.declMinDn("esgoto", db) / 100;
var eb = Ta.sh.tq, fb = P._int.esperaFora(ua, eb, G, Y.hidRedes) || { x: eb.x + Ta.sh.atras.x * t(G, "peMin"), z: eb.z + Ta.sh.atras.z * t(G, "peMin") };
if (q(eb, fb) < t(G, "peMin")) { var gb = fb.x - eb.x, hb = fb.z - eb.z, ib = Math.sqrt(gb * gb + hb * hb); if (!(ib > p)) { gb = (Ta.sh.atras || { x: 0, z: -1 }).x; hb = (Ta.sh.atras || { x: 0, z: -1 }).z; ib = 1; } fb = { x: n(eb.x + gb / ib * t(G, "peMin")), z: n(eb.z + hb / ib * t(G, "peMin")) }; }
var jb = n(fa - t(G, "peQueda")), kb = q(eb, fb);
var lb = S ? S.cruzamentos({ x: eb.x, y: jb, z: eb.z }, { x: fb.x, y: jb - kb * na, z: fb.z }, r(db), sa.lista).filter(function (Eb) { return Eb.atravessa; }) : [];
if (lb.length && ta === "por_baixo") {
var mb = Math.min.apply(null, lb.map(function (Eb) { return Eb.b.yBase - S.GEO_REDE.folgaBaldrame - r(db) + na * q(eb, Eb.ponto); }));
if (mb < jb) { jb = n(mb); Va("predio.baldrame", "Pé do tubo de queda " + Ta.id + " a " + o(jb) + " m: passa POR BAIXO da viga baldrame " + lb.map(function (Eb) { return Eb.b.id; }).join(", ") + " com " + o(S.GEO_REDE.folgaBaldrame) + " m de folga."); }
}
var nb = Ta.id, ob = [];
var pb = n(ba[ba.length - 1] + t(G, "acimaUltimoPiso"));
ob.push({ op: "trecho", id: nb + "-tq", sistema: "esgoto", material: "pvc_esgoto", dn: db, p1: { x: eb.x, y: pb, z: eb.z }, p2: { x: eb.x, y: jb, z: eb.z }, continua: "p1", predio: H, predioParte: "tq" });
function qb(Eb, Fb, Gb) {
var Hb = Q.PECAS && Q.PECAS.terminal_ventilacao;
if (Hb && j(Hb.dns).indexOf(String(Fb)) >= 0) { ob.push({ op: "peca", id: Eb, peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(Fb), x: n(Gb.x), y: n(Gb.y), z: n(Gb.z), predio: H, predioParte: "terminal" }); return true; }
L("predio.terminal", "terminal de ventilação DN " + Fb + " sem peça no catálogo: a ponta " + Eb + " ficou aberta", [Eb]); return false;
}
var rb = { op: "trecho", id: nb + "-vp", sistema: "ventilacao", material: "pvc_esgoto", dn: db, p1: { x: eb.x, y: pb, z: eb.z }, p2: { x: eb.x, y: ka, z: eb.z }, continua: "ambos", predio: H, predioParte: "ventilador_primario" };
ob.push(rb);
if (qb(nb + "-vp-terminal", db, rb.p2)) rb.continua = "p1";
ob.push({ op: "trecho", id: nb + "-pe", sistema: "esgoto", material: "pvc_esgoto", dn: db, p1: { x: eb.x, y: jb, z: eb.z }, p2: { x: n(fb.x), y: n(jb - kb * na), z: n(fb.z) }, continua: "p2", predio: H, predioParte: "pe" });
if (lb.length && ta === "atravessar") lb.forEach(function (Eb, Fb) {
ob.push({ op: "anotar", id: nb + "-furo" + (Fb + 1), x: Eb.ponto.x, y: n(Eb.b.yTopo + S.GEO_REDE.folgaBaldrame), z: Eb.ponto.z, texto: "Furo em viga baldrame " + Eb.b.id + ": pé do tubo de queda DN " + db + " com tubo-camisa — verificar com o projeto estrutural", predio: H, predioParte: "furo" });
Xa("furo em viga: verificar com o projeto estrutural (pé do tubo de queda " + nb + " na viga " + Eb.b.id + ")", [nb + "-pe"], { tipo: "parametro", campo: "baldrame" });
});
var sb = Ta.sh.cv, tb = null, ub = ka - va;
var vb = j(ma).filter(function (Eb) { return k(Eb.dn_tubo_queda_ou_ramal_esgoto_mm, 0) === cb.dn && k(Eb.uhc, -1) >= Za; }).sort(function (Eb, Fb) { return Eb.uhc - Fb.uhc; })[0];
if (vb) [40, 50, 75, 100, 150, 200, 250, 300].some(function (Eb) { var Fb = vb["ventilador_dn" + Eb + "_m"]; if (Fb != null && k(Fb, -1) >= ub) { tb = Eb; return true; } return false; });
if (tb == null) { Wa("es.coluna_ventilacao", "DN da coluna de ventilação " + nb + " sem linha na Tabela 2 (TQ DN " + cb.dn + ", " + Za + " UHC, " + o(ub) + " m)", [nb]); tb = db; }
tb = (oa.dns || []).filter(function (Eb) { return Eb >= tb; })[0] || tb;
var wb = n(va + q(eb, sb));
ob.push({ op: "trecho", id: nb + "-cvl", sistema: "ventilacao", material: "pvc_esgoto", dn: tb, p1: { x: eb.x, y: va, z: eb.z }, p2: { x: sb.x, y: wb, z: sb.z }, continua: "p1", predio: H, predioParte: "cv_ligacao" });
var xb = { op: "trecho", id: nb + "-cv", sistema: "ventilacao", material: "pvc_esgoto", dn: tb, p1: { x: sb.x, y: wb, z: sb.z }, p2: { x: sb.x, y: ka, z: sb.z }, continua: "p2", predio: H, predioParte: "cv" };
ob.push(xb);
if (qb(nb + "-cv-terminal", tb, xb.p2)) delete xb.continua;
var yb = b("HidBarrilete", "./hidbarrilete.js"), zb = Ta.sh.af, Ab = Math.max(pa.dn, yb && yb.GEO_BAR ? k(yb.GEO_BAR.dnMinColuna, 0) : 0), Bb = n(fa + t(G, "afBase"));
var Cb = { op: "trecho", id: nb + "-af", sistema: "agua_fria", material: "pvc_soldavel", dn: Ab, p1: { x: zb.x, y: ha, z: zb.z }, p2: { x: zb.x, y: Bb, z: zb.z }, continua: "p1", predio: H, predioParte: "af" };
ob.push(Cb);
var Db = C(Y, { S: eb, atras: Ta.sh.atras, pavs: ba, par: G, pid: nb, rotulo: "Shaft das prumadas " + nb, pts: [{ p: eb, mat: "pvc_esgoto", dn: db }, { p: sb, mat: "pvc_esgoto", dn: tb }, { p: zb, mat: "pvc_soldavel", dn: Ab }],
marca: function (Eb) { Eb.predio = H; Eb.predioParte = "shaft"; return Eb; } });
if (Db) { Db.ops.forEach(function (Eb) { ob.push(Eb); });
Va("predio.shaft", "Shaft das prumadas " + nb + " (tubo de queda, ventilação e água fria) fechado em drywall de face simples em cada pavimento (SINAPI " + Db.sinapi[0] + ": " + Db.sinapi[2].split(",")[0].toLowerCase() + "), com " + Math.round(Db.fol * 100) + " cm de folga em volta dos tubos — o tubo não fica aparente no cômodo."); }
Ta.prumada = { id: nb, tq: nb + "-tq", vp: nb + "-vp", cv: nb + "-cv", af: nb + "-af", opAF: Cb, dnTQ: db, dnCV: tb, dnAF: Ab, uhc: Za, pavimentos: ab, x: eb.x, z: eb.z, yPe: jb, yTopo: ka, espera: { x: n(fb.x), z: n(fb.z) } };
Va("predio.tubo_queda", "Tubo de queda " + nb + " DN " + db + " (NBR 8160 Tabela 6: " + Za + " UHC em " + ab + " pavimento(s), linha '" + (cb.pavimentos_max === "*" ? "mais de " : "até ") + (cb.pavimentos_max === "*" ? "3" : cb.pavimentos_max) + " pavimentos'; ≥ o maior ramal DN " + _a + "), do pé a " + o(jb) + " m ao terminal a " + o(ka) + " m (" + ja.origem + "): esgoto até acima do piso do último pavimento (" + o(pb) + " m) e, acima, o ventilador primário DN " + db + "; pé na horizontal a " + o(na * 100) + " % até a espera em (" + o(fb.x) + "; " + o(fb.z) + ") — a linha da rede leva a uma caixa de inspeção.");
Va("predio.coluna_ventilacao", "Coluna de ventilação " + nb + "-cv DN " + tb + " (Tabela 2: TQ DN " + cb.dn + ", " + Za + " UHC, " + o(ub) + " m), ligada ao TQ a " + o(va) + " m — abaixo do ramal mais baixo — e com terminal próprio acima da cobertura; os ventiladores de cada unidade chegam nela sob o teto.");
Va("predio.coluna_af", "Coluna de água fria " + nb + "-af do barrilete (topo da obra, " + o(ha) + " m — a ligação ao reservatório fica pendente) até a ligação mais baixa; DN " + Ab + ", o mínimo da coluna: o dimensionamento (NBR 5626) confere pela soma dos pesos e pode aumentar.");
return { novas: ob, prumada: Ta.prumada };
}
var xa = G.shaft && G.shaft.tq ? { lista: [G.shaft] } : y(Y, J, Z, G);
if (xa.erro || !xa.lista.length) { L("predio.shaft", xa.erro || "nenhum lugar para o shaft", [_.id], { tipo: "parametro", campo: "shaft" }); return K; }
var ya = da.filter(function (Ta) { return !Ta.esp && Ta.y > fa + t(G, "tolNivel"); })[0], za = null, Aa = 0;
for (var Ba = 0; Ba < xa.lista.length && !za; Ba++) {
var Ca = { id: H + "-a", sh: xa.lista[Ba], unidades: da.filter(function (Ta) { return !Ta.esp; }) }, Da = wa(Ca, false);
if (!Da || !ya || xa.lista.length === 1) { za = xa.lista[Ba]; break; }
Aa++;
var Ea = X().concat([{ op: "lote", id: "sonda-" + H, ops: Da.novas }]), Fa = d().aplicar(Ea);
var Ga = ya.fams.filter(function (Ta) { var Ua = j(Fa.familias).filter(function (Va) { return String(Va.id) === Ta; })[0]; return Ua && /^bacia/.test(String(O.tipoDaFamilia(Ua.famId, Ua.tipoId) || "")); })[0] || ya.fams[0];
var Ha = P.ligar({ estado: Fa, avaliarFam: J, ops: Ea, famInst: Ga, parametros: G });
if (Ha.rota) za = xa.lista[Ba];
}
if (!za) { za = xa.lista[0]; L("predio.shaft", "nenhum dos " + xa.lista.length + " lugares do shaft deu traçado no pavimento-tipo: informe o shaft (parametros.shaft) ou ajuste a arquitetura (rebaixo da laje do banheiro)", [_.id], { tipo: "parametro", campo: "shaft" }); }
var Ia = [{ id: H + "-a", sh: za, unidades: [] }];
if (ca) Ia.push({ id: H + "-b", sh: z(za, ca), unidades: [] });
da.forEach(function (Ta) { (Ta.esp ? Ia[1] : Ia[0]).unidades.push(Ta); });
N("predio.shaft", "Shaft " + (G.shaft && G.shaft.tq ? "informado" : za.onde + (Aa > 1 ? " (o " + Aa + "º lugar testado: o traçado do pavimento-tipo passou ali; os anteriores ficavam sem caminho junto da bacia)" : "")) + ": tubo de queda, coluna de ventilação e coluna de água fria enfileiradas a " + o(t(G, "afastPrumadas")) + " m entre eixos, a " + o(t(G, "recuoShaft")) + " m da parede (critério do projetista; o shaft é fechado e visitável)" + (ca ? "; a unidade espelhada tem o shaft espelhado" : "") + ".");
Ia.forEach(function (Ta) { var Ua = wa(Ta, true); if (Ua) { Ua.novas.forEach(function (Va) { V.push(Va); }); K.prumadas.push(Ua.prumada); } });
if (K.prumadas.length) L("predio.barrilete", "ligue a(s) coluna(s) de água fria " + K.prumadas.map(function (Ta) { return Ta.af; }).join(", ") + " ao barrilete/reservatório superior (não modelado): a espera acima do registro de gaveta de cada coluna recebe o barrilete; na saída do reservatório, outro registro de gaveta (NBR 5626:2020, 6.5.12.4 a) — com a caixa d'água no modelo, o Traçar automaticamente (ou Montar barrilete) liga", K.prumadas.map(function (Ta) { return Ta.af; }), { tipo: "modelar", sistema: "agua_fria", elemento: "barrilete" });
Y = W();
da.forEach(function (Ta) {
var Ua = Ta.fams.filter(function (Xa) { var Ya = j(Y.familias).filter(function (Za) { return String(Za.id) === Xa; })[0]; return Ya && /^bacia/.test(String(O.tipoDaFamilia(Ya.famId, Ya.tipoId) || "")); })[0] || Ta.fams[0];
var Va = P.ligar({ estado: Y, avaliarFam: J, ops: X(), famInst: Ua, parametros: G });
Va.avisos = Va.avisos.filter(function (Xa) { return !j(Xa.elementos).some(function (Ya) { return K.prumadas.some(function (Za) { return String(Ya) === Za.af; }); }) && !K.prumadas.some(function (Ya) { return Xa.texto.indexOf(Ya.af + " ") >= 0; }); });
K.ambientes.push(Va);
Va.pendencias.forEach(function (Xa) { L(Xa.chave, Ta.id + ": " + Xa.motivo, Xa.elementos, Xa.acao); });
if (Va.ops.length) {
var Wa = Va.ops.filter(function (Xa) { return Xa.op !== "apagar" && Xa.op !== "desanotar"; })[0];
if (Wa) Wa.ambInfo = { id: Va.ambiente.id, aparelhos: Va.ambiente.aparelhos, terreo: Va.ambiente.terreo, decisoes: Va.decisoes, pendencias: Va.pendencias.map(function (Xa) { return { chave: Xa.chave, motivo: Xa.motivo }; }) };
Va.ops.forEach(function (Xa) { V.push(Xa); }); Y = W();
}
Ta.ambiente = Va.ambiente ? Va.ambiente.id : null; Ta.terreo = Va.ambiente ? Va.ambiente.terreo : null;
Ta.destino = Va.rota ? Va.rota.nome : null;
});
function Ja(Ta) {
var Ua = Ta.af, Va = Ta.tq, Wa = Va.x - Ua.x, Xa = Va.z - Ua.z, Ya = Math.sqrt(Wa * Wa + Xa * Xa);
var Za = Ya > p ? { x: -Xa / Ya, z: Wa / Ya } : { x: 1, z: 0 }, _a = aa + t(G, "margemNo") * 2, $a = null;
[1, -1].forEach(function (ab) {
var bb = { x: Za.x * ab, z: Za.z * ab }, cb = t(G, "buscaLado");
for (var db = t(G, "passoBusca"); db <= t(G, "buscaLado") + p; db += t(G, "passoBusca")) { if (O._int.paredeDe(Y, { x: Ua.x + bb.x * db, z: Ua.z + bb.z * db }, _a)) { cb = db; break; } }
if (!$a || cb > $a.livre + p) $a = { v: bb, livre: cb };
});
return { x: n($a.v.x), y: 0, z: n($a.v.z) };
}
function Ka(Ta, Ua) {
var Va = Ta.sh.af, Wa = Q.ACESSORIO_PADRAO, Xa = n(ha + t(G, "registroAcima")), Ya = { x: 0, y: -1, z: 0 };
var Za = b("BimInstColocar", "./biminstcolocar.js"), _a = Ja(Ta.sh), $a = Za && Za.giroPara ? Za.giroPara(Ya, _a) : 0;
Ua.p1.y = Xa;
if (Ua.continua === "ambos") Ua.continua = "p2"; else if (Ua.continua === "p1") delete Ua.continua;
var ab = { op: "acessorio", id: Ta.prumada.id + "-af-rg", famId: "ra-registro-gaveta", tipoId: Q.varianteAuto ? Q.varianteAuto("registro_gaveta", { sistema: "agua_fria", material: Ua.material, aplicacao: "reservacao" }) : "bruto",
x: Va.x, y: n(Xa + Wa / 2), z: Va.z, dir: Ya, sistema: "agua_fria", material: Ua.material, dn: Ua.dn, comprimento: Wa, predio: H, predioParte: "registro_coluna" };
if ($a) ab.giro = $a;
var bb = { op: "trecho", id: Ta.prumada.id + "-af-bar", sistema: "agua_fria", material: Ua.material, dn: Ua.dn, p1: { x: Va.x, y: n(Xa + Wa + t(G, "tocoBarrilete")), z: Va.z }, p2: { x: Va.x, y: n(Xa + Wa), z: Va.z }, continua: "p1", predio: H, predioParte: "af_barrilete" };
V.push(ab); V.push(bb);
Ta.prumada.registro = ab.id; Ta.prumada.esperaBarrilete = bb.id; Ta.prumada.frenteRegistro = _a;
}
var La = O.achatar(X()), Ma = A(La);
Ia.forEach(function (Ta) {
if (!Ta.prumada) return;
var Ua = Ta.sh.af, Va = Ta.prumada.opAF, Wa = null;
Ta.unidades.forEach(function (Za) {
Za.fams.forEach(function (_a) {
var $a = La.filter(function (ib, jb) { return ib && ib.op === "trecho" && String(ib.kit) === _a && /-vd-ramal$/.test(String(ib.id)) && !(Ma[ib.id] > jb); }).pop();
if (!$a) return;
var ab = $a.p1.y >= $a.p2.y ? $a.p1 : $a.p2;
if (ab.y > Va.p1.y - p) { M("o ramal da válvula " + _a + " chega acima do topo da coluna de água fria " + Va.id, [_a]); return; }
var bb = { x: Ua.x, y: n(ab.y), z: Ua.z }, cb = { x: n(ab.x), y: n(ab.y), z: n(ab.z) }, db = null;
if (Math.abs(bb.x - cb.x) > p && Math.abs(bb.z - cb.z) > p) {
var eb = La.filter(function (ib, jb) { return ib && ib.op === "trecho" && String(ib.kit) === _a && /-vd-toco$/.test(String(ib.id)) && !(Ma[ib.id] > jb); }).pop();
var fb = eb ? Math.abs(eb.p2.x - eb.p1.x) : 0, gb = eb ? Math.abs(eb.p2.z - eb.p1.z) : 1;
db = gb >= fb ? { x: bb.x, y: bb.y, z: cb.z } : { x: cb.x, y: bb.y, z: bb.z };
}
if (db) V.push({ op: "trecho", id: Ta.prumada.id + "-vd-" + _a + "-c", sistema: "agua_fria", material: $a.material || "pvc_soldavel", dn: $a.dn, p1: bb, p2: db, predio: H, predioParte: "valvula_af_perna" });
var hb = { op: "trecho", id: Ta.prumada.id + "-vd-" + _a, sistema: "agua_fria", material: $a.material || "pvc_soldavel", dn: $a.dn, p1: db ? { x: db.x, y: db.y, z: db.z } : bb, p2: cb, predio: H, predioParte: "valvula_af" };
V.push(hb);
if (Wa == null || ab.y < Wa) Wa = ab.y;
});
});
var Xa = W();
j(Xa.instalacoes && Xa.instalacoes.trechos).forEach(function (Za) {
if (Za.sistema !== "agua_fria" || Za.id === Va.id) return;
[Za.p1, Za.p2].forEach(function (_a) { if (q(_a, Ua) <= Q.TOL && _a.y < Va.p1.y - p && (Wa == null || _a.y < Wa)) Wa = _a.y; });
});
var Ya = Wa != null ? n(Wa - t(G, "tocoAF")) : null;
if (Ya != null && Ya > Va.p2.y + p) { Va.p2.y = Ya; Va.continua = "ambos"; Ta.prumada.yBaseAF = Ya; Ta.prumada.yLigAF = n(Wa); }
else if (Wa == null) M("nenhum ramal de água chegou à coluna " + Va.id + ": confira os pontos de água", [Va.id]);
Ka(Ta, Va);
});
if (K.prumadas.some(function (Ta) { return Ta.registro; })) N("predio.registro_coluna", "Registro de gaveta no início de cada coluna de água fria (" + K.prumadas.filter(function (Ta) { return Ta.registro; }).map(function (Ta) { return Ta.registro; }).join(", ") + "), no barrilete, acima da laje de cobertura e a montante do 1º ramal (NBR 5626:2020, 6.5.12.4 a e b): o volante para o lado livre do shaft (fora das outras prumadas e das paredes); acima dele, a espera que o barrilete recebe. O registro na saída do reservatório entra com o barrilete (pendência predio.barrilete).");
if (K.prumadas.some(function (Ta) { return Ta.yBaseAF != null; })) N("predio.valvula", "Válvula de descarga: o ramal exclusivo de cada bacia sai da coluna de água fria do shaft sob a laje (NBR 5626, 6.10.4.1) — a coluna termina " + o(t(G, "tocoAF")) + " m abaixo da ligação mais baixa (tampão / registro de limpeza; critério do projetista).");
var Na = b("HidBarrilete", "./hidbarrilete.js");
if (K.prumadas.length && Na && Na.caixas(Y, J).length) {
try {
var Oa = Na.montar({ estado: W(), avaliarFam: J, ops: X(), parametros: G, pressao: true });
var Pa = K.prumadas.map(function (Ta) { return Ta.esperaBarrilete; }).filter(Boolean), Qa = Pa.length && Pa.every(function (Ta) { return Oa.esperasLigadas.indexOf(Ta) >= 0; });
Oa.ops.forEach(function (Ta) { V.push(Ta); });
Oa.pendencias.forEach(function (Ta) { L(Ta.chave, Ta.texto, Ta.elementos, Ta.acao); });
Oa.avisos.forEach(function (Ta) { M(Ta.texto, Ta.elementos, Ta.acao); });
Oa.decisoes.forEach(function (Ta) { N(Ta.id, Ta.texto); });
if (Qa) K.pendencias = K.pendencias.filter(function (Ta) { return Ta.chave !== "predio.barrilete"; });
K.barrilete = { ligadas: Oa.ligadas, esperas: Oa.esperasLigadas, caixas: Oa.caixas };
} catch (Ta) { M("barrilete: o traçado falhou (" + (Ta && Ta.message ? Ta.message : Ta) + ") — ligue as colunas à caixa à mão", K.prumadas.map(function (Ua) { return Ua.af; })); }
}
K.unidades = da.map(function (Ta) { return { id: Ta.id, pavimento: Ta.k, y: Ta.y, espelhada: Ta.esp, aparelhos: Ta.fams.slice(), ambiente: Ta.ambiente, terreo: Ta.terreo }; });
U.pendencias().forEach(function (Ta) { L(Ta.chave, Ta.motivo, [H]); });
K.normas = U.normas();
var Ra = a.HidCriterios;
if (Ra && Ra.lancarPassantes) { try { var Sa = Ra.lancarPassantes(V, Y, J); K.passantes = Sa.n; if (Sa.n) M("Passantes: " + Sa.n + " travessia(s) de laje com o furo previsto (tubo-camisa na fôrma; vai ao orçamento do modelo) — confira a posição com o projeto estrutural", Sa.trechos.slice(0, 40)); } catch (Ta) { M("Passantes: não consegui conferir as travessias de laje (" + (Ta && Ta.message ? Ta.message : Ta) + ") — confira à mão", []); } }
K.ops = V;
K.ok = V.some(function (Ta) { return Ta.op !== "apagar" && Ta.op !== "desanotar"; });
return K;
}
var E = { VERSAO: 1, GEO_PREDIO: s, replicar: D, _int: { fechamentoShaft: C, espelharP: u, espelharRot: v, pavimentosDe: x, shaftCandidatos: y, limpeza: B } };
a.HidPredio = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
