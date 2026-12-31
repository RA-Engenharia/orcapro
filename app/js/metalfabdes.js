/*RA:366430c83a694a971c24dba85c1ca8a1:a30ffe01c1ac4bbff48ca5237477d3f8*/
(function (a) {
"use strict";
function b(S, T) {
if (a[S]) return a[S];
if (typeof require === "function") { try { return require(T); } catch (U) {} }
return null;
}
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("BimMetalFab", "./metalfab.js"); }
function f() { return b("BimMetal", "./metalpeca.js"); }
function g() { return b("BimMetalNorma", "./metalnorma.js"); }
function h() { return b("BimMetalPlanif", "./metalplanif.js"); }
function i() { return b("SvgPdf", "./svgpdf.js"); }
function j(S, T) { if (S == null || S === "") return T; var U = Number(S); return isFinite(U) ? U : T; }
function k(S) { return Array.isArray(S) ? S : []; }
function l(S) { return S == null ? "" : String(S); }
function m(S) { return l(S).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function n(S, T) {
T = T == null ? 2 : T; var U = (Math.round(j(S, 0) * Math.pow(10, T)) / Math.pow(10, T)).toFixed(T), V = U.charAt(0) === "-"; if (V) U = U.slice(1);
var W = U.split("."); return (V && !/^0(\.0*)?$/.test(U) ? "-" : "") + W[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (W[1] ? "," + W[1] : "");
}
function o(S) { return String(Math.round(j(S, 0))); }
function p(S) { return ("0" + S).slice(-2); }
function q(S) { return String(Math.round(S * 1000) / 1000); }
var r = [1, 2, 5, 10, 15, 20, 25, 50, 75, 100, 125, 150, 200, 250, 500];
function s(S, T) {
for (var U = 0; U < r.length; U++) { var V = r[U], W = true; for (var X = 0; X < S.length; X++) if (S[X] / V > T[X]) W = false; if (W) return V; }
return r[r.length - 1];
}
var t = { v: "ALMA", o: "MESA SUPERIOR", u: "MESA INFERIOR", h: "FACE h" };
function u(S, T) { if (S.perfil && S.perfil.forma === "L") return T === "v" ? "ABA v" : "ABA u"; if (S.perfil && (S.perfil.forma === "tubo-ret")) return "FACE " + T; return t[T] || ("FACE " + T); }
function v(S, T, U) { var V = c(), W = V && V.espChapa ? V.espChapa(S) : n(S, 1); return "# " + W + (T != null ? " x " + o(T) : "") + (U != null ? " x " + o(U) : ""); }
function w(S) {
var T = l(S), U = /^(W|HP|C|S|M)(\d+)X(\d+(?:\.\d+)?)$/i.exec(T);
if (U) return U[1].toUpperCase() + " " + U[2] + " x " + n(+U[3], 1);
var V = /^L(\d+(?:\.\d+)?)X(\d+(?:\.\d+)?)X(\d+(?:\.\d+)?)$/i.exec(T); if (V) return "L " + V[1] + " x " + V[2] + " x " + V[3].replace(".", ",");
var W = /^BR ([0-9./]+)"? \(D ([0-9]+,[0-9]+) mm\)/i.exec(T); if (W) return "BR " + W[1] + "\" Ø" + W[2];
return T;
}
function x(S, T) {
T = T || {};
var U = c(), V = d(), W = [];
if (!U || !U.Desenho || !V || !V.carimboRA) return { ok: false, folhas: [], avisos: ["Os motores de desenho (js/acopranchas.js, js/prancha.js) não carregaram."] };
var X = U.estilo(T.padrao), Y = V.FORMATOS && V.FORMATOS[T.formato] ? T.formato : "A3", Z = V.geometria(Y, "paisagem", "RA");
var _ = S.map(function (ia) {
var ja = new U.Desenho(X, T.depurar ? [] : null), ka = {};
try { ka = ia.desenhar(ja, Z, X) || {}; } catch (la) { W.push((ia.titulo || ia.id) + ": " + (la && la.message ? la.message : la)); ja.texto(Z.area.x + 10, Z.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", X.T.titulo, { cor: U.VERMELHO }); }
return { def: ia, D: ja, escala: ka.escala || "INDICADA" };
});
var $ = l(T.codigo).trim() || "FAB-MET", aa = (l(T.revisao).trim() || "R00").toUpperCase(), ba = l(T.data).trim() || y();
var ca = T.empresa, da = ca && typeof ca === "object" ? ca : null, ea = aa.replace(/^R/i, "") || "00";
var fa = V.normalizar({ id: "metalfab", nome: "Fabricação - estrutura metálica", formato: Y, orientacao: "paisagem", origem: "metalica",
carimbo: { modelo: "RA", empresa: da ? "" : l(ca), responsavel: l(T.responsavel), registro: l(T.registro), titulo: l(T.tituloProfissional), obra: l(T.obra),
proprietario: l(T.proprietario), contratante: l(T.contratante), local: l(T.local), codigo: $, data: ba,
revisoes: [[ea, l(T.descricaoRevisao) || "EMISSÃO INICIAL - FABRICAÇÃO", ba]] },
folhas: _.map(function (ia, ja) { return { id: ia.def.id, n: ja + 1, conteudo: ia.def.titulo, escala: ia.escala, numero: $ + " " + aa }; }) });
var ga = _.length;
var ha = _.map(function (ia, ja) {
var ka = ia.D, la = Z.papel.w, ma = Z.papel.h, na = Z.moldura, oa = new U.Desenho(X, null);
oa.ret(na.x, na.y, na.w, na.h, "MET-MOLDURA");
oa.linha(Z.coluna.x, na.y, Z.coluna.x, Z.carimbo.y, "MET-MOLDURA");
U.carimbo(oa, fa, fa.folhas[ja], Z, da, T.logo || null, p(ja + 1) + "/" + p(ga));
var pa = $ + "-" + p(ja + 1);
var qa = '<svg xmlns="http://www.w3.org/2000/svg" width="' + q(la) + 'mm" height="' + q(ma) + 'mm" viewBox="0 0 ' + q(la) + " " + q(ma) + '" font-family="' + U.FONTE + '" data-folha="' + m(ia.def.id) + '" data-numero="' + m(pa) + '">' +
"<title>" + m(pa + " - " + ia.def.titulo + " - " + aa) + "</title>" + '<rect x="0" y="0" width="' + q(la) + '" height="' + q(ma) + '" fill="#fff"/>' +
'<g data-corpo="1">' + ka.svg() + "</g>" + oa.svg() + "</svg>";
var ra = { id: ia.def.id, marca: ia.def.marca || "", numero: pa, titulo: ia.def.titulo, formato: Y, escala: ia.escala, svg: qa };
if (T.depurar) ra.caixasTexto = ka.caixas;
return ra;
});
ha.forEach(function (ia) { if (/NaN|undefined/.test(ia.svg)) W.push("Folha " + ia.numero + ": valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: ha, avisos: W, geo: Z, estilo: X };
}
function y() { var S = new Date(); return p(S.getDate()) + "/" + p(S.getMonth() + 1) + "/" + S.getFullYear(); }
function z(S, T) { this.D = S; this.x = T.coluna.x + 3; this.w = T.coluna.w - 6; this.y = T.coluna.y + 4; this.yMax = T.carimbo.y - 3; }
z.prototype.titulo = function (S) { var T = this.D.E.T; this.D.texto(this.x, this.y + T.tabelaCab * 0.76, S, T.tabelaCab, { peso: 0.12 }); this.y += T.tabelaCab * 1.5 + 1; };
z.prototype.tabela = function (S, T, U) {
var V = this.D, W = V.E.T, X = Math.max(4.4, W.tabela * 1.85), Y = W.tabelaCab * 1.3 + 2.4, Z = Math.max(1, Math.floor((this.yMax - this.y - Y - 6) / X)), _ = Math.min(Z, U || 999);
var $ = T.length > _ ? T.slice(0, _ - 1).concat([{ titulo: "... mais " + (T.length - _ + 1) + " linha(s) - ver a planilha / o DXF" }]) : T;
var aa = 0; S.forEach(function (ea) { aa += ea.w; });
var ba = this.w / aa, ca = S.map(function (ea) { return { t: ea.t, w: ea.w * ba, al: ea.al }; });
var da = V.tabela(this.x, this.y, ca, $); this.y += da.h + 4; return da;
};
z.prototype.notas = function (S) {
var T = this.D, U = T.E.T;
this.titulo("NOTAS");
var V = this;
S.forEach(function (W, X) {
var Y = typeof W === "object" ? W : { t: W }, Z = (X + 1) + "- ", _ = c().largTexto(Z, U.nota);
var $ = c().quebrar(Y.t, U.nota, V.w - _);
if (V.y + $.length * U.nota * 1.42 > V.yMax) return;
T.texto(V.x, V.y + U.nota * 0.76, Z, U.nota, { cor: Y.cor });
$.forEach(function (aa) { T.texto(V.x + _, V.y + U.nota * 0.76, aa, U.nota, { cor: Y.cor }); V.y += U.nota * 1.42; });
V.y += 0.6;
});
};
function A(S, T, U, V) {
var W = S.slice().sort(function (ba, ca) { return ba - ca; }).filter(function (ba, ca, da) { return ca === 0 || ba - da[ca - 1] > 0.05; });
var X = [{ x: W[0], X: 0 }], Y = [], Z = 0;
for (var _ = 1; _ < W.length; _++) {
var $ = (W[_] - W[_ - 1]) / T;
if ($ > U) { Y.push(Z + V / 2); Z += V; } else Z += $;
X.push({ x: W[_], X: Z });
}
function aa(ba) {
if (ba <= X[0].x) return X[0].X - (X[0].x - ba) / T;
for (var ca = 1; ca < X.length; ca++) if (ba <= X[ca].x) { var da = X[ca - 1], ea = X[ca]; return ea.x - da.x < 1e-9 ? da.X : da.X + (ea.X - da.X) * (ba - da.x) / (ea.x - da.x); }
var fa = X[X.length - 1]; return fa.X + (ba - fa.x) / T;
}
return { X: aa, total: Z, quebras: Y, interrompido: Y.length > 0, x0: W[0], x1: W[W.length - 1] };
}
function B(S, T, U, V) {
S.fundo(T - 1.2, U - 0.6, 2.4, V - U + 1.2, "#fff");
S.quebra(T - 1.2, U - 2.5, T - 1.2, V + 2.5); S.quebra(T + 1.2, U - 2.5, T + 1.2, V + 2.5);
}
function C(S) {
S = S || {};
return { perna: j(S.perna, 0) ? String(j(S.perna, 0)) : "", lados: S.lados === "ambos" ? "ambos" : "seta", contorno: S.lados === "contorno", campo: !!S.campo };
}
function D(S) { S = S || {}; return (S.tipo === "topo" ? "Topo " : "Filete ") + j(S.perna, 0) + (S.lados === "contorno" ? " contorno" : (S.lados === "um" ? " 1 lado" : " 2 lados")) + (S.campo ? " campo" : ""); }
function E(S) { var T = e().descricao(S); return S.kind === "perfil" ? T.replace(S.nomePerfil, w(S.nomePerfil)) : T; }
function F(S, T) { var U = g(); return (U && U.soldaRotulo ? U.soldaRotulo(S) : "Solda " + j(S && S.perna, 0) + " mm") + (T ? " em " + T : "") + " (E70XX)"; }
function G(S, T, U, V) {
var W = c(), X = S.E.T, Y = T.area, Z = e().contornosFaces(U), _ = V.avisos || [];
var $ = 54, aa = Y.x + 26, ba = Y.w - 26 - $ - 8, ca = Y.y + 18;
var da = Z.map(function (ab) { return Math.max.apply(null, ab.poli.map(function (bb) { return bb[1]; })); });
var ea = [0, U.L]; Z.forEach(function (ab) { ab.poli.forEach(function (bb) { ea.push(bb[0]); }); });
U.furos.forEach(function (ab) { ea.push(ab.x); });
var fa = null, ga = null, ha = Math.min(Y.h - 70, 190);
function ia(ab) { var bb = 0; da.forEach(function (cb) { bb += cb / ab + 30; }); return bb; }
var ja = [0, U.L].concat(U.furos.map(function (ab) { return ab.x; })).sort(function (ab, bb) { return ab - bb; }), ka = Infinity;
for (var la = 1; la < ja.length; la++) if (ja[la] - ja[la - 1] > 0.5) ka = Math.min(ka, ja[la] - ja[la - 1]);
var ma = Math.max.apply(null, ea) - Math.min.apply(null, ea);
for (var na = 0; na < r.length && !fa; na++) {
var oa = r[na];
if (ia(oa) <= ha && ma / oa <= ba) { if (!U.furos.length || ka / oa >= 3) { fa = oa; ga = A(ea, oa, 1e9, 14); } break; }
}
for (var pa = 0; pa < r.length && !fa; pa++) {
var qa = r[pa];
if (ia(qa) > ha) continue;
var ra = A(ea, qa, 26, 14);
if (ra.total <= ba) { fa = qa; ga = ra; }
}
if (!fa) { fa = 500; ga = A(ea, fa, 1e9, 14); }
var sa = function (ab) { return aa + 4 + ga.X(ab) - ga.X(ga.x0); };
var ta = W.tituloVista(S, Y.x + 2, Y.y + 2, "PEÇA " + V.marca + " - " + l(U.papel).toUpperCase(), "ESCALA 1:" + fa + (ga.interrompido ? " (COMPRIMENTO INTERROMPIDO - COTAS EM VERDADEIRA GRANDEZA)" : ""));
var ua = Math.max(ca, Y.y + 2 + ta + 9), va = null, wa = null;
Z.forEach(function (ab, bb) {
var cb = da[bb], db = ua, eb = ua + cb / fa, fb = function (lb) { return eb - lb / fa; };
if (va == null) va = db;
S.poli(ab.poli.map(function (lb) { return [sa(lb[0]), fb(lb[1])]; }), "MET-PERFIL", true);
ga.quebras.forEach(function (lb) { B(S, aa + 4 + lb, db, eb); });
S.texto(sa(Math.max(U.L, ga.x1)), db - 1.6, u(U, ab.face), X.nota, { al: "D", attr: ' data-face="' + ab.face + '"' });
var gb = U.furos.filter(function (lb) { return lb.face === ab.face; });
gb.forEach(function (lb) { S.furo(sa(lb.x), fb(lb.y), Math.max(0.35, j(lb.d, 0) / 2 / fa)); });
if (gb.length) {
var hb = [0].concat(gb.map(function (lb) { return Math.round(lb.x); })).concat([Math.round(U.L)]).filter(function (lb, mb, nb) { return nb.indexOf(lb) === mb; }).sort(function (lb, mb) { return lb - mb; });
S.acumulada(hb.map(function (lb) { return [sa(lb), eb]; }), -3.2, hb.map(o), { attrs: hb.map(function (lb) { return ' data-furo-x="' + lb + '"'; }) });
var ib = [0].concat(gb.map(function (lb) { return Math.round(lb.y); })).concat([Math.round(cb)]).filter(function (lb, mb, nb) { return nb.indexOf(lb) === mb; }).sort(function (lb, mb) { return lb - mb; });
if (ib.length > 2) { var jb = []; for (var kb = 1; kb < ib.length; kb++) jb.push(o(ib[kb] - ib[kb - 1])); S.cadeia(ib.map(function (lb) { return [sa(Math.min(0, ga.x0)), fb(lb)]; }), 4.5, jb); }
ua = eb + 19;
} else ua = eb + 11;
wa = eb;
});
var xa = ua - 2;
S.cota(sa(0), wa, sa(U.L), wa, -(xa - wa), o(U.L), { semExt: false });
var ya = U.cortes, za = function (ab) { return Math.abs(ab) > 0.01; };
if ([ya.almaIni, ya.almaFim, ya.abaIni, ya.abaFim].some(za)) {
var Aa = (za(ya.almaIni) ? "alma " + n(ya.almaIni, 2) + "°" : "") + (za(ya.abaIni) ? (za(ya.almaIni) ? " / " : "") + "aba " + n(ya.abaIni, 2) + "°" : "");
var Ba = (za(ya.almaFim) ? "alma " + n(ya.almaFim, 2) + "°" : "") + (za(ya.abaFim) ? (za(ya.almaFim) ? " / " : "") + "aba " + n(ya.abaFim, 2) + "°" : "");
S.texto(sa(Math.min(0, ga.x0)), xa + 8, "CORTE INCLINADO - início: " + (Aa || "reto") + "; fim: " + (Ba || "reto") + " (comprimento pelo eixo)", X.nota, { attr: ' data-corte="1"' });
}
var Ca = U.fab;
if (Ca) {
var Da = function (ab, bb) { return ab === "meia-esquadria" || ab === "inclinado" ? n(bb, 1).replace(/,0$/, "") + "°" : (ab === "boca" ? "BOCA DE LOBO" : "RETO"); };
var Ea = /meia-esquadria|inclinado/.test(Ca.ini + Ca.fim), Fa = xa + ([ya.almaIni, ya.almaFim, ya.abaIni, ya.abaFim].some(za) ? 13 : 8);
if (Ea && (za(ya.abaIni) || za(ya.abaFim)) && U.dims) {
var Ga = j(U.dims.b, 0) / 2, Ha = function (ab) { return Math.tan(j(ya.abaIni, 0) * Math.PI / 180) * ab; }, Ia = function (ab) { return U.L + Math.tan(j(ya.abaFim, 0) * Math.PI / 180) * ab; };
var Ja = Fa + 12, Ka = 2 * Ga / fa, La = function (ab) { return Ja + Ka / 2 - ab / fa; };
var Ma = Ia(Ga) - Ha(Ga), Na = Ia(-Ga) - Ha(-Ga), Oa = Ma >= Na ? Ga : -Ga, Pa = -Oa;
S.texto(sa(Math.min(0, ga.x0)), Fa, "VISTA DE CIMA - CORTE DO CANTO", X.nota, { attr: ' data-vista-cima="1" data-compr-externo="' + o(Math.max(Ma, Na)) + '" data-compr-interno="' + o(Math.min(Ma, Na)) + '"' });
S.poli([[sa(Ha(Ga)), La(Ga)], [sa(Ia(Ga)), La(Ga)], [sa(Ia(-Ga)), La(-Ga)], [sa(Ha(-Ga)), La(-Ga)]], "MET-PERFIL", true);
ga.quebras.forEach(function (ab) { B(S, aa + 4 + ab, Ja, Ja + Ka); });
S.cota(sa(Ha(Oa)), La(Oa), sa(Ia(Oa)), La(Oa), Oa > 0 ? 5 : -5, o(Math.max(Ma, Na)));
S.cota(sa(Ha(Pa)), La(Pa), sa(Ia(Pa)), La(Pa), Pa > 0 ? 5 : -5, o(Math.min(Ma, Na)));
if (za(ya.abaIni)) S.texto(sa(Ha(0)) - 1.5, La(0) + X.cota * 0.35, Da(Ca.ini, Ca.angIni), X.cota, { al: "D", attr: ' data-angulo-ini="' + Da(Ca.ini, Ca.angIni) + '"' });
if (za(ya.abaFim)) S.texto(sa(Ia(0)) + 1.5, La(0) + X.cota * 0.35, Da(Ca.fim, Ca.angFim), X.cota, { attr: ' data-angulo-fim="' + Da(Ca.fim, Ca.angFim) + '"' });
Fa = Ja + Ka + 12;
}
if (Ea || /boca/.test(Ca.ini + Ca.fim)) {
var Qa = "PONTAS - início: " + Da(Ca.ini, Ca.angIni) + "; fim: " + Da(Ca.fim, Ca.angFim) + " (ângulo do corte com o eixo). COMPR. DE CORTE (EXTERNO) " + o(Ca.externo) + " / INTERNO " + o(Ca.interno) + " / EIXO " + o(Ca.eixo) + ".";
var Ra = sa(Math.min(0, ga.x0)), Sa = Math.max(60, ba - (Ra - aa)), Ta = Fa;
var Ua = function (ab, bb) { W.quebrar(ab, X.nota, Sa).forEach(function (cb, db) { S.texto(Ra, Ta, cb, X.nota, { attr: db === 0 ? bb : undefined }); Ta += X.nota * 1.45; }); };
Ua(Qa, ' data-pontas="1"');
if (Ea) Ua("MEIA-ESQUADRIA: as duas barras do canto cortadas na bissetriz; solda de topo em todo o contorno, esmerilhada (AWS A2.4).", ' data-meia-esquadria="1"');
if (/boca/.test(Ca.ini + Ca.fim)) Ua("BOCA DE LOBO: ponta recortada na forma do tubo que recebe" + (Ca.bocaR ? " (R = " + o(Ca.bocaR) + ")" : "") + " - gabarito de corte na peça; filete em todo o contorno.", ' data-boca="1"');
}
}
if (U.solda && V.soldadaEm) S.solda(sa(0) + 2, va, -60, H(C(U.solda), { ls: 9, lr: 18, cauda: "EM " + V.soldadaEm }));
var Va = Y.x + Y.w - $ / 2 - 2, Wa = Y.y + 40, Xa = f() && f().secao ? f().secao(U.perfil) : null;
if (Xa && Xa.ok) {
var Ya = s([Xa.larg * 1000, Xa.alt * 1000], [$ - 16, 40]);
S.texto(Va, Y.y + 8, "SEÇÃO", X.titulo * 0.8, { al: "C" }); S.texto(Va, Y.y + 8 + X.escala * 1.4, "ESCALA 1:" + Ya, X.escala, { al: "C" });
var Za = Xa.contorno.map(function (ab) { return [Va + ab[0] * 1000 / Ya, Wa - ab[1] * 1000 / Ya]; });
S.cheio(Za, "#000", ' data-secao="1"');
var _a = Xa.larg * 500 / Ya, $a = Xa.alt * 500 / Ya;
S.cota(Va - _a, Wa + $a, Va + _a, Wa + $a, -4, o(U.dims.b));
S.cota(Va - _a, Wa + $a, Va - _a, Wa - $a, -4, o(U.dims.h));
S.texto(Va, Wa + $a + 12, w(U.nomePerfil), X.perfil, { al: "C" });
}
if (ga.interrompido) _.push(V.marca + ": comprimento interrompido no desenho (cotas em verdadeira grandeza).");
return { escala: "1:" + fa, mapa: ga };
}
function H(S, T) { Object.keys(T || {}).forEach(function (U) { S[U] = T[U]; }); return S; }
function I(S, T, U, V) {
var W = c(), X = S.E.T, Y = T.area, Z = U.curva || {}, _ = j(Z.R, 0) * 1000, $ = j(Z.ang, 90), aa = j(U.dims && U.dims.h, 48), ba = aa / 2;
var ca = _ + ba, da = s([2 * ca + 40, ca + 40], [Y.w * 0.45, Y.h * 0.5]), ea = 1 / da;
var fa = W.tituloVista(S, Y.x + 2, Y.y + 2, "PEÇA " + V.marca + " - " + l(U.papel).toUpperCase(), "ESCALA 1:" + da);
var ga = Y.x + 30 + ca * ea, ha = Y.y + fa + 16 + ca * ea, ia = -Math.PI / 2;
function ja(pa) { var qa = [], ra = Math.max(8, Math.ceil($ / 7.5)); for (var sa = 0; sa <= ra; sa++) { var ta = ia + $ * Math.PI / 180 * sa / ra; qa.push([ga + pa * ea * Math.cos(ta), ha + pa * ea * Math.sin(ta)]); } return qa; }
S.poli(ja(_ + ba), "MET-PERFIL", false); S.poli(ja(_ - ba), "MET-PERFIL", false); S.poli(ja(_), "MET-EIXO", false);
var ka = ia + $ * Math.PI / 180;
[ia, ka].forEach(function (pa) { S.linha(ga + (_ - ba) * ea * Math.cos(pa), ha + (_ - ba) * ea * Math.sin(pa), ga + (_ + ba) * ea * Math.cos(pa), ha + (_ + ba) * ea * Math.sin(pa), "MET-PERFIL"); });
S.linha(ga, ha, ga + _ * ea * Math.cos(ia + $ * Math.PI / 360), ha + _ * ea * Math.sin(ia + $ * Math.PI / 360), "MET-FINA");
S.circ(ga, ha, 0.5, "MET-FINA");
S.texto(ga + 3, ha + X.cota * 0.4, "R = " + o(_) + " (LINHA DE CENTRO)", X.cota, { attr: ' data-raio="' + o(_) + '"' });
S.texto(ga + 3, ha + X.cota * 2.0, "ÂNGULO = " + n($, 0) + "°", X.cota, { attr: ' data-angulo-curva="' + n($, 0) + '"' });
var la = j(U.L, 0), ma = ha + ca * ea + 18, na = Math.min(Y.w * 0.6, la / da), oa = Math.max(1.2, aa / da);
S.texto(Y.x + 6, ma - 3, "DESENVOLVIMENTO (COMPRIMENTO DE CORTE DA BARRA RETA)", X.nota, { attr: ' data-desenvolvimento="' + o(la) + '"' });
S.ret(Y.x + 6, ma, na, oa, "MET-PERFIL");
S.cota(Y.x + 6, ma + oa, Y.x + 6 + na, ma + oa, -5, o(la));
S.texto(Y.x + 6, ma + oa + 13, "Desenvolvimento = R x θ = " + o(_) + " x " + n($ * Math.PI / 180, 4) + " rad = " + o(la) + " mm. Raio de partida R = 2·D (prática de curvamento a frio - conferir com o curvador).", X.nota);
S.texto(Y.x + 6, ma + oa + 13 + X.nota * 1.5, "Pontas retas (a topo): solda de topo em todo o contorno, esmerilhada (AWS A2.4).", X.nota);
return { escala: "1:" + da };
}
function J(S, T, U, V) {
var W = c(), X = S.E.T, Y = T.area, Z = U.dobras && U.dobras.length ? U : null;
var _ = U.contorno.map(function (Ia) { return Ia[0]; }), $ = U.contorno.map(function (Ia) { return Ia[1]; }), aa = Math.min.apply(null, _), ba = Math.min.apply(null, $), ca = Math.max.apply(null, _) - aa, da = Math.max.apply(null, $) - ba;
var ea = Z ? 70 : 0, fa = Y.w - 50 - ea, ga = Y.h - 80;
var ha = s([ca, da], [fa, ga]);
var ia = W.tituloVista(S, Y.x + 2, Y.y + 2, (Z ? "PLANIFICAÇÃO " : "PEÇA ") + V.marca + " - " + l(U.papel).toUpperCase(), "ESCALA 1:" + ha);
var ja = Y.x + 34, ka = Y.y + 2 + ia + 18 + da / ha;
var la = function (Ia) { return ja + (Ia - aa) / ha; }, ma = function (Ia) { return ka - (Ia - ba) / ha; };
S.poli(U.contorno.map(function (Ia) { return [la(Ia[0]), ma(Ia[1])]; }), "MET-PERFIL", true);
U.recortes.forEach(function (Ia) { S.poli(Ia.map(function (Ja) { return [la(Ja[0]), ma(Ja[1])]; }), "MET-PERFIL", true); });
U.furos.forEach(function (Ia) {
if (j(Ia.l, Ia.d) > j(Ia.d, 0) + 0.05) { var Ja = j(Ia.l, 0) / ha, Ka = j(Ia.d, 0) / ha; S.ret(la(Ia.x) - Ja / 2, ma(Ia.y) - Ka / 2, Ja, Ka, "MET-SECUNDARIO"); }
else S.furo(la(Ia.x), ma(Ia.y), Math.max(0.35, j(Ia.d, 0) / 2 / ha));
});
if (Z) U.dobras.forEach(function (Ia) {
S.linha(la(aa + Ia.x), ma(ba) + 2, la(aa + Ia.x), ma(ba + da) - 2, "MET-EIXO");
S.texto(la(aa + Ia.x), ma(ba + da) - 3.2, "D" + Ia.n, X.nota, { al: "C", attr: ' data-dobra="' + Ia.n + '"' });
});
var na = [aa].concat(U.furos.map(function (Ia) { return Ia.x; })).concat(Z ? U.dobras.map(function (Ia) { return aa + Ia.x; }) : []).concat([aa + ca]).map(function (Ia) { return Math.round(Ia); })
.filter(function (Ia, Ja, Ka) { return Ka.indexOf(Ia) === Ja; }).sort(function (Ia, Ja) { return Ia - Ja; });
var oa = [ba].concat(U.furos.map(function (Ia) { return Ia.y; })).concat([ba + da]).map(function (Ia) { return Math.round(Ia); }).filter(function (Ia, Ja, Ka) { return Ka.indexOf(Ia) === Ja; }).sort(function (Ia, Ja) { return Ia - Ja; });
var pa = na.length > 2, qa = oa.length > 2;
if (pa) S.acumulada(na.map(function (Ia) { return [la(Ia), ma(ba)]; }), -4, na.map(function (Ia) { return o(Ia - aa); }), { attrs: na.map(function (Ia) { return ' data-furo-x="' + Math.round(Ia - aa) + '"'; }) });
if (qa) S.acumulada(oa.map(function (Ia) { return [la(aa), ma(Ia)]; }), 4, oa.map(function (Ia) { return o(Ia - ba); }));
S.cota(la(aa), ma(ba), la(aa + ca), ma(ba), -(pa ? 18 : 6), o(ca));
S.cota(la(aa), ma(ba), la(aa), ma(ba + da), qa ? 18 : 6, o(da));
var ra = U.contorno;
for (var sa = 0; sa < ra.length; sa++) {
var ta = ra[sa], ua = ra[(sa + 1) % ra.length], va = Math.abs(ua[0] - ta[0]), wa = Math.abs(ua[1] - ta[1]);
if (va > 0.5 && wa > 0.5 && va < 0.5 * ca && wa < 0.5 * da) {
var xa = la((ta[0] + ua[0]) / 2), ya = ma((ta[1] + ua[1]) / 2), za = xa < la(aa + ca / 2) ? -1 : 1, Aa = ya < ma(ba + da / 2) ? -1 : 1;
S.chamada(xa, ya, xa + za * 8, ya + Aa * 6, ["CHANFRO " + o(va) + " x " + o(wa)], { dir: za, h: X.nota, alternativas: [[xa + za * 8, ya - Aa * 6, za], [xa - za * 8, ya + Aa * 6, -za], [xa - za * 8, ya - Aa * 6, -za], [xa + za * 16, ya + Aa * 12, za], [xa - za * 16, ya - Aa * 12, -za]] });
}
}
if (U.solda && V.soldadaEm) S.solda(la(aa + ca), ma(ba + da), -40, H(C(U.solda), { ls: 9, lr: 18, cauda: "EM " + V.soldadaEm }));
if (Z && h()) {
var Ba = U.dobrada, Ca = h().secao({ pts: Ba.pts.map(function (Ia) { return [Ia[0] / 1000, Ia[1] / 1000]; }), t: Ba.t / 1000, ri: Ba.ri / 1000 });
if (Ca.ok) {
var Da = Y.x + Y.w - ea / 2 - 2, Ea = Y.y + 52, Fa = s([Ca.larg * 1000, Ca.alt * 1000], [ea - 22, 52]);
S.texto(Da, Y.y + 8, "SEÇÃO DOBRADA", X.titulo * 0.8, { al: "C" }); S.texto(Da, Y.y + 8 + X.escala * 1.4, "ESCALA 1:" + Fa, X.escala, { al: "C" });
S.cheio(Ca.contorno.map(function (Ia) { return [Da + Ia[0] * 1000 / Fa, Ea - Ia[1] * 1000 / Fa]; }), "#000", ' data-secao="1"');
var Ga = Ca.larg * 500 / Fa, Ha = Ca.alt * 500 / Fa;
S.cota(Da - Ga, Ea + Ha, Da + Ga, Ea + Ha, -4, o(Ca.larg * 1000));
S.cota(Da - Ga, Ea + Ha, Da - Ga, Ea - Ha, -4, o(Ca.alt * 1000));
S.texto(Da, Ea + Ha + 12, l(Ba.rot) || "chapa dobrada", X.perfil, { al: "C" });
S.texto(Da, Ea + Ha + 12 + X.nota * 1.5, "Ri = " + n(Ba.ri, 1) + " mm", X.nota, { al: "C" });
}
}
return { escala: "1:" + ha };
}
function K(S, T, U, V) {
var W = c(), X = S.E.T, Y = T.area, Z = s([U.L, U.D], [Y.w - 70, Y.h - 90]);
var _ = W.tituloVista(S, Y.x + 2, Y.y + 2, "PEÇA " + V.marca + " - " + l(U.papel).toUpperCase(), "ESCALA 1:" + Z);
var $ = Y.x + 30, aa = Y.y + _ + 30 + U.D / Z / 2, ba = U.L / Z, ca = U.D / Z;
S.ret($, aa - ca / 2, ba, ca, "MET-PERFIL");
S.linha($ - 3, aa, $ + ba + 3, aa, "MET-EIXO");
if (U.d > 0) { S.linha($, aa - U.d / Z / 2, $ + ba, aa - U.d / Z / 2, "MET-OCULTA"); S.linha($, aa + U.d / Z / 2, $ + ba, aa + U.d / Z / 2, "MET-OCULTA"); }
S.cota($, aa + ca / 2, $ + ba, aa + ca / 2, -8, o(U.L));
S.cota($, aa + ca / 2, $, aa - ca / 2, 8, "Ø " + n(U.D, 1));
if (U.d > 0) S.texto($ + ba + 6, aa, "FURO Ø " + n(U.d, 1), X.nota, { meio: true });
return { escala: "1:" + Z };
}
function L(S, T) {
var U = c().VERMELHO;
var V = ["Cotas em milímetros. Furação cotada a partir da ponta / do canto de origem (círculo). Não medir no desenho.", "Aço: " + l(S.aco) + "."];
if (k(S.furos).length) V.push("Furo-padrão = Ø do parafuso + 1,5 mm (NBR 8800); oblongo: largura x comprimento.");
V = V.concat(T || []);
V.push("Soldas: eletrodo E70XX, simbologia AWS A2.4 (lado da seta embaixo da linha de referência).");
var W = b("BimMetalAcab", "./metalacab.js"), X = !!(S.acab && W), Y = !X || S.acab.tipo === "pintura" || S.acab.tipo === "duplex";
if (X) V.push("Acabamento: " + W.rotulo(S.acab) + (S.acab.tipo === "pintura" || S.acab.tipo === "duplex" ? (S.acab.sistema ? " - sistema " + S.acab.sistema : "") + (S.acab.brilho === "acetinado" ? " - acetinado" : " - fosco") : "") + ".");
if (Y) V.push({ t: "Pintura: preparo e sistema conforme a especificação da obra [PENDENTE].", cor: U });
V.push("Modelagem e detalhamento - não é cálculo estrutural: dimensões de partida a conferir pelo projeto.");
return V;
}
function M(S, T, U, V, W, X) {
var Y = new z(S, T), Z = c().VERMELHO;
Y.titulo("LISTA DE MATERIAL - MARCA " + U.marca);
var _ = V.kind === "perfil" ? w(V.nomePerfil) + " L = " + o(V.L) : (V.kind === "chapa" ? v(V.t, Math.min(V.L, V.B), Math.max(V.L, V.B)) + (V.dobras ? " (planificada)" : "") : l(V.papel) + " Ø " + n(V.D, 1) + " x " + o(V.L));
Y.tabela([{ t: "MARCA", w: 12 }, { t: "QTD", w: 9 }, { t: "DESCRIÇÃO", w: 48, al: "E" }, { t: "AÇO", w: 26 }, { t: ["PESO", "UNIT. (kg)"], w: 17 }, { t: ["PESO", "TOTAL (kg)"], w: 17 }],
[[U.marca, String(U.ids.length), _, l(V.aco), n(W, 1), n(W * U.ids.length, 1)]]);
if (V.dobras && V.dobras.length) {
Y.titulo("DOBRAS (a partir da borda de origem)");
Y.tabela([{ t: "DOBRA", w: 12 }, { t: ["POSIÇÃO", "(mm)"], w: 18 }, { t: "ÂNGULO", w: 16 }, { t: "SENTIDO", w: 17 }, { t: "Ri (mm)", w: 14 }, { t: ["DESENV.", "(mm)"], w: 16 }],
V.dobras.map(function (ca) { return ["D" + ca.n, o(ca.x), n(ca.ang, 1) + "°", ca.sentido === "cima" ? "P/ CIMA" : "P/ BAIXO", n(ca.ri, 1), n(ca.BA, 1)]; }), 10);
var $ = V.dobrada || {};
X = [{ t: "Planificação: Ld = " + n($.Ld, 1) + " mm pelo fator K = " + n($.K, 2) + " (" + l($.fonteK) + ")" + ($.conferir ? " - CONFERIR COM A DOBRADEIRA antes de cortar." : "."), cor: $.conferir ? Z : null },
"Sentido da dobra visto pela face de referência; linhas de dobra em traço-ponto."].concat(X || []);
}
var aa = k(V.furos);
if (aa.length) {
Y.titulo("FURAÇÃO");
var ba = V.kind === "perfil";
Y.tabela((ba ? [{ t: "FURO", w: 11 }, { t: "FACE", w: 11 }] : [{ t: "FURO", w: 11 }]).concat([{ t: "x (mm)", w: 20 }, { t: "y (mm)", w: 20 }, { t: "Ø (mm)", w: 22 }]),
aa.map(function (ca, da) { return (ba ? [String(da + 1), ca.face] : [String(da + 1)]).concat([o(ca.x), o(ca.y), n(ca.d, 1) + (j(ca.l, ca.d) > j(ca.d, 0) + 0.05 ? " x " + n(ca.l, 1) : "")]); }), 14);
}
Y.notas(L(V, X));
}
function N(S, T) {
T = T || {};
var U = e(); if (!U) return { ok: false, folhas: [], avisos: ["O motor da fabricação (js/metalfab.js) não carregou."] };
var V = T.numeracao || U.numerar(S), W = U.listas(S, V), X = {}, Y = {}, Z = [];
V.pecas.forEach(function (da) { X[da.id] = da; });
W.pecas.forEach(function (da) { Y[da.marca] = da.pesoUnit; });
var _ = T.marcas ? T.marcas : null, $ = [];
V.grupos.forEach(function (da) {
if (_ && _.indexOf(da.marca) < 0) return;
if (da.rep && da.rep.andaime) return;
var ea = da.rep, fa = ea.soldadaEm && V.marcaDe[ea.soldadaEm] ? V.marcaDe[ea.soldadaEm] : "", ga = { marca: da.marca, soldadaEm: fa, avisos: Z };
$.push({ id: "marca-" + da.marca, marca: da.marca, titulo: "FABRICAÇÃO - MARCA " + da.marca + " (" + (ea.kind === "perfil" ? w(ea.nomePerfil) : (ea.kind === "chapa" ? (ea.dobras ? "CHAPA DOBRADA" : "CHAPA") : l(ea.papel).toUpperCase())) + ")",
desenhar: function (ha, ia) {
var ja = ea.kind === "perfil" ? (ea.curva ? I(ha, ia, ea, ga) : G(ha, ia, ea, ga)) : (ea.kind === "chapa" ? J(ha, ia, ea, ga) : K(ha, ia, ea, ga));
M(ha, ia, da, ea, j(Y[da.marca], j(ea.massa, 0)), fa && ea.solda ? ["Soldada em " + fa + ": " + F(ea.solda) + "."] : null);
return ja;
} });
});
if (T.conjuntos !== false) V.conjuntos.forEach(function (da) {
if (!da.partes.length || (_ && _.indexOf(da.principal) < 0 && _.indexOf(da.marca) < 0)) return;
var ea = da.conjuntos[0], fa = X[ea.principal];
$.push({ id: "conjunto-" + da.marca, marca: da.marca, titulo: "FABRICAÇÃO - CONJUNTO " + da.marca + " (" + da.principal + " + " + da.partes.length + " PEÇA(S) SOLDADA(S))",
desenhar: function (ga, ha) {
var ia = V.grupos.filter(function (pa) { return pa.marca === da.principal; })[0], ja = { marca: da.principal + " (CONJUNTO " + da.marca + ")", avisos: Z };
var ka = fa.kind === "perfil" ? G(ga, ha, fa, ja) : (fa.kind === "chapa" ? J(ga, ha, fa, ja) : K(ga, ha, fa, ja));
var la = new z(ga, ha), ma = {};
ea.ids.forEach(function (pa) { if (pa === ea.principal) return; var qa = V.marcaDe[pa]; ma[qa] = ma[qa] || { n: 0, p: X[pa] }; ma[qa].n++; });
la.titulo("CONJUNTO " + da.marca + " - " + da.conjuntos.length + " UNIDADE(S)");
var na = [[da.principal, "1", E(fa), "-", n(j(Y[da.principal], 0), 1)]];
Object.keys(ma).sort().forEach(function (pa) { var qa = ma[pa].p; na.push([pa, String(ma[pa].n), E(qa), qa.solda ? D(qa.solda) : "-", n(j(Y[pa], 0) * ma[pa].n, 1)]); });
la.tabela([{ t: "MARCA", w: 12 }, { t: "QTD", w: 9 }, { t: "DESCRIÇÃO", w: 50, al: "E" }, { t: "SOLDA", w: 38, al: "E" }, { t: ["PESO", "(kg)"], w: 15 }], na, 16);
var oa = Object.keys(ma).sort().filter(function (pa) { return ma[pa].p.solda; });
if (oa.length) {
la.titulo("SOLDAS (AWS A2.4)");
oa.slice(0, 5).forEach(function (pa) {
if (la.y + 14 > la.yMax - 30) return;
var qa = ma[pa].p.solda;
ga.solda(la.x + 3, la.y + 10, -55, H(C(qa), { ls: 7, lr: 20 }));
ga.texto(la.x + 34, la.y + 8.4, pa + " em " + da.principal + ": " + F(qa), ga.E.T.nota);
la.y += 14;
});
}
la.notas(L(fa, ["Montar e soldar na oficina na posição do modelo (IFC de fabricação); conferir esquadro antes da solda."]));
void ia;
return ka;
} });
});
var aa = b("MetalDetalhe", "./metaldetalhe.js"), ba = T.detalheTipico !== false && aa && !_ ? aa.defDetalheTipico(k(S && S.caixas)) : null;
if (ba) $.push(ba);
var ca = x($, T);
ca.avisos = (ca.avisos || []).concat(Z.filter(function (da, ea) { return Z.indexOf(da) === ea; }));
ca.numeracao = V;
return ca;
}
function O(S, T) {
T = T || {};
var U = k(S && S.grupos), V = [], W = [], X = {};
U.forEach(function (ba) { k(ba.itens).forEach(function (ca) { if (ca.acab) X[ca.marca] = ca.acab.texto; }); });
U.forEach(function (ba) {
W.push({ cab: true, g: ba });
var ca = null;
ba.barras.forEach(function (da) {
var ea = da.comprimento + "|" + da.pecas.map(function (fa) { return fa.marca + ":" + fa.L; }).join(",");
if (ca && ca.ch === ea) { ca.ate = da.n; ca.qtd++; return; }
ca = { g: ba, b: da, ch: ea, de: da.n, ate: da.n, qtd: 1 }; W.push(ca);
});
});
var Y = 0; U.forEach(function (ba) { ba.barras.forEach(function (ca) { Y = Math.max(Y, ca.comprimento); }); });
var Z = [], _ = [], $ = 0, aa = 238;
W.forEach(function (ba) { var ca = ba.cab ? 10 : 12; if ($ + ca > aa && _.length) { Z.push(_); _ = []; $ = 0; } _.push(ba); $ += ca; });
if (_.length) Z.push(_);
if (!Z.length) Z.push([]);
Z.forEach(function (ba, ca) {
V.push({ id: "corte-" + (ca + 1), titulo: "LISTA DE CORTE - APROVEITAMENTO DE BARRAS" + (Z.length > 1 ? " (" + (ca + 1) + "/" + Z.length + ")" : ""),
desenhar: function (da, ea) {
var fa = c(), ga = da.E.T, ha = ea.area, ia = s([Math.max(Y, 1)], [ha.w - 34]), ja = ha.x + 26;
var ka = fa.tituloVista(da, ha.x + 2, ha.y + 2, "PLANO DE CORTE DAS BARRAS", "ESCALA 1:" + ia + " (comprimento)");
var la = ha.y + 2 + ka + 6;
ba.forEach(function (qa) {
if (qa.cab) { da.texto(ha.x + 2, la + ga.nota * 0.9, w(qa.g.perfil) + " - " + qa.g.aco + " - " + qa.g.compra.map(function (xa) { return xa.quantidade + " barra(s) de " + o(xa.comprimento); }).join(" + ") + " - perda " + n(qa.g.perdaPct, 1) + " %", ga.nota, { peso: 0.1 }); la += 10; return; }
var ra = qa.b, sa = 4.2, ta = ja;
da.texto(ha.x + 2, la + sa / 2, "B" + qa.de + (qa.ate > qa.de ? (qa.ate > qa.de + 1 ? " a B" : ", B") + qa.ate : ""), ga.nota, { meio: true, attr: ' data-barra="' + ra.n + '"' });
if (qa.qtd > 1) da.texto(ha.x + 2, la + sa / 2 + ga.nota * 1.3, qa.qtd + " x", ga.nota, { meio: true });
da.ret(ta, la, ra.comprimento / ia, sa, "MET-SECUNDARIO");
ra.pecas.forEach(function (xa) {
var ya = ta + xa.de / ia, za = xa.L / ia;
da.ret(ya, la, za, sa, "MET-PERFIL");
if (fa.largTexto(xa.marca, ga.minimo) + 0.8 < za) da.texto(ya + za / 2, la + sa / 2, xa.marca, Math.min(ga.nota, Math.max(ga.minimo, sa * 0.6)), { al: "C", meio: true });
});
if (ra.sobra > 0) { var ua = ta + (ra.comprimento - ra.sobra) / ia; da.hachura(ua, la, ra.sobra / ia, sa, 1.2, ra.reaproveitavel ? "MET-SECUNDARIO" : "MET-HACHURA"); }
var va = ra.pecas.map(function (xa) { var ya = X[xa.marca]; return xa.marca + " " + o(xa.L) + (ya && /°|boca|curva/.test(ya) ? " (" + ya + ")" : ""); }).join(" + ") + (ra.sobra > 0 ? "  |  sobra " + o(ra.sobra) + (ra.reaproveitavel ? " (reaproveitar)" : " (sucata)") : "");
var wa = fa.quebrar(va, ga.minimo, ha.w - 30);
da.texto(ta, la + sa + ga.minimo * 1.2, wa[0] + (wa.length > 1 ? " ..." : ""), ga.minimo);
la += 12;
});
var ma = new z(da, ea), na = S.totais || {};
ma.titulo("BARRAS A COMPRAR");
var oa = []; U.forEach(function (qa) { qa.compra.forEach(function (ra) { oa.push([w(qa.perfil), l(qa.aco), o(ra.comprimento), String(ra.quantidade), n(ra.comprimento / 1000 * qa.kgm * ra.quantidade, 1)]); }); });
oa.push({ total: ["TOTAL", "", "", String(na.barras || 0), n(na.compradoKg, 1)] });
ma.tabela([{ t: "PERFIL", w: 30, al: "E" }, { t: "AÇO", w: 30 }, { t: ["BARRA", "(mm)"], w: 18 }, { t: "QTD", w: 12 }, { t: ["PESO", "(kg)"], w: 18 }], oa, 18);
ma.titulo("APROVEITAMENTO");
ma.tabela([{ t: "ITEM", w: 70, al: "E" }, { t: "VALOR", w: 30 }], [["Peso das peças (kg)", n(na.pecasKg, 1)], ["Sobras reaproveitáveis (kg)", n(na.sobrasKg, 1)], ["Perda: serra + pontas curtas (kg)", n(na.perdaKg, 1)], ["Perda (%)", n(na.perdaPct, 2)]]);
var pa = S.config || {};
ma.notas(["Barras comerciais " + k(pa.barras).map(o).join(" e ") + " mm; serra " + n(pa.serra, 1) + " mm; sobra reaproveitável a partir de " + o(pa.sobraMin) + " mm (valores de partida).",
"Cortes na ordem, a partir da ponta da barra. Hachura = sobra.", "Comprimento de corte = eixo + projeção do corte inclinado (meia-esquadria: o EXTERNO; entre parênteses o ângulo do corte com o eixo em cada ponta; curva: o desenvolvimento)."]);
return { escala: "1:" + ia };
} });
});
return x(V, T);
}
function P(S, T) {
T = T || {};
var U = [], V = [];
k(S && S.grupos).forEach(function (Y) { Y.chapas.forEach(function (Z) { V.push({ g: Y, ch: Z }); }); });
var W = []; for (var X = 0; X < V.length; X += 2) W.push(V.slice(X, X + 2));
if (!W.length) W.push([]);
W.forEach(function (Y, Z) {
U.push({ id: "nesting-" + (Z + 1), titulo: "NESTING DE CHAPAS" + (W.length > 1 ? " (" + (Z + 1) + "/" + W.length + ")" : ""),
desenhar: function (_, $) {
var aa = c(), ba = _.E.T, ca = $.area, da = ca.y + 4, ea = null;
Y.forEach(function (ja) {
var ka = ja.ch, la = s([ka.W, ka.H], [ca.w - 12, (ca.h - 30) / 2 - 22]);
ea = ea || la;
var ma = aa.tituloVista(_, ca.x + 2, da, "CHAPA " + ka.n + " - " + v(ja.g.t, ka.H, ka.W) + " - " + ja.g.aco, "ESCALA 1:" + la + " - APROVEITAMENTO " + n(ka.aproveitamento, 1) + " %");
var na = ca.x + 6, oa = da + ma + 2;
_.ret(na, oa, ka.W / la, ka.H / la, "MET-PERFIL-CORTE");
ka.pecas.forEach(function (pa) {
var qa = na + pa.x / la, ra = oa + pa.y / la, sa = pa.w / la, ta = pa.h / la;
_.ret(qa, ra, sa, ta, "MET-PERFIL");
if (aa.largTexto(pa.marca, ba.minimo) + 0.6 < sa && ta > ba.minimo * 1.3) _.texto(qa + sa / 2, ra + ta / 2, pa.marca, Math.max(ba.minimo, Math.min(ba.nota, ta * 0.5)), { al: "C", meio: true, attr: ' data-peca="' + m(pa.marca) + '"' });
});
_.cota(na, oa + ka.H / la, na + ka.W / la, oa + ka.H / la, -4, o(ka.W));
da = oa + ka.H / la + 14;
});
var fa = new z(_, $), ga = S.totais || {};
fa.titulo("CHAPAS A COMPRAR");
var ha = []; k(S.grupos).forEach(function (ja) { ja.compra.forEach(function (ka) { ha.push([v(ja.t), l(ja.aco), ka.formato, String(ka.quantidade), n(ja.aproveitamento, 1)]); }); });
ha.push({ total: ["TOTAL", "", "", String(ga.chapas || 0), n(ga.aproveitamento, 1)] });
fa.tabela([{ t: "ESP.", w: 14 }, { t: "AÇO", w: 30 }, { t: ["CHAPA", "(mm)"], w: 26 }, { t: "QTD", w: 12 }, { t: ["APROV.", "(%)"], w: 18 }], ha, 16);
fa.titulo("RESUMO");
fa.tabela([{ t: "ITEM", w: 70, al: "E" }, { t: "VALOR", w: 30 }], [["Área das chapas (m²)", n(ga.areaChapasM2, 2)], ["Área das peças (m²)", n(ga.areaPecasM2, 2)], ["Peso comprado (kg)", n(ga.kgChapas, 1)], ["Perda (kg)", n(ga.perdaKg, 1)]]);
var ia = S.config || {};
fa.notas(["Arranjo pelo retângulo envolvente (MaxRects): não encaixa uma peça no recorte de outra.", "Folga entre peças " + o(ia.folga) + " mm; borda " + o(ia.borda) + " mm (valores de partida - conferir com o processo de corte).",
"Aproveitamento = área real das peças / área das chapas compradas."].concat(ga.fora ? [{ t: ga.fora + " peça(s) maiores que a maior chapa comercial: comprar chapa especial [PENDENTE].", cor: c().VERMELHO }] : []));
return { escala: ea ? "1:" + ea : "INDICADA" };
} });
});
return x(U, T);
}
function Q(S, T) { var U = i(); return U ? U.pdf(k(S).map(function (V) { return V.svg; }), { titulo: T }) : null; }
var R = { ESCALAS: r, montar: x, mapaX: A, folhasFabricacao: N, folhasCorte: O, folhasNesting: P, pdf: Q, perfilTxt: w, chapaTxt: v };
a.BimMetalFabDes = R;
if (typeof module !== "undefined" && module.exports) module.exports = R;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
