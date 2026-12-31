/*RA:304e307e8fb3f9122c93d7947bd1af3c:325a7aeee68ad1b52fe29b57057ef9da*/
(function (a) {
"use strict";
function b(aa, ba) { if (a[aa]) return a[aa]; if (typeof require === "function") { try { return require(ba); } catch (ca) {} } return null; }
function c() { return b("AlvEstrutural", "./alvestrutural.js"); }
function d() { return b("PlacaElastica", "./placaelastica.js"); }
function e() { return b("InfContEmpuxo", "./infcontempuxo.js"); }
function f() { return b("ConcViga", "./concviga.js"); }
function g() { return b("ConcLaje", "./conclaje.js"); }
function h(aa, ba) { if (aa == null || aa === "") return ba; var ca = Number(aa); return isFinite(ca) ? ca : ba; }
function i(aa) { return Array.isArray(aa) ? aa : []; }
function j(aa) { return Math.round(aa * 100) / 100; }
function k(aa) { return Math.round(aa * 1000) / 1000; }
function l(aa, ba) { return Number(aa).toFixed(ba == null ? 2 : ba).replace(".", ","); }
function m(aa, ba) { return k(Math.ceil(aa / ba - 1e-6) * ba); }
function n(aa) { return aa * Math.PI / 180; }
var o = 9.81, p = 1.4, q = 2.0, r = 500 / 1.15, s = 25, t = 22, u = 1.1;
var v = { "0.14": 0.035, "0.19": 0.040 }, w = 0.015, x = 0.20, y = 0.20;
var z = 8;
var A = { 8: 0.503, 10: 0.785, 12.5: 1.227, 16: 2.011, 20: 3.142 };
var B = ["ABNT NBR 16868-1:2020, conferida em cópia de consulta (o responsável técnico confere no exemplar dele antes de assinar)", "ABNT NBR 6122:2022 (flutuação e base)", "GERSCOVICH, D. Empuxos de terra. FEUERJ, 2010 (Rankine)", "UNESP, notas de aula de obras de terra (empuxo em repouso, K0 = 1 − sen φ')"];
function C(aa) { return 1 - Math.sin(n(aa)); }
function D(aa) { return 90 - 2 * Math.atan(Math.sqrt(aa)) * 180 / Math.PI; }
function E(aa, ba) {
var ca = h(aa.terra, 0), da = { p: function () { return 0; }, u: function () { return 0; }, s: function () { return 0; }, E: 0, M: 0, K: 0 }; if (!(ca > 0.01)) return da;
var ea = i(aa.camadas).length ? aa.camadas : [Object.assign ? Object.assign({ topo: ca }, aa.solo) : (function () { var la = { topo: ca }, ma; for (ma in aa.solo) la[ma] = aa.solo[ma]; return la; })()];
var fa = e().calcular({ teoria: "rankine", modo: "ativo", cotaTopo: ca, cotaBase: 0, q: h(aa.q, 0), nivelAgua: h(aa.na, 0) > 0 ? Math.min(ca, h(aa.na, 0)) : null, desprezarCoesao: true,
camadas: ea.map(function (la) { var ma = h(la.phi, 0); return { nome: la.nome || "solo", topo: h(la.topo, ca), gamma: h(la.gama, null), gsat: h(la.gsat, null), c: 0, phi: ba ? D(C(ma)) : ma }; }) });
if (!fa.ok) return { erro: fa.pendencias.join(" ") };
var ga = fa.diagrama;
function ha(la, ma) { var na = ca - la, oa; if (na < -1e-9) return 0; for (oa = 0; oa + 1 < ga.length; oa++) if (ga[oa + 1].z - ga[oa].z > 1e-9 && na <= ga[oa + 1].z + 1e-9) { var pa = ga[oa], qa = ga[oa + 1], ra = Math.max(0, (na - pa.z) / (qa.z - pa.z)); return pa[ma] + (qa[ma] - pa[ma]) * ra; } return ga.length ? ga[ga.length - 1][ma] : 0; }
function ia(la) { return ha(la, "sEf"); } function ja(la) { return ha(la, "u"); }
var ka = fa.K.map(function (la) { return la.K; });
return { s: ia, u: ja, p: function (la) { return ia(la) + ja(la); }, E: fa.Eh + fa.Ew, M: fa.momento, K: Math.max.apply(null, ka), Ks: fa.K };
}
function F(aa, ba) { var ca = 400, da = 0, ea = 0; for (var fa = 0; fa < ca; fa++) { var ga = (fa + 0.5) * ba / ca, ha = aa(ga) * ba / ca; da += ha; ea += ha * ga; } return { E: da, M: ea }; }
function G(aa, ba, ca, da, ea, fa) {
var ga = fa.lados === "livre", ha = ga ? 4 : Math.max(12, Math.min(48, Math.round(aa / 0.2))), ia = Math.max(14, Math.min(30, Math.round(ba / 0.1))), ja = 1e-6, ka = ga ? 1 : aa;
var la = d().placa({ nx: ha, nz: ia, dx: ka / ha, dz: ba / ia, E: ca, nu: ga ? 0 : 0.2, h: da, kv: 0, levanta: false, presos: function (ra) {
var sa = [0, 0, 0]; function ta(ua) { sa = [sa[0] || ua[0], sa[1] || ua[1], sa[2] || ua[2]]; }
if (ra.z < ja) ta(fa.base === "apoiada" ? [1, 1, 0] : [1, 1, 1]);
if (ra.z > ba - ja && fa.topo === "travado") ta([1, 1, 0]);
if (!ga && (ra.x < ja || ra.x > ka - ja)) ta(fa.lados === "apoiado" ? [1, 0, 1] : [1, 1, 1]);
return sa; } });
var ma = la.novaCarga(), na = ba / ia, oa = ka / ha;
la.con.forEach(function (ra) { var sa = la.nos[ra[0]].z, ta = 0.288675, ua = 0, va = 0; [-ta, ta].forEach(function (wa) { var xa = 0.5 + wa, ya = ea(sa + xa * na) * na * oa / 2; ua += ya * (1 - xa); va += ya * xa; }); ma[ra[0]] += ua / 2; ma[ra[1]] += ua / 2; ma[ra[2]] += va / 2; ma[ra[3]] += va / 2; });
var pa = la.resolver(ma); if (!pa.ok) return { ok: false, motivo: pa.motivo };
var qa = { ok: true, L: ka, H: ba, nos: la.nos, con: la.con, w: pa.w, Mx: pa.Mx, Mz: pa.Mz, Mxz: pa.Mxz, p: la.nos.map(function (ra) { return ea(ra.z); }), Vbase: 0, Vlado: [], Vtopo: 0 };
la.nos.forEach(function (ra, sa) {
var ta = Math.abs(1e12 * pa.w[sa]), ua = ra.x < ja || ra.x > ka - ja, va = ra.z < ja, wa = ra.z > ba - ja;
if (va && !(ua && !ga)) qa.Vbase = Math.max(qa.Vbase, ta / (ua ? oa / 2 : oa));
if (wa && !ua && fa.topo === "travado") qa.Vtopo = Math.max(qa.Vtopo, ta / oa);
if (ua && !ga && !va && !(wa && fa.topo === "travado")) qa.Vlado.push({ x: ra.x, z: ra.z, V: ta / (wa ? na / 2 : na) });
});
qa.VladoMax = qa.Vlado.reduce(function (ra, sa) { var ta = Math.max(0, Math.min(ba - 0.4, sa.z - 0.2)), ua = 0, va = 0; qa.Vlado.forEach(function (wa) { if (wa.x === sa.x && wa.z >= ta - ja && wa.z <= ta + 0.4 + ja) { ua += wa.V; va++; } }); return va ? Math.max(ra, ua / va) : ra; }, 0);
return qa;
}
function H(aa, ba, ca) { var da = aa === "concreto" || ba <= 10 ? 1 : (ba <= 12.5 ? 0.75 : 0.5); return r * da * (ca ? 0.5 : 1); }
function I(aa, ba, ca, da) { var ea = aa / 1e4 * da / (0.8 * ca); return ea > 0.45 * ba ? 0.8 * 0.45 * ba * ca * 1000 * (ba - 0.4 * 0.45 * ba) : aa / 1e4 * da * 1000 * Math.min(0.95 * ba, ba - 0.4 * ea); }
function J(aa, ba, ca, da, ea, fa) {
var ga = null, ha = "a alvenaria esmaga antes: use bloco mais largo ou de maior fbk", ia = (ca.tanque ? 0.2 : Math.min(6 * ca.t, fa === "principal" ? 0.8 : 0.6)) + 1e-9, ja = 1e9;
[8, 10, 12.5, 16, 20].forEach(function (ka) {
var la = da(ka / 1000), ma = H(ca.material, ka, ca.tanque), na = c().viga(1, la, ca.fd, Math.max(aa, 1e-6), ma, ca.t); if (!(la > 0.03) || !na.ok) return;
var oa = na.As + Math.max(0, ba) / (ma * 1000) * 1e4; if (fa === "principal") { var pa = c().viga(1, la, ca.fd, Math.max(1.4 * aa, 1e-6), ma, ca.t), qa = 0.001 * ca.t * 1e4; oa = Math.max(oa, pa.ok ? Math.min(qa, pa.As + Math.max(0, ba) / (ma * 1000) * 1e4) : qa); } else oa = Math.max(oa, (ca.tanque ? 0.001 : 0.0005) * ca.t * 1e4);
for (var ra = 4; ra >= 1; ra--) { var sa = ra * ea, ta = A[ka] / sa; if (sa > ia || ta < oa - 1e-9) continue;
var ua = { ok: true, fi: ka, s: k(sa), As: ta, AsReq: oa, AsCalc: na.As, d: la, fs: ma, MRd: I(ta - Math.max(0, ba) / (ma * 1000) * 1e4, la, ca.fd, ma) }; var va = ta + (fa === "principal" ? 0.15 * ka : 0); if (va < ja - 1e-6 || (Math.abs(va - ja) < 1e-6 && sa > ga.s)) { ga = ua; ja = va; } break; }
ha = "não cabe o ferro necessário (" + l(oa, 1) + " cm²/m) num furo só: use bloco mais largo, contrafortes ou parede mais baixa";
});
if (!ga) return { ok: false, motivo: ha }; ga.uso = aa > 1e-9 ? aa / ga.MRd : 0; ga.texto = "Ø " + l(ga.fi, ga.fi % 1 ? 1 : 0) + " a cada " + l(ga.s * 100, 0) + " cm"; return ga;
}
function K(aa, ba, ca) {
var da = b("ConcDetalhe", "./concdetalhe.js"), ea = Math.max(0.05, Math.min(1, p * ba / aa.MRd) * aa.fs / r), fa = f().material(Math.max(15, h(ca.fgk, 20)), 500), ga = null; try { ga = da.traspasseTracionada(aa.fi, fa, 100, { AsCalc: ea, AsEf: 1 }); } catch (ia) {}
if (!ga || !(ga.l0t > 0)) { var ha = 2.25 * 0.7 * 0.3 * Math.pow(h(ca.fgk, 20), 2 / 3) / 1.4; return m(Math.max(2 * aa.fi / 4000 * r / ha * ea, 0.2), 0.05); } return m(ga.l0t / 100, 0.05);
}
function L(aa, ba, ca) { var da = ca * aa / 1e4, ea = -da + Math.sqrt(da * da + 2 * da * ba); return ea * ea * ea / 3 + da * (ba - ea) * (ba - ea); }
function M(aa, ba, ca, da) {
var ea = { nome: aa, L: k(ba), H: ca.H, t: ca.t, ok: true, erros: [], casos: [] }, fa = ca.lados === "livres" ? [{ lados: "livre" }].concat(ca.topo === "travado" ? [{ lados: "livre", base: "apoiada" }] : []) : [{ lados: "engastado" }, { lados: "apoiado" }, { lados: "engastado", base: "apoiada" }];
var ga = { fora: { v: 0, h: 0 }, dentro: { v: 0, h: 0 } }, ha = 0, ia = 0, ja = 0;
da.forEach(function (Aa) {
var Ba = null; fa.forEach(function (Ea) {
var Fa = G(ba, ca.H, ca.E, ca.t, Aa.p, { lados: Ea.lados, base: Ea.base, topo: ca.topo }), Ga, Ha; if (!Fa.ok) { ea.ok = false; ea.erros.push("Parede " + aa + ": " + Fa.motivo + "."); return; } Ga = Fa.nos.length;
if (!Ba) { Ba = { nome: Aa.nome, lado: Aa.lado, L: Fa.L, H: Fa.H, nos: Fa.nos, con: Fa.con, p: Fa.p, w: Fa.w.slice(), Mv: new Float64Array(Ga), Mh: new Float64Array(Ga), vc: 0, vo: 0, hc: 0, ho: 0, V: 0, Vh: 0 }; Ba.vLado = Fa.Vlado; }
for (Ha = 0; Ha < Ga; Ha++) { var Ia = Math.abs(Fa.Mxz[Ha]); if (Math.abs(Fa.w[Ha]) > Math.abs(Ba.w[Ha])) Ba.w[Ha] = Fa.w[Ha];
var Ja = Fa.Mz[Ha] + Ia, Ka = Ia - Fa.Mz[Ha], La = Fa.Mx[Ha] + Ia, Ma = Ia - Fa.Mx[Ha]; Ba.Mv[Ha] = Math.max(Ba.Mv[Ha], Math.abs(Fa.Mz[Ha]) + Ia); Ba.Mh[Ha] = Math.max(Ba.Mh[Ha], Math.abs(Fa.Mx[Ha]) + Ia);
Ba.vo = Math.max(Ba.vo, Ja); Ba.vc = Math.max(Ba.vc, Ka); Ba.ho = Math.max(Ba.ho, La); Ba.hc = Math.max(Ba.hc, Ma); }
Ba.V = Math.max(Ba.V, Fa.Vbase, Fa.Vtopo); Ba.Vt = Math.max(Ba.Vt || 0, Fa.Vtopo); Ba.Vh = Math.max(Ba.Vh, Fa.VladoMax);
}); if (!Ba) return;
var Ca = Aa.lado, Da = Aa.lado === "fora" ? "dentro" : "fora"; ga[Ca].v = Math.max(ga[Ca].v, Ba.vc); ga[Ca].h = Math.max(ga[Ca].h, Ba.hc); ga[Da].v = Math.max(ga[Da].v, Ba.vo); ga[Da].h = Math.max(ga[Da].h, Ba.ho);
ha = Math.max(ha, Ba.V); ia = Math.max(ia, Ba.Vh); Ba.Mbase = Ba.vc; ea.casos.push(Ba);
});
if (!ea.ok) return ea;
if (ca.canto) { ga.fora.h = Math.max(ga.fora.h, ca.canto.fora); ga.dentro.h = Math.max(ga.dentro.h, ca.canto.dentro); } if (ca.soEsforco) { ea.M = ga; return ea; }
var ka = v[ca.t.toFixed(2)] || 0.025, la = function (Aa) { return ca.t - ka - w - Aa / 2; }, ma = function (Aa) { return la(Aa) - 0.0125; };
var na = ga.fora.v >= ga.dentro.v ? "fora" : "dentro", oa = na === "fora" ? "dentro" : "fora"; ea.face = na;
var pa = function (Aa) { return ka + w + Aa / 2; };
ea.v = {}; ea.h = {}; ea.v[na] = J(p * ga[na].v, 0, ca, la, y, "principal");
function qa(Aa, Ba, Ca) { return Aa.ok && (Ba < 1e-9 || I(Aa.As, Ca, ca.fd, H(ca.material, Aa.fi, ca.tanque)) >= Ba); }
if (!qa(ea.v[na], p * ga[oa].v, pa(ea.v[na].fi / 1000))) ea.v[oa] = J(p * ga[oa].v, 0, ca, la, y, "principal");
var ra = p * h(ca.tracao, 0); ea.tracao = h(ca.tracao, 0); var sa = !!ea.v[oa] || (ga[oa].h > 0.3 * ga[na].h && ca.lados !== "livres");
if (ca.lados === "livres") ea.h[na] = J(0, 0, ca, ma, x, "secundario");
else { ea.h[na] = J(p * ga[na].h, sa ? ra / 2 : ra, ca, ma, x, "secundario"); if (sa || !qa(ea.h[na], p * ga[oa].h, pa(ea.h[na].fi / 1000))) ea.h[oa] = J(p * ga[oa].h, ra / 2, ca, ma, x, "secundario"); }
[["v", "em pé"], ["h", "deitado"]].forEach(function (Aa) { ["fora", "dentro"].forEach(function (Ba) { var Ca = ea[Aa[0]][Ba]; if (Ca && !Ca.ok) { ea.ok = false; ea.erros.push("Parede " + aa + ", ferro " + Aa[1] + ": " + Ca.motivo + "."); } }); });
ea.M = ga; ea.V = j(ha); ea.Vh = j(ia); if (ca.topo === "travado") ea.Vtopo = j(Math.max.apply(null, ea.casos.map(function (Aa) { return Aa.Vt || 0; })));
if (ea.ok) { var ta = 0; ["v", "h"].forEach(function (Aa) { ["fora", "dentro"].forEach(function (Ba) { if (ea[Aa][Ba]) ta += ea[Aa][Ba].fi / 1000; }); }); var ua = ca.t - 2 * ka - (ea.v.fora && ea.v.dentro || ea.h.fora && ea.h.dentro ? 2 : 1) * w - ta; ea.livre = ua;
if (ua < 0.02) { ea.ok = false; ea.erros.push("Parede " + aa + ": as barras não cabem no furo com 2 cm livres para o graute (sobram " + l(Math.max(0, ua) * 100, 1) + " cm). Use bloco mais largo."); } }
if (ea.ok) {
function cis(Aa, Ba) { var Ca = Math.min(0.02, Ba.As / 1e4 / Ba.d), Da = Math.min(0.7, 0.35 + 17.5 * Ca) / q, Ea = p * Aa / Ba.d / 1000; return { tau: Ea, fvd: Da, uso: Ea / Da, d: Ba.d }; }
ea.cis = cis(ha, ea.v[na]); if (ca.lados !== "livres") { ea.cisLado = cis(ia, ea.h[na]); if (ea.cisLado.uso > 1.0005) { ea.ok = false; ea.erros.push("Parede " + aa + ": o cortante no encontro com a parede de lado passa do limite (" + l(ea.cisLado.uso * 100, 0) + "%). Use bloco mais largo ou apoios mais próximos."); } }
if (ea.cis.uso > 1.0005) { ea.ok = false; ea.erros.push("Parede " + aa + ": o cortante na base passa do limite (" + l(ea.cis.uso * 100, 0) + "%). Use bloco mais largo, contrafortes mais próximos ou uma parede mais baixa."); }
var va = Math.pow(ca.t, 3) / 12, wa = L(ea.v[na].As, ea.v[na].d, 210000 / (ca.E / 1000)), xa = Math.max(1, va / wa); ea.casos.forEach(function (Aa) { for (var Ba = 0; Ba < Aa.w.length; Ba++) { Aa.w[Ba] *= xa; ja = Math.max(ja, Math.abs(Aa.w[Ba])); } }); ea.wmax = ja;
["fora", "dentro"].forEach(function (Aa) { var Ba = ea.v[Aa]; if (Ba && Ba.ok) Ba.emenda = K(Ba, ga[Aa].v, ca); });
var ya = ca.lados === "livres" && ca.topo !== "travado", za = ya || ca.lados === "livres" ? ca.H : Math.min(ca.H, ba); ea.desloc = { w: 2 * ja, lim: Math.min(za / (ya ? 150 : 300), 0.010), balanco: ya, vao: za }; ea.desloc.ok = ea.desloc.w <= ea.desloc.lim + 1e-9;
ea.uso = Math.max.apply(null, [ea.cis.uso, ea.cisLado ? ea.cisLado.uso : 0].concat(["fora", "dentro"].map(function (Aa) { return ea.v[Aa] ? p * ga[Aa].v / ea.v[Aa].MRd : 0; }), ["fora", "dentro"].map(function (Aa) { return ea.h[Aa] && ca.lados !== "livres" ? p * ga[Aa].h / ea.h[Aa].MRd : 0; })));
}
return ea;
}
function N(aa, ba) {
var ca = ba.bp + aa.t + ba.bt, da = aa.terra, ea = h(aa.na, 0) > 0 ? Math.min(da, aa.na) : 0, fa = da + ba.h, ga = aa.repouso, ha = aa.solo, ia;
var ja = {}; for (ia in aa) ja[ia] = aa[ia]; ja.terra = fa; ja.na = ea > 0 ? ea + ba.h : null; ja.camadas = i(aa.camadas).map(function (Ia) { var Ja = {}, Ka; for (Ka in Ia) Ja[Ka] = Ia[Ka]; Ja.topo = h(Ia.topo, da) + ba.h; return Ja; }); var ka = E(ja, ga); if (ka.erro) return { ok: false, motivo: ka.erro };
var la = [["parede", ba.bp + aa.t / 2, t * aa.t * aa.H], ["sapata", ca / 2, s * ca * ba.h]], ma = 0, na = 40;
for (ia = 0; ia < na; ia++) { var oa = (ia + 0.5) * da / na, pa = Q(aa, oa); ma += (oa < ea ? pa.gsat : pa.gama) * da / na; }
la.push(["terra", ca - ba.bt / 2, ma * ba.bt]); if (h(aa.N, 0) > 0) la.push(["carga de cima", ba.bp + aa.t / 2, h(aa.N, 0)]);
var qa = 0, ra = 0; la.forEach(function (Ia) { qa += Ia[2]; ra += Ia[2] * Ia[1]; });
var sa = ea > 0 ? (ea + ba.h) * o * ca : 0, ta = ca / 2, ua = ka.M, va = ka.E;
if (aa.Mb != null) { va = aa.Vb + F(function (Ia) { return ka.p(Ia); }, ba.h).E; ua = aa.Mb + aa.Vb * ba.h + F(function (Ia) { return ka.p(Ia); }, ba.h).M; }
var wa = qa - sa, xa = wa > 0 ? (ra - ua - sa * ta) / wa : -1, ya = ca / 2 - xa, za, Aa, Ba = Math.tan(n(2 / 3 * O(aa)));
function Ca(Ia, Ja) { var Ka = ca / 2 - Ja; if (Math.abs(Ka) <= ca / 6) return [Ia / ca * (1 + 6 * Ka / ca), Ia / ca * (1 - 6 * Ka / ca)]; if (Ja > 0 && Ja < ca) return [Ka > 0 ? 2 * Ia / (3 * Ja) : 0, Ka > 0 ? 0 : 2 * Ia / (3 * (ca - Ja))]; return [1e9, 0]; }
var Da = Ca(wa, xa); za = Da[0]; Aa = Da[1];
var Ea = wa + h(aa.q, 0) * ba.bt, Fa = Ea > 0 ? Ca(Ea, (ra + h(aa.q, 0) * ba.bt * (ca - ba.bt / 2) - ua - sa * ta) / Ea) : [0, 0], Ga = Math.max(za, Aa, Fa[0], Fa[1]);
var Ha = { ok: true, B: ca, V: wa, U: sa, H: va, Ms: ua + sa * ta, Mr: ra, x: xa, e: ya, s1: za, s2: Aa, sMax: Ga, mu: Ba, fsT: (ua + sa * ta) > 1e-9 ? ra / (ua + sa * ta) : 99, fsD: va > 1e-9 ? Math.max(0, wa) * Ba / va : 99, forcas: la, gT: ma, comprimida: Math.abs(ya) <= ca / 6 ? 1 : (xa > 0 ? Math.min(1, 3 * Math.min(xa, ca - xa) / ca) : 0) };
Ha.passaT = Ha.fsT >= aa.fsTomb - 1e-6; Ha.passaD = Ha.fsD >= aa.fsDesliz - 1e-6; Ha.passaS = Ga <= aa.sigAdm + 1e-6 && Ha.comprimida >= 2 / 3 - 1e-6; Ha.passa = Ha.passaT && Ha.passaD && Ha.passaS; return Ha;
}
function O(aa) { var ba = i(aa.camadas); return h(aa.phiBase, h(ba.length ? (Q(aa, 0) || {}).phi : null, h((aa.solo || {}).phi, 0))); }
function P(aa, ba) {
var ca = 0, da = h(ba.fck, 25), ea = 2.25 * 0.7 * 0.3 * Math.pow(da, 2 / 3) / 1.4; ["fora", "dentro"].forEach(function (fa) { var ga = aa.v && aa.v[fa]; if (!ga || !ga.ok) return; var ha = ga.fi / 1000, ia = ha / 4 * ga.fs / ea, ja = Math.min(1, p * aa.M[fa].v / ga.MRd); ca = Math.max(ca, Math.max(0.7 * ia * ja, 0.3 * ia, 10 * ha, 0.1)); });
return ca > 0 ? ca + h(ba.cob, 4) / 100 + 0.01 : 0;
}
function Q(aa, ba) { var ca = i(aa.camadas).slice().sort(function (ea, fa) { return ea.topo - fa.topo; }), da; for (da = 0; da < ca.length; da++) if (ba <= h(ca[da].topo, 1e9) + 1e-9) return ca[da]; return ca.length ? ca[ca.length - 1] : aa.solo; }
function R(aa, ba) {
var ca = { ok: true, erros: [], avisos: [], tipo: "sapata" }, da = P(ba, aa), ea = h(aa.base.h, 0) || Math.max(0.25, m(aa.H / 10, 0.05), m(da, 0.05)), fa = h(aa.base.bt, null) != null && h(aa.base.bp, null) != null, ga, ha = null, ia;
for (ia = 0; ia < 12; ia++) {
if (fa) { ga = { bp: h(aa.base.bp, 0), bt: h(aa.base.bt, 0), h: ea }; ha = N(aa, ga); }
else { var ja = null, ka; for (ka = m(Math.max(0.6, 0.3 * aa.H), 0.05); ka <= 3 * aa.H + 1.5 && !ja; ka = k(ka + 0.05)) {
(aa.forma === "dentro" ? [0] : aa.forma === "fora" ? [ka - aa.t] : [0.15, 0.25, 0.35, 0.45, 0.55]).forEach(function (ma) { if (ja) return; var na = aa.forma === "fora" ? ma : k(Math.round(ma * (ka - aa.t) / 0.05) * 0.05), oa = { bp: na, bt: k(ka - aa.t - na), h: ea }, pa = N(aa, oa); if (!pa.ok) return; ha = pa; ga = oa; if (pa.passa) ja = oa; }); } }
if (!ha || !ha.ok) { ca.ok = false; ca.erros.push(ha && ha.motivo || "A base não tem solução com estes dados."); return ca; }
var la = U(aa, ga, ha, ba); if ((!la.semAltura && la.ok) || h(aa.base.h, 0) || ea > 0.8) break; ea = k(ea + 0.05);
}
ca.g = ga; ca.est = ha; ca.ferro = la;
if (!ha.passaT) ca.erros.push("Tombamento: fator " + l(ha.fsT) + ", menor que " + l(aa.fsTomb, 1) + "." + T(aa)); if (!ha.passaD) ca.erros.push("Deslizamento: fator " + l(ha.fsD) + ", menor que " + l(aa.fsDesliz, 1) + "." + T(aa));
if (!ha.passaS) ca.erros.push(ha.comprimida < 2 / 3 ? "A sapata descola do solo em mais de 1/3 da largura." + T(aa) : "Pressão no solo de " + l(ha.sMax, 0) + " kPa, maior que a admissível (" + l(aa.sigAdm, 0) + " kPa)." + T(aa));
if (ea < da - 0.005) ca.erros.push(S(ea, da));
if (!la.ok) ca.erros.push(la.motivo); ca.ok = !ca.erros.length; return ca;
}
function S(aa, ba) { return "A espera do ferro em pé não ancora numa base de " + l(aa * 100, 0) + " cm: precisa de " + l(Math.ceil(ba * 100 - 1e-6), 0) + " cm."; }
function T(aa) { return aa.forma === "fora" ? " Sapata só para fora quase não tem terra em cima para segurar: deixe parte dela debaixo da terra." : " Aumente a largura da base" + (h(aa.na, 0) > 0 ? " ou drene a água atrás da parede." : "."); }
function U(aa, ba, ca, da) {
var ea = f().material(h(aa.fck, 25), 500), fa = ba.h * 100, ga = h(aa.cob, 4), ha = fa - ga - 0.8, ia = ca.B, ja = { ok: true };
function ka(ra) { if (Math.abs(ca.e) <= ia / 6) return ca.s1 + (ca.s2 - ca.s1) * ra / ia; var sa = 3 * (ca.e > 0 ? ca.x : ia - ca.x); return ca.e > 0 ? Math.max(0, ca.s1 * (1 - ra / sa)) : Math.max(0, ca.s2 * (1 - (ia - ra) / sa)); }
function la(ra, sa, ta, ua) { var va = 60, wa = 0, xa = 0, ya, za = (sa - ra) / va; for (ya = 0; ya < va; ya++) { var Aa = ra + (ya + 0.5) * za, Ba = ua(Aa) * za; wa += Ba * Math.abs(ta - Aa); xa += Ba; } return { M: wa, V: xa }; }
var ma = s * ba.h, na = function () { return ca.U / ia; };
var oa = la(0, ba.bp, ba.bp, function (ra) { return ka(ra) + na(ra) - ma; }), pa = la(ba.bp + aa.t, ia, ba.bp + aa.t, function (ra) { return ca.gT + h(aa.q, 0) + ma - ka(ra) - na(ra); });
ja.pe = oa; ja.ca = pa; function qa(ra, sa) {
var ta = f().flexao({ bw: 100, h: fa, d: ha, dl: 5 }, p * Math.max(0, ra.M) * 100, ea), ua = f().asMin({ bw: 100, h: fa, d: 0.8 * fa, dl: 5 }, ea, { mesaComprimida: false }).As; if (!ta.ok || ta.dupla) { ja.ok = false; ja.semAltura = true; ja.motivo = "A sapata precisa de mais altura para o momento " + sa + "."; return null; }
var va = g().escolherBarras(Math.max(ta.As, ua), fa, {}), wa = g().cortante(Math.abs(ra.V), p, 1, va.ok ? va.AsEf : ua, ha, ea, {}); if (!va.ok) { ja.ok = false; ja.motivo = va.motivo; return null; } if (!wa.ok) { ja.ok = false; ja.semAltura = true; ja.motivo = "A sapata precisa de mais altura para o cortante " + sa + "."; }
var xa = g().escolherBarras(Math.max(0.2 * va.AsEf, 0.9, 0.00075 * 100 * fa), fa, {}); return { dist: xa.ok ? { As: xa.AsEf, fi: xa.phi, s: xa.s, texto: "Ø " + l(xa.phi, xa.phi % 1 ? 1 : 0) + " a cada " + l(xa.s, xa.s % 1 ? 1 : 0) + " cm" } : null, M: j(ra.M), V: j(ra.V), As: va.AsEf, AsCalc: j(ta.As), fi: va.phi, s: va.s, texto: "Ø " + l(va.phi, va.phi % 1 ? 1 : 0) + " a cada " + l(va.s, va.s % 1 ? 1 : 0) + " cm", cort: j(wa.razao) };
}
ja.baixo = qa({ M: Math.max(oa.M, -pa.M), V: oa.V }, "na ponta de fora"); ja.cima = qa({ M: Math.max(pa.M, -oa.M), V: pa.V }, "embaixo da terra"); return ja;
}
function V(aa, ba, ca, da, ea) {
var fa = ba + 2 * ca, ga = 0.02, ha = t * aa.t * aa.H + h(aa.N, 0) / (2 * (aa.A + aa.B)), ia = 0; [2000, 5000, 20000, 60000].forEach(function (ja) { var ka = d().viga({ L: fa, EI: 28e6 * Math.pow(da, 3) / 12, k: ja, n: 120, q: [{ x0: 0, x1: fa, q: s * da }, { x0: ca + aa.t / 2, x1: fa - ca - aa.t / 2, q: o * h(aa.agua, 0) }], P: [{ x: ca, P: ha }, { x: ca - ga / 2, P: ea / ga }, { x: ca + ga / 2, P: -ea / ga }, { x: fa - ca, P: ha }, { x: fa - ca + ga / 2, P: ea / ga }, { x: fa - ca - ga / 2, P: -ea / ga }] }); if (ka && ka.ok !== false && isFinite(ka.Mmin)) ia = Math.max(ia, -ka.Mmin); }); return ia;
}
function W(aa, ba) {
var ca = { ok: true, erros: [], avisos: [], tipo: "laje" }, da = aa.A + 2 * aa.t, ea = aa.B + 2 * aa.t, fa = h(aa.base.bp, 0.1), ga = da + 2 * fa, ha = ea + 2 * fa, ia = Math.max.apply(null, ba.map(function (La) { return P(La, aa); })), ja = h(aa.base.h, 0) || Math.max(0.15, m(aa.t, 0.05), m(ia, 0.05)), ka = f().material(h(aa.fck, 25), 500), la = h(aa.cob, 4), ma = aa.naFora, na;
var oa = 2 * (da + ea - 2 * aa.t) * aa.t * aa.H * t, pa = aa.A * aa.B * h(aa.agua, 0) * o, qa = Math.min(aa.A, aa.B) + aa.t, ra = ga * ha, sa = 0, ta = 0, ua = 0, va = 0;
ba.forEach(function (La) { La.casos.forEach(function (Ma) { if (Ma.lado === "dentro") ua = Math.max(ua, Ma.Mbase); else ta = Math.max(ta, Ma.Mbase); if (Ma.lado === "dentro") va = Math.max(va, Ma.V); }); });
for (na = 0; na < 14; na++) {
var wa = s * ra * ja, xa = ma > 0 ? o * (ma + ja) * ra : 0, ya = oa + wa, za = xa > 0 ? ya / xa : 99, Aa = (ya + pa + h(aa.N, 0)) / ra, Ba = ja * 100, Ca = Ba - la - 1, Da, Ea, Fa, Ga, Ha, Ia;
Da = Math.max((oa + h(aa.N, 0)) / ra, ma > 0 ? o * (ma + ja) - s * ja : 0); Ea = Da * qa * qa / 8; sa = V(aa, qa, fa + aa.t / 2, ja, ua);
Fa = {}; var Ja = true; Ga = f().asMin({ bw: 100, h: Ba, d: 0.8 * Ba, dl: 4 }, ka, { mesaComprimida: false }).As;
[["cima", Math.max(Ea, ua, sa), va / 2], ["baixo", ta, 0]].forEach(function (La) { var Ma = f().flexao({ bw: 100, h: Ba, d: Ca, dl: 5 }, p * La[1] * 100, ka); if (!Ma.ok || Ma.dupla) { Ja = false; return; } Ia = p * La[2] / (0.5 * r * 1000) * 1e4; Ha = g().escolherBarras(Math.max(2 * Ma.As + Ia, Ga), Ba, {}); if (!Ha.ok) { Ja = false; return; } Fa[La[0]] = { M: j(La[1]), As: Ha.AsEf, AsCalc: j(2 * Ma.As + Ia), fi: Ha.phi, s: Ha.s, texto: "Ø " + l(Ha.phi, Ha.phi % 1 ? 1 : 0) + " a cada " + l(Ha.s, Ha.s % 1 ? 1 : 0) + " cm" }; });
if (Ja) { var Ka = g().cortante(Math.max(Da * qa / 2, va), p, 1, Fa.cima.As, Ca, ka, {}); Ja = Ka.ok; ca.cort = j(Ka.razao); }
if ((Ja && za >= u - 1e-9) || h(aa.base.h, 0) || ja > 0.95) break; ja = k(ja + 0.05);
}
ca.g = { A: k(ga), B: k(ha), h: ja, aba: fa }; ca.ferro = Fa; ca.fsF = za; ca.sig = j(Aa); ca.U = j(xa); ca.W = j(ya); ca.up = j(Da); ca.Mvao = j(Ea);
if (ja < ia - 0.005) ca.erros.push(S(ja, ia)); if (!Ja) ca.erros.push("A laje de fundo de " + l(ja * 100, 0) + " cm não resiste: aumente a altura."); if (za < u - 1e-9) ca.erros.push("Vazio, o reservatório flutua: peso de " + l(ya, 0) + " kN contra " + l(xa, 0) + " kN da água por baixo (fator " + l(za) + ", mínimo 1,1). Engrosse a laje de fundo, drene ou ancore.");
if (Aa > aa.sigAdm + 1e-6) ca.erros.push("Cheio, o reservatório aplica " + l(Aa, 0) + " kPa no solo; o admissível é " + l(aa.sigAdm, 0) + " kPa.");
ca.ok = !ca.erros.length; return ca;
}
function X(aa) {
var ba = Y(aa), ca, da, ea, fa; if (!ba.paredes || !ba.base || ba.uso !== "arrimo" || ba.e.naFora > 0 || !ba.base.g) return ba;
ca = {}; for (da in ba.e) ca[da] = ba.e[da]; ca.na = ca.terra; ca.base = ba.base.g; ea = Z(ca); fa = ea.paredes && ea.paredes[0]; if (ea.base && ea.base.est) { var ga = ba.paredes[0].face, ha = ba.paredes[0].v[ga] && ba.paredes[0].v[ga].MRd; ba.entupido = { M: fa.M ? fa.M[ga].v : null, MRd: ha, fsT: ea.base.est.fsT, fsD: ea.base.est.fsD, passa: !!(fa.M && ha && fa.M[ga].v <= ha && ea.base.est.fsT >= 1 && ea.base.est.fsD >= 1) };
ba.avisos.push("Se o dreno entupir e a água chegar ao topo da terra, " + (ba.entupido.passa ? "a parede ainda fica de pé, sem a folga normal." : "a parede NÃO aguenta: a segurança cai para " + l(ba.entupido.fsT) + " no tombamento e " + l(ba.entupido.fsD) + " no deslizamento. Deixar o dreno com saída livre e ponto de limpeza, ou calcular já com a água.")); }
return ba;
}
function Y(aa) {
var ba = h(aa && aa.t, 0) ? [h(aa.t, 0)] : [0.14, 0.19], ca = h(aa && aa.fbk, 0) ? [h(aa.fbk, 0)] : null, da = null, ea, fa, ga, ha, ia; if (!aa) return Z({});
for (ea = 0; ea < ba.length; ea++) { ia = ca || c().classes(aa.material === "ceramico" ? "ceramico" : "concreto").map(function (ja) { return ja.fbk; }).filter(function (ja) { return ja >= (aa.material === "ceramico" ? 4 : z) && ja <= 16; }); for (fa = 0; fa < ia.length; fa++) { ha = {}; for (ga in aa) ha[ga] = aa[ga]; ha.t = ba[ea]; ha.fbk = ia[fa]; da = Z(ha); if (da.ok || da.falta) return da; if (da.paredes.every(function (ja) { return !ja.erros.length; })) return da; } }
return da;
}
function Z(aa) {
var ba = {}, ca, da = [], ea = [], fa = aa && aa.uso === "reservatorio" ? "reservatorio" : "arrimo", ga, ha; for (ca in aa) ba[ca] = aa[ca]; ba.uso = fa; ba.tanque = fa === "reservatorio";
ba.H = h(ba.H, 0); ba.t = k(h(ba.t, 0.19)); ba.material = ba.material === "ceramico" ? "ceramico" : "concreto"; ba.topo = ba.topo === "travado" ? "travado" : "livre"; ba.lados = ba.tanque ? "presos" : (ba.lados === "presos" ? "presos" : "livres"); ba.base = ba.base || {}; ba.forma = ba.forma || "t";
ba.q = Math.max(0, h(ba.q, 0)); ba.fsTomb = h(ba.fsTomb, 2); ba.fsDesliz = h(ba.fsDesliz, 1.5); ba.sigAdm = h(ba.sigAdm, 0); ba.terra = ba.tanque ? Math.max(0, h(ba.terra, 0)) : h(ba.terra, ba.H); ba.solo = ba.solo || {};
if (!(ba.H >= 0.4 && ba.H <= 6)) da.push("Altura da parede: use de 0,40 a 6 m."); if (ba.t !== 0.14 && ba.t !== 0.19) da.push("Use bloco de 14 ou de 19 cm."); if (ba.terra > ba.H + 1e-6) da.push("A terra não pode passar do topo da parede.");
if (!ba.tanque && !(ba.terra > 0)) da.push("Informe a altura de terra que a parede segura."); if (ba.lados === "presos" && !ba.tanque && !(h(ba.L, 0) >= 0.8)) da.push("Informe a distância entre os contrafortes ou paredes de lado.");
if (ba.tanque && !(h(ba.A, 0) >= 0.6 && h(ba.B, 0) >= 0.6)) da.push("Informe o comprimento e a largura por dentro do reservatório."); if (ba.tanque && !(h(ba.agua, 0) > 0)) da.push("Informe a altura da água dentro do reservatório."); if (ba.tanque && h(ba.agua, 0) > ba.H + 1e-6) da.push("A água não pode passar do topo da parede.");
if (ba.terra > 0) { ga = i(ba.camadas).length ? ba.camadas : [ba.solo]; if (ga.some(function (ta) { return !(h(ta.phi, 0) > 0) || !(h(ta.gama, 0) > 0) || !(h(ta.gsat, 0) > 0); })) da.push("Escolha o solo atrás da parede: faltam o peso e o ângulo de atrito."); }
function ia(ta, ua, va, wa) { if (ta != null && ta !== "" && !(Number(ta) >= ua && Number(ta) <= va)) da.push(wa + ": use de " + String(ua).replace(".", ",") + " a " + String(va).replace(".", ",") + "."); }
if (ba.terra > 0) (i(ba.camadas).length ? ba.camadas : [ba.solo]).forEach(function (ta) { ia(ta.gama, 10, 24, "Peso do solo (kN/m³)"); ia(ta.gsat, 10, 25, "Peso saturado do solo (kN/m³)"); ia(ta.phi, 10, 45, "Ângulo de atrito (graus)"); if (h(ta.gsat, 0) < h(ta.gama, 0) - 1e-9) da.push("O peso saturado do solo não pode ser menor que o natural."); });
ia(ba.phiBase, 10, 45, "Atrito do solo da base (graus)"); ia(ba.fck, 20, 50, "fck da base (MPa)"); ia(ba.fsTomb, 1.2, 5, "Segurança ao tombamento"); ia(ba.fsDesliz, 1.2, 5, "Segurança ao deslizamento"); ia(ba.base.bp, 0, 10, "Base para fora (m)"); ia(ba.base.bt, 0, 15, "Base sob a terra (m)"); ia(ba.base.h, 0.1, 2, "Altura da base (m)"); if (ba.sigAdm > 0) ia(ba.sigAdm, 20, 1000, "Tensão admissível da base (kPa)");
if (!(ba.sigAdm > 0)) da.push("Informe a tensão admissível do solo da base."); if (ba.tanque && h(ba.na, 0) > 0 && !(ba.terra > 0)) ba.na = null;
ha = c().classes(ba.material).filter(function (ta) { return Math.abs(ta.fbk - h(ba.fbk, 0)) < 1e-6; })[0]; if (!ha) da.push("Escolha o fbk do bloco."); else if (ba.material === "concreto" && ha.fbk < z) da.push("Em contato com o solo ou com a água, use bloco de concreto classe A (NBR 6136): fbk de 8 MPa ou mais."); if (da.length) return { ok: false, falta: true, uso: fa, erros: da, avisos: ea, fonte: B };
ba.fpk = ha.fpkG; ba.fgk = ha.fgk; ba.fd = 0.7 * ha.fpkG / q; ba.E = (ba.material === "concreto" ? Math.min(16000, 800 * ha.fpkG) : Math.min(12000, 600 * ha.fpkG)) * 1000; ba.L = h(ba.L, 1);
ba.repouso = ba.tanque || ba.topo === "travado" || ba.lados === "presos"; if (h(ba.na, 0) > ba.terra) { ea.push("O nível d'água foi limitado à altura da terra."); ba.na = ba.terra; }
ba.naFora = ba.terra > 0 ? Math.max(0, h(ba.na, 0)) : 0;
var ja = E(ba, ba.repouso); if (ja.erro) return { ok: false, falta: true, uso: fa, erros: [ja.erro], avisos: ea, fonte: B };
var ka = { ok: true, uso: fa, erros: [], avisos: ea, fonte: B, e: ba, classe: ha, K: ja.K, repouso: ba.repouso, empuxo: { E: j(ja.E), M: j(ja.M) }, paredes: [] };
if (!ba.tanque) { ka.paredes.push(M("do muro", ba.L, ba, [{ nome: "Terra" + (ba.naFora ? " e água" : "") + (ba.q ? " com sobrecarga" : ""), lado: "fora", p: ja.p }])); }
else {
var la = h(ba.agua, 0), ma = [{ nome: "Cheio, sem terra por fora", lado: "dentro", p: function (ta) { return ta < la ? o * (la - ta) : 0; } }]; if (ba.terra > 0) ma.push({ nome: "Vazio, com a terra" + (ba.naFora ? " e a água" : "") + " por fora", lado: "fora", p: ja.p });
var na = ba.A + ba.t, oa = ba.B + ba.t, pa = { fora: 0, dentro: 0 }, qa = {}, ra; for (ra in ba) qa[ra] = ba[ra]; qa.soEsforco = true; if (Math.abs(na - oa) >= 0.01) [na, oa].forEach(function (ta) { var ua = M("", ta, qa, ma); if (ua.M) { pa.fora = Math.max(pa.fora, ua.M.fora.h); pa.dentro = Math.max(pa.dentro, ua.M.dentro.h); } });
[["de " + l(ba.A) + " m", na, oa], ["de " + l(ba.B) + " m", oa, na]].forEach(function (ta, ua) { if (ua && Math.abs(na - oa) < 0.01) return;
var va = {}, wa; for (wa in ba) va[wa] = ba[wa]; va.tracao = o * Math.max(0, la - Math.min(la, ta[2]) / 4) * Math.min(ta[2] / 2, la);
va.canto = pa; ka.paredes.push(M(ta[0], ta[1], va, ma)); });
}
ka.paredes.forEach(function (ta) { ka.erros = ka.erros.concat(ta.erros); });
if (ka.paredes.every(function (ta) { return ta.M; })) {
if (ba.tanque) ka.base = W(ba, ka.paredes);
else { var sa = ka.paredes[0]; if (ba.topo === "travado") { ba.Mb = sa.casos[0].Mbase; ba.Vb = sa.casos[0].V; } else if (ba.lados === "presos") ea.push("Os contrafortes NÃO estão dimensionados: cada um recebe até " + l(ja.E * ba.L, 0) + " kN de empuxo e " + l(ja.M * ba.L, 0) + " kN·m no pé. Dimensionar o contraforte, o ferro dele e a base entre eles antes de executar."); ka.base = R(ba, sa); }
ka.erros = ka.erros.concat(ka.base.erros); ka.avisos = ea = ea.concat(ka.base.avisos); _(ka);
}
if (ba.terra > 0 && !ba.naFora) ea.push("Sem nível d'água: a conta supõe dreno de brita com manta e saída de água funcionando atrás da parede. Se a água puder acumular, informe o nível.");
if (!ba.tanque && ba.phiBase == null) ea.push("O atrito do fundo da base foi tirado do solo de trás (" + l(O(ba), 0) + " graus). Se o solo de baixo for outro, informe o atrito dele: muda o deslizamento.");
if (ba.topo === "travado" && ka.paredes[0].Vtopo) ea.push("A laje de cima recebe " + l(ka.paredes[0].Vtopo, 1) + " kN por metro de parede, na horizontal: ela e as paredes que a seguram precisam aguentar.");
ka.paredes.forEach(function (ta) { if (ta.desloc && !ta.desloc.ok) ea.unshift("Parede " + ta.nome + ": resiste, mas com o tempo pode andar " + l(ta.desloc.w * 1000, 0) + " mm, e a norma aceita " + l(ta.desloc.lim * 1000, 0) + " mm (NBR 16868-1, 10.3.2). Use bloco mais largo, contrafortes ou uma parede mais baixa; se ficar assim, não encostar outra obra nela."); });
if (ba.tanque) ea.push("A altura da água é a do extravasor (ladrão): ele precisa existir e não pode ser tampado."); if (ba.tanque) ea.push("O bloco não veda: impermeabilizar por dentro" + (ba.terra > 0 ? " e por fora" : "") + ", com tela nos cantos."); if (ba.tanque && ba.terra > 0) ea.push("O reservatório cheio foi calculado sem a ajuda da terra de fora, como fica antes do reaterro.");
if (ba.topo === "travado") ea.push("Só reaterrar depois que a laje de cima estiver pronta e com resistência: ela segura o topo da parede."); ka.ok = !ka.erros.length; return ka;
}
function _(aa) {
var ba = aa.e, ca = 0.785, da = ba.tanque ? 2 * (ba.A + ba.B) + 4 * ba.t : h(ba.comprimento, 0) || (ba.lados === "presos" ? ba.L : 1), ea = da * ba.H, fa = { comprimento: j(da), alvenaria: ea, blocos: Math.ceil(ea * 12.5 * 1.05), graute: ea * ba.t * 0.54, acoParede: 0, concreto: 0, lastro: 0, forma: 0, acoBase: 0 };
aa.paredes.forEach(function (ka) { var la = ba.tanque ? (aa.paredes.length > 1 ? 2 : 4) * ka.L : da; ["fora", "dentro"].forEach(function (ma) { if (ka.v[ma] && ka.v[ma].ok) fa.acoParede += ka.v[ma].As * ca * la * (ba.H + h(ka.v[ma].emenda, 0.045 * ka.v[ma].fi) + 0.3); if (ka.h[ma] && ka.h[ma].ok) fa.acoParede += ka.h[ma].As * ca * ba.H * la * 1.1; }); });
var ga = aa.base, ha = ga.g; if (ha && ba.tanque) { fa.concreto = ha.A * ha.B * ha.h; fa.lastro = ha.A * ha.B * 0.05; fa.forma = 2 * (ha.A + ha.B) * ha.h; ["cima", "baixo"].forEach(function (ka) { if (ga.ferro[ka]) fa.acoBase += 2 * ga.ferro[ka].As * ca * ha.A * ha.B * 1.1; }); }
else if (ha) { var ia = ga.est.B; fa.concreto = ia * ha.h * da; fa.lastro = ia * 0.05 * da; fa.forma = 2 * ha.h * da; ["cima", "baixo"].forEach(function (ka) { if (ga.ferro[ka]) fa.acoBase += (ga.ferro[ka].As + (ga.ferro[ka].dist ? ga.ferro[ka].dist.As : 0.2 * ga.ferro[ka].As)) * ca * ia * da * 1.1; }); }
for (var ja in fa) fa[ja] = j(fa[ja]); fa.aco = j(fa.acoParede + fa.acoBase); aa.quant = fa;
}
var $ = { calcular: X, empuxoFora: E, esforcos: G, estabilidade: N, K0: C, mrd: I, arranque: P, emendaDe: K, fundoCheio: V, FONTE: B, GW: o };
a.AlvArrimo = $;
if (typeof module !== "undefined" && module.exports) module.exports = $;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
