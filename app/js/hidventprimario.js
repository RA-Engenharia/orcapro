/*RA:883f3eb8a5eb19dcfea94905515295be:4382021729a8526df53f52db5884491f*/
(function (a) {
"use strict";
function b(q, r) { if (a[q]) return a[q]; if (typeof require === "function") { try { return require(r); } catch (s) {} } return null; }
function c(q) { return Array.isArray(q) ? q : []; }
function d(q, r) { var s = Number(q); return isFinite(s) ? s : r; }
function e(q) { return Math.round(q * 10000) / 10000; }
function f(q) { return (Math.round(q * 100) / 100).toFixed(2).replace(".", ","); }
var g = { afastamentoAgua: 0.10, encostoFachada: 0.02, passoBusca: 0.15, tentativas: 200, alturaSaida: 3.50, alcanceContorno: 200, frenteVao: 2, livreOutraVent: 0.03, entreTes: 0.30 };
function h() {
var q = b("HidNormas", "./hidnormas.js"); if (!q || !q.consulta) return null;
try { var r = q.consulta("es8160.ventilacao_regras", { parametro: "ventilador_predio_terreo_dn" }, "valor"); return r && r.ok ? d(r.valor, null) : null; } catch (s) { return null; }
}
function i(q, r) { var s = q.x - r.x, t = q.z - r.z; return Math.sqrt(s * s + t * t); }
function j(q, r, s, t) {
var u = b("HidRota", "./hidrota.js");
if (u && u._int && u._int.segSeg3) return u._int.segSeg3(q, r, s, t);
var v = Infinity, w = 40;
for (var x = 0; x <= w; x++) for (var y = 0; y <= w; y++) {
var z = x / w, A = y / w, B = { x: q.x + (r.x - q.x) * z, y: q.y + (r.y - q.y) * z, z: q.z + (r.z - q.z) * z }, C = { x: s.x + (t.x - s.x) * A, y: s.y + (t.y - s.y) * A, z: s.z + (t.z - s.z) * A };
var D = Math.sqrt((B.x - C.x) * (B.x - C.x) + (B.y - C.y) * (B.y - C.y) + (B.z - C.z) * (B.z - C.z)); if (D < v) v = D;
}
return v;
}
function k(q, r) {
return q.some(function (s) {
var t = s.caixa || s; if (!t || t.cx == null) return false;
var u = d(t.rotY, 0), v = Math.cos(u), w = -Math.sin(u), x = r.x - t.cx, y = r.z - t.cz, z = x * v + y * w, A = -x * w + y * v;
return Math.abs(z) <= d(t.comprimento, 0) / 2 && Math.abs(A) <= d(t.espessura, 0) / 2;
});
}
function l(q) {
if (!q || ![q.cx, q.cy, q.cz, q.comprimento, q.altura, q.espessura].every(function (s) { return isFinite(+s); })) return null;
var r = d(q.rotY, 0);
return { id: q.id, tipo: q.tipo, cx: +q.cx, cz: +q.cz, ux: Math.cos(r), uz: -Math.sin(r), hl: +q.comprimento / 2, hw: +q.espessura / 2, y0: +q.cy - +q.altura / 2, y1: +q.cy + +q.altura / 2 };
}
function m(q, r, s, t, u) {
var v = [[1, 0], [0, 1], [-1, 0], [0, -1]];
var w = v.map(function (y) {
var z = { x: r.x + y[0] * s, y: r.y, z: r.z + y[1] * s };
return !q.some(function (A) { var B = {}; for (var C in A) B[C] = A[C]; B.y0 = -1e9; B.y1 = 1e9; return t(B, r, z, 0); });
});
var x = w.some(function (y, z) { return y && w[(z + 1) % 4]; });
if (!x) return false;
return !c(u).some(function (y) { var z = r.x - y.cx, A = r.z - y.cz; return Math.abs(z * y.ux + A * y.uz) <= y.hl && Math.abs(-z * y.uz + A * y.ux) <= y.hw; });
}
function n(q) {
q = q || {};
var r = q.estado, s = b("BimInst", "./biminst.js"), t = b("HidTracoInv", "./hidtracoinv.js"), u = { ok: false, ops: [], texto: "", pendencia: null, avisos: [] };
if (!r || !s || !s.cortaVolume || !t) { u.pendencia = "ventilador primário: motores não carregados"; return u; }
var v = h(); if (v == null) { u.pendencia = "ventilador primário: a regra do DN não foi lida no HidNormas"; return u; }
var w = c(r.instalacoes && r.instalacoes.trechos), x = s.TOL || 0.02;
var y = w.filter(function (pa) { return pa.ventPrimario || /^vprim-/.test(String(pa.id)); });
var z = y.concat(c(q.anteriores).filter(function (pa) { return pa && pa.p1 && !y.some(function (qa) { return String(qa.id) === String(pa.id); }); }));
var A = w.filter(function (pa) { return y.indexOf(pa) < 0; });
if (A.some(function (pa) { return pa.sistema === "ventilacao" && d(pa.dn, 0) >= v && t.ligadoAoEsgoto(r, pa); })) {
y.forEach(function (pa) { D(pa); });
u.ok = true; u.jaExiste = true; return u;
}
var B = {}; Object.keys(r).forEach(function (pa) { B[pa] = r[pa]; }); B.instalacoes = { trechos: A, pecas: c(r.instalacoes && r.instalacoes.pecas) };
var C = t.ventiladorTerreo ? t.ventiladorTerreo(B) : null;
if (C) {
y.forEach(function (pa) { D(pa); });
u.ok = true; u.jaExiste = true; u.trecho = C.id;
u.texto = "Ventilação da casa: o tubo DN " + C.dn + " que sobe até " + f(C.topo) + " m já está ligado ao esgoto e passa da cobertura. A NBR 8160 (4.3.11) pede pelo menos um, então não foi posto outro tubo na fachada.";
return u;
}
function D(pa) { u.ops.push({ op: "apagar", id: pa.id }); c(r.instalacoes && r.instalacoes.pecas).forEach(function (qa) { if (String(qa.id) === String(pa.id) + "-terminal") u.ops.push({ op: "apagar", id: qa.id }); }); }
var E = c(r.caixas).map(l).filter(Boolean), F = E.filter(function (pa) { return pa.tipo === "parede"; });
var G = E.filter(function (pa) { return pa.tipo === "laje"; });
var H = s.volumesFamilias ? s.volumesFamilias(r, q.avaliarFam) : [];
var I = H.filter(function (pa) { return /caixa-dagua|reservatorio/.test(String(pa.famId)); });
var J = c(r.instalacoes && r.instalacoes.pecas).filter(function (pa) { return !y.some(function (qa) { return String(pa.id) === String(qa.id) + "-terminal"; }); });
var K = A.filter(function (pa) { return pa.sistema === "esgoto" && !pa.vertical && d(pa.dn, 0) >= v && pa.p1 && pa.p2; });
var L = A.filter(function (pa) { return pa.p1 && pa.p2 && pa.sistema !== "esgoto" && pa.sistema !== "ventilacao"; });
var M = d(q.parametros && q.parametros.alturaSaidaVentilacao, g.alturaSaida);
var N = Math.max.apply(null, [M].concat(J.filter(function (pa) { return pa.peca === "terminal_ventilacao"; }).map(function (pa) { return d(pa.y, 0); })));
var O = b("HidAmbiente", "./hidambiente.js"), P = b("HidNormas", "./hidnormas.js"), Q = null;
try {
var R = { terminal: function (pa, qa) { var ra = P && P.consulta ? P.consulta("es8160.terminal_ventilacao", { parametro: pa }, "valor", qa) : null; return ra && ra.ok ? d(ra.valor, null) : null; } };
Q = O && O._int && O._int.topoVentilacao ? O._int.topoVentilacao(r, 0, { y: N, origem: "saída da ventilação a " + f(N) + " m" }, R) : null;
} catch (pa) { Q = null; }
if (Q && isFinite(Q.y) && Q.y > N) N = Q.y;
var S = b("HidRota", "./hidrota.js"), T = []; try { T = c(S && S.obstaculosDoBim(r, q.avaliarFam).aberturas).filter(function (pa) { return pa && pa.p1 && pa.p2 && !pa.hidrometro; }); } catch (pa) { T = []; }
var U = v / 2000, V = g.alcanceContorno;
function W(pa, qa) {
var ra = { x: qa.x, y: e(N), z: qa.z }, sa = { x: qa.x, y: e(qa.y + U), z: qa.z };
if (k(F.map(function (za) { return { cx: za.cx, cz: za.cz, comprimento: za.hl * 2, espessura: za.hw * 2, rotY: Math.atan2(-za.uz, za.ux) }; }), qa)) return { motivo: "dentro da parede" };
if (F.length && !m(F, qa, V, s.cortaVolume, G)) return { motivo: "dentro do contorno da edificação" };
var ta = E.filter(function (za) { return s.cortaVolume(za, sa, ra, -U); })[0];
if (ta) return { motivo: "a vertical cruza " + (ta.tipo || "um elemento") + " " + ta.id };
var ua = H.filter(function (za) { return s.cortaVolume(za, sa, ra, -(U + g.afastamentoAgua)); })[0];
if (ua) return { motivo: "a vertical passa a menos de " + f(g.afastamentoAgua * 100) + " cm da família " + ua.id };
var va = Math.min.apply(null, [Infinity].concat(L.map(function (za) { return j(qa, ra, za.p1, za.p2) - U - d(za.dn, 20) / 2000; })));
if (va < g.afastamentoAgua) return { motivo: "a " + f(va * 100) + " cm de outro tubo (água, pluvial ou gás)" };
var wa = Math.min.apply(null, [Infinity].concat(J.map(function (za) {
var Aa = s.PECAS && s.PECAS[za.peca], Ba = Aa && isFinite(+Aa.r) ? +Aa.r : d(za.dn, 0) / 2000, Ca = { x: d(za.x, 0), y: d(za.y, 0), z: d(za.z, 0) };
if (Ca.y > ra.y + g.afastamentoAgua || Ca.y < qa.y - g.afastamentoAgua - Ba) return Infinity;
var Da = i(Ca, pa.p2) <= Ba + x;
if (Da && i(qa, pa.p2) <= 3 * x) return Infinity;
return i(Ca, qa) - U - Ba + (Da ? g.afastamentoAgua : 0);
})));
if (wa < g.afastamentoAgua) return { motivo: "a " + f(wa * 100) + " cm de uma peça" };
var xa = Math.min.apply(null, [Infinity].concat(F.map(function (za) { var Aa = qa.x - za.cx, Ba = qa.z - za.cz, Ca = Math.abs(Aa * za.ux + Ba * za.uz) - za.hl, Da = Math.abs(-Aa * za.uz + Ba * za.ux) - za.hw; return Math.sqrt(Math.pow(Math.max(Ca, 0), 2) + Math.pow(Math.max(Da, 0), 2)); })));
var ya = T.filter(function (za) {
var Aa = za.p2.x - za.p1.x, Ba = za.p2.z - za.p1.z, Ca = Math.sqrt(Aa * Aa + Ba * Ba); if (!(Ca > 0) || za.y1 <= qa.y || za.y0 >= ra.y) return false;
var Da = ((qa.x - za.p1.x) * Aa + (qa.z - za.p1.z) * Ba) / Ca, Ea = Math.abs((qa.z - za.p1.z) * Aa - (qa.x - za.p1.x) * Ba) / Ca;
return Da > -U && Da < Ca + U && Ea <= g.frenteVao;
})[0];
return { ok: true, frente: ya ? ya.id : null, t: pa, P: qa, topo: ra, folga: Math.min(va, wa), encosto: xa };
}
function X(pa, qa) { var ra = i(pa.p1, pa.p2); return { x: e(pa.p1.x + (pa.p2.x - pa.p1.x) * qa / ra), z: e(pa.p1.z + (pa.p2.z - pa.p1.z) * qa / ra), y: e(pa.p1.y + (pa.p2.y - pa.p1.y) * qa / ra) }; }
var Y = null;
z.some(function (pa) {
if (pa.sistema !== "ventilacao" || !pa.p1) return false;
var qa = K.filter(function (sa) { var ta = i(sa.p1, sa.p2); if (!(ta > 0)) return false; var ua = ((pa.p1.x - sa.p1.x) * (sa.p2.x - sa.p1.x) + (pa.p1.z - sa.p1.z) * (sa.p2.z - sa.p1.z)) / ta; if (ua <= x || ua >= ta - x) return false; var va = X(sa, ua); return i(va, pa.p1) <= x && Math.abs(va.y - pa.p1.y) <= x; })[0];
if (!qa) return false;
var ra = W(qa, { x: pa.p1.x, y: pa.p1.y, z: pa.p1.z }); if (!ra.ok || ra.frente || !$(ra)) return false;
Y = { velho: pa, a: ra }; return true;
});
var Z = b("HidEncaixe", "./hidencaixe.js"), _ = b("HidGeo", "./biminstgeo.js");
function $(pa) {
if (!Z || !Z.passantes || !_ || i(pa.P, pa.t.p2) <= 3 * x) return true;
if (A.some(function (ua) {
if (ua.sistema !== "ventilacao" || !ua.p1 || !ua.p2) return false;
if (String(ua.tomada) === String(pa.t.id) && Math.min(i(ua.p1, pa.P), i(ua.p2, pa.P)) < g.entreTes) return true;
return j(pa.P, pa.topo, ua.p1, ua.p2) < U + d(ua.dn, 0) / 2000 + g.livreOutraVent;
})) return false;
function qa(ua, va) { return [va.p1, va.p2].some(function (wa) { return i(ua, wa) <= x && Math.abs(d(ua.y, 0) - d(wa.y, 0)) <= x; }); }
function ra(ua) { var va = {}; Object.keys(ua).forEach(function (wa) { va[wa] = ua[wa]; }); va.op = "trecho"; return va; }
var sa = A.filter(function (ua) { return ua === pa.t || ((ua.sistema === "esgoto" || ua.sistema === "ventilacao") && ua.p1 && ua.p2 && (qa(pa.t.p1, ua) || qa(pa.t.p2, ua) || String(ua.tomada) === String(pa.t.id))); }).map(ra);
sa.push({ op: "trecho", id: "vprim-teste", sistema: "ventilacao", material: "pvc_esgoto", dn: v, p1: pa.P, p2: pa.topo, tomada: pa.t.id, continua: "p1" });
var ta = null; try { ta = Z.passantes(sa, { BimInst: s, HidGeo: _, avaliarFam: q.avaliarFam }); } catch (ua) { ta = null; }
return !ta || !ta.some(function (ua) { return ua.trecho === String(pa.t.id) && Math.hypot(ua.no.x - pa.P.x, ua.no.z - pa.P.z) <= x && ua.folga < -1e-6; });
}
var aa = null, ba = {}, ca = 0, da = [];
if (Y) aa = Y.a;
else K.forEach(function (pa) {
var qa = i(pa.p1, pa.p2); if (!(qa > 0)) return;
var ra = 0;
J.forEach(function (va) { var wa = s.PECAS && s.PECAS[va.peca], xa = wa && isFinite(+wa.r) ? +wa.r : 0; if (i({ x: d(va.x, 0), z: d(va.z, 0) }, pa.p2) <= xa + x && xa > ra) ra = xa; });
var sa = [];
if (ra > 0) sa.push(qa - ra - U - g.encostoFachada);
if (ra > 0) sa.push(qa - 2 * x);
for (var ta = qa - U - g.encostoFachada, ua = 0; ta > U && ua < g.tentativas; ta -= g.passoBusca, ua++) sa.push(ta);
sa.forEach(function (va) {
if (!(va > U) || va > qa) return;
var wa = pa.esperaOriginal || (q.esperas && q.esperas[String(pa.id)]);
if (wa && wa.p1 && wa.p2 && va <= Math.max(i(pa.p1, wa.p1), i(pa.p1, wa.p2)) + U + x) return;
ca++;
var xa = W(pa, X(pa, va));
if (!xa.ok) { ba[xa.motivo.replace(/[\d,]+ cm/, "").replace(/ \S+$/, "")] = xa.motivo; return; }
da.push(xa);
});
});
function ea(pa) {
var qa = null;
pa.forEach(function (ra) {
if (qa && !!ra.frente !== !!qa.frente) { if (!ra.frente) qa = ra; return; }
if (!qa || ra.encosto < qa.encosto - x || (Math.abs(ra.encosto - qa.encosto) <= x && ra.folga > qa.folga)) qa = ra;
});
return qa;
}
if (!Y && da.length) {
var fa = da.slice(), ga;
while (!aa && (ga = ea(fa))) { if ($(ga)) aa = ga; else fa.splice(fa.indexOf(ga), 1); }
if (aa && aa.frente) { var ha = ea(da); if (!ha.frente) aa = ha; }
if (!aa) aa = ea(da);
if (!$(aa)) aa.aperto = true;
}
if (!aa) {
y.forEach(D);
var ia = Object.keys(ba).map(function (pa) { return ba[pa]; });
u.pendencia = !K.length ? "ventilador primário DN " + v + ": não há subcoletor DN " + v + " para ligar o tubo ventilador (NBR 8160 4.3.11)"
: "ventilador primário DN " + v + ": nenhum dos " + ca + " lugares sobre os subcoletores serve (" + ia.slice(0, 4).join("; ") + ") — afaste a tubulação ou desenhe a linha da rede por fora";
return u;
}
var ja = Y ? Y.velho.id : "vprim-" + aa.t.id;
if (!Y) y.forEach(D);
var ka = i(aa.P, aa.t.p2) <= 3 * x;
var la = !Y || y.indexOf(Y.velho) < 0 || String(Y.velho.tomada) !== String(aa.t.id) || Math.abs(d(Y.velho.p2.y, 0) - aa.topo.y) > x;
if (la) u.ops.push({ op: "trecho", id: ja, sistema: "ventilacao", material: "pvc_esgoto", dn: v, p1: aa.P, p2: aa.topo, aplicacao: "prumada", tag: "TVP", nome: "Tubo ventilador primário DN " + v, ventPrimario: true, vertical: true, tomada: aa.t.id, continua: "p1" });
["amb", "kit", "predio"].forEach(function (pa) { if (aa.t[pa] != null) u.ops.forEach(function (qa) { if (qa.op !== "apagar") qa[pa] = aa.t[pa]; }); });
var ma = s.PECAS && s.PECAS.terminal_ventilacao, na = J.concat(c(r.instalacoes && r.instalacoes.pecas)).some(function (pa) { return String(pa.id) === ja + "-terminal"; });
if (ma && c(ma.dns).indexOf(String(v)) >= 0 && (la || !na)) u.ops.push({ op: "peca", id: ja + "-terminal", peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(v), x: aa.topo.x, y: aa.topo.y, z: aa.topo.z, tag: "TVP", amb: aa.t.amb, kit: aa.t.kit, predio: aa.t.predio });
u.ok = true; u.mantido = !!Y;
u.texto = "TVP — tubo ventilador primário DN " + v + " (NBR 8160 4.3.11; DN pela prática da RA): " + (Y ? "mantido no lugar anterior, " : "") + (ka ? "nasce na caixa de inspeção, na boca do subcoletor DN " + d(aa.t.dn, v) + ", em (" : "nasce no subcoletor DN " + d(aa.t.dn, v) + " do lado de fora em (") + f(aa.P.x) + "; " + f(aa.P.z) + "), sobe encostado à fachada até o terminal a " + f(aa.topo.y) + " m; " + f(aa.folga * 100) + " cm livres da água e das peças. " + (Q ? "Terminal a " + f(N) + " m: " + Q.origem + "." : "Terminal na saída da ventilação; a altura acima da cobertura não foi conferida.");
var oa = [];
if (aa.aperto) oa.push("TVP: o tê do tubo ventilador não cabe entre as conexões do subcoletor " + aa.t.id + " em nenhum lugar livre — alongue o subcoletor ou afaste a caixa de inspeção");
if (aa.frente) oa.push("TVP: o tubo sobe na frente da janela ou porta " + aa.frente + ", porque nenhum outro ponto do subcoletor serve — mude a saída do esgoto de lugar ou confirme");
if (!Q) oa.push("TVP: não consegui conferir a altura do terminal acima da cobertura (NBR 8160 4.3.6) — confira à mão");
else if (Q.pend) oa.push("TVP: " + Q.pend.motivo);
I.forEach(function (pa) { if (aa.topo.y < pa.y1 - x) oa.push("TVP: o terminal (" + f(aa.topo.y) + " m) fica abaixo do topo da caixa d'água " + pa.id + " (" + f(pa.y1) + " m) — suba o terminal acima dela ou confirme o afastamento"); });
u.pendencia = oa.length ? oa.join(" · ") : null;
u.trecho = ja; u.posicao = { x: aa.P.x, z: aa.P.z };
return u;
}
function o(q) {
var r = b("HidKit", "./hidkit.js"), s = b("BimEdit", "./bimedit.js"), t = { ops: [], texto: null, pendencia: null };
if (!r || !s || !q) return t;
var u = r.achatar(c(q.ops)), v = r.achatar(c(q.novas)), w = {}, x = false;
u.forEach(function (F) { if (!F || F.id == null) return; if (F.op === "apagar") delete w[String(F.id)]; else if (F.ambParte === "ventilacao_primaria") w[String(F.id)] = 1; });
v.forEach(function (F) { if (F && F.op === "apagar" && w[String(F.id)]) x = true; });
if (!x) return t;
var y = c(q.ops).concat([{ op: "lote", id: "previa-religar-vp", ops: c(q.novas) }]), z = r.achatar(y), A = {}, B = {};
z.forEach(function (F) { if (F && F.op === "trecho" && F.id != null) { B[String(F.id)] = F; if (F.esperaOriginal) A[String(F.id)] = F.esperaOriginal; else delete A[String(F.id)]; } });
var C = n({ estado: s.aplicar(y), avaliarFam: q.avaliarFam, parametros: q.parametros || {}, esperas: A });
if (C.ok) {
var D = C.ops.filter(function (F) { return F.op === "trecho" && F.id === C.trecho; })[0], E = D && D.tomada != null ? B[String(D.tomada)] : null;
C.ops.forEach(function (F) { if (E && E.amb != null && F.op !== "apagar") { F.amb = E.amb; F.ambParte = "ventilacao_primaria"; } });
}
t.ops = c(C.ops); t.texto = C.texto || null; t.pendencia = C.pendencia || null;
return t;
}
var p = { propor: n, refazer: o, GEO: g, _int: { dentroParede: k, distSegSeg: j, foraDoContorno: m, volCaixa: l } };
a.HidVentPrimario = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
