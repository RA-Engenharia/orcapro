/*RA:e393c5cf31c62fdca842a708681793a5:8de318d706f4b0267f5a02d54adc520e*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b();
else a.BlocokExec = b();
})(typeof self !== "undefined" ? self : this, function () {
"use strict";
var a = 1e-6;
function b(Y) { return Math.round((+Y || 0) * 1000) / 1000; }
function c(Y) { return Math.round((+Y || 0) * 10000) / 10000; }
function d(Y, Z) { var _ = +Y; return isFinite(_) ? _ : (Z == null ? 0 : Z); }
function e(Y) { return JSON.parse(JSON.stringify(Y)); }
var f = {
10: { esp: 0.10, nucleo: 0.07, peso: 38, concreto: 0.07, concretoFranqueado: 0, tuboMax: 60 },
13: { esp: 0.13, nucleo: 0.10, peso: 45, concreto: 0.10, concretoFranqueado: 0.08, tuboMax: 90 },
15: { esp: 0.15, nucleo: 0.12, peso: 50, concreto: 0.12, concretoFranqueado: 0.10, tuboMax: 120 },
20: { esp: 0.20, nucleo: 0.17, peso: 62, concreto: 0.17, concretoFranqueado: 0.15, tuboMax: 150 }
};
var g = {
peca: "Laudos UFMG/LAEES out/2022 (peça 90×90, faces 1,5 cm, ~45 kg na de 15 cm) e sites/vídeos da franquia Blocok",
peso: "Tabela de franqueado (38/45/50/62 kg) — confirmar com a fábrica",
concreto: "Faixa de reforço com o núcleo inteiro concretado (EPS retirado, faces como fôrma); o franqueado de Tietê-SP cita pilar até 8/10/15 cm (opção conservadora)",
diretriz: "Diretriz SiNAT nº 019 (maio/2026) — blocos pré-fabricados de EPS revestidos (vedação)"
};
var h = {
transpasseMin: 0.33,
espacamentoEstruturaMax: 4.0,
ancoragemLigacao: 0.15,
encunhamentoMin: 0.030
};
function i() {
return {
placa: 0.90,
junta: 0.015,
face: 0.015,
transpasse: 0.50,
transpasseMin: h.transpasseMin,
recorteMin: 0.15,
fiadaAcerto: "dividir",
distJuntaCantoVao: 0.15,
serra: 0.005,
pilarete: { largura: 0.20, espMax: h.espacamentoEstruturaMax, portaSempre: true, janelaMin: 1.20, esperaFundacao: 0.50 },
verga: { altura: 0.15, apoioMin: 0.30, apoioFrac: 0.20, vaoMaxVerga: 2.0 },
contraverga: { altura: 0.15, apoioMin: 0.40, apoioFrac: 0.20 },
cinta: { altura: 0.15, intermediarias: [] },
aco: {
pilarete: { barras: 2, bitola: 10, estriboBitola: 5.0, estriboEsp: 0.20 },
verga: { barras: 2, bitola: 8 },
contraverga: { barras: 2, bitola: 6.3 },
cinta: { barras: 2, bitola: 8 },
ancoragem: 0.30
},
argamassa: { perda: 0.10, nivelamento: 0.02, estimado: true },
tratamento: {
faces: 2, telaLarguraM: 0.10, acIIIkgPorM: 1.0, seladorLPorM: 0.03, estimado: true
},
fiadasPorDia: 2,
produtividade: { m2Dia: 48.2, equipe: 3, estimado: true,
fonte: "48,20 m²/dia: quadro “Comparativo Blocok x Bloco” de site não oficial (sem tamanho de equipe); equipe de 3 profissionais: MARTINS et al., BJD v. 10, n. 11, 2024, p. 8" },
encunhamento: h.encunhamentoMin
};
}
function j(Y, Z) {
if (!Z || typeof Z !== "object") return Y;
Object.keys(Z).forEach(function (_) {
var $ = Z[_];
if ($ && typeof $ === "object" && !Array.isArray($) && Y[_] && typeof Y[_] === "object" && !Array.isArray(Y[_])) j(Y[_], $);
else if ($ !== undefined) Y[_] = $;
});
return Y;
}
function k(Y) { return j(i(), Y ? e(Y) : null); }
function l(Y) {
var Z = d(Y, 15);
if (Z < 1) Z = Z * 100;
var _ = 15, $ = Infinity;
Object.keys(f).forEach(function (aa) { var ba = Math.abs(+aa - Z); if (ba < $) { $ = ba; _ = +aa; } });
return _;
}
function m(Y) { return f[l(Y)]; }
function n(Y, Z) {
var _ = Math.max(Y.x, Z.x), $ = Math.max(Y.y, Z.y);
var aa = Math.min(Y.x + Y.w, Z.x + Z.w), ba = Math.min(Y.y + Y.h, Z.y + Z.h);
if (aa - _ <= a || ba - $ <= a) return null;
return { x: _, y: $, w: aa - _, h: ba - $ };
}
function o(Y, Z) {
var _ = n(Y, Z); if (!_) return [Y];
var $ = [];
if (_.y - Y.y > a) $.push({ x: Y.x, y: Y.y, w: Y.w, h: _.y - Y.y });
if (Y.y + Y.h - (_.y + _.h) > a) $.push({ x: Y.x, y: _.y + _.h, w: Y.w, h: Y.y + Y.h - (_.y + _.h) });
if (_.x - Y.x > a) $.push({ x: Y.x, y: _.y, w: _.x - Y.x, h: _.h });
if (Y.x + Y.w - (_.x + _.w) > a) $.push({ x: _.x + _.w, y: _.y, w: Y.x + Y.w - (_.x + _.w), h: _.h });
return $;
}
function p(Y, Z) {
var _ = Y.slice();
Z.forEach(function ($) { var aa = []; _.forEach(function (ba) { aa = aa.concat(o(ba, $)); }); _ = aa; });
return _;
}
function q(Y) {
if (!Y.length) return 0;
var Z = []; Y.forEach(function (ga) { Z.push(ga.x, ga.x + ga.w); });
Z.sort(function (ga, ha) { return ga - ha; });
var _ = 0;
for (var $ = 0; $ < Z.length - 1; $++) {
var aa = Z[$], ba = Z[$ + 1]; if (ba - aa <= a) continue;
var ca = [];
Y.forEach(function (ga) { if (ga.x <= aa + a && ga.x + ga.w >= ba - a) ca.push([ga.y, ga.y + ga.h]); });
ca.sort(function (ga, ha) { return ga[0] - ha[0]; });
var da = 0, ea = -Infinity, fa = -Infinity;
ca.forEach(function (ga) { if (ga[0] > fa) { if (fa > ea) da += fa - ea; ea = ga[0]; fa = ga[1]; } else if (ga[1] > fa) fa = ga[1]; });
if (fa > ea) da += fa - ea;
_ += da * (ba - aa);
}
return _;
}
function r(Y, Z) { var _ = Y.x1 - Y.x0; return _ > 1e-12 ? Y.y0 + (Y.y1 - Y.y0) * (Z - Y.x0) / _ : Y.y0; }
function s(Y, Z) {
if (!Array.isArray(Y) || !Y.length) return null;
var _ = [];
Y.forEach(function (ba) {
if (!ba) return;
var ca = +ba.x0, da = +ba.x1, ea = +ba.y0, fa = +ba.y1;
if (!isFinite(ca) || !isFinite(da) || !isFinite(ea) || !isFinite(fa) || da <= ca) return;
var ga = { x0: ca, x1: da, y0: ea, y1: fa }, ha = Math.max(0, ca), ia = Math.min(Z, da);
if (ia - ha < 1e-6) return;
_.push({ x0: ha, x1: ia, y0: Math.max(0, r(ga, ha)), y1: Math.max(0, r(ga, ia)) });
});
_.sort(function (ba, ca) { return ba.x0 - ca.x0; });
var $ = [], aa = 0;
_.forEach(function (ba, ca) {
if (ca > 0 && ba.x0 < aa - 1e-9) { var da = { x0: ba.x0, x1: ba.x1, y0: ba.y0, y1: ba.y1 }; ba = { x0: aa, x1: ba.x1, y0: Math.max(0, r(da, aa)), y1: ba.y1 }; }
if (ba.x1 - ba.x0 < 1e-6) return;
$.push(ba); aa = ba.x1;
});
return $.length ? $ : null;
}
function t(Y) {
var Z = -Infinity, _ = Infinity;
Y.forEach(function ($) { Z = Math.max(Z, $.y0, $.y1); _ = Math.min(_, $.y0, $.y1); });
return { max: Z, min: _ };
}
function u(Y, Z) { return Y.map(function (_) { return { x0: _.x0, x1: _.x1, y0: Math.max(0, _.y0 - Z), y1: Math.max(0, _.y1 - Z) }; }); }
function v(Y, Z) {
var _ = null;
for (var $ = 0; $ < Y.length; $++) {
var aa = Y[$];
if (Z < aa.x0 - 1e-9) return _ ? _.y1 : aa.y0;
if (Z <= aa.x1 + 1e-9) return r(aa, Z);
_ = aa;
}
return _ ? _.y1 : 0;
}
function w(Y, Z, _) {
var $ = [], aa = Z, ba = null;
function ca(ha, ia) { if (ha > aa + 1e-9) { $.push({ a: aa, b: ha, fa: ia, fb: ia }); aa = ha; } }
for (var da = 0; da < Y.length && aa < _ - 1e-9; da++) {
var ea = Y[da]; if (ea.x1 <= aa + 1e-9) { ba = ea; continue; }
if (ea.x0 > aa + 1e-9) ca(Math.min(ea.x0, _), ba ? ba.y1 : ea.y0);
if (aa >= _ - 1e-9) break;
var fa = Math.max(aa, ea.x0), ga = Math.min(_, ea.x1);
if (ga > fa + 1e-9) { $.push({ a: fa, b: ga, fa: r(ea, fa), fb: r(ea, ga) }); aa = ga; }
ba = ea;
}
if (aa < _ - 1e-9) ca(_, ba ? ba.y1 : (Y.length ? Y[Y.length - 1].y1 : 0));
return $;
}
function x(Y) {
var Z = Y.filter(function (da, ea) { var fa = Y[(ea + Y.length - 1) % Y.length]; return Math.abs(da[0] - fa[0]) > 1e-9 || Math.abs(da[1] - fa[1]) > 1e-9; }), _ = true;
while (_ && Z.length > 3) {
_ = false;
for (var $ = 0; $ < Z.length; $++) {
var aa = Z[($ + Z.length - 1) % Z.length], ba = Z[$], ca = Z[($ + 1) % Z.length];
if (Math.abs((ba[0] - aa[0]) * (ca[1] - aa[1]) - (ba[1] - aa[1]) * (ca[0] - aa[0])) < 1e-10) { Z.splice($, 1); _ = true; break; }
}
}
return Z;
}
function y(Y) { var Z = 0; for (var _ = 0; _ < Y.length; _++) { var $ = Y[(_ + 1) % Y.length]; Z += Y[_][0] * $[1] - $[0] * Y[_][1]; } return Math.abs(Z) / 2; }
function z(Y, Z, _) {
_ = _ || 0;
var $ = Y.x, aa = Y.x + Y.w, ba = Y.y, ca = Y.y + Y.h, da = [], ea = w(Z, $, aa);
function fa(na, oa) { oa = Math.min(ca, Math.max(ba, oa)); var pa = da[da.length - 1]; if (pa && Math.abs(pa[0] - na) < 1e-9 && Math.abs(pa[1] - oa) < 1e-9) return; da.push([na, oa]); }
ea.forEach(function (na) {
var oa = na.fa - _, pa = na.fb - _, qa = [];
fa(na.a, oa);
[ba, ca].forEach(function (ra) { if ((oa - ra) * (pa - ra) < 0) qa.push((ra - oa) / (pa - oa)); });
qa.sort(function (ra, sa) { return ra - sa; });
qa.forEach(function (ra) { fa(na.a + ra * (na.b - na.a), oa + ra * (pa - oa)); });
fa(na.b, pa);
});
var ga = 0, ha = true;
da.forEach(function (na) { ga = Math.max(ga, na[1] - ba); if (na[1] < ca - 1e-6) ha = false; });
if (!da.length || ga <= 1e-6) return { tipo: "fora", hMax: 0 };
var ia = da[0][1] - ba, ja = da[da.length - 1][1] - ba;
if (ha) return { tipo: "inteiro", hMax: Y.h, hEsq: Y.h, hDir: Y.h };
var ka = x(da.concat([[aa, ba], [$, ba]])), la = Infinity, ma = -Infinity;
da.forEach(function (na) { if (na[1] > ba + 1e-6) { la = Math.min(la, na[0]); ma = Math.max(ma, na[0]); } });
return { tipo: "corte", pts: ka, area: y(ka), hMax: ga, hEsq: ia, hDir: ja, chain: da, x0c: isFinite(la) ? la : $, x1c: isFinite(ma) ? ma : aa };
}
function A(Y, Z, _, $) {
if (Y <= $ && Z <= $) return (Y + Z) / 2 * _;
if (Y >= $ && Z >= $) return $ * _;
var aa = ($ - Y) / (Z - Y) * _;
return Y < $ ? (Y + $) / 2 * aa + $ * (_ - aa) : $ * aa + ($ + Z) / 2 * (_ - aa);
}
function B(Y, Z, _) { var $ = 0; for (var aa = 0; aa < Y.length - 1; aa++) { var ba = Y[aa + 1][0] - Y[aa][0]; if (ba > 0) $ += A(Y[aa][1] - Z, Y[aa + 1][1] - Z, ba, _); } return $; }
function C(Y, Z, _) { var $ = 0; w(Y, Z, _).forEach(function (aa) { $ += (aa.fa + aa.fb) / 2 * (aa.b - aa.a); }); return $; }
function D(Y, Z, _) { var $ = 0; w(Y, Z, _).forEach(function (aa) { $ += Math.sqrt(Math.pow(aa.b - aa.a, 2) + Math.pow(aa.fb - aa.fa, 2)); }); return $; }
function E(Y, Z, _) { var $ = Infinity; w(Y, Z, _).forEach(function (aa) { $ = Math.min($, aa.fa, aa.fb); }); return $; }
function F(Y, Z, _, $) {
var aa = 0;
w(Y, Z, _).forEach(function (ba) {
var ca = ba.b - ba.a, da = ba.fa - $, ea = ba.fb - $;
if (da >= 0 && ea >= 0) aa += ca; else if (da > 0 && ea < 0) aa += ca * da / (da - ea); else if (da < 0 && ea > 0) aa += ca * ea / (ea - da);
});
return aa;
}
function G(Y, Z) {
if (!Y.length) return 0;
var _ = [];
Y.forEach(function (la) { _.push(la.x0, la.x1); });
Z.forEach(function (la) { _.push(la.x0, la.x1); });
_.sort(function (la, ma) { return la - ma; });
var $ = 0;
for (var aa = 0; aa < _.length - 1; aa++) {
var ba = _[aa], ca = _[aa + 1]; if (ca - ba <= 1e-9) continue;
var da = 12, ea = (ca - ba) / da;
for (var fa = 0; fa < da; fa++) {
var ga = ba + (fa + 0.5) * ea, ha = [];
Y.forEach(function (la) { if (ga > la.x0 && ga < la.x1) { var ma = la.lo(ga), na = la.hi(ga); if (na > ma) ha.push([ma, na]); } });
ha.sort(function (la, ma) { return la[0] - ma[0]; });
var ia = 0, ja = -Infinity, ka = -Infinity;
ha.forEach(function (la) { if (la[0] > ka) { if (ka > ja) ia += ka - ja; ja = la[0]; ka = la[1]; } else if (la[1] > ka) ka = la[1]; });
if (ka > ja) ia += ka - ja;
$ += ia * ea;
}
}
return $;
}
function H(Y) { return [c(Y[0]), c(Y[1])]; }
function I(Y, Z) {
Y = Y || {};
var _ = String(Y.tipo || "livre").toLowerCase();
if (["livre", "canto", "t", "pilar"].indexOf(_) < 0) _ = "livre";
if (_ === "t") _ = "T";
var $ = Y.dono != null ? Y.dono !== false : (_ === "canto" ? Z === "ini" : true);
return { tipo: _, espOutro: _ === "livre" ? 0 : Math.max(0, d(Y.espOutro, 0.15)), passaPar: d(Y.passaPar, Z === "ini" ? 0 : 1) % 2, dono: $ };
}
function J(Y, Z) {
Y = Y || {};
var _ = l(Y.espessura);
var $ = Math.max(0, d(Y.comprimento));
var aa = Math.max(0, d(Y.altura));
var ba = Y.topo === "encunhamento" ? "encunhamento" : "cinta";
var ca = s(Y.topoPerfil, $), da = null, ea = null, fa = Math.max(Z.encunhamento, h.encunhamentoMin);
if (ca) {
var ga = t(ca);
if (ga.max - ga.min < 0.005) ca = null;
else { aa = ga.max; ea = C(ca, 0, $); }
}
var ha = ba === "encunhamento" ? Math.max(0, aa - fa) : aa;
if (ca) { da = ba === "encunhamento" ? u(ca, fa) : ca; ha = t(da).max; }
var ia = (Y.vaos || []).map(function (ja, ka) {
var la = String(ja.tipo || "").toLowerCase().indexOf("port") === 0 ? "porta" : "janela";
var ma = Math.max(0, d(ja.y)); if (la === "porta") ma = 0;
return { id: ja.id || ((la === "porta" ? "PT" : "JN") + (ka + 1)), tipo: la, x: d(ja.x), y: ma, w: Math.max(0, d(ja.w)), h: Math.max(0, d(ja.h)) };
}).filter(function (ja) { return ja.w > 0.05 && ja.h > 0.05; });
return {
id: Y.id != null ? String(Y.id) : "PAR", nome: Y.nome || "", comprimento: $, altura: aa, Hutil: ha, esp: _,
cat: f[_], vaos: ia, ini: I(Y.ini, "ini"), fim: I(Y.fim, "fim"),
tees: (Y.tees || []).map(function (ja) { return d(ja); }).filter(function (ja) { return ja > 0 && ja < $; }),
topo: ba, externa: !!Y.externa,
perfilNom: ca, perfil: da, areaNom: ea,
acerto: ["dividir", "cinta", "topo"].indexOf(Z.fiadaAcerto) >= 0 ? Z.fiadaAcerto : "dividir"
};
}
function K(Y, Z) {
function _($, aa) {
var ba = $.espOutro / 2;
if ($.tipo === "canto") return (Z % 2 === $.passaPar) ? -ba : ba;
if ($.tipo === "T" || $.tipo === "pilar") return ba;
return 0;
}
return { x0: _(Y.ini), x1: Y.comprimento - _(Y.fim) };
}
function L(Y, Z) {
var _ = [], $ = Z.pilarete.largura, aa = Y.comprimento, ba = Y.Hutil, ca = Y.perfil || null;
var da = function (Fa) { return ca ? v(ca, Fa) : ba; }, ea = Y.cintaAlt || Z.cinta.altura;
var fa = [];
function ga(Fa, Ga, Ha) {
for (var Ia = 0; Ia < fa.length; Ia++) if (Math.abs(fa[Ia].c - Fa) < $ - a) { if (fa[Ia].motivo.indexOf(Ga) < 0) fa[Ia].motivo += " + " + Ga; return; }
fa.push({ c: Fa, motivo: Ga, dono: Ha !== false });
}
[["ini", 0, 1], ["fim", aa, -1]].forEach(function (Fa) {
var Ga = Y[Fa[0]], Ha = Fa[1], Ia = Fa[2];
if (Ga.tipo === "livre") ga(Ha + Ia * $ / 2, "borda livre");
else if (Ga.tipo === "canto") ga(Ha - Ia * Ga.espOutro / 2 + Ia * $ / 2, "canto", Ga.dono);
else if (Ga.tipo === "T") { }
});
Y.tees.forEach(function (Fa) { ga(Fa, "encontro em T"); });
Y.vaos.forEach(function (Fa) {
var Ga = (Fa.tipo === "porta" && Z.pilarete.portaSempre) || (Fa.w >= Z.pilarete.janelaMin - a);
if (!Ga) return;
ga(Fa.x - $ / 2, "borda de " + (Fa.tipo === "porta" ? "porta " : "janela ") + Fa.id);
ga(Fa.x + Fa.w + $ / 2, "borda de " + (Fa.tipo === "porta" ? "porta " : "janela ") + Fa.id);
});
function ha(Fa) {
for (var Ga = 0; Ga < Y.vaos.length; Ga++) { var Ha = Y.vaos[Ga]; if (Fa + $ / 2 > Ha.x + a && Fa - $ / 2 < Ha.x + Ha.w - a) return Ha; }
return null;
}
var ia = 0;
while (ia++ < 200) {
fa.sort(function (Fa, Ga) { return Fa.c - Ga.c; });
var ja = [{ c: 0 }].concat(fa, [{ c: aa }]);
var ka = false;
for (var la = 0; la < ja.length - 1 && !ka; la++) {
var ma = ja[la + 1].c - ja[la].c;
if (ma <= Z.pilarete.espMax + a) continue;
var na = ja[la].c + Math.min(Z.pilarete.espMax, ma / Math.ceil(ma / Z.pilarete.espMax));
var oa = ha(na);
if (oa) {
var pa = oa.x - $ / 2, qa = oa.x + oa.w + $ / 2;
na = (Math.abs(pa - ja[la].c) > $ && pa > ja[la].c) ? pa : qa;
}
if (na <= ja[la].c + a || na >= ja[la + 1].c - a) { _.push("Trecho de " + b(ma) + " m sem como intercalar pilarete (vãos seguidos) — conferir no cálculo."); break; }
ga(na, "espaçamento máximo " + Z.pilarete.espMax.toFixed(1).replace(".", ",") + " m (SiNAT 019)");
ka = true;
}
if (!ka) break;
}
fa.sort(function (Fa, Ga) { return Fa.c - Ga.c; });
var ra = fa.map(function (Fa, Ga) {
var Ha = Math.max(-Y.ini.espOutro / 2, Fa.c - $ / 2), Ia = Math.min(aa + Y.fim.espOutro / 2, Fa.c + $ / 2);
var Ja = { id: "PL" + (Ga + 1), tipo: "pilarete", x: c(Ha), y: 0, w: c(Ia - Ha), h: c(ba), motivo: Fa.motivo, dono: Fa.dono };
if (ca) {
var Ka = z({ x: Ja.x, y: 0, w: Ja.w, h: ba }, ca);
if (Ka.tipo === "corte") { Ja.h = c(Ka.hMax); Ja.hMed = c(Ka.area / Math.max(Ja.w, 1e-9)); Ja.hEsq = c(Ka.hEsq); Ja.hDir = c(Ka.hDir); Ja.pts = Ka.pts.map(H); Ja.inclinada = true; }
else if (Ka.tipo === "inteiro") Ja.hMed = Ja.h;
else { Ja.hMed = 0; Ja.h = 0; }
}
return Ja;
});
if (Y.cat.concreto < 0.10 - 1e-9 && ra.length) _.push("A peça de " + Y.esp + " cm não aceita pilar embutido (núcleo de " + Math.round(Y.cat.nucleo * 100) + " cm, abaixo dos 10 cm da NBR 6118). Use 13 cm ou mais, ou estrutura externa à parede.");
var sa = [], ta = [], ua = -Y.ini.espOutro / 2, va = aa + Y.fim.espOutro / 2;
Y.vaos.forEach(function (Fa) {
var Ga = Math.max(Z.verga.apoioMin, Z.verga.apoioFrac * Fa.w);
var Ha = Fa.y + Fa.h, Ia = Z.verga.altura, Ja = da(Fa.x + Fa.w / 2);
var Ka = { id: "V-" + Fa.id, tipo: "verga", vao: Fa.id, vaoW: b(Fa.w), apoio: b(Ga), x: c(Math.max(ua, Fa.x - Ga)), y: c(Ha), h: c(Ia) };
Ka.w = c(Math.min(va, Fa.x + Fa.w + Ga) - Ka.x);
if (Ha + Ia > Ja - ea + a) { Ka.naCinta = true; Ka.nota = "Topo do vão encosta na cinta de respaldo: a verga é a própria cinta (armadura somada no cálculo)."; }
if (Fa.w > Z.verga.vaoMaxVerga + a) { Ka.viga = true; Ka.nota = (Ka.nota ? Ka.nota + " " : "") + "Vão de " + Fa.w.toFixed(2).replace(".", ",") + " m passa de " + Z.verga.vaoMaxVerga.toFixed(2).replace(".", ",") + " m: dimensionar como VIGA."; }
if (Fa.x - Ga < ua - a || Fa.x + Fa.w + Ga > va + a) _.push("Verga do " + Fa.id + " sem apoio completo de um dos lados (vão perto da ponta) — ancorar no pilarete.");
sa.push(Ka);
if (Fa.tipo === "janela" && Fa.y > Z.contraverga.altura + a) {
var La = Math.max(Z.contraverga.apoioMin, Z.contraverga.apoioFrac * Fa.w);
var Ma = { id: "CV-" + Fa.id, tipo: "contraverga", vao: Fa.id, vaoW: b(Fa.w), apoio: b(La), x: c(Math.max(ua, Fa.x - La)), y: c(Fa.y - Z.contraverga.altura), h: c(Z.contraverga.altura) };
Ma.w = c(Math.min(va, Fa.x + Fa.w + La) - Ma.x);
ta.push(Ma);
}
});
function wa(Fa) {
Fa.sort(function (Ha, Ia) { return Ha.y - Ia.y || Ha.x - Ia.x; });
var Ga = [];
Fa.forEach(function (Ha) {
var Ia = Ga.length ? Ga[Ga.length - 1] : null;
if (Ia && Math.abs(Ia.y - Ha.y) < 0.02 && Ha.x <= Ia.x + Ia.w + a) {
var Ja = Math.max(Ia.x + Ia.w, Ha.x + Ha.w); Ia.w = c(Ja - Ia.x); Ia.vao += "+" + Ha.vao; Ia.id += "+" + Ha.vao; Ia.vaoW = Math.max(Ia.vaoW, Ha.vaoW);
Ia.unida = true; if (Ha.viga) Ia.viga = true; if (Ha.naCinta) Ia.naCinta = true;
} else Ga.push(Ha);
});
return Ga;
}
sa = wa(sa); ta = wa(ta);
var xa = [];
if (Y.topo === "cinta") {
var ya = { id: "CR", tipo: "cinta", nome: "cinta de respaldo", x: c(ua), y: c(ba - ea), w: c(va - ua), h: c(ea) };
if (ca) {
var za = [];
w(ca, ua, va).forEach(function (Fa) { if (!za.length || Math.abs(za[za.length - 1][0] - Fa.a) > 1e-9 || Math.abs(za[za.length - 1][1] - Fa.fa) > 1e-9) za.push([Fa.a, Fa.fa]); za.push([Fa.b, Fa.fb]); });
var Aa = za.map(function (Fa) { return [Fa[0], Math.max(0, Fa[1] - ea)]; }).reverse(), Ba = x(za.concat(Aa));
var Ca = Infinity, Da = 0; za.forEach(function (Fa) { Ca = Math.min(Ca, Math.max(0, Fa[1] - ea)); Da = Math.max(Da, Fa[1]); });
ya.y = c(Ca); ya.yTopo = c(Da); ya.pts = Ba.map(H); ya.area = c(y(Ba)); ya.compReal = c(D(ca, ua, va));
ya.hEsq = c(da(ua)); ya.hDir = c(da(va)); ya.inclinada = true;
}
xa.push(ya);
}
(Z.cinta.intermediarias || []).forEach(function (Fa, Ga) {
Fa = d(Fa); if (Fa > 0.3 && Fa < ba - ea - 0.3) xa.push({ id: "CI" + (Ga + 1), tipo: "cinta", nome: "cinta intermediária", x: c(ua), y: c(Fa), w: c(va - ua), h: c(Z.cinta.altura) });
});
var Ea = [];
["ini", "fim"].forEach(function (Fa) { var Ga = Y[Fa]; if (Ga.tipo === "T" || Ga.tipo === "pilar") Ea.push({ lado: Fa, tipo: Ga.tipo, ancoragem: h.ancoragemLigacao }); });
return { pilaretes: ra, vergas: sa, contravergas: ta, cintas: xa, ligacoes: Ea, avisos: _ };
}
function M(Y, Z) {
var _ = [];
for (var $ = 0; $ < Y.length - 1; $++) _.push(Y[$].x + Y[$].w + Z / 2);
return _;
}
function N(Y, Z, _, $) {
var aa = $.placa, ba = $.junta, ca = 0.005;
var da = Z - Y;
if (da <= aa + a) return { pecas: [{ x: Y, w: da }], custo: da < aa - 0.002 ? 1 : 0 };
var ea = $.transpasseMin * aa, fa = $.distJuntaCantoVao;
var ga = Math.round(ba / ca), ha = Math.round($.recorteMin / ca), ia = Math.round(aa / ca);
var ja = Math.floor(da / ca + a);
var ka = new Array(ja + 1), la = new Array(ja + 1), ma = new Array(ja + 1);
for (var na = 0; na <= ja; na++) ka[na] = Infinity;
ka[0] = 0;
function oa(Ca) {
var Da = Infinity, Ea;
for (Ea = 0; Ea < _.baixo.length; Ea++) { var Fa = Math.abs(Ca - _.baixo[Ea]); if (Fa < Da) Da = Fa; }
var Ga = 0;
if (Da < ea) Ga += 1000;
Ga += (aa / 2 - Math.min(Da, aa / 2)) * 0.5;
for (Ea = 0; Ea < _.cantos.length; Ea++) if (Math.abs(Ca - _.cantos[Ea]) < fa - 0.002) { Ga += 100; break; }
if (_.evitar) for (Ea = 0; Ea < _.evitar.length; Ea++) if (Math.abs(Ca - _.evitar[Ea]) < 0.12) { Ga += 400; break; }
return Ga;
}
var pa = Infinity, qa = -1;
for (na = 0; na <= ja; na++) {
if (ka[na] === Infinity) continue;
var ra = Y + na * ca, sa = Z - ra;
if (sa <= aa + a && sa >= Math.min($.recorteMin, da) - a) {
var ta = ka[na] + (sa < aa - 0.002 ? 1 : 0);
if (ta < pa - 1e-9) { pa = ta; qa = na; }
}
for (var ua = ia; ua >= ha; ua--) {
if (na === 0 && _.primeira && Math.abs(ua * ca - _.primeira) > ca / 2) continue;
var va = na + ua + ga; if (va > ja) continue;
var wa = ka[na] + (ua === ia ? 0 : 1) + oa(ra + ua * ca + ba / 2);
if (na > 0 && !_.topo) { var xa = ua * ca + ba; if (xa > aa + ba - 2 * ea + 0.003 && xa < 2 * ea - 0.003) wa += 300; }
if (wa < ka[va] - 1e-9) { ka[va] = wa; la[va] = na; ma[va] = ua; }
}
}
if (qa < 0) {
return { pecas: [{ x: Y, w: Math.min(aa, da) }], custo: 1000 };
}
var ya = [{ x: Y + qa * ca, w: Z - (Y + qa * ca) }], za = qa;
while (za > 0) { var Aa = la[za], Ba = ma[za]; ya.unshift({ x: Y + Aa * ca, w: Ba * ca }); za = Aa; }
return { pecas: ya, custo: pa };
}
function O(Y, Z) {
var _ = k(Z), $ = _.placa, aa = null, ba = null;
var ca = [null, $ / 2, $ / 3, 2 * $ / 3, $ / 4, 3 * $ / 4];
for (var da = 0; da < ca.length; da++) {
var ea = P(Y, Z, ca[da]);
if (!ea.ok) return ea;
var fa = ea.validacao.problemas.filter(function (ha) { return ha.tipo === "transpasse"; }).length;
var ga = [fa, ea.validacao.problemas.length, ea.quant.placasCompra];
if (!ba || ga[0] < ba[0] || (ga[0] === ba[0] && (ga[1] < ba[1] || (ga[1] === ba[1] && ga[2] < ba[2])))) { aa = ea; ba = ga; }
if (ba[0] === 0 && da === 0) break;
}
return aa;
}
function P(Y, Z, _) {
var $ = k(Z), aa = $.placa, ba = $.junta, ca = aa + ba;
var da = J(Y, $);
var ea = [];
if (da.comprimento < 0.05 || da.Hutil < 0.05) return Q(da, $);
var fa = [], ga = 0;
while (ga < da.Hutil - 0.005) { var ha = Math.min(aa, da.Hutil - ga); fa.push({ y: ga, h: ha }); ga += ha + ba; }
var ia = fa[fa.length - 1], ja = null, ka = [];
if (ia && ia.h < $.recorteMin - a && fa.length > 1) {
var la = fa[fa.length - 2], ma = la.h + ia.h, na = da.Hutil.toFixed(3).replace(".", ",");
var oa = (Math.round(da.Hutil / ca) * ca - ba).toFixed(3).replace(".", ","), pa = Math.round($.recorteMin * 100);
if (da.acerto === "cinta") {
var qa = c(da.Hutil - (la.y + la.h));
fa.pop();
da.cintaAlt = Math.max($.cinta.altura, qa);
ja = "cinta";
ka.push("Altura útil de " + na + " m não fecha em fiadas inteiras: ficam só fiadas inteiras e a sobra de " + Math.round(qa * 100) + " cm vai para a cinta de respaldo moldada (" + Math.round(da.cintaAlt * 100) + " cm de altura). Altura modular mais próxima: " + oa + " m.");
} else if (da.acerto === "topo") {
la.h = c(ma - $.recorteMin); ia.y = c(la.y + la.h + ba); ia.h = c($.recorteMin);
ja = "topo";
ka.push("Altura útil de " + na + " m não fecha em fiadas inteiras: a fiada do topo sai com " + pa + " cm (o mínimo) e a de baixo com " + Math.round(la.h * 100) + " cm. Altura modular mais próxima: " + oa + " m.");
} else {
la.h = c(ma / 2); ia.y = c(la.y + la.h + ba); ia.h = c(ma / 2);
ja = "dividir";
ka.push("Altura útil de " + na + " m não fecha em fiadas inteiras: as duas últimas fiadas saem com " + Math.round(ma / 2 * 100) + " cm (para nenhuma ficar com menos de " + pa + " cm). Altura modular mais próxima: " + oa + " m.");
}
}
var ra = L(da, $);
ea = ea.concat(ra.avisos, ka);
function sa(Oa, Pa, Qa, Ra) {
var Sa = fa[Oa], Ta = Sa.y, Ua = Sa.y + Sa.h, Va = K(da, Oa);
var Wa = [], Xa = [];
da.vaos.forEach(function (gb) {
var hb = gb.y, ib = gb.y + gb.h;
if (ib <= Ta + a || hb >= Ua - a) return;
if (hb <= Ta + a && ib >= Ua - a) Wa.push(gb);
else Xa.push(gb);
});
var Ya = [[Va.x0, Va.x1]];
Wa.forEach(function (gb) {
var hb = [];
Ya.forEach(function (ib) {
if (gb.x + gb.w <= ib[0] + a || gb.x >= ib[1] - a) { hb.push(ib); return; }
if (gb.x - ib[0] > 0.005) hb.push([ib[0], gb.x]);
if (ib[1] - (gb.x + gb.w) > 0.005) hb.push([gb.x + gb.w, ib[1]]);
});
Ya = hb;
});
var Za = [];
Xa.forEach(function (gb) { Za.push(gb.x, gb.x + gb.w); });
var _a = [], $a = [], ab = 0, bb = [];
Ya.forEach(function (gb, hb) {
var ib = function (lb) { return lb > gb[0] + 0.005 && lb < gb[1] - 0.005; };
var jb = { baixo: Pa.filter(ib), cantos: Za.concat(Qa.filter(ib)), topo: Oa === fa.length - 1, evitar: Ra || [], primeira: (Oa === 0 && hb === 0) ? _ : null };
var kb = N(gb[0], gb[1], jb, $);
ab += kb.custo;
M(kb.pecas, ba).forEach(function (lb) {
var mb = null, nb = Infinity; jb.baixo.forEach(function (ob) { var pb = Math.abs(lb - ob); if (pb < nb) { nb = pb; mb = ob; } });
if (nb < $.transpasseMin * aa) bb.push(mb);
});
kb.pecas.forEach(function (lb) {
var mb = { x: lb.x, y: Ta, w: lb.w, h: Sa.h };
var nb = [];
Xa.forEach(function (wb) { var xb = n(mb, { x: wb.x, y: wb.y, w: wb.w, h: wb.h }); if (xb) nb.push(xb); });
var ob = nb.reduce(function (wb, xb) { return wb + xb.w * xb.h; }, 0);
if (ob >= mb.w * mb.h - 1e-4) return;
var pb = p([mb], nb);
var qb = "retangular", rb = mb;
if (nb.length) {
if (pb.length === 1) { rb = pb[0]; nb = []; }
else qb = "L";
}
var sb = rb.w < aa - 0.002, tb = rb.h < aa - 0.002;
var ub = nb.length ? "recorte-L" : (!sb && !tb ? "inteira" : (Math.abs(rb.w - aa / 2) < 0.003 && !tb ? "meia" : "recorte"));
var vb = rb.w * rb.h - nb.reduce(function (wb, xb) { return wb + xb.w * xb.h; }, 0);
$a.push({
fiada: Oa + 1, trecho: hb + 1,
x: c(rb.x), y: c(rb.y), w: c(rb.w), h: c(rb.h),
furos: nb.map(function (wb) { return { x: c(wb.x), y: c(wb.y), w: c(wb.w), h: c(wb.h) }; }),
forma: qb, tipo: ub, area: c(vb),
peso: b(da.cat.peso * vb / (aa * aa))
});
_a.push({ x0: rb.x, x1: rb.x + rb.w });
});
});
_a.sort(function (gb, hb) { return gb.x0 - hb.x0; });
var cb = [], db = [];
for (var eb = 0; eb < _a.length - 1; eb++) {
var fb = _a[eb + 1].x0 - _a[eb].x1;
if (fb < ba * 1.6) cb.push(_a[eb].x1 + fb / 2);
else { db.push(_a[eb].x1, _a[eb + 1].x0); }
}
return { pecas: $a, baixo: cb, bordas: db, custo: ab, culpadas: bb,
fiada: { n: Oa + 1, y: c(Ta), h: c(Sa.h), x0: c(Va.x0), x1: c(Va.x1), pecas: $a.length } };
}
var ta = [];
for (var ua = 0; ua < fa.length; ua++) {
var va = ua > 0 ? ta[ua - 1] : { baixo: [], bordas: [] };
var wa = sa(ua, va.baixo, va.bordas, []);
if (wa.culpadas.length && ua > 0) {
var xa = ua > 1 ? ta[ua - 2] : { baixo: [], bordas: [] };
var ya = (ta[ua - 1].evitar || []).slice(), za = { a: ta[ua - 1], c: wa };
for (var Aa = 0; Aa < 6 && za.c.culpadas.length; Aa++) {
ya = ya.concat(za.c.culpadas);
var Ba = sa(ua - 1, xa.baixo, xa.bordas, ya);
Ba.evitar = ya;
if (Ba.custo >= 1000 && ta[ua - 1].custo < 1000) continue;
var Ca = sa(ua, Ba.baixo, Ba.bordas, []);
if (Ba.custo + Ca.custo < za.a.custo + za.c.custo) za = { a: Ba, c: Ca };
}
ta[ua - 1] = za.a; wa = za.c;
}
ta[ua] = wa;
}
var Da = [], Ea = [], Fa = 0, Ga = [], Ha = 0, Ia = 0, Ja = da.cintaAlt || $.cinta.altura, Ka = 0;
ta.forEach(function (Oa) {
var Pa = 0;
Oa.pecas.forEach(function (Qa) {
if (da.perfil) {
var Ra = z({ x: Qa.x, y: Qa.y, w: Qa.w, h: Qa.h }, da.perfil);
if (Ra.tipo === "fora") { Ha++; return; }
if (Ra.tipo === "corte") {
if (Ra.hMax < $.recorteMin - a && da.topo === "cinta") {
var Sa = Ra.area - (Qa.furos || []).reduce(function (Ua, Va) { return Ua + Va.w * Va.h; }, 0);
Ga.push({ fiada: Qa.fiada, x: c(Qa.x), y: c(Qa.y), w: c(Qa.w), hMax: c(Ra.hMax), pts: Ra.pts.map(H), area: c(Sa) });
Ka += Math.max(0, Ra.area - B(Ra.chain, Qa.y, Ja));
return;
}
var Ta = (Qa.furos || []).reduce(function (Ua, Va) { return Ua + Va.w * Va.h; }, 0);
Ia++;
Qa.corteTopo = { hEsq: c(Ra.hEsq), hDir: c(Ra.hDir), x0: c(Ra.x0c), x1: c(Ra.x1c), hRet: Qa.h };
Qa.pts = Ra.pts.map(H); Qa.h = c(Ra.hMax);
Qa.tipo = Qa.furos && Qa.furos.length ? "recorte-L" : "recorte";
Qa.area = c(Ra.area - Ta); Qa.peso = b(da.cat.peso * Qa.area / (aa * aa));
}
}
Fa++; Qa.n = Fa; Qa.cod = da.id + "-" + Fa; Da.push(Qa); Pa++;
});
Oa.fiada.pecas = Pa;
Ea.push(Oa.fiada);
});
while (Ea.length > 1 && !Ea[Ea.length - 1].pecas) Ea.pop();
if (da.perfil && (Ha || Ia || Ga.length)) ea.push("Topo inclinado: " + Ia + " peça(s) com corte inclinado" + (Ha ? ", " + Ha + " peça(s) acima do telhado dispensada(s)" : "") + (Ga.length ? ", " + Ga.length + " ponta(s) com menos de " + Math.round($.recorteMin * 100) + " cm virou enchimento da cinta" : "") + ".");
var La = [].concat(ra.pilaretes, ra.vergas, ra.contravergas, ra.cintas);
Da.forEach(function (Oa) {
var Pa = { x: Oa.x, y: Oa.y, w: Oa.w, h: Oa.h }, Qa = [];
La.forEach(function (Ra) {
if (Ra.inclinada && Ra.tipo === "cinta") { if (Pa.y + Pa.h > E(da.perfil, Pa.x, Pa.x + Pa.w) - Ra.h + 0.001) Qa.push(Ra.id); }
else if (n(Pa, Ra)) Qa.push(Ra.id);
});
if (Qa.length) Oa.reforcos = Qa;
});
var Ma = R(Da, Ea, da, $, ra);
ea = ea.concat(Ma.avisos);
var Na = U(da, $, Da, Ea, ra, { enchimentoArea: Ka, enchimentos: Ga });
return {
ok: true, id: da.id, nome: da.nome, espessura: da.esp, catalogo: da.cat, comprimento: b(da.comprimento), altura: b(da.altura),
alturaUtil: b(da.Hutil), topo: da.topo, externa: da.externa, ini: da.ini, fim: da.fim, vaos: da.vaos,
perfil: da.perfilNom, perfilUtil: da.perfil, alturaMin: da.perfilNom ? b(t(da.perfilNom).min) : b(da.altura), enchimentos: Ga,
acerto: { modo: da.acerto, aplicado: ja, cintaAlt: b(da.cintaAlt || $.cinta.altura) },
fiadas: Ea, pecas: Da, reforcos: ra, validacao: Ma, quant: Na, avisos: ea,
modulacao: { moduloH: c(aa + ba), moduloV: c(ca), topoFiadas: Ea.map(function (Oa) { return b(Oa.y + Oa.h); }), alturaPaginada: Ea.length ? b(Ea[Ea.length - 1].y + Ea[Ea.length - 1].h) : 0 },
cfg: $, fontes: g
};
}
function Q(Y, Z) {
return { ok: false, id: Y.id, espessura: Y.esp, catalogo: Y.cat, comprimento: b(Y.comprimento), altura: b(Y.altura), alturaUtil: b(Y.Hutil),
fiadas: [], pecas: [], reforcos: { pilaretes: [], vergas: [], contravergas: [], cintas: [], ligacoes: [], avisos: [] },
validacao: { ok: true, problemas: [], avisos: [] }, quant: U(Y, Z, [], [], { pilaretes: [], vergas: [], contravergas: [], cintas: [], ligacoes: [] }),
avisos: ["Parede sem dimensão (comprimento ou altura zero)."], cfg: Z, fontes: g };
}
function R(Y, Z, _, $, aa) {
var ba = $.junta, ca = $.transpasseMin * $.placa, da = [], ea = [];
var fa = {};
Y.forEach(function (pa) { (fa[pa.fiada] = fa[pa.fiada] || []).push(pa); });
function ga(pa) {
var qa = (fa[pa] || []).slice().sort(function (ua, va) { return ua.x - va.x; }), ra = [];
for (var sa = 0; sa < qa.length - 1; sa++) { var ta = qa[sa + 1].x - (qa[sa].x + qa[sa].w); if (ta < ba * 1.6) ra.push(qa[sa].x + qa[sa].w + ta / 2); }
return ra;
}
var ha = Infinity;
for (var ia = 2; ia <= Z.length; ia++) {
var ja = ga(ia - 1), ka = ga(ia);
ka.forEach(function (pa) {
ja.forEach(function (qa) {
var ra = Math.abs(pa - qa);
if (ra < ha) ha = ra;
if (ra < ca - 0.002) da.push({ tipo: "transpasse", fiada: ia, x: b(pa), defasagem: b(ra), minimo: b(ca) });
});
});
}
_.vaos.forEach(function (pa) {
[pa.y, pa.y + pa.h].forEach(function (qa) {
Z.forEach(function (ra) {
if (!(qa > ra.y + 0.005 && qa < ra.y + ra.h - 0.005)) return;
ga(ra.n).forEach(function (sa) {
[pa.x, pa.x + pa.w].forEach(function (ta) { if (Math.abs(sa - ta) < $.distJuntaCantoVao - 0.002) da.push({ tipo: "junta-canto-vao", fiada: ra.n, vao: pa.id, x: b(sa) }); });
});
});
});
});
Y.forEach(function (pa) {
if (pa.w < $.recorteMin - 0.002 || pa.h < $.recorteMin - 0.002) da.push({ tipo: "recorte-fino", peca: pa.cod, w: pa.w, h: pa.h });
});
_.vaos.forEach(function (pa) {
[["base", pa.y], ["topo", pa.y + pa.h]].forEach(function (qa) {
var ra = qa[1];
if (qa[0] === "base" && ra < 0.005) return;
Z.forEach(function (sa) {
var ta = sa.y, ua = sa.y + sa.h;
if (!(ra > ta + 0.005 && ra < ua - 0.005)) return;
var va = qa[0] === "base" ? ra - ta : ua - ra;
if (va >= $.recorteMin - 0.002) return;
var wa = qa[0] === "base" ? ta : ua;
da.push({ tipo: "faixa-fina-vao", vao: pa.id, borda: qa[0], fiada: sa.n, faixa: b(va), sugestao: b(qa[0] === "base" ? wa : wa - pa.y), campo: qa[0] === "base" ? "peitoril" : "altura",
texto: (qa[0] === "base" ? "Peitoril" : "Topo") + " do " + pa.id + " deixa tira de " + String(Math.round(va * 1000) / 10).replace(".", ",") + " cm na fiada " + sa.n + ". " +
(qa[0] === "base" ? "Peitoril em " + wa.toFixed(3).replace(".", ",") + " m fecha com a fiada." : "Altura do vão de " + (wa - pa.y).toFixed(3).replace(".", ",") + " m fecha com a fiada.") });
});
});
});
var la = aa.pilaretes.map(function (pa) { return pa.x + pa.w / 2; });
if (_.ini.tipo !== "livre") la.push(0);
if (_.fim.tipo !== "livre") la.push(_.comprimento);
la.sort(function (pa, qa) { return pa - qa; });
for (var ma = 0; ma < la.length - 1; ma++) if (la[ma + 1] - la[ma] > $.pilarete.espMax + 0.01) da.push({ tipo: "espacamento-estrutura", de: b(la[ma]), ate: b(la[ma + 1]), vao: b(la[ma + 1] - la[ma]) });
if (da.length) {
var na = {}; da.forEach(function (pa) { na[pa.tipo] = (na[pa.tipo] || 0) + 1; });
var oa = { "transpasse": "junta(s) com transpasse abaixo de 33 %", "junta-canto-vao": "junta(s) no canto de vão", "recorte-fino": "recorte(s) mais finos que o mínimo", "espacamento-estrutura": "trecho(s) com mais de 4,0 m sem elemento estrutural", "faixa-fina-vao": "tira(s) fina(s) de peça junto de vão" };
Object.keys(na).forEach(function (pa) { if (pa !== "faixa-fina-vao") ea.push(na[pa] + " " + (oa[pa] || pa) + "."); });
da.forEach(function (pa) { if (pa.tipo === "faixa-fina-vao") ea.push(pa.texto); });
}
return { ok: da.length === 0, problemas: da, menorTranspasse: isFinite(ha) ? b(ha) : null, transpasseMin: b(ca), avisos: ea };
}
function S(Y, Z) {
Z = k(Z);
var _ = Z.placa, $ = Z.serra, aa = 0, ba = 0;
var ca = {};
Y.forEach(function (ga) {
if (ga.tipo === "inteira") { aa++; return; }
if (ga.furos && ga.furos.length) { ba++; return; }
var ha = Math.round(ga.h * 1000) / 1000;
(ca[ha] = ca[ha] || []).push(ga.w);
});
var da = 0, ea = 0;
Object.keys(ca).forEach(function (ga) {
var ha = +ga, ia = ca[ga].sort(function (ma, na) { return na - ma; });
var ja = Math.max(1, Math.floor((_ + $) / (ha + $) + a));
var ka = [];
ia.forEach(function (ma) {
for (var na = 0; na < ka.length; na++) if (ka[na] >= ma - a) { ka[na] -= (ma + $); return; }
ka.push(_ - ma - $);
});
var la = Math.ceil(ka.length / ja);
da += la;
ea += la * _ * _ - ia.reduce(function (ma, na) { return ma + na * ha; }, 0);
});
var fa = aa + ba + da;
return { inteiras: aa, emL: ba, placasParaRecorte: da, placasCompra: fa, metodo: "faixas por altura + first-fit decrescente (corte de serra " + Math.round($ * 1000) + " mm)" };
}
var T = { 5: 0.154, 6.3: 0.245, 8: 0.395, 10: 0.617, 12.5: 0.963, 16: 1.578, 20: 2.466 };
function U(Y, Z, _, $, aa, ba) {
ba = ba || {};
var ca = Z.placa, da = Z.junta, ea = Y.cat.esp, fa = Y.cat.concreto;
var ga = { inteira: 0, meia: 0, recorte: 0, "recorte-L": 0 };
var ha = 0, ia = 0;
_.forEach(function (Na) { ga[Na.tipo] = (ga[Na.tipo] || 0) + 1; ha += Na.area; ia += Na.peso; });
var ja = S(_, Z);
var ka = 0, la = 0, ma = {};
_.forEach(function (Na) { (ma[Na.fiada] = ma[Na.fiada] || []).push(Na); });
function na(Na) { return Na.corteTopo ? Na.corteTopo.hDir : Na.h; }
function oa(Na) { return Na.corteTopo ? Na.corteTopo.hEsq : Na.h; }
Object.keys(ma).forEach(function (Na) {
var Oa = ma[Na].sort(function (Ra, Sa) { return Ra.x - Sa.x; });
for (var Pa = 0; Pa < Oa.length - 1; Pa++) { var Qa = Oa[Pa + 1].x - (Oa[Pa].x + Oa[Pa].w); if (Qa < da * 1.6) ka += Math.min(na(Oa[Pa]), oa(Oa[Pa + 1])); }
if (+Na < $.length) Oa.forEach(function (Ra) { la += Y.perfil ? (Ra.corteTopo ? 0 : F(Y.perfil, Ra.x, Ra.x + Ra.w, Ra.y + Ra.h + da + 0.002)) : Ra.w; });
});
var pa = (ka + la) * da * ea;
var qa = $.length ? ($[0].x1 - $[0].x0) : 0;
var ra = qa * ea * Z.argamassa.nivelamento;
var sa = (pa + ra) * (1 + Z.argamassa.perda);
var ta = ka + la, ua = Z.tratamento.faces;
var va = Y.vaos.map(function (Na) { return { x: Na.x, y: Na.y, w: Na.w, h: Na.h }; });
var wa = [].concat(aa.pilaretes.filter(function (Na) { return Na.dono !== false; }), aa.vergas, aa.contravergas, aa.cintas)
.map(function (Na) { return { x: Na.x, y: Na.y, w: Na.w, h: Na.h }; });
var xa, ya;
if (Y.perfil) {
var za = function (Na) {
var Oa = [];
Na.forEach(function (Pa) {
if (Pa.inclinada && Pa.tipo === "cinta") Oa.push({ x0: Pa.x, x1: Pa.x + Pa.w, lo: function (Qa) { return Math.max(0, v(Y.perfil, Qa) - Pa.h); }, hi: function (Qa) { return v(Y.perfil, Qa); } });
else if (Pa.tipo === "pilarete") Oa.push({ x0: Pa.x, x1: Pa.x + Pa.w, lo: function () { return Pa.y; }, hi: function (Qa) { return Math.min(Pa.y + Pa.h, v(Y.perfil, Qa)); } });
else p([{ x: Pa.x, y: Pa.y, w: Pa.w, h: Pa.h }], va).forEach(function (Qa) { Oa.push({ x0: Qa.x, x1: Qa.x + Qa.w, lo: function () { return Qa.y; }, hi: function () { return Qa.y + Qa.h; } }); });
});
return Oa;
};
xa = G(za([].concat(aa.pilaretes.filter(function (Na) { return Na.dono !== false; }), aa.vergas, aa.contravergas, aa.cintas)), Y.perfil) * fa + d(ba.enchimentoArea) * fa;
ya = G(za([].concat(aa.pilaretes, aa.vergas, aa.contravergas, aa.cintas)), Y.perfil) * fa;
} else {
var Aa = p(wa, va);
var Ba = q(Aa);
xa = Ba * fa;
ya = q(p([].concat(aa.pilaretes, aa.vergas, aa.contravergas, aa.cintas).map(function (Na) { return { x: Na.x, y: Na.y, w: Na.w, h: Na.h }; }), va)) * fa;
}
var Ca = Z.aco, Da = [], Ea = 0;
function Fa(Na, Oa, Pa, Qa, Ra) {
var Sa = Oa * Qa * Ra, Ta = Sa * (T[Pa] || 0);
Da.push({ elemento: Na, barras: Oa * Ra, bitola: Pa, comprimento: b(Qa), metros: b(Sa), kg: b(Ta) }); Ea += Ta;
}
aa.pilaretes.filter(function (Na) { return Na.dono !== false; }).forEach(function (Na) {
var Oa = Na.hMed || Na.h;
Fa("pilarete " + Na.id, Ca.pilarete.barras, Ca.pilarete.bitola, Oa + Z.pilarete.esperaFundacao, 1);
var Pa = Math.ceil(Oa / Ca.pilarete.estriboEsp) + 1;
var Qa = 2 * (Math.max(0.03, fa - 0.03) + Math.max(0.03, Na.w - 0.03)) + 0.10;
Fa("estribos " + Na.id, Pa, Ca.pilarete.estriboBitola, Qa, 1);
});
aa.vergas.forEach(function (Na) { Fa((Na.viga ? "viga " : "verga ") + Na.id, Ca.verga.barras, Ca.verga.bitola, Na.w, 1); });
aa.contravergas.forEach(function (Na) { Fa("contraverga " + Na.id, Ca.contraverga.barras, Ca.contraverga.bitola, Na.w, 1); });
aa.cintas.forEach(function (Na) { Fa(Na.nome + " " + Na.id, Ca.cinta.barras, Ca.cinta.bitola, (Na.compReal || Na.w) + 2 * Ca.ancoragem, 1); });
var Ga = aa.ligacoes.length * $.length;
var Ha = Y.areaNom != null ? Y.areaNom : Y.comprimento * Y.altura;
var Ia = Math.max(0, Y.areaNom != null ? ($.length ? ($[0].x1 - $[0].x0) : Y.comprimento) / Math.max(Y.comprimento, 1e-9) * Y.areaNom : ($.length ? ($[0].x1 - $[0].x0) : Y.comprimento) * Y.altura);
var Ja = Y.vaos.reduce(function (Na, Oa) { return Na + Oa.w * Oa.h; }, 0);
var Ka = Ha - Ja;
var La = xa * 2500;
var Ma = {
pecas: _.length, porTipo: ga, placasCompra: ja.placasCompra, corte: ja,
areaPecas: b(ha), areaParedeEixo: b(Ha), areaVaos: b(Ja), areaLiquida: b(Ka),
pesoPecasKg: b(ia), concretoM3: c(xa), epsRetiradoM3: c(ya), pesoConcretoKg: b(La),
pesoTotalKg: b(ia + La + sa * 1900), cargaLinearKNm: Y.comprimento > 0 ? b((ia + La + sa * 1900) * 0.00981 / Y.comprimento) : 0,
juntaVerticalM: b(ka), juntaHorizontalM: b(la), argamassaM3: c(sa), argamassaEstimado: true,
tratamento: { juntaPorFaceM: b(ta), faces: ua, telaM: b(ta * ua), acIIIkg: b(ta * ua * Z.tratamento.acIIIkgPorM), seladorL: b(ta * ua * Z.tratamento.seladorLPorM), estimado: true },
aco: Da, acoKg: b(Ea), acoConstrutivo: true, grampos: Ga,
escoramentoVergas: aa.vergas.length, encunhamentoM: Y.topo === "encunhamento" ? b(Y.perfil ? D(Y.perfil, 0, Y.comprimento) : Y.comprimento) : 0,
areaBrutaFiada: b(Ia)
};
if (Y.perfil) Ma.enchimentoCintaM2 = c((ba.enchimentos || []).reduce(function (Na, Oa) { return Na + Oa.area; }, 0));
return Ma;
}
function V(Y, Z) {
var _ = {}, $ = { paredes: 0, pecas: 0, placasCompra: 0, areaPecas: 0, areaLiquida: 0, pesoPecasKg: 0, pesoTotalKg: 0, concretoM3: 0, argamassaM3: 0, acoKg: 0, telaM: 0, acIIIkg: 0, seladorL: 0, grampos: 0, escoramentoVergas: 0, problemas: 0 };
var aa = {};
(Y || []).forEach(function (ba) {
if (!ba || !ba.quant) return;
var ca = ba.quant, da = String(ba.espessura);
$.paredes++;
if (!_[da]) _[da] = { espessura: ba.espessura, pecas: 0, placasCompra: 0, area: 0, peso: 0, inteira: 0, meia: 0, recorte: 0, "recorte-L": 0 };
var ea = _[da];
ea.pecas += ca.pecas; ea.placasCompra += ca.placasCompra; ea.area += ca.areaPecas; ea.peso += ca.pesoPecasKg;
Object.keys(ca.porTipo).forEach(function (fa) { ea[fa] = (ea[fa] || 0) + ca.porTipo[fa]; });
$.pecas += ca.pecas; $.placasCompra += ca.placasCompra; $.areaPecas += ca.areaPecas; $.areaLiquida += ca.areaLiquida;
$.pesoPecasKg += ca.pesoPecasKg; $.pesoTotalKg += ca.pesoTotalKg; $.concretoM3 += ca.concretoM3; $.argamassaM3 += ca.argamassaM3;
$.acoKg += ca.acoKg; $.telaM += ca.tratamento.telaM; $.acIIIkg += ca.tratamento.acIIIkg; $.seladorL += ca.tratamento.seladorL;
$.grampos += ca.grampos; $.escoramentoVergas += ca.escoramentoVergas;
$.problemas += (ba.validacao && ba.validacao.problemas ? ba.validacao.problemas.length : 0);
ca.aco.forEach(function (fa) { var ga = fa.bitola; aa[ga] = aa[ga] || { bitola: fa.bitola, metros: 0, kg: 0 }; aa[ga].metros += fa.metros; aa[ga].kg += fa.kg; });
});
Object.keys($).forEach(function (ba) { $[ba] = (ba === "paredes" || ba === "pecas" || ba === "placasCompra" || ba === "grampos" || ba === "escoramentoVergas" || ba === "problemas") ? $[ba] : c($[ba]); });
return {
porEspessura: Object.keys(_).sort(function (ba, ca) { return ba - ca; }).map(function (ba) { var ca = _[ba]; ca.area = b(ca.area); ca.peso = b(ca.peso); return ca; }),
aco: Object.keys(aa).sort(function (ba, ca) { return ba - ca; }).map(function (ba) { return { bitola: +ba, metros: b(aa[ba].metros), kg: b(aa[ba].kg) }; }),
totais: $
};
}
function W(Y, Z) {
Z = Z || {};
var _ = Y.cfg || i(), $ = Y.catalogo, aa = _.face, ba = $.esp, ca = $.concreto;
var da = -ba / 2, ea = [];
var fa = [].concat(Y.reforcos.pilaretes, Y.reforcos.vergas, Y.reforcos.contravergas, Y.reforcos.cintas);
var ga = (Y.vaos || []).map(function (qa) { return { x: qa.x, y: qa.y, w: qa.w, h: qa.h }; });
var ha = Y.perfilUtil || null;
var ia = null; Y.reforcos.cintas.forEach(function (qa) { if (qa.inclinada) ia = qa; });
var ja = ia ? ia.h : 0;
var ka = fa.filter(function (qa) { return !(qa.inclinada && qa.tipo === "cinta"); });
function la(qa, ra, sa, ta, ua, va) { ea.push({ tipo: qa, peca: ua || null, x: c(ra.x), y: c(ra.y), z: c(sa), w: c(ra.w), h: c(ra.h), d: c(ta), pts: va || null }); }
function ma(qa, ra, sa, ta, ua, va) {
if (!ha) { la(qa, ra, sa, ta, ua); return; }
var wa = z(ra, ha, va || 0);
if (wa.tipo === "fora") return;
if (wa.tipo === "inteiro") { la(qa, ra, sa, ta, ua); return; }
la(qa, { x: ra.x, y: ra.y, w: ra.w, h: wa.hMax }, sa, ta, ua, wa.pts.map(H));
}
Y.pecas.forEach(function (qa) {
var ra = p([{ x: qa.x, y: qa.y, w: qa.w, h: qa.h }], qa.furos || []);
ra.forEach(function (sa) {
ma("face", sa, da, aa, qa.cod);
ma("face", sa, ba / 2 - aa, aa, qa.cod);
var ta = p([sa], ka);
ta.forEach(function (va) { ma("eps", va, da + aa, ba - 2 * aa, qa.cod, ja); });
var ua = (ba - 2 * aa - ca) / 2;
if (ca > 0 && ua > 0.001) ka.forEach(function (va) { var wa = n(sa, va); if (wa) { ma("eps", wa, da + aa, ua, qa.cod, ja); ma("eps", wa, ba / 2 - aa - ua, ua, qa.cod, ja); } });
});
});
if (ca > 0) {
var na = [];
fa.forEach(function (qa) {
if (qa.inclinada && qa.tipo === "cinta") { la("concreto", { x: qa.x, y: qa.y, w: qa.w, h: qa.yTopo - qa.y }, -ca / 2, ca, qa.id, qa.pts); return; }
var ra = p(p([{ x: qa.x, y: qa.y, w: qa.w, h: qa.h }], ga), na);
ra.forEach(function (sa) { ma("concreto", sa, -ca / 2, ca, qa.id); });
na.push({ x: qa.x, y: qa.y, w: qa.w, h: qa.h });
});
(Y.enchimentos || []).forEach(function (qa) { la("concreto", { x: qa.x, y: qa.y, w: qa.w, h: qa.hMax }, -ca / 2, ca, "enchimento", qa.pts); });
}
if (Z.juntas) {
var oa = _.junta, pa = {};
Y.pecas.forEach(function (qa) { (pa[qa.fiada] = pa[qa.fiada] || []).push(qa); });
Object.keys(pa).forEach(function (qa) {
var ra = pa[qa].sort(function (ua, va) { return ua.x - va.x; });
for (var sa = 0; sa < ra.length - 1; sa++) { var ta = ra[sa + 1].x - (ra[sa].x + ra[sa].w); if (ta < oa * 1.6 && ta > 0.001) ma("junta", { x: ra[sa].x + ra[sa].w, y: ra[sa].y, w: ta, h: Math.min(ra[sa].h, ra[sa + 1].h) }, da, ba, null); }
if (+qa < Y.fiadas.length) ra.forEach(function (ua) { if (!ua.corteTopo) ma("junta", { x: ua.x, y: ua.y + ua.h, w: ua.w, h: oa }, da, ba, null); });
});
}
return ea;
}
function X(Y, Z) {
var _ = Y.cfg || k(Z), $ = Y.fiadas.length, aa = Math.max(1, _.fiadasPorDia | 0);
var ba = [];
ba.push({ n: 1, etapa: "Marcação e 1ª fiada", texto: "Conferir nível e esquadro da fundação, marcar o eixo, os vãos e os pilaretes (" + Y.reforcos.pilaretes.map(function (ha) { return ha.id; }).join(", ") + "). Esperas de aço dos pilaretes já na fundação. Argamassa de nivelamento e 1ª fiada com linha, nível e prumo — a franquia acompanha esta fiada." });
var ca = Math.ceil($ / aa);
for (var da = 0; da < ca; da++) {
var ea = da * aa + 1, fa = Math.min($, (da + 1) * aa);
ba.push({ n: ba.length + 1, etapa: "Fiadas " + ea + (fa > ea ? " a " + fa : ""), fiadas: [ea, fa],
texto: "Assentar seguindo a numeração da prancha, com junta de " + Math.round(_.junta * 1000) + " mm cheia nos dois sentidos e a amarração indicada (junta nunca alinhada com a de baixo). " + (Y.reforcos.ligacoes.length ? "Grampo de ligação a cada fiada, ancorado ≥ 15 cm. " : "") + "Peças com EPS retirado onde há pilarete, verga ou contraverga (marcadas na prancha)." });
}
if (Y.reforcos.contravergas.length || Y.reforcos.vergas.length) ba.push({ n: ba.length + 1, etapa: "Vergas e contravergas", texto: "Escorar o fundo das vergas, retirar o EPS na faixa marcada, posicionar a armadura e concretar. As faces da peça são a fôrma." });
ba.push({ n: ba.length + 1, etapa: "Pilaretes e cinta", texto: "Com a parede no topo, conferir prumo, retirar o EPS das faixas dos pilaretes" + (Y.reforcos.cintas.length ? " e da cinta de respaldo" : "") + ", armar e concretar em camadas, adensando." });
if (Y.topo === "encunhamento") ba.push({ n: ba.length + 1, etapa: "Encunhamento", texto: "Folga de pelo menos " + Math.round(Math.max(_.encunhamento, h.encunhamentoMin) * 1000) + " mm sob a estrutura; encunhar depois de a estrutura acomodar." });
ba.push({ n: ba.length + 1, etapa: "Tratamento de juntas", texto: "Só depois de concretar a laje e retirar o escoramento. Raspar a junta (0 a 1 cm), quebrar a quina, lixar 2,5 a 3 cm de cada lado, selador diluído 1:1, AC-III com aditivo, tela de fibra de vidro e segunda demão de AC-III. Depois, massa e pintura (sem chapisco nem reboco)." });
var ga = _.produtividade || i().produtividade;
return { etapas: ba, diasAssentamento: ca, fiadasPorDia: aa, m2Dia: ga.m2Dia, equipe: ga.equipe, fonteProdutividade: ga.fonte, estimado: true };
}
return {
CATALOGO: f, DIRETRIZ: h, FONTES: g, MASSA: T,
cfgPadrao: i, espCm: l, catalogo: m,
hTopo: function (Y, Z) { return Y && Y.perfilUtil ? v(Y.perfilUtil, Z) : d(Y && Y.alturaUtil); },
recortarPerfil: z,
paginar: O, planejarReforcos: function (Y, Z) { var _ = k(Z); return L(J(Y, _), _); },
otimizarCorte: S, consolidar: V, geometria3d: W, montagem: X,
_ret: { inter: n, subtrair: o, subtrairTodos: p, areaUniao: q }
};
});
