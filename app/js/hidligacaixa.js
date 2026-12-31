/*RA:0049636793991bea1fab32226ed7a9cd:687b70cc9d4939f7dbe40675afdd1ca3*/
(function (a) {
"use strict";
function b(ga) { return Array.isArray(ga) ? ga : []; }
function c(ga, ha) { if (ga === null || ga === undefined || ga === "") return ha; var ia = Number(ga); return isFinite(ia) ? ia : ha; }
function d(ga) { return ga == null ? "" : String(ga); }
function e(ga) { return Math.round(ga * 1e4) / 1e4; }
function f(ga) { return Math.round(ga * 1e5) / 1e5; }
function g(ga) { return Math.floor(ga * 1e4 + 1e-6) / 1e4; }
function h(ga) { return Math.ceil(ga * 1e4 - 1e-6) / 1e4; }
function i(ga, ha) { if (a[ga]) return a[ga]; if (typeof require === "function") { try { return require(ha); } catch (ia) {} } return null; }
function j(ga) { return JSON.parse(JSON.stringify(ga)); }
function k(ga, ha) { return Math.hypot(ga.x - ha.x, ga.z - ha.z); }
function l(ga, ha) { return Math.sqrt((ga.x - ha.x) * (ga.x - ha.x) + (ga.y - ha.y) * (ga.y - ha.y) + (ga.z - ha.z) * (ga.z - ha.z)); }
function m(ga, ha) { var ia = k(ga, ha) || 1; return { x: (ha.x - ga.x) / ia, z: (ha.z - ga.z) / ia }; }
function n(ga) { var ha = Math.round(ga * 1000) / 10; return String(ha).replace(".", ","); }
function o(ga) { return (Math.round(ga * 1e4) / 100).toFixed(2).replace(".", ","); }
function p(ga) { return ga === "p1" ? "p2" : "p1"; }
function q() { return i("HidCaixa90", "./hidcaixa90.js"); }
var r = 1e-6;
var s = {
raio: 0.60,
gruda: 0.30,
meioTubo: 0.35,
frente: 3.0,
alinha: 1.5,
reta: 0.10,
noEixo: 0.002,
grau: 1.0,
no: 0.03,
fecha: 0.0006,
pisca: 0.02
};
var t = /^hid-caixa-(inspecao|gordura|sifonada|areia)$/, u = { caixa_inspecao: 1, caixa_sifonada: 1 };
var v = { "hid-caixa-inspecao": "caixa de inspeção", "hid-caixa-gordura": "caixa de gordura", "hid-caixa-sifonada": "caixa sifonada", "hid-caixa-areia": "caixa de areia", caixa_inspecao: "caixa de inspeção", caixa_sifonada: "caixa sifonada" };
function w(ga) { return !!ga && (ga.tipo === "familia" ? t.test(d(ga.famId)) : !!u[d(ga.peca)]); }
function x(ga) { return v[ga.famId || ga.peca] || "caixa"; }
function y(ga) {
return b(ga && ga.conectores).map(function (ha) { var ia = c(ha.x, 0), ja = c(ha.z, 0); return { id: ha.id, papel: ha.papel || (/^entrada/.test(ha.id) ? "entrada" : "saida"), dn: c(ha.dn, 0), r: Math.hypot(ia, ja), ang: Math.atan2(ja, ia), y: c(ha.y, 0), sistema: ha.sistema, opcional: !!ha.opcional }; })
.filter(function (ha) { return ha.r > 0.03; });
}
function z(ga, ha) { var ia = (ga - ha) % (2 * Math.PI); if (ia > Math.PI) ia -= 2 * Math.PI; if (ia < -Math.PI) ia += 2 * Math.PI; return Math.abs(ia) * 180 / Math.PI; }
function A(ga, ha) { return ga - ha; }
function B(ga) { return Math.atan2(ga.z, ga.x); }
function C(ga, ha, ia, ja) {
var ka = ha[ia], la = false; if (ha.continua === ia || ha.continua === "ambos") return false;
ga.lista().forEach(function (ma) { if (la || ma === ha || ma.sistema !== ha.sistema || (ja && ja[d(ma.id)])) return; if (l(ma.p1, ka) <= s.no || l(ma.p2, ka) <= s.no) { la = true; return; } if (q()._int.deitado(ma)) { var na = q()._int.noEixo(ma, ka); if (na.s > s.no && na.s < na.L - s.no && na.lado <= s.no && Math.abs(na.y - ka.y) <= s.no) la = true; } });
return !la && !D(ga, ka, ha.sistema);
}
function D(ga, ha, ia) {
var ja = q()._int; if (ja.caixaEm(ga, ha, ia) || ja.bocaFixa(ga, ha, ia)) return true;
return Object.keys(ga.K).some(function (ka) { var la = ga.K[ka], ma = E(la.peca); return la.peca !== "caixa_inspecao" && ma && c(ma.captura, 0) > 0 && k(la, ha) <= ma.captura && Math.abs(c(la.y, 0) - ha.y) <= c(ma.prof, 0) + 0.05; });
}
function E(ga) { var ha = i("BimInst", "./biminst.js"); return ha && ha.PECAS ? ha.PECAS[ga] : null; }
function F(ga, ha, ia, ja) {
var ka = q()._int, la = null, ma = ga.lista().filter(function (pa) { return ha[pa.sistema] && ka.deitado(pa); });
ma.forEach(function (pa) { ["p1", "p2"].forEach(function (qa) { var ra = k(pa[qa], ia); if (ra <= ja && (!la || ra < la.d) && !D(ga, pa[qa], pa.sistema)) la = { d: ra, t: pa, k: qa }; }); });
if (la) {
var na = la.t[la.k], oa = ka.verticeDe({ instalacoes: { trechos: ga.lista() } }, [{ x: na.x, y: na.y, z: na.z }], [], la.t.sistema);
if (oa.pontas.length === 1 && !oa.passa.length) return { tipo: "ponta", v: oa, t: la.t, k: la.k, sistema: la.t.sistema };
if (oa.pontas.some(function (pa) { return !ka.deitado(ga.T[pa.id]); })) return { tipo: "pe", sistema: la.t.sistema };
return { tipo: "no", v: oa, sistema: la.t.sistema };
}
ma.forEach(function (pa) { var qa = ka.noEixo(pa, ia); if (qa.s > s.reta && qa.s < qa.L - s.reta && qa.lado <= s.meioTubo && (!la || qa.lado < la.d)) la = { d: qa.lado, t: pa, e: qa }; });
return la ? { tipo: "meio", t: la.t, v: { nos: [{ x: la.e.x, y: la.e.y, z: la.e.z }], passa: [d(la.t.id)], pontas: [], some: [] }, sistema: la.t.sistema } : null;
}
function G(ga, ha, ia, ja, ka) {
var la = q()._int, ma = [];
ga.lista().forEach(function (na) {
if (na.sistema !== ha || ja[d(na.id)] || !la.deitado(na)) return; var oa = null;
["p1", "p2"].forEach(function (pa) {
var qa = na[pa], ra = m(na[p(pa)], qa), sa = (ia.x - qa.x) * ra.x + (ia.z - qa.z) * ra.z, ta = Math.abs((ia.x - qa.x) * ra.z - (ia.z - qa.z) * ra.x), ua = k(na.p1, na.p2);
if (sa > s.frente || sa < -(ua - s.reta) || ta > s.alinha + r || (sa < 0 && ta > s.raio)) return;
if (!C(ga, na, pa, ja)) return;
var va = ka ? la.cruza(ka, na) : null, wa = Math.abs(sa) + 2 * ta;
if (!oa || wa < oa.nota) oa = { t: na, k: pa, X: va, lado: ta, frente: sa, nota: wa };
});
if (oa) ma.push(oa);
});
return ma.sort(function (na, oa) { return na.nota - oa.nota; });
}
function H(ga, ha, ia) {
return ga.b.paredes.filter(function (ja) {
function ka(la, ma, na) { return (na.x - ma.x) * (la.z - ma.z) - (na.z - ma.z) * (la.x - ma.x); }
return ka(ha, ja.p1, ja.p2) * ka(ia, ja.p1, ja.p2) < 0 && ka(ja.p1, ha, ia) * ka(ja.p2, ha, ia) < 0;
})[0] || null;
}
function I(ga, ha, ia, ja, ka) {
var la = q()._int, ma = ga.T[ha], na = ja - ma[ia].y; if (Math.abs(na) <= s.fecha) { ma[ia].y = e(ja); ga.mudou[ha] = 1; return null; }
if (ka > 8) return "a rede ligada nele é longa demais para acompanhar";
if (ga.temAcessorio(ha)) return "o tubo " + ha + " tem uma peça montada nele";
if (!la.deitado(ma)) { ma[ia].y = e(ja); ga.mudou[ha] = 1; return ma.p1.y > ma.p2.y + 0.05 ? null : "o tubo em pé " + ha + " ficaria sem altura"; }
if (ia === "p1" && na < 0) return la.comecaEm(ga, ha, e(ja), 0);
var oa = p(ia), pa = { x: ma[oa].x, y: ma[oa].y, z: ma[oa].z }, qa = e(ma[oa].y + na), ra = la.caixaEm(ga, pa, ma.sistema), sa = null, ta = false;
if (ra && ra.fonte === "familia") return "a caixa " + ra.id + ", na outra ponta do tubo " + ha + ", tem a boca na cota dela";
if (ra) {
var ua = ga.peca(ra.id), va = ga.b.HR, wa = va && va.yMaxEntrada ? va.yMaxEntrada(ga.b.par, c(ma.dn, 0), c(ua.y, 0), { tipoCaixa: ua.tipoCaixa }) : Infinity;
if (qa > wa + r && na > 0) return "o tubo " + ha + " bateria na tampa da caixa " + (ua.nome || ra.id);
ga.lista().forEach(function (xa) {
if (sa || xa === ma || xa.sistema !== ma.sistema) return; var ya = k(xa.p2, ra) <= q().GEO.captura, za = k(xa.p1, ra) <= q().GEO.captura; if (ya === za) return;
if (oa === "p1" && ya && qa > xa.p2.y + r) sa = "o tubo " + ha + " sairia da caixa " + (ua.nome || ra.id) + " acima do que entra nela";
if (oa === "p2" && za && qa < xa.p1.y - r) sa = la.comecaEm(ga, d(xa.id), qa, 0);
});
if (sa) return sa; ga.kMudou[ra.id] = ga.kMudou[ra.id] || 1;
} else {
if (la.bocaFixa(ga, pa, ma.sistema)) return "a outra ponta do tubo " + ha + " está num ponto fixo";
if (ma.continua === oa || ma.continua === "ambos") return "a outra ponta do tubo " + ha + " continua fora do modelo";
}
ma[ia].y = e(ja); ma[oa].y = qa; ga.mudou[ha] = 1;
if (!ra) ga.lista().forEach(function (xa) {
if (sa || xa === ma || xa.sistema !== ma.sistema) return;
["p1", "p2"].forEach(function (za) { if (!sa && l(xa[za], pa) <= s.no) { ta = true; sa = I(ga, d(xa.id), za, qa, ka + 1); } });
if (!sa && !ta && la.deitado(xa)) { var ya = la.noEixo(xa, pa); if (ya.s > s.no && ya.s < ya.L - s.no && ya.lado <= s.no && Math.abs(ya.y - pa.y) <= s.no) sa = "o tubo " + ha + " está ligado no meio do trecho " + xa.id; }
});
return sa;
}
function J(ga, ha, ia) {
var ja = ga.T[ha], ka = ia.t && d(ia.t.id) === ha, la = q()._int; if (!la.deitado(ja)) return;
var ma = ja.p1, na = ja.p2, oa = (ma.y - na.y), pa = ja.pecaIni; ja.p1 = { x: na.x, y: e(ma.y + oa), z: na.z }; ja.p2 = { x: ma.x, y: ma.y, z: ma.z };
if (ja.pecaFim != null) ja.pecaIni = ja.pecaFim; else delete ja.pecaIni; if (pa != null) ja.pecaFim = pa; else delete ja.pecaFim;
if (ja.continua === "p1" || ja.continua === "p2") ja.continua = p(ja.continua);
ga.G0[ha] = { p1: j(ja.p1), p2: j(ja.p2), inv: true }; ga.mudou[ha] = 1; if (ka) ia.k = p(ia.k);
}
function K(ga, ha) {
if (K._e === ga.estado && K._p === (ha && ha.parametros)) return K._b;
K._e = ga.estado; K._p = ha && ha.parametros; K._b = q()._int.base(ga.estado, ha); return K._b;
}
function L(ga, ha, ia, ja) {
ja = ja || {}; var ka = q(), la = ka && ka._int; if (!ka || !w(ha) || !ga || !ga.estado || !ia) return null;
var ma = ha.tipo === "familia" ? ga.avaliarFam(ha.famId, ha.tipoId, ha.inst || {}) : null, na = ma ? y(ma) : null; if (ha.tipo === "familia" && !(na && na.length)) return null;
var oa = {}; if (na) na.forEach(function ($a) { oa[$a.sistema] = 1; }); else oa[ha.sistema || "esgoto"] = 1;
var pa = la.oficina(ga, { parametros: ja.parametros, base: K(ga, ja), manterCaimento: true }); pa.aval = ga.avaliarFam;
var qa = F(pa, oa, ia, c(ja.raio, s.raio)); if (!qa || qa.tipo === "pe") return null;
var ra = qa.sistema, sa = { ok: true, avisos: [], textos: [], ligados: [], soltos: [], modo: ja.modo || "esta", sistema: ra, alvo: qa.tipo, desvio: 0, caimento: null, W: pa, item: ha, bocas: [] };
(Array.isArray(ja.inverter) ? ja.inverter : (ja.inverter ? [ja.inverter] : [])).forEach(function ($a) { if (pa.T[d($a)]) J(pa, d($a), qa); });
var ta = [], ua, va = null, wa, xa = na ? null : 0;
function ya($a) { if (!na) return 0; var ab = na.filter(function (bb) { return bb.papel === $a; })[0] || na[0]; return ab.r; }
if (qa.tipo === "ponta") ta.push({ t: qa.t, k: qa.k });
else {
var za = la.partes(pa, qa.v); ta = za.entram.concat(za.saem); ua = { x: qa.v.nos[0].x, z: qa.v.nos[0].z }; sa.partiu = za.partiu || null;
}
ta.sort(function ($a, ab) { return ($a.k === "p2" ? 0 : 1) - (ab.k === "p2" ? 0 : 1); });
var Aa = ta[0], Ba = !!ja.trocar, Ca = function ($a) { return ($a.k === "p2") !== Ba ? "entrada" : "saida"; };
var Da = { p1: j(Aa.t.p1), p2: j(Aa.t.p2) };
if (qa.tipo === "ponta") {
var Ea = Aa.t[Aa.k], Fa = Aa.t[p(Aa.k)], Ga = na ? ya(Ca(Aa)) : 0, Ha, Ia = k(Aa.t.p1, Aa.t.p2); wa = m(Fa, Ea); va = j(Ea);
Ha = (ia.x - Ea.x) * wa.x + (ia.z - Ea.z) * wa.z; if (Math.abs(Ha - Ga) <= s.gruda) Ha = Ga;
if (Ia + Ha - Ga < s.reta) Ha = Ga + s.reta - Ia;
ua = { x: Ea.x + wa.x * Ha, z: Ea.z + wa.z * Ha };
} else wa = m(Aa.t[p(Aa.k)], ua);
var Ja = { x: ua.x, z: ua.z };
var Ka = {}; ta.forEach(function ($a) { Ka[d($a.t.id)] = 1; });
var La = ja.semVizinho ? [] : G(pa, ra, ua, Ka, Da), Ma = null;
if (qa.tipo === "ponta" || qa.tipo === "meio") La.forEach(function ($a) {
if (Ma || $a.lado <= s.noEixo) return; var ab = z(B(m($a.t.p1, $a.t.p2)), B(wa)) % 90; if (Math.min(ab, 90 - ab) > s.grau && na) return;
Ma = $a;
});
if (Ma) { sa.desvio = Ma.lado; sa.outroTubo = d(Ma.t.id); sa.outraCaixa = O(pa, Ma.t, p(Ma.k)); }
if (Ma && sa.modo === "esta") {
var Na = Q(pa, ha, Aa, qa, Ma, ua, na ? ya(Ca(Aa)) : 0);
if (Na.motivo) { sa.recusaEsta = Na.motivo; sa.modo = "ficar"; } else ua = Na.C;
}
ua = { x: e(ua.x), z: e(ua.z) }; sa.andou = k(ua, Ja);
if (na) {
var Oa = ta.filter(function ($a) { return Ca($a) === "saida"; })[0], Pa = La.filter(function ($a) { return M($a.t, ua) <= s.noEixo; }), Qa, Ra;
var Sa = Oa ? null : Pa.filter(function ($a) { return ($a.k === "p1") !== Ba; })[0] || Pa[0] || null;
if (Oa) { Qa = m(ua, Oa.t[p(Oa.k)]); Ra = "saida"; } else if (Sa) { Qa = m(ua, Sa.t[p(Sa.k)]); Ra = "saida"; sa.saidaPor = d(Sa.t.id); } else { Qa = m(ua, Aa.t[p(Aa.k)]); Ra = Ca(Aa); }
var Ta = na.filter(function ($a) { return $a.papel === Ra; })[0] || na[0], Ua = Ta.ang - B(Qa), Va = {};
if (Sa && !N(na, Ua, m(ua, Aa.t[p(Aa.k)]), {}, "entrada")) { Sa = null; sa.saidaPor = null; Ta = na.filter(function ($a) { return $a.papel === Ca(Aa); })[0] || na[0]; Ua = Ta.ang - B(m(ua, Aa.t[p(Aa.k)])); }
xa = Math.atan2(Math.sin(Ua), Math.cos(Ua)); if (xa < 0) xa += 2 * Math.PI; xa = f(xa > 2 * Math.PI - 1e-4 ? 0 : xa);
ta.concat(Pa.map(function ($a) { return { t: $a.t, k: $a.k, viz: $a }; })).forEach(function ($a) {
var ab = m(ua, $a.t[p($a.k)]), bb = N(na, xa, ab, Va, $a === Oa || (Sa && $a.t === Sa.t) ? "saida" : null);
if (!bb) { sa.soltos.push({ id: d($a.t.id), motivo: "não há boca livre na direção do tubo " + $a.t.id }); return; }
if (bb.dn && c($a.t.dn, 0) > bb.dn) { sa.soltos.push({ id: d($a.t.id), motivo: "o tubo " + $a.t.id + " é DN " + $a.t.dn + " e a boca é DN " + bb.dn }); return; }
Va[bb.id] = 1; $a.b = bb; $a.principal = ta.indexOf($a) >= 0; sa.ligados.push($a);
});
} else {
ta.forEach(function ($a) { $a.principal = true; sa.ligados.push($a); });
La.forEach(function ($a) { if (M($a.t, ua) + c($a.t.dn, 0) / 2000 <= ka.GEO.captura) sa.ligados.push({ t: $a.t, k: $a.k, viz: $a }); });
}
if (!sa.ligados.length || !sa.ligados.some(function ($a) { return $a.principal; })) return null;
var Wa = sa.ligados.filter(function ($a) { return $a.k === "p1"; }); if (Wa.length > 1) Wa.slice(1).forEach(function ($a) { if ($a.principal) return; sa.ligados.splice(sa.ligados.indexOf($a), 1); sa.soltos.push({ id: d($a.t.id), motivo: "a caixa já tem a saída (" + Wa[0].t.id + ")" }); });
var Xa = pa.foto(), Ya = null;
sa.ligados.slice().forEach(function ($a) { var ab = S(pa, $a, ua); if (ab) { if ($a.principal && $a === sa.ligados[0]) Ya = ab; sa.ligados.splice(sa.ligados.indexOf($a), 1); sa.soltos.push({ id: d($a.t.id), motivo: ab }); } });
if (Ya) return { ok: false, motivo: Ya, pose: null };
var Za = na ? U(pa, sa, ha, ma, na, ua, ja) : W(pa, sa, ha, ua, ja); if (Za) { pa.volta(Xa); return { ok: false, motivo: Za, pose: null }; }
var _a = la.assentar(pa); if (_a) { pa.volta(Xa); return { ok: false, motivo: _a, pose: null }; }
sa.pose.rotY = xa; sa.C = ua; sa.onde = Ja;
X(sa, na, xa, ua, Ba);
Y(ga, pa, sa, ha, qa, va, ua, ja);
return sa;
}
function M(ga, ha) { return q()._int.noEixo(ga, ha).lado; }
function N(ga, ha, ia, ja, ka) {
var la = ga.filter(function (ma) { return !ja[ma.id] && z(A(ma.ang, ha), B(ia)) <= s.grau; });
return (ka ? la.filter(function (ma) { return ma.papel === ka; })[0] : null) || la[0] || null;
}
function O(ga, ha, ia) { var ja = q()._int.caixaEm(ga, ha[ia], ha.sistema); if (ja) return { id: ja.id, nome: ja.nome || ja.id }; var ka = P(ga, ha[ia], ha.sistema); return ka ? { id: ka, nome: ka } : null; }
function P(ga, ha, ia) {
q()._int.bocaFixa(ga, ha, ia); var ja = b(ga._con).filter(function (la) { return la.sistema === ia && l(la, ha) <= 0.03; })[0]; if (!ja || ja.famInst == null) return null;
var ka = ga.F.filter(function (la) { return d(la.id) === d(ja.famInst); })[0]; return ka && t.test(d(ka.famId)) ? d(ka.id) : null;
}
function Q(ga, ha, ia, ja, ka, la, ma) {
var na = ka.X; if (!na) return { motivo: "o tubo " + ka.t.id + " corre paralelo ao primeiro, " + n(ka.lado) + " cm ao lado: correr pelo eixo não junta os dois" };
var oa = k(na, la); if (oa > s.alinha) return { motivo: "a caixa teria de andar " + n(oa) + " cm" };
var pa = ia.t[p(ia.k)], qa = ia.t[ia.k], ra = m(pa, qa), sa = (na.x - pa.x) * ra.x + (na.z - pa.z) * ra.z - ma; if (ja.tipo === "meio") sa = Math.min(sa, 1e9);
if (sa < s.reta) return { motivo: "o tubo " + ia.t.id + " ficaria com " + n(Math.max(0, sa)) + " cm até a boca" };
var ta = ka.t[p(ka.k)], ua = m(ta, ka.t[ka.k]), va = (na.x - ta.x) * ua.x + (na.z - ta.z) * ua.z - ma; if (va < s.reta) return { motivo: "o tubo " + ka.t.id + " ficaria com " + n(Math.max(0, va)) + " cm até a boca" };
var wa = R(ga, ha, na), xa = R(ga, ha, la); if (wa && !(xa && !wa.dentro)) return { motivo: wa.motivo };
var ya = H(ga, la, na) || (k(ka.t[ka.k], na) > ma ? H(ga, ka.t[ka.k], na) : null); if (ya) return { motivo: "a parede " + ya.id + " fica no caminho" };
return { C: na };
}
function R(ga, ha, ia) {
var ja = ha.famId || "", ka = ha.peca || ""; if (/sifonada/.test(ja + ka)) return null;
return q()._int.semLugar(ga, ia, ha.id || null, /gordura/.test(ja) ? "CG" : (ha.tipo === "familia" ? "tigre" : ha.tipoCaixa || "tigre"));
}
function S(ga, ha, ia) {
var ja = ha.t, ka = ja[p(ha.k)], la = ja[ha.k], ma = k(ja.p1, ja.p2), na = (ja.p1.y - ja.p2.y) / ma, oa = m(ka, la), pa = ha.b ? ha.b.r : 0, qa = (ia.x - ka.x) * oa.x + (ia.z - ka.z) * oa.z - pa, ra = ha.b ? s.reta : q().GEO.raioTigre + s.reta;
if (ga.temAcessorio(ja.id)) return "o tubo " + ja.id + " tem uma peça montada nele (registro, válvula)";
if (qa < ra) return "o tubo " + ja.id + " ficaria com " + n(Math.max(0, ha.b ? qa : qa - q().GEO.raioTigre)) + " cm até a caixa";
var sa = { x: e(ka.x + oa.x * qa), z: e(ka.z + oa.z * qa) }, ta = qa > ma + 0.01 ? H(ga, la, sa) : null; if (ta && ha.viz) return "a parede " + ta.id + " fica entre o tubo " + ja.id + " e a caixa";
ha.L0 = ma; ha.L = qa; ha.i0 = na; ha.y = ha.k === "p2" ? g(ka.y - na * qa) : h(ka.y + na * qa);
ja[ha.k] = { x: sa.x, y: ha.y, z: sa.z }; q()._int.tirarFim(ja, ha.k); ga.mudou[d(ja.id)] = 1; return null;
}
function T(ga, ha, ia, ja, ka) {
var la = d(ia.t.id), ma = ga.foto(), na = I(ga, la, ia.k, ja, 0); if (!na) { ha.textos.push("o tubo " + la + " " + (ja < ia.y ? "desceu " : "subiu ") + n(Math.abs(ja - ia.y)) + " cm e guarda o caimento"); return null; }
ga.volta(ma); ha.ligados.forEach(function (ta) { ta.t = ga.T[d(ta.t.id)]; });
var oa = ia.t, pa = oa[p(ia.k)], qa = ia.k === "p2" ? (pa.y - ja) / ia.L : (ja - pa.y) / ia.L, ra = i("BimInst", "./biminst.js"), sa = 0.01; try { sa = c(ra.declMinDn(oa.sistema, c(oa.dn, 0)), 1) / 100; } catch (ta) { sa = 0.01; }
if (qa >= Math.min(sa, Math.max(ia.i0, 0)) - 1e-5 && qa <= 0.05 + r) {
if (ka.caimento) { oa[ia.k].y = e(ja); ga.mudou[la] = 1; ha.textos.push("o tubo " + la + " passou de " + o(ia.i0) + "% para " + o(qa) + "% de caimento"); return null; }
if (!ha.caimento) ha.caimento = { id: la, de: ia.i0, para: qa, texto: "Mudar o caimento do tubo " + la + " de " + o(ia.i0) + "% para " + o(qa) + "%" };
}
return na;
}
function U(ga, ha, ia, ja, ka, la, ma) {
var na = ha.ligados[0], oa = c(ma.yPiso, NaN); if (!isFinite(oa)) oa = q()._int.tampaEm(ga.b, la);
var pa = na.t[na.k].y - na.b.y;
ha.ligados.slice(1).forEach(function (wa) {
var xa = e(pa + wa.b.y), ya = wa.t[wa.k].y - xa; if (Math.abs(ya) <= s.fecha) { wa.t[wa.k].y = xa; return; }
var za = T(ga, ha, wa, xa, ma); if (za) { ha.ligados.splice(ha.ligados.indexOf(wa), 1); ha.soltos.push({ id: d(wa.t.id), motivo: za, cota: ya }); V(ga, wa); }
});
na = ha.ligados[0];
var qa = j(ia.inst || {}), ra = c(qa.Prolongador, 0), sa = e(oa - pa + ra), ta = oa;
if (sa < -r) { ta = e(pa - ra); sa = 0; if (ta - oa > s.pisca) ha.avisos.push("o tubo está raso: a tampa fica " + n(ta - oa) + " cm acima do piso"); }
if (Math.abs(sa - ra) > r) {
qa.Prolongador = sa; var ua = ga.aval(ia.famId, ia.tipoId, qa), va = y(ua).filter(function (wa) { return wa.id === na.b.id; })[0];
if (!va || Math.abs((na.b.y - va.y) - (sa - ra)) > 1e-3) {
qa = j(ia.inst || {}); ta = e(pa); sa = ra; ha.avisos.push("este modelo não tem prolongador: a caixa inteira desceu " + n(oa - ta) + " cm. Use o tipo com as medidas da ficha");
}
}
ha.pose = { x: la.x, y: e(ta), z: la.z, rotY: 0, inst: qa }; ha.prolongador = sa; ha.fundo = e(pa + na.b.y);
if (sa > ra + 0.005) ha.textos.push("prolongador de " + n(sa) + " cm");
return null;
}
function V(ga, ha) { var ia = ga.G0[d(ha.t.id)]; if (!ia) return; ha.t.p1 = j(ia.p1); ha.t.p2 = j(ia.p2); delete ga.mudou[d(ha.t.id)]; }
function W(ga, ha, ia, ja, ka) {
var la = q()._int, ma = c(ka.yPiso, NaN); if (!isFinite(ma)) ma = la.tampaEm(ga.b, ja);
var na = ha.ligados.filter(function (xa) { return xa.k === "p2"; }), oa = ha.ligados.filter(function (xa) { return xa.k === "p1"; })[0];
if (oa && na.length) {
var pa = Math.min.apply(null, na.map(function (xa) { return xa.t.p2.y; }));
if (oa.t.p1.y > pa + r) { var qa = T(ga, ha, oa, pa, ka); if (qa) { if (oa.principal) return qa; ha.ligados.splice(ha.ligados.indexOf(oa), 1); ha.soltos.push({ id: d(oa.t.id), motivo: qa, cota: oa.y - pa }); V(ga, oa); } }
}
var ra = ha.ligados.map(function (xa) { return xa.t[xa.k].y; }), sa = { id: "__nova", peca: ia.peca, sistema: ha.sistema, x: ja.x, y: e(ma), z: ja.z };
ha.pose = { x: ja.x, y: e(ma), z: ja.z, rotY: 0 };
if (ia.peca === "caixa_inspecao") {
var ta = la.acertarCaixa(ga, sa, ia.tipoCaixa || (ha.sistema === "pluvial" ? "alvenaria" : ga.b.par.tipoCaixa || "tigre")); if (ta) { ha.peca = { prof: sa.prof, tipoCaixa: sa.tipoCaixa, tampa: sa.tampa }; ha.textos.push("profundidade de " + n(sa.prof) + " cm"); if (ta.naoTigre) ha.avisos.push("a caixa é a de alvenaria (" + ta.naoTigre + ")"); }
var ua = ha.ligados.filter(function (xa) { return xa.t[xa.k].y + c(xa.t.dn, 0) / 2000 > ma; })[0]; if (ua) ha.avisos.push("o tubo " + ua.t.id + " passa acima da tampa");
} else { var va = E(ia.peca), wa = ma - Math.min.apply(null, ra); if (va && wa > c(va.prof, 0)) ha.avisos.push("o tubo está " + n(wa) + " cm abaixo da grelha, e a caixa com prolongador chega a " + n(va.prof) + " cm"); }
ha.fundo = Math.min.apply(null, ra);
return null;
}
function X(ga, ha, ia, ja, ka) {
var la = ga.fundo, ma = [];
ga.ligados.forEach(function (sa) { var ta = m(ja, sa.t[p(sa.k)]), ua = sa.b ? sa.b.r : q().GEO.raioTigre; ma.push({ papel: sa.b ? sa.b.papel : (sa.k === "p2" ? "entrada" : "saida"), boca: sa.b ? sa.b.id : null, x: ja.x + ta.x * ua, y: la, z: ja.z + ta.z * ua, d: ta, ligado: d(sa.t.id) }); });
if (ha) ha.forEach(function (sa) { if (sa.opcional || ma.some(function (va) { return va.boca === sa.id; })) return; var ta = A(sa.ang, ia), ua = { x: Math.cos(ta), z: Math.sin(ta) }; ma.push({ papel: sa.papel, boca: sa.id, x: ja.x + ua.x * sa.r, y: la, z: ja.z + ua.z * sa.r, d: ua, ligado: null }); });
else if (!ma.some(function (sa) { return sa.papel === "saida"; })) { var na = ma[0].d; ma.push({ papel: "saida", boca: null, x: ja.x - na.x * q().GEO.raioTigre, y: la, z: ja.z - na.z * q().GEO.raioTigre, d: { x: -na.x, z: -na.z }, ligado: null }); }
ga.bocas = ma;
var oa = ga.ligados.filter(function (sa) { return sa.b && sa.b.papel === (sa.k === "p2" ? "saida" : "entrada") && Math.abs(c(sa.i0, 0)) > 1e-4; }), pa = oa[0];
if (pa) ga.avisos.push("o tubo " + pa.t.id + (pa.k === "p2" ? " desce para a caixa, e está na boca de saída" : " desce para fora da caixa, e está na boca de entrada"));
var qa = ga.ligados.filter(function (sa) { return sa.k === "p2"; }), ra = qa.filter(function (sa) { return sa.viz; })[0];
if (pa) ga.inverte = { ids: oa.map(function (sa) { return d(sa.t.id); }), trocar: false, texto: oa.length > 1 ? "Inverter os tubos " + oa.map(function (sa) { return sa.t.id; }).join(" e ") : "Inverter o tubo " + pa.t.id + ": ele vira a " + (pa.b.papel === "saida" ? "saída" : "entrada") };
if (ga.ligados.length > 1 && qa.length === ga.ligados.length) {
if (!pa) ga.avisos.push("os dois tubos descem para a caixa: falta a saída");
if (ra && !(pa && pa !== ra)) ga.inverte = { ids: [d(ra.t.id)], trocar: ka, texto: "Inverter o tubo " + ra.t.id + ": ele vira a saída" };
}
}
function Y(ga, ha, ia, ja, ka, la, ma, na) {
var oa = q()._int;
Object.keys(ha.kMudou).forEach(function (ua) { var va = ha.K[ua]; if (!va || va.peca !== "caixa_inspecao") return; var wa = c(va.prof, 0); if (oa.acertarCaixa(ha, va, va.tipoCaixa) && ha.kMudou[ua] !== 2) va.prof = Math.max(wa, va.prof); });
var pa = oa.emOps(ga, ha, {}); ia.ops = pa.ops; ia.mudados = pa.mudados;
var qa = na.id || ha.livreId(ja.tipo === "familia" ? "cxf" : "cxp"), ra;
if (ja.tipo === "familia") ra = { op: "familia", id: qa, famId: ja.famId, tipoId: ja.tipoId, x: ia.pose.x, y: ia.pose.y, z: ia.pose.z, rotY: ia.pose.rotY, inst: ia.pose.inst };
else { ra = { op: "peca", id: qa, peca: ja.peca, sistema: ia.sistema, x: ia.pose.x, y: ia.pose.y, z: ia.pose.z }; if (ja.dn) ra.dn = ja.dn; if (ja.nome) ra.nome = ja.nome; if (ia.peca) { ra.prof = ia.peca.prof; ra.tipoCaixa = ia.peca.tipoCaixa; if (ia.peca.tampa && ia.peca.tampa !== "pvc") ra.tampa = ia.peca.tampa; } }
ia.opCaixa = ra; ia.idCaixa = qa;
var sa = ia.ligados[0]; if (ka.tipo === "ponta" && sa) { var ta = sa.L - sa.L0; if (Math.abs(ta) > 0.005) ia.textos.unshift("o tubo " + sa.t.id + " " + (ta > 0 ? "esticou " : "encurtou ") + n(Math.abs(ta)) + " cm"); }
if (ia.partiu) ia.textos.unshift("o tubo " + ia.partiu + " foi dividido na caixa");
ia.ligados.slice(1).forEach(function (ua) { if (ua.viz) { var va = ua.L - ua.L0; ia.textos.push("o tubo " + ua.t.id + " foi ligado" + (Math.abs(va) > 0.005 ? " (" + (va > 0 ? "esticou " : "encurtou ") + n(Math.abs(va)) + " cm)" : "")); } });
ia.eixos = ia.ligados.map(function (ua) { return { id: d(ua.t.id), lado: e(M(ua.t, ma)) }; });
ia.texto = Z(ia, ja); delete ia.W;
}
function Z(ga, ha) {
var ia = x(ha), ja = [ia.charAt(0).toUpperCase() + ia.slice(1) + " ligada em " + ga.ligados.length + (ga.ligados.length === 1 ? " tubo" : " tubos")];
if (ga.modo === "esta" && ga.andou > s.noEixo && ga.desvio > s.noEixo) ja.push("andou " + n(ga.andou) + " cm para ficar no eixo do tubo " + ga.outroTubo);
ga.textos.forEach(function (ka) { ja.push(ka); }); return ja.join("; ");
}
function _(ga, ha) { var ia = {}; Object.keys(ga || {}).forEach(function (ja) { ia[ja] = ga[ja]; }); Object.keys(ha).forEach(function (ja) { ia[ja] = ha[ja]; }); return ia; }
function $(ga, ha, ia, ja) {
var ka = L(ga, ha, ia, _(ja, { modo: "esta" })), la, ma; if (!ka || !ka.ok) return { esta: { ok: false, motivo: ka ? ka.motivo : "nenhum tubo perto" }, outra: null, ficar: null, desvio: 0 };
if (!(ka.desvio > s.noEixo)) return { esta: { ok: true, proposta: ka }, outra: null, ficar: null, desvio: 0 };
la = L(ga, ha, ia, _(ja, { modo: "ficar" })); ma = aa(ga, ha, ia, ja, la);
return { desvio: ka.desvio, outroTubo: ka.outroTubo, outraCaixa: ka.outraCaixa, esta: ka.recusaEsta ? { ok: false, motivo: ka.recusaEsta } : { ok: true, proposta: ka }, outra: ma, ficar: la && la.ok ? { ok: true, proposta: la } : { ok: false, motivo: la ? la.motivo : "" } };
}
function aa(ga, ha, ia, ja, ka) {
if (!ka || !ka.ok) return { ok: false, motivo: "a caixa não liga onde foi posta" };
var la = i("BimInstArr", "./biminstarr.js"), ma = i("BimEdit", "./bimedit.js"), na = q(), oa = na._int; if (!la || !ma) return { ok: false, motivo: "o motor do arraste não está carregado" };
var pa = b(ga.estado.instalacoes.trechos).filter(function (Ha) { return d(Ha.id) === ka.outroTubo; })[0], qa = ka.outraCaixa, ra = oa.noEixo(pa, ka.C), sa = { x: ka.C.x - ra.x, y: 0, z: ka.C.z - ra.z }, ta = Math.hypot(sa.x, sa.z);
if (ta > s.alinha) return { ok: false, motivo: "a outra caixa teria de andar " + n(ta) + " cm" };
var ua = qa ? da(ga, qa.id) : da(ga, d(pa.id)); if (ua) return { ok: false, motivo: ua };
var va = null; try { va = la.arrastar(ga.estado, ga.avaliarFam, [d(pa.id)].concat(qa ? [qa.id] : []), sa, {}); } catch (Ha) { va = { ok: false, erro: "não consegui mover a outra caixa" }; }
if (!va || !va.ok) return { ok: false, motivo: (va && (va.erro || (b(va.conflitos)[0] || {}).texto)) || "a rede da outra caixa não acompanha" };
if (b(va.trocas).length || b(va.quebras).length || b(va.curtos).length || b(va.pontes).length) return { ok: false, motivo: "um tubo ligado na outra caixa teria de girar ou sair do lugar" };
var wa = ma.aplicar(b(ga.ops).concat([{ op: "lote", id: "previa-outra", ops: va.ops }])), xa = ba(ga.estado, wa, va.ops); if (xa) return { ok: false, motivo: "o tubo " + xa + ", ligado na outra caixa, sairia da direção dele" };
var ya = { estado: wa, avaliarFam: ga.avaliarFam, ops: b(ga.ops).concat([{ op: "lote", id: "previa-outra", ops: va.ops }]) };
if (qa) {
var za = oa.oficina(ya, { parametros: ja && ja.parametros }), Aa = za.b.caixas.filter(function (Ha) { return Ha.id === qa.id; })[0], Ba = Aa ? oa.semLugar(za, Aa, qa.id, "tigre") : null, Ca = oa.oficina(ga, { parametros: ja && ja.parametros }), Da = Ca.b.caixas.filter(function (Ha) { return Ha.id === qa.id; })[0], Ea = Da ? oa.semLugar(Ca, Da, qa.id, "tigre") : null;
if (Ba && !Ea) return { ok: false, motivo: "a outra caixa não cabe no lugar novo: " + Ba.motivo };
if (Da && Aa) { var Fa = H(Ca, Da, Aa); if (Fa) return { ok: false, motivo: "a parede " + Fa.id + " fica no caminho da outra caixa" }; }
}
var Ga = L(ya, ha, ia, _(ja, { modo: "ficar" })); if (!Ga || !Ga.ok) return { ok: false, motivo: Ga ? Ga.motivo : "a caixa nova não liga com a outra no lugar novo" };
if (!Ga.ligados.some(function (Ha) { return d(Ha.t.id) === ka.outroTubo; })) return { ok: false, motivo: (Ga.soltos[0] || {}).motivo || "o tubo não chega na boca" };
Ga.ops = ca(va.ops, Ga.ops); Ga.modo = "outra"; Ga.desvio = ka.desvio; Ga.outroTubo = ka.outroTubo; Ga.outraCaixa = qa;
Ga.textos.unshift((qa ? "a caixa " + qa.nome + " andou " : "o tubo " + pa.id + " andou ") + n(ta) + " cm"); Ga.texto = Z(Ga, ha);
return { ok: true, proposta: Ga };
}
function ba(ga, ha, ia) {
var ja = {}, ka = null; b(ga.instalacoes.trechos).forEach(function (la) { ja[d(la.id)] = la; });
b(ha.instalacoes.trechos).forEach(function (la) { var ma = ja[d(la.id)]; if (ka || !ma || k(ma.p1, ma.p2) < 0.05 || k(la.p1, la.p2) < 0.05) return; var na = z(B(m(ma.p1, ma.p2)), B(m(la.p1, la.p2))); if (na > 0.3) ka = d(la.id); });
return ka;
}
function ca(ga, ha) {
var ia = {}; ha.forEach(function (ja) { if (ja.op === "trecho") ia[d(ja.id)] = 1; }); return ga.filter(function (ja) { return !(ja.op === "trecho" && ia[d(ja.id)]); }).concat(ha);
}
function da(ga, ha) {
var ia = b(ga.estado.familias).concat(b(ga.estado.instalacoes && ga.estado.instalacoes.pecas), b(ga.estado.instalacoes && ga.estado.instalacoes.trechos)).filter(function (ja) { return d(ja.id) === ha; })[0];
return ia && ia.fixo ? "a peça " + (ia.nome || ha) + " está fixada (Desafixar solta a peça)" : null;
}
function ea(ga, ha, ia) {
ia = ia || {}; ha = d(ha).replace(/^edit:/, ""); var ja = i("BimEdit", "./bimedit.js"), ka = b(ga.estado.familias).filter(function (sa) { return d(sa.id) === ha; })[0], la = b(ga.estado.instalacoes && ga.estado.instalacoes.pecas).filter(function (sa) { return d(sa.id) === ha; })[0];
var ma = ka ? { tipo: "familia", famId: ka.famId, tipoId: ka.tipoId, inst: ka.inst || {} } : la ? { tipo: "peca", peca: la.peca, sistema: la.sistema, tipoCaixa: la.tipoCaixa, dn: la.dn, nome: la.nome } : null; if (!ma || !w(ma)) return { ok: false, motivo: "Selecione uma caixa de inspeção, de gordura, sifonada ou de areia." };
var na = ka || la, oa = da(ga, ha);
var pa = b(ga.ops).concat([{ op: "fixar", ids: [ha], fixo: false }, { op: "apagar", id: ha }]), qa = { estado: ja.aplicar(pa), avaliarFam: ga.avaliarFam, ops: pa };
var ra = $(qa, ma, { x: c(na.x, 0), z: c(na.z, 0) }, _(ia, { yPiso: c(na.y, 0), id: ha })); if (!ra.esta.ok && !ra.outra) return { ok: false, motivo: "Não achei tubo ligado nesta caixa: " + ra.esta.motivo };
if (!(ra.desvio > s.noEixo)) return { ok: false, motivo: "Os tubos já passam pelo eixo desta caixa." };
if (oa) ra.esta = { ok: false, motivo: oa };
["esta", "outra", "ficar"].forEach(function (sa) {
var ta = ra[sa] && ra[sa].proposta; if (!ta) return; var ua = ta.opCaixa, va = [];
if (Math.abs(ua.x - c(na.x, 0)) > r || Math.abs(ua.z - c(na.z, 0)) > r) va.push({ op: "mover", id: ha, cx: ua.x, cz: ua.z });
if (ka) { var wa = {}; if (c((ua.inst || {}).Prolongador, 0) !== c((ka.inst || {}).Prolongador, 0)) wa.Prolongador = c((ua.inst || {}).Prolongador, 0); var xa = { op: "instancia", id: ha, rotY: ua.rotY }; if (Object.keys(wa).length) xa.inst = wa; va.push(xa); if (Math.abs(ua.y - c(ka.y, 0)) > r) va.push({ op: "elevar", ids: [ha], dy: e(ua.y - c(ka.y, 0)) }); }
else { var ya = { op: "instAlterar", id: ha }; if (ua.prof != null) ya.prof = ua.prof; if (ua.tipoCaixa) ya.tipoCaixa = ua.tipoCaixa; va.push(ya); }
ta.opCaixa = null; ta.ops = ta.ops.concat(va);
});
return { ok: true, alternativas: ra, item: ma };
}
var fa = { VERSAO: 1, GEO: s, aceita: w, nome: x, propor: L, alternativas: $, alinhar: ea, _int: { alvoDe: F, vizinhos: G, levar: I, bocasDaFam: y, solta: C, travada: da, virou: ba, furaParede: H } };
a.HidLigaCaixa = fa;
if (typeof module !== "undefined" && module.exports) module.exports = fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
