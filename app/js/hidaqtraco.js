/*RA:90019524deb90d799f346a24435a6cf5:a4477c35286d1cbb7be6395b81d4d7b8*/
(function (a) {
"use strict";
var b = 0.002;
function c(M, N) { if (a[M]) return a[M]; if (typeof require === "function") { try { return require(N); } catch (O) {} } return null; }
function d() { return c("BimInst", "./biminst.js"); }
function e() { return c("HidKit", "./hidkit.js"); }
function f() { return c("HidRota", "./hidrota.js"); }
function g() { return c("HidFamilias", "./hidfamilias.js"); }
function h() { return c("HidNormas", "./hidnormas.js"); }
function i() { return c("BimInstColocar", "./biminstcolocar.js"); }
function j() { return c("HidGas", "./hidgas.js"); }
function k() { return c("BimEdit", "./bimedit.js"); }
function l() { return c("HidAQ", "./hidaq.js"); }
function m() { return c("HidHidraulica", "./hidhidraulica.js"); }
function n(M) { return Array.isArray(M) ? M : []; }
function o(M, N) {
var O = n(M && M.pontos).some(function (P) { return P.ok === false; }) ||
n(M && M.verificacoes).some(function (P) { return /press/i.test(P.nome) && /m[ií]nima/i.test(P.nome) && P.status === "reprovado"; });
return O ? null : N;
}
function p(M, N) { if (M === null || M === undefined || M === "") return N; var O = Number(M); return isFinite(O) ? O : N; }
function q(M) { return M == null ? "" : String(M); }
var r = 10000;
function s(M) { return Math.round(M * r) / r; }
function t(M) { return (Math.round(M * 100) / 100).toFixed(2).replace(".", ","); }
var u = 1e-6;
var v = 0.001;
function w(M) { return p(M, 0) / 1000 / 2; }
function x(M, N) { var O = M.x - N.x, P = M.z - N.z; return Math.sqrt(O * O + P * P); }
function y(M, N) { var O = M.x - N.x, P = M.y - N.y, Q = M.z - N.z; return Math.sqrt(O * O + P * P + Q * Q); }
function z(M, N, O) { return { x: s(M), y: s(N), z: s(O) }; }
var A = { lavatorio: "Lavatório", pia_cozinha: "Pia de cozinha", chuveiro: "Chuveiro", chuveiro_eletrico: "Chuveiro", banheira: "Banheira", bide: "Bidê", maquina_lavar_roupa: "Máquina de lavar roupas", ducha_higienica: "Chuveiro" };
var B = { esgoto: 1, ventilacao: 1, pluvial: 1, dreno: 1 };
var C = 3;
var D = 3;
var E = [[1, 0], [-1, 0], [0, 1], [0, -1]];
var F = Math.SQRT1_2;
function G(M, N, O, P) { var Q = { x: N.x - M.x, y: N.y - M.y, z: N.z - M.z }, R = { x: P.x - O.x, y: P.y - O.y, z: P.z - O.z }, S = Math.sqrt(Q.x * Q.x + Q.y * Q.y + Q.z * Q.z), T = Math.sqrt(R.x * R.x + R.y * R.y + R.z * R.z); if (!(S > u) || !(T > u)) return true; return Math.abs(Q.x * R.x + Q.y * R.y + Q.z * R.z) / (S * T) >= F; }
function H(M, N, O, P) { var Q = f(); return Q && Q._int && Q._int.segSeg3 ? Q._int.segSeg3(M, N, O, P) : Infinity; }
function I(M, N) {
var O = e(), P = [];
n(M && M.familias).forEach(function (Q) {
var R = g() && g().porId ? g().porId(Q.famId) : null;
if (!R || R.categoria !== "equipamento" || n(R.sistemas).indexOf("agua_quente") < 0) return;
var S = O._int.conectores(N, Q), T = S.filter(function (W) { return W.sistema === "agua_fria"; })[0], U = S.filter(function (W) { return W.sistema === "agua_quente"; })[0];
var V = null; try { V = N ? N(Q.famId, Q.tipoId, Q.inst || {}) : null; } catch (W) { V = null; }
if (T && U) P.push({ f: Q, af: T, aq: U, nome: R.nome, valores: (V && V.valores) || {}, gas: /gas/.test(String(Q.famId)), eletrico: /eletric/.test(String(Q.famId)), acumulacao: /boiler|acumula/.test(String(Q.famId)) });
});
return P;
}
function J(M) {
M = M || {};
var N = M.estado || {}, O = M.avaliarFam, P = M.parametros || {}, Q = e(), R = d(), S = f();
var T = { ops: [], pendencias: [], avisos: [], decisoes: [], pontos: 0, ligados: 0, aquecedores: 0, gas: null, hidraulica: [] };
function U(Va, Wa) { T.pendencias.push({ chave: "ta.agua_quente", texto: "Água quente: " + Va, motivo: Va, elementos: n(Wa).map(String) }); }
if (!Q || !R || !S) { U("motores do traçado não carregados (HidKit, BimInst, HidRota)", []); return T; }
var V = I(N, O); T.aquecedores = V.length;
if (!V.length) return T;
var W = S.GEO, X = p(P.folga, W.folga), Y = p(P.afastamento, W.afastamento), Z = p(P.embutir, W.embutir), _ = p(P.cobrimento, W.cobrimento), $ = p(P.margemNo, W.margemNo);
var aa = R.ACESSORIO_PADRAO, ba = R.SISTEMAS.agua_quente, ca = ba.materiais.indexOf((P.material || {}).agua_quente) >= 0 ? P.material.agua_quente : ba.material;
var da = n((R.MATERIAIS[ca] || {}).dns), ea = R.SISTEMAS.agua_fria.material, fa = (R.MATERIAIS[ea] || {}).dn;
function ga(Va) { var Wa = da.filter(function (Xa) { return Xa >= Va - u; }); return Wa.length ? Wa[0] : (da.length ? da[da.length - 1] : Va); }
var ha = Q.altura ? Q.altura("RG") : { ok: false }, ia = h() ? h().contexto() : null;
var ja = {}; n(M.escopo).forEach(function (Va) { ja[String(Va)] = 1; });
var ka = n(M.escopo).length > 0;
var la = {}; V.forEach(function (Va) { la[String(Va.f.id)] = 1; });
var ma = d(), na = ma.varianteAuto ? ma.varianteAuto("registro_gaveta", { sistema: "agua_fria", material: ea, aplicacao: "ramal" }) : "acabamento";
var oa = ma.varianteAuto ? ma.varianteAuto("registro_gaveta", { sistema: "agua_quente", material: ca, aplicacao: "ramal" }) : "acabamento";
var pa = R.rede(N, O), qa = {}; n(N.familias).forEach(function (Va) { qa[String(Va.id)] = Va; });
var ra = n(pa.conectoresLivres).filter(function (Va) { return Va.sistema === "agua_quente" && !la[String(Va.famInst)] && (!ka || ja[String(Va.famInst)]); });
T.pontos = ra.length;
if (!ra.length) { Ta(); return T; }
var sa = Q._int.paredes(N), ta = S.obstaculosDoBim(N, O), ua = n(ta.familias);
var va = n(N.instalacoes && N.instalacoes.trechos).map(function (Va) { return { a: Va.p1, b: Va.p2, r: w(Va.dn), sistema: Va.sistema, id: Va.id }; });
var wa = [], xa = {};
function ya(Va) { if (xa[Va]) return xa[Va]; var Wa = qa[String(Va)]; xa[Va] = Wa ? Q._int.conectores(O, Wa).map(function (Xa) { return { x: Xa.x, y: Xa.y, z: Xa.z }; }) : []; return xa[Va]; }
var za = false;
function Aa(Va, Wa, Xa, Ya) {
var Za = va.concat(wa);
for (var _a = 0; _a < Za.length; _a++) {
var $a = Za[_a];
var ab = y(Va, $a.a) <= R.TOL ? [Va, Wa, $a.b] : y(Va, $a.b) <= R.TOL ? [Va, Wa, $a.a] : y(Wa, $a.a) <= R.TOL ? [Wa, Va, $a.b] : y(Wa, $a.b) <= R.TOL ? [Wa, Va, $a.a] : null;
if (ab) {
var bb = { x: ab[1].x - ab[0].x, y: ab[1].y - ab[0].y, z: ab[1].z - ab[0].z }, cb = { x: ab[2].x - ab[0].x, y: ab[2].y - ab[0].y, z: ab[2].z - ab[0].z }, db = Math.sqrt(bb.x * bb.x + bb.y * bb.y + bb.z * bb.z), eb = Math.sqrt(cb.x * cb.x + cb.y * cb.y + cb.z * cb.z);
if (db > u && eb > u && (bb.x * cb.x + bb.y * cb.y + bb.z * cb.z) / (db * eb) > F) return { com: $a.id, sistema: $a.sistema };
continue;
}
if (H(Va, Va, $a.a, $a.b) <= R.TOL || H(Wa, Wa, $a.a, $a.b) <= R.TOL || H($a.a, $a.a, Va, Wa) <= b || H($a.b, $a.b, Va, Wa) <= b) continue;
var fb = X;
if (Math.min(Va.x, Wa.x) - Xa - $a.r - Y > Math.max($a.a.x, $a.b.x) || Math.max(Va.x, Wa.x) + Xa + $a.r + Y < Math.min($a.a.x, $a.b.x) || Math.min(Va.z, Wa.z) - Xa - $a.r - Y > Math.max($a.a.z, $a.b.z) || Math.max(Va.z, Wa.z) + Xa + $a.r + Y < Math.min($a.a.z, $a.b.z) || Math.min(Va.y, Wa.y) - Xa - $a.r - Y > Math.max($a.a.y, $a.b.y) || Math.max(Va.y, Wa.y) + Xa + $a.r + Y < Math.min($a.a.y, $a.b.y)) continue;
if (B[$a.sistema] && !(Ya && Ya($a)) && !((za || $a.sistema === "ventilacao") && !G(Va, Wa, $a.a, $a.b))) fb = Y;
if (H(Va, Wa, $a.a, $a.b) - Xa - $a.r < fb - v) return { com: $a.id, sistema: $a.sistema };
}
for (var gb = 0; gb < ua.length; gb++) {
var hb = ua[gb], ib = ya(hb.id);
if (Math.max(Va.y, Wa.y) + Xa < hb.y0 || Math.min(Va.y, Wa.y) - Xa > hb.y1) continue;
if (H({ x: Va.x, y: 0, z: Va.z }, { x: Wa.x, y: 0, z: Wa.z }, { x: hb.cx, y: 0, z: hb.cz }, { x: hb.cx, y: 0, z: hb.cz }) > Math.sqrt(hb.hl * hb.hl + hb.hw * hb.hw) + Xa) continue;
if (ib.length && S.ligacaoDoProprioAparelho && S.ligacaoDoProprioAparelho(hb, { p1: Va, p2: Wa }, ib, Xa, 0.002)) continue;
if (R.tuboEmVolume(hb, Va, Wa, Xa, ib, 0.002)) return { com: hb.id, familia: true };
}
return null;
}
function Ba(Va, Wa, Xa, Ya) {
var Za = 0;
for (var _a = 0; _a < sa.length; _a++) {
var $a = sa[_a]; if (Xa < $a.base - u || Xa > $a.topo + u) continue;
var ab = $a.p2.x - $a.p1.x, bb = $a.p2.z - $a.p1.z, cb = Math.sqrt(ab * ab + bb * bb); if (!(cb > u)) continue; ab /= cb; bb /= cb;
var db = (function (Bb, Cb, Db) { return function (Eb) { var Fb = Eb.x - Bb.p1.x, Gb = Eb.z - Bb.p1.z; return { u: Fb * Cb + Gb * Db, v: -Fb * Db + Gb * Cb }; }; })($a, ab, bb);
var eb = db(Va), fb = db(Wa), gb = $a.esp / 2 + Ya, hb = 0, ib = 1, jb = [["u", -Ya, cb + Ya], ["v", -gb, gb]], kb = false;
for (var lb = 0; lb < 2; lb++) {
var mb = jb[lb][0], nb = jb[lb][1], ob = jb[lb][2], pb = eb[mb], qb = fb[mb] - pb;
if (Math.abs(qb) < u) { if (pb <= nb || pb >= ob) { kb = true; break; } continue; }
var rb = (nb - pb) / qb, sb = (ob - pb) / qb; if (rb > sb) { var tb = rb; rb = sb; sb = tb; }
hb = Math.max(hb, rb); ib = Math.min(ib, sb); if (hb >= ib) { kb = true; break; }
}
if (kb) continue;
var ub = x(Va, Wa) * (ib - hb), vb = Math.abs((Wa.x - Va.x) * (-bb) + (Wa.z - Va.z) * ab) / (x(Va, Wa) || 1);
if (vb < 1 - u * 1000 || ub > ($a.esp + 2 * Ya) / Math.max(vb, u) + R.TOL) return { erro: "corre dentro da parede " + $a.id };
var wb = (hb + ib) / 2, xb = { x: Va.x + (Wa.x - Va.x) * wb, z: Va.z + (Wa.z - Va.z) * wb };
var yb = n(ta.aberturas).filter(function (Bb) { var Cb = Math.min(db(Bb.p1).u, db(Bb.p2).u), Db = Math.max(db(Bb.p1).u, db(Bb.p2).u), Eb = db(xb).u; return Math.abs(db(Bb.p1).v) <= $a.esp && Eb >= Cb - Ya - X && Eb <= Db + Ya + X && Xa - Ya < Bb.y1 + X; })[0];
if (yb) return { erro: "passa no vão " + yb.id + " da parede " + $a.id };
Za++;
}
var zb = n(ta.pilares).filter(function (Bb) { if (Xa < Bb.base - u || Xa > Bb.base + Bb.altura + u) return false; var Cb = p(Bb.largura, 0) / 2 + Ya + X, Db = p(Bb.profundidade, 0) / 2 + Ya + X; return H({ x: Va.x, y: 0, z: Va.z }, { x: Wa.x, y: 0, z: Wa.z }, { x: Bb.x, y: 0, z: Bb.z }, { x: Bb.x, y: 0, z: Bb.z }) < Math.max(Cb, Db); })[0];
if (zb) return { erro: "esbarra no pilar " + zb.id };
var Ab = n(ta.vigas).filter(function (Bb) { return Xa + Ya > Bb.topo - Bb.altura - X && Xa - Ya < Bb.topo + X && H({ x: Va.x, y: 0, z: Va.z }, { x: Wa.x, y: 0, z: Wa.z }, { x: Bb.p1.x, y: 0, z: Bb.p1.z }, { x: Bb.p2.x, y: 0, z: Bb.p2.z }) < p(Bb.largura, 0) / 2 + Ya; })[0];
if (Ab) return { erro: "atravessa a viga " + Ab.id };
return { n: Za };
}
function Ca(Va, Wa) { var Xa = Q._int.pisoDe(N, O, Va, Wa); return Xa && Xa.ok ? Xa.y : null; }
var Da = {}, Ea = [];
ra.forEach(function (Va) {
var Wa = qa[String(Va.famInst)]; if (!Wa) return;
var Xa = Q._int.conectores(O, Wa), Ya = Xa.filter(function (db) { return db.sistema === "agua_quente" && db.cid === String(Va.id); })[0] || Xa.filter(function (db) { return db.sistema === "agua_quente" && y(db, Va) <= R.TOL; })[0];
if (!Ya) { U("ponto " + Va.famInst + ":" + Va.id + " sem o conector na família — trace à mão", [Va.famInst]); return; }
var Za = Ca(Wa, Ya);
if (Za == null) { U("não achei o piso do aparelho " + Va.famInst + " — trace à mão", [Va.famInst]); return; }
var _a = V.filter(function (db) { var eb = Ca(db.f, db.af); return eb != null && Math.abs(eb - Za) <= $; }).sort(function (db, eb) { return x(db.aq, Ya) - x(eb.aq, Ya); });
var $a = false;
if (!_a.length) {
_a = V.filter(function (db) { return Ca(db.f, db.af) != null; }).sort(function (db, eb) { return x(db.aq, Ya) - x(eb.aq, Ya) || Math.abs(Ca(db.f, db.af) - Za) - Math.abs(Ca(eb.f, eb.af) - Za); });
$a = true;
if (!_a.length) { U("o ponto " + Va.famInst + ":" + Va.id + " não tem aquecedor com piso conhecido — trace à mão", [Va.famInst]); return; }
}
var ab = _a[0], bb = String(ab.f.id) + ($a ? "|c|" + s(Za) : "");
var cb = Q.tipoDaFamilia ? Q.tipoDaFamilia(Wa.famId, Wa.tipoId) : null; if (Q.aparelhoNorma) cb = Q.aparelhoNorma(cb);
if (!Da[bb]) { Da[bb] = { A: ab, piso: Za, central: $a, pontos: [] }; Ea.push(bb); }
Da[bb].pontos.push({ k: Va, f: Wa, c: Ya, cs: Xa, piso: Za, chuveiro: cb === "chuveiro" });
});
var Fa = {};
function Ga(Va) {
var Wa = Q.tipoDaFamilia(Va.famId, Va.tipoId); if (Q.aparelhoNorma) Wa = Q.aparelhoNorma(Wa);
if (Fa[Wa] != null) return Fa[Wa];
var Xa = A[Wa], Ya = null, Za = null, _a = (R.BITOLA_REF || {}).pvc_soldavel || {};
if (ia && Xa) { var $a = ia.consulta("aq.dn_tubulacao", { ponto_de_utilizacao: Xa }, "dn_ref_pol", "água quente: sub-ramal de " + Wa); if ($a.ok) Ya = String($a.valor); }
if (Ya) Object.keys(_a).forEach(function (ab) { if (_a[ab] === Ya && Za == null) Za = p(ab, null); });
if (Za == null) { U("DN mínimo do sub-ramal de água quente de " + Wa + " sem tabela (aq.dn_tubulacao): usado o DN padrão do " + ca + " — rode o dimensionamento", [Va.id]); Za = (R.MATERIAIS[ca] || {}).dn; }
Fa[Wa] = ga(Za);
return Fa[Wa];
}
var Ha = 0;
function Ia(Va, Wa) { Ha++; return "ta-aq-" + Va + "-" + Wa + "-" + Ha; }
var Ja = w(fa);
function Ka(Va, Wa) { var Xa = Math.min.apply(null, Va); return s(Xa - X - Ja - Y - Wa); }
function La(Va, Wa, Xa, Ya) {
var Za = Wa.f, _a = [];
var $a = p(Za.rotY, 0), ab = { x: -Math.sin($a), z: -Math.cos($a) };
var bb = ua.filter(function (tc) { return String(tc.id) === String(Za.id); })[0], cb = bb ? bb.hl : 0;
var db = bb ? (bb.y0 + bb.y1) / 2 : p(Za.y, 0);
var eb = Q._int.paredeDe(N, { x: p(Za.x, 0) + ab.x * R.TOL, z: p(Za.z, 0) + ab.z * R.TOL }, db);
if (!eb) { U("o aquecedor " + Za.id + " não está encostado em parede: a alimentação e a saída dele são traçadas à mão", [Za.id]); return null; }
var fb = Q._int.tetoDe(N, Za, Ca(Za, Wa.af)).y, gb = w(Xa), hb = Y + gb;
function ib(tc, uc) { var vc = -((tc.x - p(Za.x, 0)) * ab.x + (tc.z - p(Za.z, 0)) * ab.z); return { x: s(tc.x + ab.x * (vc + uc)), z: s(tc.z + ab.z * (vc + uc)) }; }
var jb = bb ? Math.min(Wa.af.y, Wa.aq.y) > db : false, kb = jb ? 1 : -1;
var lb = jb ? Math.max(Wa.af.y, Wa.aq.y) : Math.min(Wa.af.y, Wa.aq.y);
var mb = fa, nb = w(mb);
var ob = 0.3;
var pb = { x: -ab.z, z: ab.x }, qb = ((Wa.af.x - Wa.aq.x) * pb.x + (Wa.af.z - Wa.aq.z) * pb.z) >= 0 ? 1 : -1;
var rb = ib(Wa.af, Z), sb = s(fb - X);
function tb(tc) { var uc = Math.min(lb, lb + kb * ob); return sa.some(function (vc) { if (vc.id === eb.id || vc.topo <= uc || vc.base >= sb) return false; var wc = vc.p2.x - vc.p1.x, xc = vc.p2.z - vc.p1.z, yc = Math.sqrt(wc * wc + xc * xc); if (!(yc > u)) return false; var zc = ((tc.x - vc.p1.x) * wc + (tc.z - vc.p1.z) * xc) / (yc * yc); zc = Math.max(0, Math.min(1, zc)); return x(tc, { x: vc.p1.x + wc * zc, z: vc.p1.z + xc * zc }) < vc.esp / 2 + nb + X; }); }
var ub = null, vb = ib(Wa.aq, Z), wb = { x: s(vb.x - ab.x * (Z + hb)), z: s(vb.z - ab.z * (Z + hb)) };
var xb = aa + 2 * $, yb = s(lb + kb * $);
var zb = { op: "trecho", id: Ia(Va, "af"), sistema: "agua_fria", material: ea, dn: mb, p1: z(0, sb, 0), p2: z(0, yb, 0), continua: "p1", aq: String(Za.id), aqParte: "alimentacao" };
var Ab = { op: "trecho", id: Ia(Va, "af"), sistema: "agua_fria", material: ea, dn: mb, p1: z(0, yb, 0), p2: z(rb.x, yb, rb.z), aq: String(Za.id), aqParte: "alimentacao" };
var Bb = { op: "trecho", id: Ia(Va, "af"), sistema: "agua_fria", material: ea, dn: mb, p1: z(rb.x, yb, rb.z), p2: z(Wa.af.x, yb, Wa.af.z), aq: String(Za.id), aqParte: "alimentacao" };
var Cb = { op: "trecho", id: Ia(Va, "af"), sistema: "agua_fria", material: ea, dn: mb, p1: z(Wa.af.x, yb, Wa.af.z), p2: z(Wa.af.x, Wa.af.y, Wa.af.z), aq: String(Za.id), aqParte: "alimentacao" };
var Db = { op: "trecho", id: Ia(Va, "s"), sistema: "agua_quente", material: ca, dn: Xa, p1: z(Wa.aq.x, Wa.aq.y, Wa.aq.z), p2: z(Wa.aq.x, yb + kb * xb, Wa.aq.z), aq: String(Za.id), aqParte: "saida" };
var Eb = { op: "trecho", id: Ia(Va, "s"), sistema: "agua_quente", material: ca, dn: Xa, p1: z(Wa.aq.x, yb + kb * xb, Wa.aq.z), p2: z(vb.x, yb + kb * xb, vb.z), aq: String(Za.id), aqParte: "saida" };
var Fb = { op: "trecho", id: Ia(Va, "s"), sistema: "agua_quente", material: ca, dn: Xa, p1: z(vb.x, yb + kb * xb, vb.z), p2: z(vb.x, Ya, vb.z), aq: String(Za.id), aqParte: "saida" };
var Gb = { op: "trecho", id: Ia(Va, "s"), sistema: "agua_quente", material: ca, dn: Xa, p1: z(vb.x, Ya, vb.z), p2: z(wb.x, Ya, wb.z), aq: String(Za.id), aqParte: "saida", isolamento: true };
var Hb = [zb, Ab, Bb, Cb, Db, Eb, Fb, Gb], Ib = null;
var Jb = 0.30;
var Kb = 0.005, Lb = Math.max(nb, w(Xa)), Mb = 12;
var Nb = bb ? (jb ? Math.max(bb.y1, lb) : Math.min(bb.y0, lb)) : lb;
var Ob = _ + Lb, Pb = eb.esp - _ - Lb, Qb = [Z, Ob, Pb].filter(function (tc, uc, vc) { return tc >= Ob - u && tc <= Pb + u && vc.indexOf(tc) === uc; });
var Rb = 1, Sb = Math.ceil(xb / W.passo) * W.passo;
var Tb = { x: wb.x, z: wb.z }, Ub = xb;
for (var Vb = 0; Vb < 8 && !ub; Vb++) {
var Wb = Vb % 4, Xb = Vb >= 4;
za = Wb >= 2;
if (Wb === 2) { Rb = 1; xb = Ub; wb = Tb; Gb.p2.x = wb.x; Gb.p2.z = wb.z; }
if (Wb % 2 === 1) { Rb = 2; xb = 0; wb = { x: s(vb.x - ab.x * (Z + hb + Sb)), z: s(vb.z - ab.z * (Z + hb + Sb)) }; Gb.p2.x = wb.x; Gb.p2.z = wb.z; }
for (var Yb = 0; Yb < Qb.length * (Mb * 2 + 2) && !ub; Yb++) {
var Zb = Yb % (Mb * 2 + 2), _b = Qb[Math.floor(Yb / (Mb * 2 + 2))], $b = Zb % 2 === 0 ? qb : -qb, ac = cb + Y + nb + Math.floor(Zb / 2) * W.passo;
var bc = ib({ x: p(Za.x, 0), z: p(Za.z, 0) }, _b), cc = { x: s(bc.x + pb.x * $b * ac), z: s(bc.z + pb.z * $b * ac) };
if (tb(cc)) continue;
var dc = ib(Wa.af, _b), ec = ib(Wa.aq, _b), fc = Math.sqrt((cc.x - dc.x) * (cc.x - dc.x) + (cc.z - dc.z) * (cc.z - dc.z));
if (!Xb && fc > u && fc < Jb - u) continue;
if (((cc.x - ec.x) * pb.x + (cc.z - ec.z) * pb.z) * ((dc.x - ec.x) * pb.x + (dc.z - ec.z) * pb.z) < -u) continue;
zb.p1.x = zb.p2.x = Ab.p1.x = cc.x; zb.p1.z = zb.p2.z = Ab.p1.z = cc.z;
Ab.p2.x = Bb.p1.x = dc.x; Ab.p2.z = Bb.p1.z = dc.z; Eb.p2.x = Fb.p1.x = Fb.p2.x = Gb.p1.x = ec.x; Eb.p2.z = Fb.p1.z = Fb.p2.z = Gb.p1.z = ec.z;
var gc = kb < 0 ? Math.min(Nb - Lb - v * 3, lb - W.passo) : Math.max(Nb + Lb + v * 3, lb + W.passo);
for (var hc = s(gc); kb < 0 ? hc >= Nb - ob : hc <= Nb + ob; hc = s(hc + kb * Kb)) {
var ic = s(hc + kb * xb);
if (kb > 0 && ic > Ya - $) break;
zb.p2.y = Ab.p1.y = Ab.p2.y = Bb.p1.y = Bb.p2.y = Cb.p1.y = hc;
Db.p2.y = Eb.p1.y = Eb.p2.y = Fb.p1.y = ic;
Ib = null;
for (var jc = 0; jc < Hb.length && !Ib; jc++) Ib = Aa(Hb[jc].p1, Hb[jc].p2, w(Hb[jc].dn), null);
if (!Ib) { yb = hc; ub = cc; break; }
}
}
}
var kc = za && !!ub; za = false;
if (kc) T.avisos.push({ texto: "Água quente: a ligação do aquecedor " + Za.id + " cruza um tubo de esgoto a menos de " + Math.round(Y * 100) + " cm (cruzamento em ângulo, sem encostar): não havia outro lugar na parede — confira na obra ou afaste o aquecedor", elementos: [String(Za.id)] });
if (!ub) { U("a alimentação de água fria / a saída de água quente do aquecedor " + Za.id + " não acha caminho livre na parede (esbarra em " + (Ib ? Ib.com : "outra parede") + ") — trace à mão", [Za.id].concat(Ib ? [Ib.com] : [])); return null; }
var lc = ha.ok ? s(Ca(Za, Wa.af) + ha.valor) : s((sb + yb) / 2);
if (lc - aa / 2 - $ < Math.min(yb, sb) || lc + aa / 2 + $ > Math.max(yb, sb)) lc = s((sb + yb) / 2);
Hb.forEach(function (tc) { wa.push({ a: tc.p1, b: tc.p2, r: w(tc.dn), sistema: tc.sistema, id: tc.id }); _a.push(tc); });
var mc = { x: -ab.x, y: 0, z: -ab.z }, nc = i() && i().giroPara ? i().giroPara({ x: 0, y: zb.p2.y - zb.p1.y, z: 0 }, mc) : 0;
var oc = { op: "acessorio", id: Ia(Va, "rg"), famId: "ra-registro-gaveta", tipoId: na, trecho: zb.id, novoId: zb.id + "b", x: ub.x, y: lc, z: ub.z, comprimento: aa, aq: String(Za.id), aqParte: "alimentacao" };
if (nc) oc.giro = nc;
_a.push(oc);
var pc = Rb === 1 ? Db : Gb, qc = Rb === 1 && i() && i().giroPara ? i().giroPara({ x: 0, y: Db.p2.y - Db.p1.y, z: 0 }, mc) : 0;
var rc = Rb === 1 ? { x: Db.p1.x, y: s((Db.p1.y + Db.p2.y) / 2), z: Db.p1.z } : { x: s(vb.x - ab.x * (Z + hb + Sb / 2)), y: Ya, z: s(vb.z - ab.z * (Z + hb + Sb / 2)) };
var sc = { op: "acessorio", id: Ia(Va, "rg"), famId: "ra-registro-gaveta", tipoId: oa, trecho: pc.id, novoId: pc.id + "b", x: rc.x, y: rc.y, z: rc.z, comprimento: aa, aq: String(Za.id), aqParte: "saida" };
if (qc) sc.giro = qc;
_a.push(sc);
T.decisoes.push({ id: "aq.aquecedor", texto: "Aquecedor " + Za.id + ": água fria pela espera do barrilete a " + t(sb) + " m, descendo embutida ao lado dele, registro de gaveta a " + t(lc) + " m (fora do corpo, à mão); saída de água quente " + (jb ? "pelo topo" : "por baixo") + " com o registro de gaveta " + (Rb === 1 ? "à vista a " + t(sc.y) + " m" : "no entreforro, logo acima do aquecedor (sem vão para ele sob o corpo)") + " (NBR 13103:2024 8.3.4, recomendação: registro na entrada de AF e na saída de AQ — texto conferido; 6ª ed. = 2020 + Emenda 1, lida e conferida em 11/12/2026) e subindo embutida até a distribuição a " + t(Ya) + " m (entreforro, abaixo do barrilete de água fria com o afastamento de " + t(Y) + " m)." });
return { ops: _a, raiz: wb, yD: Ya, dL: hb, nA: ab, wA: eb, s3: Fb, s4: Gb, eAQ: { x: Fb.p1.x, z: Fb.p1.z }, yQ: Fb.p1.y };
}
function Ma(Va, Wa, Xa, Ya, Za, _a, $a) {
var ab = [], bb = [], cb = [];
_a.forEach(function (Mb) {
var Nb = Mb.c, Ob = Nb.parede ? { x: p(Nb.parede.x, 0), z: p(Nb.parede.z, 0) } : null, Pb = Ob ? Math.sqrt(Ob.x * Ob.x + Ob.z * Ob.z) : 0;
if (!(Pb > u)) { bb.push(["o ponto " + Mb.k.famInst + ":" + Mb.k.id + " não é de parede: a água quente é traçada à mão", [Mb.k.famInst]]); return; }
Ob.x /= Pb; Ob.z /= Pb;
var Qb = Math.max(0, p(Nb.parede.d, 0)), Rb = Q._int.paredeDe(N, { x: Nb.x + Ob.x * Qb, z: Nb.z + Ob.z * Qb }, Nb.y), Sb = Rb ? Rb.esp : 0, Tb = w(Mb.dn);
if (!Rb) { bb.push(["o ponto " + Mb.k.famInst + ":" + Mb.k.id + " não encosta em parede: a descida embutida não tem onde correr — trace à mão", [Mb.k.famInst]]); return; }
var Ub = Mb.cs.map(function (Fc) { return { x: Fc.x, y: Fc.y, z: Fc.z }; });
function Vb(Fc) { return Ub.some(function (Gc) { return H(Gc, Gc, Fc.a, Fc.b) <= Z + Qb + R.TOL; }); }
var Wb = ha.ok ? Mb.piso + ha.valor : null;
var Xb = Wb != null ? s(Wb + 2 * w(fa) + X + aa / 2) : null;
if (Xb == null || Xb - aa / 2 - $ < Nb.y || Xb + aa / 2 + $ > Ya) Xb = s((Nb.y + Ya) / 2);
var Yb = _ + Tb, Zb = Sb - _ - Tb, _b = [Z, Yb, Zb].filter(function (Fc, Gc, Hc) { return Fc >= Yb - u && Fc <= Zb + u && Hc.indexOf(Fc) === Gc; });
var $b = null;
for (var ac = 0; ac < _b.length && !$b; ac++) {
var bc = Qb + _b[ac], cc = { x: s(Nb.x + Ob.x * bc), z: s(Nb.z + Ob.z * bc) }, dc = { x: s(Nb.x + Ob.x * Qb - Ob.x * Za), z: s(Nb.z + Ob.z * Qb - Ob.z * Za) };
var ec = [
{ p1: z(dc.x, Ya, dc.z), p2: z(cc.x, Ya, cc.z), parte: "descida" },
{ p1: z(cc.x, Ya, cc.z), p2: z(cc.x, Nb.y, cc.z), parte: "descida" },
{ p1: z(cc.x, Nb.y, cc.z), p2: z(Nb.x, Nb.y, Nb.z), parte: "descida" }
];
var fc = null;
for (var gc = 0; gc < ec.length && !fc; gc++) fc = Aa(ec[gc].p1, ec[gc].p2, Tb, Vb);
if (!fc) $b = { segs: ec, L: dc, W: cc, prof: _b[ac] };
}
var hc = 0.005;
for (var ic = 0; ic < _b.length && !$b; ic++) for (var jc = 0; jc < _b.length && !$b; jc++) {
if (ic === jc) continue;
var kc = { x: s(Nb.x + Ob.x * (Qb + _b[ic])), z: s(Nb.z + Ob.z * (Qb + _b[ic])) }, lc = { x: s(Nb.x + Ob.x * (Qb + _b[jc])), z: s(Nb.z + Ob.z * (Qb + _b[jc])) };
var mc = { x: s(Nb.x + Ob.x * Qb - Ob.x * Za), z: s(Nb.z + Ob.z * Qb - Ob.z * Za) };
for (var nc = s(Xb - aa / 2 - $); nc >= Nb.y + $ - u && !$b; nc = s(nc - hc)) {
var oc = [
{ p1: z(mc.x, Ya, mc.z), p2: z(kc.x, Ya, kc.z), parte: "descida" },
{ p1: z(kc.x, Ya, kc.z), p2: z(kc.x, nc, kc.z), parte: "descida" },
{ p1: z(kc.x, nc, kc.z), p2: z(lc.x, nc, lc.z), parte: "descida" },
{ p1: z(lc.x, nc, lc.z), p2: z(lc.x, Nb.y, lc.z), parte: "descida" },
{ p1: z(lc.x, Nb.y, lc.z), p2: z(Nb.x, Nb.y, Nb.z), parte: "descida" }
];
var pc = null;
for (var qc = 0; qc < oc.length && !pc; qc++) pc = Aa(oc[qc].p1, oc[qc].p2, Tb, Vb);
if (!pc) $b = { segs: oc, L: mc, W: kc, prof: _b[ic], troca: _b[jc] };
else fc = fc || pc;
}
}
if (!$b) {
var rc = { x: -Ob.z, z: Ob.x }, sc = 0.05, tc = 0.5, uc = function (Fc) {
return n(ta.aberturas).some(function (Gc) {
if (!(Gc.y1 > Nb.y - X) || (Gc.y0 != null && Gc.y0 > Ya)) return false;
var Hc = Gc.p2.x - Gc.p1.x, Ic = Gc.p2.z - Gc.p1.z, Jc = Math.sqrt(Hc * Hc + Ic * Ic); if (!(Jc > u)) return false; Hc /= Jc; Ic /= Jc;
var Kc = (Fc.x - Gc.p1.x) * Hc + (Fc.z - Gc.p1.z) * Ic, Lc = Math.abs(-(Fc.x - Gc.p1.x) * Ic + (Fc.z - Gc.p1.z) * Hc);
return Lc <= Sb && Kc > -Tb - X && Kc < Jc + Tb + X;
});
};
for (var vc = 2; vc * sc <= tc + u && !$b; vc++) for (var wc = 1; wc >= -1 && !$b; wc -= 2) for (var xc = 0; xc < _b.length && !$b; xc++) {
var yc = wc * vc * sc, zc = Qb + _b[xc];
if (Math.abs(yc) < 2 * $ - u) continue;
var Ac = { x: s(Nb.x + Ob.x * zc + rc.x * yc), z: s(Nb.z + Ob.z * zc + rc.z * yc) }, Bc = { x: s(Nb.x + Ob.x * zc), z: s(Nb.z + Ob.z * zc) }, Cc = { x: s(Ac.x - Ob.x * (_b[xc] + Za)), z: s(Ac.z - Ob.z * (_b[xc] + Za)) };
var Dc = Q._int.paredeDe(N, { x: Ac.x + rc.x * wc * (Tb + _), z: Ac.z + rc.z * wc * (Tb + _) }, Nb.y); if (!Dc || Dc.id !== Rb.id || uc(Ac)) continue;
var Ec = [
{ p1: z(Cc.x, Ya, Cc.z), p2: z(Ac.x, Ya, Ac.z), parte: "descida" },
{ p1: z(Ac.x, Ya, Ac.z), p2: z(Ac.x, Nb.y, Ac.z), parte: "descida" },
{ p1: z(Ac.x, Nb.y, Ac.z), p2: z(Bc.x, Nb.y, Bc.z), parte: "descida" },
{ p1: z(Bc.x, Nb.y, Bc.z), p2: z(Nb.x, Nb.y, Nb.z), parte: "descida" }
];
if (!Ec.some(function (Fc) { return Aa(Fc.p1, Fc.p2, Tb, Vb); })) {
$b = { segs: Ec, L: Cc, W: Ac, prof: _b[xc], lado: Math.abs(yc) };
T.decisoes.push({ id: "aq.descida_ao_lado_" + Mb.k.famInst, texto: "Água quente do ponto " + Mb.k.famInst + ":" + Mb.k.id + ": no prumo dele a parede " + Rb.id + " já está ocupada (" + (fc ? fc.com : "outro tubo") + "); a descida corre " + t(Math.abs(yc)) + " m ao lado, embutida na mesma parede, e entra no ponto na cota dele." });
}
}
}
if (!$b) { bb.push(["a descida do ponto " + Mb.k.famInst + ":" + Mb.k.id + " não cabe na parede " + Rb.id + " sem esbarrar em " + (fc ? fc.com : "?") + " (nenhuma camada da parede dá a folga, nem trocando de camada) — trace à mão", [Mb.k.famInst].concat(fc ? [fc.com] : [])]); return; }
$b.segs.forEach(function (Fc) { wa.push({ a: Fc.p1, b: Fc.p2, r: Tb, sistema: "agua_quente", id: "desc-" + Mb.k.famInst }); });
cb.push({ p: Mb, L: $b.L, segs: $b.segs, r: Tb, yRg: Xb, n: Ob, prof: $b.prof, parede: Rb.id, dn: Mb.dn });
});
n($a).forEach(function (Mb) { cb.push({ virtual: true, id: Mb.id, L: { x: Mb.x, z: Mb.z }, segs: [], r: w(Mb.dn), dn: Mb.dn }); });
var db = [], eb = [], fb = wa.length, gb = bb.length;
cb.sort(function (Mb, Nb) { return x(Mb.L, Xa) - x(Nb.L, Xa); });
function hb(Mb) {
var Nb = x(Mb, Xa) <= u * 10 ? 1 : 0;
db.forEach(function (Ob) { if (x(Ob.a, Ob.b) < u) return; if (x(Ob.a, Mb) <= u * 10 || x(Ob.b, Mb) <= u * 10) Nb++; });
cb.forEach(function (Ob) { if (x(Ob.L, Mb) <= u * 10) Nb++; });
return Nb;
}
function ib(Mb) {
db = [{ a: { x: Xa.x, z: Xa.z }, b: { x: Xa.x, z: Xa.z }, dn: 0 }];
wa.length = fb; bb.length = gb;
var Nb = true, Ob = 0;
cb.forEach(function (Pb) { Pb.ok = false; });
cb.forEach(function (Pb) {
if (Pb.virtual && x(Pb.L, Xa) <= u * 10) { Pb.ok = true; return; }
var Qb = null, Rb = [];
[[2, 4, 6], [9, 12, 16, 20, 26, 32, 40, 50]].forEach(function (Xb) { if (Qb) return;
db.forEach(function (Yb, Zb) {
var _b = [Yb.a, Yb.b], $b = Yb.b.x - Yb.a.x, ac = Yb.b.z - Yb.a.z, bc = $b * $b + ac * ac;
if (bc > u) { var cc = ((Pb.L.x - Yb.a.x) * $b + (Pb.L.z - Yb.a.z) * ac) / bc, dc = Math.sqrt(bc);
[0, 1, -1, 2, -2, 3, -3].forEach(function (ec) { var fc = cc + ec * W.passo / dc; if (fc > u && fc < 1 - u) _b.push({ x: s(Yb.a.x + $b * fc), z: s(Yb.a.z + ac * fc) }); });
}
_b.forEach(function (ec) {
if (hb(ec) >= 3) return;
var fc = Math.abs(ec.x - Pb.L.x) < u || Math.abs(ec.z - Pb.L.z) < u ? [[Pb.L, ec]] : [[Pb.L, { x: ec.x, z: Pb.L.z }, ec], [Pb.L, { x: Pb.L.x, z: ec.z }, ec]];
Xb.forEach(function (gc) { [1, -1].forEach(function (hc) { var ic = hc * gc * W.passo;
fc.push([Pb.L, { x: ec.x + ic, z: Pb.L.z }, { x: ec.x + ic, z: ec.z }, ec]); fc.push([Pb.L, { x: Pb.L.x, z: ec.z + ic }, { x: ec.x, z: ec.z + ic }, ec]); }); });
fc.forEach(function (gc) {
var hc = 0, ic = true, jc = 0;
for (var kc = 1; kc < gc.length && ic; kc++) {
var lc = z(gc[kc - 1].x, Ya, gc[kc - 1].z), mc = z(gc[kc].x, Ya, gc[kc].z); if (x(lc, mc) < u) continue;
var nc = Ba(lc, mc, Ya, Pb.r); if (nc.erro) { ic = false; break; }
jc += nc.n;
var oc = Aa(lc, mc, Pb.r, null); if (oc) { ic = false; break; }
hc += x(lc, mc);
}
hc += jc * p((S.PESOS || {}).parede, 0) + (gc.length - 2) * p((S.PESOS || {}).conexao, 0);
if (ic) Rb.push({ custo: hc, cam: gc, seg: Zb, q: ec, ordem: Rb.length });
if (ic && (!Qb || hc < Qb.custo - u)) Qb = { custo: hc, cam: gc, seg: Zb, q: ec };
});
});
});
});
if (Qb && Nb) {
Nb = false;
if (Mb > 0 && Rb.length > 1) { Rb.sort(function (Xb, Yb) { return Xb.custo - Yb.custo || Xb.ordem - Yb.ordem; }); Qb = Rb[Math.min(Mb, Rb.length - 1)]; }
}
if (Qb) Ob += Qb.custo;
if (!Qb) { bb.push([Pb.virtual ? "a linha de água quente do entreforro não chega à coluna " + Pb.id + " (parede, vão, viga ou tubo no caminho) — trace à mão" : "a linha de água quente do entreforro não chega ao ponto " + Pb.p.k.famInst + ":" + Pb.p.k.id + " (parede, vão, viga ou tubo no caminho) — trace à mão", [Pb.virtual ? Wa.id : Pb.p.k.famInst]]); return; }
var Sb = db[Qb.seg], Tb = Qb.q;
if (x(Tb, Sb.a) > u && x(Tb, Sb.b) > u) { db.splice(Qb.seg, 1, { a: Sb.a, b: { x: Tb.x, z: Tb.z } }, { a: { x: Tb.x, z: Tb.z }, b: Sb.b }); }
for (var Ub = Qb.cam.length - 1; Ub >= 1; Ub--) {
var Vb = Qb.cam[Ub], Wb = Qb.cam[Ub - 1]; if (x(Vb, Wb) < u) continue;
db.push({ a: { x: Vb.x, z: Vb.z }, b: { x: Wb.x, z: Wb.z } });
wa.push({ a: z(Vb.x, Ya, Vb.z), b: z(Wb.x, Ya, Wb.z), r: Pb.r, sistema: "agua_quente", id: "linha" });
}
Pb.ok = true;
});
eb = cb.filter(function (Pb) { return Pb.ok; });
eb.forEach(function (Pb) {
for (var Qb = 0; Qb < db.length; Qb++) {
var Rb = db[Qb], Sb = Rb.b.x - Rb.a.x, Tb = Rb.b.z - Rb.a.z, Ub = Sb * Sb + Tb * Tb; if (!(Ub > u)) continue;
var Vb = ((Pb.L.x - Rb.a.x) * Sb + (Pb.L.z - Rb.a.z) * Tb) / Ub, Wb = { x: Rb.a.x + Sb * Vb, z: Rb.a.z + Tb * Vb };
if (Vb > u && Vb < 1 - u && x(Wb, Pb.L) <= u * 10) { db.splice(Qb, 1, { a: Rb.a, b: { x: Pb.L.x, z: Pb.L.z } }, { a: { x: Pb.L.x, z: Pb.L.z }, b: Rb.b }); break; }
}
});
return Ob;
}
function jb() {
var Mb = [];
function Nb(Sb) { for (var Tb = 0; Tb < Mb.length; Tb++) if (x(Mb[Tb], Sb) <= u * 10) return Tb; Mb.push({ x: Sb.x, z: Sb.z, v: [] }); return Mb.length - 1; }
db.forEach(function (Sb) { if (x(Sb.a, Sb.b) < u) return; var Tb = Nb(Sb.a), Ub = Nb(Sb.b); Mb[Tb].v.push(Ub); Mb[Ub].v.push(Tb); });
eb.forEach(function (Sb) { if (Sb.virtual || !Sb.n) return; var Tb = Nb(Sb.L), Ub = Nb({ x: Sb.L.x + Sb.n.x * Za, z: Sb.L.z + Sb.n.z * Za }); Mb[Tb].v.push(Ub); Mb[Ub].v.push(Tb); });
function Ob(Sb, Tb) { var Ub = { x: Mb[Tb].x - Mb[Sb].x, z: Mb[Tb].z - Mb[Sb].z }; Ub.L = Math.sqrt(Ub.x * Ub.x + Ub.z * Ub.z); return Ub; }
var Pb = 0.035, Qb = 0.6, Rb = 0;
Mb.forEach(function (Sb, Tb) { Sb.v.forEach(function (Ub) {
var Vb = Ob(Tb, Ub); if (!(Vb.L > u) || Vb.L > Qb) return;
Sb.v.forEach(function (Wb) { if (Wb === Ub) return;
var Xb = Ob(Tb, Wb); if (Math.abs(Xb.x * Vb.x + Xb.z * Vb.z) / (Xb.L * Vb.L) > Pb) return;
var Yb = { x: -Xb.x / Xb.L, z: -Xb.z / Xb.L };
Mb[Ub].v.forEach(function (Zb) { if (Zb === Tb) return;
var _b = Ob(Ub, Zb); if ((_b.x * Yb.x + _b.z * Yb.z) / _b.L < 1 - Pb) return;
Mb[Zb].v.forEach(function ($b) { if ($b === Ub) return;
var ac = Ob(Zb, $b); if ((ac.x * Vb.x + ac.z * Vb.z) / (ac.L * Vb.L) > -1 + Pb || Math.abs(ac.L - Vb.L) > 0.02) return;
Rb++;
});
});
});
}); });
return Rb;
}
var kb = 300, lb = Date.now();
var mb = ib(0), nb = jb();
if (nb > 0) {
var ob = { rank: 0, dentes: nb, custo: mb }, pb = 0;
for (var qb = 1; qb <= 8 && ob.dentes > 0 && Date.now() - lb < kb; qb++) {
var rb = ib(qb), sb = jb(); pb = qb;
if (sb < ob.dentes || (sb === ob.dentes && sb < nb && rb < ob.custo - u)) ob = { rank: qb, dentes: sb, custo: rb };
}
if (ob.rank !== pb) ib(ob.rank);
}
var tb = eb.filter(function (Mb) { return !Mb.virtual; });
var ub = [], vb = [];
function wb(Mb) { for (var Nb = 0; Nb < ub.length; Nb++) if (x(ub[Nb], Mb) <= u * 10) return Nb; ub.push({ x: Mb.x, z: Mb.z, e: [] }); return ub.length - 1; }
db.forEach(function (Mb) { if (x(Mb.a, Mb.b) < u) { wb(Mb.a); return; } var Nb = wb(Mb.a), Ob = wb(Mb.b); vb.push({ a: Nb, b: Ob }); ub[Nb].e.push(vb.length - 1); ub[Ob].e.push(vb.length - 1); });
var xb = wb(Xa), yb = {};
eb.forEach(function (Mb) { yb[wb(Mb.L)] = Mb; });
var zb = {}, Ab = [xb], Bb = {}; Bb[xb] = 1;
for (var Cb = 0; Cb < Ab.length; Cb++) ub[Ab[Cb]].e.forEach(function (Mb) { var Nb = vb[Mb], Ob = Nb.a === Ab[Cb] ? Nb.b : Nb.a; if (Bb[Ob]) return; Bb[Ob] = 1; zb[Ob] = { de: Ab[Cb], e: Mb }; Ab.push(Ob); });
var Db = {};
for (var Eb = Ab.length - 1; Eb >= 0; Eb--) { var Fb = Ab[Eb], Gb = yb[Fb] ? yb[Fb].dn : 0; ub[Fb].e.forEach(function (Mb) { var Nb = vb[Mb], Ob = Nb.a === Fb ? Nb.b : Nb.a; if (zb[Ob] && zb[Ob].de === Fb) Gb = Math.max(Gb, Db[Ob] || 0); }); Db[Fb] = Gb; }
function Hb(Mb) { return ub[Mb].e.map(function (Nb) { var Ob = vb[Nb]; return Ob.a === Mb ? Ob.b : Ob.a; }).filter(function (Nb) { return zb[Nb] && zb[Nb].de === Mb; }); }
function Ib(Mb, Nb, Ob) { var Pb = Nb.x - Mb.x, Qb = Nb.z - Mb.z, Rb = Ob.x - Nb.x, Sb = Ob.z - Nb.z; return Math.abs(Pb * Sb - Qb * Rb) < u * 10 && Pb * Rb + Qb * Sb > 0; }
var Jb = 0; eb.forEach(function (Mb) { Jb = Math.max(Jb, Mb.dn); });
var Kb = [xb];
while (Kb.length) {
var Lb = Kb.pop();
Hb(Lb).forEach(function (Mb) {
var Nb = Mb, Ob = Lb;
while (!yb[Nb] && Hb(Nb).length === 1 && Ib(ub[Ob], ub[Nb], ub[Hb(Nb)[0]])) { Ob = Nb; Nb = Hb(Nb)[0]; }
ab.push({ op: "trecho", id: Ia(Va, "l"), sistema: "agua_quente", material: ca, dn: ga(Math.max(Db[Mb] || 0, Db[Nb] || 0) || Jb), p1: z(ub[Lb].x, Ya, ub[Lb].z), p2: z(ub[Nb].x, Ya, ub[Nb].z), aq: String(Wa.id), aqParte: "distribuicao", isolamento: true });
Kb.push(Nb);
});
}
tb.forEach(function (Mb) {
var Nb = Mb.segs.map(function (Sb) { return { op: "trecho", id: Ia(Va, "d"), sistema: "agua_quente", material: ca, dn: Mb.p.dn, p1: Sb.p1, p2: Sb.p2, aq: String(Wa.id), aqParte: "descida", aqPonto: String(Mb.p.k.famInst) }; });
Nb.forEach(function (Sb) { ab.push(Sb); });
var Ob = Nb[1], Pb = { x: -Mb.n.x, y: 0, z: -Mb.n.z }, Qb = i() && i().giroPara ? i().giroPara({ x: 0, y: Ob.p2.y - Ob.p1.y, z: 0 }, Pb) : 0;
var Rb = { op: "acessorio", id: Ia(Va, "rg"), famId: "ra-registro-gaveta", tipoId: oa, trecho: Ob.id, novoId: Ob.id + "b", x: Ob.p1.x, y: Mb.yRg, z: Ob.p1.z, comprimento: aa, aq: String(Wa.id), aqParte: "descida" };
if (Qb) Rb.giro = Qb;
ab.push(Rb);
});
return { ops: ab, pend: bb, okLig: eb, reais: tb, virtuaisOk: eb.filter(function (Mb) { return Mb.virtual; }).map(function (Mb) { return Mb.id; }) };
}
function Na(Va, Wa) {
var Xa = {};
n(N.instalacoes && N.instalacoes.trechos).forEach(function (Ya) {
if (Ya.sistema !== "agua_fria" || !Ya.p1 || !Ya.p2 || x(Ya.p1, Ya.p2) > R.TOL) return;
var Za = s(Ya.p1.x) + "|" + s(Ya.p1.z); (Xa[Za] = Xa[Za] || { x: Ya.p1.x, z: Ya.p1.z, iv: [], r: w(Ya.dn) }).iv.push([Math.min(Ya.p1.y, Ya.p2.y), Math.max(Ya.p1.y, Ya.p2.y)]);
});
return Object.keys(Xa).map(function (Ya) { return Xa[Ya]; }).filter(function (Ya) {
Ya.iv.sort(function (_a, $a) { return _a[0] - $a[0]; });
var Za = null; Ya.iv.forEach(function (_a) { if (Za == null) { if (_a[0] <= Va + u) Za = _a[1]; } else if (_a[0] <= Za + $) Za = Math.max(Za, _a[1]); });
return Za != null && Za >= Wa - u;
});
}
function Oa(Va, Wa) { return sa.filter(function (Xa) { if (Wa < Xa.base - u || Wa > Xa.topo + u) return false; var Ya = Xa.p2.x - Xa.p1.x, Za = Xa.p2.z - Xa.p1.z, _a = Math.sqrt(Ya * Ya + Za * Za); if (!(_a > u)) return false; var $a = ((Va.x - Xa.p1.x) * Ya + (Va.z - Xa.p1.z) * Za) / (_a * _a); if ($a < 0 || $a > 1) return false; return x(Va, { x: Xa.p1.x + Ya * $a, z: Xa.p1.z + Za * $a }) <= Xa.esp / 2 - u; })[0] || null; }
function Pa(Va, Wa, Xa, Ya, Za) {
var _a = Wa.f, $a = [], ab = [], bb = [], cb = [];
Ya.forEach(function (rb) { var sb = w(rb.dnMax); rb.yD = Ka(rb.pontos.map(function (tb) { return Q._int.tetoDe(N, tb.c, tb.piso).y; }), sb); });
var db = Ya.map(function (rb) { return rb.yD; }).concat([Xa.yD]), eb = Math.min.apply(null, db), fb = Math.max.apply(null, db);
var gb = Math.ceil((aa + 2 * $) / W.passo) * W.passo, hb = w(Za);
function ib(rb, sb, tb) { return !Aa(z(rb.x, sb, rb.z), z(rb.x, tb, rb.z), hb, null); }
var jb = null, kb = null;
Na(eb, fb).some(function (rb) {
for (var sb = 1; sb <= D && !jb; sb++) E.some(function (tb) {
var ub = (rb.r + Y + hb) * sb, vb = { x: s(rb.x + tb[0] * ub), z: s(rb.z + tb[1] * ub) };
if (Oa(vb, Xa.yD) || !ib(vb, eb, fb)) return false;
jb = vb; kb = "no shaft da coluna de água fria (" + t(rb.x) + "; " + t(rb.z) + "), a " + t(ub) + " m dela"; return true;
});
return !!jb;
});
var lb = false;
if (!jb) {
var mb = Xa.eAQ, nb = Ya.every(function (rb) { return !!Oa(mb, rb.yD) && !!Oa(mb, (rb.yD + rb.piso) / 2); });
if (nb && ib(mb, Math.min(eb, Xa.yQ), Math.max(fb, Xa.yQ))) { jb = { x: mb.x, z: mb.z }; lb = true; kb = "embutida na parede do aquecedor " + _a.id + " (" + Xa.wA.id + "), que se repete nos pavimentos atendidos — prever o passante na laje com o estrutural"; }
}
if (!jb) { ab.push(["os pontos de " + Ya.length + " pavimento(s) sem aquecedor (aquecimento central em " + _a.id + ") — a coluna de água quente não achou caminho: nem shaft com coluna de água fria livre ao lado, nem a parede do aquecedor repetida nos pavimentos; trace a coluna à mão", [_a.id]]); return { ops: $a, pend: ab, ligados: 0, virtuais: [] }; }
var ob = lb ? { x: jb.x, z: jb.z } : null;
if (!lb) cb.push({ id: "coluna-" + _a.id, x: jb.x, z: jb.z, dn: Za });
var pb = Ya.filter(function (rb) { return rb.yD > Xa.yD; }).sort(function (rb, sb) { return rb.yD - sb.yD; }), qb = Ya.filter(function (rb) { return rb.yD < Xa.yD; }).sort(function (rb, sb) { return sb.yD - rb.yD; });
[pb, qb].forEach(function (rb) {
if (!rb.length) return;
var sb = lb && rb === qb ? Xa.yQ : Xa.yD, tb = [];
for (var ub = rb.length - 1; ub >= 0; ub--) tb[ub] = Math.max(rb[ub].dnMax, ub + 1 < rb.length ? tb[ub + 1] : 0);
rb.forEach(function (vb, wb) {
var xb = { op: "trecho", id: Ia(Va, "c"), sistema: "agua_quente", material: ca, dn: ga(tb[wb]), p1: z(jb.x, sb, jb.z), p2: z(jb.x, vb.yD, jb.z), aq: String(_a.id), aqParte: "coluna", isolamento: true };
$a.push(xb); wa.push({ a: xb.p1, b: xb.p2, r: w(xb.dn), sistema: "agua_quente", id: xb.id });
sb = vb.yD;
var yb = 0, zb = 0; vb.pontos.forEach(function (Gb) { yb += Gb.c.x; zb += Gb.c.z; }); yb /= vb.pontos.length; zb /= vb.pontos.length;
var Ab = lb ? [[-Xa.nA.x, -Xa.nA.z]] : E.slice().sort(function (Gb, Hb) { return x({ x: jb.x + Hb[0], z: jb.z + Hb[1] }, { x: yb, z: zb }) > x({ x: jb.x + Gb[0], z: jb.z + Gb[1] }, { x: yb, z: zb }) ? -1 : 1; });
var Bb = lb ? Z + Xa.dL + gb : gb, Cb = null;
Ab.some(function (Gb) {
var Hb = z(jb.x + Gb[0] * Bb, vb.yD, jb.z + Gb[1] * Bb), Ib = z(jb.x, vb.yD, jb.z);
var Jb = lb ? { n: 0 } : Ba(Ib, Hb, vb.yD, w(vb.dnMax)); if (Jb.erro) return false;
if (Aa(Ib, Hb, w(vb.dnMax), null)) return false;
Cb = { a: Ib, q: Hb }; return true;
});
if (!Cb) { ab.push(["a derivação da coluna de água quente para o pavimento a " + t(vb.piso) + " m não acha caminho no entreforro — trace à mão", vb.pontos.map(function (Gb) { return Gb.k.famInst; })]); return; }
var Db = { op: "trecho", id: Ia(Va, "c"), sistema: "agua_quente", material: ca, dn: ga(vb.dnMax), p1: Cb.a, p2: Cb.q, aq: String(_a.id), aqParte: "coluna", isolamento: true };
$a.push(Db); wa.push({ a: Db.p1, b: Db.p2, r: w(Db.dn), sistema: "agua_quente", id: Db.id });
var Eb = { op: "acessorio", id: Ia(Va, "rg"), famId: "ra-registro-gaveta", tipoId: oa, trecho: Db.id, novoId: Db.id + "b", x: s((Cb.a.x + Cb.q.x) / 2), y: vb.yD, z: s((Cb.a.z + Cb.q.z) / 2), comprimento: aa, aq: String(_a.id), aqParte: "coluna" };
$a.push(Eb);
var Fb = Ma(Va, _a, { x: Cb.q.x, z: Cb.q.z }, vb.yD, Xa.dL, vb.pontos, []);
Fb.ops.forEach(function (Gb) { $a.push(Gb); }); Fb.pend.forEach(function (Gb) { ab.push(Gb); });
Fb.reais.forEach(function (Gb) { bb.push(Gb); });
});
});
T.decisoes.push({ id: "aq.coluna", texto: "Aquecimento central: os pontos de " + Ya.length + " pavimento(s) sem aquecedor ligam ao aquecedor " + _a.id + " por uma coluna de água quente " + kb + " (decisão conservadora: o caminho que já atravessa as lajes; nunca furo no meio do cômodo), isolada, com registro de gaveta na derivação de cada pavimento (no entreforro: prever o acesso)." });
void ob;
return { ops: $a, pend: ab, ligados: bb.length, virtuais: cb, naParede: lb };
}
var Qa = {};
Ea.forEach(function (Va) { var Wa = Da[Va], Xa = String(Wa.A.f.id); (Qa[Xa] = Qa[Xa] || { A: Wa.A, proprio: null, centrais: [] }); if (Wa.central) Qa[Xa].centrais.push(Wa); else Qa[Xa].proprio = Wa; });
Object.keys(Qa).forEach(function (Va) {
var Wa = Qa[Va], Xa = Wa.A, Ya = Xa.f;
var Za = (Wa.proprio ? Wa.proprio.pontos : []).concat(Wa.centrais.reduce(function (ob, pb) { return ob.concat(pb.pontos); }, []));
var _a = 0; Za.forEach(function (ob) { ob.dn = Ga(ob.f); _a = Math.max(_a, ob.dn); });
Wa.centrais.forEach(function (ob) { ob.dnMax = 0; ob.pontos.forEach(function (pb) { ob.dnMax = Math.max(ob.dnMax, pb.dn); }); });
var $a = w(_a), ab = Ca(Ya, Xa.af);
var bb = [Q._int.tetoDe(N, Ya, ab).y].concat(Wa.proprio ? Wa.proprio.pontos.map(function (ob) { return Q._int.tetoDe(N, ob.c, ob.piso).y; }) : []);
var cb = Ka(bb, $a);
var db = La(Va, Xa, _a, cb); if (!db) return;
var eb = db.ops.slice(), fb = [], gb = 0, hb = [];
var ib = Wa.centrais.length ? Pa(Va, Xa, db, Wa.centrais, _a) : null;
if (ib) { ib.pend.forEach(function (ob) { fb.push(ob); }); gb += ib.ligados; }
if (ib && ib.naParede && !Wa.proprio) eb = eb.filter(function (ob) { return ob !== db.s4; });
if (Wa.proprio || (ib && ib.virtuais.length)) {
var jb = Ma(Va, Ya, db.raiz, cb, db.dL, Wa.proprio ? Wa.proprio.pontos : [], ib ? ib.virtuais : []);
jb.ops.forEach(function (ob) { eb.push(ob); }); jb.pend.forEach(function (ob) { fb.push(ob); });
gb += jb.reais.length; hb = jb.reais;
if (ib && ib.virtuais.length && !jb.virtuaisOk.length) { fb.push(["a coluna de água quente do aquecedor " + Ya.id + " não se liga à distribuição do pavimento dele — trace à mão", [Ya.id]]); ib = null; }
}
if (ib) ib.ops.forEach(function (ob) { eb.push(ob); });
fb.forEach(function (ob) { U(ob[0], ob[1]); });
if (!gb) { U("nenhum ponto de água quente ligou ao aquecedor " + Ya.id + " — trace à mão", [Ya.id]); return; }
T.ligados += gb;
if (hb.length) T.decisoes.push({ id: "aq.distribuicao", texto: "Água quente do aquecedor " + Ya.id + " (" + (R.MATERIAIS[ca] || {}).nome + "): distribuição no entreforro a " + t(cb) + " m, a " + t(db.dL) + " m da face da parede; descida embutida até cada ponto (" + hb.map(function (ob) { return ob.p.k.famInst + ":" + ob.p.k.id + " DN " + ob.p.dn; }).join(", ") + ") com registro de gaveta logo acima do ramal de água fria, volante para dentro do cômodo. DN do sub-ramal pela tabela de água quente (aq.dn_tubulacao); a montante, o maior a jusante (o Traçar confere vazão, pressão e velocidade pelo método da NBR 5626 — js/hidaq.js)." });
eb.forEach(function (ob) { T.ops.push(ob); });
var kb = null; try { kb = h() && h().tabela ? h().tabela("aq.dilatacao_cpvc_tigre") : null; } catch (ob) { kb = null; }
var lb = n(kb && kb.colunas).map(function (ob) { var pb = /trecho_(\d+)m/.exec(ob); return pb ? Number(pb[1]) : null; }).filter(function (ob) { return ob > 0; }).sort(function (ob, pb) { return ob - pb; })[0];
if (lb) { var mb = eb.filter(function (ob) { return ob.op === "trecho" && ob.sistema === "agua_quente" && y(ob.p1, ob.p2) >= lb - u; });
if (mb.length) T.avisos.push({ texto: "Água quente do aquecedor " + Ya.id + ": " + mb.length + " trecho(s) reto(s) de " + t(lb) + " m ou mais (" + mb.map(function (ob) { return t(y(ob.p1, ob.p2)) + " m"; }).join(", ") + ") — preveja a compensação da dilatação térmica (lira ou junta; tabela de liras do fabricante, aq.dilatacao_cpvc_tigre).", elementos: mb.map(function (ob) { return String(ob.id); }) }); }
var nb = ia ? ia.consulta("aq2020.isolamento", { parametro: "toda_extensao" }, "texto", "água quente: isolamento") : null;
T.avisos.push({ texto: "Água quente do aquecedor " + Ya.id + ": " + (nb && nb.ok ? nb.valor + " (NBR 5626:2020 " + nb.linha.item + ")" : "isolamento térmico da distribuição (NBR 5626:2020)") + " — a linha do entreforro corre fora do ambiente aquecido: o isolamento térmico (tubo de espuma de polietileno, insumo SINAPI) entra no levantamento por bitola.", elementos: [String(Ya.id)] });
});
Ta();
Ua();
var Ra = c("HidCriterios", "./hidcriterios.js");
if (Ra && Ra.lancarPassantes && T.ops.length) {
try {
var Sa = Ra.lancarPassantes(T.ops, N, O); T.passantes = Sa.n;
if (Sa.n) T.avisos.push({ texto: "Água quente: " + Sa.n + " travessia(s) de laje com o furo previsto (tubo-camisa fixado na fôrma antes da concretagem; vai ao orçamento do modelo) — confira a posição com o projeto estrutural (ABNT NBR 6118, aberturas em lajes).", elementos: Sa.trechos.slice(0, 40) });
} catch (Va) { T.pendencias.push({ chave: "ta.passantes", texto: "Água quente — passantes: não consegui conferir as travessias de laje (" + (Va && Va.message ? Va.message : Va) + ") — confira à mão", elementos: [] }); }
}
return T;
function Ta() {
var Va = j(), Wa = T.ops;
if (Va) {
var Xa = null; try { Xa = Va.conferir({ estado: N, avaliarFam: O, trechos: Wa, acessorios: Wa, parametros: P.gas || {} }); } catch (Ya) { Xa = null; T.pendencias.push({ chave: "ta.gas13103", texto: "Aparelho a gás: a conferência da NBR 13103 falhou (" + (Ya && Ya.message ? Ya.message : Ya) + "); confira à mão", elementos: [] }); }
if (Xa) {
T.gas = Xa;
Xa.achados.forEach(function (Ya) {
var Za = { chave: Ya.chave, texto: (Ya.gravidade === "erro" ? "PROIBIDO — " : "") + Ya.texto, elementos: Ya.elementos, gravidade: Ya.gravidade, regra: Ya.regra, norma: "NBR 13103:2024 " + Ya.item + " (texto conferido; 6ª ed. = 2020 + Emenda 1, lida e conferida em 11/12/2026)" };
if (Ya.corrigir) Za.acao = { tipo: "ops", ops: Ya.corrigir.ops, texto: Ya.corrigir.texto };
(Ya.gravidade === "aviso" ? T.avisos : T.pendencias).push(Za);
});
Xa.decisoes.forEach(function (Ya) { T.decisoes.push({ id: Ya.id, texto: Ya.texto }); });
}
}
V.forEach(function (Ya) {
if (!Ya.eletrico) return;
var Za = Ya.valores || {}, _a = Ya.f, $a = Va && Va._int ? Va._int.pontoForca : null;
var ab = n(N.familias).some(function (lb) { var mb = g() && g().porId ? g().porId(lb.famId) : null; return mb && mb.categoria === "dispositivo_eletrico" && (String((lb.inst || {}).Equipamento) === String(_a.id)); });
if (!ab) {
var bb = [p(Za.Potencia_W, 0) > 0 ? Za.Potencia_W + " W" : "potência da ficha não informada", Za.Tensao_V ? (/V/.test(String(Za.Tensao_V)) ? String(Za.Tensao_V) : Za.Tensao_V + " V") : null, p(Za.Disjuntor_A, 0) > 0 ? "disjuntor " + Za.Disjuntor_A + " A" : null, p(Za.Bitola_mm2, 0) > 0 ? "fio ≥ " + Za.Bitola_mm2 + " mm²" : null].filter(Boolean).join(", ");
var cb = 0; try { var db = O(_a.famId, _a.tipoId, _a.inst || {}); cb = db && db.caixa ? (db.caixa.x1 - db.caixa.x0) / 2 : 0; } catch (lb) { cb = 0; }
var eb = p(_a.rotY, 0), fb = { x: Math.cos(eb), z: -Math.sin(eb) }, gb = Y + W.passo, hb = p(_a.y, 0) + p(Za.Altura, 0) / 2;
var ib = { x: s(p(_a.x, 0) - fb.x * (cb + gb)), y: s(hb), z: s(p(_a.z, 0) - fb.z * (cb + gb)) };
var jb = $a ? $a({ id: String(_a.id), rot: eb, tensao: q(Za.Tensao_V) }, ib) : null;
if (jb && jb.ops && jb.ops[0]) jb.ops[0].inst.Potencia_W = p(Za.Potencia_W, 0);
var kb = { chave: "ta.eletrico_ponto", texto: Ya.nome + " " + _a.id + ": circuito e ponto de força EXCLUSIVOS (" + bb + " — ficha do fabricante) — o modelo não tem; o circuito é do projeto elétrico", elementos: [String(_a.id)], gravidade: "pendencia" };
if (jb) kb.acao = { tipo: "ops", ops: jb.ops, texto: jb.texto };
T.pendencias.push(kb);
}
if (Ya.acumulacao) {
if (Za.Valvula_seguranca === false) T.pendencias.push({ chave: "ta.boiler_valvula", texto: Ya.nome + " " + _a.id + ": a válvula de segurança de pressão foi desligada — o manual do fabricante a exige na entrada de água fria, entre o registro e o aquecedor", elementos: [String(_a.id)], gravidade: "pendencia", acao: { tipo: "ops", ops: [{ op: "instancia", id: _a.id, inst: { Valvula_seguranca: true } }], texto: "religar a válvula de segurança da família" } });
else T.decisoes.push({ id: "aq.boiler_valvula", texto: Ya.nome + " " + _a.id + ": válvula de segurança de pressão na entrada de água fria (da família; manual do fabricante), entre o registro de gaveta e o aquecedor." });
T.pendencias.push({ chave: "ta.boiler_respiro", texto: Ya.nome + " " + _a.id + ": RESPIRO em instalação de baixa pressão (alimentação pela caixa d'água) — no ponto mais alto da água quente, subindo acima do nível máximo da caixa d'água conforme o manual do fabricante (Cumulus, p.3/9/10) — não está modelado; lance o tubo do respiro", elementos: [String(_a.id)], gravidade: "pendencia" });
}
});
}
function Ua() {
var Va = l(), Wa = k(), Xa = m();
if (!Va || !Wa || !Xa || !n(M.ops).length || !T.ops.length) {
if (T.ops.length) T.decisoes.push({ id: "aq.hidraulica", texto: "Vazão, pressão e velocidade da água quente: conferidas pelo Dimensionar (o Traçar não recebeu o modelo completo)." });
return;
}
var Ya = null; try { Ya = Wa.aplicar(n(M.ops).concat([{ op: "lote", id: "ta-aq-conferir", ops: T.ops }])); } catch (ab) { Ya = null; }
if (!Ya) return;
var Za = h(), _a = Za ? Za.consulta("af.pressao.estatica_maxima", null, "valor") : { ok: false }, $a = P.aqPressaoSaida_kpa != null ? p(P.aqPressaoSaida_kpa, null) : null;
Object.keys(Qa).forEach(function (ab) {
var bb = Qa[ab].A, cb = bb.f, db = T.ops.filter(function (tb) { return tb.op === "trecho" && tb.sistema === "agua_quente" && String(tb.aq) === String(cb.id); }).map(function (tb) { return String(tb.id); });
if (!db.length) return;
var eb = d().rede(Ya, O), fb = n(d().conectoresDoEstado(Ya, O)).filter(function (tb) { return String(tb.famInst) === String(cb.id) && tb.sistema === "agua_quente"; })[0];
if (!fb) return;
var gb = []; n(Ya.instalacoes && Ya.instalacoes.trechos).forEach(function (tb) { if (db.indexOf(String(tb.id)) >= 0 || db.indexOf(String(tb.id).replace(/b$/, "")) >= 0) gb.push(String(tb.id)); });
function hb(tb, ub) {
var vb = Za.contexto(), wb = fb.y + Xa.kpaParaM(tb, Xa.agua(Xa.T_PADRAO_C).rho);
var xb = { modelo: { estado: Ya, avaliarFam: O }, aguaQuente: { alimentacao: { conector: String(fb.id), tipo: "pressao", carga_m: wb } }, opcoes: { travados: ub ? gb : [] } };
try { return Va.calcular(xb, vb, eb, {}); } catch (yb) { return null; }
}
var ib = $a != null ? $a : (_a.ok ? p(_a.valor, null) : null);
if (ib == null) return;
var jb = hb(ib, true); if (!jb || !jb.rede) return;
var kb = {}; db.forEach(function (tb) { kb[tb] = 1; });
var lb = n(jb.verificacoes).filter(function (tb) { return /velocidade/i.test(tb.nome) && tb.status === "reprovado"; });
var mb = n(jb.verificacoes).filter(function (tb) { return /press/i.test(tb.nome) && /m[ií]nima/i.test(tb.nome) && tb.status === "reprovado"; });
var nb = hb(ib, false), ob = [];
function pb(tb, ub, vb) { var wb = String(tb).replace(/b$/, ""); if (!kb[wb] || !(vb > ub)) return; var xb = ob.filter(function (yb) { return yb.id === wb; })[0]; if (!xb) ob.push({ id: wb, de: ub, para: vb }); else xb.para = Math.max(xb.para, vb); }
n(nb && nb.trechos).forEach(function (tb) { if (tb && tb.tipo === "tubo") pb(tb.aresta != null ? tb.aresta : tb.id, p(tb.dnModelo, 0), p(tb.dn, 0)); });
n(nb && nb.ops).forEach(function (tb) { var ub = n(Ya.instalacoes.trechos).filter(function (vb) { return String(vb.id) === String(tb.id); })[0]; if (ub && tb.dn) pb(tb.id, ub.dn, tb.dn); });
var qb = { aquecedor: String(cb.id), carga_kpa: ib, origemCarga: $a != null ? "informada (parametros.aqPressaoSaida_kpa)" : "teto: pressão estática máxima da NBR 5626 (" + (_a.ok ? _a.fonte.doc : "") + ") — sem a pressão real da água fria na entrada do aquecedor", velocidade: lb.length, pressao: mb.length, mudancas: ob, conferidas: n(jb.verificacoes).map(function (tb) { return tb.nome + " [" + tb.status + "]"; }).filter(function (tb, ub, vb) { return vb.indexOf(tb) === ub; }), pontos: n(jb.pontos).length };
T.hidraulica.push(qb);
var rb = ob.length ? { tipo: "dn", mudancas: ob, texto: "aumentar o DN: " + ob.slice(0, 4).map(function (tb) { return tb.id + " " + tb.de + " → " + tb.para; }).join("; ") + (ob.length > 4 ? " e mais " + (ob.length - 4) + " trecho(s)" : "") } : null;
if (lb.length) T.pendencias.push({ chave: "ta.aq_velocidade", texto: "Água quente do aquecedor " + cb.id + ": velocidade acima do limite da NBR 5626 em " + lb.length + " trecho(s) (" + lb.slice(0, 4).map(function (tb) { return tb.alvo + " " + t(tb.valor) + " > " + t(tb.limite) + " m/s"; }).join("; ") + ")" + (rb ? " — Corrigir aumenta o DN" : " — sem DN comercial que resolva: divida o ramal"), elementos: lb.map(function (tb) { return String(tb.alvo); }), gravidade: "erro", acao: rb });
var sb = o(nb, rb);
if (mb.length) T.pendencias.push({ chave: "ta.aq_pressao", texto: "Água quente do aquecedor " + cb.id + ": " + mb.length + " nó(s) da rede sem a pressão mínima da NBR 5626 com " + t(ib) + " kPa na saída do aquecedor (" + mb.slice(0, 4).map(function (tb) { return tb.alvo + " " + t(tb.valor) + " < " + t(tb.limite) + " kPa"; }).join("; ") + ")" + (sb ? " — Corrigir aumenta o DN no caminho do ponto crítico" : " — aumentar DN não resolve: eleve o reservatório ou pressurize"), elementos: mb.map(function (tb) { return String(tb.alvo); }), gravidade: "erro", acao: sb });
if (!lb.length && !mb.length) T.decisoes.push({ id: "aq.hidraulica", texto: "Água quente do aquecedor " + cb.id + ": velocidade e pressão conferidas pela NBR 5626 (método dos pesos, js/hidaq.js) com o DN traçado — " + ($a != null ? t(ib) + " kPa informados na saída do aquecedor" : "velocidade conferida; a pressão foi conferida contra o TETO de " + t(ib) + " kPa (pressão estática máxima), não contra a pressão real") + "." });
if ($a == null) T.pendencias.push({ chave: "ta.aq_pressao_entrada", texto: "Água quente do aquecedor " + cb.id + ": a pressão REAL na saída do aquecedor depende da água fria na entrada dele menos a perda do aparelho (catálogo) — rode o Dimensionar (pressão do reservatório) para conferir a pressão mínima dos pontos", elementos: [String(cb.id)], gravidade: "pendencia" });
});
}
}
function K(M) {
var N = {}, O = [];
n(M).forEach(function (Q) {
if (!Q || Q.id == null) return;
if (Q.op === "apagar") { delete N[String(Q.id)]; return; }
if (Q.aq != null && /^ta-aq-/.test(String(Q.id))) { if (!N[String(Q.id)]) O.push(String(Q.id)); N[String(Q.id)] = Q; }
});
var P = [];
O.forEach(function (Q) { var R = N[Q]; if (!R) return; P.push(Q); if (R.op === "acessorio" && R.novoId) P.push(String(R.novoId)); });
return P;
}
var L = { VERSAO: 2, tracar: J, aquecedores: I, anteriores: K, _int: { acaoDePressao: o } };
a.HidAQTraco = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
