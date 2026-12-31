/*RA:052d3232503eb7e615553e5162b4946a:5e963e5744cea7bbb8cae622badb90a4*/
(function (a) {
"use strict";
function b(Y, Z) { if (a[Y]) return a[Y]; if (typeof require === "function") { try { return require(Z); } catch (_) {} } return null; }
function c() { return b("InfEixo", "./infeixo.js"); }
function d() { return b("InfEixoPerfil", "./infeixoperfil.js"); }
function e() { return b("InfEixoSecao", "./infeixosecao.js"); }
function f() { return b("InfViaSecao", "./infviasecao.js"); }
function g() { return b("BimTerreno", "./bimterreno.js"); }
function h() { return b("InfTerraBruckner", "./infterrabruckner.js"); }
function i() { return b("InfTerraplenagem", "./infterraplenagem.js"); }
function j(Y) { return typeof Y === "number" && isFinite(Y); }
function k(Y, Z) { if (Y == null || Y === "") return Z; var _ = Number(String(Y).replace(",", ".")); return isFinite(_) ? _ : Z; }
function l(Y) { return Array.isArray(Y) ? Y : []; }
function m(Y, Z) { return j(Y) ? (Math.round(Y * Math.pow(10, Z)) / Math.pow(10, Z)).toFixed(Z).replace(".", ",") : "—"; }
var n = { passo: 10, corteH: 1.0, aterroH: 1.5, passoPe: 0.25, distMax: 80 };
function o(Y, Z, _, $, aa) {
var ba = $ - Z; if (ba <= 1e-12) return;
function ca(ea, fa, ga, ha, ia) {
var ja = Math.abs(fa), ka = Math.abs(ha), la = ga - ea; if (la <= 1e-15) return;
var ma = (ja + ka) / 2 * la, na = la / 6 * (ja * (2 * ea + ga) + ka * (ea + 2 * ga));
if (ia > 0) { Y.cA += ma; Y.cM += na; } else { Y.aA += ma; Y.aM += na; }
}
if (_ >= 0 && aa >= 0) ca(Z, _, $, aa, 1);
else if (_ <= 0 && aa <= 0) ca(Z, _, $, aa, -1);
else { var da = Z + ba * _ / (_ - aa); if (_ > 0) { ca(Z, _, da, 0, 1); ca(da, 0, $, aa, -1); } else { ca(Z, _, da, 0, -1); ca(da, 0, $, aa, 1); } }
}
function p(Y, Z, _, $) {
var aa = d(), ba = { cA: 0, cM: 0, aA: 0, aM: 0, falhas: 0 };
function ca(ta) { return [Z.x + _[0] * ta, Z.z + _[1] * ta]; }
function da(ta) { var ua = ca(ta); return aa.cotaTol(Y, ua[0], ua[1], Z.x, Z.z); }
for (var ea = 0; ea + 1 < $.length; ea++) {
var fa = $[ea], ga = $[ea + 1], ha = ga.off - fa.off; if (ha <= 1e-9) continue;
var ia = ca(fa.off), ja = ca(ga.off), ka = aa.cruzamentos(Y, ia[0], ia[1], ja[0], ja[1]), la = [fa.off], ma;
for (ma = 0; ma < ka.length; ma++) { var na = fa.off + ka[ma] * ha; if (na - la[la.length - 1] > 1e-9 && ga.off - na > 1e-9) la.push(na); }
la.push(ga.off);
var oa = function (ta) { return fa.y + (ga.y - fa.y) * (ta - fa.off) / ha; };
var pa = null, qa = null;
for (ma = 0; ma < la.length; ma++) {
var ra = da(la[ma]), sa = ra == null ? null : ra - oa(la[ma]);
if (ma > 0) { if (sa == null || pa == null) ba.falhas++; else o(ba, qa, pa, la[ma], sa); }
pa = sa; qa = la[ma];
}
}
return ba;
}
function q(Y, Z, _, $) {
var aa = [[0, 0]], ba = 0, ca = 0;
if (!(Z > 0 && _ > 0)) { aa.push([$, $ / Y]); return aa; }
var da = Z * Y;
while (ba < $ - 1e-9) {
var ea = Math.min(da, $ - ba); ba += ea; ca += ea / Y; aa.push([ba, ca]);
if (ba >= $ - 1e-9) break;
ea = Math.min(_, $ - ba); ba += ea; aa.push([ba, ca]);
}
return aa;
}
function r(Y, Z, _, $) {
if (!(Z > 0 && _ > 0)) return $ / Y;
var aa = Z * Y, ba = aa + _, ca = Math.floor($ / ba), da = $ - ca * ba;
return ca * Z + Math.min(da, aa) / Y;
}
function s(Y, Z, _, $, aa, ba, ca, da, ea) {
var fa = d();
function ga(Da) { var Ea = aa + $ * Da, Fa = [Z.x + _[0] * Ea, Z.z + _[1] * Ea]; return fa.cotaTol(Y, Fa[0], Fa[1], Z.x, Z.z); }
var ha = ga(0); if (ha == null) { da.push("Estaca " + ea + ": a borda da " + ($ > 0 ? "direita" : "esquerda") + " está fora da área levantada: sem talude."); return null; }
var ia = ha - ba;
if (Math.abs(ia) < 1e-9) return { tipo: "zero", dist: 0, pts: [{ off: aa, y: ba }] };
var ja = ia > 0, ka = ja ? ca.corteH : ca.aterroH, la = ja ? 1 : -1;
function ma(Da) { return ba + la * r(ka, ca.bAlturaH, ca.bLargura, Da); }
function na(Da) { var Ea = ga(Da); return Ea == null ? null : Ea - ma(Da); }
var oa = ca.passoPe, pa = 0, qa = ia, ra = false, sa = ca.distMax, ta = 0;
while (pa < sa) {
var ua = Math.min(sa, pa + oa), va = na(ua);
if (va == null) { da.push("Estaca " + ea + ": o talude da " + ($ > 0 ? "direita" : "esquerda") + " sai da área levantada: pé na borda do levantamento."); pa = ta = pa; ra = true; break; }
if ((qa > 0) !== (va > 0) || Math.abs(va) < 1e-12) {
var wa = pa, xa = ua, ya = qa;
for (var za = 0; za < 60; za++) { var Aa = (wa + xa) / 2, Ba = na(Aa); if (Ba == null) { xa = Aa; continue; } if ((ya > 0) === (Ba > 0)) { wa = Aa; ya = Ba; } else xa = Aa; }
pa = (wa + xa) / 2; ra = true; break;
}
ta = pa; pa = ua; qa = va;
}
if (!ra) { da.push("Estaca " + ea + ": o talude da " + ($ > 0 ? "direita" : "esquerda") + " não encontrou o terreno em " + m(sa, 0) + " m: pé limitado a esse alcance."); pa = sa; }
var Ca = q(ka, ca.bAlturaH, ca.bLargura, pa).map(function (Da) { return { off: aa + $ * Da[0], y: ba + la * Da[1] }; });
return { tipo: ja ? "corte" : "aterro", dist: pa, pts: Ca, H: ka };
}
function t(Y, Z, _) {
var $ = c(), aa = Math.min(0.25, _ / 4), ba = Math.max(Y.def.estacaInicial, Z - aa), ca = Math.min(Y.sFim, Z + aa);
if (ca - ba < 1e-9) return 0;
var da = $.coordenada(Y, ba, 0).az, ea = $.coordenada(Y, ca, 0).az, fa = ea - da;
while (fa > Math.PI) fa -= 2 * Math.PI; while (fa <= -Math.PI) fa += 2 * Math.PI;
return fa / (ca - ba);
}
function u(Y, Z, _) {
var $ = c(), aa = Y.passo > 0 ? Y.passo : n.passo, ba = [], ca = Z.def.estacaInicial, da = Z.sFim, ea;
var fa = Math.max(ca, j(Y.sIni) ? Y.sIni : ca), ga = Math.min(da, j(Y.sFim) ? Y.sFim : da);
$.estacas(Z, aa, true).forEach(function (oa) { ba.push({ s: oa.s, tipo: oa.tipo, rotulo: oa.rotulo }); });
l(_ && _.notaveis).forEach(function (oa) { if ((oa.tipo === "PCV" || oa.tipo === "PTV" || oa.tipo === "MAX" || oa.tipo === "MIN") && oa.s >= ca - 1e-9 && oa.s <= da + 1e-9) ba.push({ s: oa.s, tipo: oa.tipo, rotulo: oa.rotulo }); });
var ha = [];
x(Y).forEach(function (oa) { [oa.s0, oa.s1].forEach(function (pa) { if (j(pa) && pa > ca + 1e-9 && pa < da - 1e-9) { ba.push({ s: pa, tipo: "REGIAO", rotulo: "região" }); ha.push(pa); } }); if (oa.transicao > 0 && j(oa.s0)) ba.push({ s: Math.min(da, oa.s0 + oa.transicao), tipo: "REGIAO", rotulo: "fim da transição" }); });
l(Y.estacoesExtras).forEach(function (oa) { if (j(oa) && oa > fa + 1e-9 && oa < ga - 1e-9) ba.push({ s: oa, tipo: "MARCA", rotulo: "marca" }); });
ba.push({ s: fa, tipo: "ESTACA", rotulo: "" }); ba.push({ s: ga, tipo: "ESTACA", rotulo: "" });
ba = ba.filter(function (oa) { return oa.s >= fa - 1e-9 && oa.s <= ga + 1e-9; });
ba.sort(function (oa, pa) { return oa.s - pa.s; });
var ia = []; ba.forEach(function (oa) { var pa = ia[ia.length - 1]; if (pa && Math.abs(pa.s - oa.s) < 1e-6) { if (pa.tipo === "ESTACA" && oa.tipo !== "ESTACA") { pa.tipo = oa.tipo; pa.rotulo = oa.rotulo; } } else ia.push({ s: oa.s, tipo: oa.tipo, rotulo: oa.rotulo }); });
var ja = []; ia.forEach(function (oa) {
if (ha.some(function (pa) { return Math.abs(pa - oa.s) < 1e-6; })) { ja.push({ s: oa.s, tipo: oa.tipo, rotulo: oa.rotulo, lado: -1 }); ja.push({ s: oa.s, tipo: oa.tipo, rotulo: oa.rotulo, lado: 1 }); }
else ja.push({ s: oa.s, tipo: oa.tipo, rotulo: oa.rotulo, lado: 0 });
});
var ka = l(Y.cortes).filter(function (oa) { return j(oa.s0) && j(oa.s1) && oa.s1 > oa.s0; }).sort(function (oa, pa) { return oa.s0 - pa.s0; });
if (!ka.length) return ja;
var la = [], ma = fa;
ka.forEach(function (oa) { if (oa.s0 > ma + 1e-9) la.push([ma, oa.s0]); ma = Math.max(ma, oa.s1); });
if (ma < ga - 1e-9) la.push([ma, ga]);
var na = [];
la.forEach(function (oa, pa) {
var qa = false, ra = false;
ja.forEach(function (sa) { if (sa.s >= oa[0] - 1e-9 && sa.s <= oa[1] + 1e-9) { na.push({ s: sa.s, tipo: sa.tipo, rotulo: sa.rotulo, lado: sa.lado, ramo: pa }); if (Math.abs(sa.s - oa[0]) < 1e-9) qa = true; if (Math.abs(sa.s - oa[1]) < 1e-9) ra = true; } });
if (!qa) na.push({ s: oa[0], tipo: "MARCA", rotulo: "marca", lado: 0, ramo: pa }); if (!ra) na.push({ s: oa[1], tipo: "MARCA", rotulo: "marca", lado: 0, ramo: pa });
});
na.sort(function (oa, pa) { return oa.ramo - pa.ramo || oa.s - pa.s || oa.lado - pa.lado; });
return na;
}
function v(Y, Z) { return Y.regiao === Z.regiao && (Y.ramo || 0) === (Z.ramo || 0); }
function w(Y, Z, _) {
var $ = { E: false, D: false };
l(Y && Y.aberturas).forEach(function (aa) { if (Z >= k(aa.s0, 1e18) - 1e-7 && _ <= k(aa.s1, -1e18) + 1e-7) { if (aa.lado < 0) $.E = true; else $.D = true; } });
return $;
}
function x(Y) {
var Z = l(Y.regioes).map(function (_) { return { s0: k(_.s0, null), s1: k(_.s1, null), tipo: String(_.tipo), transicao: Math.max(0, k(_.transicao, 0)) }; }).filter(function (_) { return _.s0 != null && _.s1 != null && _.s1 > _.s0 && _.tipo; });
Z.sort(function (_, $) { return _.s0 - $.s0; }); return Z;
}
function y(Y, Z, _, $, aa) {
var ba = x(Y), ca = f(), da = null, ea;
for (ea = 0; ea < ba.length; ea++) { if (aa < 0 ? (Z > ba[ea].s0 + 1e-9 && Z <= ba[ea].s1 + 1e-9) : (aa > 0 ? (Z >= ba[ea].s0 - 1e-9 && Z < ba[ea].s1 - 1e-9) : (Z >= ba[ea].s0 - 1e-9 && Z <= ba[ea].s1 + 1e-9))) da = ea; }
var fa = Y.tipoPadrao, ga = da != null ? ba[da].tipo : fa;
if (da != null && ba[da].transicao > 0 && Z < ba[da].s0 + ba[da].transicao) {
var ha = da > 0 && ba[da - 1].s1 >= ba[da].s0 - 1e-6 ? ba[da - 1].tipo : fa, ia = _[ha], ja = _[ba[da].tipo], ka = (Z - ba[da].s0) / ba[da].transicao;
if (ia && ja && z(ia, ja)) return { id: ba[da].tipo + "~" + ha + "@" + (Math.round(ka * 1000) / 1000), tipo: A(ia, ja, ka), regiao: da, mistura: true };
if ($ && $.indexOf("transicao-" + da) < 0) { $.push("transicao-" + da); $.push("Região " + (da + 1) + ": as seções " + ha + " e " + ba[da].tipo + " têm estruturas diferentes; a mudança é brusca (sem transição)."); }
}
return { id: ga, tipo: _[ga], regiao: da == null ? -1 : da, mistura: false };
}
function z(Y, Z) {
function _($) { return $.map(function (aa) { return aa.tipo + (aa.tipo === "meio_fio" ? aa.sentido : ""); }).join("|"); }
return _(Y.lado) === _(Z.lado) && _(Y.ladoE) === _(Z.ladoE);
}
function A(Y, Z, _) {
var $ = f(), aa = $.clone(Z);
function ba(ca, da) { return ca + (da - ca) * _; }
["lado", "ladoE"].forEach(function (ca) { aa[ca].forEach(function (da, ea) { var fa = Y[ca][ea]; ["largura", "faixaServico", "faixaLivre", "faixaAcesso", "caimento", "altura", "topo", "base"].forEach(function (ga) { if (typeof da[ga] === "number" && typeof fa[ga] === "number") da[ga] = ba(fa[ga], da[ga]); }); if (da.tipo === "calcada") da.largura = da.faixaServico + da.faixaLivre + da.faixaAcesso; }); });
return aa;
}
function B(Y, Z, _) {
var $ = c(), aa = f(), ba = d(), ca = Y.avisos;
var da = y(Y.def, Z.s, Y.tipos, Y.avisosRegiao, Z.lado);
if (!da.tipo) return { s: Z.s, ok: false, motivo: "seção-tipo '" + da.id + "' não encontrada" };
var ea = Y.via(da.regiao >= 0 ? x(Y.def)[da.regiao].tipo : Y.def.tipoPadrao);
var fa = ea.secaoNoEixo(Z.s), ga = da.tipo;
var ha = Math.max(0, fa.larguraE - ea.secao.larguraE), ia = Math.max(0, fa.larguraD - ea.secao.larguraD);
var ja = { cotaEixo: fa.cotaEixo, iE: fa.iE, iD: fa.iD, larguraE: aa.larguraPista(ga.ladoE) + ha, larguraD: aa.larguraPista(ga.lado) + ia };
var ka = aa.perfil(ga, ja), la = aa.medidasSecao(ga, ka);
var ma = $.dirDireita(fa.az), na = $.estacaTxt(Z.s, Y.A.estaca);
var oa = { s: Z.s, estaca: na, tipoPonto: Z.tipo, rotulo: Z.rotulo, x: fa.x, z: fa.z, az: fa.az, cotaEixo: fa.cotaEixo, regime: fa.regime, tipoId: da.id, regiao: da.regiao, ramo: Z.ramo || 0, nn: ma, perfil: ka, medidas: la, tipoSecao: ga, k: 0, ok: true };
oa.medidasLado = { E: aa.medidasSecao(ga, { trechos: ka.trechos.filter(function (wa) { return wa.lado < 0; }) }), D: aa.medidasSecao(ga, { trechos: ka.trechos.filter(function (wa) { return wa.lado > 0; }) }) };
oa.k = t(Y.A, Z.s, Y.def.passo > 0 ? Y.def.passo : n.passo);
if (!Y.S) return oa;
var pa = ka.formacao.map(function (wa) { return { off: wa.off, y: wa.y }; });
var qa = p(Y.S, fa, ma, pa);
oa.plat = { cA: qa.cA, cM: qa.cM, aA: qa.aA, aM: qa.aM, falhas: qa.falhas };
var ra = ba.cotaTol(Y.S, fa.x, fa.z, fa.x, fa.z); oa.cotaTerreno = ra; oa.cotaVermelha = ra == null ? null : fa.cotaEixo - ra;
if (Y.tal.ativo) {
var sa = ka.formacao[0], ta = ka.formacao[ka.formacao.length - 1];
oa.taludeE = s(Y.S, fa, ma, -1, sa.off, sa.y, Y.tal, ca, na); oa.taludeD = s(Y.S, fa, ma, 1, ta.off, ta.y, Y.tal, ca, na);
[oa.taludeE, oa.taludeD].forEach(function (wa, xa) {
if (!wa) return;
var ya = wa.pts.map(function (Ga) { return { off: Ga.off, y: Ga.y }; }); if (xa === 0) ya.reverse();
var za = p(Y.S, fa, ma, ya); wa.cA = za.cA; wa.cM = za.cM; wa.aA = za.aA; wa.aM = za.aM; wa.falhas = za.falhas;
var Aa = 0, Ba = 0; for (var Ca = 0; Ca + 1 < wa.pts.length; Ca++) { var Da = wa.pts[Ca + 1].off - wa.pts[Ca].off, Ea = wa.pts[Ca + 1].y - wa.pts[Ca].y, Fa = Math.sqrt(Da * Da + Ea * Ea); Aa += Fa; Ba += Fa * (wa.pts[Ca].off + wa.pts[Ca + 1].off) / 2; }
wa.superficie = Aa; wa.superficieM = Ba;
});
}
var ua = oa.taludeE ? oa.taludeE.pts[oa.taludeE.pts.length - 1] : { off: ka.formacao[0].off, y: ka.formacao[0].y }, va = oa.taludeD ? oa.taludeD.pts[oa.taludeD.pts.length - 1] : { off: ka.formacao[ka.formacao.length - 1].off, y: ka.formacao[ka.formacao.length - 1].y };
oa.peE = { off: ua.off, x: fa.x + ma[0] * ua.off, z: fa.z + ma[1] * ua.off, y: ua.y }; oa.peD = { off: va.off, x: fa.x + ma[0] * va.off, z: fa.z + ma[1] * va.off, y: va.y };
oa.nn = ma;
return oa;
}
function C(Y, Z, _) {
_ = _ || {}; var $ = Date.now();
var aa = c(), ba = f(), ca = e(), da = [], ea = [];
var fa = { ok: false, avisos: da, pendencias: ea, estacoes: [], intervalos: [] };
if (!Y || !Y.A || !Y.A.ok) { fa.motivo = "Eixo inválido."; return fa; }
if (!Y.G || !Y.G.ok) { fa.motivo = "Greide inválido."; return fa; }
var ga = {}; Object.keys(Y.tipos || {}).forEach(function (qa) { ga[qa] = ba.normalizar(Y.tipos[qa]); });
if (!ga[Y.tipoPadrao]) { fa.motivo = "Seção-tipo padrão '" + Y.tipoPadrao + "' não encontrada."; return fa; }
var ha = { ativo: !Y.talude || Y.talude.ativo !== false, corteH: Math.max(0.1, k(Y.talude && Y.talude.corteH, n.corteH)), aterroH: Math.max(0.1, k(Y.talude && Y.talude.aterroH, n.aterroH)), bAlturaH: k(Y.talude && Y.talude.bAlturaH, 0), bLargura: k(Y.talude && Y.talude.bLargura, 0), passoPe: n.passoPe, distMax: Math.max(5, k(Y.talude && Y.talude.distMax, n.distMax)) };
if (ha.ativo && !(Y.talude && Y.talude.corteH != null && Y.talude.aterroH != null)) ea.push("Inclinação dos taludes: usado corte " + m(ha.corteH, 2) + " e aterro " + m(ha.aterroH, 2) + " (H:V) — valor inicial usual de projeto, confirmar com a geotecnia (não é norma). Estabilidade do talude não verificada.");
var ia = {};
function ja(qa) {
if (ia[qa]) return ia[qa];
var ra = ga[qa] || ga[Y.tipoPadrao];
var sa = ba.secaoParaVia(ra, { super: Y.super, superelevMax: Y.superelevMax, fonte: Y.fonteSuper });
var ta = ca.criarVia(Y.A, Y.G, sa); ia[qa] = ta; ta.avisos.forEach(function (ua) { if (da.indexOf(ua) < 0) da.push(ua); }); ta.pendencias.forEach(function (ua) { if (ea.indexOf(ua) < 0) ea.push(ua); });
return ta;
}
Object.keys(ga).forEach(function (qa) { var ra = ba.validar(ga[qa]); ra.avisos.forEach(function (sa) { da.push("Seção " + qa + ": " + sa); }); ra.pendencias.forEach(function (sa) { ea.push("Seção " + qa + ": " + sa); }); });
var ka = { def: Y, A: Y.A, G: Y.G, S: Z, tipos: ga, via: ja, tal: ha, avisos: da, avisosRegiao: [] };
var la = u(Y, Y.A, Y.G), ma = {}, na = _.mudou || null;
if (_.prev && _.prev.estacoes) _.prev.estacoes.forEach(function (qa) { ma[qa.s.toFixed(6) + "|" + qa.tipoId + "|" + (qa.ramo || 0)] = qa; });
var oa = 0, pa = 0;
la.forEach(function (qa) {
var ra = y(Y, qa.s, ga, null, qa.lado), sa = qa.s.toFixed(6) + "|" + ra.id + "|" + (qa.ramo || 0), ta = ma[sa];
var ua = !na || (qa.s >= k(na.s0, -Infinity) - 1e-9 && qa.s <= k(na.s1, Infinity) + 1e-9);
var va;
if (ta && !ua && _.prev && _.prev.S === Z) { va = ta; oa++; }
else { va = B(ka, qa); pa++; }
fa.estacoes.push(va);
});
ka.avisosRegiao.forEach(function (qa) { if (qa.indexOf("transicao-") !== 0) da.push(qa); });
fa.reutilizadas = oa; fa.refeitas = pa; fa.S = Z; fa.tipos = ga; fa.def = Y; fa.tal = ha;
if (!Z) { ea.push("Sem terreno: sem volumes de corte e aterro, sem talude."); }
D(fa, Y);
fa.ok = true; fa.ms = Date.now() - $;
fa.texto = "Corredor do eixo " + (Y.A.def.nome || "") + ": " + fa.estacoes.length + " seções (passo " + m(Y.passo > 0 ? Y.passo : n.passo, 1) + " m + pontos notáveis). Volume entre seções V = L·(Ā − k·M̄) (média das áreas exatas sobre a triangulação, com a correção de curvatura de Pappus); camadas com espessura vertical; plataforma até a formação (fundo das camadas), talude do bordo da formação até o terreno.";
return fa;
}
function D(Y, Z) {
var _ = Y.estacoes, $, aa = { corteP: 0, aterroP: 0, corteT: 0, aterroT: 0, taludeArea: 0, revestimento: 0, sarjeta: 0, calcada: 0, canteiro: 0, ciclo: 0, meioFioM: 0, sarjetaM: 0, concretoMeioFio: 0, camadas: {}, camadasCalcada: {}, comprimento: 0 };
Y.intervalos = [];
var ba = h(), ca = [];
for ($ = 0; $ < _.length; $++) {
var da = _[$], ea = null;
if ($ > 0) {
var fa = _[$ - 1], ga = da.s - fa.s;
if (ga > 1e-9 && fa.ok && da.ok && v(fa, da)) {
var ha = F(Z, fa.s, da.s);
ea = { de: fa.s, ate: da.s, L: ga, k: ha, estacaDe: fa.estaca, estacaAte: da.estaca };
var ia = function (ua, va, wa, xa) { return ga * ((ua + va) / 2 - ha * (wa + xa) / 2); };
var ja = w(Z, fa.s, da.s); if (ja.E || ja.D) ea.aberto = ja;
if (fa.plat && da.plat) {
ea.corteP = ia(fa.plat.cA, da.plat.cA, fa.plat.cM, da.plat.cM); ea.aterroP = ia(fa.plat.aA, da.plat.aA, fa.plat.aM, da.plat.aM);
var ka = 0, la = 0, ma = 0;
["taludeE", "taludeD"].forEach(function (ua) { var va = fa[ua], wa = da[ua]; if (!va || !wa || ja[ua.slice(-1)]) return; ka += ia(va.cA, wa.cA, va.cM, wa.cM); la += ia(va.aA, wa.aA, va.aM, wa.aM); ma += ga * ((va.superficie + wa.superficie) / 2 - ha * (va.superficieM + wa.superficieM) / 2); });
ea.corteT = ka; ea.aterroT = la; ea.taludeArea = ma;
aa.corteP += ea.corteP; aa.aterroP += ea.aterroP; aa.corteT += ka; aa.aterroT += la; aa.taludeArea += ma;
}
var na = fa.medidas, oa = da.medidas;
["revestimento", "sarjeta", "calcada", "canteiro", "ciclo"].forEach(function (ua) { var va = ia(na[ua].A, oa[ua].A, na[ua].M, oa[ua].M); ea[ua] = va; aa[ua] += va; });
Object.keys(na.camadas).forEach(function (ua) { var va = ia(na.camadas[ua].A, oa.camadas[ua] ? oa.camadas[ua].A : 0, na.camadas[ua].M, oa.camadas[ua] ? oa.camadas[ua].M : 0); aa.camadas[ua] = aa.camadas[ua] || { volume: 0, material: na.camadas[ua].material, nome: na.camadas[ua].nome, espessura: na.camadas[ua].espessura }; aa.camadas[ua].volume += va; (ea.camadas = ea.camadas || {})[ua] = va; });
Object.keys(na.camadasCalcada).forEach(function (ua) { var va = ia(na.camadasCalcada[ua].A, oa.camadasCalcada[ua] ? oa.camadasCalcada[ua].A : 0, na.camadasCalcada[ua].M, oa.camadasCalcada[ua] ? oa.camadasCalcada[ua].M : 0); aa.camadasCalcada[ua] = aa.camadasCalcada[ua] || { volume: 0, material: na.camadasCalcada[ua].material, nome: na.camadasCalcada[ua].nome, espessura: na.camadasCalcada[ua].espessura }; aa.camadasCalcada[ua].volume += va; });
aa.concretoMeioFio += ia(na.concretoMeioFio.A, oa.concretoMeioFio.A, na.concretoMeioFio.M, oa.concretoMeioFio.M);
var pa = E(fa, "meio_fio"), qa = E(da, "meio_fio"), ra = E(fa, "sarjeta"), sa = E(da, "sarjeta");
ea.meioFioM = ia(pa.n, qa.n, pa.m, qa.m); ea.sarjetaM = ia(ra.n, sa.n, ra.m, sa.m); aa.meioFioM += ea.meioFioM; aa.sarjetaM += ea.sarjetaM;
["E", "D"].forEach(function (ua) {
if (!ja[ua]) return;
var va = ua === "E" ? -1 : 1, wa = fa.medidasLado[ua], xa = da.medidasLado[ua];
["calcada", "sarjeta"].forEach(function (Fa) { var Ga = ia(wa[Fa].A, xa[Fa].A, wa[Fa].M, xa[Fa].M); ea[Fa] -= Ga; aa[Fa] -= Ga; });
Object.keys(wa.camadasCalcada).forEach(function (Fa) { var Ga = ia(wa.camadasCalcada[Fa].A, xa.camadasCalcada[Fa] ? xa.camadasCalcada[Fa].A : 0, wa.camadasCalcada[Fa].M, xa.camadasCalcada[Fa] ? xa.camadasCalcada[Fa].M : 0); aa.camadasCalcada[Fa].volume -= Ga; });
Object.keys(na.camadas).forEach(function (Fa) { var Ga = na.camadas[Fa].espessura, Ha = ia(wa.sarjeta.A * Ga, xa.sarjeta.A * Ga, wa.sarjeta.M * Ga, xa.sarjeta.M * Ga); aa.camadas[Fa].volume -= Ha; ea.camadas[Fa] -= Ha; });
var ya = ia(wa.concretoMeioFio.A, xa.concretoMeioFio.A, wa.concretoMeioFio.M, xa.concretoMeioFio.M); aa.concretoMeioFio -= ya;
var za = E(fa, "meio_fio", va), Aa = E(da, "meio_fio", va), Ba = E(fa, "sarjeta", va), Ca = E(da, "sarjeta", va);
var Da = ia(za.n, Aa.n, za.m, Aa.m), Ea = ia(Ba.n, Ca.n, Ba.m, Ca.m); ea.meioFioM -= Da; ea.sarjetaM -= Ea; aa.meioFioM -= Da; aa.sarjetaM -= Ea;
});
aa.comprimento += ga;
}
}
if (ea) Y.intervalos.push(ea);
if (da.plat) { ca.push({ s: da.s, volC: ea && ea.corteP != null ? ea.corteP + ea.corteT : 0, volA: ea && ea.aterroP != null ? ea.aterroP + ea.aterroT : 0, estaca: da.estaca }); }
}
Y.totais = aa; Y.volCorte = aa.corteP + aa.corteT; Y.volAterro = aa.aterroP + aa.aterroT;
var ta = k(Z.fh, null); if (ta == null || !(ta > 0)) { if (Y.estacoes.some(function (ua) { return ua.plat; })) Y.pendencias.push("Fh (fator de homogeneização) não informado: usado 1,000 — informar com a fonte (ensaio do solo)."); ta = 1; }
Y.fh = ta;
if (ca.length >= 2 && ba) { Y.linear = ba.linear(ca, { fh: ta }); Y.resumo = Y.linear.ok ? ba.resumo(Y.linear, { dmtBotaFora: Z.dmtBotaFora, dmtEmprestimo: Z.dmtEmprestimo }) : null; }
}
function E(Y, Z, _) {
var $ = 0, aa = 0;
Y.perfil.trechos.forEach(function (ba) {
if (ba.cls !== Z || (_ != null && ba.lado !== _)) return;
if (Z === "meio_fio") { $++; aa += ba.sinal > 0 ? (ba.lado > 0 ? ba.off0 : ba.off1) : (ba.lado > 0 ? ba.off0 : ba.off1); }
else { $++; aa += (ba.off0 + ba.off1) / 2; }
});
return { n: $, m: aa };
}
function F(Y, Z, _) {
return t(Y.A, (Z + _) / 2, _ - Z);
}
var G = { corte: "terra", aterro: "grama", zero: "grama" };
function H() { return b("InfFamilias", "./inffamilias.js"); }
function I(Y, Z) { var _ = Math.imul((Y * 73856093) ^ (Z * 19349663), 2654435761) >>> 0; return _ / 4294967296; }
function J(Y) { Y = Math.max(0, Math.min(1, Y)); return Y * Y * (3 - 2 * Y); }
function K(Y, Z) {
var _ = Y.perfil.pontos, $;
for ($ = 0; $ + 1 < _.length; $++) if (Z >= _[$].off - 1e-9 && Z <= _[$ + 1].off + 1e-9 && _[$ + 1].off - _[$].off > 1e-9) return _[$].y + (_[$ + 1].y - _[$].y) * (Z - _[$].off) / (_[$ + 1].off - _[$].off);
return _[_.length - 1].y;
}
function L(Y, Z) {
var _ = Y.pos.length / 3, $;
for ($ = 0; $ < Z.pos.length; $++) Y.pos.push(Z.pos[$]); for ($ = 0; $ < Z.nor.length; $++) Y.nor.push(Z.nor[$]); for ($ = 0; $ < Z.uv.length; $++) Y.uv.push(Z.uv[$]);
for ($ = 0; $ < Z.col.length; $++) Y.col.push(Z.col[$]); for ($ = 0; $ < Z.idx.length; $++) Y.idx.push(Z.idx[$] + _);
}
function M(Y, Z) {
Z = Z || {};
var _ = H(), $ = {}, aa = Y.estacoes, ba = Z.s0 != null ? Z.s0 : -Infinity, ca = Z.s1 != null ? Z.s1 : Infinity, da = 0;
var ea = Y.def && Y.def.tipos ? Y.def.tipos[Y.def.tipoPadrao] : null, fa = Z.sinalizacao || (ea && ea.sinalizacao) || null, ga = fa ? (fa.desgaste ? 1 : 0.3) : 1;
function ha(Ba, Ca, Da) {
var Ea = Ba + "|" + Ca + "|" + (Da || "");
if (!$[Ea]) {
$[Ea] = { id: Ea, cls: Ba, material: Ca, pos: [], nor: [], uv: [], col: [], idx: [] };
if (Da && _ && _.MATERIAIS[Da]) { var Fa = _.MATERIAIS[Da]; $[Ea].materialKey = Da; $[Ea].pbr = { slug: Fa.slug, cor: Fa.cor, rug: Fa.rug, metal: Fa.metal, tom: Fa.tom || null, soRelevo: !!Fa.soRelevo }; }
}
return $[Ea];
}
function ia(Ba, Ca, Da) { return _ ? _.materialDaClasse(Ba, Ca, Da) : null; }
function ja(Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja, Ka, La, Ma, Na) {
var Oa = Ba.pos.length / 3;
[Ca, Da, Fa, Ea].forEach(function ($a, ab) { Ba.pos.push($a[0], $a[1], $a[2]); });
var Pa = Da[0] - Ca[0], Qa = Da[1] - Ca[1], Ra = Da[2] - Ca[2], Sa = Ea[0] - Ca[0], Ta = Ea[1] - Ca[1], Ua = Ea[2] - Ca[2];
var Va = Qa * Ua - Ra * Ta, Wa = Ra * Sa - Pa * Ua, Xa = Pa * Ta - Qa * Sa, Ya = Math.sqrt(Va * Va + Wa * Wa + Xa * Xa) || 1;
if (Wa < 0) { Va = -Va; Wa = -Wa; Xa = -Xa; }
Va /= Ya; Wa /= Ya; Xa /= Ya;
for (var Za = 0; Za < 4; Za++) Ba.nor.push(Va, Wa, Xa);
var _a = [Ka == null ? 1 : Ka, La == null ? 1 : La, Na == null ? 1 : Na, Ma == null ? 1 : Ma]; _a.forEach(function ($a) { Ba.col.push($a, $a, $a); });
Ba.uv.push(Ga, Ia, Ha, Ia, Ha, Ja, Ga, Ja);
if (Wa >= 0) Ba.idx.push(Oa, Oa + 1, Oa + 2, Oa, Oa + 2, Oa + 3); else Ba.idx.push(Oa, Oa + 2, Oa + 1, Oa, Oa + 3, Oa + 2);
da++;
}
function ka(Ba, Ca, Da) { return [Ba.x + Ba.nn[0] * Ca, Da, Ba.z + Ba.nn[1] * Ca]; }
function la(Ba, Ca, Da) { return [Ba[0] + (Ca[0] - Ba[0]) * Da, Ba[1] + (Ca[1] - Ba[1]) * Da, Ba[2] + (Ca[2] - Ba[2]) * Da]; }
function ma(Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia) {
var Ja, Ka;
for (Ja = 0; Ja < Ha; Ja++) {
var La = Ja / Ha, Ma = (Ja + 1) / Ha, Na = Ca.s + (Da.s - Ca.s) * La, Oa = Ca.s + (Da.s - Ca.s) * Ma;
for (Ka = 0; Ka < Ga; Ka++) {
var Pa = Ka / Ga, Qa = (Ka + 1) / Ga;
function pt(Ra, Sa) { var Ta = ka(Ca, Ea.off0 + (Ea.off1 - Ea.off0) * Ra, Ea.y0 + (Ea.y1 - Ea.y0) * Ra), Ua = ka(Da, Fa.off0 + (Fa.off1 - Fa.off0) * Ra, Fa.y0 + (Fa.y1 - Fa.y0) * Ra); return la(Ta, Ua, Sa); }
function of(Ra, Sa) { return (Ea.off0 + (Ea.off1 - Ea.off0) * Ra) * (1 - Sa) + (Fa.off0 + (Fa.off1 - Fa.off0) * Ra) * Sa; }
ja(Ba, pt(Pa, La), pt(Qa, La), pt(Pa, Ma), pt(Qa, Ma), of(Pa, La), of(Qa, La), Na, Oa, Ia(of(Pa, La), Na, Pa), Ia(of(Qa, La), Na, Qa), Ia(of(Pa, Ma), Oa, Pa), Ia(of(Qa, Ma), Oa, Qa));
}
}
}
var na = { "-1": null, "1": null }, oa = !!_ && !Z.meioFioSimples;
function pa(Ba) {
var Ca = na[String(Ba)]; na[String(Ba)] = null; if (!Ca || Ca.pts.length < 2) return;
var Da = [0], Ea; for (Ea = 1; Ea < Ca.pts.length; Ea++) Da.push(Da[Ea - 1] + Math.sqrt(Math.pow(Ca.pts[Ea][0] - Ca.pts[Ea - 1][0], 2) + Math.pow(Ca.pts[Ea][2] - Ca.pts[Ea - 1][2], 2)));
function Fa(Ja) { var Ka = 1; while (Ka < Ca.ss.length - 1 && Ca.ss[Ka] < Ja) Ka++; var La = (Ja - Ca.ss[Ka - 1]) / ((Ca.ss[Ka] - Ca.ss[Ka - 1]) || 1); return Da[Ka - 1] + (Da[Ka] - Da[Ka - 1]) * Math.max(0, Math.min(1, La)); }
var Ga = []; l(Z.rebaixos).forEach(function (Ja) { if (Ja.lado !== Ba) return; var Ka = (Ja.largura || 1) / 2; if (Ja.s + Ka < Ca.ss[0] || Ja.s - Ka > Ca.ss[Ca.ss.length - 1]) return; Ga.push({ s0: Fa(Math.max(Ca.ss[0], Ja.s - Ka)), s1: Fa(Math.min(Ca.ss[Ca.ss.length - 1], Ja.s + Ka)), altura: Ja.altura == null ? 0 : Ja.altura, rampa: Ja.rampa == null ? 0.05 : Ja.rampa }); });
var Ha = _.meioFio(Ca.pts, { lado: Ba, altura: Ca.t.altura, topo: Ca.t.topo, base: Ca.t.base, raio: Ca.t.raio, embutido: Ca.t.embutido, rebaixos: Ga });
var Ia = ha("meio_fio", Ca.t.material || "concreto_liso_claro", ia("meio_fio", Ca.t.material || "concreto_liso_claro")); Ha.grupos.forEach(function (Ja) { L(Ia, Ja); }); da += Ha.medidas.nSegmentos;
}
for (var qa = 1; qa < aa.length; qa++) {
var ra = aa[qa - 1], sa = aa[qa];
if (!ra.ok || !sa.ok || !v(ra, sa) || sa.s - ra.s < 1e-9 || sa.s < ba || ra.s > ca || ra.perfil.trechos.length !== sa.perfil.trechos.length) { pa(-1); pa(1); continue; }
var ta = w(Y.def, ra.s, sa.s);
var ua = { "-1": false, "1": false };
ra.perfil.trechos.forEach(function (Ba, Ca) {
var Da = Ba.lado < 0 ? ta.E : ta.D;
if (Da && (Ba.cls === "meio_fio" || Ba.cls === "sarjeta" || Ba.cls === "calcada")) return;
var Ea = sa.perfil.trechos[Ca];
if (oa && Ba.cls === "meio_fio" && Ba.sinal > 0) {
var Fa = Ba.lado, Ga = Fa > 0 ? Ba.off0 : Ba.off1, Ha = Fa > 0 ? Ba.y0 : Ba.y1, Ia = Fa > 0 ? Ea.off0 : Ea.off1, Ja = Fa > 0 ? Ea.y0 : Ea.y1, Ka = na[String(Fa)];
if (!Ka || Ka.ult !== ra) { pa(Fa); Ka = na[String(Fa)] = { t: Ba, pts: [[ra.x + ra.nn[0] * Ga, Ha, ra.z + ra.nn[1] * Ga]], ss: [ra.s], ult: ra }; }
Ka.pts.push([sa.x + sa.nn[0] * Ia, Ja, sa.z + sa.nn[1] * Ia]); Ka.ss.push(sa.s); Ka.ult = sa; ua[String(Fa)] = true; return;
}
var La = N(Ba), Ma = N(Ea);
if (La.length !== Ma.length) return;
var Na = Ba.material || "concreto_liso_claro", Oa = ha(Ba.cls, Na, ia(Ba.cls, Na));
if (Ba.cls === "pista" || Ba.cls === "ciclo") {
var Pa = Ba.off1 - Ba.off0, Qa = (Ba.off0 + Ba.off1) / 2, Ra = Math.max(2, Math.ceil(Pa / 0.3)), Sa = Math.max(1, Math.ceil((sa.s - ra.s) / 2.5));
var Ta = ra.perfil.trechos[Ba.lado > 0 ? Ca + 1 : Ca - 1], Ua = Ta && Ta.cls === "sarjeta" ? (Ba.lado > 0 ? 1 : 0) : -1;
ma(Oa, ra, sa, Ba, Ea, Ra, Sa, function (_a, $a, ab) {
var bb = _ ? _.asfaltoVar(_a - Qa, $a, Pa) : 1; bb = 1 + (bb - 1) * ga;
if (Ua >= 0) { var cb = Ua === 1 ? 1 - ab : ab; bb *= 0.84 + 0.16 * J(cb * Pa / 0.18); }
return bb;
});
return;
}
if (Ba.cls === "sarjeta") {
var Va = Ba.off1 - Ba.off0, Wa = Math.max(3, Math.ceil(Va / 0.06)), Xa = Math.max(1, Math.ceil((sa.s - ra.s) / 2.5)), Ya = Ba.lado;
ma(Oa, ra, sa, Ba, Ea, Wa, Xa, function (_a, $a, ab) {
var bb = Ya > 0 ? ab * Va : (1 - ab) * Va, cb = Va - bb;
var db = 0.66 + 0.34 * J(bb / 0.2); db *= 0.9 + 0.1 * J(cb / 0.05);
return db * (1 + (I(Math.round($a * 2), 7) - 0.5) * 0.08);
});
return;
}
for (var Za = 0; Za + 1 < La.length; Za++) {
if (Math.abs(La[Za + 1][0] - La[Za][0]) < 1e-9 && Math.abs(La[Za + 1][1] - La[Za][1]) < 1e-9) continue;
ja(Oa, ka(ra, La[Za][0], La[Za][1]), ka(ra, La[Za + 1][0], La[Za + 1][1]), ka(sa, Ma[Za][0], Ma[Za][1]), ka(sa, Ma[Za + 1][0], Ma[Za + 1][1]), La[Za][0], La[Za + 1][0], ra.s, sa.s);
}
});
if (oa) { if (!ua["-1"]) pa(-1); if (!ua["1"]) pa(1); }
["E", "D"].forEach(function (Ba) {
if (ta[Ba]) return;
var Ca = Ba === "E" ? ra.perfil.trechos[0] : ra.perfil.trechos[ra.perfil.trechos.length - 1], Da = Ba === "E" ? sa.perfil.trechos[0] : sa.perfil.trechos[sa.perfil.trechos.length - 1];
var Ea = Ba === "E" ? Ca.off0 : Ca.off1, Fa = Ba === "E" ? Ca.y0 : Ca.y1, Ga = Ba === "E" ? Ca.yf0 : Ca.yf1, Ha = Ba === "E" ? Da.off0 : Da.off1, Ia = Ba === "E" ? Da.y0 : Da.y1, Ja = Ba === "E" ? Da.yf0 : Da.yf1;
ja(ha("parede", "concreto_liso_claro", ia("parede", "concreto_liso_claro")), ka(ra, Ea, Fa), ka(ra, Ea, Ga), ka(sa, Ha, Ia), ka(sa, Ha, Ja), 0, 1, ra.s, sa.s);
var Ka = ra["talude" + Ba], La = sa["talude" + Ba];
if (Ka && La && Ka.pts.length > 1 && La.pts.length > 1) {
var Ma = 6, Na = O(Ka.pts, Ma), Oa = O(La.pts, Ma), Pa = G[Ka.tipo] || "grama", Qa = ha("talude", Pa, ia("talude", Pa, Ka.tipo));
for (var Ra = 0; Ra + 1 < Ma; Ra++) ja(Qa, ka(ra, Na[Ra][0], Na[Ra][1]), ka(ra, Na[Ra + 1][0], Na[Ra + 1][1]), ka(sa, Oa[Ra][0], Oa[Ra][1]), ka(sa, Oa[Ra + 1][0], Oa[Ra + 1][1]), Na[Ra][0], Na[Ra + 1][0], ra.s, sa.s);
}
});
}
if (oa) { pa(-1); pa(1); }
if (fa && _) {
var va = null, wa = null, xa = 0.0035;
function faixaTinta(Ba, Ca, Da, Ea, Fa, Ga, Ha) {
var Ia = (Ea - Ca.s) / (Da.s - Ca.s), Ja = (Fa - Ca.s) / (Da.s - Ca.s), Ka = Ha / 2;
function La(Va, Wa) { return ka(Va, Wa, K(Va, Ga) + xa); }
function Ma(Va, Wa) { return ka(Va, Wa, K(Va, Ga) + 0.0004); }
var Na = la(La(Ca, Ga - Ka), La(Da, Ga - Ka), Ia), Oa = la(La(Ca, Ga + Ka), La(Da, Ga + Ka), Ia), Pa = la(La(Ca, Ga - Ka), La(Da, Ga - Ka), Ja), Qa = la(La(Ca, Ga + Ka), La(Da, Ga + Ka), Ja);
var Ra = la(Ma(Ca, Ga - Ka), Ma(Da, Ga - Ka), Ia), Sa = la(Ma(Ca, Ga + Ka), Ma(Da, Ga + Ka), Ia), Ta = la(Ma(Ca, Ga - Ka), Ma(Da, Ga - Ka), Ja), Ua = la(Ma(Ca, Ga + Ka), Ma(Da, Ga + Ka), Ja);
ja(Ba, Na, Oa, Pa, Qa, Ga - Ka, Ga + Ka, Ea, Fa, 1.04, 1.04, 1.04, 1.04);
ja(Ba, Ra, Na, Ta, Pa, Ga - Ka, Ga - Ka, Ea, Fa, 0.8, 0.8, 0.8, 0.8); ja(Ba, Sa, Oa, Ua, Qa, Ga + Ka, Ga + Ka, Ea, Fa, 0.8, 0.8, 0.8, 0.8);
}
function linhaCont(Ba, Ca, Da, Ea) {
for (var Fa = 1; Fa < aa.length; Fa++) {
var Ga = aa[Fa - 1], Ha = aa[Fa]; if (!Ga.ok || !Ha.ok || !v(Ga, Ha) || Ha.s - Ga.s < 1e-9 || Ha.s < ba || Ga.s > ca) continue;
if (Ea) { var Ia = w(Y.def, Ga.s, Ha.s); if (Ea < 0 ? Ia.E : Ia.D) continue; }
faixaTinta(Ba, Ga, Ha, Math.max(Ga.s, ba), Math.min(Ha.s, ca), Ca, Da);
}
}
function linhaTraco(Ba, Ca, Da, Ea, Fa) {
var Ga = aa.length ? aa[0].s : 0, Ha = Ea + Fa;
for (var Ia = 1; Ia < aa.length; Ia++) {
var Ja = aa[Ia - 1], Ka = aa[Ia]; if (!Ja.ok || !Ka.ok || !v(Ja, Ka) || Ka.s - Ja.s < 1e-9 || Ka.s < ba || Ja.s > ca) continue;
for (var La = Math.floor((Ja.s - Ga) / Ha) - 1; Ga + La * Ha < Ka.s; La++) {
var Ma = Ga + La * Ha + Fa / 2, Na = Ma + Ea, Oa = Math.max(Ma, Ja.s, ba), Pa = Math.min(Na, Ka.s, ca);
if (Pa - Oa > 0.05) faixaTinta(Ba, Ja, Ka, Oa, Pa, Ca, Da);
}
}
}
var ya = fa.largura;
if (fa.central !== "nenhuma") {
va = ha("marcacao", "faixa_amarela", "faixa_amarela");
if (fa.central === "dupla") { linhaCont(va, -ya, ya, 0); linhaCont(va, ya, ya, 0); }
else if (fa.central === "continua") linhaCont(va, 0, ya, 0);
else linhaTraco(va, 0, ya, fa.traco, fa.vao);
}
if (fa.bordas) {
wa = ha("marcacao", "faixa_branca", "faixa_branca");
var za = null, Aa = null; aa.forEach(function (Ba) { if (Ba.ok && za == null) { var Ca = Ba.perfil.trechos.filter(function (Da) { return Da.cls === "pista"; }); if (Ca.length) { za = Math.max.apply(null, Ca.map(function (Da) { return Da.off1; })); Aa = Math.min.apply(null, Ca.map(function (Da) { return Da.off0; })); } } });
if (za != null) { linhaCont(wa, za - 0.15, ya, 1); linhaCont(wa, Aa + 0.15, ya, -1); }
}
}
return { grupos: Object.keys($).map(function (Ba) { return $[Ba]; }).filter(function (Ba) { return Ba.idx.length; }), nQuads: da };
}
function N(Y) { return Y.sub ? Y.sub : [[Y.off0, Y.y0], [Y.off1, Y.y1]]; }
function O(Y, Z) {
var _ = [], $ = Y.length, aa = 0, ba = [0], ca; for (ca = 1; ca < $; ca++) { aa += Math.abs(Y[ca].off - Y[ca - 1].off) + 1e-12; ba.push(aa); }
for (ca = 0; ca < Z; ca++) { var da = aa * ca / (Z - 1), ea = 1; while (ea < $ - 1 && ba[ea] < da) ea++; var fa = (da - ba[ea - 1]) / (ba[ea] - ba[ea - 1] || 1); _.push([Y[ea - 1].off + (Y[ea].off - Y[ea - 1].off) * fa, Y[ea - 1].y + (Y[ea].y - Y[ea - 1].y) * fa]); }
return _;
}
function P(Y, Z, _) { return ((Z[0] - Y[0]) * (_[1] - Y[1]) - (_[0] - Y[0]) * (Z[1] - Y[1])) / 2; }
function Q(Y, Z, _) {
var $ = [], aa = [], ba = Y.length, ca;
function da(ka) { return (_[0] - Z[0]) * (ka[1] - Z[1]) - (_[1] - Z[1]) * (ka[0] - Z[0]); }
for (ca = 0; ca < ba; ca++) {
var ea = Y[ca], fa = Y[(ca + 1) % ba], ga = da(ea), ha = da(fa);
if (ga >= 0) $.push(ea); if (ga <= 0) aa.push(ea);
if ((ga > 0 && ha < 0) || (ga < 0 && ha > 0)) { var ia = ga / (ga - ha), ja = [ea[0] + (fa[0] - ea[0]) * ia, ea[1] + (fa[1] - ea[1]) * ia]; $.push(ja); aa.push(ja); }
}
return { dentro: $, fora: aa };
}
function R(Y, Z) {
var _ = [], $ = Y, aa;
for (aa = 0; aa < 3 && $.length >= 3; aa++) {
var ba = Q($, Z[aa], Z[(aa + 1) % 3]);
if (ba.fora.length >= 3 && Math.abs(S(ba.fora)) > 1e-9) _.push(ba.fora);
$ = ba.dentro;
}
return _;
}
function S(Y) { var Z = 0, _ = Y.length; for (var $ = 0; $ < _; $++) { var aa = Y[$], ba = Y[($ + 1) % _]; Z += aa[0] * ba[1] - ba[0] * aa[1]; } return Z / 2; }
function T(Y, Z) {
var _ = null; Y.perfil.trechos.forEach(function (aa) { if (aa.cls === "meio_fio" && aa.lado === Z && !_) _ = aa; });
var $ = _ ? (Z > 0 ? _.off0 : _.off1) : (Z > 0 ? Y.perfil.offD : Y.perfil.offE);
return [Y.x + Y.nn[0] * $, Y.z + Y.nn[1] * $];
}
function U(Y) {
var Z = Y.map(function (ka) { return ka.slice(); }), _ = [], $, aa = 0;
if (Z.length < 3) return _;
if (S(Z) < 0) Z.reverse();
function ba(ka, la, ma, na) { var oa = P(ka, la, ma), pa = P(ka, ma, na), qa = P(ka, na, la); return !((oa < -1e-12 || pa < -1e-12 || qa < -1e-12) && (oa > 1e-12 || pa > 1e-12 || qa > 1e-12)); }
while (Z.length > 3 && aa++ < 20000) {
$ = Z.length; var ca = false;
for (var da = 0; da < $; da++) {
var ea = Z[(da + $ - 1) % $], fa = Z[da], ga = Z[(da + 1) % $];
if (P(ea, fa, ga) <= 1e-12) continue;
var ha = true; for (var ia = 0; ia < $; ia++) { if (ia === da || ia === (da + 1) % $ || ia === (da + $ - 1) % $) continue; var ja = Z[ia]; if ((ja[0] === ea[0] && ja[1] === ea[1]) || (ja[0] === fa[0] && ja[1] === fa[1]) || (ja[0] === ga[0] && ja[1] === ga[1])) continue; if (ba(ja, ea, fa, ga)) { ha = false; break; } }
if (!ha) continue;
_.push([ea, fa, ga]); Z.splice(da, 1); ca = true; break;
}
if (!ca) { _.push([Z[0], Z[1], Z[2]]); Z.splice(1, 1); }
}
if (Z.length === 3 && Math.abs(P(Z[0], Z[1], Z[2])) > 1e-12) _.push([Z[0], Z[1], Z[2]]);
return _;
}
function V(Y, Z, _) {
var $ = { removidos: {}, pecas: [] }; if (!Y || !Y.ok) return $;
var aa = (Array.isArray(Z) ? Z : [Z]).filter(function (fa) { return fa && fa.estacoes; }), ba = [], ca;
if (!aa.length && !l(_).length) return $;
aa.forEach(function (fa) { var ga = fa.estacoes;
for (ca = 1; ca < ga.length; ca++) {
var ha = ga[ca - 1], ia = ga[ca]; if (!ha.ok || !ia.ok || !ha.peE || !ia.peE || !v(ha, ia) || ia.s - ha.s < 1e-9) continue;
var ja = w(fa.def, ha.s, ia.s), ka = ja.E ? T(ha, -1) : [ha.peE.x, ha.peE.z], la = ja.E ? T(ia, -1) : [ia.peE.x, ia.peE.z], ma = ja.D ? T(ha, 1) : [ha.peD.x, ha.peD.z], na = ja.D ? T(ia, 1) : [ia.peD.x, ia.peD.z];
var oa = [ka, la, na, ma];
[[oa[0], oa[1], oa[2]], [oa[0], oa[2], oa[3]]].forEach(function (pa) { var qa = P(pa[0], pa[1], pa[2]); if (Math.abs(qa) < 1e-10) return; ba.push(qa > 0 ? pa : [pa[0], pa[2], pa[1]]); });
}
});
l(_).forEach(function (fa) { U(fa).forEach(function (ga) { var ha = P(ga[0], ga[1], ga[2]); if (Math.abs(ha) < 1e-10) return; ba.push(ha > 0 ? ga : [ga[0], ga[2], ga[1]]); }); });
var da = 20, ea = {};
ba.forEach(function (fa, ga) {
var ha = Math.min(fa[0][0], fa[1][0], fa[2][0]), ia = Math.max(fa[0][0], fa[1][0], fa[2][0]), ja = Math.min(fa[0][1], fa[1][1], fa[2][1]), ka = Math.max(fa[0][1], fa[1][1], fa[2][1]);
for (var la = Math.floor(ha / da); la <= Math.floor(ia / da); la++) for (var ma = Math.floor(ja / da); ma <= Math.floor(ka / da); ma++) (ea[la + "|" + ma] = ea[la + "|" + ma] || []).push(ga);
});
Y.T.forEach(function (fa, ga) {
var ha = [Y.P[fa[0]], Y.P[fa[1]], Y.P[fa[2]]], ia = Math.min(ha[0][0], ha[1][0], ha[2][0]), ja = Math.max(ha[0][0], ha[1][0], ha[2][0]), ka = Math.min(ha[0][1], ha[1][1], ha[2][1]), la = Math.max(ha[0][1], ha[1][1], ha[2][1]);
var ma = {}, na = [], oa, pa;
for (oa = Math.floor(ia / da); oa <= Math.floor(ja / da); oa++) for (pa = Math.floor(ka / da); pa <= Math.floor(la / da); pa++) { var qa = ea[oa + "|" + pa]; if (qa) qa.forEach(function (ya) { if (!ma[ya]) { ma[ya] = 1; na.push(ya); } }); }
if (!na.length) return;
var ra = [[ha[0][0], ha[0][1]], [ha[1][0], ha[1][1]], [ha[2][0], ha[2][1]]]; if (P(ra[0], ra[1], ra[2]) < 0) ra = [ra[0], ra[2], ra[1]];
var sa = [ra], ta = false;
na.forEach(function (ya) {
var za = ba[ya], Aa = [];
sa.forEach(function (Ba) {
var Ca = Math.min(za[0][0], za[1][0], za[2][0]), Da = Math.max(za[0][0], za[1][0], za[2][0]), Ea = Math.min(za[0][1], za[1][1], za[2][1]), Fa = Math.max(za[0][1], za[1][1], za[2][1]), Ga = 1e18, Ha = -1e18, Ia = 1e18, Ja = -1e18;
Ba.forEach(function (Na) { Ga = Math.min(Ga, Na[0]); Ha = Math.max(Ha, Na[0]); Ia = Math.min(Ia, Na[1]); Ja = Math.max(Ja, Na[1]); });
if (Ha < Ca || Ga > Da || Ja < Ea || Ia > Fa) { Aa.push(Ba); return; }
var Ka = R(Ba, za); var La = Math.abs(S(Ba)), Ma = 0; Ka.forEach(function (Na) { Ma += Math.abs(S(Na)); });
if (Ma < La - 1e-9) ta = true;
Ka.forEach(function (Na) { Aa.push(Na); });
});
sa = Aa;
});
if (!ta) return;
$.removidos[ga] = 1;
var ua = Y.P[fa[0]], va = Y.P[fa[1]], wa = Y.P[fa[2]], xa = i().plano3([ua[0], ua[1], ua[2]], [va[0], va[1], va[2]], [wa[0], wa[1], wa[2]]);
sa.forEach(function (ya) {
if (ya.length < 3 || Math.abs(S(ya)) < 1e-9) return;
var za = function (Ba) { return xa.a + xa.b * Ba[0] + xa.c * Ba[1]; };
for (var Aa = 1; Aa + 1 < ya.length; Aa++) $.pecas.push([ya[0][0], za(ya[0]), ya[0][1], ya[Aa][0], za(ya[Aa]), ya[Aa][1], ya[Aa + 1][0], za(ya[Aa + 1]), ya[Aa + 1][1]]);
});
});
return $;
}
function W(Y) {
var Z = [];
Y.estacoes.forEach(function (_, $) {
var aa = $ > 0 ? Y.intervalos.filter(function (ba) { return Math.abs(ba.ate - _.s) < 1e-9; })[0] : null;
Z.push({ estaca: _.estaca, s: _.s, cotaEixo: _.cotaEixo, cotaTerreno: _.cotaTerreno, cotaVermelha: _.cotaVermelha, regime: _.regime, larguraTotal: _.perfil.larguraTotal, peE: _.taludeE ? _.taludeE.dist : null, peD: _.taludeD ? _.taludeD.dist : null,
corte: _.plat ? _.plat.cA : null, aterro: _.plat ? _.plat.aA : null, volCorte: aa && aa.corteP != null ? aa.corteP + aa.corteT : null, volAterro: aa && aa.aterroP != null ? aa.aterroP + aa.aterroT : null });
});
return Z;
}
var X = { VERSAO: 1, PADROES: n, calcular: C, malha: M, recorteTerreno: V, tabela: W, integra: p, acharPe: s, tipoEm: y, curvatura: t, desnivel: r, agregar: D, triangular: U, aberto: w, facePt: T, mesmo: v };
a.InfViaCorredor = X;
if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
