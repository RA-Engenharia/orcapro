/*RA:d82bb8b479cf12947bc2d62756a22179:6b146c6ad25db3edfcb26570a3bd8b4b*/
(function (a) {
"use strict";
function b(ia, ja) {
if (a[ia]) return a[ia];
if (typeof require === "function") { try { return require(ja); } catch (ka) { } }
return null;
}
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("MetalPorticos", "./metalporticos.js"); }
function f() { return a.MetalCriar || null; }
function g() { return b("BimMetalNorma", "./metalnorma.js"); }
function h(ia) { return Array.isArray(ia) ? ia : []; }
function i(ia) { return ia == null ? "" : String(ia); }
function j(ia, ja) { var ka = Number(ia); return ia == null || ia === "" || !isFinite(ka) ? ja : ka; }
function k(ia) { return ("0" + ia).slice(-2); }
function l(ia, ja) { ja = ja == null ? 2 : ja; var ka = (Math.round(ia * Math.pow(10, ja)) / Math.pow(10, ja)).toFixed(ja); return ka.replace(".", ","); }
function m(ia) { return String(Math.round(ia * 1000)); }
function n(ia, ja) { return Math.sqrt(ia * ia + ja * ja); }
function o(ia) { return String(Math.round(ia * 1000) / 1000); }
var p = "#c00000";
var q = "LIGAÇÃO A DIMENSIONAR - NÃO VERIFICADA";
var r = "DIMENSÕES DE PARTIDA (js/metalligacao.js) - A DIMENSIONAR, NÃO VERIFICADO";
var s = [2, 5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 125, 150, 200, 250, 300, 400, 500];
var t = [
[/^Banzo da coluna/, "BC", "COLUNA TRELIÇADA"], [/^Diagonal da coluna/, "DC", "COLUNA TRELIÇADA"], [/^Travejamento/, "TV", "COLUNA TRELIÇADA"],
[/^Banzo superior/, "BS", "TESOURA"], [/^Banzo inferior/, "BI", "TESOURA"], [/^Montante/, "MT", "TESOURA"], [/^Diagonal/, "DG", "TESOURA"],
[/^Pilar/, "P", "PÓRTICO"], [/^Viga/, "V", "PÓRTICO"],
[/^Terça/, "TC", "TERÇAS E CORRENTES"], [/^Corrente/, "CR", "TERÇAS E CORRENTES"],
[/^Escora da coluna/, "EC", "TRAVAMENTO"], [/^Escora/, "EB", "TRAVAMENTO"], [/^Mão-francesa/, "MF", "TRAVAMENTO"],
[/^Contravento da coluna/, "CV", "CONTRAVENTAMENTO"], [/^Contravento da cobertura/, "CH", "CONTRAVENTAMENTO"], [/^Contravento vertical/, "CVT", "CONTRAVENTAMENTO"], [/^Contravento/, "CV", "CONTRAVENTAMENTO"],
[/^Coluna de tapamento/, "CT", "TAPAMENTO"], [/^Travessa/, "TL", "TAPAMENTO"]
];
function u(ia) { for (var ja = 0; ja < t.length; ja++) if (t[ja][0].test(i(ia))) return { m: t[ja][1], conj: t[ja][2] }; return { m: "X", conj: "OUTROS" }; }
function v(ia) { return i(ia).replace(/\s*\(serie pol\)/i, "").replace(/\s+(Gerdau|ArcelorMittal|Usiminas|VMB|Tuper|AISC)\b.*$/i, "").replace(/\s*\(quadrado\/retangular\)/i, " (ret.)").replace(/\s*\(circular\)/i, " (circ.)").trim(); }
var w = {};
function x(ia) {
if (w[ia]) return w[ia];
var ja = null; try { ja = f() && f().perfilCat(ia); } catch (ma) { ja = null; }
var ka = null; try { ka = ja && a.PerfisAco && a.PerfisAco.paraPerfil ? a.PerfisAco.paraPerfil(ja) : null; } catch (ma) { ka = null; }
var la = { cat: ia, forma: ka ? ka.forma : "?", alt: 0.05, larg: 0.05, A: 0, P: ka };
if (ka) {
if (ka.forma === "frio") { la.alt = ka.bw; la.larg = ka.bf; la.A = ka.t * (ka.bw + 2 * ka.bf - 2 * ka.t); }
else if (ka.forma === "L") { la.alt = ka.a; la.larg = ka.b; la.A = ka.t * (ka.a + ka.b - ka.t); }
else if (ka.forma === "tubo-ret") { la.alt = ka.h; la.larg = ka.b; la.A = 2 * ka.t * (ka.b + ka.h - 2 * ka.t); }
else if (ka.forma === "circ") { la.alt = ka.d; la.larg = ka.d; la.A = Math.PI * ka.d * ka.d / 4; }
else if (ka.d && ka.bf) { la.alt = ka.d; la.larg = ka.bf; la.A = j(ka.A, 0); }
}
la.kgm = la.A * 7850;
w[ia] = la; return la;
}
function y(ia) {
var ja = h(ia.barras).map(function (wa) {
var xa = ia.nos[wa.a], ya = ia.nos[wa.b]; if (!xa || !ya) return null;
var za = wa.cat || (wa.perfil && (wa.perfil.nome || wa.perfil.cat)) || "PERFIL VARIÁVEL (MÍSULA)", Aa = u(wa.papel), Ba = x(za);
return { b: wa, A: xa, B: ya, L: Math.sqrt(Math.pow(xa[0] - ya[0], 2) + Math.pow(xa[1] - ya[1], 2) + Math.pow(xa[2] - ya[2], 2)), marca: Aa.m, conj: Aa.conj, s: Ba, grupo: wa.grupo, papel: wa.papel, cat: za, aco: wa.aco };
}).filter(Boolean);
var ka = [], la = [], ma = [];
ja.forEach(function (wa) { [wa.A, wa.B].forEach(function (xa) { ka.push(xa[0]); la.push(xa[1]); ma.push(xa[2]); }); });
function na(wa) { return Math.min.apply(null, wa); } function oa(wa) { return Math.max.apply(null, wa); }
var pa = ia.par || {}, qa = j(pa.nPorticos, 0), ra = j(pa.espacamento, 0);
var sa = []; for (var ta = 0; ta < qa; ta++) sa.push(j(pa.z0, 0) + (Array.isArray(pa.posicoes) && pa.posicoes.length === qa ? j(pa.posicoes[ta], 0) : ta * ra));
var ua = j(pa.vao, oa(ka) - na(ka)), va = j(pa.x0, 0);
return { M: ia, par: pa, pecas: ja, ex0: va, ex1: va + ua, x0: na(ka), x1: oa(ka), y0: na(la), y1: oa(la), z0: na(ma), z1: oa(ma), zP: sa, vao: j(pa.vao, oa(ka) - na(ka)), pe: j(pa.peDireito, 0) };
}
function z(ia) {
var ja = ia.zP.length >= 3 ? 1 : 0, ka = ia.zP[ja] != null ? ia.zP[ja] : ia.z0;
var la = ia.pecas.filter(function (ma) { return Math.abs(ma.A[2] - ka) < 1e-4 && Math.abs(ma.B[2] - ka) < 1e-4 && ma.b.portico === ja + 1; });
return { k: ja, z: ka, pecas: la };
}
function A(ia, ja, ka, la, ma, na, oa) { this.u = ia; this.v = ja; this.s = 1000 / ma; this.esc = ma; this.cx0 = ka; this.cy1 = la; this.ox = na; this.oy = oa; }
A.prototype.p = function (ia) { return [this.ox + (this.u(ia) - this.cx0) * this.s, this.oy + (this.cy1 - this.v(ia)) * this.s]; };
A.prototype.uv = function (ia, ja) { return [this.ox + (ia - this.cx0) * this.s, this.oy + (this.cy1 - ja) * this.s]; };
function B(ia, ja, ka, la, ma) {
for (var na = 0; na < s.length; na++) { var oa = s[na]; if (oa < (ma || 1)) continue; if (ia * 1000 / oa <= ka && ja * 1000 / oa <= la) return oa; }
return s[s.length - 1];
}
function C(ia, ja) {
var ka = ia;
[[0, ja[0], 1], [0, ja[2], -1], [1, ja[1], 1], [1, ja[3], -1]].forEach(function (la) {
var ma = ka; ka = []; if (!ma.length) return;
function na(sa) { return (sa[la[0]] - la[1]) * la[2] >= -1e-9; }
function oa(sa, ta) { var ua = (la[1] - sa[la[0]]) / (ta[la[0]] - sa[la[0]]); return [sa[0] + (ta[0] - sa[0]) * ua, sa[1] + (ta[1] - sa[1]) * ua]; }
for (var pa = 0; pa < ma.length; pa++) {
var qa = ma[pa], ra = ma[(pa + 1) % ma.length];
if (na(ra)) { if (!na(qa)) ka.push(oa(qa, ra)); ka.push(ra); } else if (na(qa)) ka.push(oa(qa, ra));
}
});
return ka;
}
function D(ia, ja, ka) {
var la = 0, ma = 1, na = ja[0] - ia[0], oa = ja[1] - ia[1], pa = [-na, na, -oa, oa], qa = [ia[0] - ka[0], ka[2] - ia[0], ia[1] - ka[1], ka[3] - ia[1]];
for (var ra = 0; ra < 4; ra++) {
if (Math.abs(pa[ra]) < 1e-12) { if (qa[ra] < 0) return null; continue; }
var sa = qa[ra] / pa[ra]; if (pa[ra] < 0) { if (sa > ma) return null; if (sa > la) la = sa; } else { if (sa < la) return null; if (sa < ma) ma = sa; }
}
return ma - la > 1e-9 ? [[ia[0] + na * la, ia[1] + oa * la], [ia[0] + na * ma, ia[1] + oa * ma]] : null;
}
function E(ia) { return ia.map(function (ja) { return o(ja[0]) + "," + o(ja[1]); }).join(" "); }
function F(ia, ja, ka, la, ma, na) {
na = na || {};
var oa = n(ka[0] - ja[0], ka[1] - ja[1]); if (oa < 1e-6) return;
var pa = (ka[0] - ja[0]) / oa, qa = (ka[1] - ja[1]) / oa, ra = -qa * la / 2, sa = pa * la / 2;
if (la < 0.6) {
if (na.recorte) { var ta = D(ja, ka, na.recorte); if (!ta) return; ja = ta[0]; ka = ta[1]; }
ia.linha(ja[0], ja[1], ka[0], ka[1], ma); return;
}
var ua = [[ja[0] + ra, ja[1] + sa], [ka[0] + ra, ka[1] + sa], [ka[0] - ra, ka[1] - sa], [ja[0] - ra, ja[1] - sa]];
if (na.recorte) { ua = C(ua, na.recorte); if (ua.length < 3) return; }
ia.traco(ua, true);
ia.add('<polygon points="' + E(ua) + '" fill="' + (na.cheio ? "#000" : "#fff") + '"' + ia.estilo(ma) + "/>");
}
function G(ia) {
if (/^(banzoColuna|banzoSup|banzoInf|pilar|viga)$/.test(ia.grupo)) return "MET-PRINCIPAL";
if (/^(contravento|corrente|maoFrancesa)$/.test(ia.grupo)) return "MET-CONTRAVENTO";
return "MET-PERFIL";
}
function H(ia) { return /^(banzoColuna|banzoSup|banzoInf|pilar|viga)$/.test(ia.grupo) ? 2 : (/^(terca|escora|tapamento)$/.test(ia.grupo) ? 1 : 0); }
function I(ia, ja, ka, la) {
la = la || {};
ka.slice().sort(function (ma, na) { return H(ma) - H(na); }).forEach(function (ma) {
var na = la.lado !== "larg" && ma.b.just === "base" ? ma.s.alt / 2 : 0;
var oa = ja.p(na ? [ma.A[0], ma.A[1] + na, ma.A[2]] : ma.A), pa = ja.p(na ? [ma.B[0], ma.B[1] + na, ma.B[2]] : ma.B), qa = (la.lado === "larg" ? ma.s.larg : ma.s.alt) * ja.s;
if (n(pa[0] - oa[0], pa[1] - oa[1]) < 0.05) {
if (la.semPonta) return;
var ra = ma.s.larg * ja.s / 2, sa = ma.s.alt * ja.s / 2; ra = Math.max(ra, 0.35); sa = Math.max(sa, 0.35);
var ta = [[oa[0] - ra, oa[1] - sa], [oa[0] + ra, oa[1] - sa], [oa[0] + ra, oa[1] + sa], [oa[0] - ra, oa[1] + sa]];
if (la.recorte) { ta = C(ta, la.recorte); if (ta.length < 3) return; }
ia.cheio(ta, "#000"); return;
}
F(ia, oa, pa, la.fino && la.fino(ma) ? 0 : qa, la.cam ? la.cam(ma) : G(ma), { recorte: la.recorte });
});
}
function J(ia, ja, ka) {
var la = [1e9, 1e9, -1e9, -1e9];
ia.forEach(function (ma) { [ma.A, ma.B].forEach(function (na) { var oa = ja(na), pa = ka(na); if (oa < la[0]) la[0] = oa; if (oa > la[2]) la[2] = oa; if (pa < la[1]) la[1] = pa; if (pa > la[3]) la[3] = pa; }); });
return la;
}
function K(ia) { return ia[2]; } function L(ia) { return ia[0]; } function M(ia) { return ia[1]; } function N(ia) { return ia[0]; }
function O(ia, ja, ka, la, ma, na) {
na = na || {}; var oa = ia.E.T.nota, pa = c(), qa = 0;
la.forEach(function (Ka) { qa = Math.max(qa, pa.largTexto(i(Ka.t || Ka), oa)); });
var ra = la.length * oa * 1.45 + 1, sa = (na.cands || []).slice(), ta = na.dist || [10, 16, 24, 34, 46];
ta.forEach(function (Ka) { [[1, -1], [-1, -1], [1, 1], [-1, 1], [0, -1.4], [0, 1.4], [1.4, 0], [-1.4, 0]].forEach(function (La) { sa.push([ja + La[0] * Ka, ka + La[1] * Ka * 0.8, La[0] >= 0 ? 1 : -1]); }); });
for (var ua = 0; ua < sa.length; ua++) {
var va = sa[ua], wa = va[2], xa = [wa > 0 ? va[0] : va[0] - qa - 1.6, va[1] - 0.9 - ra, wa > 0 ? va[0] + qa + 1.6 : va[0], va[1] + 0.3];
if (ma && (xa[0] < ma[0] || xa[2] > ma[2] || xa[1] < ma[1] || xa[3] > ma[3])) continue;
if (!ia.livre(xa, 0.6) || ia.cortaTexto(ja, ka, va[0], va[1])) continue;
ia.chamada(ja, ka, va[0], va[1], la, { dir: wa, h: oa });
return true;
}
var ya = qa + 1.6, za = ra + 1.2, Aa = na.janela || 110;
var Ba = [ja - Aa, ka - Aa, ja + Aa, ka + Aa]; if (ma) Ba = [Math.max(Ba[0], ma[0]), Math.max(Ba[1], ma[1]), Math.min(Ba[2], ma[2]), Math.min(Ba[3], ma[3])];
var Ca = null, Da = 1e18;
for (var Ea = Ba[1] + za / 2; Ea <= Ba[3] - za / 2; Ea += 1.5) for (var Fa = Ba[0] + ya / 2; Fa <= Ba[2] - ya / 2; Fa += 1.5) {
var Ga = (Fa - ja) * (Fa - ja) + (Ea - ka) * (Ea - ka); if (Ga >= Da || Ga < 36) continue;
if (!ia.livre([Fa - ya / 2, Ea - za / 2, Fa + ya / 2, Ea + za / 2], 0.6)) continue;
var Ha = Fa - ya / 2 >= ja - 0.5 ? 1 : (Fa + ya / 2 <= ja + 0.5 ? -1 : 0); if (!Ha) continue;
var Ia = Ha > 0 ? Fa - ya / 2 : Fa + ya / 2, Ja = Ea + za / 2 - 0.3;
if (ia.cortaTexto(ja, ka, Ia, Ja)) continue;
Da = Ga; Ca = [Ia, Ja, Ha];
}
if (Ca) { ia.chamada(ja, ka, Ca[0], Ca[1], la, { dir: Ca[2], h: oa }); return true; }
(ia.semLugar = ia.semLugar || []).push(la.map(function (Ka) { return i(Ka.t || Ka); }).join(" / "));
return false;
}
function P(ia, ja, ka) { var la = ja.p(ka.A), ma = ja.p(ka.B); return [(la[0] + ma[0]) / 2, (la[1] + ma[1]) / 2]; }
function Q(ia, ja) { return Math.min(ja.A[1], ja.B[1]) >= ia.pe - 1e-3 && !/^(banzoColuna|travejamento|tapamento)$/.test(ja.grupo) && !/coluna|vertical/i.test(ja.papel); }
function R(ia) {
var ja = ia.D, ka = ia.d, la = ia.geo.area, ma = 36;
var na = ka.z1 - ka.z0, oa = ka.x1 - ka.x0;
var pa = 70, qa = B(na, oa, la.w - 2 * ma - 10, la.h - 2 * ma - pa - 20, 50);
var ra = 1000 / qa, sa = na * ra, ta = oa * ra, ua = la.x + (la.w - sa) / 2, va = la.y + ma + 14;
var wa = new A(K, N, ka.z0, ka.x1, qa, ua, va);
ia.ocupa(ua - ma, va - ma, sa + 2 * ma, ta + 2 * ma);
da(ia, ua - ma, va - ma - 12, "PLANTA DE MONTAGEM DA COBERTURA", "ESCALA 1:" + qa, null);
var xa = ka.pecas.filter(function (ab) { return Q(ka, ab); });
var ya = xa.filter(function (ab) { return /^(banzoInf|escora)$/.test(ab.grupo) && /inferior/i.test(ab.papel + " " + ab.grupo); });
var za = xa.filter(function (ab) { return ya.indexOf(ab) < 0 && (ab.grupo !== "montante" && ab.grupo !== "diagonal" && ab.grupo !== "maoFrancesa"); });
I(ja, wa, ya, { lado: "larg", cam: function () { return "MET-OCULTA"; }, semPonta: true });
I(ja, wa, za, { lado: "larg", semPonta: true });
var Aa = ka.pecas.filter(function (ab) { return ab.grupo === "banzoColuna" || ab.grupo === "pilar" || ab.grupo === "tapamento"; });
Aa.forEach(function (ab) { var bb = ab.A[1] < ab.B[1] ? ab.A : ab.B, cb = wa.p(bb), db = Math.max(ab.s.alt * ra / 2, 0.4), eb = Math.max(ab.s.larg * ra / 2, 0.4); ja.cheio([[cb[0] - db, cb[1] - eb], [cb[0] + db, cb[1] - eb], [cb[0] + db, cb[1] + eb], [cb[0] - db, cb[1] + eb]]); });
var Ba = ja.E.T;
ka.zP.forEach(function (ab, bb) {
var cb = wa.uv(ab, ka.ex1), db = wa.uv(ab, ka.ex0);
ja.linha(cb[0], cb[1] - 30, db[0], db[1] + 30, "MET-EIXO");
ja.balao(cb[0], cb[1] - 30 - ja.raioBalao(String(bb + 1)), String(bb + 1)); ja.balao(db[0], db[1] + 30 + ja.raioBalao(String(bb + 1)), String(bb + 1));
});
[[ka.ex0, "A"], [ka.ex1, "B"]].forEach(function (ab) {
var bb = wa.uv(ka.z0, ab[0]), cb = wa.uv(ka.z1, ab[0]);
ja.linha(bb[0] - 30, bb[1], cb[0] + 30, cb[1], "MET-EIXO");
ja.balao(bb[0] - 30 - ja.raioBalao(ab[1]), bb[1], ab[1]); ja.balao(cb[0] + 30 + ja.raioBalao(ab[1]), cb[1], ab[1]);
});
var Ca = ka.zP.map(function (ab) { return wa.uv(ab, ka.ex1); });
if (Ca.length > 1) {
ja.cadeia(Ca, 10, Ca.slice(1).map(function (ab, bb) { return m(ka.zP[bb + 1] - ka.zP[bb]); }), { evitar: [] });
ja.cota(Ca[0][0], Ca[0][1], Ca[Ca.length - 1][0], Ca[Ca.length - 1][1], 18, m(ka.zP[ka.zP.length - 1] - ka.zP[0]), { evitar: Ca });
}
var Da = {}; xa.filter(function (ab) { return ab.grupo === "terca"; }).forEach(function (ab) { Da[Math.round(ab.A[0] * 1000)] = 1; });
var Ea = Object.keys(Da).map(Number).sort(function (ab, bb) { return ab - bb; });
Ea = Ea.filter(function (ab) { return ab > ka.ex0 * 1000 + 1 && ab < ka.ex1 * 1000 - 1; });
var Fa = [wa.uv(ka.z0, ka.ex0)].concat(Ea.map(function (ab) { return wa.uv(ka.z0, ab / 1000); })).concat([wa.uv(ka.z0, ka.ex1)]);
var Ga = [Math.round(ka.ex0 * 1000)].concat(Ea).concat([Math.round(ka.ex1 * 1000)]);
var Ha = [], Ia = []; Fa.forEach(function (ab, bb) { if (bb && Math.abs(Ga[bb] - Ga[bb - 1]) < 1) return; Ha.push(ab); if (bb) Ia.push(String(Math.round(Ga[bb] - Ga[bb - 1 - (Ha.length - 1 === bb ? 0 : 0)]))); });
var Ja = []; Fa.forEach(function (ab, bb) { if (bb && Math.abs(Ga[bb] - Ga[bb - 1]) < 1) return; Ja.push(Ga[bb]); });
Ia = Ja.slice(1).map(function (ab, bb) { return String(Math.round(ab - Ja[bb])); });
ja.cadeia(Ha.slice().reverse(), -10, Ia.slice().reverse(), {});
ja.cota(Ha[0][0], Ha[0][1], Ha[Ha.length - 1][0], Ha[Ha.length - 1][1], 18, m(ka.ex1 - ka.ex0));
var Ka = (wa.uv(ka.z0, ka.x0)[1] + wa.uv(ka.z0, ka.x1)[1]) / 2, La = ua + sa * 0.5;
var Ma = wa.uv(ka.z0, (ka.x0 + ka.x1) / 2)[1];
if (j(ka.par.aguas, 2) === 2) {
ja.linha(ua, Ma, ua + sa, Ma, "MET-FINA", ' stroke-dasharray="6 1.5 1 1.5"');
}
var Na = [la.x + 2, la.y + 2, la.x + la.w - 2, la.y + la.h - pa - 10];
var Oa = [], Pa = {}, Qa = za.concat(ya);
Qa.forEach(function (ab) { var bb = ab.marca + "|" + ab.cat; if (!Pa[bb]) { Pa[bb] = 1; Oa.push(ab); } });
var Ra = wa.uv(ka.z0, ka.ex0)[1] + 50;
Oa.forEach(function (ab, bb) {
var cb = ka.z0 + (bb + 0.5) / Oa.length * (ka.z1 - ka.z0);
var db = Qa.filter(function (jb) { return jb.marca === ab.marca && jb.cat === ab.cat; });
var eb = db.reduce(function (jb, kb) { var lb = function (mb) { return Math.abs((mb.A[2] + mb.B[2]) / 2 - cb) + 0.8 * (Math.min(mb.A[0], mb.B[0]) - ka.ex0); }; return lb(kb) < lb(jb) ? kb : jb; }, db[0]);
var fb = wa.p(eb.A), gb = wa.p(eb.B), hb = fb[1] > gb[1] ? [fb[0] * 0.7 + gb[0] * 0.3, fb[1] * 0.7 + gb[1] * 0.3] : [fb[0] * 0.3 + gb[0] * 0.7, fb[1] * 0.3 + gb[1] * 0.7];
if (n(fb[0] - gb[0], fb[1] - gb[1]) < 1) hb = fb;
var ib = Ra + (bb % 2) * 9;
if (!O(ja, hb[0], hb[1], [ab.marca + " - " + v(ab.cat)], Na, { cands: [[hb[0] + 3, ib, 1], [hb[0] - 3, ib, -1], [hb[0] + 3, ib + 18, 1], [hb[0] - 3, ib + 18, -1], [hb[0] + 3, ib + 27, 1], [hb[0] + 40, ib + 36, 1], [hb[0] - 40, ib + 36, -1], [hb[0] + 80, ib + 45, 1], [hb[0] - 80, ib + 45, -1]] })) O(ja, hb[0], hb[1], [ab.marca + " - " + v(ab.cat)], Na, { janela: 120 });
});
var Sa = za.filter(function (ab) { return ab.grupo === "contravento"; })[0];
if (Sa) { var Ta = wa.p(Sa.A); ia.balaoLig(Ta[0], Ta[1], 5, Na); }
var Ua = za.filter(function (ab) { return ab.grupo === "terca"; })[2];
if (Ua) { var Va = P(ja, wa, Ua); ia.balaoLig(Va[0], Va[1], 4, Na); }
var Wa = [], Xa = {};
za.concat(ya).forEach(function (ab) { var bb = ab.marca + "|" + ab.cat; if (Xa[bb]) return; Xa[bb] = 1; Wa.push([ab.marca, i(ab.papel).toUpperCase() + (ya.indexOf(ab) >= 0 ? " (ABAIXO, TRACEJADO)" : ""), v(ab.cat)]); });
var Ya = [{ t: "MARCA", w: 18 }, { t: "PEÇA", w: 92, al: "E" }, { t: "PERFIL", w: 62, al: "E" }];
var Za = la.x + 6, _a = la.y + la.h - (Wa.length + 1) * 4.6 - 14;
ja.texto(Za, _a - 3, "LEGENDA", Ba.titulo * 0.8, { peso: 0.16 });
var $a = ja.tabela(Za, _a, Ya, Wa, {});
ia.ocupa(Za, _a - 8, $a.w, $a.h + 8);
return { escala: "1:" + qa };
}
function S(ia) {
var ja = ia.D, ka = ia.d, la = ia.geo.area, ma = 30;
var na = ka.pecas.filter(function (Ca) { return Math.max(Ca.A[0], Ca.B[0]) <= (ka.x0 + ka.x1) / 2 + 1e-3 && !/^(corrente|maoFrancesa)$/.test(Ca.grupo) && !/cobertura/i.test(Ca.papel); });
var oa = ka.pecas.filter(function (Ca) { return Math.max(Ca.A[2], Ca.B[2]) <= ka.z0 + 1e-3; });
var pa = ka.y1 - ka.y0, qa = ka.z1 - ka.z0, ra = ka.x1 - ka.x0;
var sa = (la.h - 4 * ma - 40) / 2, ta = Math.max(B(qa, pa, la.w - 2 * ma - 30, sa, 50), B(ra, pa, la.w - 2 * ma - 30, sa, 50));
var ua = 1000 / ta;
function va(Ca, Da, Ea, Fa, Ga, Ha) {
var Ia = (Fa - Ea) * ua, Ja = pa * ua, Ka = la.x + (la.w - Ia) / 2, La = Ha + 18;
var Ma = new A(Da, M, Ea, ka.y1, ta, Ka, La);
ia.ocupa(Ka - ma, Ha, Ia + 2 * ma, Ja + 18 + ma);
da(ia, Ka - ma, Ha, Ga, "ESCALA 1:" + ta, null);
I(ja, Ma, Ca, { lado: "alt", fino: function (Ra) { return Da === K && Ra.grupo === "terca"; } });
var Na = Ma.uv(Ea, ka.y0), Oa = Ma.uv(Fa, ka.y0);
ja.linha(Na[0] - 8, Na[1], Oa[0] + 8, Oa[1], "MET-CONTEXTO");
ja.nivel(Oa[0] + 12, Oa[1], "+-0,00", 1);
var Pa = Ma.uv(Fa, ka.pe); ja.nivel(Oa[0] + 12, Pa[1], "+" + l(ka.pe, 2), 1);
var Qa = Ma.uv(Fa, ka.y1); ja.nivel(Oa[0] + 12, Qa[1], "+" + l(ka.y1, 2), 1);
return Ma;
}
var wa = va(na, K, ka.z0, ka.z1, "ELEVAÇÃO LATERAL (FILA A)", la.y + 4);
var xa = va(oa, L, ka.x0, ka.x1, "ELEVAÇÃO FRONTAL (EIXO 1)", la.y + 4 + (la.h) / 2);
var ya = ka.zP.map(function (Ca) { return wa.uv(Ca, ka.y0); });
if (ya.length > 1) ja.cadeia(ya, -10, ya.slice(1).map(function (Ca, Da) { return m(ka.zP[Da + 1] - ka.zP[Da]); }), {});
var za = [xa.uv(ka.ex0, ka.y0), xa.uv(ka.ex1, ka.y0)]; ja.cota(za[0][0], za[0][1], za[1][0], za[1][1], -10, m(ka.ex1 - ka.ex0));
[wa, xa].forEach(function (Ca, Da) {
var Ea = Da ? ka.x0 : ka.z0, Fa = [Ca.uv(Ea, ka.y0), Ca.uv(Ea, ka.pe), Ca.uv(Ea, ka.y1)];
ja.cadeia(Fa, 12, [m(ka.pe - ka.y0), m(ka.y1 - ka.pe)], {});
});
var Aa = [la.x + 2, la.y + 2, la.x + la.w - 2, la.y + la.h - 2], Ba = {};
[[na, wa], [oa, xa]].forEach(function (Ca) {
Ba = {};
Ca[0].forEach(function (Da) {
if (Ba[Da.marca]) return; var Ea = Ca[1].p(Da.A), Fa = Ca[1].p(Da.B); if (n(Ea[0] - Fa[0], Ea[1] - Fa[1]) < 3) return; Ba[Da.marca] = 1;
var Ga = P(ja, Ca[1], Da); O(ja, Ga[0], Ga[1], [Da.marca + " - " + v(Da.cat)], Aa);
});
});
return { escala: "1:" + ta };
}
function T(ia) {
var ja = ia.D, ka = ia.d, la = ia.geo.area, ma = z(ka), na = ma.pecas, oa = 28;
if (!na.length) { ja.texto(la.x + 10, la.y + 20, "SEM PÓRTICO TIPO NO MODELO", ja.E.T.titulo, { cor: p }); return {}; }
var pa = J(na, L, M), qa = pa[3] - pa[1], ra = pa[2] - pa[0];
var sa = B(ra, qa, la.w - 2 * oa, la.h * 0.36, 50), ta = 1000 / sa;
var ua = la.x + (la.w - ra * ta) / 2, va = la.y + 18, wa = new A(L, M, pa[0], pa[3], sa, ua, va);
ia.ocupa(ua - oa, la.y, ra * ta + 2 * oa, qa * ta + 18 + oa);
da(ia, ua - oa, la.y, "PÓRTICO TIPO (EIXO " + (ma.k + 1) + ")", "ESCALA 1:" + sa, null);
I(ja, wa, na, { lado: "alt" });
var xa = [wa.uv(pa[0], pa[1]), wa.uv(pa[2], pa[1])]; ja.cota(xa[0][0], xa[0][1], xa[1][0], xa[1][1], -10, m(ra));
ja.cadeia([wa.uv(pa[0], pa[1]), wa.uv(pa[0], ka.pe), wa.uv(pa[0], pa[3])], 10, [m(ka.pe - pa[1]), m(pa[3] - ka.pe)], {});
var ya = va + qa * ta + oa + 6;
var za = na.filter(function (zb) { return zb.grupo === "banzoSup" || zb.grupo === "viga"; });
var Aa = na.filter(function (zb) { return zb.grupo === "banzoColuna" || zb.grupo === "pilar"; });
var Ba = U(ka, na);
var Ca = [la.x + 2, la.y + 2, la.x + la.w - 2, ya - 4];
if (Ba.joelho) { var Da = wa.p(Ba.joelho); ia.balaoLig(Da[0], Da[1], 2, Ca); }
if (Ba.cumeeira) { var Ea = wa.p(Ba.cumeeira); ia.balaoLig(Ea[0], Ea[1], 3, Ca); }
if (Ba.noBanzo) { var Fa = wa.p(Ba.noBanzo); ia.balaoLig(Fa[0], Fa[1], 1, Ca); }
if (Ba.base) { var Ga = wa.p(Ba.base); ia.balaoLig(Ga[0], Ga[1], 7, Ca, ia.folhaBase); }
var Ha = na.some(function (zb) { return zb.grupo === "banzoInf"; });
var Ia = 0;
var Ja = na.filter(function (zb) { return Math.max(zb.A[0], zb.B[0]) <= pa[0] + j(ka.par.larguraColuna, 0) + 1e-3 && Math.max(zb.A[1], zb.B[1]) <= ka.pe + 1e-3; });
var Ka = J(Ja, L, M);
var La = la.y + la.h - ya - 4;
var Ma = Ja.length ? B(Ka[2] - Ka[0] + 0.1, Ka[3] - Ka[1], 120, La - oa - 28, 10) : 0;
if (Ja.length) Ia = (Ka[2] - Ka[0]) * 1000 / Ma + 2 * oa + 60;
if (Ha) {
var Na = (pa[0] + pa[2]) / 2, Oa = na.filter(function (zb) { return zb.grupo === "banzoInf"; });
var Pa = Math.min.apply(null, Oa.map(function (zb) { return Math.min(zb.A[1], zb.B[1]); }));
var Qa = na.filter(function (zb) { return Math.max(zb.A[0], zb.B[0]) <= Na + 1e-3 && Math.min(zb.A[1], zb.B[1]) >= Pa - 0.4 - 1e-3; });
var Ra = J(Qa, L, M), Sa = B(Ra[2] - Ra[0], Ra[3] - Ra[1], la.w - Ia - 2 * oa - 10, La - 2 * oa - 20, 10), Ta = 1000 / Sa;
var Ua = la.x + oa + 4, Va = ya + 18 + oa - 10, Wa = new A(L, M, Ra[0], Ra[3], Sa, Ua, Va);
ia.ocupa(la.x, ya, (Ra[2] - Ra[0]) * Ta + 2 * oa + 4, (Ra[3] - Ra[1]) * Ta + 18 + 2 * oa);
da(ia, la.x + 4, ya, "TESOURA TIPO - MEIA TESOURA (SIMÉTRICA)", "ESCALA 1:" + Sa, null);
I(ja, Wa, Qa, { lado: "alt" });
var Xa = {}; na.filter(function (zb) { return zb.grupo === "montante"; }).forEach(function (zb) { var Ab = zb.A[1] < zb.B[1] ? zb.A : zb.B; if (Ab[0] <= Na + 1e-3) Xa[Math.round(Ab[0] * 1000)] = 1; });
Oa.forEach(function (zb) { [zb.A, zb.B].forEach(function (Ab) { if (Ab[0] <= Na + 1e-3) Xa[Math.round(Ab[0] * 1000)] = 1; }); });
var Ya = Object.keys(Xa).map(Number).sort(function (zb, Ab) { return zb - Ab; });
var Za = Ya.map(function (zb) { return Wa.uv(zb / 1000, Ra[1]); });
if (Za.length > 1) ja.cadeia(Za, -10, Za.slice(1).map(function (zb, Ab) { return String(Ya[Ab + 1] - Ya[Ab]); }), {});
ja.cota(Wa.uv(Ra[0], Ra[1])[0], Wa.uv(Ra[0], Ra[1])[1], Wa.uv(Na, Ra[1])[0], Wa.uv(Na, Ra[1])[1], -18, m(Na - Ra[0]));
var _a = j(ka.par.alturaTrelica, 0);
if (Ba.cumeeira && _a > 0) { var $a = Wa.p(Ba.cumeeira), ab = Wa.uv(Ba.cumeeira[0], Ba.cumeeira[1] - _a); ja.cota(ab[0], ab[1], $a[0], $a[1], -10, m(_a)); }
var bb = j(ka.par.inclinacao, 0), cb = Math.atan(bb / 100) * 180 / Math.PI;
var db = za.filter(function (zb) { return Math.max(zb.A[0], zb.B[0]) <= Na + 1e-3; });
if (db.length) {
var eb = db.reduce(function (zb, Ab) { return zb + Ab.L; }, 0), fb = db[Math.floor(db.length / 2)], gb = P(ja, Wa, fb);
O(ja, gb[0], gb[1], ["INCLINAÇÃO " + l(bb, 0) + "% (" + l(cb, 2) + " GRAUS)", "BANZO SUPERIOR: COMPRIMENTO " + m(eb) + " (MEIA TESOURA)"], [la.x + 2, ya + 4, la.x + la.w - Ia, la.y + la.h - 2]);
}
var hb = {}, ib = [la.x + 2, ya + 4, la.x + la.w - Ia, la.y + la.h - 2];
Qa.forEach(function (zb) { if (hb[zb.marca]) return; hb[zb.marca] = 1; var Ab = P(ja, Wa, zb); O(ja, Ab[0], Ab[1], [zb.marca + " - " + v(zb.cat)], ib); });
if (Ba.noBanzo) { var jb = Wa.p(Ba.noBanzo); ia.balaoLig(jb[0], jb[1], 1, ib); }
if (Ba.cumeeira) { var kb = Wa.p(Ba.cumeeira); ia.balaoLig(kb[0], kb[1], 3, ib); }
var lb = ka.pecas.filter(function (zb) { return zb.grupo === "terca"; });
if (lb.length) ia.avisoDet = true;
}
if (Ja.length) {
var mb = 1000 / Ma, nb = (Ka[2] - Ka[0]) * mb, ob = (Ka[3] - Ka[1]) * mb;
var pb = la.x + la.w - Ia + oa + 30, qb = ya + 20, rb = new A(L, M, Ka[0], Ka[3], Ma, pb, qb);
ia.ocupa(la.x + la.w - Ia, ya, Ia, ob + 20 + oa);
da(ia, la.x + la.w - Ia + 4, ya, "COLUNA TRELIÇADA TIPO", "ESCALA 1:" + Ma, null);
I(ja, rb, Ja, { lado: "alt" });
var sb = {}; Ja.filter(function (zb) { return zb.grupo === "travejamento" || zb.grupo === "banzoColuna"; }).forEach(function (zb) { [zb.A, zb.B].forEach(function (Ab) { if (Math.abs(Ab[0] - Ka[0]) < 1e-3) sb[Math.round(Ab[1] * 1000)] = 1; }); });
var tb = Object.keys(sb).map(Number).sort(function (zb, Ab) { return zb - Ab; });
var ub = tb.map(function (zb) { return rb.uv(Ka[0], zb / 1000); });
if (ub.length > 1) ja.cadeia(ub, 10, ub.slice(1).map(function (zb, Ab) { return String(tb[Ab + 1] - tb[Ab]); }), {});
ja.cota(rb.uv(Ka[0], Ka[1])[0], rb.uv(Ka[0], Ka[1])[1], rb.uv(Ka[0], Ka[3])[0], rb.uv(Ka[0], Ka[3])[1], 22, m(Ka[3] - Ka[1]));
var vb = j(ka.par.larguraColuna, 0);
if (vb > 0) ja.cota(rb.uv(Ka[0], Ka[1])[0], rb.uv(Ka[0], Ka[1])[1], rb.uv(Ka[0] + vb, Ka[1])[0], rb.uv(Ka[0] + vb, Ka[1])[1], -8, m(vb), { foraSeUnico: true });
var wb = {}, xb = [la.x + la.w - Ia + 2, ya + 4, la.x + la.w - 2, la.y + la.h - 2];
Ja.forEach(function (zb) { if (wb[zb.marca]) return; wb[zb.marca] = 1; var Ab = P(ja, rb, zb); O(ja, Ab[0], Ab[1], [zb.marca], xb, { dist: [8, 12, 16, 22] }); });
var yb = rb.uv(Ka[0], Ka[1]); ia.balaoLig(yb[0], yb[1], 7, xb, ia.folhaBase);
}
return { escala: "INDICADA" };
}
function U(ia, ja) {
var ka = ja.filter(function (ra) { return ra.grupo === "banzoSup" || ra.grupo === "viga"; }), la = ja.filter(function (ra) { return ra.grupo === "banzoColuna" || ra.grupo === "pilar"; });
var ma = {}, na = [];
ka.forEach(function (ra) { na.push(ra.A, ra.B); });
if (na.length) {
ma.cumeeira = na.reduce(function (ra, sa) { return sa[1] > ra[1] ? sa : ra; }, na[0]);
ma.joelho = na.reduce(function (ra, sa) { return sa[0] < ra[0] ? sa : ra; }, na[0]);
var oa = ia.ex0 + (ia.ex1 - ia.ex0) * 0.22, pa = ja.filter(function (ra) { return ra.grupo === "montante"; }).map(function (ra) { return ra.A[1] > ra.B[1] ? ra.A : ra.B; });
if (!pa.length) pa = na;
ma.noBanzo = pa.reduce(function (ra, sa) { return Math.abs(sa[0] - oa) < Math.abs(ra[0] - oa) ? sa : ra; }, pa[0]);
}
var qa = []; la.forEach(function (ra) { qa.push(ra.A, ra.B); });
if (qa.length) ma.base = qa.reduce(function (ra, sa) { return (sa[1] < ra[1] - 1e-6 || (Math.abs(sa[1] - ra[1]) < 1e-6 && sa[0] < ra[0])) ? sa : ra; }, qa[0]);
return ma;
}
function V(ia, ja, ka, la, ma, na, oa, pa, qa, ra, sa, ta, ua) {
var va = ia.D, wa = B(qa, ra, la - 10, ma - 34, 5), xa = 1000 / wa;
da(ia, ja, ka, oa, "ESCALA 1:" + wa, na);
var ya = ja + la / 2, za = ka + 22 + (ma - 34) / 2;
var Aa = [ya - qa * xa / 2, za - ra * xa / 2, ya + qa * xa / 2, za + ra * xa / 2];
var Ba = new A(pa.u, pa.v, pa.cu - qa / 2, pa.cv + ra / 2, wa, Aa[0], Aa[1]);
var Ca = {};
var Da = sa.filter(function (Ha) { var Ia = Ba.p(Ha.A), Ja = Ba.p(Ha.B); return !!D(Ia, Ja, Aa); });
I(va, Ba, Da, { lado: pa.lado || "alt", recorte: Aa });
va.ret(Aa[0] - 1.5, Aa[1] - 1.5, Aa[2] - Aa[0] + 3, Aa[3] - Aa[1] + 3, "MET-FINA", ' stroke-dasharray="4 1.5 1 1.5"');
h(ua).forEach(function (Ha) {
var Ia = Ba.uv(Ha.u, Ha.v); if (Ia[0] < Aa[0] || Ia[0] > Aa[2] || Ia[1] < Aa[1] || Ia[1] > Aa[3]) return;
if (Ha.p.s.P && Ha.p.s.P.forma === "frio") Z(va, Ia[0], Ia[1], Ha.p.s, Ba.s, true);
else { var Ja = Math.max(Ha.p.s.larg * Ba.s / 2, 0.4), Ka = Math.max(Ha.p.s.alt * Ba.s / 2, 0.4); va.cheio([[Ia[0] - Ja, Ia[1] - Ka], [Ia[0] + Ja, Ia[1] - Ka], [Ia[0] + Ja, Ia[1] + Ka], [Ia[0] - Ja, Ia[1] + Ka]]); }
if (!Ca[Ha.p.marca + Ha.p.cat]) { Ca[Ha.p.marca + Ha.p.cat] = 1; O(va, Ia[0], Ia[1], [Ha.p.marca + " - " + v(Ha.p.cat) + " (CORTADO)"], [ja + 1, ka + 14, ja + la - 1, ka + ma - 8], { dist: [6, 10, 14, 19] }); }
});
var Ea = [ja + 1, ka + 14, ja + la - 1, ka + ma - 8];
Da.forEach(function (Ha) {
if (Ca[Ha.marca + Ha.cat]) return; Ca[Ha.marca + Ha.cat] = 1;
var Ia = Ba.p(Ha.A), Ja = Ba.p(Ha.B), Ka = D(Ia, Ja, Aa); if (!Ka) return;
var La = [(Ka[0][0] + Ka[1][0]) / 2, (Ka[0][1] + Ka[1][1]) / 2];
O(ia.D, La[0], La[1], [Ha.marca + " - " + v(Ha.cat)], Ea, { dist: [6, 10, 14, 19] });
});
var Fa = pa.alvo ? Ba.uv(pa.alvo[0], pa.alvo[1]) : Ba.uv(pa.cu, pa.cv);
var Ga = (ta || ["SOLDA DE FILETE EM TODO O CONTORNO", "PERNA A DIMENSIONAR"]).map(function (Ha) { return { t: Ha, cor: p }; });
if (!O(va, Fa[0], Fa[1], Ga, Ea, { dist: [8, 13, 18, 24], janela: 150 })) { va.semLugar.pop(); va.textos(ja + 2, ka + ma - 4 - Ga.length * va.E.T.nota * 1.45 - 2, Ga, va.E.T.nota, {}); }
va.texto(ja + 2, ka + ma - 3, q, va.E.T.nota, { cor: p });
ia.ocupa(ja, ka, la, ma);
}
function W(ia) {
var ja = ia.D, ka = ia.d, la = ia.geo.area, ma = z(ka), na = ma.pecas, oa = U(ka, na);
var pa = 3, qa = 2, ra = la.w / pa, sa = la.h / qa, ta = 0;
function ua(Oa) { return [la.x + (Oa % pa) * ra + 3, la.y + Math.floor(Oa / pa) * sa + 3, ra - 6, sa - 6]; }
var va = { u: L, v: M, lado: "alt" };
function wa(Oa, Pa) { return { u: L, v: M, cu: Oa[0], cv: Oa[1], lado: "alt", alvo: Pa || null }; }
if (oa.noBanzo) { var xa = ua(ta++); V(ia, xa[0], xa[1], xa[2], xa[3], 1, "NÓ TÍPICO DO BANZO SUPERIOR", wa(oa.noBanzo), 0.7, 0.9, na, ["DIAGONAL/MONTANTE SOLDADOS AO BANZO", "SOLDA DE FILETE - PERNA A DIMENSIONAR"]); }
if (oa.joelho) { var ya = ua(ta++); var za = [oa.joelho[0] + 0.25, oa.joelho[1] - 0.45]; V(ia, ya[0], ya[1], ya[2], ya[3], 2, "LIGAÇÃO COLUNA x TESOURA (JOELHO)", wa(za, oa.joelho), 0.9, 1.5, na, ["BANZOS DA TESOURA SOLDADOS À COLUNA", "SOLDA DE FILETE - PERNA A DIMENSIONAR"]); }
if (oa.cumeeira) { var Aa = ua(ta++); V(ia, Aa[0], Aa[1], Aa[2], Aa[3], 3, "CUMEEIRA", wa([oa.cumeeira[0], oa.cumeeira[1] - j(ka.par.alturaTrelica, 0.6) / 2], oa.cumeeira), 1.0, j(ka.par.alturaTrelica, 0.6) + 0.4, na, ["EMENDA DE CAMPO NA CUMEEIRA", "A DIMENSIONAR (SOLDA OU PARAFUSO)"]); }
var Ba = ka.pecas.filter(function (Oa) { return Oa.grupo === "terca"; }), Ca = ua(ta++);
if (Ba.length && oa.noBanzo) {
var Da = Ba.reduce(function (Oa, Pa) { return Math.abs(Pa.A[0] - oa.noBanzo[0]) < Math.abs(Oa.A[0] - oa.noBanzo[0]) ? Pa : Oa; }, Ba[0]);
var Ea = ma.z, Fa = Da.A[0], Ga = [], Ha = [];
ka.pecas.forEach(function (Oa) {
if (Math.min(Oa.A[2], Oa.B[2]) > Ea + 1 || Math.max(Oa.A[2], Oa.B[2]) < Ea - 1) return;
if (Math.abs(Oa.A[0] - Fa) < 0.06 && Math.abs(Oa.B[0] - Fa) < 0.06) { Ga.push(Oa); return; }
var Pa = Oa.A[0], Qa = Oa.B[0]; if ((Pa - Fa) * (Qa - Fa) >= 0) return;
var Ra = (Fa - Pa) / (Qa - Pa); Ha.push({ p: Oa, u: Oa.A[2] + (Oa.B[2] - Oa.A[2]) * Ra, v: Oa.A[1] + (Oa.B[1] - Oa.A[1]) * Ra });
});
V(ia, Ca[0], Ca[1], Ca[2], Ca[3], 4, "TERÇA x BANZO SUPERIOR (CORTE)", { u: K, v: M, cu: Ea, cv: Da.A[1] - 0.06, lado: "alt" }, 0.8, 0.4, Ga, ["APOIO DA TERÇA NO BANZO (CHAPA/CLIP)", "A DIMENSIONAR - NÃO MODELADO"], Ha);
} else { X(ia, Ca, 4, "TERÇA x BANZO SUPERIOR", "O modelo não tem terças sobre banzo: não há detalhe."); }
var Ia = ka.pecas.filter(function (Oa) { return Oa.grupo === "contravento" && Q(ka, Oa); }), Ja = ua(ta++);
if (Ia.length) {
var Ka = Ia.reduce(function (Oa, Pa) { var Qa = Math.min(Pa.A[2], Pa.B[2]) + Math.min(Pa.A[0], Pa.B[0]); return Qa < (Math.min(Oa.A[2], Oa.B[2]) + Math.min(Oa.A[0], Oa.B[0])) ? Pa : Oa; }, Ia[0]);
var La = Ka.A[0] + Ka.A[2] < Ka.B[0] + Ka.B[2] ? Ka.A : Ka.B;
var Ma = ka.pecas.filter(function (Oa) { return Q(ka, Oa) && !/^(banzoInf|escora|montante|diagonal|maoFrancesa)$/.test(Oa.grupo); });
V(ia, Ja[0], Ja[1], Ja[2], Ja[3], 5, "CONTRAVENTAMENTO DA COBERTURA (PLANTA)", { u: K, v: N, cu: La[2] + 0.4, cv: La[0] + 0.5, lado: "larg", alvo: [La[2], La[0]] }, 1.6, 1.6, Ma, ["FIXAÇÃO DA BARRA (OLHAL/ESTICADOR)", "A DIMENSIONAR - NÃO MODELADO"]);
} else X(ia, Ja, 5, "CONTRAVENTAMENTO DA COBERTURA", "Sem contraventamento de cobertura no modelo.");
var Na = ua(ta++);
X(ia, Na, 6, "CALHA E SUPORTE DA CALHA", "A CALHA NÃO CONSTA DO MODELO. Definir seção (largura, altura, espessura da chapa), caimento, bocais e o suporte antes de emitir. Nada foi desenhado de cabeça.");
return { escala: "INDICADA" };
}
function X(ia, ja, ka, la, ma) {
var na = ia.D; da(ia, ja[0], ja[1], la, "SEM ESCALA", ka);
na.ret(ja[0] + 4, ja[1] + 24, ja[2] - 8, ja[3] - 34, "MET-PEND");
na.texto(ja[0] + 8, ja[1] + 32, "PENDÊNCIA", na.E.T.nota * 1.2, { cor: p });
na.textos(ja[0] + 8, ja[1] + 36, [{ t: ma, cor: p }], na.E.T.nota, { wmax: ja[2] - 18 });
ia.ocupa(ja[0], ja[1], ja[2], ja[3]);
}
function Y(ia) {
var ja = ia.D, ka = ia.d, la = ia.geo.area, ma = ja.E.T, na = z(ka), oa = na.pecas, pa = U(ka, oa);
var qa = oa.filter(function (fb) { return (fb.grupo === "banzoColuna" || fb.grupo === "pilar") && Math.min(fb.A[1], fb.B[1]) <= ka.y0 + 1e-3; });
var ra = g(), sa = ra ? ra.parafuso("3/4\"") : null, ta = sa ? sa.d : 19.05;
var ua = ra ? Math.ceil(ra.bordaMin(ta, "laminada").e / 5) * 5 : 30;
var va = la.x + 4, wa = la.y + 2, xa = la.h * 0.5, ya = 200;
da(ia, va, wa, "BASE DA COLUNA E CHUMBADORES - PLANTA E ELEVAÇÃO", "ESCALA 1:5", 7);
var za = j(ka.par.larguraColuna, 0.5);
qa = qa.filter(function (fb) { return Math.min(fb.A[0], fb.B[0]) <= ka.ex0 + za + 0.02; });
if (!qa.length) { ja.texto(va, wa + 30, "Sem coluna no pórtico tipo.", ma.nota, { cor: p }); }
else {
var Aa = qa.map(function (fb) { return Math.min(fb.A[0], fb.B[0]); }), Ba = Math.min.apply(null, Aa), Ca = Math.max.apply(null, Aa);
var Da = qa[0].s, Ea = (Ca - Ba) + Da.larg, Fa = Da.alt;
var Ga = Math.ceil((Ea + 0.15) * 100 - 1e-9) / 100, Ha = Math.ceil((Fa + 0.15) * 100 - 1e-9) / 100, Ia = 0.025, Ja = 0.025, Ka = 0.40, La = Math.max(ua / 1000, 0.035);
var Ma = va + 36, Na = wa + 46;
ja.ret(Ma, Na, Ga * ya, Ha * ya, "MET-PERFIL");
var Oa = Ma + Ga * ya / 2, Pa = Na + Ha * ya / 2;
qa.forEach(function (fb) { var gb = Math.min(fb.A[0], fb.B[0]), hb = gb - Ba - (Ca - Ba) / 2; Z(ja, Oa + hb * ya, Pa, fb.s, ya, true, gb > Ba + 1e-3); });
var Qa = [[La, La], [Ga - La, La], [Ga - La, Ha - La], [La, Ha - La]];
Qa.forEach(function (fb) { ja.furo(Ma + fb[0] * ya, Na + fb[1] * ya, ta / 2 / 1000 * ya + 0.6); });
ja.cadeia([[Ma, Na], [Ma + La * ya, Na], [Ma + (Ga - La) * ya, Na], [Ma + Ga * ya, Na]], 9, [m(La), m(Ga - 2 * La), m(La)], {});
ja.cota(Ma, Na, Ma + Ga * ya, Na, 18, m(Ga));
ja.cadeia([[Ma, Na + Ha * ya], [Ma, Na + (Ha - La) * ya], [Ma, Na + La * ya], [Ma, Na]], 9, [m(La), m(Ha - 2 * La), m(La)], {});
ja.cota(Ma, Na + Ha * ya, Ma, Na, 18, m(Ha));
ja.cota(Oa + (-(Ca - Ba) / 2) * ya, Na + Ha * ya, Oa + ((Ca - Ba) / 2) * ya, Na + Ha * ya, -8, m(Ca - Ba), { foraSeUnico: true });
var Ra = Ma + Ga * ya + 80, Sa = wa + 30, Ta = 0.30 * ya, Ua = Sa + Ta;
qa.forEach(function (fb) { var gb = Math.min(fb.A[0], fb.B[0]) - Ba - (Ca - Ba) / 2; var hb = Ra + Ga * ya / 2 + gb * ya; F(ja, [hb, Ua], [hb, Sa], Da.larg * ya, "MET-PRINCIPAL"); });
ja.quebra(Ra + Ga * ya / 2 - Ea * ya / 2 - 4, Sa, Ra + Ga * ya / 2 + Ea * ya / 2 + 4, Sa);
ja.ret(Ra, Ua, Ga * ya, Ia * ya, "MET-PERFIL-CORTE");
ja.hachura(Ra, Ua, Ga * ya, Ia * ya, 1.2);
var Va = Ua + Ia * ya;
ja.ret(Ra - 3, Va, Ga * ya + 6, Ja * ya, "MET-FINA");
var Wa = Va + Ja * ya;
ja.linha(Ra - 30, Wa, Ra + Ga * ya + 30, Wa, "MET-CONTEXTO");
ja.nivel(Ra + Ga * ya + 26, Wa, "TOPO DA FUNDAÇÃO", 1);
[La, Ga - La].forEach(function (fb) { var gb = Ra + fb * ya, hb = ta / 2 / 1000 * ya; ja.linha(gb - hb, Ua - 3, gb - hb, Wa + Ka * ya, "MET-OCULTA"); ja.linha(gb + hb, Ua - 3, gb + hb, Wa + Ka * ya, "MET-OCULTA"); ja.ret(gb - sa.s / 2 / 1000 * ya, Ua - 3.6, sa.s / 1000 * ya, 3.6, "MET-SECUNDARIO"); });
ja.cadeia([[Ra + Ga * ya + 10, Wa + Ka * ya], [Ra + Ga * ya + 10, Wa], [Ra + Ga * ya + 10, Va], [Ra + Ga * ya + 10, Ua]], -8, [m(Ka), m(Ja), m(Ia)], {});
var Xa = [va, wa + 14, la.x + la.w - 2, wa + xa - 30];
O(ja, Ra + Ga * ya * 0.3, Ua + Ia * ya / 2, ["PLACA DE BASE " + m(Ga) + " x " + m(Ha) + " x " + m(Ia), "ASTM A36"], Xa, { dist: [14, 22, 30, 40] });
O(ja, Ra + Ga * ya * 0.8, Va + Ja * ya / 2, ["GRAUTE NÃO RETRÁTIL " + m(Ja)], Xa, { dist: [14, 22, 30, 40] });
O(ja, Ra + (Ga - La) * ya, Wa + Ka * ya * 0.6, ["4 CHUMBADORES " + (sa ? sa.id : "3/4\"") + " ASTM F1554 GR.36", "ANCORAGEM " + m(Ka) + " (DADO DE PROJETO)"], Xa, { dist: [14, 22, 30, 40] });
O(ja, Ra + Ga * ya / 2 + (Ca - Ba) / 2 * ya, Sa + Ta * 0.4, [qa[0].marca + " - " + v(qa[0].cat)], Xa, { dist: [14, 22, 30, 40] });
ja.textos(va + 4, wa + xa - 24, ["FURO ALARGADO; ARRUELA ESPECIAL E PORCA DUPLA; BORDA DE PARTIDA " + ua + " mm (NBR 8800, TABELA 14).",
{ t: r, cor: p }, { t: "BASE ROTULADA NO CÁLCULO. " + q + ".", cor: p }], ma.nota, {});
}
ia.ocupa(va, wa, la.w - 8, xa);
var Ya = la.y + la.h * 0.55, Za = {}, _a = [];
ka.pecas.forEach(function (fb) { if (!Za[fb.cat]) { Za[fb.cat] = 1; _a.push(fb); } });
var $a = Math.max.apply(null, _a.map(function (fb) { return Math.max(fb.s.alt, fb.s.larg); })), ab = $a * 1000 / 2 <= 80 ? 2 : ($a * 1000 / 5 <= 80 ? 5 : 10);
da(ia, la.x + 4, Ya, "SEÇÕES DOS PERFIS", "ESCALA 1:" + ab, null);
var bb = 1000 / ab, cb = la.x + 14, db = Ya + 30, eb = 0;
_a.forEach(function (fb) {
var gb = fb.s.larg * bb, hb = fb.s.alt * bb;
if (cb + gb + 44 > la.x + la.w) { cb = la.x + 14; db += eb + 34; eb = 0; }
_(ja, cb, db, fb.s, bb);
ja.cota(cb, db + hb, cb + gb, db + hb, -7, m(fb.s.larg), { foraSeUnico: true });
ja.cota(cb, db + hb, cb, db, 7, m(fb.s.alt), { foraSeUnico: true });
var ib = fb.s.P && fb.s.P.t ? "t = " + l(fb.s.P.t * 1000, 2) : "";
ja.textos(cb, db + hb + 11, [v(fb.cat), ib, "(" + fb.marca + ")"], ma.nota, {});
eb = Math.max(eb, hb + 18);
cb += Math.max(gb, c().largTexto(v(fb.cat), ma.nota)) + 26;
});
ia.ocupa(la.x, Ya, la.w, db + eb - Ya);
return { escala: "INDICADA" };
}
function Z(ia, ja, ka, la, ma, na, oa) {
var pa = la.P; if (!pa || pa.forma !== "frio") { ia.ret(ja - la.larg * ma / 2, ka - la.alt * ma / 2, la.larg * ma, la.alt * ma, "MET-PERFIL"); return; }
var qa = pa.bw * ma, ra = pa.bf * ma, sa = Math.max(pa.t * ma, 0.3), ta = ja - ra / 2, ua = ka - qa / 2;
var va = [[ta, ua], [ta + ra, ua], [ta + ra, ua + sa], [ta + sa, ua + sa], [ta + sa, ua + qa - sa], [ta + ra, ua + qa - sa], [ta + ra, ua + qa], [ta, ua + qa]];
if (oa) va = va.map(function (wa) { return [2 * ja - wa[0], wa[1]]; });
if (na) ia.cheio(va); else ia.poli(va, "MET-PERFIL", true);
}
function _(ia, ja, ka, la, ma) {
var na = la.P; if (!na) { ia.ret(ja, ka, la.larg * ma, la.alt * ma, "MET-PEND"); return; }
var oa = la.larg * ma, pa = la.alt * ma, qa = Math.max((na.t || 0) * ma, 0.35);
if (na.forma === "frio") { Z(ia, ja + oa / 2, ka + pa / 2, la, ma, true); return; }
if (na.forma === "L") { ia.cheio([[ja, ka], [ja + qa, ka], [ja + qa, ka + pa - qa], [ja + oa, ka + pa - qa], [ja + oa, ka + pa], [ja, ka + pa]]); return; }
if (na.forma === "circ") { ia.add('<circle cx="' + o(ja + oa / 2) + '" cy="' + o(ka + pa / 2) + '" r="' + o(oa / 2) + '" fill="#000"/>'); ia.traco([[ja, ka], [ja + oa, ka], [ja + oa, ka + pa], [ja, ka + pa]], true); return; }
if (na.forma === "tubo-ret") {
ia.traco([[ja, ka], [ja + oa, ka], [ja + oa, ka + pa], [ja, ka + pa]], true);
ia.add('<path fill-rule="evenodd" fill="#000" d="M' + o(ja) + " " + o(ka) + "h" + o(oa) + "v" + o(pa) + "h" + o(-oa) + "z M" + o(ja + qa) + " " + o(ka + qa) + "v" + o(pa - 2 * qa) + "h" + o(oa - 2 * qa) + "v" + o(-(pa - 2 * qa)) + 'z"/>');
return;
}
ia.ret(ja, ka, oa, pa, "MET-PERFIL");
}
function $(ia) {
var ja = {};
ia.pecas.forEach(function (ka) {
var la = ka.conj + "|" + ka.marca + "|" + ka.cat;
var ma = ja[la] || (ja[la] = { conj: ka.conj, marca: ka.marca, papel: ka.papel, cat: ka.cat, aco: ka.aco, n: 0, L: 0, kgm: ka.s.kgm });
ma.n++; ma.L += ka.L;
});
return Object.keys(ja).map(function (ka) { var la = ja[ka]; la.peso = la.L * la.kgm; return la; });
}
var aa = ["COLUNA TRELIÇADA", "PÓRTICO", "TESOURA", "TERÇAS E CORRENTES", "TRAVAMENTO", "CONTRAVENTAMENTO", "TAPAMENTO", "OUTROS"];
function ba(ia) {
var ja = ia.D, ka = ia.d, la = ia.geo.area, ma = ja.E.T, na = ia.quant;
na.sort(function (Ra, Sa) { return aa.indexOf(Ra.conj) - aa.indexOf(Sa.conj) || (Ra.marca < Sa.marca ? -1 : 1); });
var oa = la.x + 6, pa = la.y + 4;
da(ia, oa, pa, "QUADRO DE MATERIAIS POR CONJUNTO", "SEM ESCALA", null);
var qa = [{ t: "CONJUNTO", w: 52, al: "E" }, { t: "MARCA", w: 16 }, { t: "PEÇA", w: 76, al: "E" }, { t: "PERFIL", w: 58, al: "E" }, { t: "AÇO", w: 36 }, { t: "QTDE", w: 16 }, { t: ["COMP.", "TOTAL (m)"], w: 24 }, { t: ["MASSA", "(kg/m)"], w: 20 }, { t: ["PESO", "(kg)"], w: 24 }];
var ra = [], sa = 0, ta = null, ua = 0;
function va() { if (ta != null) ra.push({ total: ["SUBTOTAL " + ta, "", "", "", "", "", "", "", l(ua, 1)] }); }
na.forEach(function (Ra) {
if (Ra.conj !== ta) { va(); ta = Ra.conj; ua = 0; }
ra.push([Ra.conj, Ra.marca, i(Ra.papel).toUpperCase(), v(Ra.cat), v(Ra.aco), String(Ra.n), l(Ra.L, 2), Ra.kgm > 0 ? l(Ra.kgm, 2) : { t: "?", cor: p }, l(Ra.peso, 1)]);
ua += Ra.peso; sa += Ra.peso;
});
va();
ra.push({ total: ["TOTAL GERAL", "", "", "", "", "", "", "", l(sa, 0)] });
var wa = ja.tabela(oa, pa + 22, qa, ra, { fs: ma.tabela * 0.92 });
ia.ocupa(oa, pa, wa.w, wa.h + 22);
var xa = {}; na.forEach(function (Ra) { var Sa = xa[Ra.cat] || (xa[Ra.cat] = { cat: Ra.cat, L: 0, peso: 0, kgm: Ra.kgm, aco: Ra.aco }); Sa.L += Ra.L; Sa.peso += Ra.peso; });
var ya = Object.keys(xa).map(function (Ra) { return xa[Ra]; }).sort(function (Ra, Sa) { return Sa.peso - Ra.peso; });
var za = pa + 22 + wa.h + 14;
if (za + 22 + (ya.length + 3) * 4.8 > la.y + la.h) { za = pa + 22; oa = oa + wa.w + 10; }
da(ia, oa, za, "TABELA DE AÇO - RESUMO POR PERFIL", "SEM ESCALA", null);
var Aa = [{ t: "PERFIL", w: 70, al: "E" }, { t: "AÇO", w: 36 }, { t: ["COMP.", "TOTAL (m)"], w: 24 }, { t: ["MASSA", "(kg/m)"], w: 20 }, { t: ["PESO", "(kg)"], w: 24 }, { t: ["PESO +", "5% (kg)"], w: 24 }];
var Ba = ya.map(function (Ra) { return [v(Ra.cat), v(Ra.aco), l(Ra.L, 2), l(Ra.kgm, 2), l(Ra.peso, 1), l(Ra.peso * 1.05, 1)]; });
var Ca = (ka.x1 - ka.x0) * (ka.z1 - ka.z0);
Ba.push({ total: ["TOTAL", "", "", "", l(sa, 0), l(sa * 1.05, 0)] });
Ba.push({ titulo: "TAXA: " + l(sa / (Ca || 1), 2) + " kg/m2 (" + l(Ca, 0) + " m2 em planta). MASSA PELA SEÇÃO NOMINAL (LINHA MÉDIA), SEM CHAPAS DE LIGAÇÃO, SOLDA E PARAFUSOS." });
var Da = ja.tabela(oa, za + 22, Aa, Ba, { fs: ma.tabela * 0.92 });
ia.ocupa(oa, za, Math.max(Da.w, 198), Da.h + 26);
var Ea = Math.max(la.x + 6 + wa.w, oa + Math.max(Da.w, 198)) + 14, Fa = la.x + la.w - Ea - 4;
if (Fa > 140) {
var Ga = Math.cos(Math.PI / 6), Ha = function (Ra) { return (Ra[0] - Ra[2]) * Ga; }, Ia = function (Ra) { return Ra[1] + (Ra[0] + Ra[2]) * 0.5; };
var Ja = J(ka.pecas, Ha, Ia), Ka = Ja[2] - Ja[0], La = Ja[3] - Ja[1];
var Ma = B(Ka, La, Fa - 10, la.h - 60, 50), Na = 1000 / Ma, Oa = Ea + (Fa - Ka * Na) / 2, Pa = la.y + 30;
var Qa = new A(Ha, Ia, Ja[0], Ja[3], Ma, Oa, Pa);
da(ia, Ea, la.y + 4, "PERSPECTIVA ISOMÉTRICA DA ESTRUTURA", "SEM ESCALA", null);
I(ja, Qa, ka.pecas.filter(function (Ra) { return Ra.grupo !== "corrente"; }), { lado: "alt", fino: function () { return true; }, semPonta: true });
ia.ocupa(Ea, la.y + 4, Fa, La * Na + 30);
}
return { escala: "SEM ESCALA" };
}
function ca(ia) {
var ja = ia.d.par, ka = ia.op.calculo || null, la = [];
var ma = { titulo: "NOTAS GERAIS", numerar: true, itens: [
"Unidades em milímetros; níveis em metros.",
"Aço dos perfis formados a frio: " + i(ja.acoFrio || "-") + "; tubos sem costura: " + i(ja.acoTubo || "-") + "; tubos com costura (Tuper): " + i(ja.acoTuboCostura || "NBR 8261 Gr A") + " — comprar pela NBR 8261 com certificado de usina (sem a norma o escoamento não é garantido)" + "; cantoneiras e barras: " + i(ja.acoBarra || "-") + "; chapas: ASTM A36.",
"Solda: eletrodo E70XX (AWS A5.1) ou arame ER70S-6 (AWS A5.18); simbologia AWS A2.4.",
"Parafusos de ligação (quando houver): ASTM A325; chumbadores ASTM F1554 Gr.36.",
"Desenhos gerados do modelo da estrutura (" + i((ia.tipo && ia.tipo.rotulo) || ia.d.M.tipo) + "): vão " + l(ia.d.vao, 2) + " m, " + ja.nPorticos + " pórticos " + (ja.posicoes && ja.posicoesInfo && !ja.posicoesInfo.uniforme ? "em vãos de " + l(ja.espacamentoMin, 2) + " a " + l(ja.espacamento, 2) + " m" : "a cada " + l(ja.espacamento, 2) + " m") + ", pé-direito " + l(ia.d.pe, 2) + " m.",
"Conferir as medidas na obra antes de fabricar."
] };
var na = { titulo: "LIGAÇÕES", itens: [
{ t: "As ligações não são dimensionadas pelo cálculo da estrutura: todos os detalhes saem como " + q + ".", cor: p },
{ t: "Placa de base com dimensões de partida (seção + 2 x 75 mm, t 25 mm, 4 chumbadores 3/4\"): dimensionar com as reações do cálculo.", cor: p }
] };
var oa = h(ia.d.M.naoVerificados).map(function (sa) { return { t: i(sa.tema || sa) + (sa.motivo ? ": " + i(sa.motivo).slice(0, 160) + (i(sa.motivo).length > 160 ? "..." : "") : ""), cor: p }; });
var pa = { titulo: "NÃO VERIFICADO", itens: oa.length ? oa : ["(nenhum declarado pela tipologia)"] };
var qa = ka ? [{ t: "Situação do cálculo: " + i(ka.situacao || (ka.aprovado ? "aprovado" : "não aprovado")), cor: ka.aprovado ? null : p }].concat(ka.aprovado ? [] : [{ t: "NÃO EMITIR PARA FABRICAÇÃO enquanto o cálculo não aprovar.", cor: p }])
: [{ t: "Cálculo não anexado a estas folhas: conferir o memorial antes de emitir. NÃO EMITIR PARA FABRICAÇÃO sem o cálculo aprovado.", cor: p }];
var ra = { titulo: "SITUAÇÃO", itens: qa };
return [ma, na, pa, ra];
}
function da(ia, ja, ka, la, ma, na) { var oa = c().tituloVista(ia.D, ja, ka, la, ma, na); ia.ocupa(ja, ka, Math.max(c().largTexto(la, ia.D.E.T.titulo) + (na != null ? 12 : 0), 20), oa, true); return oa; }
function ea(ia) {
var ja = [], ka = ia.caixas || [];
ka.forEach(function (la) {
var ma = la.p.map(function (sa) { return sa[0]; }), na = la.p.map(function (sa) { return sa[1]; });
var oa = [Math.min.apply(null, ma) + 0.35, Math.min.apply(null, na) + 0.35, Math.max.apply(null, ma) - 0.35, Math.max.apply(null, na) - 0.35];
if (oa[2] <= oa[0] || oa[3] <= oa[1]) return;
for (var pa = 0; pa < ia.sg.length; pa++) {
var qa = ia.sg[pa], ra = D([qa[0], qa[1]], [qa[2], qa[3]], oa);
if (ra && n(ra[0][0] - ra[1][0], ra[0][1] - ra[1][1]) > 0.3) { ja.push(la.s + " @ " + qa.map(function (sa) { return Math.round(sa * 10) / 10; }).join(",")); break; }
}
});
return ja;
}
function fa() { var ia = new Date(); return k(ia.getDate()) + "/" + k(ia.getMonth() + 1) + "/" + ia.getFullYear(); }
function ga(ia, ja) {
ja = ja || {};
var ka = [], la = c(), ma = d();
if (!la || !ma) return { ok: false, folhas: [], avisos: ["Motores de prancha (js/acopranchas.js, js/prancha.js) não carregados."] };
if (ia && !ia.barras && ia.tipo) { var na = e(); if (!na) return { ok: false, folhas: [], avisos: ["js/metalporticos.js não carregado."] }; ia = na.modelo(ia.tipo, ia.par || {}); }
if (!ia || !ia.ok || !h(ia.barras).length || !ia.nos) return { ok: false, folhas: [], avisos: [(ia && ia.motivo) || "Modelo sem barras: as pranchas executivas saem das tipologias que entregam nós e barras (motor da estrutura desenhada)."] };
var oa = y(ia); if (!oa.pecas.length) return { ok: false, folhas: [], avisos: ["Modelo sem peças desenháveis."] };
var pa = {}; oa.pecas.forEach(function (Ka) { if (!Ka.s.P) pa[Ka.cat] = 1; });
if (Object.keys(pa).length) ka.push("Perfil fora do catálogo carregado (massa e seção pendentes): " + Object.keys(pa).join(", "));
var qa = la.estilo(ja.padrao), ra = ma.FORMATOS[ja.formato] ? ja.formato : "A1", sa = ma.geometria(ra, "paisagem", "RA");
var ta = e(), ua = ta && ta.TIPOS ? ta.TIPOS[ia.tipo] : null;
var va = i(ja.codigo).trim() || "EST-MET-EX", wa = (i(ja.revisao).trim() || "R00").toUpperCase(), xa = i(ja.data).trim() || fa();
var ya = [
{ id: "exe-planta", titulo: "PLANTA DE MONTAGEM DA COBERTURA", fn: R },
{ id: "exe-elevacoes", titulo: "ELEVAÇÕES LATERAL E FRONTAL", fn: S },
{ id: "exe-tipo", titulo: "PÓRTICO, TESOURA E COLUNA TIPO", fn: T },
{ id: "exe-detalhes", titulo: "DETALHES DAS LIGAÇÕES", fn: W },
{ id: "exe-base", titulo: "BASE, CHUMBADORES E SEÇÕES DOS PERFIS", fn: Y },
{ id: "exe-materiais", titulo: "QUADRO DE MATERIAIS E TABELA DE AÇO", fn: ba }
];
var za = k(4), Aa = k(5), Ba = $(oa);
var Ca = [];
ya.forEach(function (Ka, La) {
var Ma = new la.Desenho(qa, []), Na = [];
var Oa = { D: Ma, d: oa, E: qa, geo: sa, op: ja, quant: Ba, tipo: ua, folhaBase: Aa,
ocupa: function (Qa, Ra, Sa, Ta, Ua) { Na.push({ r: [Qa, Ra, Qa + Sa, Ra + Ta], t: !!Ua, folha: Ka.id }); },
balaoLig: function (Qa, Ra, Sa, Ta, Ua) {
var Va = []; [14, 20, 28, 38, 50].forEach(function (cb) { [[1, -1], [-1, -1], [1, 1], [-1, 1], [0, -1.3], [1.3, 0], [-1.3, 0], [0, 1.3]].forEach(function (db) { var eb = Qa + db[0] * cb, fb = Ra + db[1] * cb; if (!Ta || (eb - 5 > Ta[0] && eb + 5 < Ta[2] && fb - 5 > Ta[1] && fb + 5 < Ta[3])) Va.push([eb, fb]); }); });
var Wa = Va.filter(function (cb) { if (!Ma.livre([cb[0] - 4.6, cb[1] - 4.6, cb[0] + 4.6, cb[1] + 4.6], 0.4)) return false; var db = Qa - cb[0], eb = Ra - cb[1], fb = n(db, eb); return fb <= 4.7 || !Ma.cortaTexto(cb[0] + db / fb * 4.2, cb[1] + eb / fb * 4.2, Qa, Ra); });
if (!Wa.length) {
var Xa = 90, Ya = [Qa - Xa, Ra - Xa, Qa + Xa, Ra + Xa], Za = null, _a = 1e18;
if (Ta) Ya = [Math.max(Ya[0], Ta[0]), Math.max(Ya[1], Ta[1]), Math.min(Ya[2], Ta[2]), Math.min(Ya[3], Ta[3])];
for (var $a = Ya[1] + 5; $a <= Ya[3] - 5; $a += 1.5) for (var ab = Ya[0] + 5; ab <= Ya[2] - 5; ab += 1.5) {
var bb = (ab - Qa) * (ab - Qa) + ($a - Ra) * ($a - Ra); if (bb >= _a || bb < 100) continue;
if (Ma.livre([ab - 4.6, $a - 4.6, ab + 4.6, $a + 4.6], 0.4)) { _a = bb; Za = [ab, $a]; }
}
if (Za) Wa = [Za];
}
if (!Wa.length) { (Ma.semLugar = Ma.semLugar || []).push("balão " + Sa); return; }
Ma.marcaLig(Wa[0][0], Wa[0][1], Sa, Ua || za, Qa, Ra);
} };
var Pa = {};
try { Pa = Ka.fn(Oa) || {}; } catch (Qa) { ka.push("Folha " + k(La + 1) + " (" + Ka.titulo + "): " + (Qa && Qa.message ? Qa.message : String(Qa))); Ma.texto(sa.area.x + 10, sa.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", qa.T.titulo, { cor: p }); }
Ca.push({ def: Ka, D: Ma, escala: Pa.escala || "INDICADA", rotulo: k(La + 1), ocup: Na });
});
var Da = ja.empresa, Ea = Da && typeof Da === "object" ? Da : null, Fa = wa.replace(/^R/i, "") || "00";
var Ga = ma.normalizar({ id: "metalexecutivo", nome: "Estrutura metálica - projeto executivo", formato: ra, orientacao: "paisagem", origem: "metalica",
carimbo: { modelo: "RA", empresa: Ea ? "" : i(Da), responsavel: i(ja.responsavel), registro: i(ja.registro), titulo: i(ja.tituloProfissional),
obra: i(ja.obra), proprietario: i(ja.proprietario), contratante: i(ja.contratante), local: i(ja.local),
codigo: va, data: xa, revisoes: [[Fa, i(ja.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", xa]] },
folhas: Ca.map(function (Ka, La) { return { id: Ka.def.id, n: La + 1, conteudo: Ka.def.titulo, escala: Ka.escala, numero: va + " " + wa }; }) });
var Ha = ca({ d: oa, op: ja, tipo: ua }), Ia = [];
var Ja = Ca.map(function (Ka, La) {
var Ma = Ka.D, Na = Ga.folhas[La], Oa = sa.papel.w, Pa = sa.papel.h, Qa = sa.moldura, Ra = new la.Desenho(qa, null);
Ra.ret(Qa.x, Qa.y, Qa.w, Qa.h, "MET-MOLDURA");
if (!la.colunaNotas(Ra, sa, Ha) && La === 0) ka.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
la.carimbo(Ra, Ga, Na, sa, Ea, ja.logo || null, Ka.rotulo + "/" + k(Ca.length));
var Sa = va + "-" + Ka.rotulo;
var Ta = '<svg xmlns="http://www.w3.org/2000/svg" width="' + o(Oa) + 'mm" height="' + o(Pa) + 'mm" viewBox="0 0 ' + o(Oa) + " " + o(Pa) + '" font-family="' + la.FONTE + '" data-folha="' + Ka.def.id + '" data-numero="' + Sa + '">' +
"<title>" + Sa + " - " + Ka.def.titulo + " - " + wa + "</title>" + '<rect x="0" y="0" width="' + o(Oa) + '" height="' + o(Pa) + '" fill="#fff"/><g data-corpo="1">' + Ma.svg() + "</g>" + Ra.svg() + "</svg>";
var Ua = sa.area, Va = [], Wa = [];
Ka.ocup.forEach(function (db, eb) {
if (db.r[0] < Ua.x - 0.5 || db.r[1] < Ua.y - 0.5 || db.r[2] > Ua.x + Ua.w + 0.5 || db.r[3] > Ua.y + Ua.h + 0.5) Va.push(eb);
});
var Xa = Ka.ocup.filter(function (db) { return !db.t; });
for (var Ya = 0; Ya < Xa.length; Ya++) for (var Za = Ya + 1; Za < Xa.length; Za++) { var _a = Xa[Ya].r, $a = Xa[Za].r; if (_a[0] < $a[2] - 0.5 && $a[0] < _a[2] - 0.5 && _a[1] < $a[3] - 0.5 && $a[1] < _a[3] - 0.5) Wa.push([Ya, Za]); }
var ab = la.sobreposicoes(Ma.caixas || [], 0.15), bb = ea(Ma);
Ia.push({ folha: Sa, textoTexto: ab, textoTraco: bb, semLugar: h(Ma.semLugar), foraDaArea: Va.length, vistasSobrepostas: Wa.length, textos: (Ma.caixas || []).length });
if (/NaN|undefined/.test(Ta)) ka.push("Folha " + Sa + ": há valor inválido (NaN/undefined) no desenho.");
var cb = { id: Ka.def.id, rotulo: Ka.rotulo, numero: Sa, titulo: Ka.def.titulo, formato: ra, escala: Ka.escala, svg: Ta };
cb.dxf = { familia: "metalica", pr: Ga, folha: Na, geo: sa, empresa: Ea, rotulo: Ka.rotulo + "/" + k(Ca.length), logo: !!ja.logo, padrao: ja.padrao || null, camadas: la.PADRAO_ACO.camadas, tituloH: qa.T.titulo, codigo: va };
return cb;
});
return { ok: true, folhas: Ja, avisos: ka, conferencia: Ia, quantitativo: Ba, peso: Ba.reduce(function (Ka, La) { return Ka + La.peso; }, 0) };
}
var ha = { gerar: ga, marcaDe: u, secao: x, quantitativo: function (ia) { return $(y(ia)); }, NOTA_LIG: q, recorta: C,
conferir: function (ia) { return { textoTexto: c().sobreposicoes(ia.caixas || [], 0.15), textoTraco: ea(ia) }; } };
a.MetalExecutivo = ha;
if (typeof module !== "undefined" && module.exports) module.exports = ha;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
