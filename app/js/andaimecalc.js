/*RA:c74d08694d56127b7fc5a6d4f1e83b86:35868c40351b74a5fe4058f11095794a*/
(function (a) {
"use strict";
function b(_, $) { if (a[_]) return a[_]; if (typeof require === "function") { try { return require($); } catch (aa) {} } return null; }
function c() { return b("Andaime", "./andaime.js"); }
function d() { return b("AcoDim8800", "./acodim8800.js"); }
function e() { return b("AcoSecao", "./acosecao.js"); }
function f() { return b("PerfisAco", "./perfisaco.js"); }
function g() { return b("AcoVento", "./acovento.js"); }
function h() { return b("AcoIsopletas", "./acoisopletas.js"); }
function i(_, $) { if (_ == null || _ === "") return $; var aa = Number(String(_).replace(",", ".")); return isFinite(aa) ? aa : $; }
function j(_) { return Array.isArray(_) ? _ : []; }
function k(_) { return _ == null ? _ : JSON.parse(JSON.stringify(_)); }
function l(_, $) { $ = $ == null ? 2 : $; if (_ == null || !isFinite(_)) return "—"; return (Math.round(_ * Math.pow(10, $)) / Math.pow(10, $)).toFixed($).replace(".", ","); }
function m(_, $, aa) { return Math.max($, Math.min(aa, _)); }
var n = 9.80665;
var o = 1000 / n;
function p(_) { return _ * o; }
function q(_) { return _ / o; }
function r(_) { return l(_, 2) + " kN (" + l(p(_), 0) + " kgf)"; }
var s = {
qServ: 2.0,
pisosCarregados: "topo+50",
psi0Q: 0.7,
fy: 235, fu: 360,
K: 1.0,
eAbrac: 0.05,
capFixaKgf: 800,
capGiratoriaKgf: 600,
sigmaMadeira: 80,
EMadeira: 98390,
IMadeira: 137,
WMadeira: 72,
pesoMadeiraKgfM: 9,
sigmaCalco: 87,
placaCm: 12,
sigmaSolo: null,
sigmaSoloConfirmado: false,
apoio: "solo",
V0: null,
lat: null, lon: null,
categoria: null,
telaSombreamento: null,
s3Temporaria: false,
s3Justificativa: "",
ventoParaleloRT: false,
ventoParaleloJustificativa: "",
s1: null,
cfTela: null, caTubo: 1.2,
capAncoragem: 6.25,
flechaPisoRel: 200,
flechaTuboRel: 200,
guardaKgfM: 90, guardaFlechaMax: 0.076, intermKgfM: 66, guardaPontualN: 350,
luvaRigida: false,
pontuais: [{ P: 1.5, a: 0.5 }, { P: 1.0, a: 0.2 }],
notional: 0.003, nodalBr: 0.01, kBr: 10.7,
guardaLaudo: ""
};
var t = [[8, 5000], [20, 3800], [25, 3300], [30, 2800], [35, 2450], [40, 2100]];
function u(_) {
var $ = t;
if (!isFinite(_) || _ > $[$.length - 1][0] + 1e-9) return null;
if (_ <= $[0][0]) return $[0][1];
for (var aa = 0; aa + 1 < $.length; aa++) if (_ <= $[aa + 1][0] + 1e-9) return $[aa][1] + ($[aa + 1][1] - $[aa][1]) * (_ - $[aa][0]) / ($[aa + 1][0] - $[aa][0]);
return null;
}
function v(_) { if (_ == null || !isFinite(_)) return "nao_verificado"; return _ <= 0.90 + 1e-9 ? "ok" : (_ <= 1.0 + 1e-9 ? "atencao" : "falha"); }
var w = { ok: 0, nao_verificado: 1, atencao: 2, falha: 3 };
function x(_, $) { return w[_] >= w[$] ? _ : $; }
var y = ["qServ", "psi0Q", "fy", "fu", "K", "eAbrac", "capFixaKgf", "capGiratoriaKgf", "sigmaMadeira", "EMadeira", "IMadeira", "WMadeira", "pesoMadeiraKgfM", "sigmaCalco", "placaCm", "cfTela", "caTubo", "capAncoragem", "flechaPisoRel", "flechaTuboRel", "guardaKgfM", "guardaFlechaMax", "intermKgfM", "guardaPontualN", "grupoS3", "notional", "nodalBr", "kBr"];
function z(_) {
var $ = k(s);
Object.keys(_ || {}).forEach(function (aa) { if (_[aa] !== undefined && _[aa] !== "") $[aa] = _[aa]; });
y.forEach(function (aa) { $[aa] = i($[aa], s[aa]); });
["sigmaSolo", "V0", "lat", "lon", "cfTela", "telaSombreamento"].forEach(function (aa) { $[aa] = $[aa] == null ? null : i($[aa], null); });
$.s3Temporaria = $.s3Temporaria === true || $.s3Temporaria === "true";
$.s3Justificativa = $.s3Justificativa == null ? "" : String($.s3Justificativa).trim();
$.ventoParaleloRT = $.ventoParaleloRT === true || $.ventoParaleloRT === "true";
$.ventoParaleloJustificativa = $.ventoParaleloJustificativa == null ? "" : String($.ventoParaleloJustificativa).trim();
$.sigmaSoloConfirmado = $.sigmaSoloConfirmado === true || $.sigmaSoloConfirmado === "true";
$.luvaRigida = $.luvaRigida === true || $.luvaRigida === "true";
$.guardaLaudo = $.guardaLaudo == null ? "" : String($.guardaLaudo).trim();
$.categoria = $.categoria == null || $.categoria === "" ? null : String($.categoria).toUpperCase();
return $;
}
var A = ["montante", "montante_topo", "montante_guarda", "travessa", "transversal", "prancha", "prancha_pontual", "guarda", "abracadeira", "giratoria", "base", "calco", "apoio", "ancoragem", "long_horizontal", "contencao", "estabilidade"];
function B(_) {
var $ = [];
function aa(ba, ca, da) { $.push({ chave: ba, motivo: ca, tipos: da }); }
if (_.ventoParaleloRT && _.ventoParaleloJustificativa.replace(/\s/g, "").length < 15) aa("ventoParaleloJustificativa", "informe a justificativa do RT para o vento paralelo (mínimo 15 caracteres)", ["vento_paralelo"]);
if (!(_.K >= 0.5)) aa("K", "K deve ser ≥ 0,5 (KL = K × levante)", ["montante", "montante_topo", "contencao"]);
if (!(_.flechaTuboRel >= 50)) aa("flechaTuboRel", "a flecha relativa do tubo (L/n) deve ter n ≥ 50", ["travessa", "transversal", "long_horizontal"]);
if (!(_.flechaPisoRel >= 50)) aa("flechaPisoRel", "a flecha relativa do piso (L/n) deve ter n ≥ 50", ["prancha", "prancha_pontual"]);
if (_.categoria != null && ["I", "II", "III", "IV", "V"].indexOf(_.categoria) < 0) aa("categoria", "categoria de rugosidade deve ser I a V", ["ancoragem", "long_horizontal", "montante", "montante_topo", "estabilidade", "contencao"]);
if (_.telaSombreamento != null && !(_.telaSombreamento > 0 && _.telaSombreamento <= 1)) aa("telaSombreamento", "o sombreamento da tela deve estar entre 0 e 1", ["ancoragem", "long_horizontal", "montante", "montante_topo", "estabilidade", "contencao"]);
if (_.cfTela != null && !(_.cfTela > 0)) aa("cfTela", "coeficiente de força da tela deve ser > 0", ["ancoragem", "long_horizontal", "montante", "montante_topo", "estabilidade", "contencao"]);
if (!(_.caTubo > 0)) aa("caTubo", "coeficiente de arrasto do tubo deve ser > 0", ["ancoragem", "long_horizontal", "montante", "montante_topo", "estabilidade", "contencao"]);
if (!(_.capFixaKgf > 0 && _.capFixaKgf <= 2000)) aa("capFixaKgf", "capacidade da abraçadeira fixa fora de 0 a 2 000 kgf (teto de catálogo)", ["abracadeira"]);
if (!(_.capGiratoriaKgf > 0 && _.capGiratoriaKgf <= 2000)) aa("capGiratoriaKgf", "capacidade da giratória fora de 0 a 2 000 kgf", ["giratoria"]);
if (!(_.capAncoragem > 0 && _.capAncoragem <= 60)) aa("capAncoragem", "capacidade da ancoragem fora de 0 a 60 kN", ["ancoragem"]);
if (!(_.fy > 0 && _.fy <= 500 && _.fu >= _.fy)) aa("fy/fu", "aço do tubo fora de 0 a 500 MPa ou fu < fy", A);
if (!(_.eAbrac >= 0 && _.eAbrac <= 0.2)) aa("eAbrac", "excentricidade da abraçadeira fora de 0 a 0,20 m", ["montante"]);
if (!(_.psi0Q >= 0 && _.psi0Q <= 1)) aa("psi0Q", "ψ0 deve estar entre 0 e 1", ["montante", "montante_topo", "long_horizontal"]);
if (!(_.sigmaMadeira > 0 && _.EMadeira > 0 && _.IMadeira > 0 && _.WMadeira > 0)) aa("madeira", "σ, E, I e W da madeira devem ser > 0", ["prancha", "prancha_pontual"]);
if (!(_.qServ > 0)) aa("qServ", "carga de serviço deve ser > 0", A);
return $;
}
function C(_, $) {
var aa = _.length, ba = $[0].length, ca, da, ea;
for (ca = 0; ca < aa; ca++) _[ca] = _[ca].concat($[ca]);
for (ca = 0; ca < aa; ca++) {
var fa = ca; for (ea = ca + 1; ea < aa; ea++) if (Math.abs(_[ea][ca]) > Math.abs(_[fa][ca])) fa = ea;
var ga = _[ca]; _[ca] = _[fa]; _[fa] = ga;
var ha = _[ca][ca]; if (Math.abs(ha) < 1e-300) ha = 1e-300;
for (ea = ca + 1; ea < aa; ea++) { var ia = _[ea][ca] / ha; if (ia === 0) continue; for (da = ca; da < aa + ba; da++) _[ea][da] -= ia * _[ca][da]; }
}
var ja = []; for (ca = 0; ca < aa; ca++) ja.push(new Array(ba));
for (var ka = 0; ka < ba; ka++) for (ca = aa - 1; ca >= 0; ca--) { var la = _[ca][aa + ka]; for (da = ca + 1; da < aa; da++) la -= _[ca][da] * ja[da][ka]; ja[ca][ka] = la / (_[ca][ca] || 1e-300); }
return ja;
}
function D(_, $) {
var aa = _.EI, ba = _.h || 0.2, ca = [_.x0, _.x1], da, ea, fa;
j(_.apoios).forEach(function (Ea) { ca.push(Ea); }); j(_.rotulas).forEach(function (Ea) { ca.push(Ea); }); j(_.molas).forEach(function (Ea) { ca.push(Ea.x); });
$.forEach(function (Ea) { j(Ea.pts).forEach(function (Fa) { ca.push(m(Fa.x, _.x0, _.x1)); }); j(Ea.wSeg).forEach(function (Fa) { ca.push(Fa.x0); ca.push(Fa.x1); }); });
for (var ga = _.x0 + ba; ga < _.x1 - 1e-9; ga += ba) ca.push(ga);
ca.sort(function (Ea, Fa) { return Ea - Fa; });
var ha = []; ca.forEach(function (Ea) { if (!ha.length || Ea - ha[ha.length - 1] > 1e-7) ha.push(Ea); });
var ia = ha.length;
function ja(Ea) { var Fa = 0, Ga = Infinity; for (var Ha = 0; Ha < ia; Ha++) { var Ia = Math.abs(ha[Ha] - Ea); if (Ia < Ga) { Ga = Ia; Fa = Ha; } } return Fa; }
var ka = {}; j(_.rotulas).forEach(function (Ea) { ka[ja(Ea)] = true; });
var la = 0, ma = [], na = [], oa = [];
for (da = 0; da < ia; da++) { ma[da] = la++; na[da] = la++; oa[da] = ka[da] ? la++ : na[da]; }
var pa = la, qa = []; for (da = 0; da < pa; da++) { qa.push(new Array(pa)); for (fa = 0; fa < pa; fa++) qa[da][fa] = 0; }
var ra = [];
for (ea = 0; ea + 1 < ia; ea++) {
var sa = ha[ea + 1] - ha[ea], ta = aa / (sa * sa * sa), ua = [[12, 6 * sa, -12, 6 * sa], [6 * sa, 4 * sa * sa, -6 * sa, 2 * sa * sa], [-12, -6 * sa, 12, -6 * sa], [6 * sa, 2 * sa * sa, -6 * sa, 4 * sa * sa]];
var va = [ma[ea], na[ea], ma[ea + 1], oa[ea + 1]];
for (da = 0; da < 4; da++) for (fa = 0; fa < 4; fa++) qa[va[da]][va[fa]] += ta * ua[da][fa];
ra.push({ L: sa, k0: ta, kk: ua, dofs: va });
}
j(_.molas).forEach(function (Ea) { var Fa = ma[ja(Ea.x)]; qa[Fa][Fa] += Ea.k; });
var wa = 1e-9 * aa; for (da = 0; da < ia; da++) { qa[na[da]][na[da]] += wa; if (oa[da] !== na[da]) qa[oa[da]][oa[da]] += wa; }
var xa = j(_.apoios).map(ja), ya = xa.map(function (Ea) { return ma[Ea]; });
var za = [], Aa = [];
$.forEach(function (Ea) {
var Fa = new Array(pa); for (da = 0; da < pa; da++) Fa[da] = 0;
var Ga = [];
for (ea = 0; ea + 1 < ia; ea++) {
var Ha = i(Ea.w, 0), Ia = (ha[ea] + ha[ea + 1]) / 2;
j(Ea.wSeg).forEach(function (La) { if (Ia >= La.x0 - 1e-9 && Ia <= La.x1 + 1e-9) Ha += La.w; });
var Ja = ra[ea].L, Ka = [-Ha * Ja / 2, -Ha * Ja * Ja / 12, -Ha * Ja / 2, Ha * Ja * Ja / 12];
for (da = 0; da < 4; da++) Fa[ra[ea].dofs[da]] += Ka[da];
Ga.push(Ka);
}
j(Ea.pts).forEach(function (La) { Fa[ma[ja(m(La.x, _.x0, _.x1))]] -= La.P; });
za.push(Fa); Aa.push(Ga);
});
var Ba = qa.map(function (Ea) { return Ea.slice(); }), Ca = [];
for (da = 0; da < pa; da++) Ca.push(za.map(function (Ea) { return Ea[da]; }));
ya.forEach(function (Ea) { for (fa = 0; fa < pa; fa++) { Ba[Ea][fa] = 0; Ba[fa][Ea] = 0; } Ba[Ea][Ea] = 1; Ca[Ea] = za.map(function () { return 0; }); });
var Da = C(Ba, Ca);
return $.map(function (Ea, Fa) {
var Ga = Da.map(function (Pa) { return Pa[Fa]; }), Ha = za[Fa], Ia = new Array(ia), Ja = new Array(ia), Ka = 0;
for (da = 0; da < ia; da++) { Ja[da] = Ga[ma[da]]; Ka = Math.max(Ka, Math.abs(Ja[da])); }
for (ea = 0; ea + 1 < ia; ea++) {
var La = ra[ea].dofs.map(function (Pa) { return Ga[Pa]; }), Ma = [];
for (da = 0; da < 4; da++) { var Na = 0; for (fa = 0; fa < 4; fa++) Na += ra[ea].k0 * ra[ea].kk[da][fa] * La[fa]; Ma.push(Na - Aa[Fa][ea][da]); }
if (ea === 0 || true) Ia[ea] = -Ma[1];
if (ea + 2 === ia) Ia[ea + 1] = Ma[3];
}
if (ia === 1) Ia[0] = 0;
var Oa = ya.map(function (Pa) { var Qa = 0; for (var Ra = 0; Ra < pa; Ra++) Qa += qa[Pa][Ra] * Ga[Ra]; return Qa - Ha[Pa]; });
return { X: ha, M: Ia, v: Ja, R: Oa, Rm: j(_.molas).map(function (Pa) { return -Pa.k * Ja[ja(Pa.x)]; }), vmax: Ka, instavel: !(Ka < 100) };
});
}
function E(_) {
var $ = _.length, aa = [], ba, ca, da;
for (ba = 0; ba < $; ba++) {
var ea = ba; for (da = ba + 1; da < $; da++) if (Math.abs(_[da][ba]) > Math.abs(_[ea][ba])) ea = da;
var fa = _[ba]; _[ba] = _[ea]; _[ea] = fa; aa.push(ea);
var ga = _[ba][ba]; if (Math.abs(ga) < 1e-300) { ga = 1e-300; _[ba][ba] = ga; }
for (da = ba + 1; da < $; da++) { var ha = _[da][ba] / ga; _[da][ba] = ha; if (ha === 0) continue; for (ca = ba + 1; ca < $; ca++) _[da][ca] -= ha * _[ba][ca]; }
}
return { lu: _, piv: aa };
}
function F(_, $) {
var aa = $.length, ba = $.slice(), ca, da;
for (ca = 0; ca < aa; ca++) { var ea = ba[ca]; ba[ca] = ba[_.piv[ca]]; ba[_.piv[ca]] = ea; }
for (ca = 0; ca < aa; ca++) for (da = 0; da < ca; da++) ba[ca] -= _.lu[ca][da] * ba[da];
for (ca = aa - 1; ca >= 0; ca--) { for (da = ca + 1; da < aa; da++) ba[ca] -= _.lu[ca][da] * ba[da]; ba[ca] /= _.lu[ca][ca]; }
return ba;
}
function G(_) {
var $ = _.EI, aa = _.h || 0.25, ba = [_.x0, _.x1], ca, da, ea;
j(_.apoios).forEach(function (Ma) { ba.push(Ma); }); j(_.molas).forEach(function (Ma) { ba.push(Ma.x); });
for (var fa = _.x0 + aa; fa < _.x1 - 1e-9; fa += aa) ba.push(fa);
ba.sort(function (Ma, Na) { return Ma - Na; });
var ga = []; ba.forEach(function (Ma) { if (!ga.length || Ma - ga[ga.length - 1] > 1e-7) ga.push(Ma); });
var ha = ga.length, ia = 2 * ha, ja = [], ka = []; for (ca = 0; ca < ia; ca++) { ja.push(new Array(ia)); ka.push(new Array(ia)); for (da = 0; da < ia; da++) { ja[ca][da] = 0; ka[ca][da] = 0; } }
function la(Ma) { var Na = 0, Oa = Infinity; for (var Pa = 0; Pa < ha; Pa++) { var Qa = Math.abs(ga[Pa] - Ma); if (Qa < Oa) { Oa = Qa; Na = Pa; } } return Na; }
for (ea = 0; ea + 1 < ha; ea++) {
var ma = ga[ea + 1] - ga[ea], na = $ / (ma * ma * ma), oa = [[12, 6 * ma, -12, 6 * ma], [6 * ma, 4 * ma * ma, -6 * ma, 2 * ma * ma], [-12, -6 * ma, 12, -6 * ma], [6 * ma, 2 * ma * ma, -6 * ma, 4 * ma * ma]];
var pa = _.N((ga[ea] + ga[ea + 1]) / 2), qa = pa / (30 * ma), ra = [[36, 3 * ma, -36, 3 * ma], [3 * ma, 4 * ma * ma, -3 * ma, -ma * ma], [-36, -3 * ma, 36, -3 * ma], [3 * ma, -ma * ma, -3 * ma, 4 * ma * ma]], sa = [2 * ea, 2 * ea + 1, 2 * ea + 2, 2 * ea + 3];
for (ca = 0; ca < 4; ca++) for (da = 0; da < 4; da++) { ja[sa[ca]][sa[da]] += na * oa[ca][da]; ka[sa[ca]][sa[da]] += qa * ra[ca][da]; }
}
j(_.molas).forEach(function (Ma) { var Na = 2 * la(Ma.x); ja[Na][Na] += Ma.k; });
var ta = {}; j(_.apoios).forEach(function (Ma) { ta[2 * la(Ma)] = true; });
var ua = []; for (ca = 0; ca < ia; ca++) if (!ta[ca]) ua.push(ca);
var va = ua.length; if (va < 2) return Infinity;
var wa = [], xa = []; for (ca = 0; ca < va; ca++) { wa.push(new Array(va)); xa.push(new Array(va)); for (da = 0; da < va; da++) { wa[ca][da] = ja[ua[ca]][ua[da]]; xa[ca][da] = ka[ua[ca]][ua[da]]; } }
var ya = wa.map(function (Ma) { return Ma.slice(); }), za = E(ya), Aa = []; for (ca = 0; ca < va; ca++) Aa.push(1 + 0.37 * Math.sin(1.7 * ca + 0.3));
var Ba = Infinity, Ca = 0;
function Da(Ma, Na) { var Oa = new Array(va), Pa, Qa; for (var Ra = 0; Ra < va; Ra++) { Pa = 0; for (Qa = 0; Qa < va; Qa++) Pa += Ma[Ra][Qa] * Na[Qa]; Oa[Ra] = Pa; } return Oa; }
for (var Ea = 0; Ea < 200; Ea++) {
var Fa = Da(xa, Aa), Ga = F(za, Fa), Ha = 0; for (ca = 0; ca < va; ca++) Ha += Ga[ca] * Ga[ca]; Ha = Math.sqrt(Ha);
if (!(Ha > 1e-300)) return Infinity;
for (ca = 0; ca < va; ca++) Aa[ca] = Ga[ca] / Ha;
var Ia = Da(wa, Aa), Ja = Da(xa, Aa), Ka = 0, La = 0; for (ca = 0; ca < va; ca++) { Ka += Aa[ca] * Ia[ca]; La += Aa[ca] * Ja[ca]; }
if (!(La > 1e-300)) return Infinity;
Ba = Ka / La; if (Ea > 3 && Math.abs(Ba - Ca) < 1e-10 * Math.abs(Ba)) break; Ca = Ba;
}
return Ba;
}
function H(_, $, aa) {
var ba = g(), ca = h(), da = null, ea = null, fa = null;
if (_.V0 != null && _.V0 > 0) { da = _.V0; ea = "V0 informado pelo responsável técnico"; }
else if (_.lat != null && _.lon != null && ca && ca.v0) {
var ga = null; try { ga = ca.v0(_.lat, _.lon); } catch (ma) { ga = null; }
if (ga && ga.v0Adotado > 0 && !ga.foraDoMapa) { da = ga.v0Adotado; ea = "V0 pelo mapa de isopletas (NBR 6123:2023, Figura 1) em " + l(_.lat, 4) + ", " + l(_.lon, 4); fa = ga.texto; }
}
if (da == null) return { ok: false, motivo: "V0 da obra não informado (informe V0 ou a latitude/longitude): vento não verificado." };
if (!ba) return { ok: false, motivo: "módulo de vento (acovento.js) indisponível." };
var ha = ba.fatorS1(_.s1 || { tipo: "plano" }, 10), ia = { valor: aa === 5 ? 0.83 : 1.00 }, ja = ba.fatorS2($, "A", 10);
if (!ha || ha.erro || !ia || !ja) return { ok: false, motivo: "fatores S1/S2/S3 inválidos (categoria " + $ + ", grupo S3 " + aa + ")." };
function ka(ma) { return ba.fatorS2($, "A", Math.max(ma, 0)).valor; }
function la(ma) { var na = da * ha.valor * ka(ma) * ia.valor; return 0.613 * na * na / 1000; }
return { ok: true, V0: da, fonteV0: ea, textoV0: fa, S1: ha.valor, S3: ia.valor, s2de: ka, qDe: la, categoria: $, classe: "A", grupoS3: aa };
}
function I(_) {
var $ = [[0, 2.0], [0.1, 1.9], [0.2, 1.8], [0.3, 1.7], [0.5, 1.6], [0.7, 1.6], [0.9, 1.8], [1.0, 2.0]], aa = $[$.length - 1][1];
if (_ <= 0) return 0;
for (var ba = 0; ba + 1 < $.length; ba++) if (_ <= $[ba + 1][0] + 1e-9) { aa = $[ba][1] + ($[ba + 1][1] - $[ba][1]) * (_ - $[ba][0]) / ($[ba + 1][0] - $[ba][0]); break; }
return aa * Math.min(_, 1);
}
function J() { return b("AndaimeMultiCalc", "./andaimemulticalc.js"); }
var K = "Cálculo do multidirecional: etapa M3 (em preparação)";
function L(_, $) {
var aa = { id: "multidirecional", tipo: "multidirecional", pecas: [], titulo: "Cálculo do andaime multidirecional (etapa M3)", formula: "", valores: {}, texto: K, solicitante: "", resistente: "", uso: null, estado: "nao_verificado", fonte: "", confirmarRT: [], ressalvas: [K], porPeca: {}, corrigir: [] };
j(_.barras).forEach(function (ba) { aa.pecas.push(ba.id); aa.porPeca[ba.id] = { estado: "nao_verificado", uso: null }; });
$.verificacoes = [aa]; $.pendencias = [K]; $.ressalvas.push(K);
(_.pendencias || []).forEach(function (ba) { $.pendencias.push(ba); });
$.ok = true; $.resumo = N($.verificacoes);
return $;
}
function M(_, $, aa) {
aa = aa || {};
var ba = z($), ca = c(), da = d(), ea = e(), fa = f();
var ga = { ok: false, verificacoes: [], reacoes: [], montantes: [], caminho: { transversais: [], longitudinais: [] }, naoVerificado: [], ressalvas: [], avisos: [], resumo: "", parametros: ba, vento: null, parametrosInvalidos: [] };
if (!_ || !_.ok) { ga.erro = "Sem modelo de andaime montado."; ga.resumo = ga.erro; return ga; }
if (_.sistema === "multidirecional") { var ha = J(); return ha && ha.calcular ? ha.calcular(_, $, aa, X) : L(_, ga); }
ga.parametrosInvalidos = B(ba);
if (!(ba.qServ > 0)) { ga.erro = "qServ deve ser maior que zero."; ga.resumo = ga.erro; return ga; }
var ia = null; try { ia = fa && fa.obter ? fa.obter(_.par.tubo) : null; } catch (Fc) { ia = null; }
var ja = ia && ea ? ea.dePerfil(ia, ia.forma || "tubo-circ") : null;
if (!ja || !da) { ga.erro = "Seção do tubo (" + _.par.tubo + ") ou NBR 8800 indisponível."; ga.resumo = ga.erro; return ga; }
var ka = ga.naoVerificado, la = ga.ressalvas;
ga.parametrosInvalidos.forEach(function (Fc) { ga.avisos.push("Parâmetro «" + Fc.chave + "» inválido: " + Fc.motivo + " — as verificações que dependem dele ficam NÃO VERIFICADAS."); });
var ma = 200000, na = 77000, oa = ba.fy > 0 ? ba.fy : 235, pa = { id: "tubo", fy: oa, fu: Math.max(ba.fu, oa) };
var qa = da.flexao(ja, pa, ma, na, 1, 1, "x").MRd;
var ra = ja.Wx * oa / 1e6;
var sa = ma * 1e3 * ja.Ix * 1e-12;
var ta = _.tubo && _.tubo.kgm ? _.tubo.kgm : 3.70, ua = ta * n / 1000;
var va = {};
function wa(Fc) { var Gc = l(Fc, 4); if (!va[Gc]) va[Gc] = da.compressao(ja, pa, ma, na, { Lx: Fc, Ly: Fc, Lz: Fc }, "pilar"); return va[Gc]; }
var xa = _.medidas, ya = _.niveis, za = ya.length - 1, Aa = xa.largura, Ba = xa.alturaPiso / za;
var Ca = {}; _.barras.forEach(function (Fc) { Ca[Fc.id] = Fc; });
var Da = _.postes, Ea = {}; Da.forEach(function (Fc) { Ea[Fc.key] = Fc; });
function Fa(Fc, Gc) { var Hc = null, Ic = 0.03; Da.forEach(function (Jc) { var Kc = Math.sqrt((Jc.x - Fc) * (Jc.x - Fc) + (Jc.z - Gc) * (Jc.z - Gc)); if (Kc < Ic) { Ic = Kc; Hc = Jc.key; } }); return Hc; }
var Ga = 0; _.barras.forEach(function (Fc) { Ga = Math.max(Ga, Fc.a[1], Fc.b[1]); });
_.pranchas.forEach(function (Fc) { Ga = Math.max(Ga, Fc.yTopo || 0); });
var Ha = !!(_.par && _.par.tela);
var Ia = _.par && _.par.guarda ? _.par.guarda : 1.2;
var Ja = !_.ancoragens.length;
var Ka = ya.filter(function (Fc) { return Fc.k >= 1 && Fc.piso; }).map(function (Fc) { return Fc.k; }).sort(function (Fc, Gc) { return Gc - Fc; });
var La = {}, Ma = String(ba.pisosCarregados || "topo+50").toLowerCase();
Ka.forEach(function (Fc, Gc) { La[Fc] = Ma === "todos" ? 1 : (Gc === 0 ? 1 : (Gc === 1 && Ma !== "topo" ? 0.5 : 0)); });
function Na(Fc) { return La[Fc] || 0; }
var Oa = _.par.piso !== "metalico";
var Pa = Ha ? xa.alturaPiso + 2.0 : Ga;
var Qa = ba.categoria || "I", Ra = ba.telaSombreamento != null ? ba.telaSombreamento : 0.75, Sa = ba.s3Temporaria && ba.s3Justificativa.length > 0, Ta = Sa ? 5 : 3;
var Ua = I;
var Va = ba.cfTela != null && ba.cfTela > 0 ? ba.cfTela : Ua(Ra);
ga.pendencias = [];
if (ba.categoria == null || (_.par && _.par.tela && ba.telaSombreamento == null && ba.cfTela == null)) ga.pendencias.push("categoria/tela não informadas — usando o pior caso (categoria " + Qa + ", sombreamento da tela " + l(Ra, 2) + ", cf " + l(Va, 2) + "); informe para um andaime mais leve.");
if (Sa) ga.pendencias.push("S3 = 0,83 (NBR 6123:2023 Tabela 4, grupo 5) por decisão do responsável técnico — justificativa: " + ba.s3Justificativa);
else if (ba.s3Temporaria) ga.pendencias.push("S3 = 1,00 mantido: s3Temporaria sem justificativa do RT não vale (o 0,83 exige justificativa escrita).");
(_.pendencias || []).forEach(function (Fc) { ga.pendencias.push(Fc); });
var Wa = H(ba, Qa, Ta); ga.vento = Wa;
var Xa = 0;
(function () {
var Fc = 0, Gc = _.tubo.D;
_.barras.forEach(function (Hc) { if (Hc.patamar) return; if (/^(montante|travessa|varredor|guarda|intermediaria|diagonal|travaTopo)$/.test(Hc.papel)) Fc += Gc * Hc.L; });
Xa = m(xa.areaFachada > 0 ? Fc / xa.areaFachada : 1, 0, 1);
})();
var Ya = Ka.length ? ya[Ka[Ka.length - 1]].yPiso : 0, Za = xa.alturaPiso + 2.0;
var _a = Ka.map(function (Fc) { return [ya[Fc].yPiso, ya[Fc].yPiso + Ia]; });
function $a(Fc) {
if (Ha && Fc >= Ya && Fc <= Za) return Va;
for (var Gc = 0; Gc < _a.length; Gc++) if (Fc >= _a[Gc][0] && Fc <= _a[Gc][1]) return Va;
return ba.caTubo * Xa;
}
function ab(Fc) { return Wa.ok ? Wa.qDe(Fc) : 0; }
function bb(Fc, Gc) {
var Hc = Math.max(1, Math.ceil((Gc - Fc) / 0.25)), Ic = (Gc - Fc) / Hc, Jc = 0, Kc = 0;
for (var Lc = 0; Lc < Hc; Lc++) { var Mc = Fc + (Lc + 0.5) * Ic, Nc = ab(Mc) * $a(Mc) * Ic; Jc += Nc; Kc += Nc * Mc; }
return { f: Jc, m: Kc };
}
var cb = Math.max(1e-6, (xa.nPranchasLargura || 1) * (Oa ? 0.30 : 0.37));
var db = Aa / cb;
var eb = {};
function fb(Fc) {
if (eb[Fc]) return eb[Fc];
var Gc = _.trechos[Fc], Hc = [], Ic = [];
Gc.est.forEach(function (Jc) { var Kc = _.estacoes[Jc]; if (Kc.pi) Hc.push({ s: Kc.s, key: Fa(Kc.pi[0], Kc.pi[1]) }); Ic.push({ s: Kc.s, key: Fa(Kc.pe[0], Kc.pe[1]) }); });
_.estacoes.forEach(function (Jc) { if (Jc.trecho === Fc && Jc.outerOnly) Ic.push({ s: Jc.s, key: Fa(Jc.pe[0], Jc.pe[1]) }); });
Hc.sort(function (Jc, Kc) { return Jc.s - Kc.s; }); Ic.sort(function (Jc, Kc) { return Jc.s - Kc.s; });
eb[Fc] = { inner: Hc.filter(function (Jc) { return Jc.key; }), outer: Ic.filter(function (Jc) { return Jc.key; }) };
return eb[Fc];
}
function gb(Fc, Gc, Hc, Ic) {
if (!Fc.length) return;
if (Gc <= Fc[0].s) { Ic[Fc[0].key] = (Ic[Fc[0].key] || 0) + Hc; return; }
var Jc = Fc[Fc.length - 1];
if (Gc >= Jc.s) { Ic[Jc.key] = (Ic[Jc.key] || 0) + Hc; return; }
for (var Kc = 0; Kc + 1 < Fc.length; Kc++) if (Gc <= Fc[Kc + 1].s) {
var Lc = (Gc - Fc[Kc].s) / Math.max(1e-9, Fc[Kc + 1].s - Fc[Kc].s);
Ic[Fc[Kc].key] = (Ic[Fc[Kc].key] || 0) + Hc * (1 - Lc); Ic[Fc[Kc + 1].key] = (Ic[Fc[Kc + 1].key] || 0) + Hc * Lc; return;
}
}
var hb = {};
Ka.forEach(function (Fc) {
var Gc = {};
_.pranchas.forEach(function (Hc) {
if (Hc.nivel !== Fc) return;
var Ic = _.trechos[Hc.trecho]; if (!Ic) return;
var Jc = _.estacoes[Ic.est[0]], Kc = Hc.L, Lc = Math.max(1, Math.ceil(Kc / 0.25)), Mc = Hc.larg * Kc / Lc * db, Nc = fb(Hc.trecho);
for (var Oc = 0; Oc < Lc; Oc++) {
var Pc = (Oc + 0.5) / Lc, Qc = Hc.a[0] + (Hc.b[0] - Hc.a[0]) * Pc, Rc = Hc.a[2] + (Hc.b[2] - Hc.a[2]) * Pc;
var Sc = Jc.s + (Qc - Jc.pi[0]) * Ic.u[0] + (Rc - Jc.pi[1]) * Ic.u[1], Tc = (Qc - Jc.pi[0]) * Ic.ns[0] + (Rc - Jc.pi[1]) * Ic.ns[1], Uc = m(Tc / Aa, 0, 1);
gb(Nc.inner, Sc, Mc * (1 - Uc), Gc); gb(Nc.outer, Sc, Mc * Uc, Gc);
}
});
hb[Fc] = Gc;
});
var ib = Ka.length ? Ka[0] : null, jb = {}, kb = 0;
if (ib != null) Object.keys(hb[ib]).forEach(function (Fc) { kb += hb[ib][Fc]; });
Da.forEach(function (Fc) { jb[Fc.key] = ib != null && kb > 0 ? (hb[ib][Fc.key] || 0) / kb : 1 / Da.length; });
function lb(Fc) { return ib != null ? (hb[ib][Fc] || 0) / Math.max(1e-6, Aa / 2) : 0; }
function mb(Fc) { var Gc = 0, Hc = Infinity; for (var Ic = 0; Ic <= za; Ic++) { var Jc = Math.abs(ya[Ic].y - Fc); if (Jc < Hc - 1e-9) { Hc = Jc; Gc = Ic; } } return Gc; }
var nb = []; for (var ob = 0; ob <= za; ob++) nb.push(0);
var pb = {}; Da.forEach(function (Fc) { pb[Fc.key] = { barras: [], luvas: [] }; });
_.barras.forEach(function (Fc) {
if (Fc.papel === "ancoragem" || Fc.papel === "travessa" || Fc.papel === "transversal") return;
var Gc = Fc.L * ua;
if (Fc.papel === "montante" && Fc.poste && pb[Fc.poste]) { pb[Fc.poste].barras.push({ y0: Math.min(Fc.a[1], Fc.b[1]), y1: Math.max(Fc.a[1], Fc.b[1]), w: ua }); return; }
nb[mb((Fc.a[1] + Fc.b[1]) / 2)] += Gc;
});
var qb = ca ? ca.CATALOGO.pecas : {}, rb = { fixa: 1.24, giratoria: 1.24, luva: 0.5, rodape: 1.30, prancha: 1.24 };
if (qb.bracFixa) { rb.fixa = qb.bracFixa.pesoKg; rb.prancha = qb.bracFixa.pesoKg; }
if (qb.bracGiratoria) rb.giratoria = qb.bracGiratoria.pesoKg;
if (qb.luva) rb.luva = qb.luva.pesoKg;
_.conexoes.forEach(function (Fc) {
var Gc = rb[Fc.tipo]; if (Gc == null) return;
var Hc = Gc * n / 1000, Ic = null;
j(Fc.barras).forEach(function (Jc) { var Kc = Ca[Jc]; if (Kc && Kc.papel === "montante" && Kc.poste) Ic = Kc.poste; });
if (Fc.tipo === "luva" && Ic) { pb[Ic].luvas.push({ y: Fc.pos[1], w: Hc }); return; }
nb[mb(Fc.pos[1])] += Hc;
});
_.rodapes.forEach(function (Fc) { var Gc = ca ? ca.pesoDaPeca(Fc.cod, Fc.L, { a: Fc.alt, e: Fc.esp }) : null; if (Gc != null) nb[m(Fc.nivel, 0, za)] += Gc * n / 1000; });
var sb = 0;
_.acessos.forEach(function (Fc) { var Gc = ca ? ca.pesoDaPeca(Fc.cod, Fc.L) : null; if (Gc != null) nb[m(Fc.nivel, 0, za)] += Gc * n / 1000; else sb++; });
if (sb) ka.push("Peso da escada de acesso (" + sb + " peça" + (sb > 1 ? "s" : "") + ") sem fonte de catálogo: não somado nas cargas dos montantes (o responsável técnico informa o peso da locadora).");
if (_.torre) ka.push("Torre de escada de uso coletivo (" + _.torre.barras.length + " tubos, " + _.torre.bases.length + " bases): montantes, bases e ligação ao andaime NÃO verificados por este cálculo — o responsável técnico confere (NR-18 18.12.14 b).");
function tb(Fc) { return Fc <= 1 ? 0 : ya[Fc - 1].y; }
function ub(Fc, Gc) {
var Hc = 0, Ic = pb[Fc]; if (!Ic) return 0;
Ic.barras.forEach(function (Jc) { var Kc = Math.max(0, Jc.y1 - Math.max(Gc, Jc.y0)); Hc += Kc * Jc.w; });
Ic.luvas.forEach(function (Jc) { if (Jc.y >= Gc - 1e-9) Hc += Jc.w; });
return Hc;
}
var vb = [], wb = []; for (var xb = 0; xb <= za; xb++) { vb.push({}); wb.push({}); }
function yb(Fc, Gc, Hc, Ic) { Fc[Gc][Hc] = (Fc[Gc][Hc] || 0) + Ic; }
function zb(Fc, Gc) { return (vb[Fc][Gc] || 0) + (jb[Gc] || 0) * nb[Fc]; }
function Ab(Fc, Gc) { return wb[Fc][Gc] || 0; }
var Bb = {};
_.barras.forEach(function (Fc) {
if (Fc.papel !== "transversal" || Fc.nivel < 1) return;
var Gc = _.trechos[Fc.trecho], Hc = _.estacoes[Gc.est[0]], Ic = Hc.s + (Fc.a[0] - Hc.pi[0]) * Gc.u[0] + (Fc.a[2] - Hc.pi[1]) * Gc.u[1];
var Jc = Fc.nivel + "|" + Fc.trecho; (Bb[Jc] = Bb[Jc] || []).push({ b: Fc, s: Ic, RG: 0, RQ: 0 });
});
Object.keys(Bb).forEach(function (Fc) { Bb[Fc].sort(function (Gc, Hc) { return Gc.s - Hc.s; }); });
var Cb = {}; Object.keys(Bb).forEach(function (Fc) { Bb[Fc].forEach(function (Gc) { Cb[Gc.b.id] = Gc; }); });
var Db = ba.EMadeira * 98.0665 * ba.IMadeira * 1e-8, Eb = ba.pesoMadeiraKgfM * n / 1000;
var Fb = {};
_.pranchas.forEach(function (Fc) {
if (!Oa) return;
var Gc = _.trechos[Fc.trecho]; if (!Gc) return;
var Hc = Fc.nivel + "|" + Fc.trecho + "|" + Fc.celula, Ic = _.estacoes[Gc.est[0]];
function Jc(Oc) { return Ic.s + (Oc[0] - Ic.pi[0]) * Gc.u[0] + (Oc[2] - Ic.pi[1]) * Gc.u[1]; }
var Kc = Fb[Hc];
if (!Kc) {
var Lc = Math.min(Jc(Fc.a), Jc(Fc.b)), Mc = Math.max(Jc(Fc.a), Jc(Fc.b));
var Nc = j(Bb[Fc.nivel + "|" + Fc.trecho]).filter(function (Oc) { return Oc.s >= Lc - 1e-6 && Oc.s <= Mc + 1e-6; });
Kc = Fb[Hc] = { nivel: Fc.nivel, trecho: Fc.trecho, sa: Lc, sb: Mc, ap: Nc, eq: 0, ids: [] };
}
Kc.eq += Fc.larg / 0.30; Kc.ids.push(Fc.id);
});
var Gb = [];
Object.keys(Fb).forEach(function (Fc) {
var Gc = Fb[Fc]; Gb.push(Gc);
if (Gc.ap.length < 2) { Gc.semApoio = true; return; }
var Hc = Gc.ap.map(function (Qc) { return Qc.s; }), Ic = ba.qServ * Na(Gc.nivel) * 0.30;
var Jc = { x0: Gc.sa, x1: Gc.sb, apoios: Hc, EI: Db, h: 0.1 };
var Kc = [{ w: Eb }, { w: Ic }];
for (var Lc = 0; Lc + 1 < Hc.length; Lc++) Kc.push({ wSeg: [{ x0: Hc[Lc], x1: Hc[Lc + 1], w: Ic }] });
var Mc = [];
j(ba.pontuais).forEach(function (Qc) {
var Rc = Qc.P * Math.min(1, 0.30 / Qc.a);
for (var Sc = 0; Sc + 1 < Hc.length; Sc++) Mc.push({ def: Qc, vao: Sc, caso: Kc.length, Pp: Rc }), Kc.push({ w: Eb, pts: [{ x: (Hc[Sc] + Hc[Sc + 1]) / 2, P: Rc }] });
});
var Nc = D(Jc, Kc);
Gc.xs = Hc; Gc.q = Ic; Gc.res = Nc; Gc.pontos = Mc;
var Oc = Nc[1].R.length;
Gc.RG = Nc[0].R; Gc.RQ = Nc[1].R;
for (var Pc = 0; Pc < Oc; Pc++) { Gc.ap[Pc].RG += Nc[0].R[Pc] * Gc.eq; Gc.ap[Pc].RQ += Nc[1].R[Pc] * Gc.eq * db; }
});
Object.keys(Cb).forEach(function (Fc) {
var Gc = Cb[Fc], Hc = Gc.b;
ga.caminho.transversais.push({ id: Fc, nivel: Hc.nivel, s: Gc.s, RG_kN: Gc.RG, RQ_kN: Gc.RQ });
});
function Hb(Fc, Gc, Hc) {
var Ic = {};
_.barras.forEach(function (Jc) { if (Jc.papel === Fc && Gc(Jc)) { var Kc = Jc.corrida + "|" + (Jc.nivel == null ? "" : Jc.nivel); (Ic[Kc] = Ic[Kc] || []).push(Jc); } });
return Object.keys(Ic).map(function (Jc) {
var Kc = Ic[Jc], Lc = Kc[0].a, Mc = Kc[0].b, Nc = Mc[0] - Lc[0], Oc = Mc[2] - Lc[2], Pc = Math.sqrt(Nc * Nc + Oc * Oc) || 1, Qc = [Nc / Pc, Oc / Pc];
var Rc = Infinity, Sc = -Infinity;
Kc.forEach(function (Vc) { [Vc.a, Vc.b].forEach(function (Wc) { var Xc = (Wc[0] - Lc[0]) * Qc[0] + (Wc[2] - Lc[2]) * Qc[1]; Rc = Math.min(Rc, Xc); Sc = Math.max(Sc, Xc); }); });
var Tc = [];
Da.forEach(function (Vc) { var Wc = (Vc.x - Lc[0]) * Qc[0] + (Vc.z - Lc[2]) * Qc[1], Xc = (Vc.x - Lc[0]) * Qc[1] - (Vc.z - Lc[2]) * Qc[0]; if (Math.abs(Xc) <= 0.03 && Wc >= Rc - 0.03 && Wc <= Sc + 0.03) Tc.push({ t: Wc, key: Vc.key }); });
j(Hc).forEach(function (Vc) { var Wc = (Vc.a[0] - Lc[0]) * Qc[0] + (Vc.a[2] - Lc[2]) * Qc[1], Xc = (Vc.a[0] - Lc[0]) * Qc[1] - (Vc.a[2] - Lc[2]) * Qc[0]; if (Math.abs(Xc) <= 0.03 && Wc >= Rc - 0.03 && Wc <= Sc + 0.03 && Math.abs(Vc.a[1] - Lc[1]) < 3) Tc.push({ t: Wc, key: "G:" + Vc.id, guarda: true }); });
Tc.sort(function (Vc, Wc) { return Vc.t - Wc.t; });
var Uc = []; Kc.forEach(function (Vc) { var Wc = Ib({ a0: Lc, u: Qc }, Vc); if (Wc[1] < Sc - 1e-3) Uc.push(Wc[1]); });
return { barras: Kc, a0: Lc, u: Qc, tmin: Rc, tmax: Sc, postes: Tc, nivel: Kc[0].nivel, linha: Kc[0].linha, luvas: Uc, corrida: Kc[0].corrida };
});
}
function Ib(Fc, Gc) { var Hc = (Gc.a[0] - Fc.a0[0]) * Fc.u[0] + (Gc.a[2] - Fc.a0[2]) * Fc.u[1], Ic = (Gc.b[0] - Fc.a0[0]) * Fc.u[0] + (Gc.b[2] - Fc.a0[2]) * Fc.u[1]; return [Math.min(Hc, Ic), Math.max(Hc, Ic)]; }
var Jb = [];
for (var Kb = 1; Kb <= za; Kb++) (function (Fc) {
Hb("travessa", function (Gc) { return Gc.nivel === Fc; }).forEach(function (Gc) {
if (Gc.postes.length < 2) { Gc.semApoio = true; Jb.push(Gc); return; }
var Hc = [];
Object.keys(Bb).forEach(function (Tc) {
if (Tc.split("|")[0] !== String(Fc)) return;
Bb[Tc].forEach(function (Uc) {
var Vc = Uc.b, Wc = Vc.b[0] - Vc.a[0], Xc = Vc.b[2] - Vc.a[2], Yc = Wc * Gc.u[1] - Xc * Gc.u[0];
if (Math.abs(Yc) < 1e-9) return;
var Zc = Gc.a0[0] - Vc.a[0], _c = Gc.a0[2] - Vc.a[2], $c = (Zc * Gc.u[1] - _c * Gc.u[0]) / Yc;
if ($c < -0.01 || $c > 1.01) return;
var ad = Vc.a[0] + Wc * $c, bd = Vc.a[2] + Xc * $c, cd = (ad - Gc.a0[0]) * Gc.u[0] + (bd - Gc.a0[2]) * Gc.u[1];
if (cd < Gc.tmin - 0.05 || cd > Gc.tmax + 0.05) return;
Hc.push({ t: m(cd, Gc.tmin, Gc.tmax), o: Uc });
});
});
var Ic = Gc.postes.map(function (Tc) { return Tc.t; });
Gc.cargas = Hc;
Gc.cfg = { x0: Gc.tmin, x1: Gc.tmax, apoios: Ic, rotulas: ba.luvaRigida ? [] : Gc.luvas, EI: sa, h: 0.2 };
var Jc = Hc.map(function (Tc) { return { x: Tc.t, P: (Tc.o.RG + ua * Tc.o.b.L) / 2 }; }), Kc = Hc.map(function (Tc) { return { x: Tc.t, P: Tc.o.RQ / 2, i: Tc }; });
var Lc = [{ w: ua, pts: Jc }, { pts: Kc }];
for (var Mc = 0; Mc + 1 < Ic.length; Mc++) {
var Nc = Ic[Mc], Oc = Ic[Mc + 1], Pc = Mc + 2 === Ic.length, Qc = Mc === 0;
Lc.push({ pts: Kc.filter(function (Tc) { return (Tc.x >= Nc - 1e-9 && Tc.x < Oc - 1e-9) || (Qc && Tc.x < Nc) || (Pc && Tc.x >= Oc - 1e-9); }) });
}
Gc.res = D(Gc.cfg, Lc); Gc.ts = Ic;
if (Gc.res.some(function (Tc) { return Tc.instavel; })) { Gc.instavel = true; Gc.cfg = { x0: Gc.cfg.x0, x1: Gc.cfg.x1, apoios: Gc.cfg.apoios, rotulas: [], EI: sa, h: 0.2 }; Gc.res = D(Gc.cfg, Lc); }
var Rc = Gc.res[0].R, Sc = Gc.res[1].R;
Gc.postes.forEach(function (Tc, Uc) { if (Tc.guarda) return; yb(vb, Fc, Tc.key, Rc[Uc]); yb(wb, Fc, Tc.key, Sc[Uc]); });
Jb.push(Gc);
ga.caminho.longitudinais.push({ corrida: Gc.corrida, nivel: Fc, linha: Gc.linha, reacoes: Gc.postes.map(function (Tc, Uc) { return { poste: Tc.key, RG_kN: Rc[Uc], RQ_kN: Sc[Uc] }; }), luvas: Gc.luvas.slice() });
});
})(Kb);
function Lb(Fc, Gc, Hc, Ic, Jc) {
if (!Fc.res) return 0;
var Kc = 0, Lc = Fc.res[0].M, Mc = Fc.res[0].X;
for (var Nc = 1; Nc < Fc.res.length; Nc++) for (var Oc = 0; Oc < Mc.length; Oc++) {
if (Ic != null && (Mc[Oc] < Ic - 1e-9 || Mc[Oc] > Jc + 1e-9)) continue;
Kc = Math.max(Kc, Math.abs(Gc * Lc[Oc] + Hc * Fc.res[Nc].M[Oc]));
}
return Kc;
}
function Mb(Fc, Gc, Hc) {
var Ic = 0, Jc = Fc.res[0].X;
for (var Kc = 1; Kc < Fc.res.length; Kc++) for (var Lc = 0; Lc < Jc.length; Lc++) if (Jc[Lc] > Fc.ts[Gc] + 1e-9 && Jc[Lc] < Fc.ts[Hc] - 1e-9) Ic = Math.max(Ic, Math.abs(Fc.res[0].v[Lc] + Fc.res[Kc].v[Lc]));
return Ic;
}
var Nb = [];
function Ob(Fc, Gc, Hc, Ic) { var Jc = { id: Fc, tipo: Gc, pecas: [], titulo: Hc, formula: "", valores: {}, texto: "", solicitante: "", resistente: "", uso: null, estado: "nao_verificado", fonte: Ic, confirmarRT: [], ressalvas: [], porPeca: {}, corrigir: [] }; Nb.push(Jc); return Jc; }
function Pb(Fc, Gc, Hc, Ic) { if (!Fc.porPeca[Gc]) Fc.pecas.push(Gc); var Jc = Fc.porPeca[Gc]; if (!Jc) Fc.porPeca[Gc] = { uso: Hc, estado: Ic || v(Hc) }; else { if (Hc != null && (Jc.uso == null || Hc > Jc.uso)) Jc.uso = Hc; Jc.estado = x(Jc.estado, Ic || v(Hc)); } }
function Qb(Fc) {
var Gc = null, Hc = "ok", Ic = Object.keys(Fc.porPeca);
if (!Ic.length) { Fc.estado = "nao_verificado"; return Fc; }
Ic.forEach(function (Jc) { var Kc = Fc.porPeca[Jc]; if (Kc.uso != null && (Gc == null || Kc.uso > Gc)) Gc = Kc.uso; Hc = x(Hc, Kc.estado); });
Fc.uso = Gc; Fc.estado = Hc === "ok" && Gc == null ? "nao_verificado" : Hc;
return Fc;
}
(function () {
var Fc = Ob("transversal", "transversal", "Transversal: flexão e flecha", "NBR 8800:2008 5.4 (tubo circular, G.2.3); flecha L/200 (confirmarRT); cargas = reações do pranchão CONTÍNUO");
Fc.confirmarRT = ["limite de flecha L/200 da transversal"];
var Gc = null;
Object.keys(Cb).forEach(function (Hc) {
var Ic = Cb[Hc], Jc = Ic.b, Kc = Aa;
var Lc = Ic.RG + ua * Kc, Mc = Ic.RQ;
var Nc = (1.25 * Lc + 1.5 * Mc) * Kc / 8, Oc = 5 * ((Lc + Mc) / Kc) * Math.pow(Kc, 4) / (384 * sa);
var Pc = Nc / qa, Qc = Oc / (Kc / ba.flechaTuboRel), Rc = Math.max(Pc, Qc);
Pb(Fc, Hc, Rc);
if (!Gc || Rc > Gc.u) Gc = { u: Rc, uM: Pc, uF: Qc, Md: Nc, delta: Oc, R: Lc + Mc, L: Kc, id: Hc, k: Jc.nivel, RG: Ic.RG, RQ: Ic.RQ };
});
if (!Gc) return;
Fc.formula = "carga = reações do pranchão contínuo (G + Q) distribuídas em W; Msd = (1,25·G + 1,5·Q)·L/8 ≤ MRd; δ = 5·w·L⁴/(384·E·I) ≤ L/" + ba.flechaTuboRel;
Fc.valores = { vao_m: Gc.L, RG_kN: Gc.RG, RQ_kN: Gc.RQ, Msd_kNm: Gc.Md, MRd_kNm: qa, delta_m: Gc.delta, deltaLim_m: Gc.L / ba.flechaTuboRel, usoFlexao: Gc.uM, usoFlecha: Gc.uF };
Fc.texto = "Transversal " + Gc.id + " (nível " + Gc.k + "), vão " + l(Gc.L, 3) + " m, recebe do pranchão contínuo G = " + l(Gc.RG, 3) + " kN e Q = " + l(Gc.RQ, 3) + " kN: Msd = " + l(Gc.Md, 3) + " kN·m ≤ MRd = " + l(qa, 3) + " kN·m (uso " + l(Gc.uM, 3) + "); flecha = " + l(Gc.delta * 1000, 1) + " mm ≤ " + l(Gc.L / ba.flechaTuboRel * 1000, 1) + " mm (uso " + l(Gc.uF, 3) + ").";
Fc.solicitante = "Msd = " + l(Gc.Md, 3) + " kN·m; δ = " + l(Gc.delta * 1000, 1) + " mm"; Fc.resistente = "MRd = " + l(qa, 3) + " kN·m; δlim = " + l(Gc.L / ba.flechaTuboRel * 1000, 1) + " mm";
Qb(Fc);
})();
(function () {
var Fc = Ob("travessa", "travessa", "Travessa (longitudinal): flexão e flecha", "NBR 8800:2008 5.4 (tubo circular, G.2.3); flecha L/200 (NBR 6494 3.1.7 do piso, estendida à travessa — confirmarRT); luva = rótula (sem fonte da rigidez da luva)");
Fc.confirmarRT = ["limite de flecha L/200 da travessa", "rigidez da luva à flexão (rótula por padrão)"];
var Gc = null;
Jb.forEach(function (Hc) {
if (Hc.semApoio) { Hc.barras.forEach(function (Wc) { Pb(Fc, Wc.id, null, "nao_verificado"); }); return; }
if (Hc.instavel) { Hc.barras.forEach(function (Wc) { Pb(Fc, Wc.id, 99, "falha"); }); Fc.ressalvas.push("Nível " + Hc.nivel + ", linha " + Hc.linha + ": a luva como rótula deixa um trecho da longitudinal sem apoio suficiente (mecanismo) — mude a emenda ou informe a capacidade da luva (luvaRigida, RT)."); if (!Gc || 99 > Gc.u) Gc = { u: 99, uM: 99, uF: 99, Md: 0, delta: 0, vao: 0, nivel: Hc.nivel, nRot: Hc.luvas.length, nVaos: Hc.ts.length - 1, Rmax: 0, posteRmax: "—", linha: Hc.linha, mecanismo: true }; return; }
var Ic = Lb(Hc, 1.25, 1.5), Jc = Ic / qa;
Hc.barras.forEach(function (Wc) {
var Xc = Ib(Hc, Wc), Yc = Lb(Hc, 1.25, 1.5, Xc[0], Xc[1]), Zc = 0;
for (var _c = 0; _c + 1 < Hc.ts.length; _c++) if (Xc[1] > Hc.ts[_c] + 1e-9 && Xc[0] < Hc.ts[_c + 1] - 1e-9) Zc = Math.max(Zc, Mb(Hc, _c, _c + 1) / ((Hc.ts[_c + 1] - Hc.ts[_c]) / ba.flechaTuboRel));
Pb(Fc, Wc.id, Math.max(Yc / qa, Zc));
});
var Kc = 0, Lc = 0, Mc = 0;
for (var Nc = 0; Nc + 1 < Hc.ts.length; Nc++) { var Oc = Hc.ts[Nc + 1] - Hc.ts[Nc], Pc = Mb(Hc, Nc, Nc + 1), Qc = Pc / (Oc / ba.flechaTuboRel); if (Qc > Kc) { Kc = Qc; Lc = Oc; Mc = Pc; } }
var Rc = Math.max(Jc, Kc);
if (!Gc || Rc > Gc.u) {
var Sc = Hc.res[0].R, Tc = Hc.res[1].R, Uc = 0; for (var Vc = 0; Vc < Sc.length; Vc++) if (Sc[Vc] + Tc[Vc] > Sc[Uc] + Tc[Uc]) Uc = Vc;
Gc = { u: Rc, uM: Jc, uF: Kc, Md: Ic, delta: Mc, vao: Lc, nivel: Hc.nivel, nRot: ba.luvaRigida ? 0 : Hc.luvas.length, nVaos: Hc.ts.length - 1, Rmax: Sc[Uc] + Tc[Uc], posteRmax: Hc.postes[Uc].key, linha: Hc.linha };
}
});
if (!Gc) { return; }
Fc.formula = "viga contínua nos montantes, rótula em cada luva; cargas pontuais = reações das transversais (pranchão contínuo); Msd = máx. de |1,25·M_G + 1,5·M_Q(padrões alternados)| ≤ MRd; δ(G+Q) ≤ L/" + ba.flechaTuboRel;
Fc.valores = { vao_m: Gc.vao, nRotulas: Gc.nRot, Msd_kNm: Gc.Md, MRd_kNm: qa, delta_m: Gc.delta, deltaLim_m: Gc.vao / ba.flechaTuboRel, usoFlexao: Gc.uM, usoFlecha: Gc.uF, nivel: Gc.nivel, Rmax_kN: Gc.Rmax };
Fc.texto = "Travessa do nível " + Gc.nivel + " (linha " + Gc.linha + "): viga contínua com " + Gc.nVaos + " vão(s) e " + Gc.nRot + " rótula(s) nas luvas, Q alternado por vão: Msd = " + l(Gc.Md, 3) + " kN·m ≤ MRd = " + l(qa, 3) + " kN·m (uso " + l(Gc.uM, 3) + "); flecha = " + l(Gc.delta * 1000, 1) + " mm no vão de " + l(Gc.vao, 3) + " m ≤ L/" + ba.flechaTuboRel + " = " + l(Gc.vao / ba.flechaTuboRel * 1000, 1) + " mm (uso " + l(Gc.uF, 3) + "). Maior reação (serviço) em " + Gc.posteRmax + ": " + r(Gc.Rmax) + ".";
Fc.solicitante = "Msd = " + l(Gc.Md, 3) + " kN·m; δ = " + l(Gc.delta * 1000, 1) + " mm"; Fc.resistente = "MRd = " + l(qa, 3) + " kN·m; δlim = " + l(Gc.vao / ba.flechaTuboRel * 1000, 1) + " mm";
Qb(Fc);
})();
(function () {
var Fc = Ob("prancha", "prancha", "Pranchão do piso: flexão e flecha L/200", "R1 (apostila, secundária: σadm 80 kgf/cm², E 98 390 kgf/cm², I 137 cm⁴, W 72 cm³ para 3,8 × 30 pinho); NBR 6494:1990 3.1.7 (exemplar não licenciado)");
var Gc = Ob("prancha_pontual", "prancha_pontual", "Pranchão do piso: carga concentrada de trabalho", "EN 12811-1 Tab. 3 classe 3 (secundária, DE MEMÓRIA: 1,5 kN em 0,5 × 0,5 m e 1,0 kN em 0,2 × 0,2 m); R1 (σadm e E do pinho)");
Fc.confirmarRT = ["espécie e classe da madeira (σadm, E)", "seção 3,8 × 30 cm"]; Gc.confirmarRT = ["cargas concentradas da classe de serviço (EN 12811-1, de memória)", "espécie da madeira"];
if (!Oa) { ka.push("Piso metálico com gancho: capacidade do piso sem fonte no catálogo — não verificado."); return; }
var Hc = ba.WMadeira, Ic = null, Jc = null, Kc = 0;
Gb.forEach(function (Mc) {
if (Mc.semApoio) { Mc.ids.forEach(function (fd) { Pb(Fc, fd, 99, "falha"); Pb(Gc, fd, 99, "falha"); }); Fc.ressalvas.push("Pranchão com menos de dois apoios (transversais)."); return; }
var Nc = Mc.res, Oc = Mc.xs.length - 1, Pc = 0, Qc = null, Rc = 0, Sc = null;
for (var Tc = 1; Tc < Nc.length && Tc < 2 + Oc; Tc++) for (var Uc = 0; Uc < Nc[0].X.length; Uc++) {
var Vc = Math.abs(Nc[0].M[Uc] + Nc[Tc].M[Uc]), Wc = Vc * o * 100 / Hc, Xc = Wc / ba.sigmaMadeira;
if (Xc > Pc) { Pc = Xc; Qc = Qc || {}; Qc.sig = Wc; Qc.M = Vc; Qc.uS = Xc; }
}
var Yc = 0, Zc = 0, _c = 0;
for (var $c = 0; $c < Oc; $c++) {
var ad = Mc.xs[$c + 1] - Mc.xs[$c];
for (var bd = 1; bd < 2 + Oc; bd++) for (var cd = 0; cd < Nc[0].X.length; cd++) if (Nc[0].X[cd] > Mc.xs[$c] + 1e-9 && Nc[0].X[cd] < Mc.xs[$c + 1] - 1e-9) { var dd = Math.abs(Nc[0].v[cd] + Nc[bd].v[cd]); if (dd / (ad / ba.flechaPisoRel) > _c) { _c = dd / (ad / ba.flechaPisoRel); Yc = dd; Zc = ad; } }
Kc = Math.max(Kc, ad);
}
var ed = Math.max(Pc, _c);
Mc.ids.forEach(function (fd) { Pb(Fc, fd, ed); });
if (!Ic || ed > Ic.u) Ic = { u: ed, uS: Pc, uF: _c, sig: Qc ? Qc.sig : 0, M: Qc ? Qc.M : 0, delta: Yc, L: Zc, nSp: Oc, id: Mc.ids[0], nivel: Mc.nivel };
Mc.pontos.forEach(function (fd) {
var gd = Nc[fd.caso], hd = Mc.xs[fd.vao + 1] - Mc.xs[fd.vao], id = 0, jd = 0;
for (var kd = 0; kd < gd.X.length; kd++) { id = Math.max(id, Math.abs(gd.M[kd])); if (gd.X[kd] > Mc.xs[fd.vao] + 1e-9 && gd.X[kd] < Mc.xs[fd.vao + 1] - 1e-9) jd = Math.max(jd, Math.abs(gd.v[kd])); }
var ld = id * o * 100 / Hc, md = Math.max(ld / ba.sigmaMadeira, jd / (hd / ba.flechaPisoRel));
if (md > Rc) { Rc = md; Sc = { sig: ld, delta: jd, L: hd, def: fd.def, Pp: fd.Pp, uS: ld / ba.sigmaMadeira, uF: jd / (hd / ba.flechaPisoRel), M: id }; }
});
Mc.ids.forEach(function (fd) { Pb(Gc, fd, Rc); });
if (Sc && (!Jc || Rc > Jc.u)) { Jc = Sc; Jc.u = Rc; Jc.id = Mc.ids[0]; }
});
if (!Ic) return;
var Lc = function (Mc) { return 48 * ba.EMadeira * ba.IMadeira / (ba.flechaPisoRel * Mc * Mc * 1e4); };
Fc.formula = "pranchão = viga contínua sobre as transversais reais (balanços incluídos), w = qServ·0,30 + peso próprio, Q alternado por vão; σ = M/W ≤ " + ba.sigmaMadeira + " kgf/cm²; δ ≤ L/" + ba.flechaPisoRel + " em cada vão (serviço, sem majorar)";
Fc.valores = { vao_m: Ic.L, nVaos: Ic.nSp, M_kNm: Ic.M, sigma_kgfcm2: Ic.sig, sigmaAdm_kgfcm2: ba.sigmaMadeira, delta_m: Ic.delta, deltaLim_m: Ic.L / ba.flechaPisoRel, usoSigma: Ic.uS, usoFlecha: Ic.uF, maiorVao_m: Kc,
ref_apostila_Padm2m_kgf: Lc(2.0), ref_apostila_Padm15m_kgf: Lc(1.5), ref_apostila_Padm1m_kgf: Lc(1.0) };
Fc.texto = "Pranchão " + Ic.id + " (nível " + Ic.nivel + "), viga contínua de " + Ic.nSp + " vão(s): M = " + l(Ic.M, 3) + " kN·m; σ = " + l(Ic.sig, 1) + " ≤ " + ba.sigmaMadeira + " kgf/cm² (uso " + l(Ic.uS, 3) + "); flecha = " + l(Ic.delta * 1000, 2) + " mm no vão de " + l(Ic.L, 2) + " m ≤ L/" + ba.flechaPisoRel + " (uso " + l(Ic.uF, 3) + "). Conferência com a apostila (carga pontual a meio vão por L/200): vão 2,00 m → " + l(Lc(2.0), 0) + " kgf (apostila 82); 1,50 m → " + l(Lc(1.5), 0) + " (146); 1,00 m → " + l(Lc(1.0), 0) + " (329).";
Fc.solicitante = "σ = " + l(Ic.sig, 1) + " kgf/cm²; δ = " + l(Ic.delta * 1000, 2) + " mm"; Fc.resistente = "σadm = " + ba.sigmaMadeira + " kgf/cm²; δlim = " + l(Ic.L / ba.flechaPisoRel * 1000, 1) + " mm";
Qb(Fc);
if (Jc) {
Gc.formula = "carga concentrada P·min(1; 0,30/a) no meio de cada vão (+ peso próprio), viga contínua; σ = M/W ≤ " + ba.sigmaMadeira + " kgf/cm²; δ ≤ L/" + ba.flechaPisoRel;
Gc.valores = { P_kN: Jc.def.P, a_m: Jc.def.a, P_pranchao_kN: Jc.Pp, vao_m: Jc.L, M_kNm: Jc.M, sigma_kgfcm2: Jc.sig, delta_m: Jc.delta, usoSigma: Jc.uS, usoFlecha: Jc.uF };
Gc.texto = "Carga de " + l(Jc.def.P, 2) + " kN em " + l(Jc.def.a, 2) + " × " + l(Jc.def.a, 2) + " m (pranchão recebe " + l(Jc.def.P * Math.min(1, 0.30 / Jc.def.a), 2) + " kN) no vão de " + l(Jc.L, 2) + " m: σ = " + l(Jc.sig, 1) + " kgf/cm² (uso " + l(Jc.uS, 3) + "); flecha = " + l(Jc.delta * 1000, 2) + " mm (uso " + l(Jc.uF, 3) + ").";
Gc.solicitante = "σ = " + l(Jc.sig, 1) + " kgf/cm²; δ = " + l(Jc.delta * 1000, 2) + " mm"; Gc.resistente = "σadm = " + ba.sigmaMadeira + " kgf/cm²; δ ≤ L/" + ba.flechaPisoRel;
Qb(Gc);
}
})();
var Rb = {};
_.estacoes.forEach(function (Fc) { if (Fc.pi) { var Gc = Fa(Fc.pi[0], Fc.pi[1]); if (Gc) Rb[Gc] = Fc.id; } var Hc = Fa(Fc.pe[0], Fc.pe[1]); if (Hc) Rb[Hc] = Fc.id; });
var Sb = {};
_.ancoragens.forEach(function (Fc) { Sb[Fc.estacao + "|" + (Fc.topo ? "T" : Fc.nivel)] = Fc; });
var Tb = _.ancoragens.some(function (Fc) { return Fc.topo; }), Ub = Tb ? _.ancoragens.filter(function (Fc) { return Fc.topo; })[0].y : null;
var Vb = {}; _.barras.forEach(function (Fc) { if (Fc.papel === "diagonalTransv" && Fc.estacao != null) Vb[Fc.estacao + "|" + Fc.nivel] = true; });
function Wb(Fc, Gc) { for (var Hc = 1; Hc <= Gc; Hc++) if (!Vb[Fc + "|" + Hc]) return false; return true; }
var Xb = _.estacoes.filter(function (Fc) { return !Fc.outerOnly; }).map(function (Fc) { return { id: Fc.id, cum: Fc.cum }; }).sort(function (Fc, Gc) { return Fc.cum - Gc.cum; });
var Yb = {}; _.estacoes.forEach(function (Fc) { Yb[Fc.id] = Fc; });
var Zb = ja.A * 1e-6, _b = ma * 1e3;
function $b(Fc, Gc) { return Gc === "T" ? !!Sb[Fc + "|T"] : !!(Sb[Fc + "|" + Gc] || Wb(Fc, Gc)); }
function ac(Fc, Gc) { return !!Sb[Fc + "|" + Gc]; }
function bc(Fc, Gc, Hc) {
var Ic = Yb[Fc].cum, Jc = null, Kc = null;
Xb.forEach(function (Lc) { if (Lc.id === Fc || !(Hc ? ac(Lc.id, Gc) : $b(Lc.id, Gc))) return; if (Lc.cum < Ic - 1e-6 && (Jc == null || Ic - Lc.cum < Jc)) Jc = Ic - Lc.cum; if (Lc.cum > Ic + 1e-6 && (Kc == null || Lc.cum - Ic < Kc)) Kc = Lc.cum - Ic; });
if (Jc != null && Kc != null) return 3 * sa * (Jc + Kc) / (Jc * Jc * Kc * Kc);
if (Jc != null) return 3 * sa / Math.pow(Jc, 3);
if (Kc != null) return 3 * sa / Math.pow(Kc, 3);
return 0;
}
function cc(Fc, Gc) {
if (Gc === "T" || !Wb(Fc, Gc)) return 0;
var Hc = ya[Gc].y, Ic = Zb * Aa * Aa / 2, Jc = Hc * Hc * Hc / (3 * _b * Ic), Kc = 0;
for (var Lc = 1; Lc <= Gc; Lc++) { var Mc = ya[Lc].y - Kc, Nc = Math.sqrt(Aa * Aa + Mc * Mc); Jc += Nc * Nc * Nc / (_b * Zb * Aa * Aa); Kc = ya[Lc].y; }
return 1 / Jc;
}
function dc(Fc, Gc) {
var Hc = Rb[Fc], Ic = [];
if (Hc == null) return Ic;
for (var Jc = 1; Jc <= za; Jc++) {
if (Sb[Hc + "|" + Jc]) { Ic.push({ j: Jc, y: ya[Jc].y, tipo: "rigido", tipoV: "rigido", kLong: Infinity, kLongV: Infinity, kTr: 0 }); continue; }
var Kc = bc(Hc, Jc), Lc = cc(Hc, Jc), Mc = bc(Hc, Jc, true);
Ic.push({ j: Jc, y: ya[Jc].y, tipo: Kc + Lc > 0 ? "mola" : "livre", tipoV: Mc > 0 ? "mola" : "livre", kLong: Kc, kLongV: Mc, kTr: Lc });
}
if (Tb && Ub != null && Ub < Gc + 1e-6) {
if (Sb[Hc + "|T"]) Ic.push({ j: "T", y: Ub, tipo: "rigido", tipoV: "rigido", kLong: Infinity, kLongV: Infinity, kTr: 0 });
else { var Nc = bc(Hc, "T"); Ic.push({ j: "T", y: Ub, tipo: Nc > 0 ? "mola" : "livre", tipoV: Nc > 0 ? "mola" : "livre", kLong: Nc, kLongV: Nc, kTr: 0 }); }
}
return Ic;
}
function ec(Fc) { var Gc = 0; _.barras.forEach(function (Hc) { if (Hc.papel === "montante" && Hc.poste === Fc) Gc = Math.max(Gc, Hc.a[1], Hc.b[1]); }); return Gc; }
var fc = { gG: 1.25, gQ: 1.5 };
function gc(Fc, Gc, Hc, Ic) {
var Jc = Hc * ub(Fc, Gc);
for (var Kc = 1; Kc <= za; Kc++) if (ya[Kc].y > Gc + 1e-9) Jc += Hc * zb(Kc, Fc) + Ic * Ab(Kc, Fc);
return Jc;
}
ga.ventoModelo = { total: 0, chao: 0, rigidas: 0, molas: 0 }; ga.topo = []; ga.nos = []; ga.trilhos = [];
var hc = {}, ic = {};
Da.forEach(function (Fc) {
var Gc = ec(Fc.key), Hc = dc(Fc.key, Gc), Ic = [0], Jc = [];
Hc.forEach(function (Lc) { if (Lc.tipo === "rigido") Ic.push(Lc.y); else if (Lc.tipo === "mola") Jc.push({ x: Lc.y, k: Lc.kLong + Lc.kTr / 2 }); });
var Kc = G({ x0: 0, x1: Gc, apoios: Ic, molas: Jc, EI: sa, h: 0.25, N: function (Lc) { return gc(Fc.key, Lc, fc.gG, fc.gQ); } });
ic[Fc.key] = { lambda: Kc, nos: Hc, yPost: Gc };
Hc.forEach(function (Lc) { ga.nos.push({ poste: Fc.key, no: Lc.j, tipo: Lc.tipo, tipoVento: Lc.tipoV, kLong_kNm: Lc.kLong === Infinity ? null : Lc.kLong, kLongVento_kNm: Lc.kLongV === Infinity ? null : Lc.kLongV, kTruss_kNm: Lc.kTr }); });
});
var jc = Ka.slice().sort(function (Fc, Gc) { return Fc - Gc; });
function kc(Fc, Gc) { return ya[Fc].yPiso + (Gc === "g" ? Ia : (_.par.intermediaria || 0.70)); }
Da.forEach(function (Fc) {
var Gc = ic[Fc.key], Hc = Gc.yPost, Ic = Gc.nos, Jc = [0], Kc = [], Lc = lb(Fc.key);
if (!(Hc > 0.5)) return;
Ic.forEach(function (Wc) { if (Wc.tipoV === "rigido") Jc.push(Wc.y); else if (Wc.tipoV === "mola") Kc.push({ x: Wc.y, k: 2 * Wc.kLongV }); });
var Mc = [], Nc = Math.max(1, Math.ceil(Hc / 0.25)), Oc = Hc / Nc;
if (Wa.ok) for (var Pc = 0; Pc < Nc; Pc++) { var Qc = (Pc + 0.5) * Oc, Rc = Fc.outer ? $a(Qc) : ba.caTubo * Xa; Mc.push({ x0: Pc * Oc, x1: (Pc + 1) * Oc, w: ab(Qc) * Rc * Lc }); }
var Sc = [{ wSeg: Mc, pts: [] }];
jc.forEach(function (Wc) { ["g", "i"].forEach(function (Xc) { Sc.push({ pts: [{ x: Math.min(kc(Wc, Xc), Hc), P: 1 }] }); }); });
var Tc = D({ x0: 0, x1: Hc, apoios: Jc, molas: Kc, EI: sa, h: 0.25 }, Sc);
hc[Fc.key] = { res: Tc, yPost: Hc, rig: Jc, mol: Kc, nos: Ic, inst: Tc[0].instavel };
if (!Tc[0].instavel) { var Uc = ga.ventoModelo; Mc.forEach(function (Wc) { Uc.total += Wc.w * (Wc.x1 - Wc.x0); }); Uc.chao += Tc[0].R[0]; for (var Vc = 1; Vc < Tc[0].R.length; Vc++) Uc.rigidas += Tc[0].R[Vc]; Tc[0].Rm.forEach(function (Wc) { Uc.molas += Wc; }); }
});
function lc(Fc, Gc, Hc) { var Ic = 0; for (var Jc = 0; Jc < Fc.X.length; Jc++) if (Fc.X[Jc] >= Gc - 1e-6 && Fc.X[Jc] <= Hc + 1e-6) Ic = Math.max(Ic, Math.abs(Fc.M[Jc])); return Ic; }
function mc(Fc, Gc) { var Hc = 0, Ic = Infinity; for (var Jc = 0; Jc < Fc.X.length; Jc++) { var Kc = Math.abs(Fc.X[Jc] - Gc); if (Kc < Ic) { Ic = Kc; Hc = Jc; } } return Fc.v[Hc]; }
function nc(Fc, Gc) { return 1 + jc.indexOf(Fc) * 2 + (Gc === "g" ? 0 : 1); }
function oc(Fc, Gc, Hc) {
var Ic = hc[Fc]; if (!Ic || Ic.inst) return null; var Jc = Math.abs(mc(Ic.res[nc(Gc, Hc)], Math.min(kc(Gc, Hc), Ic.yPost))); return Jc > 1e-12 ? 1 / Jc : null;
}
var pc = vc(), qc = {};
(function () {
var Fc = _.par.intermediaria || 0.70;
jc.forEach(function (Gc) {
["g", "i"].forEach(function (Hc) {
var Ic = Hc === "g" ? "guarda" : "intermediaria", Jc = (Hc === "g" ? ba.guardaKgfM : ba.intermKgfM) * n / 1000, Kc = qc[Gc + "|" + Hc] = {};
Hb(Ic, function (Lc) { return Lc.nivel === Gc && !Lc.cabeceira; }, pc).forEach(function (Lc) {
if (Lc.postes.length < 2) return;
var Mc = [], Nc = true;
Lc.postes.forEach(function (Pc, Qc) {
var Rc;
if (Pc.guarda) {
var Sc = (Qc > 0 ? Pc.t - Lc.postes[Qc - 1].t : 0) + (Qc + 1 < Lc.postes.length ? Lc.postes[Qc + 1].t - Pc.t : 0), Tc = Math.max(Sc, 0.5);
var Uc = 48 * sa / Math.pow(Tc, 3), Vc = kc(Gc, Hc) - ya[Gc].y, Wc = (Hc === "g" ? kc(Gc, "i") : kc(Gc, "g")) - ya[Gc].y, Xc = ya[Gc].yPiso + Ia + 0.05 - ya[Gc].y;
var Yc = D({ x0: 0, x1: Xc, molas: [{ x: 0, k: Uc }, { x: Wc, k: Uc }], EI: sa, h: 0.1 }, [{ pts: [{ x: Vc, P: 1 }] }])[0];
var Zc = Math.abs(mc(Yc, Vc)); Rc = Zc > 1e-12 ? 1 / Zc : null;
} else Rc = oc(Pc.key, Gc, Hc);
if (Rc == null) { Nc = false; return; }
Mc.push({ x: Pc.t, k: Rc, key: Pc.key, guarda: !!Pc.guarda });
});
if (!Nc) return;
var Oc = D({ x0: Lc.tmin, x1: Lc.tmax, molas: Mc, rotulas: ba.luvaRigida ? [] : Lc.luvas, EI: sa, h: 0.2 }, [{ w: Jc }])[0];
if (Oc.instavel) return;
ga.trilhos.push({ nivel: Gc, tipo: Hc, corrida: Lc.corrida, somaR_kN: Oc.Rm.reduce(function (Pc, Qc) { return Pc + Qc; }, 0), cargaTotal_kN: Jc * (Lc.tmax - Lc.tmin), nApoios: Mc.length });
Mc.forEach(function (Pc, Qc) { var Rc = Math.abs(Oc.Rm[Qc]); if (!Kc[Pc.key] || Rc > Kc[Pc.key].R) Kc[Pc.key] = { R: Rc, k: Pc.k, guarda: Pc.guarda, trib: 0 }; });
});
_.barras.forEach(function (Lc) { if (Lc.papel === Ic && Lc.cabeceira && Lc.nivel === Gc) [Lc.a, Lc.b].forEach(function (Mc) { var Nc = Fa(Mc[0], Mc[2]); if (Nc) { var Oc = Jc * Aa / 2; if (!Kc[Nc] || Oc > Kc[Nc].R) Kc[Nc] = { R: Oc, k: null, guarda: false, cabeceira: true }; } }); });
});
});
})();
function rc(Fc, Gc, Hc, Ic) {
var Jc = hc[Fc], Kc = 0; if (!Jc || Jc.inst) return 0;
["g", "i"].forEach(function (Lc) { var Mc = qc[Gc + "|" + Lc][Fc]; if (!Mc) return; Kc = Math.max(Kc, Mc.R * lc(Jc.res[nc(Gc, Lc)], Hc, Ic)); });
return Kc;
}
function sc(Fc, Gc) { var Hc = _.barras.filter(function (Ic) { return Ic.papel === "montante" && Ic.poste === Fc && Gc >= Math.min(Ic.a[1], Ic.b[1]) - 1e-6 && Gc <= Math.max(Ic.a[1], Ic.b[1]) + 1e-6; }); return Hc.length ? Hc[0].id : null; }
var tc = [
{ n: "Q principal + 0,6W", gG: 1.25, gQ: 1.5, gW: 1.4 * 0.6 },
{ n: "W principal sem Q (andaime parado)", gG: 1.25, gQ: 0, gW: 1.4 }
];
var uc = Ob("montante", "montante", "Montante (pontalete): compressão com flambagem e flexocompressão", "NBR 8800:2008 5.5.1.2 e Anexo E (Ne por AUTOVALOR do montante sobre molas reais; χ pela rotina de AcoDim8800, D/t = 17); NBR 8681 (2 combinações); B1 (DE MEMÓRIA); conferência NB-14 (R1, secundária)");
(function () {
var Fc = uc;
Fc.confirmarRT = ["fy (aço do tubo do locador)", "K (só na conferência NB-14)", "eAbrac (excentricidade da abraçadeira)", "qServ e pisos carregados", "cfTela / caTubo", "B1 (de memória)", "rigidez do pórtico transversal"];
var Gc = null, Hc = {}, Ic = null, Jc = Wa.ok ? tc : [tc[0]];
Da.forEach(function (Mc) {
var Nc = ic[Mc.key], Oc = hc[Mc.key];
for (var Pc = 1; Pc <= za; Pc++) {
var Qc = fc.gG * (ub(Mc.key, tb(Pc))) + 0, Rc = 0; for (var Sc = Pc; Sc <= za; Sc++) { Qc += fc.gG * zb(Sc, Mc.key); Rc += Ab(Sc, Mc.key); } Qc += fc.gQ * Rc;
var Tc = Nc.lambda * Qc, Uc = Tc > 1e-9 ? Math.PI * Math.sqrt(sa / Tc) : 1e3, Vc = wa(Uc), Wc = Vc.NRd, Xc = tb(Pc), Yc = ya[Pc].y;
var Zc = Oc && !Oc.inst ? lc(Oc.res[0], Xc, Yc) : (Wa.ok ? 1e3 : 0), _c = Pc >= 2 && Ka.indexOf(Pc - 1) >= 0 ? rc(Mc.key, Pc - 1, Xc, Yc) : 0;
var $c = null;
Jc.forEach(function (hd) {
var id = ub(Mc.key, tb(Pc)), jd = 0, kd = 0, ld = 0;
for (var md = Pc; md <= za; md++) { id += zb(md, Mc.key); jd += Ab(md, Mc.key); }
kd = hd.gG * zb(Pc, Mc.key) + hd.gQ * Ab(Pc, Mc.key); ld = hd.gG * zb(Pc - 1, Mc.key) + hd.gQ * Ab(Pc - 1, Mc.key);
var nd = hd.gG * id + hd.gQ * jd, od = ba.eAbrac * Math.max(kd, ld), pd = hd.gW * Zc, qd = hd.gQ * _c, rd = nd >= Tc ? 99 : Math.max(1, 1 / (1 - nd / Tc)), sd = rd * (od + pd + qd);
var td = nd / Wc, ud = Math.min(99, td >= 0.2 ? td + 8 / 9 * (sd / qa) : td / 2 + sd / qa);
if (!$c || ud > $c.u) $c = { u: ud, cb: hd.n, Nd: nd, NG: id, NQ: jd, Me: od, Mw: pd, Mg: qd, B1: rd, Md: sd, r: td, Rd: Math.max(kd, ld), NRd: Wc, nr: Vc, KL: Uc, Ne: Tc };
});
var ad = $c.NG + $c.NQ, bd = ba.K * Ba, cd = bd * 1000 / Math.min(ja.rx, ja.ry), dd = cd <= 105 ? 1200 - 0.023 * cd * cd : 10363000 / (cd * cd), ed = dd * ja.A / 100, fd = (ad * o) / ed;
var gd = { u: $c.u, uNB: fd, c: $c, key: Mc.key, k: Pc, NB14: dd, NadmNB14: ed, lam: cd };
Hc[Mc.key + "|" + Pc] = gd;
ga.montantes.push({ poste: Mc.key, levante: Pc, Lunb_m: Uc, NcRd_kN: $c.NRd, Ne_kN: Tc, lambdaCr: Nc.lambda, RGk_kN: zb(Pc, Mc.key), RQk_kN: Ab(Pc, Mc.key), RGk1_kN: zb(Pc - 1, Mc.key), RQk1_kN: Ab(Pc - 1, Mc.key), Mwun_kNm: Zc, Mguarda_kNm: _c,
NG_kN: $c.NG, NQ_kN: $c.NQ, Nd_kN: $c.Nd, Rd_kN: $c.Rd, Me_kNm: $c.Me, Mvento_kNm: $c.Mw, Md_kNm: $c.Md, uso: $c.u, usoNB14: fd, combinacao: $c.cb, KL_m: Uc, B1: $c.B1 });
if (!Gc || gd.u > Gc.u) Gc = gd;
if (!Ic || fd > Ic.uNB) Ic = gd;
}
});
var Kc = {};
_.conexoes.forEach(function (Mc) {
if (Mc.tipo !== "luva") return;
var Nc = Ca[Mc.barras[0]]; if (!Nc || Nc.papel !== "montante") return;
var Oc = Infinity; ya.forEach(function (Pc) { Oc = Math.min(Oc, Math.abs(Mc.pos[1] - Pc.y)); });
if (Oc > 0.30 + 1e-9) { Mc.barras.forEach(function (Pc) { Kc[Pc] = Mc.pos[1]; }); }
});
_.barras.forEach(function (Mc) {
if (Mc.papel !== "montante" || !Mc.poste) return;
var Nc = Math.min(Mc.a[1], Mc.b[1]), Oc = Math.max(Mc.a[1], Mc.b[1]), Pc = null, Qc = 0;
for (var Rc = 1; Rc <= za; Rc++) {
var Sc = tb(Rc), Tc = Rc === za ? 1e9 : ya[Rc].y;
if (Oc > Sc + 1e-9 && Nc < Tc - 1e-9) { var Uc = Hc[Mc.poste + "|" + Rc]; Pc = Pc == null ? Uc.u : Math.max(Pc, Uc.u); Qc = Math.max(Qc, Uc.uNB); }
}
var Vc = v(Pc);
if (Vc === "ok" && Qc > 1.0 + 1e-9) Vc = "atencao";
if (Kc[Mc.id] != null && Vc === "ok") Vc = "atencao";
if (!Wa.ok) Vc = "nao_verificado";
Pb(Fc, Mc.id, Pc, Vc);
});
var Lc = Gc.c;
Fc.formula = "Ne = λcr·N (autovalor 1D do montante sobre molas reais nos nós) → KLeq = π√(EI/Ne) → Nc,Rd = χ·Ag·fy/γa1 (Anexo E); Md = B1·(eAbrac·R + γW·Mvento + γQ·Mguarda); " + (Lc.r >= 0.2 ? "Nd/Nc,Rd + (8/9)·Md/MRd ≤ 1,0" : "Nd/(2·Nc,Rd) + Md/MRd ≤ 1,0") + " (5.5.1.2); pior das 2 combinações da NBR 8681";
Fc.valores = { KL_m: Lc.KL, lambda: Gc.lam, chi: Lc.nr.chi, NcRd_kN: Lc.NRd, MRd_kNm: qa, NSd_kN: Lc.Nd, NserG_kN: Lc.NG, NserQ_kN: Lc.NQ, NserTotal_kN: Lc.NG + Lc.NQ, Rd_kN: Lc.Rd, Me_kNm: Lc.Me, Mvento_kNm: Lc.Mw, Mguarda_kNm: Lc.Mg, Md_kNm: Lc.Md, B1: Lc.B1, razaoN: Lc.r, NB14_sigma_kgfcm2: Gc.NB14, NB14_Nadm_kgf: Gc.NadmNB14, NB14_uso: Ic.uNB, montante: Gc.key, levante: Gc.k, combinacao: Lc.cb, Ne_kN: Lc.Ne, lambdaCr: ic[Gc.key].lambda };
Fc.texto = "Montante " + Gc.key + ", levante " + Gc.k + ", combinação «" + Lc.cb + "»: autovalor do montante sobre molas reais λcr = " + l(ic[Gc.key].lambda, 2) + " → Ne = " + r(Lc.Ne) + " (KLeq = " + l(Lc.KL, 2) + " m, χ = " + l(Lc.nr.chi, 3) + "); Nc,Rd = " + r(Lc.NRd) + "; G = " + l(Lc.NG, 2) + " kN, Q = " + l(Lc.NQ, 2) + " kN → Nd = " + l(Lc.Nd, 2) + " kN; Md = B1·(e·R + Mvento + Mguarda) = " + l(Lc.B1, 3) + "·(" + l(Lc.Me, 3) + " + " + l(Lc.Mw, 3) + " + " + l(Lc.Mg, 3) + ") = " + l(Lc.Md, 3) + " kN·m (MRd = " + l(qa, 3) + " kN·m); Nd/Nc,Rd = " + l(Lc.r, 3) + " → " + l(Gc.u, 3) +
". Conferência NB-14 (σ = " + (Gc.lam <= 105 ? "1200 − 0,023·λ²" : "10 363 000/λ²") + " = " + l(Gc.NB14, 0) + " kgf/cm²; Nadm = " + l(Gc.NadmNB14, 0) + " kgf): N de serviço " + l(p(Lc.NG + Lc.NQ), 0) + " kgf → uso " + l(Ic.uNB, 3) + ".";
Fc.solicitante = l(Lc.Nd, 2) + " kN (" + l(p(Lc.Nd), 0) + " kgf), Md = " + l(Lc.Md, 3) + " kN·m"; Fc.resistente = "Nc,Rd = " + l(Lc.NRd, 2) + " kN (" + l(p(Lc.NRd), 0) + " kgf); MRd = " + l(qa, 3) + " kN·m";
if (!Wa.ok) { Fc.ressalvas.push("Sem V0 o vento (a maior parcela do momento) não entra: montante NÃO VERIFICADO — " + Wa.motivo); ka.push("Montante: sem V0 o vento não entra — estado não verificado. " + Wa.motivo); }
if (Ic.uNB > 1.0 + 1e-9) Fc.ressalvas.push("A NBR 8800 passa, mas a conferência NB-14 reprova (uso " + l(Ic.uNB, 3) + "): estado atenção, o RT decide (NBR 8800 uso " + l(Gc.u, 3) + "; NB-14 uso " + l(Ic.uNB, 3) + ").");
if (Object.keys(Kc).length) Fc.ressalvas.push("Há emenda de montante a mais de 0,30 m do nó (meio do levante): a rigidez da luva não tem fonte; os montantes com essa emenda ficam em atenção.");
if (Ja) Fc.ressalvas.push("Sem ancoragens: a contenção dos nós vem só do pórtico transversal diagonalizado (rigidez calculada) e das longitudinais até as estações com pórtico.");
Qb(Fc);
if (!Wa.ok) { Fc.estado = "nao_verificado"; }
})();
(function () {
var Fc = Ob("contencao", "contencao", "Força na contenção dos nós do montante (longitudinal da fiada)", "NBR 8800 (força de contenção 1 % de Nd, DE MEMÓRIA — conferir); a rigidez da contenção entra no autovalor do montante, não aqui");
Fc.confirmarRT = ["força de contenção nodal (de memória)"];
var Gc = null;
Da.forEach(function (Hc) {
var Ic = ic[Hc.key]; if (!Ic) return;
Ic.nos.forEach(function (Jc) {
if (Jc.tipo !== "mola" || !(Jc.kLong > 0)) return;
var Kc = Jc.j === "T" ? za : Jc.j, Lc = gc(Hc.key, Jc.j === "T" ? ya[za].y : ya[Kc].y - 1e-6, fc.gG, fc.gQ), Mc = ba.nodalBr * Lc, Nc = Rb[Hc.key], Oc = Yb[Nc].cum, Pc = null, Qc = null;
Xb.forEach(function (Uc) { if (Uc.id === Nc || !$b(Uc.id, Jc.j)) return; if (Uc.cum < Oc - 1e-6 && (Pc == null || Oc - Uc.cum < Pc)) Pc = Oc - Uc.cum; if (Uc.cum > Oc + 1e-6 && (Qc == null || Uc.cum - Oc < Qc)) Qc = Uc.cum - Oc; });
var Rc = Pc != null && Qc != null ? Mc * Pc * Qc / (Pc + Qc) : Mc * (Pc != null ? Pc : (Qc || 0)), Sc = Rc / qa, Tc = sc(Hc.key, Jc.j === "T" ? Jc.y - 0.05 : Jc.y);
if (Tc) Pb(Fc, Tc, Sc);
if (!Gc || Sc > Gc.u) Gc = { u: Sc, F: Mc, Mh: Rc, key: Hc.key, j: Jc.j, Nd: Lc, kL: Jc.kLong };
});
});
if (!Gc) { Nb.splice(Nb.indexOf(Fc), 1); return; }
Fc.formula = "F = " + l(ba.nodalBr, 3) + "·Nd (Nd de CÁLCULO, combinação Q principal); M = F·a·b/L na longitudinal entre as estações-apoio; M ≤ MRd";
Fc.valores = { F_kN: Gc.F, Nd_kN: Gc.Nd, Mh_kNm: Gc.Mh, kLong_kNm: Gc.kL, montante: Gc.key, no: Gc.j };
Fc.texto = "Montante " + Gc.key + ", nó " + Gc.j + ": F = " + l(ba.nodalBr, 3) + " × " + l(Gc.Nd, 2) + " kN (cálculo) = " + l(Gc.F, 3) + " kN → M = " + l(Gc.Mh, 3) + " kN·m na longitudinal contra MRd = " + l(qa, 3) + " kN·m (uso " + l(Gc.u, 3) + "). A rigidez da contenção (k = " + l(Gc.kL, 1) + " kN/m) já entrou no autovalor do montante: não há corte «contido/não contido».";
Fc.solicitante = "F = " + l(Gc.F, 3) + " kN; M = " + l(Gc.Mh, 3) + " kN·m"; Fc.resistente = "MRd = " + l(qa, 3) + " kN·m";
Qb(Fc);
})();
function vc() { return _.barras.filter(function (Fc) { return Fc.papel === "posteGuarda"; }); }
var wc = {}, xc = {}, yc = {};
(function () {
var Fc = Ob("guarda_travessao", "guarda", "Guarda-corpo — travessão (90 kgf/m, flecha ≤ 76 mm)", "NR-18 18.9.4.2 (REGRA); NBR 8800:2008 5.4");
var Gc = Ob("guarda_interm", "guarda", "Guarda-corpo — intermediário (66 kgf/m)", "NR-18 18.9.4.2 (REGRA); NBR 8800:2008 5.4");
var Hc = Ob("guarda_pontual", "guarda", "Guarda-corpo — carga pontual de 350 N no topo", "NBR 6494:1990 3.2.1 (exemplar não licenciado — conferir); NBR 8800 (My = W·fy, sem γ)");
Hc.confirmarRT = ["NBR 6494 em exemplar licenciado"];
var Ic = null, Jc = null, Kc = null, Lc = vc();
function Mc(Nc, Oc, Pc, Qc) {
Hb(Nc, function (Rc) { return Rc.nivel >= 1; }, Lc).forEach(function (Rc) {
if (Rc.postes.length < 2) { Rc.barras.forEach(function (dd) { Pb(Pc, dd.id, null, "nao_verificado"); }); return; }
var Sc = Oc * n / 1000;
for (var Tc = 0; Tc + 1 < Rc.postes.length; Tc++) {
var Uc = Rc.postes[Tc].t, Vc = Rc.postes[Tc + 1].t, Wc = Vc - Uc, Xc = 1.5 * Sc * Wc * Wc / 8, Yc = 5 * Sc * Math.pow(Wc, 4) / (384 * sa);
var Zc = Xc / qa, _c = Yc / ba.guardaFlechaMax, $c = Math.max(Zc, _c), ad = ba.guardaPontualN / 1000, bd = ad * Wc / 4, cd = bd / ra;
Rc.barras.forEach(function (dd) { var ed = Ib(Rc, dd); if (ed[1] > Uc + 1e-9 && ed[0] < Vc - 1e-9) { Pb(Pc, dd.id, $c); if (Nc === "guarda") Pb(Hc, dd.id, cd); } });
Qc({ u: $c, uM: Zc, uF: _c, L: Wc, Md: Xc, delta: Yc, w: Sc, uP: cd, Mp: bd, id: Rc.barras[0].id });
}
});
}
Mc("guarda", ba.guardaKgfM, Fc, function (Nc) { if (!Ic || Nc.u > Ic.u) Ic = Nc; if (!Kc || Nc.uP > Kc.uP) Kc = Nc; });
Mc("intermediaria", ba.intermKgfM, Gc, function (Nc) { if (!Jc || Nc.u > Jc.u) Jc = Nc; });
[[Fc, Ic], [Gc, Jc]].forEach(function (Nc) {
var Oc = Nc[0], Pc = Nc[1]; if (!Pc) return;
Oc.formula = "Msd = 1,5·q·L²/8 ≤ MRd; δ = 5·q·L⁴/(384·E·I) ≤ 0,076 m";
Oc.valores = { vao_m: Pc.L, q_kNm: Pc.w, q_kgfm: p(Pc.w), Msd_kNm: Pc.Md, MRd_kNm: qa, delta_m: Pc.delta, deltaLim_m: ba.guardaFlechaMax, usoFlexao: Pc.uM, usoFlecha: Pc.uF };
Oc.texto = "Vão " + l(Pc.L, 3) + " m, q = " + l(Pc.w, 4) + " kN/m (" + l(p(Pc.w), 0) + " kgf/m): Msd = " + l(Pc.Md, 3) + " kN·m ≤ MRd = " + l(qa, 3) + " kN·m (uso " + l(Pc.uM, 3) + "); flecha = " + l(Pc.delta * 1000, 1) + " mm ≤ 76 mm (uso " + l(Pc.uF, 3) + "). Limite de flecha de 76 mm adotado também no intermediário (conservador).";
Oc.solicitante = "Msd = " + l(Pc.Md, 3) + " kN·m; δ = " + l(Pc.delta * 1000, 1) + " mm"; Oc.resistente = "MRd = " + l(qa, 3) + " kN·m; δlim = 76 mm";
Qb(Oc);
});
if (Kc) {
Hc.formula = "M = P·L/4 (P = 350 N no meio do vão) ≤ My = W·fy (sem deformação permanente)";
Hc.valores = { P_N: ba.guardaPontualN, vao_m: Kc.L, M_kNm: Kc.Mp, My_kNm: ra, uso: Kc.uP };
Hc.texto = "P = " + l(ba.guardaPontualN, 0) + " N, vão " + l(Kc.L, 3) + " m: M = " + l(Kc.Mp, 3) + " kN·m ≤ My = W·fy = " + l(ra, 3) + " kN·m (uso " + l(Kc.uP, 3) + ").";
Hc.solicitante = "M = " + l(Kc.Mp, 3) + " kN·m"; Hc.resistente = "My = " + l(ra, 3) + " kN·m";
Qb(Hc);
}
Ka.forEach(function (Nc) {
var Oc = xc[Nc] = {};
Hb("guarda", function (Pc) { return Pc.nivel === Nc; }, Lc).forEach(function (Pc) {
for (var Qc = 0; Qc < Pc.postes.length; Qc++) {
var Rc = Qc > 0 ? (Pc.postes[Qc].t - Pc.postes[Qc - 1].t) / 2 : 0, Sc = Qc + 1 < Pc.postes.length ? (Pc.postes[Qc + 1].t - Pc.postes[Qc].t) / 2 : 0, Tc = Pc.postes[Qc].key;
Oc[Tc] = Math.max(Oc[Tc] || 0, Rc + Sc);
if (Pc.postes[Qc].guarda) yc[Pc.postes[Qc].key] = { nivel: Nc, trib: Rc + Sc, vizinhos: (Qc > 0 ? Pc.postes[Qc].t - Pc.postes[Qc - 1].t : 0) + (Qc + 1 < Pc.postes.length ? Pc.postes[Qc + 1].t - Pc.postes[Qc].t : 0) };
}
});
_.barras.forEach(function (Pc) {
if (Pc.papel === "guarda" && Pc.cabeceira && Pc.nivel === Nc) { [Pc.a, Pc.b].forEach(function (Qc) { var Rc = Fa(Qc[0], Qc[2]); if (Rc) Oc[Rc] = Math.max(Oc[Rc] || 0, Aa / 2); }); }
});
});
wc = xc[za] || {};
})();
(function () {
var Fc = Ob("montante_topo", "montante_topo", "Montante acima do último nó (tela e guarda-corpo)", "NBR 8800:2008 5.5.1.2; NBR 6123:2023 (vento na tela, NR-18 18.12.15.1: tela até 2 m acima do último piso); NR-18 18.9.4.2 (90 kgf/m); NBR 8681; viga contínua sobre molas reais (elementos finitos); B1 (de memória)");
var Gc = Ob("montante_guarda", "montante_guarda", "Montante como poste do guarda-corpo sob a carga da NR-18 (90 kgf/m)", "NR-18 18.9.4.2 a) (REGRA: o travessão resiste a 90 kgf/m); o trilho é viga contínua sobre apoios ELÁSTICOS (montantes e postes de guarda-corpo, cada um com a rigidez real); NBR 8800 5.5.1.2");
Fc.confirmarRT = ["tela e vento no balanço", "cfTela", "face onde ancorar (faceAte)"]; Gc.confirmarRT = ["solução do guarda-corpo (poste, escora, ensaio)", "rigidez das abraçadeiras do poste"];
var Hc = ya[za].y, Ic = null, Jc = null, Kc = null;
Da.forEach(function (Lc) {
var Mc = ic[Lc.key], Nc = hc[Lc.key]; if (!Mc || !Nc) return;
var Oc = Mc.yPost, Pc = Oc - Hc;
function Qc(ad) { var bd = ga.montantes.filter(function (cd) { return cd.poste === Lc.key && cd.levante === ad; })[0]; return bd || null; }
function Rc(ad, bd) { var cd = ad.Ne_kN, dd = ad.Nd_kN >= cd ? 99 : Math.max(1, 1 / (1 - ad.Nd_kN / cd)), ed = dd * bd, fd = ad.Nd_kN / ad.NcRd_kN; return { u: Math.min(99, fd >= 0.2 ? fd + 8 / 9 * ed / qa : fd / 2 + ed / qa), Md: ed, B1: dd }; }
if (Pc > 0.05) {
var Sc = Qc(za); if (!Sc) return;
var Tc = Nc.inst ? 1e3 : lc(Nc.res[0], Hc, Oc), Uc = Nc.inst ? 1e3 : rc(Lc.key, za, Hc, Oc);
var Vc = (qc[za + "|g"][Lc.key] || { R: 0 }).R, Wc = (xc[za] || {})[Lc.key] || 0;
var Xc = [{ n: "1,5·Q(guarda) + 0,6·1,4·W", Md: 1.5 * Uc + 0.84 * Tc }, { n: "1,4·W (sem Q)", Md: 1.4 * Tc }], Yc = null;
Xc.forEach(function (ad) { var bd = Rc(Sc, ad.Md); if (!Yc || bd.u > Yc.u) Yc = { u: bd.u, Md: bd.Md, n: ad.n, B1: bd.B1 }; });
var Zc = Rc(Sc, 1.5 * Uc), _c = !Wa.ok && Lc.outer && Ha ? "nao_verificado" : v(Yc.u), $c = sc(Lc.key, Oc - 0.05);
if ($c) { if (Vc > 0 || Tc > 0 || (Lc.outer && Ha)) Pb(Fc, $c, Yc.u, _c); if (Vc > 0) Pb(Gc, $c, Zc.u); }
ga.topo.push({ poste: Lc.key, outer: Lc.outer, Mvento_kNm: Tc, Mguarda_kNm: Uc, Rtrilho_kN: Vc, hc_m: Pc, noTopo: (Mc.nos.filter(function (ad) { return ad.j === za; })[0] || {}).tipoV || null, trib_m: Wc });
if (Vc > 0 && (!Jc || Zc.u > Jc.u)) Jc = { u: Zc.u, key: Lc.key, Mg: Uc, Rg: Vc, sg: Wc, hc: Pc, Md: Zc.Md, NRd: Sc.NcRd_kN, Nd: Sc.Nd_kN, hg: kc(za, "g") - Hc, kmain: (qc[za + "|g"][Lc.key] || {}).k, apoios: Nc.rig.length + Nc.mol.length };
if (!Ic || Yc.u > Ic.u) Ic = { u: Yc.u, key: Lc.key, Mw: Tc, Mg: Uc, Md: Yc.Md, comb: Yc.n, hc: Pc, NRd: Sc.NcRd_kN, Nd: Sc.Nd_kN, B1: Yc.B1, outer: Lc.outer, Rg: Vc, rig: Nc.rig.slice(), nosTopo: Mc.nos.filter(function (ad) { return ad.j === "T"; })[0] || null };
}
Ka.forEach(function (ad) {
if (ad >= za) return;
var bd = Qc(ad + 1); if (!bd) return;
var cd = rc(Lc.key, ad, ya[ad].y, ya[ad + 1].y), dd = qc[ad + "|g"][Lc.key]; if (!dd) return;
var ed = Rc(bd, 1.5 * cd).u, fd = sc(Lc.key, ya[ad].yPiso + 0.9);
if (fd) Pb(Gc, fd, ed);
if (!Kc || ed > Kc.u) Kc = { u: ed, key: Lc.key, nivel: ad, R: dd.R, a: kc(ad, "g") - ya[ad].y, L: ya[ad + 1].y - ya[ad].y, M: cd };
});
});
if (Ic) {
Fc.formula = "montante = viga vertical contínua (EI do tubo) sobre o chão, as ancoragens e as molas dos nós; M = momento do vento na tela + momento da reação real do trilho; Md = B1·M; 5.5.1.2; pior das combinações (Q principal, vento sem Q)";
Fc.valores = { hc_m: Ic.hc, Mvento_kNm: Ic.Mw, Mguarda_kNm: Ic.Mg, Md_kNm: Ic.Md, MRd_kNm: qa, Nd_kN: Ic.Nd, NcRd_kN: Ic.NRd, B1: Ic.B1, montante: Ic.key, combinacao: Ic.comb, ancoradoNoTopo: !!(Ic.nosTopo && Ic.nosTopo.tipo === "rigido") };
Fc.texto = "Montante " + Ic.key + " (" + (Ic.outer ? "externo" : "interno") + "), trecho de " + l(Ic.hc, 2) + " m acima do último nó: vento na tela M = " + l(Ic.Mw, 3) + " kN·m (característico), guarda-corpo (reação real do trilho) M = " + l(Ic.Mg, 3) + " kN·m; combinação «" + Ic.comb + "»: Md = " + l(Ic.Md, 3) + " kN·m contra MRd = " + l(qa, 3) + " kN·m → uso " + l(Ic.u, 2) + ". " +
(Tb ? "O topo é um nó " + (Ic.nosTopo && Ic.nosTopo.tipo === "rigido" ? "ANCORADO (ancoragem do topo)" : "com mola (longitudinal de topo entre estações ancoradas)") + ": o montante é viga contínua sobre o chão, os nós e o topo, contínua com os levantes de baixo. " : "Sem ancoragem do topo o trecho acima do último nó é balanço (a longitudinal de topo só amarra a tela). ") +
"O Corrigir oferece a malha de ancoragem, ancTopo (se há onde ancorar) ou o vão menor.";
Fc.solicitante = "Md = " + l(Ic.Md, 3) + " kN·m"; Fc.resistente = "MRd = " + l(qa, 3) + " kN·m";
if (!Wa.ok) Fc.ressalvas.push("Sem V0 o vento na tela não entra: " + Wa.motivo);
Qb(Fc); if (!Wa.ok && Ha) Fc.estado = "nao_verificado";
if (Ha && !Tb) Fc.ressalvas.push("Longitudinal de topo (travaTopo) sem ancoragem do topo (ancTopo): amarra a tela e os montantes, mas não é apoio (balanço).");
if (Tb) Fc.ressalvas.push("Contenção do topo na direção da fachada pela diagonal de fachada + longitudinal: hipótese, não verificada numericamente (o RT confirma).");
}
if (Jc) {
Gc.formula = "R = reação REAL do trilho no montante (viga contínua sobre apoios elásticos: k do montante, k do poste de guarda-corpo, luva = rótula); Md = B1·1,5·R·(resposta do montante à carga unitária na altura do trilho); 5.5.1.2";
Gc.valores = { R_kN: Jc.Rg, h_m: Jc.hg, vaoTrib_m: Jc.sg, Md_kNm: Jc.Md, MRd_kNm: qa, montante: Jc.key, uso: Jc.u, kMontante_kNm: Jc.kmain, apoiosDoMontante: Jc.apoios };
Gc.texto = "Montante " + Jc.key + ": reação real do travessão R = " + l(Jc.Rg, 2) + " kN (a " + l(Jc.hg, 2) + " m do nó; rigidez do montante nessa altura k = " + l(Jc.kmain, 1) + " kN/m; tributário simples seria " + l(ba.guardaKgfM * n / 1000 * Jc.sg, 2) + " kN) → M = " + l(Jc.Mg, 3) + " kN·m característico; Md = " + l(Jc.Md, 3) + " kN·m contra MRd = " + l(qa, 3) + " kN·m: uso " + l(Jc.u, 2) + ". Mp = Z·fy = " + l(ja.Zx * oa / 1e6, 2) + " kN·m: o tubo forma rótula plástica SOB a própria carga da NR (sem γ) quando M > Mp.";
Gc.solicitante = "Md = " + l(Jc.Md, 3) + " kN·m"; Gc.resistente = "MRd = " + l(qa, 3) + " kN·m";
if (Kc) { Gc.valores.intermediarios = { nivel: Kc.nivel, R_kN: Kc.R, a_m: Kc.a, L_m: Kc.L, M_kNm: Kc.M, uso: Kc.u, montante: Kc.key }; Gc.texto += " Pisos intermediários: o guarda-corpo fica ENTRE DOIS NÓS (M = " + l(Kc.M, 3) + " kN·m no nível " + Kc.nivel + ", uso " + l(Kc.u, 3) + ") e o momento entra na interação do montante do mesmo levante."; }
Qb(Gc);
if (ba.guardaLaudo) { Gc.estado = "atencao"; Gc.ressalvas.push("Solução adotada pelo RT: guarda-corpo ensaiado, laudo nº " + ba.guardaLaudo + " — o cálculo continua mostrando uso " + l(Jc.u, 2) + "; liberação só pelo laudo (atenção, nunca verde)."); }
if (pc.length) Gc.ressalvas.push("Com poste de guarda-corpo (posteGuarda) o trilho divide a carga com o poste PELA RIGIDEZ — o montante recebe o que o poste não absorve (verificação «poste_guarda»).");
} else if (Kc) { Gc.valores = { intermediarios: { nivel: Kc.nivel, R_kN: Kc.R, a_m: Kc.a, L_m: Kc.L, M_kNm: Kc.M, uso: Kc.u, montante: Kc.key } }; Gc.texto = "Pisos intermediários: guarda-corpo entre dois nós, uso " + l(Kc.u, 3) + "."; Gc.solicitante = "—"; Gc.resistente = "MRd = " + l(qa, 3) + " kN·m"; Qb(Gc); }
})();
(function () {
if (!pc.length) return;
var Fc = Ob("poste_guarda", "poste_guarda", "Poste de guarda-corpo no meio do vão: tubo, abraçadeira e intermediário", "NR-18 18.9.4.2 (90 kgf/m); R1 (800 kgf da fixa, secundária); NBR 8800 5.4 — carga do poste = reação do trilho sobre apoio elástico; equilíbrio entre a abraçadeira de baixo e a do intermediário");
Fc.confirmarRT = ["capacidade da abraçadeira do poste à carga perpendicular (usa 800 kgf da fixa)", "rigidez do apoio de baixo (longitudinal do piso)"];
var Gc = null, Hc = _.par.intermediaria || 0.70;
pc.forEach(function (Ic) {
var Jc = yc["G:" + Ic.id], Kc = Ic.nivel, Lc = ya[Kc].y, Mc = ya[Kc].yPiso + Ia - Lc, Nc = ya[Kc].yPiso + Hc - Lc;
var Oc = qc[Kc + "|g"] ? qc[Kc + "|g"]["G:" + Ic.id] : null;
if (!Jc || !Oc) { Pb(Fc, Ic.id, null, "nao_verificado"); return; }
var Pc = Oc.R, Qc = Pc * Mc / Nc, Rc = Pc * (Mc - Nc), Sc = Jc.vizinhos || 2.0;
var Tc = 1.5 * (Qc * Sc / 4 + ba.intermKgfM * n / 1000 * Sc * Sc / 8), Uc = 1.5 * Rc / qa, Vc = Qc / q(ba.capFixaKgf), Wc = Tc / qa, Xc = Math.max(Uc, Vc, Wc);
Pb(Fc, Ic.id, Xc);
if (!Gc || Xc > Gc.u) Gc = { u: Xc, uP: Uc, uC: Vc, uR: Wc, R: Pc, Fint: Qc, Mpost: Rc, Lrail: Sc, id: Ic.id, trib: Jc.trib, k: Oc.k, Rtrib: ba.guardaKgfM * n / 1000 * Jc.trib };
});
if (!Gc) return;
Fc.formula = "R = reação do trilho sobre o apoio elástico do poste (rigidez do poste em série: abraçadeira de baixo, intermediário, balanço); F_int = R·a_g/a_i; poste 1,5·R·(a_g − a_i) ≤ MRd; abraçadeira F_int ≤ 800 kgf; intermediário 1,5·(F_int·L/4 + q·L²/8) ≤ MRd";
Fc.valores = { R_kN: Gc.R, Rtributaria_kN: Gc.Rtrib, kPoste_kNm: Gc.k, F_int_kN: Gc.Fint, F_int_kgf: p(Gc.Fint), Mposte_kNm: Gc.Mpost, usoPoste: Gc.uP, usoAbracadeira: Gc.uC, usoIntermediario: Gc.uR, trib_m: Gc.trib };
Fc.texto = "Poste " + Gc.id + " (rigidez no travessão k = " + l(Gc.k, 1) + " kN/m): recebe do trilho R = " + r(Gc.R) + " (a tributária seria " + r(Gc.Rtrib) + "; o resto fica no montante); força na abraçadeira do intermediário F = " + r(Gc.Fint) + " (uso " + l(Gc.uC, 3) + " contra " + l(ba.capFixaKgf, 0) + " kgf); momento do poste " + l(Gc.Mpost, 3) + " kN·m (uso " + l(Gc.uP, 3) + "); intermediário com a carga pontual no meio de " + l(Gc.Lrail, 2) + " m (uso " + l(Gc.uR, 3) + ").";
Fc.solicitante = "F = " + r(Gc.Fint); Fc.resistente = l(ba.capFixaKgf, 0) + " kgf (abraçadeira); MRd = " + l(qa, 3) + " kN·m";
Qb(Fc);
})();
(function () {
var Fc = Ob("abracadeira", "abracadeira", "Abraçadeira fixa (travessa × montante): deslizamento", "R1 (apostila / ensaio de laboratório, secundária): fixa 800 kgf; outra fonte dá 900");
Fc.confirmarRT = ["capacidade da abraçadeira do locador (800 kgf)"];
var Gc = q(ba.capFixaKgf), Hc = null, Ic = {};
_.conexoes.forEach(function (Kc) { if (Kc.tipo !== "fixa") return; var Lc = j(Kc.barras).map(function (Oc) { return Ca[Oc]; }), Mc = Lc.filter(function (Oc) { return Oc && Oc.papel === "travessa"; })[0], Nc = Lc.filter(function (Oc) { return Oc && Oc.papel === "montante"; })[0]; if (Mc && Nc && Nc.poste) Ic[Nc.poste + "|" + Mc.nivel] = (Ic[Nc.poste + "|" + Mc.nivel] || 0) + 1; });
var Jc = {};
Jb.forEach(function (Kc) { if (!Kc.res) return; Kc.postes.forEach(function (Lc, Mc) { if (Lc.guarda) return; var Nc = Lc.key + "|" + Kc.nivel; Jc[Nc] = (Jc[Nc] || 0) + Kc.res[0].R[Mc] + Kc.res[1].R[Mc]; }); });
_.conexoes.forEach(function (Kc) {
if (Kc.tipo !== "fixa") return;
var Lc = j(Kc.barras).map(function (Rc) { return Ca[Rc]; });
var Mc = Lc.filter(function (Rc) { return Rc && Rc.papel === "travessa"; })[0], Nc = Lc.filter(function (Rc) { return Rc && Rc.papel === "montante"; })[0];
if (!Mc || !Nc || !Nc.poste) return;
var Oc = Jc[Nc.poste + "|" + Mc.nivel]; if (Oc == null) return;
var Pc = Ic[Nc.poste + "|" + Mc.nivel] || 1, Qc = Oc / (Pc * Gc); Pb(Fc, Kc.id, Qc);
if (!Hc || Qc > Hc.u) Hc = { u: Qc, R: Oc, id: Kc.id, poste: Nc.poste, nivel: Mc.nivel, nC: Pc };
});
if (!Hc) return;
Fc.formula = "R = reação da longitudinal contínua (rótulas nas luvas) no nó, G + Q de serviço sem majorar ≤ carga admissível da abraçadeira fixa";
Fc.valores = { R_kN: Hc.R, R_kgf: p(Hc.R), cap_kgf: ba.capFixaKgf, cap_kN: Gc, poste: Hc.poste, nivel: Hc.nivel, nAbracadeiras: Hc.nC };
Fc.texto = "Nó " + Hc.poste + ", nível " + Hc.nivel + ": R = " + r(Hc.R) + " ≤ " + (Hc.nC > 1 ? Hc.nC + " × " : "") + l(ba.capFixaKgf, 0) + " kgf (" + l(Hc.nC * Gc, 2) + " kN" + (Hc.nC > 1 ? ", abraçadeira dupla de segurança" : "") + "); uso " + l(Hc.u, 3) + ".";
Fc.solicitante = r(Hc.R); Fc.resistente = l(ba.capFixaKgf, 0) + " kgf (" + l(Gc, 2) + " kN)";
Qb(Fc);
})();
(function () {
var Fc = Ob("giratoria", "giratoria", "Abraçadeira giratória das diagonais: força nocional", "NBR 8800 4.9.7 (forças nocionais 0,3 % — DE MEMÓRIA, conferir); R1: giratória 600 kgf admissível");
Fc.confirmarRT = ["força nocional (de memória)", "capacidade da giratória"];
var Gc = null;
for (var Hc = 1; Hc <= za; Hc++) {
var Ic = 0; Da.forEach(function (Oc) { var Pc = ub(Oc.key, tb(Hc)), Qc = 0; for (var Rc = Hc; Rc <= za; Rc++) { Pc += zb(Rc, Oc.key); Qc += Ab(Rc, Oc.key); } Ic += 1.25 * Pc + 1.5 * Qc; });
Ic *= ba.notional;
var Jc = _.barras.filter(function (Oc) { return (Oc.papel === "diagonal" || Oc.papel === "diagonalTransv") && Oc.nivel === Hc; });
if (!Jc.length) continue;
var Kc = 0; Jc.forEach(function (Oc) { var Pc = Math.sqrt(Math.pow(Oc.b[0] - Oc.a[0], 2) + Math.pow(Oc.b[2] - Oc.a[2], 2)); Kc += Pc / Oc.L; });
var Lc = Math.max(0.2, Kc / Jc.length), Mc = Ic / Jc.length / Lc, Nc = Mc / q(ba.capGiratoriaKgf);
Jc.forEach(function (Oc) { Pb(Fc, Oc.id, Nc); });
_.conexoes.forEach(function (Oc) { if (Oc.tipo === "giratoria" && j(Oc.barras).some(function (Pc) { var Qc = Ca[Pc]; return Qc && Qc.nivel === Hc && (Qc.papel === "diagonal" || Qc.papel === "diagonalTransv"); })) Pb(Fc, Oc.id, Nc); });
if (!Gc || Nc > Gc.u) Gc = { u: Nc, F: Mc, H: Ic, n: Jc.length, cos: Lc, nivel: Hc };
}
if (!Gc) { ka.push("Abraçadeira giratória: sem diagonais no modelo."); return; }
Fc.formula = "H = 0,003·ΣN_serviço do nível; F = H/(n diagonais·cos θ) ≤ 600 kgf";
Fc.valores = { H_kN: Gc.H, F_kN: Gc.F, F_kgf: p(Gc.F), cap_kgf: ba.capGiratoriaKgf, nDiag: Gc.n, nivel: Gc.nivel };
Fc.texto = "Nível " + Gc.nivel + ": H = 0,003 × ΣN = " + l(Gc.H, 3) + " kN repartido em " + Gc.n + " diagonal(is) (cos θ médio " + l(Gc.cos, 2) + ") → F = " + r(Gc.F) + " ≤ " + l(ba.capGiratoriaKgf, 0) + " kgf; uso " + l(Gc.u, 3) + ". O vento paralelo à fachada (atrito na tela) não entra.";
Fc.solicitante = r(Gc.F); Fc.resistente = l(ba.capGiratoriaKgf, 0) + " kgf"; Qb(Fc);
if (!(ba.ventoParaleloRT && ba.ventoParaleloJustificativa.replace(/\s/g, "").length >= 15)) ka.push("Vento paralelo à fachada (atrito na tela e cabeceira) nas diagonais: não calculado.");
})();
(function () {
var Fc = Ob("vento_paralelo", "vento_paralelo", "Vento paralelo à fachada (atrito na tela e cabeceiras) nas diagonais e giratórias", "NBR 6123:2023");
var Gc = ba.ventoParaleloRT && ba.ventoParaleloJustificativa.replace(/\s/g, "").length >= 15;
Fc.solicitante = "—"; Fc.resistente = "—";
if (Gc) {
Fc.fonte = "conferido pelo responsável técnico: " + ba.ventoParaleloJustificativa;
Fc.formula = "não calculado pelo sistema: conferido pelo responsável técnico";
Fc.texto = "O vento paralelo à fachada (atrito na tela e arrasto das cabeceiras) nas diagonais e giratórias NÃO é calculado pelo sistema; foi conferido pelo responsável técnico — justificativa: " + ba.ventoParaleloJustificativa;
Fc.confirmarRT.push("vento paralelo à fachada conferido pelo RT: " + ba.ventoParaleloJustificativa);
Pb(Fc, "fachada", 0, "ok");
} else {
Fc.formula = "não calculado: atrito na tela e arrasto das cabeceiras nas diagonais e abraçadeiras giratórias";
Fc.texto = "O vento paralelo à fachada (atrito na tela e arrasto das cabeceiras) não é calculado pelo sistema: o RT confere as diagonais e as abraçadeiras giratórias para esse caso.";
Fc.ressalvas.push("Vento paralelo à fachada (atrito na tela e cabeceiras) nas diagonais e giratórias: não calculado — o RT confere (NBR 6123:2023).");
}
Qb(Fc);
})();
var zc = _.bases, Ac = ga.reacoes;
zc.forEach(function (Fc) {
var Gc = Fc.poste, Hc = ub(Gc, 0), Ic = 0;
for (var Jc = 0; Jc <= za; Jc++) { Hc += zb(Jc, Gc); Ic += Ab(Jc, Gc); }
var Kc = Hc + Ic, Lc = 1.25 * Hc + 1.5 * Ic, Mc = Ea[Gc];
Ac.push({ base: Fc.id, poste: Gc, x: Mc ? Mc.x : null, z: Mc ? Mc.z : null, NG_kN: Hc, NQ_kN: Ic, servico_kN: Kc, servico_kgf: p(Kc), elu_kN: Lc, elu_kgf: p(Lc), rosca_m: Fc.rosca, tipo: Fc.tipo });
});
(function () {
var Fc = Ob("base", "base", "Base regulável: carga admissível pela altura da rosca", "R1 (apostila, secundária): tabela 8 cm 5 000 · 20 cm 3 800 · 25 cm 3 300 · 30 cm 2 800 · 35 cm 2 450 · 40 cm 2 100 kgf");
Fc.confirmarRT = ["tabela da base regulável do locador"];
var Gc = null;
Ac.forEach(function (Hc) {
if (Hc.tipo !== "regulavel") { Pb(Fc, Hc.base, null, "nao_verificado"); return; }
var Ic = u(Hc.rosca_m * 100);
if (Ic == null) { Pb(Fc, Hc.base, null, "nao_verificado"); Fc.ressalvas.push("Rosca de " + l(Hc.rosca_m * 100, 0) + " cm acima de 40 cm: fora da tabela, não verificada."); return; }
var Jc = Hc.servico_kgf / Ic; Pb(Fc, Hc.base, Jc);
if (!Gc || Jc > Gc.u) Gc = { u: Jc, N: Hc.servico_kgf, cap: Ic, rosca: Hc.rosca_m * 100, id: Hc.base };
});
if (Ac.some(function (Hc) { return Hc.tipo !== "regulavel"; })) ka.push("Base fixa ou rodízio: capacidade sem fonte no catálogo — não verificada.");
if (!Gc) { Qb(Fc); return; }
Fc.formula = "N de serviço (G + Q) ≤ carga admissível da base pela altura da rosca (interpolada na tabela)";
Fc.valores = { N_kgf: Gc.N, N_kN: q(Gc.N), cap_kgf: Gc.cap, rosca_cm: Gc.rosca, base: Gc.id };
Fc.texto = "Base " + Gc.id + ", rosca " + l(Gc.rosca, 1) + " cm → " + l(Gc.cap, 0) + " kgf; N de serviço = " + l(Gc.N, 0) + " kgf (" + l(q(Gc.N), 2) + " kN); uso " + l(Gc.u, 3) + ".";
Fc.solicitante = l(Gc.N, 0) + " kgf"; Fc.resistente = l(Gc.cap, 0) + " kgf";
Qb(Fc);
})();
var Bc = _.calcos.length > 0, Cc = {}; _.calcos.forEach(function (Fc) { Cc[Fc.base] = Fc; });
if (Bc) (function () {
var Fc = Ob("calco", "calco", "Calço de madeira sob a placa-base: compressão", "R1 (apostila, secundária): σadm 87 kgf/cm² sob a placa 120 × 120 mm (12 528 kgf)");
Fc.confirmarRT = ["espécie da madeira do calço", "não usar compensado"];
var Gc = ba.placaCm * ba.placaCm, Hc = ba.sigmaCalco * Gc, Ic = null;
Ac.forEach(function (Jc) { if (!Cc[Jc.base]) return; var Kc = Jc.servico_kgf / Hc; Pb(Fc, Cc[Jc.base].id, Kc); if (!Ic || Kc > Ic.u) Ic = { u: Kc, N: Jc.servico_kgf, id: Jc.base }; });
if (!Ic) return;
Fc.formula = "N de serviço ≤ σadm·A_placa = " + ba.sigmaCalco + " kgf/cm² × (" + ba.placaCm + " cm)²";
Fc.valores = { N_kgf: Ic.N, cap_kgf: Hc, area_cm2: Gc, sigmaAdm_kgfcm2: ba.sigmaCalco };
Fc.texto = "Base " + Ic.id + ": N = " + l(Ic.N, 0) + " kgf ≤ " + l(Hc, 0) + " kgf (" + ba.sigmaCalco + " × " + Gc + " cm²); uso " + l(Ic.u, 3) + ".";
Fc.solicitante = l(Ic.N, 0) + " kgf"; Fc.resistente = l(Hc, 0) + " kgf"; Qb(Fc);
})();
(function () {
var Fc = Ob("apoio", "apoio", "Apoio: pressão no solo sob o calço (ou a placa)", "Valor de sigmaSolo informado pelo RT (SEM FONTE no sistema); NBR 6494 4.5.1 (exemplar não licenciado)");
Fc.confirmarRT = ["tensão admissível do solo / capacidade da laje"];
if (String(ba.apoio).toLowerCase() === "laje") { ka.push("Apoio em laje: a laje não é verificada — o RT confere a capacidade (e o escoramento) para as reações das bases."); zc.forEach(function (Ic) { Pb(Fc, Ic.id, null, "nao_verificado"); }); Fc.ressalvas.push("Apoio em laje: não verificado."); Qb(Fc); return; }
var Gc = ba.sigmaSolo != null && ba.sigmaSolo > 0 && ba.sigmaSoloConfirmado, Hc = null;
Ac.forEach(function (Ic) {
var Jc = Cc[Ic.base], Kc = Jc ? Jc.L * Jc.larg : ba.placaCm * ba.placaCm / 1e4, Lc = Ic.servico_kN / Kc;
var Mc = ba.sigmaSolo != null && ba.sigmaSolo > 0 ? Lc / ba.sigmaSolo : null, Nc = Mc == null ? "nao_verificado" : (Gc ? v(Mc) : (Mc > 1.0 + 1e-9 ? "falha" : "nao_verificado"));
Pb(Fc, Jc ? Jc.id : Ic.base, Mc, Nc); Pb(Fc, Ic.base, Mc, Nc);
if (!Hc || (Mc != null && (Hc.u == null || Mc > Hc.u)) || (Hc.u == null && Lc > Hc.sig)) Hc = { u: Mc, sig: Lc, area: Kc, N: Ic.servico_kN, id: Ic.base, calco: !!Jc };
});
if (!Hc) return;
Fc.formula = "σ_solo = N de serviço / área do calço ≤ sigmaSolo";
Fc.valores = { sigma_kPa: Hc.sig, area_m2: Hc.area, N_kN: Hc.N, sigmaSolo_kPa: ba.sigmaSolo, confirmado: Gc };
Fc.texto = "Base " + Hc.id + ": N = " + l(Hc.N, 2) + " kN sobre " + l(Hc.area, 4) + " m² (" + (Hc.calco ? "calço de pranchão" : "só a placa-base") + ") → σ = " + l(Hc.sig, 1) + " kPa" + (ba.sigmaSolo != null ? " contra sigmaSolo = " + l(ba.sigmaSolo, 0) + " kPa (uso " + l(Hc.u, 3) + ")" : "") + ".";
Fc.solicitante = l(Hc.sig, 1) + " kPa"; Fc.resistente = ba.sigmaSolo != null ? l(ba.sigmaSolo, 0) + " kPa" + (Gc ? "" : " (NÃO confirmado)") : "sigmaSolo não informado";
if (!Gc) { Fc.ressalvas.push(ba.sigmaSolo == null ? "Tensão admissível do solo não informada: apoio NÃO verificado (o RT informa e confirma sigmaSolo)." : "Tensão admissível do solo informada mas NÃO confirmada pelo RT: apoio não verificado."); ka.push("Apoio no solo: tensão admissível não " + (ba.sigmaSolo == null ? "informada" : "confirmada") + " — σ calculada = " + l(Hc.sig, 1) + " kPa; o RT informa sigmaSolo e confirma (sigmaSoloConfirmado)."); }
Qb(Fc);
if (!Gc) Fc.estado = Fc.uso != null && Fc.uso > 1.0 + 1e-9 ? "falha" : "nao_verificado";
})();
var Dc = Ob("long_horizontal", "long_horizontal", "Longitudinal em flexão horizontal pelo vento, entre as estações-apoio", "NBR 6123:2023 (vento) + NBR 8681 (2 combinações) + NBR 8800 5.4 (G.2.3); carga = reação das molas do montante (viga vertical contínua); soma VETORIAL das flexões vertical e horizontal do tubo circular");
var Ec = Ob("ancoragem", "ancoragem", "Ancoragem: força do vento por ponto de amarração (serviço)", "NBR 6123:2023 (vento: S1, S2(z), S3, V0); capAncoragem: HSA Irlanda (referência, não é norma BR) comparada com a força de SERVIÇO; cf/ca: SEM FONTE BR");
(function () {
var Fc = Dc, Gc = Ec;
Fc.confirmarRT = ["cfTela / caTubo", "luva = rótula", "rigidez do pórtico transversal", "categoria e sombreamento da tela"];
Gc.confirmarRT = ["capAncoragem (6,25 kN, HSA)", "cfTela / caTubo", "categoria e sombreamento da tela", "teste de arrancamento em campo: 1,5 × (≥ 3 e ≥ 5 %)"];
if (!_.ancoragens.length) { ka.push("Ancoragem: o andaime não tem ancoragens (ver Estabilidade sem ancoragem)."); Nb.splice(Nb.indexOf(Fc), 1); Nb.splice(Nb.indexOf(Gc), 1); return; }
if (!Wa.ok) {
Gc.texto = Wa.motivo; Gc.ressalvas.push(Wa.motivo); Gc.solicitante = "—"; Gc.resistente = r(ba.capAncoragem); _.ancoragens.forEach(function (Uc) { Pb(Gc, Uc.barra, null, "nao_verificado"); });
Fc.texto = Wa.motivo; Fc.ressalvas.push(Wa.motivo); Fc.solicitante = "—"; Fc.resistente = "—"; Pb(Fc, "fiadas", null, "nao_verificado");
ka.push("Ancoragem e longitudinal sob vento: " + Wa.motivo); Qb(Gc); Qb(Fc); Gc.estado = "nao_verificado"; Fc.estado = "nao_verificado"; return;
}
var Hc = {}, Ic = {}, Jc = 0;
function Kc(Uc, Vc, Wc) { Uc[Vc] = (Uc[Vc] || 0) + Wc; }
Da.forEach(function (Uc) {
var Vc = hc[Uc.key], Wc = Rb[Uc.key]; if (!Vc || Wc == null) return;
if (Vc.inst) { Kc(Ic, "inst", 1); return; }
var Xc = Vc.res[0];
Vc.rig.forEach(function (Yc, Zc) { if (Zc === 0) return; var _c = Vc.nos.filter(function ($c) { return Math.abs($c.y - Yc) < 1e-6 && $c.tipoV === "rigido"; })[0]; if (_c) Kc(Ic, Wc + "|" + _c.j, Xc.R[Zc]); });
Vc.mol.forEach(function (Yc, Zc) {
var _c = Vc.nos.filter(function ($c) { return Math.abs($c.y - Yc.x) < 1e-6 && $c.tipoV === "mola"; })[0]; if (!_c) return;
Kc(Hc, Wc + "|" + _c.j, Xc.Rm[Zc]);
});
});
var Lc = !!Ic.inst;
ga.ventoModelo.portico = Jc;
var Mc = null, Nc = {}, Oc = {};
var Pc = [];
for (var Qc = 1; Qc <= za; Qc++) Pc.push(Qc);
if (Tb) Pc.push("T");
Pc.forEach(function (Uc) {
["e", "i"].forEach(function (Vc) {
Hb(Uc === "T" ? "travaTopo" : "travessa", function (Wc) { return (Uc === "T" ? Wc.nivel === za : Wc.nivel === Uc) && Wc.linha === Vc; }).forEach(function (Wc) {
if (Wc.postes.length < 1) return;
var Xc = [], Yc = [], Zc = [], _c = Wc.postes.length;
Wc.postes.forEach(function (fd) {
var gd = Rb[fd.key]; if (gd == null) return;
var hd = (Hc[gd + "|" + Uc] || 0) / 2; if (hd !== 0) Xc.push({ x: fd.t, P: hd });
if (ac(gd, Uc)) { Yc.push(fd.t); Zc.push({ e: gd, t: fd.t, ancorada: !!Sb[gd + "|" + Uc] }); }
});
var $c = {}; Rc().forEach(function (fd) { fd.postes.forEach(function (gd) { $c[gd.key] = ($c[gd.key] || 0) + 1; }); });
Wc.postes.forEach(function (fd, gd) { if ((gd === 0 || gd === _c - 1) && $c[fd.key] > 1 && Yc.indexOf(fd.t) < 0) Yc.push(fd.t); });
Yc.sort(function (fd, gd) { return fd - gd; });
if (!Xc.length) return;
if (Yc.length < 2) { Wc.barras.forEach(function (fd) { Pb(Fc, fd.id, 99, "falha"); }); if (!Mc || 99 > Mc.u) Mc = { u: 99, instavel: true, nivel: Uc, linha: Vc }; return; }
var ad = { x0: Wc.tmin, x1: Wc.tmax, apoios: Yc, rotulas: ba.luvaRigida ? [] : Wc.luvas, EI: sa, h: 0.2 };
var bd = D(ad, [{ pts: Xc }])[0], cd = 0; for (var dd = 0; dd < bd.M.length; dd++) cd = Math.max(cd, Math.abs(bd.M[dd]));
if (bd.instavel) { Wc.barras.forEach(function (fd) { Pb(Fc, fd.id, 99, "falha"); }); if (!Mc || 99 > Mc.u) Mc = { u: 99, instavel: true, mecanismo: true, nivel: Uc, linha: Vc }; return; }
var ed = null;
tc.forEach(function (fd) {
var gd = Jb.filter(function (jd) { return jd.corrida === Wc.corrida; }).reduce(function (jd, kd) { return Math.max(jd, Lb(kd, fd.gG, fd.gQ)); }, 0);
var hd = fd.gW * cd, id = Math.sqrt(hd * hd + gd * gd) / qa;
if (!ed || id > ed.u) ed = { u: id, cb: fd.n, Mh: hd, Mv: gd };
});
Wc.barras.forEach(function (fd) { Pb(Fc, fd.id, ed.u); });
if (!Mc || ed.u > Mc.u) Mc = { u: ed.u, cb: ed.cb, Mh: ed.Mh, Mv: ed.Mv, nivel: Uc, linha: Vc, nApoios: Yc.length, vao: (function () { var fd = 0; for (var gd = 0; gd + 1 < Yc.length; gd++) fd = Math.max(fd, Yc[gd + 1] - Yc[gd]); return fd; })() };
bd.R.forEach(function (fd, gd) { var hd = Zc.filter(function (id) { return Math.abs(id.t - Yc[gd]) < 1e-6; })[0]; if (hd && hd.ancorada) Kc(Nc, hd.e + "|" + Uc, fd); });
});
});
});
function Rc() { return Jb.filter(function (Uc) { return Uc.postes; }); }
var Sc = null; ga.forcasAncoragem = [];
_.ancoragens.forEach(function (Uc) {
var Vc = Uc.estacao + "|" + (Uc.topo ? "T" : Uc.nivel), Wc = (Ic[Vc] || 0) + (Nc[Vc] || 0), Xc = Wc / ba.capAncoragem;
ga.forcasAncoragem.push({ id: Uc.id, nivel: Uc.nivel, topo: !!Uc.topo, y: Uc.y, estacao: Uc.estacao, F_kN: Wc, F_kgf: Wc * 101.9716, uso: Xc });
Pb(Gc, Uc.barra, Lc ? 99 : Xc, Lc ? "falha" : undefined);
if (!Sc || Xc > Sc.u) Sc = { u: Xc, F: Wc, Fdir: Ic[Vc] || 0, Fviga: Nc[Vc] || 0, id: Uc.id, nivel: Uc.nivel, topo: !!Uc.topo };
});
var Tc = Ha ? xa.alturaPiso + 2.0 : Ga;
if (Sc) {
Gc.formula = "F = reação direta do montante (viga vertical sobre as ancoragens) + reação das longitudinais entre estações-apoio — de SERVIÇO (sem γ) — ≤ capAncoragem; q(z) = 0,613·(V0·S1·S2(z)·S3)²";
Gc.valores = { V0: Wa.V0, S1: Wa.S1, S3: Wa.S3, categoria: Wa.categoria, q_topo_kNm2: ab(Tc), F_kN: Sc.F, F_direta_kN: Sc.Fdir, F_viga_kN: Sc.Fviga, capAncoragem_kN: ba.capAncoragem, ancoragem: Sc.id, cfTela: Va };
Gc.texto = "V0 = " + l(Wa.V0, 0) + " m/s (" + Wa.fonteV0 + "); categoria " + Wa.categoria + (ba.categoria == null ? " (NÃO informada: pior caso)" : "") + ", classe A, S1 = " + l(Wa.S1, 2) + ", S3 = " + l(Wa.S3, 2) + (ba.temporaria ? " (temporária, grupo 5)" : "") + ", tela cf = " + l(Va, 2) + (ba.telaSombreamento == null ? " (sombreamento não informado: 0,75)" : "") + ", S2 por faixa de altura (q no topo = " + l(ab(Tc), 3) + " kN/m²). Ancoragem " + Sc.id + (Sc.topo ? " (topo)" : " (nível " + Sc.nivel + ")") + ": força de serviço F = " + r(Sc.F) + " (direta do montante " + l(Sc.Fdir, 2) + " kN + reação das longitudinais " + l(Sc.Fviga, 2) + " kN) ≤ " + l(ba.capAncoragem, 2) + " kN; uso " + l(Sc.u, 3) + ".";
Gc.solicitante = r(Sc.F); Gc.resistente = r(ba.capAncoragem);
Qb(Gc);
}
if (Mc) {
Fc.formula = "carga = reação das molas do montante repartida entre as longitudinais da fiada; viga contínua entre as estações-apoio (rótula nas luvas); uso = √((γW·Mh)² + Mv²)/MRd (soma vetorial), pior das 2 combinações";
Fc.valores = { Mh_kNm: Mc.Mh || 0, Mv_kNm: Mc.Mv || 0, MRd_kNm: qa, vaoEntreAncoragens_m: Mc.vao || null, nivel: Mc.nivel, parcelaParaBase_kN: Jc };
Fc.texto = Mc.instavel ? "Fiada do nível " + Mc.nivel + ": " + (Mc.mecanismo ? "a luva como rótula entre as estações-apoio forma um MECANISMO (três articulações em linha): o vento não tem caminho até a estrutura — feche a malha de ancoragem ou informe a capacidade da luva (RT)." : "menos de duas estações-apoio seguram a longitudinal — o vento não tem caminho até a estrutura.") :
"Fiada do nível " + Mc.nivel + " (linha " + Mc.linha + "), vão máximo entre estações-apoio " + l(Mc.vao, 2) + " m, combinação «" + Mc.cb + "»: Mh = " + l(Mc.Mh, 3) + " kN·m e Mv = " + l(Mc.Mv, 3) + " kN·m somados em vetor = " + l(Math.sqrt(Mc.Mh * Mc.Mh + Mc.Mv * Mc.Mv), 3) + " kN·m contra MRd = " + l(qa, 3) + " kN·m → uso " + l(Mc.u, 2) + ".";
Fc.solicitante = "√(Mh² + Mv²) = " + l(Math.sqrt((Mc.Mh || 0) * (Mc.Mh || 0) + (Mc.Mv || 0) * (Mc.Mv || 0)), 3) + " kN·m"; Fc.resistente = "MRd = " + l(qa, 3) + " kN·m";
Qb(Fc);
if (Jc > 1e-6) Fc.ressalvas.push("Parcela do vento que vai para o pórtico transversal e daí para a base: " + l(Jc, 2) + " kN (o deslizamento da base não é verificado — listado em não verificado).");
}
if (Jc > 1e-6) ka.push("Deslizamento da base sob o vento: " + l(Jc, 2) + " kN passam pelo pórtico transversal até a base e a fricção do apoio não tem fonte — não verificado.");
})();
if (Ja) (function () {
var Fc = Ga, Gc = !!xa.fechado, Hc, Ic, Jc = 1, Kc = "";
if (Gc) {
var Lc = null, Mc = 0;
for (var Nc = 0; Nc < 180; Nc += 1) {
var Oc = Math.cos(Nc * Math.PI / 180), Pc = Math.sin(Nc * Math.PI / 180), Qc = Infinity, Rc = -Infinity;
Da.forEach(function (ed) { var fd = ed.x * Oc + ed.z * Pc; Qc = Math.min(Qc, fd); Rc = Math.max(Rc, fd); });
if (Lc == null || Rc - Qc < Lc) { Lc = Rc - Qc; Mc = Nc; }
}
var Sc = Math.cos((Mc + 90) * Math.PI / 180), Tc = Math.sin((Mc + 90) * Math.PI / 180), Uc = Infinity, Vc = -Infinity;
Da.forEach(function (ed) { var fd = ed.x * Sc + ed.z * Tc; Uc = Math.min(Uc, fd); Vc = Math.max(Vc, fd); });
Hc = Lc; Ic = Vc - Uc; Kc = "anel fechado: base = menor largura do fecho dos montantes (" + l(Hc, 2) + " m), face = " + l(Ic, 2) + " m";
la.push("Anel sem ancoragem: o RT confirma — tratado como corpo rígido, sem contraventamento em planta calculado."); ga.avisos.push("Anel sem ancoragem: o RT confirma a estabilidade (a face a barlavento depende das longitudinais em flexão horizontal).");
} else {
Hc = Aa; var Wc = 0, Xc = 0; _.trechos.forEach(function (ed) { Wc += ed.L; Xc = Math.max(Xc, ed.L); });
Ic = Xc; Jc = Wc > 0 ? Xc / Wc : 1; Kc = "andaime aberto: base = largura do próprio andaime (" + l(Aa, 2) + " m, da linha interna à externa); face = trecho de " + l(Xc, 2) + " m";
}
var Yc = Ob("estab_nr18", "estabilidade", "Estabilidade sem ancoragem — altura ≤ 4 × menor base (NR-18 18.12.3)", "NR-18 18.12.3 (REGRA)");
Yc.formula = "H/b ≤ 4"; Yc.valores = { H_m: Fc, b_m: Hc, razao: Fc / Hc }; Yc.texto = "H = " + l(Fc, 2) + " m; " + Kc + " → H/b = " + l(Fc / Hc, 2) + " ≤ 4,00; uso " + l(Fc / Hc / 4, 3) + ".";
Yc.solicitante = "H/b = " + l(Fc / Hc, 2); Yc.resistente = "4,00"; Pb(Yc, "andaime", Fc / Hc / 4); Qb(Yc);
var Zc = Ob("tombamento", "estabilidade", "Tombamento sem ancoragem (ELU2)", "NBR 6123:2023 (S2 por faixa de altura) e NBR 8681 (ELU2 = 1,0·G + 1,4·W)");
Zc.confirmarRT = ["cfTela / caTubo", "S3"];
var _c = xa.pesoTotal * n / 1000 * Jc;
if (Wa.ok) {
var $c = bb(0, Math.max(Fc, Pa)), ad = 1.4 * Ic * $c.m, bd = 1.0 * _c * Hc / 2, cd = ad / bd, dd = Ic * $c.f;
Zc.formula = "Mtomb = 1,4·L_face·Σ q(z)·cf(y)·Δy·y (faixas de 0,25 m) ≤ Mest = 1,0·G·b/2";
Zc.valores = { Fw_kN: dd, Mtomb_kNm: ad, Mest_kNm: bd, G_kN: _c, b_m: Hc, H_m: Fc, Lface_m: Ic, bracoResultante_m: dd > 0 ? $c.m / $c.f : 0 };
Zc.texto = "Vento por faixas de altura: Fw = " + l(dd, 2) + " kN, resultante a " + l(dd > 0 ? $c.m / $c.f : 0, 2) + " m do chão (não a H/2 = " + l(Fc / 2, 2) + " m); Mtomb = 1,4·" + l(Ic * $c.m, 2) + " = " + l(ad, 2) + " kN·m ≤ Mest = 1,0·" + l(_c, 2) + "·" + l(Hc / 2, 3) + " = " + l(bd, 2) + " kN·m; uso " + l(cd, 3) + " (" + Kc + ").";
Zc.solicitante = l(ad, 2) + " kN·m"; Zc.resistente = l(bd, 2) + " kN·m"; Pb(Zc, "andaime", cd); Qb(Zc);
if (Gc) Zc.ressalvas.push("Anel sem ancoragem: o RT confirma.");
} else { Zc.texto = Wa.motivo; Zc.ressalvas.push(Wa.motivo); Zc.solicitante = "—"; Zc.resistente = "—"; Pb(Zc, "andaime", null, "nao_verificado"); Qb(Zc); ka.push("Tombamento sem ancoragem: " + Wa.motivo); }
})();
ka.push("Rodapé de madeira (22 kgf/m): NBR 7190:2022 sem texto na biblioteca — não verificado; vão máximo do catálogo.");
ka.push("Varredor, diagonais (esforço de contraventamento), tubos de amarração: sem esforço calculado além da força nocional da giratória.");
ka.push("Luva (emenda) da longitudinal e do montante: tratada como rótula na longitudinal; capacidade à flexão da luva sem fonte (informar capLuva para verificar).");
ka.push("Impacto, queda de material e empuxo horizontal de pessoas: fora do escopo.");
ka.push("Material armazenado sobre o andaime durante a tempestade: não considerado (Q = 0 na combinação do vento) — não deixar material sobre o andaime fora do horário de trabalho.");
if (!Ha) ga.avisos.push("Andaime sem tela de fachada (tela = false): a NR-18 18.12.15 manda tela da 1ª plataforma até 2 m acima da última — o RT justifica; o vento usa a faixa cheia do guarda-corpo (18.9.4.2 d).");
if (!_.par || _.par.ancoragem === "nenhuma") la.push("Andaime sem ancoragem: valem a estabilidade e o tombamento do item correspondente.");
ga.verificacoes = Nb.filter(function (Fc) { return Fc.pecas.length || (Fc.valores && Object.keys(Fc.valores).length) || Fc.texto; });
ga.parametrosInvalidos.forEach(function (Fc) {
ga.verificacoes.forEach(function (Gc) {
if (Fc.tipos.indexOf(Gc.tipo) < 0) return;
Gc.estado = "nao_verificado"; Gc.uso = null; Gc.ressalvas.push("Parâmetro «" + Fc.chave + "» inválido: " + Fc.motivo + ".");
Object.keys(Gc.porPeca).forEach(function (Hc) { Gc.porPeca[Hc].estado = "nao_verificado"; Gc.porPeca[Hc].uso = null; });
});
});
ga.ok = true;
if (!aa.semCorrigir) {
aa.cache = aa.cache || {};
ga.verificacoes.forEach(function (Fc) { if ((Fc.estado === "falha" || Fc.estado === "atencao") && Fc.uso != null && Fc.uso > 0.90 + 1e-9) Fc.corrigir = S(_, $, ba, Fc, aa.cache); });
}
ga.resumo = N(ga.verificacoes);
return ga;
}
function N(_) {
var $ = _.length, aa = _.filter(function (fa) { return fa.estado === "ok"; }).length, ba = _.filter(function (fa) { return fa.estado === "nao_verificado"; });
var ca = _.filter(function (fa) { return fa.estado === "atencao"; }), da = _.filter(function (fa) { return fa.estado === "falha"; });
var ea = "Passa em " + aa + " de " + $ + " verificações";
if (da.length) ea += "; falha em: " + da.map(function (fa) { return fa.titulo; }).join("; ");
if (ca.length) ea += "; atenção em: " + ca.map(function (fa) { return fa.titulo; }).join("; ");
if (ba.length) ea += "; não verificado: " + ba.map(function (fa) { return fa.titulo; }).join("; ");
return ea + ".";
}
var O = [2.4, 2.2, 2.0, 1.8, 1.5, 1.25, 1.0];
var P = [[4.0, 4.0], [3.0, 3.0], [3.0, 2.0], [2.0, 2.0], [2.0, 1.5], [1.5, 1.5], [1.0, 1.0]];
function Q(_, $) { return _.filter(function (aa) { return aa < $ - 1e-9; }); }
function R(_, $, aa) {
var ba = _.par, ca = [];
function da(fa, ga) { ca.push({ par: fa, texto: ga }); }
function ea() {
P.forEach(function (fa) { if (fa[0] * fa[1] < ba.ancH * ba.ancV - 1e-9) { var ga = {}; ga.ancH = fa[0]; ga.ancV = fa[1]; da(ga, "malha de ancoragem de " + l(ba.ancH, 1) + " × " + l(ba.ancV, 1) + " m para " + l(fa[0], 1) + " × " + l(fa[1], 1) + " m"); } });
Q([2.4, 2.0, 1.5, 1.25, 1.0], ba.vaoMax).forEach(function (fa) { var ga = {}; ga.vaoMax = fa; ga.ancH = Math.min(ba.ancH, fa); ga.ancV = Math.min(ba.ancV, 2.0); da(ga, "vão máximo de " + l(ba.vaoMax, 2) + " m para " + l(fa, 2) + " m e malha de ancoragem de " + l(ga.ancH, 1) + " × " + l(ga.ancV, 1) + " m"); });
}
if (aa.tipo === "montante_topo" || aa.tipo === "montante_guarda" || aa.tipo === "montante") {
if (ba.tela && !ba.ancTopo && ba.ancoragem === "tubo") da({ travaTopo: true, ancTopo: true }, "longitudinal, transversal e ancoragem no topo da tela (travaTopo + ancTopo)");
}
if (aa.tipo === "montante" || aa.tipo === "contencao") {
ea();
Q([1.5, 1.25, 1.0], ba.levanteMax).forEach(function (fa) { var ga = {}; ga.levanteMax = fa; da(ga, "levante máximo de " + l(ba.levanteMax, 2) + " m para " + l(fa, 2) + " m"); });
Q(O, ba.vaoMax).forEach(function (fa) { var ga = {}; ga.vaoMax = fa; da(ga, "vão máximo de " + l(ba.vaoMax, 2) + " m para " + l(fa, 2) + " m"); });
} else if (aa.tipo === "long_horizontal" || aa.tipo === "ancoragem" || aa.tipo === "montante_topo") {
ea();
} else if (aa.tipo === "travessa" || aa.tipo === "abracadeira") {
Q(O, ba.vaoMax).forEach(function (fa) { var ga = {}; ga.vaoMax = fa; da(ga, "vão máximo de " + l(ba.vaoMax, 2) + " m para " + l(fa, 2) + " m"); });
} else if (aa.tipo === "guarda") {
Q(O, ba.vaoMax).forEach(function (fa) { var ga = {}; ga.vaoMax = fa; da(ga, "vão máximo de " + l(ba.vaoMax, 2) + " m para " + l(fa, 2) + " m"); });
} else if (aa.tipo === "montante_guarda") {
if (!ba.posteGuarda) da({ posteGuarda: true }, "poste de guarda-corpo no meio de cada vão");
Q(O, ba.vaoMax).forEach(function (fa) { var ga = {}; ga.vaoMax = fa; if (!ba.posteGuarda) ga.posteGuarda = true; da(ga, "vão máximo de " + l(ba.vaoMax, 2) + " m para " + l(fa, 2) + " m" + (ga.posteGuarda ? " com poste de guarda-corpo" : "")); });
} else if (aa.tipo === "transversal") {
[3, 2, 1].forEach(function (fa) { if (fa < ba.nPranchas) { var ga = {}; ga.nPranchas = fa; da(ga, "plataforma com " + fa + " pranchão(ões) de largura (em vez de " + ba.nPranchas + ")"); } });
} else if (aa.tipo === "base") {
[0.08, 0.05, 0.0].forEach(function (fa) { if (fa < ba.roscaBase - 1e-9) { var ga = {}; ga.roscaBase = fa; da(ga, "rosca exposta da base de " + l(ba.roscaBase * 100, 0) + " cm para " + l(fa * 100, 0) + " cm"); } });
} else if (aa.tipo === "estabilidade") {
if (ba.ancoragem === "nenhuma") da({ ancoragem: "tubo" }, "ancorar o andaime na fachada (ancoragem por tubo)");
}
return ca;
}
function S(_, $, aa, ba, ca) {
if (_.sistema === "multidirecional") { var da = J(); return da && da.corrigir ? da.corrigir(_, $, aa, ba, ca, X) : []; }
var ea = c(), fa = [], ga = R(_, aa, ba), ha = null, ia = null;
for (var ja = 0; ja < ga.length && !ha; ja++) {
var ka = k(_.par); Object.keys(ga[ja].par).forEach(function (qa) { ka[qa] = ga[ja].par[qa]; });
var la = JSON.stringify(ka), ma = ca[la];
if (!ma) {
var na = null; try { na = ea.montar(ka); } catch (qa) { na = null; }
if (!na || !na.ok) { ca[la] = { ok: false, verificacoes: [] }; continue; }
ma = ca[la] = M(na, $, { semCorrigir: true });
}
var oa = null; ma.verificacoes.forEach(function (qa) { if (qa.tipo === ba.tipo) oa = oa && oa.uso != null && (qa.uso == null || qa.uso <= oa.uso) ? oa : qa; });
if (!oa || oa.uso == null) continue;
if (oa.uso <= 0.90 + 1e-9) ha = { cand: ga[ja], uso: oa.uso, resumo: ma.resumo };
else if (oa.uso <= 1.0 + 1e-9 && !ia) ia = { cand: ga[ja], uso: oa.uso, resumo: ma.resumo };
}
var pa = ha || ia;
if (pa) fa.push({ texto: "Alterar: " + pa.cand.texto + " — refeito, esta verificação passa (uso " + l(pa.uso, 3) + ")." + (pa.resumo ? " Resultado geral: " + pa.resumo : ""), par: pa.cand.par, calc: null, usoRefeito: pa.uso, refeito: true });
if (ba.tipo === "prancha" || ba.tipo === "prancha_pontual") fa.push({ texto: "O vão do pranchão é o intervalo entre transversais: reduzir a carga de serviço, trocar por pranchão de seção/espécie mais forte (informar σ e E) ou usar dois pranchões sobrepostos — decisão do RT.", par: null, calc: null });
if (ba.tipo === "apoio") fa.push({ texto: "Aumentar a área do calço (área necessária = N de serviço / sigmaSolo) ou melhorar o apoio — decisão do RT.", par: null, calc: null });
if (ba.tipo === "abracadeira") fa.push({ texto: "Colocar abraçadeira de segurança logo abaixo (dupla) ou reduzir o vão.", par: null, calc: null });
if (ba.tipo === "montante_topo") {
if (!pa) fa.push({ texto: "Nenhuma das alterações testadas (ancTopo, malha, vão) resolve o balanço: tela só até o travessão superior (sem balanço) ou reprojeto — decisão do RT.", par: null, calc: null });
}
if (ba.tipo === "montante_guarda") {
fa.push({ texto: "Escora / mão-francesa do montante na altura do guarda-corpo (ou montante duplo no último nível) — decisão do RT; o cálculo não modela.", par: null, calc: null });
fa.push({ texto: "Guarda-corpo ensaiado (laudo): só libera com o RT registrando o nº do laudo na aprovação (Aprovacao.registrarSolucao); o estado fica em atenção, nunca verde.", par: null, calc: { guardaLaudo: "<nº do laudo>" }, exigeLaudo: true });
}
if (!pa && ba.tipo !== "prancha" && ba.tipo !== "prancha_pontual" && ba.tipo !== "apoio" && ba.tipo !== "montante_topo" && ba.tipo !== "montante_guarda") fa.push({ texto: "Nenhum valor dos parâmetros testados resolve só por si: reduzir a carga de serviço (qServ) ou reprojetar com o RT.", par: null, calc: null });
if (!pa && aa.qServ > 0 && ba.uso != null && ba.uso > 1 && /^(montante|travessa|transversal|prancha|prancha_pontual|abracadeira|base|calco|apoio)$/.test(ba.tipo)) fa.push({ texto: "Alternativa: reduzir a carga de serviço qServ de " + l(aa.qServ, 2) + " para no máximo " + l(aa.qServ * 0.9 / ba.uso, 2) + " kN/m² (estimativa linear — refazer o cálculo).", par: null, calc: { qServ: Math.floor(aa.qServ * 0.9 / ba.uso * 100) / 100 } });
return fa;
}
function T(_, $) {
var aa = {};
if (!_ || !_.ok || !$ || !$.ok) return aa;
if (_.sistema === "multidirecional") { var ba = J(); if (ba && ba.simulacao) return ba.simulacao(_, $); }
var ca = {}; $.verificacoes.forEach(function (ga) { (ca[ga.tipo] = ca[ga.tipo] || []).push(ga); });
function da(ga, ha) {
var ia = ha.porPeca[ga]; if (!ia) return false;
var ja = aa[ga], ka = { estado: ia.estado, uso: ia.uso, verificacao: ha.id };
if (!ja || w[ka.estado] > w[ja.estado] || (ka.estado === ja.estado && (ka.uso || 0) > (ja.uso || 0))) aa[ga] = ka;
return true;
}
function ea(ga) { var ha = []; ga.forEach(function (ia) { j(ca[ia]).forEach(function (ja) { ha.push(ja); }); }); return ha; }
var fa = { montante: ["montante", "montante_topo", "montante_guarda", "contencao"], travessa: ["travessa", "long_horizontal"], transversal: ["transversal"], guarda: ["guarda"], intermediaria: ["guarda"], ancoragem: ["ancoragem"],
diagonal: ["giratoria"], diagonalTransv: ["giratoria"], travaTopo: [], transversalTopo: [], posteGuarda: ["poste_guarda"] };
_.barras.forEach(function (ga) {
var ha = false;
ea(fa[ga.papel] || []).forEach(function (ia) { if (da(ga.id, ia)) ha = true; });
if (!ha) aa[ga.id] = { estado: "nao_verificado", uso: null, verificacao: null };
});
_.conexoes.forEach(function (ga) {
var ha = false;
ea(["abracadeira", "giratoria"]).forEach(function (ia) { if (da(ga.id, ia)) ha = true; });
if (!ha) aa[ga.id] = { estado: "nao_verificado", uso: null, verificacao: null };
});
_.pranchas.forEach(function (ga) { var ha = false; ea(["prancha", "prancha_pontual"]).forEach(function (ia) { if (da(ga.id, ia)) ha = true; }); if (!ha) aa[ga.id] = { estado: "nao_verificado", uso: null, verificacao: null }; });
_.rodapes.forEach(function (ga) { aa[ga.id] = { estado: "nao_verificado", uso: null, verificacao: null }; });
_.bases.forEach(function (ga) { var ha = false; ea(["base", "apoio"]).forEach(function (ia) { if (da(ga.id, ia)) ha = true; }); if (!ha) aa[ga.id] = { estado: "nao_verificado", uso: null, verificacao: null }; });
_.calcos.forEach(function (ga) { var ha = false; ea(["calco", "apoio"]).forEach(function (ia) { if (da(ga.id, ia)) ha = true; }); if (!ha) aa[ga.id] = { estado: "nao_verificado", uso: null, verificacao: null }; });
return aa;
}
function U(_) {
var $ = 0, aa = 0, ba = 0;
_.verificacoes.forEach(function (ca) { if (ca.estado === "falha") { $++; var da = Math.min(ca.uso == null ? 99 : ca.uso, 99); aa += da - 1; ba = Math.max(ba, da); } });
return { n: $, soma: aa, maior: ba };
}
function V(_, $) { return _.n < $.n || (_.n === $.n && _.soma < $.soma - 1e-6); }
function W(_, $) {
$ = $ || {};
var aa = c(), ba = $.calc || {}, ca = $.maxIter || 8, da = {}, ea = [];
if (!aa) return { passou: false, erro: "módulo andaime.js indisponível", mudancas: [], falhas: [], pendencias: [] };
if (_ && _.sistema === "multidirecional") {
var fa = J(); if (fa && fa.montarInteligente) return fa.montarInteligente(_, $, X);
var ga = aa.normalizar(_), ha = null; try { ha = aa.montar(ga); } catch (Ga) { ha = null; }
if (!ha || !ha.ok) return { passou: false, erro: "o andaime não monta com estes parâmetros" + (ha && ha.erro ? ": " + ha.erro : ""), par: ga, mudancas: [], falhas: [], pendencias: [] };
var ia = M(ha, $.calc || {}, { semCorrigir: true });
return { faltam: [K], par: ga, parOriginal: k(ga), modelo: ha, calc: ia, mudancas: [], historico: [], iteracoes: 0, passou: false, falhas: [], atencao: [], pendenciasTexto: [K],
pendencias: [{ id: "multidirecional", titulo: "Cálculo do andaime multidirecional (etapa M3)", motivo: K }], maiorUso: 0, maiorUsoEm: null };
}
var ja = aa.normalizar(_ || {}), ka = k(ja);
function la(Ga) {
var Ha = JSON.stringify(Ga); if (da[Ha]) return da[Ha];
var Ia = null; try { Ia = aa.montar(Ga); } catch (Ka) { Ia = null; }
if (!Ia || !Ia.ok) return (da[Ha] = { ok: false });
var Ja = M(Ia, ba, { semCorrigir: true });
return (da[Ha] = { ok: true, m: Ia, c: Ja, sc: U(Ja) });
}
var ma = la(ja), na = [];
if (!ma.ok) return { passou: false, erro: "o andaime não monta com estes parâmetros", par: ja, mudancas: [], falhas: [], pendencias: [] };
na.push({ rotulo: "par de entrada", n: ma.sc.n, soma: ma.sc.soma });
function oa(Ga, Ha) { return Ga.verificacoes.filter(function (Ia) { return Ia.estado === "falha" && (!Ha || Ha.indexOf(Ia.tipo) >= 0); }); }
function pa(Ga, Ha) { var Ia = oa(Ga, Ha).sort(function (Ja, Ka) { return (Ka.uso || 0) - (Ja.uso || 0); }).slice(0, 3); return Ia.map(function (Ja) { return Ja.titulo + " (uso " + l(Math.min(Ja.uso == null ? 99 : Ja.uso, 99), 2) + ")"; }).join("; "); }
function qa(Ga, Ha, Ia, Ja) {
Object.keys(Ga).forEach(function (Ka) { if (JSON.stringify(Ga[Ka]) !== JSON.stringify(ja[Ka])) ea.push({ campo: Ka, de: ja[Ka], para: Ga[Ka], motivo: Ja + " — " + pa(Ha, Ia) }); });
ja = Ga;
}
function ra(Ga, Ha, Ia) {
var Ja = null, Ka = null;
for (var La = 0; La < Ga.length; La++) {
var Ma = k(ja); Object.keys(Ga[La]).forEach(function (Oa) { Ma[Oa] = Ga[La][Oa]; });
var Na = la(Ma); if (!Na.ok) continue;
if (!V(Na.sc, ma.sc) && !(Na.sc.n === ma.sc.n && oa(Na.c, Ha).length < oa(ma.c, Ha).length)) continue;
if (oa(Na.c, Ha).length === 0) { Ja = Ma; Ka = Na; break; }
if (!Ka || V(Na.sc, Ka.sc)) { Ja = Ma; Ka = Na; }
}
if (!Ja) return false;
qa(Ja, ma.c, Ha, Ia); ma = Ka; na.push({ rotulo: Ia, n: ma.sc.n, soma: ma.sc.soma }); return true;
}
var sa = ["montante_topo", "montante_guarda", "poste_guarda"], ta = ["ancoragem", "long_horizontal", "contencao", "montante", "montante_topo"];
var ua = [
function () {
if (!(ja.tela && ja.ancoragem === "tubo" && (!ja.ancTopo || !ja.travaTopo)) || !oa(ma.c, sa).length) return false;
return ra([{ travaTopo: true, ancTopo: true }], sa, "topo da tela contido (travaTopo + ancTopo)");
},
function () {
if (ja.posteGuarda || !oa(ma.c, ["montante_guarda", "montante_topo"]).length) return false;
return ra([{ posteGuarda: true }], ["montante_guarda", "montante_topo"], "poste de guarda-corpo no meio do vão");
},
function () {
if (ja.ancoragem !== "tubo" || !oa(ma.c, ta).length) return false;
var Ga = []; [5, 4, 3, 2.5, 2, 1.5, 1.25].forEach(function (Ha) { [ja.ancV, 3, 2, 1.5].forEach(function (Ia) {
if (Ha > 6 || Ia > 6 || Ha * Ia > 36 + 1e-9) return; if (Ha >= ja.ancH - 1e-9 && Ia >= ja.ancV - 1e-9) return;
var Ja = { ancH: Math.min(Ha, ja.ancH), ancV: Math.min(Ia, ja.ancV) }; if (!Ga.some(function (Ka) { return Ka.ancH === Ja.ancH && Ka.ancV === Ja.ancV; })) Ga.push(Ja); }); });
Ga.sort(function (Ha, Ia) { return Ia.ancH * Ia.ancV - Ha.ancH * Ha.ancV; });
return ra(Ga, ta, "malha de ancoragem (NBR 6494 4.5.2: ≤ 6 m e ≤ 36 m²)");
},
function () {
var Ga = []; for (var Ha = ja.vaoMax - 0.25; Ha >= 1.25 - 1e-9; Ha -= 0.25) { var Ia = { vaoMax: Math.round(Ha * 100) / 100 }; if (ja.ancH > Ha) Ia.ancH = Math.round(Ha * 100) / 100; Ga.push(Ia); }
if (!Ga.length || !oa(ma.c).length) return false;
return ra(Ga, null, "vão máximo menor");
},
function () {
var Ga = []; for (var Ha = ja.levanteMax - 0.25; Ha >= 1.5 - 1e-9; Ha -= 0.25) Ga.push({ levanteMax: Math.round(Ha * 100) / 100 });
if (!Ga.length || !oa(ma.c).length) return false;
return ra(Ga, null, "levante máximo menor");
},
function () {
var Ga = oa(ma.c, ["abracadeira"]); if (!Ga.length) return false;
var Ha = {}; ma.m.conexoes.forEach(function (Ja) { if (Ja.tipo === "fixa" && Ga[0].porPeca[Ja.id] && Ga[0].porPeca[Ja.id].estado === "falha") j(Ja.barras).forEach(function (Ka) { var La = ma.m.barras.filter(function (Ma) { return Ma.id === Ka; })[0]; if (La && La.papel === "montante" && La.poste) Ha[La.poste] = true; }); });
var Ia = Object.keys(Ha); if (!Ia.length) return false;
return ra([{ abracDupla: Ia.join(";") }], ["abracadeira"], "abraçadeira dupla de segurança nos nós que falham");
}
];
var va = 0;
while (va < ca && oa(ma.c).length) {
var wa = false;
for (var xa = 0; xa < ua.length && !wa; xa++) wa = ua[xa]();
if (!wa) break;
va++;
}
if (oa(ma.c).length && ja.ancoragem === "tubo" && va < ca) {
var ya = { vaoMax: Math.min(ja.vaoMax, 1.25), levanteMax: Math.min(ja.levanteMax, 1.5), ancH: Math.min(ja.ancH, 1.25), ancV: Math.min(ja.ancV, 1.5) };
if (ya.vaoMax !== ja.vaoMax || ya.levanteMax !== ja.levanteMax || ya.ancH !== ja.ancH || ya.ancV !== ja.ancV) {
var za = k(ja); Object.keys(ya).forEach(function (Ga) { za[Ga] = ya[Ga]; }); var Aa = la(za);
if (Aa.ok && U(Aa.c).maior < U(ma.c).maior - 1e-6) {
Object.keys(ya).forEach(function (Ga) { if (ya[Ga] !== ja[Ga]) ea.push({ campo: Ga, de: ja[Ga], para: ya[Ga], motivo: "densificação máxima do gerador (ancoragem a cada estação e a cada nível, vão 1,25 m, levante 1,50 m) — maior uso " + l(U(ma.c).maior, 2) + " → " + l(U(Aa.c).maior, 2) }); });
ja = za; ma = Aa; va++; na.push({ rotulo: "densificação máxima", n: ma.sc.n, soma: ma.sc.soma });
}
}
}
if (!oa(ma.c).length && ja.ancoragem === "tubo") {
var Ba = Math.min(6, ka.ancH), Ca = Math.min(6, ka.ancV);
["ancH", "ancV"].forEach(function (Ga) {
for (var Ha = 0; Ha < 30; Ha++) {
var Ia = ja[Ga], Ja = (Math.floor(Ia / 0.5 + 1e-9) + 1) * 0.5, Ka = Ga === "ancH" ? Ba : Ca;
if (Ja > Ka + 1e-9) {
if (Ia < Ka - 1e-9) Ja = Ka; else break;
}
var La = k(ja); La[Ga] = Ja; if (La.ancH * La.ancV > 36 + 1e-9 || La.ancH > 6 || La.ancV > 6) break;
var Ma = la(La); if (!Ma.ok || oa(Ma.c).length) break;
ea.push({ campo: Ga, de: ja[Ga], para: Ja, motivo: "malha mais aberta que ainda passa (nunca mais densa que a necessária) — maior uso " + l(U(Ma.c).maior > 0 ? U(Ma.c).maior : Ma.c.verificacoes.reduce(function (Na, Oa) { return Oa.uso != null && Oa.estado !== "nao_verificado" ? Math.max(Na, Math.min(Oa.uso, 99)) : Na; }, 0), 2) });
ja = La; ma = Ma; na.push({ rotulo: "malha mais aberta", n: ma.sc.n, soma: ma.sc.soma });
}
});
}
(function () {
var Ga = {}, Ha = [];
ea.forEach(function (Ia) { if (!Ga[Ia.campo]) { Ga[Ia.campo] = { campo: Ia.campo, de: Ia.de, para: Ia.para, motivo: Ia.motivo, passos: 1 }; Ha.push(Ia.campo); } else { Ga[Ia.campo].para = Ia.para; Ga[Ia.campo].passos++; } });
ea = Ha.map(function (Ia) { return Ga[Ia]; }).filter(function (Ia) { return JSON.stringify(Ia.de) !== JSON.stringify(Ia.para); });
})();
var Da = M(ma.m, ba);
var Ea = Da.verificacoes.filter(function (Ga) { return Ga.estado === "falha"; });
var Fa = Ea.map(function (Ga) {
var Ha = Ga.titulo + " (uso " + l(Math.min(Ga.uso == null ? 99 : Ga.uso, 99), 2) + ")";
if (Ga.tipo === "ancoragem" && Ga.valores && Ga.valores.F_kN != null) Ha = "ancoragem de capacidade maior que " + l(Ga.valores.F_kN, 2) + " kN (a adotada é " + l(Ga.valores.capAncoragem_kN, 2) + " kN) — informe a do chumbador (capAncoragem) ou reduza a área de tela";
else Ha += " — já no limite do gerador (vão 1,25 m, levante 1,50 m, ancoragem a cada estação e nível): exige reduzir a tela, mudar o sistema ou outro cálculo do RT";
return Ha;
});
return {
faltam: Fa, par: ja, parOriginal: ka, modelo: ma.m, calc: Da, mudancas: ea, historico: na, iteracoes: va, passou: Ea.length === 0,
falhas: Ea.map(function (Ga) { return { id: Ga.id, titulo: Ga.titulo, uso: Ga.uso, corrigir: Ga.corrigir }; }),
atencao: Da.verificacoes.filter(function (Ga) { return Ga.estado === "atencao"; }).map(function (Ga) { return { id: Ga.id, titulo: Ga.titulo, uso: Ga.uso }; }),
pendenciasTexto: (Da.pendencias || []).slice(),
pendencias: Da.verificacoes.filter(function (Ga) { return Ga.estado === "nao_verificado"; }).map(function (Ga) { return { id: Ga.id, titulo: Ga.titulo, motivo: (Ga.ressalvas && Ga.ressalvas[0]) || Ga.texto || "" }; }),
maiorUso: Da.verificacoes.reduce(function (Ga, Ha) { return Ha.uso != null && Ha.estado !== "nao_verificado" ? Math.max(Ga, Math.min(Ha.uso, 99)) : Ga; }, 0),
maiorUsoEm: (function () { var Ga = null; Da.verificacoes.forEach(function (Ha) { if (Ha.uso != null && Ha.estado !== "nao_verificado" && (!Ga || Ha.uso > Ga.uso)) Ga = Ha; }); return Ga ? Ga.id : null; })()
};
}
var X = { dep: b, AN: c, D88: d, SEC: e, PAC: f, num: i, arr: j, clone: k, brf: l, clamp: m, GRAV: n, KGF_POR_KN: o, kgf: p, kN: q, nkn: r,
PADRAO: s, normalizar: z, parametrosInvalidos: B, TABELA_BASE_KGF: t, capBase: u, estadoDe: v, ORDEM_ESTADO: w, piorEstado: x,
viga: D, ncrColuna: G, luFatorar: E, luResolver: F, resolverSistema: C, ventoDe: H, cfTelaDeFi: I, resumir: N, pontuar: U, melhor: V,
calcular: function (_, $, aa) { return M(_, $, aa); } };
var Y = {
_int: X,
versao: "E4.1", PADRAO: s, TABELA_BASE_KGF: t, capBase: u, estadoDe: v, normalizar: z, parametrosInvalidos: B,
viga: D, ncrColuna: G, calcular: M, simulacao: T, montarInteligente: W, KGF_POR_KN: o
};
try { var Z = c(); if (Z) Z.montarInteligente = W; } catch (_) { }
a.AndaimeCalc = Y;
if (typeof module !== "undefined" && module.exports) module.exports = Y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
