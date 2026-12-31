/*RA:b384e3c7dd036a5877983abb1f95093e:823e866838ce446d55f209dc79592371*/
(function (a) {
"use strict";
function b(D, E) { return a[D] || (typeof require === "function" ? require("./" + E) : null); }
var c = b("MadT4", "madt4.js"), d = b("MadT4Calc", "madt4calc.js"), e = b("MadT3Lig", "madt3lig.js"), f = c._util, g = f.D, h = f.copia, i = f.ext, j = f.br, k = f.norm;
var l = c.FOLGA, m = c.CUBO;
function n(D, E) { return D[0] * E[0] + D[1] * E[1] + D[2] * E[2]; }
function o(D, E) { return [D[0] - E[0], D[1] - E[1], D[2] - E[2]]; }
function p(D) { var E = Math.sqrt(n(D, D)) || 1; return [D[0] / E, D[1] / E, D[2] / E]; }
function q(D, E, F) { return [D[0] + E[0] * F, D[1] + E[1] * F, D[2] + E[2] * F]; }
function r(D, E) {
var F = D.info, G = D.p, H = D.membros.map(function (aa) { var ba = {}; Object.keys(aa).forEach(function (ca) { ba[ca] = aa[ca]; }); ba.eixo0 = aa.p0.slice(); ba.eixo1 = aa.p1.slice(); return ba; }), I = [], J = e.caixa, K = e.distCaixas;
function L(aa) { return E[aa.g] || { b: 0.1, h: 0.2 }; }
function M(aa) { return J(aa.p0, aa.p1, c.upDe(aa), L(aa).b, L(aa).h); }
function N(aa) { return J(aa.eixo0, aa.eixo1, c.upDe(aa), L(aa).b, L(aa).h); }
var O = [F.cx, F.cz, F.Hap + m.sobe], P = [F.cx, F.cz, F.Hap - m.desce], Q = J(P, O, [1, 0, 0], m.d, m.d);
var R = H.filter(function (aa) { return aa.g === "E"; }), S = H.filter(function (aa) { return aa.g === "CB"; }), T = H.filter(function (aa) { return aa.g === "FR"; }), U = F.n;
function V(aa, ba, ca, da, ea) {
var fa = p(o(aa.eixo1, aa.eixo0)), ga = L(aa), ha = ba ? c.upDe(aa) : c.upDe(aa), ia = k(aa.eixo0, aa.eixo1), ja = 0, ka = 0, la = 0.01, ma, na;
function oa(pa) { var qa = ba ? aa.eixo0 : q(aa.eixo0, fa, pa), ra = ba ? q(aa.eixo1, fa, -pa) : aa.eixo1, sa = k(qa, ra), ta = J(qa, ra, ha, ga.b, ga.h), ua = ba ? [sa / 2 - da, sa / 2] : [-sa / 2, -sa / 2 + da], va = Infinity; ca.forEach(function (wa) { var xa = K(ta, wa.b, ua, wa.jan, ea); if (xa < va) va = xa; }); return va; }
for (na = 0; na < 2; na++) { for (ma = 0; ma < 600; ma++) { ja = oa(ka); if (ja >= l - 1e-9) break; ka += la; } if (na === 0) { ka = Math.max(0, ka - la); la = 0.002; } }
return { t: ka, minD: ja };
}
function W(aa, ba) { return ba ? [aa.s[0] - 0.7, aa.s[0]] : [-aa.s[0], -aa.s[0] + 0.7]; }
var X = [];
(function () {
var aa = R[0], ba = [{ b: Q, jan: [-Q.s[0], Q.s[0]], id: "CUBO" }], ca = [];
[R[1 % U], R[(U - 1) % U]].forEach(function (ia) { ba.push({ b: N(ia), jan: W(N(ia), true), id: ia.id }); ca.push(ia.id); }); S.slice(0, 1).concat(S.slice(U - 1)).forEach(function (ia) { ba.push({ b: N(ia), jan: W(N(ia), true), id: ia.id }); ca.push(ia.id); });
var da = V(aa, 1, ba, 0.6, 0.004); R.forEach(function (ia) { var ja = p(o(ia.eixo1, ia.eixo0)); ia.p1 = q(ia.eixo1, ja, -da.t); ia.bisel = { tipo: "espigao-cubo", aparo: da.t }; I.push({ peca: ia.id, contra: "CUBO," + ca.join(","), folga_mm: da.minD * 1000, aparo_mm: da.t * 1000 }); });
if (S.length) {
var ea = S[0], fa = [{ b: Q, jan: [-Q.s[0], Q.s[0]], id: "CUBO" }], ga = []; [R[0], R[1 % U]].forEach(function (ia) { fa.push({ b: N(ia), jan: W(N(ia), true), id: ia.id }); ga.push(ia.id); }); [S[1 % U], S[(U - 1) % U]].forEach(function (ia) { fa.push({ b: N(ia), jan: W(N(ia), true), id: ia.id }); ga.push(ia.id); });
var ha = V(ea, 1, fa, 0.6, 0.004); S.forEach(function (ia) { var ja = p(o(ia.eixo1, ia.eixo0)); ia.p1 = q(ia.eixo1, ja, -ha.t); ia.bisel = { tipo: "caibro-cubo", aparo: ha.t }; I.push({ peca: ia.id, contra: "CUBO," + ga.join(","), folga_mm: ha.minD * 1000, aparo_mm: ha.t * 1000 }); });
}
})();
(function () {
var aa = T[0], ba = L(aa), ca = { 0: 0, 1: 0 }, da = p(o(aa.eixo1, aa.eixo0));
[[0, R[0]], [1, R[1 % U]]].forEach(function (ea) {
var fa = ea[1], ga = N(fa), ha = ea[0], ia = V(aa, ha, [{ b: ga, jan: [-ga.s[0], -ga.s[0] + 1.2], id: fa.id }], 0.6, 0.004);
ca[ha] = ia; });
T.forEach(function (ea, fa) { var ga = p(o(ea.eixo1, ea.eixo0)); ea.p0 = q(ea.eixo0, ga, ca[0].t); ea.p1 = q(ea.eixo1, ga, -ca[1].t); ea.bisel = { tipo: "frechal-canto", aparo: [ca[0].t, ca[1].t] };
I.push({ peca: ea.id + "/ini", contra: "E" + (fa + 1), folga_mm: ca[0].minD * 1000, aparo_mm: ca[0].t * 1000 }); I.push({ peca: ea.id + "/fim", contra: "E" + (((fa + 1) % U) + 1), folga_mm: ca[1].minD * 1000, aparo_mm: ca[1].t * 1000 }); });
})();
(function () {
var aa = H.filter(function (ca) { return ca.g === "T"; }), ba = {};
aa.forEach(function (ca) { var da = ca.id.split("_")[1]; if (ca.agua === 0) ba[da] = ca; });
Object.keys(ba).forEach(function (ca) {
var da = ba[ca], ea = {}; [[0, R[0]], [1, R[1 % U]]].forEach(function (fa) { var ga = N(fa[1]), ha = fa[1].eixo0, ia = [-ga.s[0], ga.s[0]]; ea[fa[0]] = V(da, fa[0], [{ b: ga, jan: ia, id: fa[1].id }], 0.5, 0.006); });
aa.forEach(function (fa) { if (fa.id.split("_")[1] !== ca) return; var ga = p(o(fa.eixo1, fa.eixo0)); fa.p0 = q(fa.eixo0, ga, ea[0].t); fa.p1 = q(fa.eixo1, ga, -ea[1].t); fa.bisel = { tipo: "terca-espigao", angulo_graus: 90 - 180 / U, aparo: [ea[0].t, ea[1].t] };
I.push({ peca: fa.id + "/ini", contra: "E" + (fa.agua + 1), folga_mm: ea[0].minD * 1000, aparo_mm: ea[0].t * 1000 }); I.push({ peca: fa.id + "/fim", contra: "E" + (((fa.agua + 1) % U) + 1), folga_mm: ea[1].minD * 1000, aparo_mm: ea[1].t * 1000 }); });
});
})();
var Y = H.filter(function (aa) { return aa.g === "PC"; })[0];
if (Y) {
Y.p1 = [F.cx, F.cz, F.Hap - m.desce]; Y.bisel = { tipo: "pilar-central-topo", aparo: m.desce };
var Z = M(Y), _ = Infinity; R.forEach(function (aa) { var ba = K(Z, M(aa), [Z.s[0] - 0.5, Z.s[0]], [aa.p1 ? k(aa.p0, aa.p1) / 2 - 0.9 : 0, k(aa.p0, aa.p1) / 2], 0.006); if (ba < _) _ = ba; });
I.push({ peca: "PC/topo", contra: "espigões", folga_mm: _ * 1000, aparo_mm: m.desce * 1000 });
}
var $ = Infinity; I.forEach(function (aa) { if (aa.folga_mm < $) $ = aa.folga_mm; });
return { membros: H, folgas: I, resumo: { n: I.length, minimo_mm: $, ok: I.length > 0 && $ >= l * 1000 - 0.5 }, cubo: { d: m.d, desce: m.desce, sobe: m.sobe } };
}
var s = -1.2, t = -2.0;
function u(D) { return D <= 1 ? t : (D >= 10 ? s : t + (s - t) * Math.log(D) / Math.LN10); }
function v(D, E, F) {
var G = F.info, H = F.p, I = (E.vento && E.vento.q) || 0, J = H.fechamento === "aberto" ? 0 : (E.vento && E.vento.cpiMax != null ? E.vento.cpiMax : 0), K = H.peDireito + G.incl * G.apotema, L = Math.min(2 * G.R, 2 * K) / 10, M = H.telha.peso + ((D.cargas && D.cargas.outros) || 0), N = Math.cos(G.beta);
var O = L / N, P = O * G.dz, Q = (G.apotema + G.beiral) / N, R = L * Q, S = u(P), T = u(R), U = I * (-T + J), V = Math.max(0, 1.4 * I * (-S + J) - M * G.sc), W = Math.max(0, 1.4 * U - M * G.sc);
return { fonte: "EN 1991-1-4, Tabela 7.5 (cobertura em águas, zonas de aresta) — SECUNDÁRIA, a confirmar pelo RT", cpe: T, cpe_terca: S, cpe_sela: T, cpe10: s, cpe1: t, cpi: J, q: I, h_m: K, wf_m: L, wf: L, p_loc_kN_m2: U, g2_plano_kN_m2: M * G.sc, vNet_kN_m2: W, ell_m: O, A_terca_m2: P, A_sela_m2: R, V_terca: V * P, V_sela: W * R,
passos: ["Zona e área: a faixa de largura wf ao longo do espigão é a zona de aresta (F) da cobertura em águas; cpe,10 = " + j(s, 1) + " e cpe,1 = " + j(t, 1) + " (EN 1991-1-4, Tab. 7.4a/7.5 — SECUNDÁRIA, ADOÇÃO, a confirmar pelo RT); cpe = cpe,1 + (cpe,10 − cpe,1)·log10(A) para 1 ≤ A ≤ 10 m² (7.2.1(2)): terça A = " + j(P, 2) + " m² → cpe = " + j(S, 2) + "; sela A = " + j(R, 2) + " m² → cpe = " + j(T, 2) + ".", "Vento local de aresta: wf = mín(2R; 2h)/10 = mín(" + j(2 * G.R) + "; " + j(2 * K) + ")/10 = " + j(L, 2) + " m ao longo de cada espigão; cpe = −1,2 (EN 1991-1-4, Tab. 7.5, SECUNDÁRIA — a confirmar pelo RT); p = q·(1,2 + cpi) = " + j(I, 3) + " × " + j(1.2 + J, 2) + " = " + j(U, 3) + " kN/m²; líquido por m² de planta: 1,4·p − g2·√(1+i²) = " + j(W, 3) + " kN/m².", "Ponta da terça: ℓ = wf/cos β = " + j(O, 2) + " m × dz = " + j(G.dz, 2) + " m → V = " + j(W * P) + " kN; sela: " + j(R, 2) + " m² → V = " + j(W * R) + " kN."] };
}
function w(D, E, F, G, H) {
var I = g(), J = I.ML, K = I.MM, L = K.classe2022(D.classe), M = B().perfilFn(D), N = D.params, O = G.info, P = e.noChapa, Q = e.noChapaM;
var R = { kmod: F.kmodRef, kmod1: F.kmod1Ref, kmod2: F.kmod2Ref, rhok: L.rhok, k90Tipo: L.grupo === "dicotiledonea" ? "folhosa" : "conifera" }, S = J.cfg(R), T = { ligacoes: {}, apoios90: {}, tipologia: "T4" };
var U = F.espigao, V = N.incl, W = Math.cos(O.beta), X = J.PARAFUSOS["WT-T-8,2"], Y = J.roscaRaxd({ Rk_ref: X.RaxK_cruzado150, lefRef: X.lefRef, lefA: X.lefRef * 0.8, lefB: X.lefRef * 0.8, kmod: S.kmod }).Rd;
function Z(bb, cb) { return bb && bb[cb + "Eq"] != null ? bb[cb + "Eq"] : (bb && bb[cb]) || 0; }
var _ = v(D, F, G); T.ventoLocal = _;
T.ligacoes.espigaoApice = P(J, S, "espigão × cubo do ápice", Math.max(0.05, U.apice.N), Math.max(0.05, U.apice.NEq), Math.max(0.05, U.apice.S), Math.max(0.05, U.apice.SEq), E.E, { descricao: "Espigão no cubo de aço do ápice: chapa interna t = 8 mm em fenda no espigão + pinos inox; a chapa é a aba radial do cubo (soldada ao tubo Ø" + j(m.d * 1000, 0) + " × " + j(m.t * 1000, 1) + "); a ponta do espigão é aparada a ≥ 10 mm do tubo e dos vizinhos (carga SÓ por chapa e pinos)." });
var $ = F.pilarCentral ? F.pilarCentral.N : 0, aa = m.A * S.fy * 1e3 / S.gamaA1, ba = Math.PI / 32 * (Math.pow(m.d, 4) - Math.pow(m.d - 2 * m.t, 4)) / m.d, ca = ba * S.fy * 1e3 / S.gamaA1;
var da = Math.max(0.05, (F.cubo && F.cubo.Hres) || 0), ea = m.desce, fa = da * ea, ga = $ / aa + fa / ca;
T.ligacoes.cuboApice = { descricao: "Cubo do ápice: tubo de aço Ø" + j(m.d * 1000, 1) + " × " + j(m.t * 1000, 1) + " mm (A = " + j(m.A * 1e4, 1) + " cm²) com " + (G.membros.filter(function (bb) { return bb.g === "E" || bb.g === "CB"; }).length) + " chapas radiais t = 8 mm; detalhe do cubo e da solda de oficina: fabricante/RT.", N_kN: $, N_Rd_kN: aa, M_kNm: fa, M_Rd_kNm: ca, braco_m: ea, H_res_kN: da, eta: ga, w_cm3: ba * 1e6,
passos: ["Tubo do cubo: N,Rd = A·fy/γa1 = " + j(aa) + " kN; M,Rd = W·fy/γa1 = " + j(ca, 2) + " kN·m; compressão do pilar central N = " + j($) + " kN; flexão pela RESULTANTE vetorial das barras no nó, por combinação (não o máximo por barra): H,res = " + j(da, 2) + " kN × braço calculado " + j(ea, 2) + " m (o tubo é preso no pilar a " + j(m.desce * 100, 0) + " cm abaixo do nó; sem pilar o nó está em equilíbrio, H,res = 0) → M = " + j(fa, 2) + " kN·m; η = N/N,Rd + M/M,Rd = " + j(ga, 3) + " (NBR 8800)."] };
T.ligacoes.cuboApice.ok = ga <= 1 + 1e-9;
(function () {
var bb = T.ligacoes.espigaoApice.pinos || {}, cb = H && H.membros ? H.membros.filter(function (Db) { return Db.id === "E1"; })[0] : null, db = cb && cb.bisel ? cb.bisel.aparo : 0.2, eb = bb.a1 || 0.06, fb = bb.nr || 1, gb = bb.a3 || 0.07;
var hb = Math.max(0.05, db + gb + (fb - 1) * eb / 2 - m.d / 2), ib = 0.008, jb = Math.max(0.03, ((T.ligacoes.espigaoApice.chapa && T.ligacoes.espigaoApice.chapa.largura_mm) || 100) / 1000), kb = Math.max(0.05, U.apice.N), lb = Math.max(0.05, U.apice.S), mb = lb * hb;
var nb = ib * jb * jb / 6, ob = nb * S.fy * 1e3 / S.gamaA1, pb = ib * jb, qb = ib / Math.sqrt(12), rb = (2 * hb / qb) * Math.sqrt(S.fy / 200000) / Math.PI, sb = rb <= 1.5 ? Math.pow(0.658, rb * rb) : 0.877 / (rb * rb), tb = sb * pb * S.fy * 1e3 / S.gamaA1, ub = kb / tb + mb / ob;
var vb = 485, wb = [0.005, 0.006, 0.008, 0.010, 0.012], xb = wb[wb.length - 1], yb = Infinity, zb, Ab = Math.sqrt(Math.pow(kb / (2 * jb) + 6 * mb / (2 * jb * jb), 2) + Math.pow(lb / (2 * jb), 2));
for (zb = 0; zb < wb.length; zb++) { var Bb = 0.6 * vb * 0.707 * wb[zb] * 1e3 / 1.35; if (Ab / Bb <= 1) { xb = wb[zb]; yb = Ab / Bb; break; } if (zb === wb.length - 1) { xb = wb[zb]; yb = Ab / Bb; } }
var Cb = Math.max(ub, yb);
T.ligacoes.cuboRadial = { descricao: "Chapa radial do cubo (t = 8 mm, " + j(jb * 1000, 0) + " mm de largura) em balanço do tubo ao centróide dos pinos do espigão (e = " + j(hb * 1000, 0) + " mm) e solda de filete tubo–chapa de " + j(xb * 1000, 0) + " mm nos 2 lados.", e_m: hb, N_kN: kb, S_kN: lb, M_kNm: mb, M_Rd_kNm: ob, chi: sb, lambda0: rb, N_Rd_kN: tb, solda: { perna_mm: xb * 1000, fw_MPa: vb, f_kN_m: Ab, eta: yb }, eta_chapa: ub, eta: Cb, ok: Cb <= 1 + 1e-9,
passos: ["Chapa radial: e = aparo " + j(db * 1000, 0) + " + a3 " + j(gb * 1000, 0) + " + (nr − 1)·a1/2 " + j((fb - 1) * eb / 2 * 1000, 0) + " − raio do tubo " + j(m.d / 2 * 1000, 0) + " = " + j(hb * 1000, 0) + " mm; M = S·e = " + j(lb) + " × " + j(hb, 3) + " = " + j(mb, 3) + " kN·m ≤ M,Rd = " + j(ob, 3) + " kN·m.", "Compressão com flambagem local (balanço, KL = 2e, r = t/√12): λ0 = " + j(rb, 3) + ", χ = " + j(sb, 3) + ", N,Rd = " + j(tb) + " kN; η = N/N,Rd + M/M,Rd = " + j(ub, 3) + " (NBR 8800).", "Solda de filete (adoção: eletrodo fw = " + j(vb, 0) + " MPa, γw2 = 1,35; garganta 0,707·perna; 2 lados × " + j(jb * 1000, 0) + " mm): força por comprimento f = " + j(Ab, 1) + " kN/m (N + flexão somados, a favor, com o cortante) × resistência " + j(0.6 * vb * 0.707 * xb * 1e3 / 1.35, 1) + " kN/m (perna " + j(xb * 1000, 0) + " mm) → η = " + j(yb, 3) + "; símbolo e perna na folha E04 (N3)."] };
})();
var ha = E.FR.h / 2, ia = V * W, ja = 1 / Math.sqrt(1 + ia * ia);
var ka = Math.max(0.05, U.heel.S || 0, _.V_sela * ja), la = Math.max(0.05, U.heel.SEq || 0, _.V_sela * ja), ma = Math.max(0.05, U.heel.N), na = Math.max(0.05, U.heel.NEq), oa = ma * ha, pa = na * ha;
T.ligacoes.espigaoCanto = Q(J, S, "espigão × canto (sela sobre o frechal)", ma, na, ka, la, pa, E.E, { descricao: "Espigão no canto: sela de aço (chapa em L, t = 8 mm) + pinos inox no espigão e no frechal/pilar; resiste ao empuxo (componente horizontal da compressão do espigão), ao arrancamento do vento (inclusive a faixa de aresta, cpe local −1,2) e ao MOMENTO da excentricidade da sela; a madeira do espigão fica a ≥ 10 mm do frechal (a sela ocupa a folga).", momentoSela: { delta_m: ha, M_d_kNm: oa, M_eq_kNm: pa } });
T.ligacoes.espigaoCanto.arrancamento_kN = Math.max(U.heel.V, _.V_sela); T.ligacoes.espigaoCanto.empuxo_kN = U.heel.H; T.ligacoes.espigaoCanto.arrancamento_local_kN = _.V_sela;
T.ligacoes.espigaoCanto.passos = ["Momento na sela: a sela apoia no topo do frechal, δ = h_FR/2 = " + j(ha * 100, 0) + " cm acima do eixo do nó do modelo; M = N·δ = " + j(ma) + " × " + j(ha, 3) + " = " + j(oa, 3) + " kN·m (equivalente da madeira " + j(pa, 3) + " kN·m) aplicado ao grupo de pinos do espigão como momento polar.", "Vento local de aresta (cpe = −1,2, faixa de " + j(_.wf, 2) + " m; EN 1991-1-4, Tab. 7.5, SECUNDÁRIA — a confirmar pelo RT): arrancamento líquido na sela V = " + j(_.V_sela) + " kN."].concat(T.ligacoes.espigaoCanto.passos);
var qa = F.cinta.fim, ra = U.heel.H / (2 * Math.sin(O.beta)), sa = (U.heel.HEq || U.heel.H) / (2 * Math.sin(O.beta)), ta = Math.max(0.05, qa.N, ra), ua = Math.max(0.05, qa.NEq, sa), va = Math.max(0.05, qa.S), wa = Math.max(0.05, qa.SEq);
T.ligacoes.cintaCanto = Q(J, S, "cinta do canto (frechal × frechal)", ta, ua, va, wa, 0, E.FR, { descricao: "Cinta de aço no canto do anel: os dois frechais param a ≥ 10 mm do espigão; a tração do anel (empuxo horizontal dos espigões) passa pela cinta (chapa interna t = 8 mm + pinos inox nos dois frechais). Chapa verificada pela seção bruta, LÍQUIDA (fu/γa2, γa2 = 1,35) e pelo esmagamento dos furos (NBR 8800)." });
T.ligacoes.cintaCanto.passos = ["O empuxo horizontal do espigão no canto (" + j(U.heel.H) + " kN) é resolvido pela tração do ANEL do frechal: N_anel = H/(2·sen β) = " + j(U.heel.H / (2 * Math.sin(O.beta))) + " kN por equilíbrio do nó (β = " + j(O.beta * 180 / Math.PI, 1) + "°); a cinta é dimensionada por MAX(N do modelo, envolvente a/b/d = " + j(qa.N) + " kN; H/(2·sen β) = " + j(ra) + " kN) = " + j(ta) + " kN e cortante de ponta " + j(va) + " kN."].concat(T.ligacoes.cintaCanto.passos);
T.ligacoes.cintaCanto.N_fim_kN = ta; T.ligacoes.cintaCanto.N_max_barra_kN = F.cinta.N;
var xa = F.torcaoFR || d.torcaoFR(E, U, F.cinta, I.MD.perfilEResist(D.classe, M("curta")).f.fvd, O.beta);
T.ligacoes.torcaoFrechal = { descricao: "Torção nas pontas do frechal no canto: o empuxo horizontal do espigão atua na sela (topo do frechal), a δ = " + j(xa.delta * 100, 0) + " cm do eixo; a componente perpendicular a cada frechal (H·cos β) gira a ponta.", T_kNm: xa.T, tau_T_MPa: xa.tau_T, tau_V_MPa: xa.tau_V, fvd_MPa: xa.fvd, alfa: xa.alfa, eta: xa.eta, ok: xa.ok,
passos: ["Torção na ponta do frechal: T = H·cos β·δ = " + j(xa.H) + " × " + j(Math.cos(O.beta), 3) + " × " + j(xa.delta, 3) + " = " + j(xa.T, 3) + " kN·m; τT = T/(α·a·c²) = " + j(xa.tau_T, 3) + " MPa (α = " + j(xa.alfa, 3) + "); τV = 1,5·V/(b·h) = " + j(xa.tau_V, 3) + " MPa; (τV + τT)/fv,d → η = " + j(xa.eta, 3) + " (NBR 7190-1:2022; soma linear, a favor; a seção do frechal cresce no laço se reprovar)."] };
T.detalheSela = F.detalheSela || "chapa";
if (T.detalheSela === "chapa") {
var ya = T.ligacoes.torcaoFrechal;
T.ligacoes.torcaoFrechal = { descricao: "Torção nas pontas do frechal: NÃO se aplica ao detalhe padrão (sela + cinta numa chapa única; madeira sem torção); a referência é a do detalhe alternativo (sela só sobre o frechal).", referencia: { T_kNm: ya.T_kNm, tau_T_MPa: ya.tau_T_MPa, eta: ya.eta }, eta: 0, ok: true, passos: ["Detalhe padrão: sela + cinta em chapa única — torção do frechal não considerada (referência do detalhe alternativo: η = " + j(ya.eta, 3) + ")."] };
var za = Math.max(U.heel.HEq || 0, U.heel.H || 0), Aa = e.chapaUnica(S, za, ta, ha, Math.max(0.03, E.FR.h - 0.05), 0.008), Ba = H && H.membros ? H.membros.filter(function (bb) { return bb.id === "FR1"; })[0] : null;
T.ligacoes.chapaUnicaCanto = i({ descricao: "Chapa única sela + cinta: entra em fenda no espigão e nos dois frechais; pinos da cinta no eixo do frechal; verificada por M = H·e_v no plano (NBR 8800); a madeira do frechal fica sem torção." }, Aa);
T.ligacoes.pontaFrechalCabe = i({ descricao: "Os grupos de pinos da sela e da cinta cabem na ponta do frechal (espaçamentos da NBR 7190-1)." }, e.pontaFrechalCabe(O.lado / O.nS, Ba && Ba.bisel ? Ba.bisel.aparo[0] : 0, T.ligacoes.cintaCanto.pinos, T.ligacoes.espigaoCanto.pinos));
}
var Ca = F.esf.T, Da = Ca ? (Ca.VEq != null ? Ca.VEq : Ca.V) : 0, Ea, Fa, Ga = Math.max(Da, _.V_terca);
for (Ea = 2; Ea <= 24; Ea += 2) { Fa = J.roscaInclinada({ F: Ga + Ga * V, n: Ea, anguloGraus: 45, Rax_d: Y }); if (Fa.ok) break; }
T.ligacoes.tercaEspigao = { descricao: "Terça com ponta em bisel de " + j(90 - 180 / O.n, 1) + "° em planta assentada no espigão em estribo de aço; parafusos de rosca total a 45° (par cruzado).", parafuso: "SFS WT-T 8,2 × 300 (ETA-12/0063)", porApoio: Ea, Rax_d: Y, F_d: Da, H_d: Da * V, eta: Fa.eta, ok: Fa.ok, vento_local: { V_terca: _.V_terca, wf_m: _.wf_m, cpe: _.cpe_terca, fonte: _.fonte }, passos: ["Reação do apoio da terça no espigão = " + j(Da) + " kN; componente ao longo da água H = V·tgθ = " + j(Da * V) + " kN; arrancamento líquido da faixa de aresta = " + j(_.V_terca) + " kN; dimensionado para V = " + j(Ga) + " kN."].concat(Fa.passos) };
var Ha = F.esf.T || { Nt: 0, Nc: 0, V: 0, NtEq: 0, NcEq: 0, VEq: 0 };
T.ligacoes.tercaEspigaoAxial = P(J, S, "terça × espigão (esforço axial da terça pelo estribo)", Math.max(0.05, Ha.Nt, Ha.Nc), Math.max(0.05, Z(Ha, "Nt"), Z(Ha, "Nc")), Math.max(0.05, Ha.V, _.V_terca), Math.max(0.05, Z(Ha, "V"), _.V_terca), E.T, { descricao: "Estribo de aço na ponta da terça (chapa interna t = 8 mm + pinos inox): transmite ao espigão o esforço axial N da terça (anel de terças: escora/tirante entre espigões) sem contato de madeira." });
if (O.caibro) {
var Ia = F.caibro, Ja = Ia.apice, Ka = Ia.pe;
T.ligacoes.caibroApice = P(J, S, "caibro × cubo do ápice", Math.max(0.05, Ja.N), Math.max(0.05, Ja.NEq), Math.max(0.05, Ja.S), Math.max(0.05, Ja.SEq), E.CB, { descricao: "Caibro de meio de água no cubo do ápice: chapa interna em fenda + pinos; ponta aparada a ≥ 10 mm do tubo e dos espigões vizinhos." });
T.ligacoes.caibroPe = P(J, S, "caibro × frechal (pé)", Math.max(0.05, Ka.N), Math.max(0.05, Ka.NEq), Math.max(0.05, Ka.S, Ka.V), Math.max(0.05, Ka.SEq, Ka.VEq), E.CB, { descricao: "Pé do caibro sobre o frechal/pilar do meio do lado: sela de aço (chapa em L) + pinos; resiste ao empuxo e ao arrancamento do vento." });
var La = 2 * (Ca ? (Ca.VEq != null ? Ca.VEq : Ca.V) : 0), Ma, Na; for (Ma = 2; Ma <= 24; Ma += 2) { Na = J.roscaInclinada({ F: Math.max(0.1, La) * (1 + V), n: Ma, anguloGraus: 45, Rax_d: Y }); if (Na.ok) break; }
T.ligacoes.tercaCaibro = { descricao: "Terça contínua sobre o caibro de meio: parafusos de rosca total a 45° em cada cruzamento (reação do apoio intermediário da terça ≈ 2·V,máx).", parafuso: "SFS WT-T 8,2 × 300 (ETA-12/0063)", porApoio: Ma, Rax_d: Y, F_d: La, eta: Na.eta, ok: Na.ok, passos: ["Reação da terça contínua no caibro ≈ 2·V,máx = " + j(La) + " kN (a reação do apoio intermediário de viga de 2 vãos vale 1,25·w·L; o cortante junto ao apoio, 0,625·w·L)."].concat(Na.passos) };
}
if (O.pilarCentral) {
var Oa = F.pilarCentral;
T.ligacoes.pilarCentralTopo = P(J, S, "pilar central × tubo do cubo (topo)", Math.max(0.05, Oa.Nt || 0.05), Math.max(0.05, Oa.NtEq || 0.05), Math.max(0.05, Oa.S), Math.max(0.05, Oa.SEq), E.PC, { descricao: "Topo do pilar central: o tubo do cubo desce " + j(m.desce * 100, 0) + " cm dentro do pilar (fenda + pinos inox) e transmite compressão por apoio da chapa de topo e tração/cortante pelos pinos." });
var Pa = I.MD.perfilEResist(D.classe, M("curta")).f.fc0d, Qa = 0.15 * 0.15, Ra = Oa.N / Qa / 1000;
T.apoios90.apoioPilarCentralTopo = { descricao: "Compressão na chapa de topo do pilar central (150 × 150 mm)", R_d: Oa.N, area_cm2: Qa * 1e4, sigma_c0_MPa: Ra, fc0d_MPa: Pa, eta: Ra / Pa, ok: Ra / Pa <= 1 + 1e-9, passos: ["Chapa de topo do pilar central: σc,0 = " + j(Oa.N) + " kN / " + j(Qa * 1e4, 0) + " cm² = " + j(Ra, 3) + " MPa ≤ fc,0,d = " + j(Pa, 3) + " MPa → η = " + j(Ra / Pa, 3) + " (NBR 7190-1:2022)."] };
}
var Sa = Math.max(U.heel.V, 0.001), Ta = E.E.b * 0.20, Ua = J.alfaN(20), Va = M("longa").kmod, Wa = Math.min(L.fc90k * Va / 1.4 * Ua, 0.25 * L.fc0k * Va / 1.4 * Ua), Xa = Sa / Ta / 1000, Ya = Xa / Wa;
T.apoios90.apoioEspigaoSela = { descricao: "Compressão ⊥ às fibras do frechal sob a sela do espigão (200 mm)", R_d: Sa, area_cm2: Ta * 1e4, sigma_c90_MPa: Xa, fc90d_MPa: Wa, alphaN: Ua, eta: Ya, ok: Ya <= 1 + 1e-9, passos: ["Sela do espigão sobre o frechal: σc,90 = " + j(Sa) + " kN / " + j(Ta * 1e4, 0) + " cm² = " + j(Xa, 3) + " MPa ≤ fc90,d·αn = " + j(Wa, 3) + " MPa → η = " + j(Ya, 3) + " (NBR 7190-1:2022, 6.3.3)."] };
if (O.caibro) { var Za = Math.max(F.caibro.pe.V, 0.001), _a = E.CB.b * 0.20, $a = Za / _a / 1000, ab = $a / Wa; T.apoios90.apoioCaibroPe = { descricao: "Compressão ⊥ às fibras do frechal sob o pé do caibro (200 mm)", R_d: Za, area_cm2: _a * 1e4, sigma_c90_MPa: $a, fc90d_MPa: Wa, eta: ab, ok: ab <= 1 + 1e-9, passos: ["Pé do caibro sobre o frechal: σc,90 = " + j(Za) + " kN / " + j(_a * 1e4, 0) + " cm² = " + j($a, 3) + " MPa ≤ " + j(Wa, 3) + " MPa → η = " + j(ab, 3) + "."] }; }
if (H && H.folgas) T.folgas = H.resumo;
T.verificacoes = Object.keys(T.ligacoes).map(function (bb) { return { nome: bb, eta: T.ligacoes[bb].eta, ok: T.ligacoes[bb].ok !== false && T.ligacoes[bb].eta <= 1 + 1e-9 }; }).concat(Object.keys(T.apoios90).map(function (bb) { return { nome: bb, eta: T.apoios90[bb].eta, ok: T.apoios90[bb].ok !== false && T.apoios90[bb].eta <= 1 + 1e-9 }; }));
T.eta = Math.max.apply(null, T.verificacoes.map(function (bb) { return bb.eta; })); T.ok = T.verificacoes.every(function (bb) { return bb.ok; });
T.passos = []; Object.keys(T.ligacoes).forEach(function (bb) { if (T.ligacoes[bb].passos) T.passos = T.passos.concat(T.ligacoes[bb].passos); }); Object.keys(T.apoios90).forEach(function (bb) { T.passos = T.passos.concat(T.apoios90[bb].passos); });
return T;
}
function x(D) {
var E = [], F = D.G, G = F.info, H = D.aparo;
function I(K, L, M, N) { E.push({ regra: K, peca: L, mensagem: M, correcao: N }); }
F.membros.filter(function (K) { return K.g === "E"; }).forEach(function (K) { if (!(K.nos && K.nos.length)) I("espigao-sem-no", K.id, "Espigão sem nós de apoio das terças.", "Revisar a geometria (nH ≥ 2)."); });
if (H && H.folgas) H.folgas.forEach(function (K) { if (K.folga_mm < l * 1000 - 0.5) I("folga-construtiva", K.peca, "Folga de " + K.folga_mm.toFixed(1).replace(".", ",") + " mm contra " + K.contra + " (mínimo 10 mm).", "Aumentar o aparo da ponta."); });
if (!H || !H.folgas || !H.folgas.length) I("folga-nao-medida", "T4", "As folgas construtivas não foram medidas.", "Rodar o aparo (aparar).");
if (D.res && D.res.cinta && D.res.cinta.N > 0 && D.lig && D.lig.ligacoes.cintaCanto && D.lig.ligacoes.cintaCanto.ok === false) I("cinta", "cinta do canto", "A cinta do canto não atende a tração do anel.", "Aumentar a chapa/pinos da cinta ou a seção do frechal.");
Object.keys((D.res && D.res.esbeltez) || {}).forEach(function (K) { if (D.res.esbeltez[K].lambdaMax > 140) I("esbeltez", K, "Esbeltez " + D.res.esbeltez[K].lambdaMax.toFixed(0) + " > 140 no grupo " + K + ".", "Engrossar a peça."); });
if (G.caibro && !F.membros.some(function (K) { return K.g === "P" && K.ptLado === G.nS / 2; })) I("caibro-sem-pilar", "CB", "Caibro de meio sem pilar no meio do lado.", "Usar nS par.");
var J = {}; E.forEach(function (K) { J[K.regra] = (J[K.regra] || 0) + 1; });
return { achados: E, porRegra: J, ok: E.length === 0 };
}
function y(D, E, F, G) {
var H = {}, I, J = { etas: {}, ligacoes: {} }, K = 0, L;
Object.keys(D).forEach(function (P) { if (P.charAt(0) !== "_") H[P] = D[P]; }); H.diagnostico = i({}, D.diagnostico || {}, { semCintaFR: true });
try { I = d.rodar(H, E.secoes); } catch (P) { return { obrigatoria: true, mecanismo: true, etaMax: Infinity, etas: {}, ligacoes: {}, motivo: "sem a cinta o modelo não fecha (" + String(P.message).slice(0, 80) + "): a cinta é OBRIGATÓRIA" }; }
var M = B().pior(I, E.secoes); Object.keys(M).forEach(function (P) { if (P === "FR") return; J.etas[P] = M[P]; K = Math.max(K, M[P]); });
var N = w(H._pad4, E.secoes, I, F, G); N.verificacoes.forEach(function (P) { if (/cinta|torcao|chapaUnica|pontaFrechal/i.test(P.nome)) return; J.ligacoes[P.nome] = P.eta; K = Math.max(K, P.eta); });
J.etaMax = K; J.obrigatoria = K > 1 + 1e-9; J.mecanismo = false;
var O = Object.keys(J.etas).concat(Object.keys(J.ligacoes)).sort(function (P, Q) { return (J.etas[Q] || J.ligacoes[Q]) - (J.etas[P] || J.ligacoes[P]); })[0];
J.motivo = J.obrigatoria ? "sem a cinta (frechal sem rigidez axial) o η passa de 1 (" + K.toFixed(2).replace(".", ",") + " em " + O + "): a cinta é OBRIGATÓRIA" : "sem a cinta (frechal sem rigidez axial) as terças da ponta, as diagonais das paredes, os pilares, os espigões e os estribos continuam com η ≤ 1 (máx. " + K.toFixed(2).replace(".", ",") + " em " + O + "): o empuxo tem outras vias (diagonais das paredes, anel de terças); a cinta fica como projeto (redundância e continuidade do anel), não como única via";
return J;
}
function z(D) { var E = {}; Object.keys(D).forEach(function (F) { if (typeof D[F] !== "function") E[F] = D[F]; }); return E; }
function A(D, E, F) {
F = F || {};
var G = D.krBase != null ? D.krBase : (F.kr0 || 8000), H = null, I = [], J, K, L, M = false;
for (L = 0; L < (F.voltasBase || 3); L++) {
D._krBase = H || G; J = d.dimensionar(D, L ? J.secoes : E, F); K = d.base(D, J.resultado, J.secoes);
I.push({ krUsado: H ? h(H) : G, Ktheta: K.Ktheta, porGrupo: Object.keys(K.porGrupo).reduce(function (Z, _) { Z[_] = K.porGrupo[_].Ktheta; return Z; }, {}) });
if (D.krBase != null) { M = true; break; }
var N = {}, O = true; Object.keys(K.porGrupo).forEach(function (Z) { var _ = H && H[Z] != null ? H[Z] : G, $ = K.porGrupo[Z].Ktheta; if ($ && Math.abs($ - _) / _ >= 0.12) O = false; N[Z] = !$ ? _ : (Math.min(_, $) === _ ? 0.5 * (_ + $) : $); });
if (O) { M = true; break; } H = N;
}
var P = K.grupoGov, Q = H && H[P] != null ? H[P] : G, R = { auto: D.krBase == null, krBase: Q, Ktheta: K.Ktheta, convergiu: M, voltas: I, porGrupo: Object.keys(K.porGrupo).reduce(function (Z, _) { Z[_] = { krBase: H && H[_] != null ? H[_] : G, Ktheta: K.porGrupo[_].Ktheta }; return Z; }, {}) };
var S = 0; while (K.LG && K.LG.ok === false && S < 8) { var T = false; ["P", "PC"].forEach(function (Z) { if (J.secoes[Z] && B().crescer(D._pad4, J.secoes, Z, J.resultado)) T = true; }); if (!T) break; S++; D._krBase = H || G; J = d.dimensionar(D, J.secoes, F); K = d.base(D, J.resultado, J.secoes); J.resultado.avisos.push("T4: base reprovada — pilar crescido para " + Math.round(J.secoes.P.b * 100) + " cm (volta " + S + ")."); }
if (!M) J.resultado.avisos.push("N6/T4: a rigidez da base não convergiu em " + I.length + " voltas — conferir.");
D._krBase = null;
var U = D._pad4, V = c.geometria(U.params), W = r(V, J.secoes), X = c.fonte(U.params, J.secoes, { classe: U.classe }, W);
var Y = { secoes: J.secoes, resultado: J.resultado, historico: J.historico, semSolucao: J.semSolucao, pior: J.pior, ligacoes: K.LG, rigidezBase: R, tipologia: "T4", aparo: { folgas: W.folgas, resumo: W.resumo, cubo: W.cubo } };
Y.fonte = { pecas: X.pecas, volume_por_material_m3: c.volumePorMaterial(X.pecas) };
Y.t4 = { params: U.params, info: z(V.info), membros: W.membros.map(function (Z) { return { id: Z.id, g: Z.g, agua: Z.agua == null ? null : Z.agua, p0: Z.p0, p1: Z.p1, eixo0: Z.eixo0, eixo1: Z.eixo1, nos: Z.nos || [], bisel: Z.bisel || null, canto: Z.canto || null, pe: Z.pe || null, ws: Z.ws || null, d: Z.d == null ? null : Z.d }; }), folgas: W.folgas };
Y.ligacoesT4 = w(U, J.secoes, J.resultado, V, W);
Y.auditoria = x({ G: V, sec: J.secoes, res: J.resultado, lig: Y.ligacoesT4, aparo: W });
Y.semCinta = y(D, J, V, W);
return Y;
}
function B() { return a.MadT3Calc || require("./madt3calc.js"); }
var C = { aparar: r, ligacoes: w, ventoLocal: v, auditar: x, projetar: A };
if (typeof module !== "undefined" && module.exports) module.exports = C;
else a.MadT4Lig = C;
})(typeof window !== "undefined" ? window : this);
