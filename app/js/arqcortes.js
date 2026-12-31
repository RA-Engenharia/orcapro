/*RA:70baf9e65eea0ff8eb0f57acb9305803:4b15d814facce232c4d0c5309b9e1e83*/
(function (a) {
"use strict";
function b(R, S) {
if (a[R]) return a[R];
if (typeof require === "function") { try { return require(S); } catch (T) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqGeo", "./arqgeo.js"); }
function e() { return b("BimTerreno", "./bimterreno.js"); }
function f() { return b("AcoPranchas", "./acopranchas.js"); }
function g(R) { return Array.isArray(R) ? R : []; }
function h(R) { return R == null ? "" : String(R); }
function i(R, S) { var T = Number(R); return R != null && R !== "" && isFinite(T) ? T : S; }
function j(R, S) { return Math.sqrt(R * R + S * S); }
var k = { existente: 1, novo: 1 };
function l(R, S, T) {
var U = d(), V = R.caixa, W = (S || R).ambientes || [], X = R.vaos || [], Y;
function Z(da, ea) {
var fa = 0;
W.forEach(function (ga) { var ha = ga.bbox; if (!ha) return; if (da === "x" ? (ea > ha[1] + 0.2 && ea < ha[3] - 0.2) : (ea > ha[0] + 0.2 && ea < ha[2] - 0.2)) fa += 1; });
X.forEach(function (ga) { if (!k[ga.status]) return; if (Math.abs((da === "x" ? ga.z : ga.x) - ea) < ga.largura / 2 - 0.05) fa += 0.5; });
W.forEach(function (ga) { var ha = ga.bbox; if (!ha) return; var ia = da === "x" ? ga.cz : ga.cx; if (Math.abs(ia - ea) < 0.7) fa -= 0.6; });
if (Math.abs(ea - (da === "x" ? (V[1] + V[3]) / 2 : (V[0] + V[2]) / 2)) < 0.8) fa -= 0.7;
(R.moveis || []).forEach(function (ga) { var ha = U.bbox(ga.pts); if (ha && (da === "x" ? (ea > ha[1] && ea < ha[3]) : (ea > ha[0] && ea < ha[2]))) fa -= 0.4; });
return fa;
}
function _(da, ea, fa) {
var ga = 0.05, ha = ea + 0.3, ia = fa - 0.3, ja = (ea + fa) / 2, ka = [];
for (var la = ha; la <= ia + 1e-9; la += ga) ka.push({ v: Math.round(la * 100) / 100, s: Z(da, la) - Math.abs(la - ja) * 0.08 });
if (!ka.length) ka.push({ v: ja, s: 0 });
ka.sort(function (ma, na) { return na.s - ma.s; });
return ka.slice(0, 80).map(function (ma) { return ma.v; });
}
var $ = _("x", V[1], V[3]), aa = _("z", V[0], V[2]);
function ba(da) { var ea = [Math.round(da * 100) / 100]; for (var fa = 1; fa <= 5; fa++) ea.push(Math.round((da + 0.05 * fa) * 100) / 100, Math.round((da - 0.05 * fa) * 100) / 100); return ea; }
if (T && T.A != null && isFinite(+T.A)) $ = ba(+T.A).concat($);
if (T && T.B != null && isFinite(+T.B)) aa = ba(+T.B).concat(aa);
var ca = R.terreno && R.terreno.divisa ? U.bbox(R.terreno.divisa.pts) : null;
return [
{ letra: "A", eixo: "x", coord: $[0], cands: $, u0: ca ? Math.min(V[0], ca[0]) : V[0], u1: ca ? Math.max(V[2], ca[2]) : V[2], pu0: V[0], pu1: V[2] },
{ letra: "B", eixo: "z", coord: aa[0], cands: aa, u0: ca ? Math.min(V[1], ca[1]) : V[1], u1: ca ? Math.max(V[3], ca[3]) : V[3], pu0: V[1], pu1: V[3] }
];
}
function m(R, S) {
var T = d(), U, V, W = R.u0 - 1, X = R.u1 + 1;
if (R.eixo === "x") { U = [W, R.coord]; V = [X, R.coord]; } else { U = [R.coord, W]; V = [R.coord, X]; }
return T.recortarSeg(U, V, S).map(function (Y) { return [W + Y[0] * (X - W), W + Y[1] * (X - W)]; }).filter(function (Y) { return Y[1] - Y[0] > 0.004; });
}
function n(R, S) {
var T = i(R.rotY, S.rotY), U = Math.cos(T), V = Math.sin(T), W = R.largura / 2, X = S.espessura / 2;
function Y(Z, _) { return [R.x + U * Z + V * _, R.z - V * Z + U * _]; }
return [Y(-W, -X), Y(W, -X), Y(W, X), Y(-W, X)];
}
function o(R, S) {
var T = R.dados, U = { paredes: [], lajes: [], telhado: [], forros: [], ambientes: [], niveis: {}, yMax: 0, yMin: 0 };
var V = {}; T.paredes.forEach(function (Fa) { V[Fa.id] = Fa; });
T.paredes.filter(function (Fa) { return k[Fa.status]; }).forEach(function (Fa) {
m(S, Fa.pts).forEach(function (Ga) {
var Ha = { u0: Ga[0], u1: Ga[1], yb: Fa.base, yt: Fa.topo, status: Fa.status, id: Fa.id, muro: Fa.muro, aberturas: [] };
T.vaos.filter(function (Ia) { return k[Ia.status] && Ia.parede === Fa.id; }).forEach(function (Ia) {
m(S, n(Ia, Fa)).forEach(function (Ja) {
var Ka = Math.max(Ja[0], Ga[0]), La = Math.min(Ja[1], Ga[1]); if (La - Ka < 0.02) return;
Ha.aberturas.push({ u0: Ka, u1: La, y0: Fa.base + Ia.peitoril, y1: Fa.base + Ia.peitoril + Ia.altura, tipo: Ia.tipo, cod: Ia.cod, nome: Ia.nome });
});
});
U.paredes.push(Ha); U.yMax = Math.max(U.yMax, Fa.topo); U.yMin = Math.min(U.yMin, Fa.base);
});
});
T.lajes.filter(function (Fa) { return k[Fa.status]; }).forEach(function (Fa) {
m(S, Fa.pts).forEach(function (Ga) { U.lajes.push({ u0: Ga[0], u1: Ga[1], y0: Fa.topo - Fa.espessura, y1: Fa.topo, status: Fa.status, piso: Fa.piso }); U.yMin = Math.min(U.yMin, Fa.topo - Fa.espessura); });
});
g(T.telhados).filter(function (Fa) { return k[Fa.status]; }).forEach(function (Fa) {
var Ga = i(Fa.orig && Fa.orig.espessura, 0.08);
g(Fa.aguas).forEach(function (Ha) {
var Ia = Ha.plano || {};
g(Ha.pecas).forEach(function (Ja) {
var Ka = g(Ja.pts).map(function (La) { return [La.x, La.z]; }); if (Ka.length < 3) return;
m(S, Ka).forEach(function (La) {
function Ma(Qa) { var Ra = S.eixo === "x" ? Qa : S.coord, Sa = S.eixo === "x" ? S.coord : Qa; return i(Ia.a, 0) + i(Ia.bx, 0) * Ra + i(Ia.bz, 0) * Sa; }
var Na = Ma(La[0]), Oa = Ma(La[1]), Pa = 1 / Math.sqrt(1 + Math.pow(i(Ia.s, 0), 2));
U.telhado.push({ u0: La[0], u1: La[1], ya: Na, yb: Oa, esp: Ga / Pa, status: Fa.status, pct: i(Ha.inclinacao, i(Fa.inclinacao, 0)), material: Fa.material, tipo: Fa.tipo });
U.yMax = Math.max(U.yMax, Na, Oa); U.yMin = Math.min(U.yMin, Math.min(Na, Oa) - Ga);
});
});
});
});
g((R.depois || T).forros).filter(function (Fa) { return k[Fa.status]; }).forEach(function (Fa) { m(S, Fa.pts).forEach(function (Ga) { U.forros.push({ u0: Ga[0], u1: Ga[1], y: Fa.cota, tipo: Fa.tipo }); }); });
U.pecas = [];
var W = 0.02;
function X(Fa, Ga) { U.yMin = Math.min(U.yMin, Fa); U.yMax = Math.max(U.yMax, Ga); }
function Y(Fa, Ga, Ha, Ia, Ja, Ka) { m(S, Fa).forEach(function (La) { var Ma = { u0: La[0], u1: La[1], y0: Ga, y1: Ha, cls: Ia, status: Ja || "novo" }; if (Ka) Object.keys(Ka).forEach(function (Na) { Ma[Na] = Ka[Na]; }); U.pecas.push(Ma); X(Ga, Ha); }); }
function Z(Fa, Ga, Ha) { return [[Fa - Ha, Ga - Ha], [Fa + Ha, Ga - Ha], [Fa + Ha, Ga + Ha], [Fa - Ha, Ga + Ha]]; }
g(T.fundacoes).forEach(function (Fa) {
Y(Fa.pts, Fa.base, Fa.topo, "conc", Fa.status);
g(Fa.estacas).forEach(function (Ga) { if (Fa.ponta != null && Fa.dEstaca > 0) Y(Z(Ga.x, Ga.z, Fa.dEstaca / 2), Fa.ponta, Fa.base, "conc", Fa.status); });
});
g(T.vigas).forEach(function (Fa) { if (k[Fa.status]) Y(Fa.pts, Fa.base, Fa.topo, Fa.madeira ? "madeira" : "conc", Fa.status, { viga: true, id: Fa.id }); });
g(T.pilares).forEach(function (Fa) { if (k[Fa.status]) Y(Fa.pts, Fa.base, Fa.topo, "conc", Fa.status, { pilar: true, id: Fa.id }); });
g(T.calhas).forEach(function (Fa) { Y(Fa.pts, Fa.base, Fa.topo, "aco", Fa.status, { calhaEmb: true, id: Fa.id }); });
g(T.cobertura && T.cobertura.platibandas).forEach(function (Fa) { if (k[Fa.status]) g(Fa.segs).forEach(function (Ga) { Y(Ga.quad, Fa.base, Fa.topo, "alv", Fa.status, { plat: Fa.id, rufoCapa: Fa.rufoCapa || null, material: Fa.material }); }); });
g(T.moveis).forEach(function (Fa) {
if (!k[Fa.status] || !(Fa.h1 > Fa.h0)) return;
if (Fa.famId === "hid-caixa-dagua") {
var Ga = { caixaDagua: true, id: Fa.id, capacidadeL: isFinite(+(Fa.valores && Fa.valores.Volume_L)) && +Fa.valores.Volume_L > 0 ? +Fa.valores.Volume_L : null };
var Ha = Fa.valores || {}, Ia = +Ha.Diametro > 0 ? +Ha.Diametro : (+Ha.Largura > 0 ? +Ha.Largura : 0), Ja = S.eixo === "x" ? +Fa.x : +Fa.z;
if (Ia > 0 && isFinite(Ja) && m(S, Fa.pts).length) {
var Ka = { u0: Ja - Ia / 2, u1: Ja + Ia / 2, y0: Fa.h0, y1: Fa.h1, cls: "agua", status: Fa.status || "novo" }; Object.keys(Ga).forEach(function (La) { Ka[La] = Ga[La]; });
U.pecas.push(Ka); X(Fa.h0, Fa.h1);
} else Y(Fa.pts, Fa.h0, Fa.h1, "agua", Fa.status, Ga);
}
else if (Fa.famId === "ra-pais-deck") Y(Fa.pts, Fa.h0, Fa.h1, "madeira", Fa.status);
});
U.moveis = [];
if (R.tituloEmbaixo) g(T.moveis).forEach(function (Fa) {
if (!k[Fa.status] || !(Fa.h1 > Fa.h0) || g(Fa.pts).length < 3 || Fa.famId === "hid-caixa-dagua" || Fa.famId === "ra-pais-deck" || !/^(mobiliario|cozinha|banho|planejado|loucas|generico)$/.test(h(Fa.categoria))) return;
var Ga = m(S, Fa.pts);
if (Ga.length) { Ga.forEach(function (La) { U.moveis.push({ u0: La[0], u1: La[1], y0: Fa.h0, y1: Fa.h1, cortado: true, nome: Fa.nome, id: Fa.id }); }); X(Fa.h0, Fa.h1); return; }
var Ha = d().bbox(Fa.pts), Ia, Ja, Ka;
if (S.eixo === "x") { if (Ha[3] > S.coord - W) return; Ka = S.coord - Ha[3]; Ia = Ha[0]; Ja = Ha[2]; }
else { if (Ha[0] < S.coord + W) return; Ka = Ha[0] - S.coord; Ia = Ha[1]; Ja = Ha[3]; }
Ia = Math.max(Ia, S.u0 - 0.9); Ja = Math.min(Ja, S.u1 + 0.9);
if (Ja - Ia < 0.05) return;
U.moveis.push({ u0: Ia, u1: Ja, y0: Fa.h0, y1: Fa.h1, cortado: false, prof: Ka, nome: Fa.nome, id: Fa.id });
});
U.moveis.sort(function (Fa, Ga) { return (Ga.prof || 0) - (Fa.prof || 0); });
g(T.metais).forEach(function (Fa) {
if (!k[Fa.status]) return;
if (Fa.chapa) { Y(Fa.pts, Fa.base, Fa.topo, "aco", Fa.status); return; }
var Ga = S.eixo === "x", Ha = Fa.a, Ia = Fa.b, Ja = Fa.sb / 2, Ka = Fa.sa / 2;
function La(Za) { return Ga ? Za[2] - S.coord : Za[0] - S.coord; }
function Ma(Za) { return Ga ? Za[0] : Za[2]; }
var Na = La(Ha), Oa = La(Ia), Pa = Ma(Ha), Qa = Ma(Ia), Ra = Ia[1] - Ha[1], Sa = Qa - Pa;
if (Math.abs(Na) <= Ja + 1e-6 && Math.abs(Oa) <= Ja + 1e-6) {
var Ta = Math.abs(Ra) > Math.abs(Sa), Ua;
if (Ta) Ua = [[Math.min(Pa, Qa) - Ja, Math.min(Ha[1], Ia[1])], [Math.max(Pa, Qa) + Ja, Math.min(Ha[1], Ia[1])], [Math.max(Pa, Qa) + Ja, Math.max(Ha[1], Ia[1])], [Math.min(Pa, Qa) - Ja, Math.max(Ha[1], Ia[1])]];
else Ua = [[Pa, Ha[1] - Ka], [Qa, Ia[1] - Ka], [Qa, Ia[1] + Ka], [Pa, Ha[1] + Ka]];
U.pecas.push({ poli: Ua, cls: "aco", status: Fa.status }); X(Math.min(Ha[1], Ia[1]) - Ka, Math.max(Ha[1], Ia[1]) + Ka);
} else if (Na * Oa < 0 || Math.abs(Na) <= Ja || Math.abs(Oa) <= Ja) {
var Va = Math.abs(Na - Oa) < 1e-9 ? 0 : Na / (Na - Oa); Va = Math.max(0, Math.min(1, Va));
var Wa = Pa + (Qa - Pa) * Va, Xa = Ha[1] + Ra * Va, Ya = Math.max(Ja, 0.006);
U.pecas.push({ u0: Wa - Ya, u1: Wa + Ya, y0: Xa - Ya, y1: Xa + Ya, cls: "aco", status: Fa.status }); X(Xa - Ya, Xa + Ya);
}
});
g((R.depois || T).ambientes).forEach(function (Fa) {
m(S, Fa.pts).forEach(function (Ga) { U.ambientes.push({ u0: Ga[0], u1: Ga[1], nome: Fa.nome, base: Fa.base, pe: Fa.pe, area: Fa.area, id: Fa.id }); });
});
var _ = (R.idx && R.idx.terreno && R.idx.terreno.contorno) || (T.terreno && T.terreno.divisa && T.terreno.divisa.pts) || null;
U.cob = { calhas: [], rufos: [] };
g(T.cobertura && T.cobertura.bordas).forEach(function (Fa) {
if (!k[Fa.status]) return;
g(Fa.segs).forEach(function (Ga) {
var Ha = S.eixo === "x" ? Ga.a[2] : Ga.a[0], Ia = S.eixo === "x" ? Ga.b[2] : Ga.b[0];
if (Math.abs(Ha - Ia) < 1e-6) return;
var Ja = (S.coord - Ha) / (Ia - Ha); if (Ja < -1e-6 || Ja > 1 + 1e-6) return;
var Ka = S.eixo === "x" ? Ga.a[0] + Ja * (Ga.b[0] - Ga.a[0]) : Ga.a[2] + Ja * (Ga.b[2] - Ga.a[2]), La = Ga.a[1] + Ja * (Ga.b[1] - Ga.a[1]);
if (Ka < S.u0 - 1.2 || Ka > S.u1 + 1.2) return;
var Ma = { u: Ka, y: La, id: Fa.id, tipo: Fa.tipoBorda, largura: Fa.largura, altura: Fa.altura };
if (Fa.tipoBorda === "calha") U.cob.calhas.push(Ma); else if (Fa.tipoBorda === "rufo" || Fa.tipoBorda === "testeira") U.cob.rufos.push(Ma);
if (S.exec) X(La - 0.1, La + 0.1);
});
});
U.calcada = [];
g(T.terreno && T.terreno.subregioes).forEach(function (Fa) {
if (!/cal[cç]ada|passeio/i.test(h(Fa.nome) + " " + h(Fa.material))) return;
m(S, Fa.pts).forEach(function (Ga) { U.calcada.push({ u0: Ga[0], u1: Ga[1], id: Fa.id, nome: Fa.nome, material: Fa.material }); });
});
U.lote = null; U.frente = 0; U.rua = null;
if (_ && _.length >= 3 && !S.semRua) {
var $ = m(S, _), aa = d();
if ($.length) {
U.lote = [Math.min.apply(null, $.map(function (Fa) { return Fa[0]; })), Math.max.apply(null, $.map(function (Fa) { return Fa[1]; }))];
var ba = R.idx ? R.idx.ladoFrente : null;
if (ba != null && ba >= 0 && ba < _.length) {
var ca = _[ba], da = _[(ba + 1) % _.length], ea = da[0] - ca[0], fa = da[1] - ca[1], ga = j(ea, fa) || 1, ha = fa / ga, ia = -ea / ga, ja = aa.centroide(_);
if (((ca[0] + da[0]) / 2 - ja[0]) * ha + ((ca[1] + da[1]) / 2 - ja[1]) * ia < 0) { ha = -ha; ia = -ia; }
var ka = S.eixo === "x" ? ha : ia;
U.frente = ka > 0.5 ? 1 : (ka < -0.5 ? -1 : 0);
if (U.frente) U.rua = { passeio: i(R.op && R.op.passeio, 2.0), meia: i(R.op && R.op.ruaMeia, 3.5) };
}
}
}
U.vista = [];
var la = 0.02;
T.paredes.filter(function (Fa) { return k[Fa.status]; }).forEach(function (Fa) {
if (m(S, Fa.pts).length) return;
var Ga = d().bbox(Fa.pts), Ha = null, Ia, Ja;
if (S.eixo === "x") { if (Ga[3] > S.coord - la) return; Ha = S.coord - Ga[3]; Ia = Ga[0]; Ja = Ga[2]; }
else { if (Ga[0] < S.coord + la) return; Ha = Ga[0] - S.coord; Ia = Ga[1]; Ja = Ga[3]; }
Ia = Math.max(Ia, S.u0 - 0.9); Ja = Math.min(Ja, S.u1 + 0.9);
if (Ja - Ia < 0.03) return;
var Ka = { u0: Ia, u1: Ja, yb: Fa.base, yt: Fa.topo, prof: Ha, muro: Fa.muro, status: Fa.status, aberturas: [] };
T.vaos.filter(function (La) { return k[La.status] && La.parede === Fa.id; }).forEach(function (La) {
var Ma = n(La, Fa).map(function (Pa) { return S.eixo === "x" ? Pa[0] : Pa[1]; }), Na = Math.min.apply(null, Ma), Oa = Math.max.apply(null, Ma);
if (Oa - Na > 0.1) Ka.aberturas.push({ u0: Math.max(Na, Ia), u1: Math.min(Oa, Ja), y0: Fa.base + La.peitoril, y1: Fa.base + La.peitoril + La.altura, tipo: La.tipo, cod: La.cod, nome: La.nome });
});
U.vista.push(Ka); U.yMax = Math.max(U.yMax, Fa.topo);
});
U.vista.sort(function (Fa, Ga) { return Ga.prof - Fa.prof; });
U.perfil = null;
var ma = e(), na = g(T.terreno && T.terreno.topos);
if (!na.length) {
var oa = "ARQ-07: o modelo não traz topossólido (terreno cotado): o terreno dos cortes sai PLANO na cota 0,00; para mostrar o talude, modele o terreno com os pontos cotados.";
if (R.avisos && R.avisos.indexOf(oa) < 0) R.avisos.push(oa);
} else if (ma && ma.superficie && ma.cota) {
var pa = S.u0 - 0.9, qa = S.u1 + 0.9;
if (U.rua && U.frente > 0) qa = (U.lote ? U.lote[1] : S.u1) + U.rua.passeio + U.rua.meia + 0.4;
if (U.rua && U.frente < 0) pa = (U.lote ? U.lote[0] : S.u0) - U.rua.passeio - U.rua.meia - 0.4;
var ra = ma.superficie(na[0].pontos);
if (ra && ra.ok) {
var sa = Math.max(0.1, (qa - pa) / 300), ta = [], ua = false, va = [];
for (var wa = pa; wa <= qa + 1e-9; wa += sa) {
var xa = S.eixo === "x" ? wa : S.coord, ya = S.eixo === "x" ? S.coord : wa, za = ma.cota(ra, xa, ya);
ta.push([wa, za]); if (za != null) va.push(za);
}
if (va.length >= 2) {
var Aa = 0, Ba = ta.length - 1;
while (Aa < ta.length && ta[Aa][1] == null) Aa++;
while (Ba >= 0 && ta[Ba][1] == null) Ba--;
ta.forEach(function (Fa, Ga) { if (Fa[1] == null) { ua = true; Fa[1] = Ga < Aa ? ta[Aa][1] : (Ga > Ba ? ta[Ba][1] : null); } });
ta = ta.filter(function (Fa) { return Fa[1] != null; });
var Ca = Math.min.apply(null, va), Da = Math.max.apply(null, va);
if (Da - Ca > 0.02) {
U.perfil = ta; U.perfilForaTopo = ua; U.yMin = Math.min(U.yMin, Ca); U.yMax = Math.max(U.yMax, Da);
R.usouPerfil = true;
if (ua) { var Ea = "ARQ-07: o topossólido não cobre toda a linha do corte; fora dele o terreno segue na cota da borda (o modelo não tem dado ali)."; if (R.avisos && R.avisos.indexOf(Ea) < 0) R.avisos.push(Ea); }
}
}
}
}
U.pecas.forEach(function (Fa) {
if (!Fa.caixaDagua) return;
var Ga = U.paredes.some(function (Ia) { return Math.abs(Ia.yt - Fa.y0) <= 0.08 && Ia.u1 > Fa.u0 && Ia.u0 < Fa.u1; }) || U.lajes.some(function (Ia) { return Math.abs(Ia.y1 - Fa.y0) <= 0.08 && Ia.u1 > Fa.u0 && Ia.u0 < Fa.u1; }) ||
U.pecas.some(function (Ia) { return Ia !== Fa && !Ia.poli && isFinite(Ia.y1) && Math.abs(Ia.y1 - Fa.y0) <= 0.08 && Ia.u1 > Fa.u0 && Ia.u0 < Fa.u1; }) || Fa.y0 <= 0.05;
Fa.semApoio = !Ga;
if (!Ga && R.avisos && R.tituloEmbaixo) { var Ha = "Corte " + S.letra + S.letra + ": a caixa d'água (id " + h(Fa.id) + ", base a " + Math.round(Fa.y0 * 100) + " cm) não tem apoio no modelo (laje, parede, viga ou base sob ela): modele o apoio; no desenho ela fica onde o modelo a pôs."; if (R.avisos.indexOf(Ha) < 0) R.avisos.push(Ha); }
});
U.prof = Math.max(1.0, -U.yMin + 0.6); U.yMin = -U.prof;
return U;
}
function p(R, S, T) {
var U = (T.u0 + T.u1) / 2, V = (T.y0 + T.y1) / 2;
for (var W = S + 1; W < R.length; W++) {
var X = R[W];
if (X.muro || U < X.u0 || U > X.u1 || V < X.yb || V > X.yt) continue;
return true;
}
return false;
}
var q = 1.5;
function r() { return b("ArqVista", "./arqvista.js"); }
function s(R, S, T) {
if (!R || !R.vista || !r()) return null;
var U = S.u0 - q, V = S.u1 + q, W = null;
try { W = R.vista.corte(S.eixo === "x" ? { ax: U, az: S.coord, bx: V, bz: S.coord, den: T } : { ax: S.coord, az: U, bx: S.coord, bz: V, den: T }); } catch (X) { W = null; }
return W ? r().recortar(W, [q - 0.9, -1e4, S.u1 - S.u0 + q + 0.9, 1e4]) : null;
}
function t(R) {
var S = Infinity, T = -Infinity;
if (R) R.caminhos.forEach(function (U) { if (U.cam === "ARQ-MOVEL") return; U.partes.forEach(function (V) { V.p.forEach(function (W) { S = Math.min(S, W[1]); T = Math.max(T, W[1]); }); }); });
return T > S ? { yMin: -T, yMax: -S } : null;
}
function u(R, S, T) {
var U = [S.v[1], -S.v[0]], V = S.v, W = -Infinity, X = Infinity;
g(R.dados.paredes).concat(g(R.dados.pilares), g(R.dados.lajes), g(R.dados.telhados)).forEach(function ($) { g($.pBeiral || $.pts).forEach(function (aa) { var ba = aa[0] * V[0] + aa[1] * V[1]; W = Math.max(W, ba); X = Math.min(X, ba); }); });
if (!isFinite(W)) return null;
var Y = T.uMin - q, Z = T.uMax + q, _ = W + 4;
return { ax: Y * U[0] + _ * V[0], az: Y * U[1] + _ * V[1], bx: Z * U[0] + _ * V[0], bz: Z * U[1] + _ * V[1], prof: W - X + 12, elevacao: true };
}
function v(R, S, T, U) {
if (!R || !R.vista || !r()) return null;
var V = u(R, S, T), W = null; if (!V) return null; V.den = U;
try { W = R.vista.corte(V); } catch (X) { W = null; }
return W ? r().recortar(W, [q - 0.9, -1e4, T.uMax - T.uMin + q + 0.9, T.perfil ? -T.yMin : 0.0005]) : null;
}
function w(R, S) {
if (!R.vista) return [];
var T = c();
return g(R.dados.pavimentos).filter(function (U) { return Math.abs(i(U.cota, 0)) > 0.02 && i(U.cota, 0) < S - 0.02; }).map(function (U) { return { y: U.cota, t: T.nivelTxt(U.cota) + " " + h(U.nome).toLowerCase() }; });
}
function x(R) { var S = R.vista ? g(R.dados.pavimentos).filter(function (T) { return Math.abs(i(T.cota, 0)) <= 0.02; })[0] : null; return S ? " " + h(S.nome).toLowerCase() : ""; }
function y(R, S, T, U, V, W, X) {
var Y = R.D, Z = c(), _ = d(), $ = Z.conv();
function aa(oa) { return U + (oa - S.u0) * W; }
function ba(oa) { return V - (oa - T.yMin) * W; }
function ca(oa, pa, qa, ra) { return [[aa(oa), ba(ra)], [aa(qa), ba(ra)], [aa(qa), ba(pa)], [aa(oa), ba(pa)]]; }
var da = R.op && R.op.estiloCorte === "reforma";
var ea = da ? { novo: "ARQ-PAREDE-NOVO", existente: "ARQ-PAREDE-EXISTENTE" } : { novo: "ARQ-PAREDE", existente: "ARQ-PAREDE" };
var fa = da ? { novo: $.novo.fill, existente: $.existente.fill } : { novo: Z.K.pocheEscuro, existente: Z.K.pocheEscuro };
var ga = X ? null : s(R, S, Math.round(1000 / W)), ha = T.prof || 1.0;
if (ga && ga.caminhos.length) r().desenhar(Y, ga, function (oa, pa) { return [aa(oa + S.u0 - q), ba(-pa)]; }, W, { fundo: true });
else ga = null;
(ga ? function (oa) { Z.calado(Y, oa); } : function (oa) { oa(); })(function () {
var oa = X && X.margem != null ? X.margem : 0.9, pa = S.u0 - oa, qa = S.u1 + oa;
if (T.rua && T.frente > 0) qa = (T.lote ? T.lote[1] : S.u1) + T.rua.passeio + T.rua.meia + 0.4;
if (T.rua && T.frente < 0) pa = (T.lote ? T.lote[0] : S.u0) - T.rua.passeio - T.rua.meia - 0.4;
var ra = [[aa(pa), ba(0)], [aa(qa), ba(0)], [aa(qa), ba(-ha)], [aa(pa), ba(-ha)]];
if (!(X && X.semSolo)) {
if (T.perfil && T.perfil.length >= 2) {
ra = T.perfil.map(function (Aa) { return [aa(Aa[0]), ba(Aa[1])]; }).concat([[aa(T.perfil[T.perfil.length - 1][0]), ba(-ha)], [aa(T.perfil[0][0]), ba(-ha)]]);
}
Z.fundoPol(Y, ra, "#fff");
_.hachuraLinhas(ra, 1.6, 45).forEach(function (Aa) { Y.linha(Aa[0], Aa[1], Aa[2], Aa[3], "ARQ-HACHURA"); });
Y._cam = "ARQ-TERRENO"; Y.traco(ra, true); Y._cam = null;
if (!(T.perfil && T.perfil.length >= 2)) Y.linha(aa(pa), ba(0), aa(qa), ba(0), "ARQ-TERRENO");
}
g(T.vista).forEach(function (Aa, Ba) {
var Ca = ca(Aa.u0, Aa.yb, Aa.u1, Aa.yt);
Z.fundoPol(Y, Ca, X && X.vistaFill ? X.vistaFill : "#fff"); Y._cam = "ARQ-FINA"; Y.traco(Ca, true); Y._cam = null; Y.add('<polygon points="' + Z.pts(Ca) + '" fill="none"' + Z.atr(Y, "ARQ-FINA", 1) + "/>");
Aa.aberturas.forEach(function (Da) {
if (X && X.vistaSolida && p(T.vista, Ba, Da)) return;
if (X && X.log) X.log.push({ onde: "vista", tipo: Da.tipo, cod: Da.cod, nome: Da.nome, u0: Da.u0, u1: Da.u1, y0: Da.y0, y1: Da.y1 });
var Ea = ca(Da.u0, Da.y0, Da.u1, Da.y1);
Z.fundoPol(Y, Ea, X && X.vistaFill ? (Da.tipo === "janela" ? "#dbe9f4" : "#e3d3b8") : "#fff"); var Fa = X && X.vistaSolida ? "ARQ-FINA" : "ARQ-OCULTA"; Y._cam = Fa; Y.traco(Ea, true); Y._cam = null; Y.add('<polygon points="' + Z.pts(Ea) + '" fill="none"' + Z.atr(Y, Fa, 1) + "/>");
if (X && X.vistaSolida) {
var Ga = Math.max(0.5, Math.min(1.4, (Ea[1][0] - Ea[0][0]) / 7)), Ha = [[Ea[0][0] + Ga, Ea[0][1] + Ga], [Ea[1][0] - Ga, Ea[1][1] + Ga], [Ea[2][0] - Ga, Ea[2][1] - Ga], [Ea[3][0] + Ga, Ea[3][1] - Ga]];
if (Ha[1][0] - Ha[0][0] > 0.5 && Ha[3][1] - Ha[0][1] > 0.5) { Y._cam = "ARQ-FINA"; Y.traco(Ha, true); Y._cam = null; Y.add('<polygon points="' + Z.pts(Ha) + '" fill="none"' + Z.atr(Y, "ARQ-FINA", 1) + "/>"); }
if (Da.tipo === "porta") { var Ia = (Ea[0][1] + Ea[3][1]) / 2; Y.linha(Ha[1][0] - 2.4, Ia - 1.6, Ha[1][0] - 2.4, Ia + 1.6, "ARQ-FINA"); }
}
if (Da.tipo === "janela") {
if (X && X.vistaSolida && /correr/i.test(h(Da.nome))) { var Ja = (Ea[0][0] + Ea[1][0]) / 2; Y.linha(Ja, Ea[0][1], Ja, Ea[3][1], "ARQ-FINA"); }
else { var Ka = (ba(Da.y0) + ba(Da.y1)) / 2; Y.linha(Ea[0][0], Ka, Ea[1][0], Ka, "ARQ-FINA"); }
}
});
});
g(T.moveis).forEach(function (Aa) { if (Aa.cortado) return; var Ba = ca(Aa.u0, Aa.y0, Aa.u1, Aa.y1); Z.fundoPol(Y, Ba, "#fff"); Y.poli(Ba, "ARQ-FINA", true); });
function sa(Aa, Ba, Ca) {
Z.fundoPol(Y, Aa, Ca || fa[Ba] || "#bdbdbd");
Y._cam = ea[Ba]; Y.traco(Aa, true); Y._cam = null;
Y.add('<polygon points="' + Z.pts(Aa) + '" fill="none"' + Z.atr(Y, ea[Ba] || "ARQ-PAREDE", 1) + "/>");
if (da && Ba === "novo") _.hachuraLinhas(Aa, 1.6, 45).forEach(function (Da) { Y.linha(Da[0], Da[1], Da[2], Da[3], "ARQ-HACHURA-NOVO"); });
}
T.lajes.forEach(function (Aa) { sa(ca(Aa.u0, Aa.y0, Aa.u1, Aa.y1), Aa.status, X && X.conc); });
T.paredes.forEach(function (Aa) {
sa(ca(Aa.u0, Aa.yb, Aa.u1, Aa.yt), Aa.status, X && X.parede);
Aa.aberturas.forEach(function (Ba) {
if (X && X.log) X.log.push({ onde: "corte", tipo: Ba.tipo, cod: Ba.cod, nome: Ba.nome, u0: Ba.u0, u1: Ba.u1, y0: Ba.y0, y1: Ba.y1 });
var Ca = ca(Ba.u0, Ba.y0, Ba.u1, Ba.y1);
Z.fundoPol(Y, Ca, "#fff");
Y.linha(Ca[0][0], Ca[0][1], Ca[1][0], Ca[1][1], "ARQ-VAO"); Y.linha(Ca[3][0], Ca[3][1], Ca[2][0], Ca[2][1], "ARQ-VAO");
if (Ba.tipo === "janela") { var Da = (ba(Ba.y0) + ba(Ba.y1)) / 2; Y.linha(Ca[0][0], Da, Ca[1][0], Da, "ARQ-ARCO"); }
});
});
if (!(X && X.semSolo) && !(R.op && R.op.baldrame === false) && !g(T.pecas).some(function (Aa) { return Aa.y1 <= 0.05; })) {
var ta = 0.40, ua = 0;
T.paredes.forEach(function (Aa) {
if (Aa.muro) return; var Ba = ca(Aa.u0 - 0.04, -ta, Aa.u1 + 0.04, 0);
Z.fundoPol(Y, Ba, "#fff"); Y._cam = "ARQ-OCULTA"; Y.traco(Ba, true); Y._cam = null; Y.add('<polygon points="' + Z.pts(Ba) + '" fill="none"' + Z.atr(Y, "ARQ-OCULTA", 1) + "/>");
Y.linha(Ba[0][0], Ba[0][1], Ba[2][0], Ba[2][1], "ARQ-OCULTA"); Y.linha(Ba[1][0], Ba[1][1], Ba[3][0], Ba[3][1], "ARQ-OCULTA"); ua++;
});
if (ua && !R.semNotas) {
var va = "VIGA BALDRAME (CONVENÇÃO), SOB AS PAREDES: CONFORME PROJETO ESTRUTURAL — TERRENO PLANO", wa = Z.largTexto(va, 1.9), xa = aa(S.u0), ya = ba(-ta) + 3.2;
Z.mascara(Y, [xa - 0.4, ya - 1.9, xa + wa + 0.4, ya + 0.6]); Y.texto(xa, ya, va, 1.9, { al: "E" });
}
}
g(T.moveis).forEach(function (Aa) { if (!Aa.cortado) return; var Ba = ca(Aa.u0, Aa.y0, Aa.u1, Aa.y1); Z.fundoPol(Y, Ba, "#eeeeee"); Y.poli(Ba, "ARQ-VAO", true); });
var za = { madeira: "#e4cfae", aco: "#9fb0c0", agua: "#cfe3f3" };
g(T.pecas).forEach(function (Aa) {
var Ba = Aa.poli ? Aa.poli.map(function (Fa) { return [aa(Fa[0]), ba(Fa[1])]; }) : ca(Aa.u0, Aa.y0, Aa.u1, Aa.y1);
if (Aa.cls === "conc") { sa(Ba, Aa.status === "existente" ? "existente" : "novo", X && X.conc); return; }
if (Aa.cls === "alv") { sa(Ba, Aa.status === "existente" ? "existente" : "novo", X && X.parede); return; }
Z.fundoPol(Y, Ba, za[Aa.cls] || "#bdbdbd");
Y._cam = "ARQ-VAO"; Y.traco(Ba, true); Y._cam = null;
Y.add('<polygon points="' + Z.pts(Ba) + '" fill="none"' + Z.atr(Y, "ARQ-VAO", 1) + "/>");
if (Aa.caixaDagua && X && X.chamadaAgua) {
var Ca = (Ba[0][0] + Ba[1][0]) / 2, Da = Math.min(Ba[0][1], Ba[2][1]), Ea = "CAIXA D'ÁGUA" + (Aa.capacidadeL ? " " + Math.round(Aa.capacidadeL) + " L" : "");
Y.add('<circle cx="' + Z.n(Ba[1][0] - 0.6) + '" cy="' + Z.n((Ba[0][1] + Ba[2][1]) / 2) + '" r="0.6" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
Y.linha(Ba[1][0] - 0.6, (Ba[0][1] + Ba[2][1]) / 2, Ba[1][0] + 8, (Ba[0][1] + Ba[2][1]) / 2, "ARQ-LIDER"); Y.texto(Ba[1][0] + 9, (Ba[0][1] + Ba[2][1]) / 2 + 0.7, Ea, 1.9, { al: "E" }); void Ca; void Da;
}
});
T.telhado.forEach(function (Aa) {
var Ba = [[aa(Aa.u0), ba(Aa.ya)], [aa(Aa.u1), ba(Aa.yb)], [aa(Aa.u1), ba(Aa.yb - Aa.esp)], [aa(Aa.u0), ba(Aa.ya - Aa.esp)]];
Z.fundoPol(Y, Ba, "#d8c2a6");
Y.linha(Ba[0][0], Ba[0][1], Ba[1][0], Ba[1][1], "ARQ-TELHADO"); Y.linha(Ba[3][0], Ba[3][1], Ba[2][0], Ba[2][1], "ARQ-FINA");
Y.linha(Ba[0][0], Ba[0][1], Ba[3][0], Ba[3][1], "ARQ-FINA"); Y.linha(Ba[1][0], Ba[1][1], Ba[2][0], Ba[2][1], "ARQ-FINA");
});
T.forros.forEach(function (Aa) { Y.linha(aa(Aa.u0), ba(Aa.y), aa(Aa.u1), ba(Aa.y), "ARQ-FORRO-DET"); Y.linha(aa(Aa.u0), ba(Aa.y) - 0.5, aa(Aa.u1), ba(Aa.y) - 0.5, "ARQ-FORRO-DET"); });
});
if (T.rua && T.lote) {
var ia = T.frente, ja = ia > 0 ? T.lote[1] : T.lote[0], ka = ja + ia * T.rua.passeio, la = ka + ia * T.rua.meia, ma = Math.min(T.yMax + 0.3, 4.2);
[[ja, "ALINHAMENTO LOTE"], [ka, "MEIO-FIO"], [ja + ia * T.rua.passeio / 2, "PASSEIO PÚBLICO"], [la, "EIXO RUA"]].forEach(function (oa) {
Y.linha(aa(oa[0]), ba(0), aa(oa[0]), ba(ma), "ARQ-EIXO");
Y.texto(aa(oa[0]) + (ia > 0 ? 4.8 : -4.8), ba(0) - 2, oa[1], 2.2, { al: "E", rot: -90, meio: true });
});
var na = ca(Math.min(ka, ka + ia * 0.15), -0.15, Math.max(ka, ka + ia * 0.15), 0);
Z.fundoPol(Y, na, fa.novo); Y._cam = "ARQ-PAREDE"; Y.traco(na, true); Y._cam = null; Y.add('<polygon points="' + Z.pts(na) + '" fill="none"' + Z.atr(Y, "ARQ-PAREDE", 1) + "/>");
if (!R.semNotas) Y.texto(aa(la) + 2.2, ba(-ha) - 1.4, "RUA E PASSEIO ESQUEMÁTICOS (passeio " + Z.br(T.rua.passeio, 2) + " m · meia rua " + Z.br(T.rua.meia, 2) + " m): conferir no local", 1.8, { al: ia > 0 ? "D" : "E" });
}
return { U: aa, Y: ba };
}
function z(R, S, T, U, V) {
var W = R.D, X = c(), Y = [0], Z = U.U(S.u0) - 16;
T.forros.forEach(function (ha) { Y.push(ha.y); });
T.paredes.forEach(function (ha) { if (!ha.muro) Y.push(ha.yt); });
T.telhado.forEach(function (ha) { Y.push(Math.max(ha.ya, ha.yb)); });
var _ = Y.sort(function (ha, ia) { return ha - ia; }).filter(function (ha, ia, ja) { return ia === 0 || ha - ja[ia - 1] > 0.02; });
(function () { var ha = [_[0]]; for (var ia = 1; ia < _.length; ia++) { if ((_[ia] - ha[ha.length - 1]) * V >= 5.5 || ia === _.length - 1) ha.push(_[ia]); } _ = ha; })();
if (_.length >= 2) {
var $ = _.map(function (ha) { return [Z, U.Y(ha)]; }), aa = []; for (var ba = 0; ba + 1 < _.length; ba++) aa.push(X.cotaTxt(_[ba + 1] - _[ba]));
W.cadeia($, 0, aa, { offs: [4.5], desde: $.map(function () { return false; }), semExt: true });
W.cota(Z - X.S.entreCadeias(W.escCota), U.Y(_[0]), Z - X.S.entreCadeias(W.escCota), U.Y(_[_.length - 1]), 0, X.cotaTxt(_[_.length - 1] - _[0]), { desde: [false, false], semExt: true });
}
var ca = [S.u0]; T.paredes.forEach(function (ha) { ca.push(ha.u0, ha.u1); }); ca.push(S.u1);
ca = ca.sort(function (ha, ia) { return ha - ia; }).filter(function (ha, ia, ja) { return ia === 0 || ha - ja[ia - 1] > 0.02; });
if (ca.length >= 2) {
var da = U.Y(T.yMin) + 11, ea = ca.map(function (ha) { return [U.U(ha), da]; }), fa = []; for (var ga = 0; ga + 1 < ca.length; ga++) fa.push(X.cotaTxt(ca[ga + 1] - ca[ga]));
W.cadeia(ea, 0, fa, { offs: [-4.5], desde: ea.map(function () { return false; }), semExt: true });
}
}
function A(R, S, T, U) {
var V = [[]], W = c();
T.sort(function (X, Y) { return Y.y - X.y; });
T.forEach(function (X) {
var Y = U.Y(X.y), Z = 0;
while (Z < 4) { V[Z] = V[Z] || []; if (!V[Z].some(function (_) { return Math.abs(_ - Y) < 5.6; })) break; Z++; }
V[Z] = V[Z] || []; V[Z].push(Y); R.nivel(S + Z * 52, Y, X.t, 1);
});
void W;
}
function B(R, S, T, U) {
var V = 5.6, W = null;
T.sort(function (X, Y) { return Y.y - X.y; });
T.forEach(function (X) {
var Y = U.Y(X.y), Z = W == null ? Y : Math.max(Y, W + V);
if (Z - Y > 0.3) R.linha(S - 5, Y, S - 1, Z, "ARQ-FINA");
R.nivel(S, Z, X.t, 1); W = Z;
});
}
function C(R) { return g((R.dados || {}).telhados).some(function (S) { return i(S.cumeeira, 0) > 0.05; }); }
function D(R, S, T, U) {
var V = R.D, W = c(), X = T.rua && T.frente > 0 && T.lote ? T.lote[1] + T.rua.passeio + T.rua.meia + 0.4 : S.u1 + 0.9, Y = U.U(X) + 16, Z = [{ y: 0, t: "±0,00" + x(R) }];
var _ = Math.max.apply(null, [0].concat(T.paredes.filter(function (ja) { return !ja.muro; }).map(function (ja) { return ja.yt; })));
var $ = Math.max.apply(null, [-9].concat(T.telhado.map(function (ja) { return Math.max(ja.ya, ja.yb); })));
var aa = {}; T.forros.forEach(function (ja) { if (!aa[ja.y]) { aa[ja.y] = 1; Z.push({ y: ja.y, t: W.nivelTxt(ja.y) + " forro" }); } });
w(R, _).forEach(function (ja) { Z.push(ja); });
if (_ > 0.1) Z.push({ y: _, t: W.nivelTxt(_) + " topo da parede" });
if ($ > -9) Z.push({ y: $, t: W.nivelTxt($) + (C(R) ? " cumeeira" : " ponto mais alto do telhado") });
var ba = T.rua && T.frente < 0 && T.lote ? T.lote[0] - T.rua.passeio - T.rua.meia - 0.4 : S.u0 - 0.9, ca = U.U(ba);
var da = T.rua && T.lote ? U.U(T.frente > 0 ? T.lote[1] : T.lote[0]) : null, ea = da != null && T.frente > 0 ? da - 1 : U.U(X), fa = da != null && T.frente < 0 ? da + 1 : ca;
Z.forEach(function (ja) { if (ja.y > 0.05) W.linhaVazada(V, fa, U.Y(ja.y), ea, U.Y(ja.y), "ARQ-EIXO"); });
(R.tituloEmbaixo || R.vista ? B : A)(V, Y, Z, U);
var ga = R.tituloEmbaixo ? null : I();
if (ga && ga.nivel.ver && ga.nivel.lados === 2) { var ha = U.U(S.u0) - 16 - W.S.entreCadeias(V.escCota) - 7, ia = null; Z.forEach(function (ja) { var ka = U.Y(ja.y); if (ia != null && ka - ia < 5.6) return; ia = ka; V.nivel(ha, ka, ja.t, -1); }); }
}
function E(R, S, T, U, V) {
var W = R.D, X = c(), Y = 0;
var Z = a.ArqEstilo || b("ArqEstilo", "./arqestilo.js");
function _($, aa, ba) {
if (!Z || !Z.caixaTexto || !W.livreQ) return true;
var ca = U.U($), da = U.Y(aa.base), ea = U.Y(aa.base + aa.pe), fa = Z.alturaCota(W.escCota), ga = ca - Z.COTA.texto_ao_lado_vertical_mm, ha = (da + ea) / 2, ia = Z.largTexto(ba, fa), ja = Math.abs(da - ea) / 2 - ia / 2;
for (var ka = 0; ka <= Math.max(0, ja); ka += 0.5) { if (W.livreQ(Z.caixaTexto(ga, ha + ka, ba, fa, { al: "C", rot: -90 }), 0.2) || W.livreQ(Z.caixaTexto(ga, ha - ka, ba, fa, { al: "C", rot: -90 }), 0.2)) return true; }
return false;
}
T.ambientes.forEach(function ($) {
var aa = $.u1 - 0.18;
if (($.u1 - $.u0) * V < 14 || !($.pe > 0.5)) return;
var ba = X.cotaTxt($.pe);
if (!_(aa, $, ba)) [$.u0 + 0.3, $.u1 - 0.4, $.u0 + 0.5, $.u1 - 0.6, $.u0 + 0.7, $.u1 - 0.8].some(function (ca) { if (ca > $.u0 + 0.15 && ca < $.u1 - 0.15 && _(ca, $, ba)) { aa = ca; return true; } return false; });
W.cota(U.U(aa), U.Y($.base), U.U(aa), U.Y($.base + $.pe), 0, ba, { desde: [false, false], semExt: true });
});
T.paredes.forEach(function ($) {
if ($.muro) return;
$.aberturas.forEach(function (aa) {
var ba = aa.u0 + 0.06, ca = [$.yb, aa.y0, aa.y1, $.yt].filter(function (ia, ja, ka) { return ja === 0 || ia - ka[ja - 1] > 0.05; });
var da = false; for (var ea = 0; ea + 1 < ca.length; ea++) if ((ca[ea + 1] - ca[ea]) * V < 6.5) da = true;
if (ca.length < 3 || da || (aa.u1 - aa.u0) * V < 6) { Y++; return; }
var fa = ca.map(function (ia) { return [U.U(ba), U.Y(ia)]; }), ga = []; for (var ha = 0; ha + 1 < ca.length; ha++) ga.push(X.cotaTxt(ca[ha + 1] - ca[ha]));
W.cadeia(fa, 0, ga, { offs: [0.1], desde: fa.map(function () { return false; }), semExt: true });
});
});
return Y;
}
function F(R, S, T, U, V) {
var W = R.D, X = c(), Y = [];
if (R.semNomes) return Y;
var Z = R.tituloEmbaixo ? null : I();
T.ambientes.forEach(function (_) {
var $ = _.base + 0.15, aa = _.base + Math.max(_.pe, 2.2), ba = [U.U(_.u0) + 1.2, U.Y(aa)], ca = [U.U(_.u1) - 1.2, U.Y($)];
if (ca[0] - ba[0] < 6) return;
var da = [(ba[0] + ca[0]) / 2, (ba[1] + ca[1]) / 2];
var ea = [[{ t: h(_.nome).toUpperCase(), h: X.K.hLetra.rotulo }, { t: Z && Z.ambiente.noCorte ? "PISO " + X.nivelTxt(_.base) : "PD = " + X.br(_.pe, 2) + " m" }], [{ t: h(_.nome).toUpperCase(), h: 2.4 }]];
var fa = [ba[0], ba[1], ca[0], ca[1]], ga = X.rotuloBloco(W, da, null, fa, { jogos: ea });
if (!ga && R.vista) ga = X.soTextos(W, function () { return X.rotuloBloco(W, da, null, fa, { jogos: ea, fundo: true, fatores: [1, 0.9, 0.8, 0.7, 0.62] }); });
if (!ga) Y.push(_.nome);
else if (Z && Z.ambiente.modelo === "caixa" && W.tb.length) {
var ha = W.tb[W.tb.length - 1]; if (/^PISO/.test(W._ultimoTexto || "")) W.add('<rect x="' + X.n(ha[0] - 0.8) + '" y="' + X.n(ha[1] - 0.5) + '" width="' + X.n(ha[2] - ha[0] + 1.6) + '" height="' + X.n(ha[3] - ha[1] + 0.8) + '" fill="none" stroke="' + Z.ambiente.cor + '" stroke-width="0.13" data-cam="ARQ-SIMBOLO" data-vs="1"/>');
}
});
return Y;
}
function G(R, S, T, U, V) {
V = V || {};
for (var W = 0; W < U.length; W++) {
var X = 1000 / U[W], Y = 0, Z = 0, _ = 0, $ = 0;
for (var aa = 0; aa < R.length; aa++) { Y += R[aa] * X + (V.fx || 0); Z += S[aa] * X + (V.fy || 0); _ = Math.max(_, S[aa] * X + (V.fy || 0)); $ = Math.max($, R[aa] * X + (V.fx || 0)); }
if (Y <= T.w && _ <= T.h) return { escala: U[W], k: X, modo: "lado" };
if (Z <= T.h && $ <= T.w) return { escala: U[W], k: X, modo: "pilha" };
}
var ba = U[U.length - 1]; return { escala: ba, k: 1000 / ba, modo: "pilha", estourou: true };
}
function H(R, S, T, U, V) {
if (typeof R.tituloAbaixo === "function") { R.tituloAbaixo(S, T, U, V); return; }
var W = b("ArqInteriores", "./arqinteriores.js");
if (W && W._int && W._int.tituloAbaixo) W._int.tituloAbaixo(R.D, S, T, U, V ? "1:" + V : null);
}
function I() { var R = a.ArqEstilo || b("ArqEstilo", "./arqestilo.js"); return (R && R.visualCorte) || null; }
function J(R, S, T, U, V, W) {
if (V === S || V.eixo === S.eixo || !(V.coord > S.u0 - 0.5 && V.coord < S.u1 + 0.5)) return;
var X = R.D, Y = c(), Z = W.secao, _ = U.U(V.coord), $ = U.Y(T.yMax) - 5, aa = U.Y(T.yMin) + 3, ba = S.eixo === "x" ? 1 : -1;
Y.linhaVazada(X, _, $, _, aa, "ARQ-CORTE");
[[$, -1, "ini"], [aa, 1, "fim"]].forEach(function (ca) { X.pecas(Y.S._motorVisual().secao(W, { letra: V.letra }, ca[2]), function (da, ea) { return [_ + ba * ea, ca[0] + ca[1] * da]; }, "ARQ-SIMBOLO"); });
(X.mascaras = X.mascaras || []).push([_ - Z.r, $ - Z.r * 2, _ + Z.r, $]);
}
function K(R) {
var S = R.D, T = c(), U = R.A, V = R.cortes, W = V.map(function (na) { return o(R, na); });
if (R.vista) W.forEach(function (na, oa) { var pa = t(s(R, V[oa], 75)); if (!pa) return; na.rua = null; na.yMin = Math.min(na.yMin, pa.yMin); na.yMax = Math.max(na.yMax, pa.yMax); });
var X = V.map(function (na, oa) { var pa = W[oa]; return na.u1 - na.u0 + 1.8 + (pa.rua ? pa.rua.passeio + pa.rua.meia + 0.6 : 0); }), Y = W.map(function (na) { return (na.yMax - na.yMin) + 0.1; });
var Z = R.tituloEmbaixo ? null : I(), _ = Z && Z.secao.noCorte ? 15 : 0, $ = Z && Z.nivel.ver && Z.nivel.lados === 2 ? 36 : 0;
var aa = (R.tituloEmbaixo ? 4 : 14) + _, ba = { fx: 24 + 36 + 40 + $, fy: aa + 6 + 20 + (R.tituloEmbaixo ? 14 : 0) };
var ca = G(X, Y, { x: U.x, y: U.y, w: U.w - 4, h: U.h - 4 }, (R.escCorte ? [R.escCorte] : (R.bloco ? [50, 75, 100, 125, 150, 200] : [25, 50, 75, 100, 125, 150, 200])), ba), da = ca.k, ea = [], fa = U.x + 4, ga = U.y + 2;
var ha = null;
if (!R.bloco) {
var ia = [25, 50, 75, 100, 125, 150, 200], ja = X.map(function (na) { for (var oa = 0; oa < ia.length; oa++) if (na * 1000 / ia[oa] + ba.fx <= U.w - 4) return oa; return ia.length - 1; });
for (var ka = 0; ka < ia.length && !ha; ka++) {
var la = ja.map(function (na) { return Math.max(na, ka); }), ma = 0; la.forEach(function (na, oa) { ma += Y[oa] * 1000 / ia[na] + ba.fy; });
if (ma <= U.h - 4) ha = la.map(function (na) { return ia[na]; });
}
if (!ha) ha = ja.map(function () { return ia[ia.length - 1]; });
}
W.forEach(function (na, oa) {
var pa = ha ? 1000 / ha[oa] : ca.k, qa = ha ? ha[oa] : ca.escala, ra = V[oa], sa = X[oa] * pa + ba.fx, ta = Y[oa] * pa + ba.fy;
(R.bloco || function (ua, va) { return va(); })("corte-" + ra.letra + ra.letra, function () {
T.escalaCota(S, qa); if (!R.tituloEmbaixo) T.titulo(S, fa, ga, "CORTE " + ra.letra + ra.letra, "ESC 1:" + qa, oa + 1);
var ua = fa + 24 + $ + (0.9 + (na.rua && na.frente < 0 ? na.rua.passeio + na.rua.meia + 0.6 : 0)) * pa, va = ga + aa + 6 + (na.yMax - na.yMin) * pa;
var wa = y(R, ra, na, ua, va, pa, R.tituloEmbaixo ? { vistaSolida: true, vistaFill: "#fff", chamadaAgua: true } : undefined);
if (R.tituloEmbaixo) H(R, fa + 24, va + 15, "CORTE " + ra.letra + ra.letra, qa);
z(R, ra, na, wa, pa); E(R, ra, na, wa, pa); D(R, ra, na, wa);
if (_) V.forEach(function (xa) { J(R, ra, na, wa, xa, Z); });
ea = ea.concat(F(R, ra, na, wa, pa));
}, "CORTE " + ra.letra + ra.letra);
if (!ha && ca.modo === "lado") fa += sa; else ga += ta;
});
if (!ha && ca.estourou) R.avisos.push("ARQ-07: os cortes não cabem em 1:" + ca.escala + " nesta folha: aumente o formato.");
if (ea.length) R.avisos.push("ARQ-07: sem lugar livre para o rótulo de " + ea.join(", ") + ".");
return { escala: ha ? ha.filter(function (na, oa) { return ha.indexOf(na) === oa; }).map(function (na) { return "1:" + na; }).join(" / ") : "1:" + ca.escala, modelos: W };
}
function L(R) {
var S = [0, 1];
if (R && R.ladoFrente != null && R.recuos && R.recuos[R.ladoFrente]) {
var T = R.recuos[R.ladoFrente], U = T.para[0] - T.de[0], V = T.para[1] - T.de[1], W = j(U, V) || 1, X = V / W, Y = -U / W, Z = R.terreno && R.terreno.contorno ? d().centroide(R.terreno.contorno) : [0, 0];
var _ = (T.de[0] + T.para[0]) / 2, $ = (T.de[1] + T.para[1]) / 2;
if ((_ + X - Z[0]) * X + ($ + Y - Z[1]) * Y < 0) { X = -X; Y = -Y; }
S = [Math.abs(X) > 0.9 ? Math.round(X) : (Math.abs(Y) > 0.9 ? 0 : X), Math.abs(Y) > 0.9 ? Math.round(Y) : (Math.abs(X) > 0.9 ? 0 : Y)];
}
var aa = [S[1], -S[0]];
return [
{ nome: "FACHADA FRONTAL", v: S }, { nome: "FACHADA LATERAL DIREITA", v: aa }, { nome: "FACHADA POSTERIOR", v: [-S[0], -S[1]] }, { nome: "FACHADA LATERAL ESQUERDA", v: [-aa[0], -aa[1]] }
];
}
function M(R, S) {
var T = R.dados, U = d(), V = S.v, W = [V[1], -V[0]], X = [], Y = Infinity, Z = -Infinity, _ = 0, $ = 0;
function aa(Ba) { return Ba[0] * W[0] + Ba[1] * W[1]; }
function ba(Ba) { return Ba[0] * V[0] + Ba[1] * V[1]; }
var ca = T.paredes.filter(function (Ba) { return k[Ba.status]; });
ca.forEach(function (Ba) {
var Ca = Ba.pts.map(aa), Da = Math.min.apply(null, Ca), Ea = Math.max.apply(null, Ca), Fa = U.centroide(Ba.pts);
X.push({ tipo: Ba.muro ? "muro" : "parede", u0: Da, u1: Ea, yb: Ba.base, yt: Ba.topo, prof: ba(Fa), status: Ba.status, id: Ba.id, w: Ba });
Y = Math.min(Y, Da); Z = Math.max(Z, Ea); _ = Math.max(_, Ba.topo); $ = Math.min($, Ba.base);
});
g(T.telhados).filter(function (Ba) { return k[Ba.status]; }).forEach(function (Ba) {
g(Ba.aguas).forEach(function (Ca) {
g(Ca.pecas).forEach(function (Da) {
var Ea = g(Da.pts); if (Ea.length < 3) return;
var Fa = Ea.map(function (Ia) { return aa([Ia.x, Ia.z]); }), Ga = 0, Ha = 0; Ea.forEach(function (Ia) { Ga += Ia.x / Ea.length; Ha += Ia.z / Ea.length; });
X.push({ tipo: "agua", poli: Ea.map(function (Ia) { return [aa([Ia.x, Ia.z]), Ia.y]; }), prof: ba([Ga, Ha]), status: Ba.status });
Fa.forEach(function (Ia) { Y = Math.min(Y, Ia); Z = Math.max(Z, Ia); }); Ea.forEach(function (Ia) { _ = Math.max(_, Ia.y); $ = Math.min($, Ia.y); });
});
});
});
function da(Ba, Ca, Da, Ea) { Y = Math.min(Y, Ba); Z = Math.max(Z, Ca); _ = Math.max(_, Ea); $ = Math.min($, Da); }
g(T.metais).filter(function (Ba) { return k[Ba.status]; }).forEach(function (Ba) {
if (Ba.chapa) {
var Ca = Ba.pts.map(aa), Da = U.centroide(Ba.pts); X.push({ tipo: "bloco", cls: "aco", u0: Math.min.apply(null, Ca), u1: Math.max.apply(null, Ca), yb: Ba.base, yt: Ba.topo, prof: ba(Da), status: Ba.status });
da(Math.min.apply(null, Ca), Math.max.apply(null, Ca), Ba.base, Ba.topo); return;
}
var Ea = [Ba.a[0], Ba.a[2]], Fa = [Ba.b[0], Ba.b[2]], Ga = aa(Ea), Ha = aa(Fa);
X.push({ tipo: "barra", cls: "aco", ua: Ga, ya: Ba.a[1], ub: Ha, yb: Ba.b[1], sa: Ba.sa, sb: Ba.sb, prof: (ba(Ea) + ba(Fa)) / 2, status: Ba.status });
da(Math.min(Ga, Ha) - Ba.sb / 2, Math.max(Ga, Ha) + Ba.sb / 2, Math.min(Ba.a[1], Ba.b[1]) - Ba.sa / 2, Math.max(Ba.a[1], Ba.b[1]) + Ba.sa / 2);
});
g(T.moveis).filter(function (Ba) { return k[Ba.status] && Ba.h1 > Ba.h0 && Ba.famId === "ra-pais-deck"; }).forEach(function (Ba) {
var Ca = Ba.pts.map(aa); X.push({ tipo: "bloco", cls: "madeira", u0: Math.min.apply(null, Ca), u1: Math.max.apply(null, Ca), yb: Ba.h0, yt: Ba.h1, prof: ba(U.centroide(Ba.pts)), status: Ba.status });
da(Math.min.apply(null, Ca), Math.max.apply(null, Ca), Ba.h0, Ba.h1);
});
g(T.tubosAparentes).forEach(function (Ba) {
var Ca = [Ba.a[0], Ba.a[2]], Da = [Ba.b[0], Ba.b[2]], Ea = aa(Ca), Fa = aa(Da);
X.push({ tipo: "tubo", ua: Ea, ya: Ba.a[1], ub: Fa, yb: Ba.b[1], dn: Ba.dn / 1000, prof: (ba(Ca) + ba(Da)) / 2 + 0.02, status: "novo" });
da(Math.min(Ea, Fa) - Ba.dn / 2000, Math.max(Ea, Fa) + Ba.dn / 2000, Math.min(Ba.a[1], Ba.b[1]), Math.max(Ba.a[1], Ba.b[1]));
});
var ea = null, fa = e(), ga = g(T.terreno && T.terreno.topos);
if (!ga.length) {
var ha = "ARQ-08: o modelo não traz topossólido (terreno cotado): o terreno das fachadas sai PLANO na cota 0,00; para mostrar o talude, modele o terreno com os pontos cotados.";
if (R.avisos && R.avisos.indexOf(ha) < 0) R.avisos.push(ha);
} else if (fa && fa.superficie && fa.cota && isFinite(Y) && ca.length) {
var ia = -Infinity; ca.forEach(function (Ba) { Ba.pts.forEach(function (Ca) { ia = Math.max(ia, ba(Ca)); }); });
var ja = fa.superficie(ga[0].pontos);
if (ja && ja.ok) {
var ka = Y - 0.9, la = Z + 0.9, ma = Math.max(0.1, (la - ka) / 300), na = [], oa = [], pa = false;
for (var qa = ka; qa <= la + 1e-9; qa += ma) {
var ra = qa * W[0] + ia * V[0], sa = qa * W[1] + ia * V[1], ta = fa.cota(ja, ra, sa);
na.push([qa, ta]); if (ta != null) oa.push(ta);
}
if (oa.length >= 2) {
var ua = 0, va = na.length - 1;
while (ua < na.length && na[ua][1] == null) ua++;
while (va >= 0 && na[va][1] == null) va--;
na.forEach(function (Ba, Ca) { if (Ba[1] == null) { pa = true; Ba[1] = Ca < ua ? na[ua][1] : (Ca > va ? na[va][1] : null); } });
na = na.filter(function (Ba) { return Ba[1] != null; });
var wa = Math.min.apply(null, oa), xa = Math.max.apply(null, oa);
if (xa - wa > 0.02) {
ea = na; _ = Math.max(_, xa); $ = Math.min($, wa - 0.25);
R.usouPerfil = true;
if (pa) { var ya = "ARQ-08: o topossólido não cobre toda a largura da fachada; fora dele o terreno segue na cota da borda (o modelo não tem dado ali)."; if (R.avisos && R.avisos.indexOf(ya) < 0) R.avisos.push(ya); }
}
}
}
}
var za = X.slice().sort(function (Ba, Ca) { return Ba.prof - Ca.prof; });
var Aa = T.vaos.filter(function (Ba) { return k[Ba.status]; });
return { items: za, vaos: Aa, uMin: Y, uMax: Z, yMax: _, yMin: $, r: W, v: V, proj: aa, prof: ba, perfil: ea };
}
function N(R, S, T, U, V, W) {
var X = R.D, Y = c(), Z = d();
function _(ua) { return U + (ua - T.uMin) * W; }
function $(ua) { return V - (ua - T.yMin) * W; }
var aa = v(R, S, T, Math.round(1000 / W));
if (aa && aa.caminhos.length) {
r().desenhar(X, aa, function (ua, va) { return [_(ua + T.uMin - q), $(-va)]; }, W, { fachada: true });
if (!T.perfil) X.linha(_(T.uMin - 0.9), $(0), _(T.uMax + 0.9), $(0), "ARQ-TERRENO");
return { U: _, Y: $ };
}
if (T.perfil && T.perfil.length >= 2) {
var ba = Math.min.apply(null, T.perfil.map(function (ua) { return ua[1]; })) - 0.25, ca = T.perfil[T.perfil.length - 1], da = T.perfil.map(function (ua) { return [_(ua[0]), $(ua[1])]; }).concat([[_(ca[0]), $(ba)], [_(T.perfil[0][0]), $(ba)]]);
Y.fundoPol(X, da, "#fff");
Z.hachuraLinhas(da, 1.6, 45).forEach(function (ua) { X.linha(ua[0], ua[1], ua[2], ua[3], "ARQ-HACHURA"); });
X._cam = "ARQ-TERRENO"; X.traco(da, true); X._cam = null;
} else {
X.linha(_(T.uMin - 0.9), $(0), _(T.uMax + 0.9), $(0), "ARQ-TERRENO");
for (var ea = _(T.uMin - 0.9); ea < _(T.uMax + 0.9); ea += 2.2) X.linha(ea, $(0), ea - 1.6, $(0) + 1.6, "ARQ-HACHURA");
}
var fa = 0, ga = {};
function ha(ua) { var va = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(ua || ""); if (!va) return "#f2f2f2"; return "#" + [1, 2, 3].map(function (wa) { return Math.round(255 - (255 - parseInt(va[wa], 16)) * 0.45).toString(16).padStart(2, "0"); }).join(""); }
function ia(ua) {
var va = R.op && R.op.coresFachada; if (!va) return null;
var wa = ua.tipo === "muro" ? "muro" : (ua.status === "novo" ? "novo" : "existente"), xa = va[wa]; if (!xa || !xa.cor) return null;
return { nome: xa.nome || wa, claro: ha(xa.cor), traco: xa.cor, k: wa };
}
function ja(ua) {
var va = [[_(ua.u0), $(ua.yt)], [_(ua.u1), $(ua.yt)], [_(ua.u1), $(ua.yb)], [_(ua.u0), $(ua.yb)]];
var wa = ia(ua);
if (wa) { Y.fundoPol(X, va, wa.claro); Z.hachuraLinhas(va, 2.2, 45).forEach(function (xa) { X.add('<line x1="' + Y.n(xa[0]) + '" y1="' + Y.n(xa[1]) + '" x2="' + Y.n(xa[2]) + '" y2="' + Y.n(xa[3]) + '" stroke="' + wa.traco + '" stroke-width="0.12" data-cam="ARQ-HACHURA"/>'); }); ga[wa.k] = ga[wa.k] || { cor: wa, itens: [] }; ga[wa.k].itens.push({ P: va, a: Math.abs(Z.areaPol(va)) }); }
else Y.fundoPol(X, va, (R.op && R.op.estiloCorte === "reforma") ? (ua.tipo === "muro" ? "#ececec" : (ua.status === "novo" ? "#fbefef" : "#f1f1f1")) : (ua.tipo === "muro" ? "#f3f3f3" : "#ffffff"));
X._cam = ua.tipo === "muro" ? "ARQ-MURO" : "ARQ-PAREDE-" + (ua.status === "novo" ? "NOVO" : "EXISTENTE"); X.traco(va, true); X._cam = null;
X.add('<polygon points="' + Y.pts(va) + '" fill="none"' + Y.atr(X, ua.tipo === "muro" ? "ARQ-MURO" : "ARQ-VAO", 1) + "/>");
fa++;
if ((ua.tipo === "parede" || (R.vaosNoMuro && ua.tipo === "muro")) && (ua.u1 - ua.u0) > 0.35) {
T.vaos.filter(function (xa) { return xa.parede === ua.id; }).forEach(function (xa) {
var ya = xa.largura / 2, za = T.proj([xa.x, xa.z]), Aa = ua.yb + xa.peitoril, Ba = Aa + xa.altura, Ca = [[_(za - ya), $(Ba)], [_(za + ya), $(Ba)], [_(za + ya), $(Aa)], [_(za - ya), $(Aa)]];
if (!R.tituloEmbaixo) {
Y.fundoPol(X, Ca, "#fff");
X._cam = "ARQ-OCULTA"; X.traco(Ca, true); X._cam = null; X.add('<polygon points="' + Y.pts(Ca) + '" fill="none"' + Y.atr(X, "ARQ-OCULTA", 1) + "/>");
if (xa.tipo === "janela") { X.linha(_(za), $(Ba), _(za), $(Aa), "ARQ-OCULTA"); X.linha(_(za - ya), ($(Aa) + $(Ba)) / 2, _(za + ya), ($(Aa) + $(Ba)) / 2, "ARQ-OCULTA"); }
return;
}
Y.fundoPol(X, Ca, xa.tipo === "janela" ? "#dbe9f4" : "#e3d3b8");
X._cam = "ARQ-VAO"; X.traco(Ca, true); X._cam = null; X.add('<polygon points="' + Y.pts(Ca) + '" fill="none"' + Y.atr(X, "ARQ-VAO", 1) + "/>");
var Da = Math.min(0.04 * W, (_(za + ya) - _(za - ya)) / 4), Ea = [[Ca[0][0] + Da, Ca[0][1] + Da], [Ca[1][0] - Da, Ca[1][1] + Da], [Ca[2][0] - Da, Ca[2][1] - Da], [Ca[3][0] + Da, Ca[3][1] - Da]];
X.add('<polygon points="' + Y.pts(Ea) + '" fill="none"' + Y.atr(X, "ARQ-FINA", 1) + "/>");
if (xa.tipo === "janela") { X.linha(_(za), $(Ba), _(za), $(Aa), "ARQ-FINA"); X.linha(_(za - ya), ($(Aa) + $(Ba)) / 2, _(za + ya), ($(Aa) + $(Ba)) / 2, "ARQ-FINA"); }
});
}
}
function ka(ua) {
var va = ua.poli.map(function (wa) { return [_(wa[0]), $(wa[1])]; });
if (Z.areaPol(va) < 0.2) { X.linha(va[0][0], va[0][1], va[va.length - 1][0], va[va.length - 1][1], "ARQ-TELHADO"); return; }
Y.fundoPol(X, va, "#d8c2a6"); X._cam = "ARQ-TELHADO"; X.traco(va, true); X._cam = null; X.add('<polygon points="' + Y.pts(va) + '" fill="none"' + Y.atr(X, "ARQ-TELHADO", 1) + "/>");
Z.hachuraLinhas(va, 4, 0).forEach(function (wa) { X.linha(wa[0], wa[1], wa[2], wa[3], "ARQ-HACHURA"); });
}
var la = { madeira: "#e4cfae", aco: "#9fb0c0" };
function ma(ua, va) { Y.fundoPol(X, ua, va); X._cam = "ARQ-VAO"; X.traco(ua, true); X._cam = null; X.add('<polygon points="' + Y.pts(ua) + '" fill="none"' + Y.atr(X, "ARQ-VAO", 1) + "/>"); }
function na(ua) { return Math.max(ua, 0.35 / W); }
function oa(ua, va, wa, xa) {
var ya = ua.ub - ua.ua, za = ua.yb - ua.ya, Aa = Math.abs(za) > Math.abs(ya), Ba;
if (Aa) { var Ca = na(xa) / 2; Ba = [[_(ua.ua - Ca), $(ua.ya)], [_(ua.ua + Ca), $(ua.ya)], [_(ua.ub + Ca), $(ua.yb)], [_(ua.ub - Ca), $(ua.yb)]]; }
else { var Da = na(wa) / 2; Ba = [[_(ua.ua), $(ua.ya + Da)], [_(ua.ub), $(ua.yb + Da)], [_(ua.ub), $(ua.yb - Da)], [_(ua.ua), $(ua.ya - Da)]]; }
ma(Ba, va);
}
T.items.forEach(function (ua) {
if (ua.tipo === "agua") ka(ua);
else if (ua.tipo === "barra") oa(ua, la.aco, ua.sa, ua.sb);
else if (ua.tipo === "tubo") oa(ua, "#6f8fb5", ua.dn, ua.dn);
else if (ua.tipo === "bloco") ma([[_(ua.u0), $(ua.yt)], [_(ua.u1), $(ua.yt)], [_(ua.u1), $(ua.yb)], [_(ua.u0), $(ua.yb)]], la[ua.cls] || "#ccc");
else ja(ua);
});
var pa = ["muro", "novo", "existente"], qa = pa.filter(function (ua) { return ga[ua]; }), ra = _(T.uMax) + 2, sa = 0;
T.items.forEach(function (ua) { if (ua.tipo === "parede") sa = Math.max(sa, ua.yt); });
var ta = $(sa > 0.05 ? sa : T.yMax) + 4.5;
qa.forEach(function (ua, va) {
var wa = ga[ua], xa = wa.itens.sort(function (Aa, Ba) { return Ba.a - Aa.a; })[0], ya = Z.centroide(xa.P), za = ta + va * 4.4;
X.add('<line x1="' + Y.n(ya[0]) + '" y1="' + Y.n(ya[1]) + '" x2="' + Y.n(ra + 6) + '" y2="' + Y.n(za) + '" stroke="#9B2626" stroke-width="0.18" stroke-dasharray="1.6 0.8" data-cam="ARQ-LIDER"/>');
X.add('<circle cx="' + Y.n(ya[0]) + '" cy="' + Y.n(ya[1]) + '" r="0.7" fill="#9B2626" stroke="none" data-cam="ARQ-LIDER"/>');
X.add('<rect x="' + Y.n(ra + 6.4) + '" y="' + Y.n(za - 2.2) + '" width="3.6" height="3.6" fill="' + wa.cor.traco + '" stroke="#000" stroke-width="0.12"/>');
X.texto(ra + 11, za + 0.6, "C" + (pa.indexOf(ua) + 1) + " — " + wa.cor.nome.toUpperCase(), 2.2, { al: "E" });
});
void fa;
return { U: _, Y: $ };
}
function O(R, S, T, U, V) {
var W = R.D, X = c(), Y = U.U(T.uMin) - 14, Z = [0], _ = 0, $ = 0;
T.items.forEach(function (ha) { if (ha.tipo === "parede") _ = Math.max(_, ha.yt); if (ha.tipo === "agua") ha.poli.forEach(function (ia) { $ = Math.max($, ia[1]); }); });
if (_ > 0.05) Z.push(_); if ($ > _ + 0.05) Z.push($);
var aa = Z.sort(function (ha, ia) { return ha - ia; });
if (aa.length >= 2) {
var ba = aa.map(function (ha) { return [Y, U.Y(ha)]; }), ca = []; for (var da = 0; da + 1 < aa.length; da++) ca.push(X.cotaTxt(aa[da + 1] - aa[da]));
W.cadeia(ba, 0, ca, { offs: [4.5], desde: ba.map(function () { return false; }), semExt: true });
}
var ea = U.U(T.uMax) + 14, fa = [{ y: 0, t: "±0,00" + x(R) }]; w(R, _).forEach(function (ha) { fa.push(ha); }); if (_ > 0.05) fa.push({ y: _, t: X.nivelTxt(_) }); if ($ > _ + 0.05) fa.push({ y: $, t: X.nivelTxt($) + (C(R) ? " cumeeira" : " ponto mais alto do telhado") });
(R.tituloEmbaixo || R.vista ? B : A)(W, ea, fa, U);
var ga = U.Y(0) + 9; W.cota(U.U(T.uMin), ga, U.U(T.uMax), ga, 0, X.cotaTxt(T.uMax - T.uMin), { desde: [false, false], semExt: true });
}
function P(R) {
var S = R.D, T = c(), U = R.A, V = L(R.idx).filter(function (ja, ka) { return !R.soFachadas || R.soFachadas.indexOf(ka) >= 0; }), W = V.map(function (ja) { return M(R, ja); });
var X = W.map(function (ja) { return ja.uMax - ja.uMin + 1.8; }), Y = W.map(function (ja) { return ja.yMax - ja.yMin + 0.3; });
var Z = { w: U.w / 2 - 4, h: U.h / 2 - 2 }, _ = R.tituloEmbaixo ? 4 : 14, $ = { fx: 14 + 30, fy: _ + 18 + (R.tituloEmbaixo ? 12 : 0) };
var aa = R.escFachada ? [R.escFachada] : R.bloco ? [50, 75, 100, 125, 150, 200] : [25, 50, 75, 100, 125, 150, 200], ba = 0.005, ca = null;
var da = R.vista && R.bloco ? a.ArqDiagrama || (typeof require === "function" ? require("./arqdiagrama.js") : null) : null;
function ea(ja) { var ka = da.empacotar(W.map(function (la, ma) { return { id: "f" + ma, w: (la.uMax - la.uMin) * ja + 84, h: Y[ma] * ja + $.fy, ordem: ma }; }), { w: U.w, h: U.h }); return ka.folhas.length === 1 && !ka.naoCabe.length; }
for (var fa = 0; fa < aa.length && !ca; fa++) {
var ga = 1000 / aa[fa], ha = true;
if (da) ha = ea(ga);
else for (var ia = 0; ia < W.length; ia++) if (X[ia] * ga + $.fx > Z.w || Y[ia] * ga + $.fy > Z.h) ha = false;
if (ha) { ca = aa[fa]; ba = ga; }
}
if (!ca) { ca = 200; ba = 5; R.avisos.push("ARQ-08: as fachadas não cabem em 1:200 nesta folha: aumente o formato."); }
W.forEach(function (ja, ka) {
var la = ka % 2, ma = Math.floor(ka / 2), na = U.x + 4 + la * (U.w / 2), oa = U.y + 2 + ma * (U.h / 2);
(R.bloco || function (pa, qa) { return qa(); })("fachada-" + (ka + 1), function () {
T.escalaCota(S, ca); if (!R.tituloEmbaixo) T.titulo(S, na, oa, V[ka].nome, "ESC 1:" + ca, ka + 1);
var pa = na + 14 + 0.9 * ba, qa = oa + _ + (ja.yMax - ja.yMin) * ba + 4;
var ra = N(R, V[ka], ja, pa, qa, ba);
O(R, V[ka], ja, ra, ba);
if (R.tituloEmbaixo) H(R, na + 14, qa + 12, V[ka].nome, ca);
}, V[ka].nome);
});
return { escala: "1:" + ca };
}
var Q = { escolherCortes: l, cortes: K, fachadas: P, escolherEscala: G, modeloCorte: o, modeloFachada: M, vetoresVista: L,
desenharCorte: y, colocarNiveis: A, cumeeiraReal: C, escondida: p };
a.ArqCortes = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
