/*RA:6436a40c9e3e187a91610c571385f250:b53a823d1e809ea2e2082a57bc979a22*/
(function (a) {
'use strict';
function b() { return a.FolhaNormaDados || (typeof require === 'function' ? require('./folhanormadados.js') : null); }
function c(ba) { return ba == null ? '' : String(ba); }
function d(ba, ca) { var da = +ba; return ba !== null && ba !== '' && isFinite(da) ? da : ca; }
function e(ba) { return Math.round(ba * 100) / 100; }
function f(ba) { return c(ba).replace(/[&<>"]/g, function (ca) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ca]; }); }
function g(ba) { return ba.reduce(function (ca, da) { return ca + da; }, 0); }
var h = ['dobra', 'centro', 'malha', 'corte', 'escala'];
function i(ba) { return k({ tipo: ba, ativa: true }); }
var j = ['cinza', 'lisa', 'preta', 'branca'];
function k(ba) {
if (!ba || typeof ba !== 'object') return null;
var ca = b(), da = { v: c(ba.v) || ca.versao, ativa: ba.ativa !== false, tipo: ca.tipos[ba.tipo] ? ba.tipo : 'executivo', perfil: ba.perfil === 'A' || ba.perfil === 'B' ? ba.perfil : ca.dobra.padrao };
h.forEach(function (ga) { da[ga] = ba[ga] !== false; });
if (ba.guia === true) da.guia = true;
if (j.indexOf(ba.parede) > 0) da.parede = ba.parede;
if (ba.assinatura === true || ba.assinatura === false) da.assinatura = ba.assinatura;
var ea = ba.qr || {}, fa = ca.qr.destinos[ea.destino] ? ea.destino : (ea.destino === '' ? '' : 'site');
da.qr = { destino: fa };
if (/^https:\/\/[^\s"<>]{4,300}$/.test(c(ea.url))) da.qr.url = c(ea.url);
return da;
}
function l(ba) {
var ca = (ba || []).some(function (da) { return da && !da.norma && (da.folhas || []).some(function (ea) { return ea && !ea.imagemInteira && (ea.blocos || []).length; }); });
return ca ? null : i();
}
function m(ba) { var ca = ba && ba.norma ? k(ba.norma) : null; return ca && ca.ativa ? ca : null; }
function n() { try { var ba = a.Empresa; return !!(ba && ba.docsCfg && ba.docsCfg().creditos === false); } catch (ca) { return false; } }
function o(ba, ca) {
var da = b().tipos[ba.tipo]; if (da.assinatura === 'bloqueada') return false;
if (ba.assinatura === true || ba.assinatura === false) return ba.assinatura;
return da.assinatura === 'ligada' && !ca;
}
function p(ba, ca) {
var da = b().dobra, ea = da.perfis[ca] || da.perfis[da.padrao], fa = ea.painel;
if (ba <= da.encadernado + 20) return [ba];
if (ba < da.encadernado + 2 * ea.ultimo) {
var ga = ba - ea.ultimo, ha = (ga - ea.dif) / 2;
return ha >= da.painelMinimo ? [ha + ea.dif, ha, ea.ultimo] : [ga, ea.ultimo];
}
var ia = Math.floor((ba - da.encadernado) / (2 * fa)), ja = ba - da.encadernado - ia * 2 * fa, ka = [da.encadernado], la;
if (ja > 0 && ja / 2 < da.painelMinimo) {
var ma = ba - (ia - 1) * 2 * fa, na = (ma - da.encadernado) / 2;
ka = [ma - fa - na - na / 2, na / 2, na / 2, na / 2, fa];
for (la = 0; la < ia - 1; la++) ka.push(fa, fa);
return ka.map(e);
}
if (ja > 0) ka.push(ja / 2, ja / 2);
for (la = 0; la < ia; la++) ka.push(fa, fa);
return ka;
}
function q(ba) {
var ca = b().dobra.altura, da = [], ea = ba;
while (ea > ca + b().dobra.folgaTopo) { da.push(ca); ea = e(ea - ca); }
da.push(ea); return da;
}
function r(ba, ca) {
var da = p(ba.w, ca), ea = q(ba.h), fa = [], ga = [], ha = 0, ia, ja = b().dobra, ka = null;
for (ia = 0; ia < da.length - 1; ia++) { ha += da[ia]; fa.push(e(ha)); }
for (ia = 0, ha = 0; ia < ea.length - 1; ia++) { ha += ea[ia]; ga.push(e(ba.h - ha)); }
if (ga.length && da.length > 1) ka = { x: Math.min(ja.triangulo, e(da[0] / 2)), y: e(ba.h - ja.altura) };
return { perfil: ca, horizontais: da, verticais: ea, xs: fa, ys: ga, triangular: ka, somaH: e(g(da)), somaV: e(g(ea)) };
}
function s(ba, ca) {
var da = r(ba, ca), ea = da.horizontais, fa = [], ga = 0, ha = -1, ia = ba.w, ja;
for (ja = ea.length - 1; ja >= 0; ja--) {
var ka = ga, la = ga + ha * ea[ja];
fa.push({ de: Math.min(ka, la), ate: Math.max(ka, la), folhaX: e(ia - ea[ja]), w: ea[ja], frente: ha < 0 });
ga = la; ha = -ha; ia -= ea[ja];
}
var ma = Math.min.apply(null, fa.map(function (ra) { return ra.de; })), na = e(-ma), oa = da.verticais[0], pa = [], qa = 0;
fa.forEach(function (ra) {
if (ra.de >= qa - 1e-6) return;
var sa = Math.min(ra.ate, qa), ta = e(sa - ra.de);
pa.push({ x: e(ra.de - ma), w: ta, folhaX: ra.frente ? ra.folhaX : e(ra.folhaX + ra.w - ta), frente: ra.frente, painel: ra.w });
qa = ra.de;
});
return { w: na, h: oa, faixas: pa, topo: e(ba.h - oa), encaderna: Math.abs(fa[fa.length - 1].de - ma) < 0.01 && fa[fa.length - 1].frente };
}
function t(ba) { return Math.min(ba.w, ba.h) < b().legenda.compactaAbaixoDe; }
function u(ba) { return !!(b().tipos[ba.tipo].qr && ba.qr.destino); }
function v(ba, ca) {
var da = ba.papel, ea = b().quadro;
ba.letraNotas = Math.round(b().textos.minimo / T * 72 / 25.4 * 10) / 10;
ba.norma = ca; ba.linhaQuadro = Math.min(da.w, da.h) >= ea.grandeDesde ? ea.grande : ea.outros;
return ba;
}
function w(ba) {
var ca = b(), da = ba.papel, ea = ba.norma, fa = ba.margens || {}, ga = d(fa.esquerda, ca.margens.esquerda), ha = d(fa.demais, ca.margens.demais);
var ia = { x: ga, y: ha, w: e(da.w - ga - ha), h: e(da.h - 2 * ha) }, ja = ca.legenda, ka = t(da);
var la = ia.w < ja.largura ? ia.w / ja.largura : 1;
var ma = ka ? ja.alturaCompacta : ba.modelo === 'RA' ? ja.alturaCheia : Math.round(Math.min(150, Math.max(ja.alturaCompacta, da.h * 0.25)));
var na = e(ja.largura * la), oa = { x: e(da.w - ha - na), y: e(da.h - ha - ma * la), w: na, h: e(ma * la), k: la };
var pa = { papel: da, colW: na, modelo: ba.modelo === 'RA' ? 'RA' : 'simples', moldura: ia, carimbo: oa, compacto: ka && ba.modelo === 'RA' };
var qa = { x: ga + 3, y: ha + 3, w: e(ia.w - na - 6), h: e(ia.h - 6) }, ra = { x: ga + 3, y: ha + 3, w: e(ia.w - 6), h: e(ia.h - oa.h - 6) };
var sa = da.w > da.h && (!ka || qa.w * qa.h >= ra.w * ra.h), ta = ca.qr;
if (sa) {
pa.area = qa; pa.coluna = { x: oa.x, y: ha, w: na, h: ia.h };
if (u(ea)) { pa.qr = { x: e(oa.x + 4), y: e(oa.y - ta.tamanho - 4), tam: ta.tamanho, faixaY: e(oa.y - ta.tamanho - 8) }; pa.coluna.h = e(ia.h - ta.tamanho - 8); }
} else {
pa.semColuna = true; pa.area = ra; pa.coluna = { x: oa.x, y: oa.y, w: na, h: oa.h };
var ua = e(oa.x - ga);
if (ua >= 60) pa.notas = { x: ga, y: oa.y, w: ua, h: oa.h };
if (u(ea)) {
if (pa.compacto) pa.qr = { x: e(oa.x + (ja.largura - ta.compacto - 2) * la), y: e(oa.y + (ma - 74) * la), tam: e(ta.compacto * la), noCarimbo: true };
else if (ua >= ta.tamanho + 8) { pa.qr = { x: e(oa.x - ta.tamanho - 4), y: e(oa.y + oa.h - ta.tamanho - 8), tam: ta.tamanho, faixaX: e(oa.x - ta.tamanho - 8) }; if (pa.notas) pa.notas.w = e(ua - ta.tamanho - 8); }
}
}
return v(pa, ea);
}
function x() { try { if (typeof qrcode !== 'undefined') return qrcode; } catch (ba) {} return a.qrcode || (typeof window === 'undefined' && typeof require === 'function' ? (function () { try { return require('./vendor/qrcode.min.js'); } catch (ba) { return null; } })() : null); }
function y(ba, ca) {
var da = ca || {}, ea = ba.qr || {}, fa;
if (ea.destino === 'modelo3d') return c(ea.url);
if (ea.destino === 'whatsapp') { fa = c(da.whatsapp).replace(/\D+/g, ''); if (fa.length < 10) return ''; return 'https://wa.me/' + (fa.length <= 11 ? '55' + fa : fa); }
fa = c(da.site).trim(); if (!fa) return '';
return /^https?:\/\//i.test(fa) ? fa : 'https://' + fa;
}
function z(ba, ca) {
if (!ba || !ba.qr || !ba.norma) return null;
var da = y(ba.norma, ca), ea = da ? x() : null; if (!ea) return null;
var fa; try { fa = ea(0, 'M'); fa.addData(da); fa.make(); } catch (ma) { return null; }
var ga = fa.getModuleCount(), ha = [], ia, ja, ka;
for (ia = 0; ia < ga; ia++) for (ja = 0, ka = -1; ja <= ga; ja++) { var la = ja < ga && fa.isDark(ia, ja); if (la && ka < 0) ka = ja; if (!la && ka >= 0) { ha.push({ x: ka, y: ia, w: ja - ka }); ka = -1; } }
return { x: ba.qr.x, y: ba.qr.y, tam: ba.qr.tam, url: da, rotulo: b().qr.destinos[ba.norma.qr.destino], noCarimbo: !!ba.qr.noCarimbo, n: ga, faixas: ha };
}
function A(ba) {
var ca = 'ABCDEFGHJKLMNPQRSTUVWXYZ', da = ''; ba++;
while (ba > 0) { var ea = (ba - 1) % ca.length; da = ca.charAt(ea) + da; ba = Math.floor((ba - 1) / ca.length); }
return da;
}
function B(ba, ca, da) { var ea = a.Prancha; return ea && ea.largTexto ? ea.largTexto(ba, ca, da) : c(ba).length * ca * 0.85; }
function C(ba, ca, da) {
var ea = 13, fa = ba.papel.w - 13, ga = [ea - da].concat(ca.slice().sort(function (la, ma) { return la - ma; }), [fa + da]), ha = [], ia;
for (ia = 0; ia + 1 < ga.length; ia++) { var ja = ga[ia] + da, ka = ga[ia + 1] - da; if (ka > ja) ha.push([ja, ka]); }
return ha;
}
function D(ba, ca, da) {
if (!ca.dobra) return [];
var ea = r(ba.papel, ca.perfil), fa = ea.xs.slice();
if (da && ea.triangular) fa.push(ea.triangular.x, ea.triangular.x - 5);
return fa;
}
function E(ba) { var ca = { '841x1189': 'A0', '594x841': 'A1', '420x594': 'A2', '297x420': 'A3', '210x297': 'A4' }; return ca[Math.min(ba.w, ba.h) + 'x' + Math.max(ba.w, ba.h)] || ba.w + ' × ' + ba.h; }
var F = 116;
function G(ba, ca) {
var da = ba.papel.w / 2, ea = null;
C(ba, D(ba, ca, true), 3).forEach(function (fa) {
if (fa[1] - fa[0] < F) return;
var ga = Math.max(fa[0], Math.min(fa[1] - F, da - F / 2)), ha = Math.abs(ga + F / 2 - da);
if (!ea || ha < ea.dist - 1e-6) ea = { x: e(ga), dist: ha };
});
return ea;
}
function H(ba, ca, da) {
var ea = ba.norma, fa = ea.escala ? G(ba, ea) : null, ga = D(ba, ea, true), ha = d(da, 13), ia, ja = C(ba, ga, 3), ka;
for (ia = 0; ia < ja.length; ia++) {
ka = Math.max(ja[ia][0], ha);
if (fa && ka < fa.x + F + 3 && ka + ca > fa.x - 3) ka = fa.x + F + 3;
if (ka + ca <= ja[ia][1]) return e(ka);
}
return -1;
}
function I(ba, ca) {
var da = b().assinatura, ea = ca && ca.assinatura || da, fa = [da.texto, c(ea.site), c(ea.instagram)].filter(function (la) { return !!la; }), ga = ba.norma;
var ha = C(ba, D(ba, ga, false), 3).map(function (la) { return [Math.max(la[0], ba.moldura.x), Math.min(la[1], ba.papel.w - 40)]; });
while (fa.length) {
var ia = fa.join(' · '), ja = B(ia, da.altura), ka;
for (ka = 0; ka < ha.length; ka++) if (ha[ka][1] - ha[ka][0] >= ja) return { s: ia, x: e(ha[ka][0]), w: e(ja) };
fa.pop();
}
return null;
}
function J(ba, ca, da, ea) {
ea = ea || {};
var fa = da && da.norma, ga = b(), ha = { linhas: [], textos: [], qr: null, guia: [], avisos: [] }; if (!fa) return ha;
var ia = da.papel, ja = da.moldura, ka = e(ja.x + ja.w), la = e(ja.y + ja.h), ma = ga.faixaMalha, na = r(ia, fa.perfil), oa = ia.w / 2, pa = ia.h / 2;
function qa($a, ab, bb, cb, db, eb, fb) { if (Math.abs($a - bb) + Math.abs(ab - cb) > 0.05) ha.linhas.push({ x1: e($a), y1: e(ab), x2: e(bb), y2: e(cb), e: db, c: eb, tr: fb || null }); }
function ra($a, ab, bb, cb, db, eb, fb) { ha.textos.push({ s: $a, x: e(ab), y: e(bb), h: cb, al: db || 'E', c: eb, cor: fb || '#111' }); }
if (fa.dobra) {
var sa = ga.dobra.pena, ta = ga.dobra.tracejado, ua = 'FOLHA-DOBRA';
na.xs.forEach(function ($a) { var ab = fa.centro && Math.abs($a - oa) < 0.6 ? ma : 0; qa($a, 0, $a, ja.y - ab, sa, ua, ta); qa($a, la + ab, $a, ia.h, sa, ua, ta); });
na.ys.forEach(function ($a) { var ab = fa.centro && Math.abs($a - pa) < 0.6 ? ma : 0; qa(0, $a, ja.x - ab, $a, sa, ua, ta); qa(ka + ab, $a, ia.w, $a, sa, ua, ta); });
if (na.triangular) {
var va = na.triangular, wa = va.y, xa = function ($a) { return va.x * (1 - $a / wa); }, ya = function ($a) { return wa * (1 - $a / va.x); };
if (ja.y > 0) qa(va.x, 0, xa(ja.y), ja.y, sa, ua, ta);
if (ja.x > 0 && ja.x < va.x) qa(ja.x, ya(ja.x), 0, wa, sa, ua, ta);
}
if (fa.guia) {
na.xs.forEach(function ($a) { ha.guia.push({ x1: $a, y1: 0, x2: $a, y2: ia.h }); });
na.ys.forEach(function ($a) { ha.guia.push({ x1: 0, y1: $a, x2: ia.w, y2: $a }); });
if (na.triangular) ha.guia.push({ x1: na.triangular.x, y1: 0, x2: 0, y2: na.triangular.y });
}
}
if (fa.centro) {
var za = ga.centro.pena, Aa = ga.centro.dentro, Ba = da.carimbo, Ca = da.semColuna ? null : da.coluna;
var Da = function ($a, ab) { return ($a > Ba.x - 1 && ab > Ba.y - 1) || (Ca && $a > Ca.x - 1) || (da.semColuna && da.notas && ab > Ba.y - 1); };
qa(oa, ja.y - ma, oa, ja.y + (Da(oa, ja.y) ? 0 : Aa), za, 'FOLHA-CENTRO');
qa(oa, la - (Da(oa, la - 1) ? 0 : Aa), oa, la + ma, za, 'FOLHA-CENTRO');
qa(ja.x - ma, pa, ja.x + (Da(ja.x, pa) ? 0 : Aa), pa, za, 'FOLHA-CENTRO');
qa(ka - (Da(ka - 1, pa) ? 0 : Aa), pa, ka + ma, pa, za, 'FOLHA-CENTRO');
}
if (fa.malha && ja.y >= ma && ja.x >= ma) {
var Ea = ga.malha.campo, Fa = ga.malha.texto, Ga = 3,
Ha = ga.malha.pena, Ia = 2 * Math.max(1, Math.round(oa / Ea)), Ja = 2 * Math.max(1, Math.round(pa / Ea)), Ka = Math.max(ia.w, ia.h) <= 297 && Math.min(ia.w, ia.h) <= 210;
var La = function ($a, ab, bb, cb, db) { return bb === 0 ? cb : bb === ab ? db : $a + (bb - ab / 2) * Ea; };
var Ma = function ($a, ab, bb) { var cb = $a; if (fa.dobra) bb.forEach(function (db) { if (Math.abs(cb - db) < ab + 1) cb = cb <= db ? db - ab - 1 : db + ab + 1; }); return cb; };
var Na, Oa, Pa, Qa;
for (Na = 0; Na < Ia; Na++) {
Oa = La(oa, Ia, Na, ja.x, ka); Pa = La(oa, Ia, Na + 1, ja.x, ka);
if (Na && !(fa.centro && Na === Ia / 2)) { qa(Oa, ja.y - ma, Oa, ja.y, Ha, 'FOLHA-MALHA'); if (!Ka) qa(Oa, la, Oa, la + ma, Ha, 'FOLHA-MALHA'); }
if (Pa - Oa < 6) continue;
Qa = Ma((Oa + Pa) / 2, B(String(Na + 1), Fa) / 2, na.xs);
ra(String(Na + 1), Qa, ja.y - Ga + Fa / 2, Fa, 'C', 'FOLHA-MALHA'); if (!Ka) ra(String(Na + 1), Qa, la + Ga + Fa / 2, Fa, 'C', 'FOLHA-MALHA');
}
for (Na = 0; Na < Ja; Na++) {
Oa = La(pa, Ja, Na, ja.y, la); Pa = La(pa, Ja, Na + 1, ja.y, la);
if (Na && !(fa.centro && Na === Ja / 2)) { qa(ka, Oa, ka + ma, Oa, Ha, 'FOLHA-MALHA'); if (!Ka) qa(ja.x - ma, Oa, ja.x, Oa, Ha, 'FOLHA-MALHA'); }
if (Pa - Oa < 6) continue;
Qa = Ma((Oa + Pa) / 2, Fa / 2, na.ys) + Fa / 2;
ra(A(Na), ka + Ga, Qa, Fa, 'C', 'FOLHA-MALHA'); if (!Ka) ra(A(Na), ja.x - Ga, Qa, Fa, 'C', 'FOLHA-MALHA');
}
if (ia.h - la >= 9) { var Ra = E(ia), Sa = ga.identificacao.texto; ra(Ra, ia.w - 13 - B(Ra, Sa), ia.h - 1.7, Sa, 'E', 'FOLHA-MALHA'); }
}
if (fa.corte) {
var Ta = ga.corte.lado, Ua = ga.corte.pena, Va = Ua / 2;
[[0, 0, 1, 1], [ia.w, 0, -1, 1], [0, ia.h, 1, -1], [ia.w, ia.h, -1, -1]].forEach(function ($a) { qa($a[0], $a[1] + $a[3] * Va, $a[0] + $a[2] * Ta, $a[1] + $a[3] * Va, Ua, 'FOLHA-CORTE'); qa($a[0] + $a[2] * Va, $a[1], $a[0] + $a[2] * Va, $a[1] + $a[3] * Ta / 2, Ua, 'FOLHA-CORTE'); });
}
if (fa.escala && ja.y >= 9) {
var Wa = G(da, fa), Xa = ja.y - ma - 1.2, Ya = ga.escala.pena, Za;
if (!Wa) ha.avisos.push('A escala de referência de 100 mm não cabe entre as dobras desta folha.');
else {
qa(Wa.x, Xa, Wa.x + ga.escala.comprimento, Xa, Ya, 'FOLHA-ESCALA');
for (Za = 0; Za <= ga.escala.comprimento; Za += ga.escala.passo) qa(Wa.x + Za, Xa, Wa.x + Za, Xa - (Za % 50 ? 1.4 : 2.4), Ya, 'FOLHA-ESCALA');
ra('100 mm', Wa.x + ga.escala.comprimento + 1.8, Xa, 2.5, 'E', 'FOLHA-ESCALA');
ha.escala = { x: Wa.x, y: Xa, w: ga.escala.comprimento };
}
}
if (ia.h - la >= 9 && o(fa, ea.marcaPropria !== undefined ? ea.marcaPropria : n())) {
var _a = I(da, ea);
if (_a) { ra(_a.s, _a.x, ia.h - 1.7, ga.assinatura.altura, 'E', 'FOLHA-ASSINATURA', ga.assinatura.cor); ha.assinatura = _a; }
else ha.avisos.push('A assinatura não cabe na margem desta folha.');
}
ha.qr = z(da, ea.empresa);
if (ha.qr && !ha.qr.noCarimbo) {
if (da.qr.faixaY !== undefined) { qa(da.coluna.x, da.qr.faixaY, ka, da.qr.faixaY, 0.35, 'FOLHA-QR'); ra(ha.qr.rotulo, ha.qr.x + ha.qr.tam + 4, ha.qr.y + 8, 3.5, 'E', 'FOLHA-QR'); ra('Aponte a câmera do celular', ha.qr.x + ha.qr.tam + 4, ha.qr.y + 13, 2.5, 'E', 'FOLHA-QR'); }
else ra({ site: 'SITE', whatsapp: 'WHATSAPP', modelo3d: 'MODELO 3D' }[fa.qr.destino], ha.qr.x + ha.qr.tam / 2, ha.qr.y + ha.qr.tam + 4.5, 2.5, 'C', 'FOLHA-QR');
}
if (!da.semColuna && da.coluna && !da.modeloConta) qa(da.coluna.x, (da.qr ? da.qr.faixaY : da.carimbo.y) - 2, da.coluna.x, da.carimbo.y, 0.35, 'FOLHA-COLUNA');
return ha;
}
function K(ba, ca) {
var da = ba.car, ea = da.k || 1, fa = b().legenda.largura, ga = b().textos.minimo;
var ha = { x: da.x, y: da.y, w: da.w, h: da.h, k: ea, retangulos: [], linhas: [], textos: [], logos: [], zonas: [], cortados: [], dados: ba.d };
function ia(oa) { return e(oa * ea); }
function ja(oa) { return e((ca - oa) * ea); }
function ka(oa, pa, qa, ra, sa) { ha.linhas.push({ x1: ia(oa), y1: ja(pa), x2: ia(qa), y2: ja(ra), camada: sa || 'RA-CARIMBO-LINHA' }); }
function la(oa, pa, qa, ra, sa) {
sa = sa || {}; oa = c(oa); if (!oa && !sa.param) return;
var ta = ra, ua = sa.wmax || 0;
if (ua && ba.largTexto(oa, ta, sa.negrito) > ua) { ta = Math.max(ga, ba.cabe(oa, ra, ua, sa.negrito)); if (ba.largTexto(oa, ta, sa.negrito) > ua) { ha.cortados.push(sa.campo || oa); while (oa.length > 1 && ba.largTexto(oa + '…', ta, sa.negrito) > ua) oa = oa.slice(0, -1); oa = oa.replace(/\s+$/, '') + '…'; } }
ha.textos.push({ s: oa, x: ia(pa), y: ja(qa), h: e(ta * ea), al: sa.al || 'E', camada: sa.camada || 'RA-CARIMBO-TEXTO', negrito: !!sa.negrito, destaque: !!sa.destaque, param: sa.param || '', campo: sa.campo || '' });
}
function ma(oa, pa, qa) { la(oa, pa, qa, ga, { camada: 'RA-CARIMBO-ROTULO', campo: 'rotulo' }); }
function na(oa, pa, qa, ra, sa) { ha.zonas.push({ campo: oa, x: ia(pa), y: ja(sa), w: ia(ra - pa), h: ia(sa - qa) }); }
ha.retangulos.push({ x: 0, y: 0, w: ia(fa), h: ia(ca), camada: 'RA-CARIMBO-MOLDURA' });
return { out: ha, X: ia, Yt: ja, ln: ka, tx: la, rot: ma, zona: na };
}
function L(ba) {
var ca = b().legenda.alturaCheia, da = K(ba, ca), ea = da.out, fa = da.X, ga = da.Yt, ha = da.ln, ia = da.tx, ja = da.rot, ka = da.zona, la = ba.d, ma = b().legenda.largura, na = b().textos.minimo, oa = 'RA-CARIMBO-MOLDURA', pa = 'RA-CARIMBO-ROTULO';
var qa = function (Ca) { return ba.largTexto(Ca, na); };
[32, 64, 140].forEach(function (Ca) { ha(Ca, 0, Ca, 12); }); ha(0, 12, ma, 12, oa);
[['DATA', 0, 32, la.data, 'SHEET_ISSUE_DATE', 'data', 3], ['ESCALA', 32, 64, la.escala, 'SHEET_SCALE', 'escala', 3], ['CÓDIGO DO DESENHO', 64, 140, la.codigo, 'SHEET_NUMBER', 'codigo', 3], ['FOLHA', 140, ma, la.folha, '', 'folha', 4.5]].forEach(function (Ca) {
ja(Ca[0], Ca[1] + 1.2, 8.3); ia(Ca[3], (Ca[1] + Ca[2]) / 2 + (Ca[5] === 'folha' ? 3 : 0), Ca[5] === 'folha' ? 1.8 : 2.2, Ca[6], { al: 'C', wmax: Ca[2] - Ca[1] - (Ca[5] === 'folha' ? 8 : 2), param: Ca[4], campo: Ca[5] });
});
ka('data', 0, 0, 32, 7.5); ka('codigo', 64, 0, 140, 7.5);
ha(0, 24, ma, 24, oa); ja('CONTEÚDO DA PRANCHA', 1.2, 20.3); ia(la.conteudo, 90, 14, 4, { al: 'C', wmax: 176, param: 'SHEET_NAME', campo: 'conteudo' }); ka('conteudo', 0, 12, ma, 19.5);
ha(0, 34.5, ma, 34.5); ha(0, 41.5, ma, 41.5); ha(0, 52, ma, 52, oa);
ja('LOCAL', 1.2, 28); ja('PROPRIETÁRIO', 1.2, 36.7); ja('OBRA', 1.2, 45.5);
var ra = 32, sa = ma - ra - 2;
[['local', 24], ['obra', 41.5]].forEach(function (Ca) {
var Da = c(la[Ca[0]]);
if (ba.largTexto(Da, 3) <= sa) ia(Da, ra, Ca[1] + 3.8, 3, { wmax: sa, campo: Ca[0] });
else O(Da, sa, qa, 2).forEach(function (Ea, Fa, Ga) { ia(Ea, ra, Ga.length > 1 ? Ca[1] + 6.1 - Fa * 4.1 : Ca[1] + 4, na, { wmax: sa, campo: Ca[0] }); });
});
ia(la.proprietario, ra, 36.5, 3, { wmax: sa, campo: 'proprietario' });
ka('local', 30, 24, ma, 34.5); ka('proprietario', 30, 34.5, ma, 41.5); ka('obra', 30, 41.5, ma, 52);
ha(90, 52, 90, 77); ha(0, 77, ma, 77); ja('RESPONSÁVEL TÉCNICO', 1.2, 73.3); ja('CONTRATANTE / PROPRIETÁRIO', 91.2, 73.3);
ha(6, 61.3, 84, 61.3, pa); ha(96, 61.3, 174, 61.3, pa);
var ta = la.responsavel && la.registro;
ia(ta ? ba.nomeRt : la.rt, 45, 57.5, na, { al: 'C', wmax: 87, campo: 'rt' }); if (ta) ia(la.registro, 45, 53.6, na, { al: 'C', wmax: 87, campo: 'rt-registro' });
O(la.contratante, 87, qa, 2).forEach(function (Ca, Da) { ia(Ca, 135, 57.5 - Da * 3.9, na, { al: 'C', wmax: 87, campo: 'contratante' }); }); ka('contratante', 90, 52, ma, 61);
ha(0, 106, ma, 106);
var ua = Math.max(0, Math.min(3, Math.round(d(ba.logos, 0)))), va = 4, wa;
for (wa = 0; wa < ua; wa++) ea.logos.push({ x: fa(4 + wa * 33.58), y: ga(104), w: fa(30.58), h: fa(25) });
if (ua) { va = 4 + ua * 30.58 + (ua - 1) * 3 + 5; ha(va - 2.5, 80, va - 2.5, 103, 'RA-CARIMBO-DESTAQUE'); }
var xa = ma - va - 2, ya = [];
ia(la.empresa ? la.empresa.toUpperCase() : '', va, 99.2, 4.5, { camada: 'RA-CARIMBO-DESTAQUE', negrito: true, destaque: true, wmax: xa, campo: 'empresa' });
if (la.cnpj) ya.push(['CNPJ ' + la.cnpj, 'cnpj']);
O(la.endereco, xa, qa, 2).forEach(function (Ca) { ya.push([Ca, 'endereco']); });
(qa(c(la.contato)) <= xa ? [c(la.contato)] : c(la.contato).split(/\s*\|\s*/)).forEach(function (Ca) { if (Ca) ya.push([Ca, 'contato']); });
var za = ya.length > 3 ? 4.1 : 5; ya.slice(0, 5).forEach(function (Ca, Da) { ia(Ca[0], va, (ya.length > 3 ? 94.5 : 93) - Da * za, na, { wmax: xa, campo: Ca[1] }); });
ha(0, 115, ma, 115);
O(Q(la), 176, qa, 2).forEach(function (Ca, Da, Ea) { ia(Ca, 90, Ea.length > 1 ? 111.3 - Da * 3.9 : 109.3, na, { al: 'C', camada: pa, wmax: 177, campo: 'aviso' }); });
[120.5, 126, 131.5].forEach(function (Ca) { ha(0, Ca, ma, Ca); });
var Aa = [[0, 'REV'], [11, 'DESCRIÇÃO'], [117, 'DATA'], [138, 'EXEC'], [151, 'VER'], [164, 'APROV']], Ba = Aa.map(function (Ca) { return Ca[0]; }).concat([ma]);
Aa.forEach(function (Ca, Da) { if (Da) ha(Ca[0], 115, Ca[0], ca); ia(Ca[1], (Ca[0] + Ba[Da + 1]) / 2, 133, na, { al: 'C', camada: pa, negrito: true, campo: 'rotulo' }); });
[127.5, 122, 116.5].forEach(function (Ca, Da) {
var Ea = la.revisoes[Da]; if (!Ea) return;
function Fa(Ha) { return Ea.atual ? Ha : ''; }
function Ga(Ha, Ia) { Ha = c(Ha); return ba.largTexto(Ha, na) <= Ia ? Ha : N(Ha); }
ia(Ea.rev, 5.5, Ca, na, { al: 'C', wmax: 10, campo: 'rev' });
ia(Ea.desc, 12.5, Ca, na, { wmax: 103.5, campo: 'rev-desc' });
ia(Ea.data, 127.5, Ca, na, { al: 'C', wmax: 20, campo: 'rev-data' });
ia(Ga(Ea.exec, 12), 144.5, Ca, na, { al: 'C', wmax: 12, param: Fa('SHEET_DRAWN_BY'), campo: 'rev-exec' });
ia(Ga(Ea.ver, 12), 157.5, Ca, na, { al: 'C', wmax: 12, param: Fa('SHEET_CHECKED_BY'), campo: 'rev-ver' });
ia(Ga(Ea.aprov, 15), 172, Ca, na, { al: 'C', wmax: 15, param: Fa('SHEET_APPROVED_BY'), campo: 'rev-aprov' });
});
return ea;
}
function M(ba) { return ba.compacto ? P(ba) : L(ba); }
function N(ba) { return c(ba).split(/\s+/).filter(function (ca) { return ca && !/^(da|de|do|das|dos|e)$/i.test(ca); }).map(function (ca) { return ca.charAt(0).toUpperCase(); }).join('').slice(0, 4); }
function O(ba, ca, da, ea) { var fa = c(ba) ? R(ba, ca, da) : []; return fa.length <= ea ? fa : fa.slice(0, ea - 1).concat([fa.slice(ea - 1).join(' ')]); }
function P(ba) {
var ca = K(ba, b().legenda.alturaCompacta), da = ca.out, ea = ca.X, fa = ca.Yt, ga = ca.ln, ha = ca.tx, ia = ca.rot, ja = ca.zona, ka = ba.d, la = b().legenda.largura, ma = b().textos.minimo, na = 'RA-CARIMBO-LINHA', oa = 'RA-CARIMBO-MOLDURA', pa = ba.campos || {};
da.compacto = true;
[30, 60, 124, 144].forEach(function (za) { ga(za, 0, za, 10); }); ga(0, 10, la, 10, oa);
var qa = ka.revisoes[ka.revisoes.length - 1] || {};
[['DATA', 0, 30, ka.data, 'SHEET_ISSUE_DATE', 'data'], ['ESCALA', 30, 60, ka.escala, 'SHEET_SCALE', 'escala'], ['CÓDIGO DO DESENHO', 60, 124, ka.codigo, 'SHEET_NUMBER', 'codigo'], ['REV.', 124, 144, qa.rev, '', 'rev'], ['FOLHA', 144, 180, ka.folha, '', 'folha']].forEach(function (za) {
ia(za[0], za[1] + 1.2, 6.3); ha(za[3], (za[1] + za[2]) / 2, 1.5, 3, { al: 'C', wmax: za[2] - za[1] - 2, param: za[4], campo: za[5], negrito: za[5] === 'folha' });
});
ja('data', 0, 0, 30, 6); ja('codigo', 60, 0, 124, 6);
ga(0, 20, la, 20, oa); ia('CONTEÚDO DA PRANCHA', 1.2, 16.3); ha(ka.conteudo, 90, 11.6, 3.5, { al: 'C', wmax: 176, param: 'SHEET_NAME', campo: 'conteudo', negrito: true }); ja('conteudo', 0, 10, la, 16);
[[0, 'DISCIPLINA', 24, 78, pa.disciplina], [80, 'FASE', 91.5, 118, pa.fase], [120, 'ART/RRT', 137, 178.5, pa.art]].forEach(function (za) { if (za[0]) ga(za[0], 20, za[0], 25); ia(za[1], za[0] + 1.2, 21.2); ha(za[4], za[2], 21.2, ma, { wmax: za[3] - za[2], campo: 'livre' }); });
[25, 30, 35, 40].forEach(function (za) { ga(0, za, la, za, za === 40 ? oa : na); });
[['LOCAL', 25, 'local'], ['PROPRIETÁRIO', 30, 'proprietario'], ['OBRA', 35, 'obra']].forEach(function (za) { ia(za[0], 1.2, za[1] + 1.2); ha(ka[za[2]], 29, za[1] + 1.2, ma, { wmax: 149, campo: za[2] }); ja(za[2], 27, za[1], la, za[1] + 5); });
ga(90, 40, 90, 57); ga(0, 57, la, 57); ia('RESPONSÁVEL TÉCNICO', 1.2, 53.6); ia('CONTRATANTE / PROPRIETÁRIO', 91.2, 53.6);
ga(6, 48.2, 84, 48.2, 'RA-CARIMBO-ROTULO'); ga(96, 48.2, 174, 48.2, 'RA-CARIMBO-ROTULO');
var ra = ka.responsavel && ka.registro;
ha(ra ? ba.nomeRt : ka.rt, 45, 44.6, ma, { al: 'C', wmax: 87, campo: 'rt' }); if (ra) ha(ka.registro, 45, 41.1, ma, { al: 'C', wmax: 87, campo: 'rt-registro' });
ha(ka.contratante, 135, 44.6, ma, { al: 'C', wmax: 87, campo: 'contratante' }); ja('contratante', 90, 40, la, 48);
ga(0, 76, la, 76);
var sa = Math.max(0, Math.min(3, Math.round(d(ba.logos, 0)))), ta = sa > 1 ? 19 : 24, ua = 3, va, wa = ba.qr ? la - b().qr.compacto - 5 : la - 1.5;
for (va = 0; va < sa; va++) da.logos.push({ x: ea(2.5 + va * (ta + 2)), y: fa(74), w: ea(ta), h: ea(15) });
if (sa) { ua = 2.5 + sa * (ta + 2) + 2.5; ga(ua - 2.2, 59, ua - 2.2, 74, 'RA-CARIMBO-DESTAQUE'); }
ha(ka.empresa ? ka.empresa.toUpperCase() : '', ua, 70, 3.5, { camada: 'RA-CARIMBO-DESTAQUE', negrito: true, destaque: true, wmax: wa - ua, campo: 'empresa' });
ha([ka.cnpj ? 'CNPJ ' + ka.cnpj : '', ka.contato].filter(function (za) { return !!za; }).join('   |   '), ua, 65, ma, { wmax: wa - ua, campo: 'contato' });
ha(ka.endereco, ua, 60.5, ma, { wmax: wa - ua, campo: 'endereco' });
var xa = Q(ka), ya = R(xa, 176, function (za) { return ba.largTexto(za, ma); });
ya.slice(0, 2).forEach(function (za, Aa) { ha(za + (Aa === 1 && ya.length > 2 ? '…' : ''), 90, ya.length > 1 ? 80.7 - Aa * 3.7 : 78.8, ma, { al: 'C', camada: 'RA-CARIMBO-ROTULO', wmax: 177, campo: 'aviso' }); });
return da;
}
function Q(ba) { return 'As informações deste documento são propriedade ' + (ba.empresa ? 'da ' + ba.empresa : 'do autor do projeto') + ' e do contratante; é proibida a utilização fora da finalidade desta obra.'; }
function R(ba, ca, da) { var ea = [], fa = ''; c(ba).split(' ').forEach(function (ga) { var ha = fa ? fa + ' ' + ga : ga; if (fa && da(ha) > ca) { ea.push(fa); fa = ga; } else fa = ha; }); if (fa) ea.push(fa); return ea; }
function S(ba) {
var ca = ba.norma, da = b(), ea = ba.papel, fa = ba.moldura, ga = ba.carimbo, ha = [], ia;
if (!ca) return { ok: true, itens: [] };
function ja(pa, qa, ra) { ha.push({ id: pa, ok: !!qa, texto: ra }); }
function ka(pa) { return String(e(pa)).replace('.', ','); }
ja('margens', fa.x === da.margens.esquerda && fa.y === da.margens.demais && e(ea.w - fa.x - fa.w) === da.margens.demais, 'Margens: ' + ka(fa.x) + ' mm à esquerda e ' + ka(fa.y) + ' nas outras' + (fa.x === da.margens.esquerda && fa.y === da.margens.demais ? '' : ' (a norma pede ' + da.margens.esquerda + ' e ' + da.margens.demais + ')'));
if (!ba.modeloConta) ja('legenda', e(ga.w) === da.legenda.largura, 'Carimbo com ' + ka(ga.w) + ' mm de largura' + (e(ga.w) === da.legenda.largura ? '' : ' (a norma pede ' + da.legenda.largura + ')'));
if (ba.modelo === 'simples') ja('letras', false, 'O carimbo Simples tem letras menores que 2,5 mm. Use o carimbo RA nesta folha');
if (!ca.dobra) return { ok: ha.every(function (pa) { return pa.ok; }), itens: ha };
ia = r(ea, ca.perfil);
ja('soma', ia.somaH === e(ea.w) && ia.somaV === e(ea.h), 'Painéis: ' + ia.horizontais.map(ka).join(' + ') + ' = ' + ka(ia.somaH) + ' mm; altura ' + ia.verticais.map(ka).join(' + ') + ' = ' + ka(ia.somaV) + ' mm');
var la = ia.xs.filter(function (pa) { return pa > ga.x + 0.01 && pa < ga.x + ga.w - 0.01; }), ma = ia.ys.filter(function (pa) { return pa > ga.y + 0.01 && pa < ga.y + ga.h - 0.01; });
ja('carimbo', !la.length && !ma.length, la.length || ma.length ? 'A dobra corta o carimbo a ' + ka(la.length ? la[la.length - 1] - ga.x : ma[0] - ga.y) + ' mm da borda dele. Use o perfil recomendado.' : 'Nenhuma dobra passa por dentro do carimbo');
var na = s(ea, ca.perfil);
ja('face', na.w <= da.dobra.encadernado + 0.01 && na.h <= da.dobra.altura + da.dobra.folgaTopo, 'Dobrada fica com ' + ka(na.w) + ' × ' + ka(na.h) + ' mm');
var oa = na.faixas[0]; ja('carimboNaFace', ga.x >= oa.folhaX - 0.01 && ga.y >= na.topo - 0.01, ga.x >= oa.folhaX - 0.01 && ga.y >= na.topo - 0.01 ? 'O carimbo fica inteiro na face' : 'O carimbo não fica inteiro na face');
return { ok: ha.every(function (pa) { return pa.ok; }), itens: ha };
}
var T = 0.716;
function U(ba, ca) {
ca = ca || {}; var da = [];
ba.linhas.forEach(function (ea) { da.push('<line x1="' + ea.x1 + '" y1="' + ea.y1 + '" x2="' + ea.x2 + '" y2="' + ea.y2 + '" stroke="#111" stroke-width="' + ea.e + '"' + (ea.tr ? ' stroke-dasharray="' + ea.tr.join(' ') + '"' : '') + '/>'); });
ba.textos.forEach(function (ea) { da.push('<text x="' + ea.x + '" y="' + ea.y + '" font-size="' + (Math.round(ea.h / T * 1000) / 1000) + '" text-anchor="' + (ea.al === 'C' ? 'middle' : 'start') + '" fill="' + ea.cor + '">' + f(ea.s) + '</text>'); });
if (ba.qr && !ba.qr.noCarimbo) da.push(W(ba.qr));
if (ca.editor) ba.guia.forEach(function (ea) { da.push('<line data-pv-guia="1" x1="' + ea.x1 + '" y1="' + ea.y1 + '" x2="' + ea.x2 + '" y2="' + ea.y2 + '" stroke="#1a6cb5" stroke-opacity="0.55" stroke-width="0.35" stroke-dasharray="6 3"/>'); });
return da.join('');
}
var V = 1.9;
function W(ba, ca) {
var da = ba.tam / ba.n, ea = function (ja) { return Math.round(ja * 1000) / 1000; };
if (ca) {
var fa = ba.tam + 2 * V, ga = fa / (ba.n + 8), ha = ba.x - V, ia = ba.y - V;
return '<rect data-fn-placa="1" x="' + ea(ha) + '" y="' + ea(ia) + '" width="' + ea(fa) + '" height="' + ea(fa) + '" fill="#fff"/>' + W({ x: ha + 4 * ga, y: ia + 4 * ga, tam: ba.n * ga, n: ba.n, faixas: ba.faixas });
}
return '<rect x="' + ea(ba.x) + '" y="' + ea(ba.y) + '" width="' + ea(ba.tam) + '" height="' + ea(ba.tam) + '" fill="#fff"/>' + ba.faixas.map(function (ja) { return '<rect x="' + ea(ba.x + ja.x * da) + '" y="' + ea(ba.y + ja.y * da) + '" width="' + ea(ja.w * da) + '" height="' + ea(da * 1.02) + '" fill="#000"/>'; }).join('');
}
function X(ba) { return { ok: true, w: ba.n, h: ba.n, retangulos: ba.faixas.map(function (ca) { return { x: ca.x, y: ca.y, w: ca.w, h: 1, rgb: 0 }; }) }; }
function Y(ba) {
var ca = ba.norma, da = ba.papel, ea = ba.moldura, fa = ba.carimbo, ga = r(da, ca.perfil), ha = da.w * 0.03, ia = Math.max(da.w, da.h) * 0.026, ja = ca.dobra ? ia * 1.6 : 0, ka = [], la = 0, ma = Math.max(da.w, da.h) / 420;
ka.push('<rect x="0" y="0" width="' + da.w + '" height="' + da.h + '" fill="#fff" stroke="#8a97a6" stroke-width="' + e(ma) + '"/>');
ka.push('<rect x="' + ea.x + '" y="' + ea.y + '" width="' + ea.w + '" height="' + ea.h + '" fill="none" stroke="#111" stroke-width="' + e(ma * 1.6) + '"/>');
if (!ba.semColuna) ka.push('<line x1="' + ba.coluna.x + '" y1="' + ea.y + '" x2="' + ba.coluna.x + '" y2="' + fa.y + '" stroke="#111" stroke-width="' + e(ma) + '"/>');
ka.push('<rect data-fn-carimbo="1" x="' + fa.x + '" y="' + fa.y + '" width="' + fa.w + '" height="' + fa.h + '" fill="#cfe0ef" stroke="#00406A" stroke-width="' + e(ma * 1.2) + '"/><text x="' + e(fa.x + fa.w / 2) + '" y="' + e(fa.y + fa.h / 2 + ia * 0.4) + '" font-size="' + e(ia) + '" text-anchor="middle" fill="#00406A">carimbo</text>');
if (ca.dobra) {
ga.xs.forEach(function (na) { ka.push('<line data-fn-dobra="x" x1="' + na + '" y1="0" x2="' + na + '" y2="' + da.h + '" stroke="#1a6cb5" stroke-width="' + e(ma) + '" stroke-dasharray="' + e(ma * 6) + ' ' + e(ma * 3) + '"/>'); });
ga.ys.forEach(function (na) { ka.push('<line data-fn-dobra="y" x1="0" y1="' + na + '" x2="' + da.w + '" y2="' + na + '" stroke="#1a6cb5" stroke-width="' + e(ma) + '" stroke-dasharray="' + e(ma * 6) + ' ' + e(ma * 3) + '"/>'); });
if (ga.triangular) ka.push('<line x1="' + ga.triangular.x + '" y1="0" x2="0" y2="' + ga.triangular.y + '" stroke="#1a6cb5" stroke-width="' + e(ma) + '" stroke-dasharray="' + e(ma * 3) + ' ' + e(ma * 2) + '"/>');
ga.horizontais.forEach(function (na) { ka.push('<text x="' + e(la + na / 2) + '" y="' + e(-ia * 0.45) + '" font-size="' + e(ia) + '" text-anchor="middle" fill="#1a6cb5">' + String(e(na)).replace('.', ',') + '</text>'); la += na; });
}
return '<svg xmlns="http://www.w3.org/2000/svg" data-fn-mini="1" viewBox="' + e(-ha) + ' ' + e(-ha - ja) + ' ' + e(da.w + 2 * ha) + ' ' + e(da.h + 2 * ha + ja) + '" style="display:block;width:100%;max-height:190px;letter-spacing:normal;font-family:Arial,Helvetica,sans-serif">' + ka.join('') + '</svg>';
}
function Z(ba, ca, da, ea) {
var fa = s(ba, ca), ga = ea || 'fnd', ha = '<rect x="0" y="0" width="' + fa.w + '" height="' + fa.h + '" fill="#fff"/>', ia = '';
fa.faixas.slice().reverse().forEach(function (ja, ka) {
if (ja.frente) { ia += '<clipPath id="' + ga + ka + '"><rect x="' + ja.x + '" y="0" width="' + ja.w + '" height="' + fa.h + '"/></clipPath>'; ha += '<g clip-path="url(#' + ga + ka + ')"><g transform="translate(' + e(ja.x - ja.folhaX) + ' ' + e(-fa.topo) + ')">' + da + '</g></g>'; }
if (ja.x > 0) ha += '<line x1="' + ja.x + '" y1="0" x2="' + ja.x + '" y2="' + fa.h + '" stroke="#8a97a6" stroke-width="0.5"/>';
});
return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" data-fn-face="1" viewBox="-3 -3 ' + e(fa.w + 6) + ' ' + e(fa.h + 6) + '" style="display:block;width:100%;letter-spacing:normal;font-family:Arial,Helvetica,sans-serif"><defs>' + ia + '</defs>' + ha + '<rect x="0" y="0" width="' + fa.w + '" height="' + fa.h + '" fill="none" stroke="#5b6774" stroke-width="0.6"/></svg>';
}
function _(ba) {
if (!ba || !ba.norma || !ba.norma.tabela) return ba;
var ca = {}; Object.keys(ba).forEach(function (da) { ca[da] = ba[da]; }); ca.tabela = ba.norma.tabela; ca.fonte = ba.norma.fonte; return ca;
}
function $(ba, ca) {
var da = a.Prancha || (typeof require === 'function' ? require('./prancha.js') : null), ea = da.normalizar(ba), fa = [];
if (m(ea)) return { pr: ea, fora: fa, mudou: false };
var ga = ea.norma ? k(ea.norma) : i(ca); ga.ativa = true; ea.norma = ga; delete ea.margens;
ea.folhas.forEach(function (ha) { if (!ha.imagemInteira) da.encaixarBlocos(ha, da.geometriaDe(ea, ha).area).forEach(function (ia) { fa.push({ folha: ha.n, titulo: ia.titulo }); }); });
return { pr: ea, fora: fa, mudou: true };
}
var aa = { dados: b, padrao: i, normalizar: k, ativa: m, paraConjuntoNovo: l, assinaturaLigada: o, marcaPropria: n, paineis: p, alturas: q, dobras: r, dobrada: s,
geometria: w, decorar: v, elementos: J, endereco: y, qrDaFolha: z, carimbo: M, conferir: S, letra: A, vagaTopo: H,
svg: U, svgQr: W, rasterQr: X, miniatura: Y, svgDobrada: Z, penasNaNorma: _, atualizar: $, LIGA: h };
a.FolhaNorma = aa;
if (typeof module !== 'undefined' && module.exports) module.exports = aa;
})(typeof window !== 'undefined' ? window : this);
