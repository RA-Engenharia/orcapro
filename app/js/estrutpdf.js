/*RA:c1c6fe8981f496644e10554748f178f9:5128362dce148100f1bef940c480ce91*/
(function (a) {
"use strict";
var b = 1;
var c = { "3.4": 0.071, "4.2": 0.109, "5": 0.154, "6": 0.222, "6.3": 0.245, "8": 0.395, "10": 0.617,
"12.5": 0.963, "16": 1.578, "20": 2.466, "22": 2.984, "25": 3.853, "32": 6.313, "40": 9.865 };
function d($) { return $ == null ? "" : String($); }
function e($) { return Array.isArray($) ? $ : []; }
function f($) { return Math.round($ * 100) / 100; }
function g($) { return Math.round($ * 1000) / 1000; }
function h($) { return d($).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, ""); }
function i($) { return h($).toUpperCase().replace(/[ÁÀÂÃ]/g, "A").replace(/[ÉÊ]/g, "E").replace(/[Í]/g, "I").replace(/[ÓÔÕ]/g, "O").replace(/[Ú]/g, "U").replace(/Ç/g, "C"); }
function j($) {
var aa = h($).replace(/\s/g, "");
if (!/^-?[\d.,]+$/.test(aa) || !/\d/.test(aa)) return null;
if (aa.indexOf(",") >= 0 && aa.indexOf(".") >= 0) aa = aa.replace(/\./g, "").replace(",", ".");
else if (aa.indexOf(",") >= 0) aa = aa.replace(",", ".");
var ba = parseFloat(aa);
return isFinite(ba) ? ba : null;
}
function k($) { var aa = Math.round($ * 10) / 10; return String(aa % 1 === 0 ? aa.toFixed(0) : aa); }
function l($) { var aa = k($); return c.hasOwnProperty(aa) ? c[aa] : null; }
function m($) { return $ != null && l($) != null; }
function n($) { return /^CA-?\s?\d{2}[A-Z]?$/i.test(h($)); }
function o($) { return h($).toUpperCase().replace(/[\s-]/g, "").replace(/^CA(\d{2})/, "CA-$1"); }
function p($) { return /^VAR\.?$/i.test(h($)); }
function q($) { return /^\d+$/.test(h($)); }
function r($, aa) {
return [$[0] * aa[0] + $[2] * aa[1], $[1] * aa[0] + $[3] * aa[1],
$[0] * aa[2] + $[2] * aa[3], $[1] * aa[2] + $[3] * aa[3],
$[0] * aa[4] + $[2] * aa[5] + $[4], $[1] * aa[4] + $[3] * aa[5] + $[5]];
}
function s($, aa, ba, ca) {
var da = [];
e($).forEach(function (ea) {
if (!ea || typeof ea.str !== "string" || !h(ea.str)) return;
var fa = r(aa || [1, 0, 0, -1, 0, ca || 0], ea.transform || [1, 0, 0, 1, 0, 0]);
var ga = Math.sqrt(fa[2] * fa[2] + fa[3] * fa[3]) || Math.abs(ea.height) || 1;
var ha = Math.sqrt(fa[0] * fa[0] + fa[1] * fa[1]) || 1;
var ia = fa[0] / ha, ja = fa[1] / ha, ka = fa[2] / ga, la = fa[3] / ga;
var ma = +ea.width || 0, na = fa[4], oa = fa[5];
var pa = [na, na + ia * ma, na + ka * ga, na + ia * ma + ka * ga];
var qa = [oa, oa + ja * ma, oa + la * ga, oa + ja * ma + la * ga];
var ra = Math.min.apply(null, pa), sa = Math.max.apply(null, pa), ta = Math.min.apply(null, qa), ua = Math.max.apply(null, qa);
da.push({ t: ea.str, x: f(ra), y: f(ta), w: f(sa - ra), h: f(ua - ta), s: f(ga), ang: Math.round(Math.atan2(ja, ia) * 180 / Math.PI), bx: f(na), by: f(oa) });
});
return { w: +ba || 0, h: +ca || 0, itens: da };
}
function t($) {
var aa = e($.itens).filter(function (oa) { return h(oa.t); });
var ba = aa.filter(function (oa) { return !oa.ang; }), ca = aa.filter(function (oa) { return oa.ang; });
ba = ba.slice().sort(function (oa, pa) { return (oa.by - pa.by) || (oa.x - pa.x); });
var da = [], ea = [];
for (var fa = 0; fa < ba.length; fa++) {
if (ea[fa]) continue;
var ga = { t: ba[fa].t, x: ba[fa].x, y: ba[fa].y, w: ba[fa].w, h: ba[fa].h, s: ba[fa].s, by: ba[fa].by, ang: 0 };
ea[fa] = true;
var ha = ba[fa].x + ba[fa].w, ia = true;
while (ia) {
ia = false;
for (var ja = fa + 1; ja < ba.length; ja++) {
if (ea[ja]) continue;
var ka = ba[ja];
if (Math.abs(ka.by - ga.by) > 0.35 * Math.max(ka.s, ga.s)) { if (ka.by - ga.by > ga.s) break; continue; }
var la = ka.x - ha;
if (la > -0.3 * ga.s && la < 0.65 * Math.max(ka.s, ga.s)) {
var ma = la > 0.15 * ga.s || la < -0.1 * ga.s || (/\d$/.test(ga.t) && /^\d/.test(ka.t));
ga.t += (ma ? " " : "") + ka.t;
var na = Math.max(ha, ka.x + ka.w);
ga.w = na - ga.x; ha = na;
ga.y = Math.min(ga.y, ka.y); ga.h = Math.max(ga.h, ka.y + ka.h - ga.y); ga.s = Math.max(ga.s, ka.s);
ea[ja] = true; ia = true;
}
}
}
ga.t = h(ga.t);
da.push(ga);
}
ca.forEach(function (oa) { da.push({ t: h(oa.t), x: oa.x, y: oa.y, w: oa.w, h: oa.h, s: oa.s, by: oa.by, ang: oa.ang }); });
return da;
}
function u($) { if (!$.length) return 0; var aa = $.slice().sort(function (ba, ca) { return ba - ca; }); return aa[Math.floor(aa.length / 2)]; }
var v = /(\d+)\s*(?:[xX×]\s*(\d+)\s*)?N\s?(\d+)\b\s*(?:[øØφΦ]\s*(\d+(?:[.,]\d+)?))?\s*(?:c\s*\/\s*(\d+(?:[.,]\d+)?))?\s*(?:C\s*=\s*(VAR|\d+(?:[.,]\d+)?))?/g;
function w($) {
var aa = [], ba, ca = d($);
v.lastIndex = 0;
while ((ba = v.exec(ca))) {
if (ba.index > 0 && /[\w.\/]/.test(ca.charAt(ba.index - 1))) continue;
var da = parseInt(ba[1], 10), ea = ba[2] ? parseInt(ba[2], 10) : 1;
var fa = ba[4] ? j(ba[4]) : null, ga = ba[5] ? j(ba[5]) : null;
var ha = ba[6] ? (p(ba[6]) ? "VAR" : j(ba[6])) : null;
aa.push({ n: parseInt(ba[3], 10), quant: da * ea, grupos: ea > 1 ? da : 1, diam: fa, espac: ga, comp: ha,
definitiva: fa != null && ha != null, texto: h(ba[0]) });
}
return aa;
}
function x($) { return e($.itens).map(function (aa) { return h(aa.t); }).filter(function (aa) { return aa; }); }
function y($, aa, ba) { for (var ca = ba || 0; ca < $.length; ca++) if (aa.test($[ca])) return ca; return -1; }
function z($, aa) {
var ba = aa + 1, ca = [];
while (ba < $.length && !n($[ba]) && !/^RESUMO/i.test(i($[ba]))) {
if (!/^(ACO|N|DIAM|QUANT|C\.?\s?UNIT|C\.?\s?TOTAL|\(MM\)|\(CM\)|\(M\)|\(KG\))$/i.test(i($[ba]))) ca.push($[ba]);
ba++;
}
var da = [], ea = "", fa = [];
while (ba < $.length) {
var ga = $[ba];
if (/^RESUMO|^PESO TOTAL|^VOLUME DE CONCRETO/i.test(i(ga))) break;
if (n(ga)) { ea = o(ga); ba++; continue; }
if (!q(ga)) { ba++; continue; }
var ha = $.slice(ba, ba + 5);
var ia = parseInt(ha[0], 10), ja = j(ha[1]), ka = q(ha[2]) ? parseInt(ha[2], 10) : null;
var la = p(ha[3]) ? "VAR" : j(ha[3]), ma = p(ha[4]) ? "VAR" : j(ha[4]);
if (!m(ja) || ka == null || la == null || ma == null) { fa.push(ha.join(" ")); ba++; continue; }
da.push({ aco: ea, n: ia, diam: ja, quant: ka, cUnit: la, cTotal: ma });
ba += 5;
}
return { cabecalho: ca, barras: da, fim: ba, naoLidas: fa };
}
function A($, aa, ba) { var ca = l($); if (ca == null || aa == null || ba == null) return false; var da = aa * ca * 1.10; return Math.abs(da - ba) <= Math.max(0.6, ba * 0.02); }
function B($, aa, ba) {
var ca = aa + 1, da = [];
while (ca < $.length && !/^PESO TOTAL|^VOLUME DE CONCRETO|^AREA DE FORMA/i.test(i($[ca]))) {
var ea = $[ca];
if (n(ea)) da.push({ aco: o(ea) });
else if (j(ea) != null && !/^\(/.test(ea)) da.push({ v: j(ea) });
ca++;
}
var fa = ca;
function ga() {
var qa = [], ra = "", sa = 0;
while (sa < da.length) {
if (da[sa].aco) { ra = da[sa].aco; sa++; continue; }
if (sa + 2 >= da.length || da[sa + 1].aco || da[sa + 2].aco) return null;
var ta = da[sa].v, ua = da[sa + 1].v, va = da[sa + 2].v;
if (!A(ta, ua, va)) return null;
qa.push({ aco: ra, diam: ta, m: ua, kg: va }); sa += 3;
}
return qa.length ? qa : null;
}
function ha() {
var qa = [], ra = [];
da.forEach(function (za) { if (za.aco) qa.push(za.aco); else ra.push(za.v); });
if (!ra.length || ra.length % 3) return null;
var sa = ra.length / 3, ta = [];
for (var ua = 0; ua < sa; ua++) {
var va = ra[ua], wa = ra[sa + ua], xa = ra[2 * sa + ua];
if (!A(va, wa, xa)) return null;
var ya = "";
e(ba).forEach(function (za) { if (!ya && Math.abs(za.diam - va) < 0.05) ya = za.aco; });
if (!ya && qa.length === 1) ya = qa[0];
ta.push({ aco: ya, diam: va, m: wa, kg: xa });
}
return ta;
}
var ia = ga(), ja = "linha";
if (!ia) { ia = ha(); ja = "coluna"; }
var ka = [], la = fa;
if (la < $.length && /^PESO TOTAL/i.test(i($[la]))) {
var ma = [];
la++;
while (la < $.length && !/^VOLUME DE CONCRETO|^AREA DE FORMA|^RELACAO|^TAMANHO PAPEL/i.test(i($[la])) && ma.length < 12) {
if (n($[la])) ma.push({ aco: o($[la]) });
else if (j($[la]) != null) ma.push({ v: j($[la]) });
else if (!/^\(KG\)$/i.test(i($[la]))) break;
la++;
}
var na = ma.filter(function (qa) { return qa.aco; }), oa = ma.filter(function (qa) { return !qa.aco; });
if (na.length === oa.length) {
var pa = ma.length > 1 && ma[0].aco && !ma[1].aco;
na.forEach(function (qa, ra) { ka.push({ aco: qa.aco, kg: pa ? ma[ra * 2 + 1].v : oa[ra].v }); });
}
}
return { itens: ia || [], ordem: ia ? ja : "", lido: !!ia, fim: fa, pesoTotal: ka };
}
function C($, aa) {
var ba = x($), ca = [], da = 0;
while (true) {
var ea = y(ba, /^RELA[CÇ][AÃ]O DO A[CÇ]O/i, da);
if (ea < 0) break;
var fa = z(ba, ea);
var ga = h(ba[ea] + " " + fa.cabecalho.filter(function (ma) { return /^[A-ZÇÃÁÉÍÓÚ ]+$/i.test(ma) && !/^\d/.test(ma); }).slice(0, 3).join(" "));
var ha = y(ba, /^RESUMO DO A[CÇ]O/i, fa.fim);
var ia = ha >= 0 ? B(ba, ha, fa.barras) : { itens: [], ordem: "", lido: false, fim: fa.fim, pesoTotal: [] };
ca.push({ pagina: aa, titulo: ga, cabecalho: fa.cabecalho, barras: fa.barras, naoLidas: fa.naoLidas,
resumo: ia.itens, resumoOrdem: ia.ordem, resumoLido: ia.lido, pesoTotal: ia.pesoTotal, concretoM3: null, concretoClasse: "", formaM2: null });
da = Math.max(ia.fim, ea + 1);
}
var ja = ba.join(" | ");
var ka = /Volume de concreto\s*(?:\(\s*([A-Z]-?\s?\d+)\s*\))?\s*=\s*([\d.,]+)\s*m/i.exec(ja);
var la = /[ÁA]rea de f[oô]rma\s*=\s*([\d.,]+)\s*m/i.exec(ja);
if (ca.length) {
if (ka) { ca[0].concretoM3 = j(ka[2]); ca[0].concretoClasse = h(ka[1] || "").replace(/\s/g, ""); }
if (la) ca[0].formaM2 = j(la[1]);
}
return ca;
}
function D($, aa) {
var ba = x($), ca = ba.join(" | ");
var da = /([A-Z0-9]+-[A-Z]{2,4}_[A-Z0-9]+_\d+_R\d+(?:\.V\d+)?)/.exec(ca);
var ea = y(ba, /^CONTE[ÚU]DO DA PRANCHA$/i, 0);
var fa = "", ga = y(ba, /^FOLHA$/i, 0);
if (ga >= 0) for (var ha = ga + 1; ha < Math.min(ba.length, ga + 25) && !fa; ha++) if (/^\d{1,3}\/\d{1,3}$/.test(ba[ha])) fa = ba[ha];
if (!fa) ba.forEach(function (la) { if (!fa && /^\d{2}\/\d{2}$/.test(la)) fa = la; });
var ia = /\b(\d{2}\/\d{2}\/\d{4})\b/.exec(ca);
var ja = /PAVIMENTO\s+(.+?)\s*\(\s*N[ÍI]VEL\s*(-?\d+(?:[.,]\d+)?)\s*\)/i.exec(ca);
var ka = /(?:^|[^A-Z0-9-])([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)+_R\d{2,3})(?![0-9])/.exec(ca);
return { pagina: aa, codigo: da ? da[1] : "", documento: ka ? ka[1] : "", folha: fa, data: ia ? ia[1] : "",
titulo: ea >= 0 && ba[ea + 1] ? ba[ea + 1] : "", pavimento: ja ? { nome: h(ja[1]).replace(/\s*\|\s*/g, " "), nivel: j(ja[2]) } : null };
}
function E($) {
var aa = e($).map(function (ia) { return t(ia).filter(function (ja) { return !ja.ang; }).map(function (ja) { return ja.t; }).join("\n"); }).join("\n");
function ba(ia, ja) { var ka = ia.exec(aa); return ka ? (ja ? ja(ka) : j(ka[1])) : null; }
var ca = [], da = {}, ea, fa = /Cobrimento d[oa]s?\s+([^=\n*;]+?)\s*=\s*([\d.,]+)\s*cm/gi;
while ((ea = fa.exec(aa))) {
var ga = h(ea[1]); var ha = i(ga);
if (da[ha]) continue; da[ha] = 1;
ca.push({ elemento: ga, cm: j(ea[2]), tipo: F(ga) });
}
return {
fckMPa: ba(/fck\s*[>≥]?=?\s*(\d+(?:[.,]\d+)?)\s*MPa/i),
relacaoAc: ba(/[áa]gua\s*\/\s*cimento[^≤<\d\n]*[≤<]=?\s*([\d.,]+)/i),
consumoMinKgM3: ba(/Consumo m[íi]nimo[^>\d\n]*>=?\s*(\d+)\s*kg/i),
classeAgressividade: ba(/agressividade ambiental\s*=\s*([^;*\n|]+?)(?:\s*\(|;|\*|\n|$)/i, function (ia) { return h(ia[1]); }),
agregadoMaxMm: ba(/(?:Tamanho|Dimens[ãa]o) m[áa]xim[oa] do agregado\s*=\s*(\d+)\s*mm/i),
tensaoAdmKgfCm2: ba(/TENS[ÃA]O ADM\.?\s*(?:DO\s*)?TERRENO\s*[>≥]?=?\s*([\d.,]+)\s*kg/i),
cotaAssentamentoM: ba(/COTA DE ASSENTAMENTO DAS SAPATAS\s*=\s*([\d.,]+)\s*m/i),
cargaPermanenteKgfM2: ba(/Carga Permanente\s*:\s*([\d.,]+)\s*kgf/i),
cargaAcidentalKgfM2: ba(/Carga Acidental\s*:\s*([\d.,]+)\s*kgf/i),
moduloSecanteKgfCm2: ba(/El[áa]sticidade secante\s*=\s*([\d.,]+)/i),
cobrimentos: ca
};
}
function F($) {
var aa = i($);
if (/SOLO/.test(aa) && /PILAR/.test(aa)) return "pilar-solo";
if (/SAPATA|BLOCO/.test(aa)) return "sapata";
if (/EQUIL|BALDRAME/.test(aa)) return "viga-baldrame";
if (/PILAR/.test(aa)) return "pilar";
if (/LAJE/.test(aa)) return "laje";
if (/VIGA/.test(aa)) return "viga";
return "outro";
}
function G($, aa) {
var ba = x($), ca = [];
for (var da = 0; da < ba.length; da++) {
if (!aa.test(ba[da])) continue;
var ea = ba[da].toUpperCase(), fa = da + 1, ga = null, ha = [];
if (fa < ba.length && /^\d+(?:[.,]\d+)?\s*[xX×]\s*\d+(?:[.,]\d+)?$/.test(ba[fa])) { ga = ba[fa].replace(/\s/g, "").toLowerCase().replace("×", "x"); fa++; }
while (fa < ba.length && /^[A-Za-zÀ-ú]+$/.test(ba[fa]) && !aa.test(ba[fa]) && ha.length < 1) { ha.push(ba[fa]); fa++; }
var ia = [];
while (fa < ba.length && j(ba[fa]) != null && !aa.test(ba[fa])) { ia.push(j(ba[fa])); fa++; }
var ja = fa < ba.length && /^(sim|n[ãa]o|-)$/i.test(ba[fa]) ? ba[fa] : "";
ca.push({ nome: ea, secao: ga, palavra: ha[0] || "", numeros: ia, extra: ja });
}
return ca;
}
function H($) { var aa = /^(\d+(?:[.,]\d+)?)x(\d+(?:[.,]\d+)?)$/.exec(d($)); return aa ? { b: j(aa[1]), h: j(aa[2]) } : { b: null, h: null }; }
function I($, aa) {
var ba = {}, ca = [], da = [];
$.forEach(function (ga, ha) {
var ia = aa[ha].pavimento;
G(ga, /^\s*P\d+[A-Z]?\s*$/i).forEach(function (ja) {
if (!ja.secao) return;
var ka = h(ja.nome), la = ba[ka] || (ba[ka] = { nome: ka, secao: ja.secao, b: H(ja.secao).b, h: H(ja.secao).h, x: null, y: null, niveis: [], fundacao: null, cargaMaxTf: null, cargaMinTf: null });
if (ja.numeros.length >= 17) {
var ma = ja.numeros;
la.x = ma[0]; la.y = ma[1]; la.cargaMaxTf = ma[2]; la.cargaMinTf = ma[3];
la.fundacao = { B: ma[12], H: ma[13], h0: ma[14], h1: ma[15], df: ma[16] };
} else if (ja.numeros.length === 2 && ia) {
if (la.niveis.indexOf(ja.numeros[1]) < 0) la.niveis.push(ja.numeros[1]);
}
});
if (!ia) return;
G(ga, /^\s*V[BE]?\d+[A-Z]?\s*$/i).forEach(function (ja) {
if (!ja.secao || ja.numeros.length !== 2) return;
var ka = H(ja.secao);
ca.push({ nome: h(ja.nome), pavimento: ia.nome, secao: ja.secao, b: ka.b, h: ka.h, elevacao: ja.numeros[0], nivel: ja.numeros[1], pagina: ha });
});
G(ga, /^\s*L\d+[A-Z]?\s*$/i).forEach(function (ja) {
if (!ja.palavra || ja.numeros.length < 3) return;
var ka = ja.numeros;
da.push({ nome: h(ja.nome), pavimento: ia.nome, tipo: ja.palavra, altura: ka[0], elevacao: ka[1], nivel: ka[2],
pesoProprioTfM2: ka.length > 3 ? ka[3] : null, adicionalTfM2: ka.length > 4 ? ka[4] : null, acidentalTfM2: ka.length > 5 ? ka[5] : null,
localizada: /^sim$/i.test(ja.extra), pagina: ha });
});
});
var ea = Object.keys(ba).map(function (ga) { ba[ga].niveis.sort(function (ha, ia) { return ha - ia; }); return ba[ga]; });
ea.sort(function (ga, ha) { return parseInt(ga.nome.slice(1), 10) - parseInt(ha.nome.slice(1), 10); });
function fa(ga) { var ha = {}; return ga.filter(function (ia) { var ja = ia.pavimento + "|" + ia.nome; if (ha[ja]) return false; ha[ja] = 1; return true; }); }
return { pilares: ea, vigas: fa(ca), lajes: fa(da) };
}
var J = /^(?:(?:VB|VE|BL|[PVLSB])\d+[A-Z]?)(?:\s*=\s*(?:(?:VB|VE|BL|[PVLSB])\d+[A-Z]?))*$/i;
function K($) { return h($).toUpperCase().split(/\s*=\s*/).filter(function (aa) { return aa; }); }
function L($, aa) {
var ba = $.w || 0;
aa.forEach(function (da) { if (/^ESPECIFICA[CÇ][OÕ]ES DOS MATERIAIS|^NOTAS GERAIS:?$/i.test(i(da.t)) && da.x > ($.w || 0) * 0.55) ba = Math.min(ba, da.x - 6); });
var ca = $.h || 0;
aa.forEach(function (da) { if (/^TAMANHO PAPEL/i.test(i(da.t))) ca = Math.min(ca, da.y - 4); });
return { x0: 0, y0: 0, x1: ba || $.w, y1: ca || $.h };
}
function M($, aa, ba) {
var ca = t($), da = u(ca.map(function (la) { return la.s; }));
var ea = L($, ca);
var fa = ca.filter(function (la) { return !la.ang && J.test(la.t) && la.s >= 1.4 * da; });
var ga = ca.filter(function (la) { return !la.ang && (/^RELA[CÇ][AÃ]O DO A[CÇ]O|^RESUMO DO A[CÇ]O|^VOLUME DE CONCRETO|^BITOLAS$|^LEGENDA$|^DETALHE\s/i.test(i(la.t)) || la.s >= 2.6 * da); });
var ha = 1.2 * da, ia = 1.5 * da, ja = [];
fa.forEach(function (la) {
var ma = Math.max(ea.x0, la.x - 2.5 * da), na = Math.max(ea.y0, la.y - ia), oa = ea.x1, pa = ea.y1;
fa.concat(ga).forEach(function (Ca) {
if (Ca === la) return;
var Da = Math.abs(Ca.y - la.y) < 8 * la.s;
if (Da && Ca.x > la.x + la.w) oa = Math.min(oa, Ca.x - ha);
});
fa.concat(ga).forEach(function (Ca) {
if (Ca === la) return;
if (Ca.y > la.y + 2 * la.h && Ca.x >= ma - 3 * da && Ca.x < oa) pa = Math.min(pa, Ca.y - ha);
});
var qa = ca.filter(function (Ca) { return Ca !== la && Ca.y >= la.y && Ca.y < pa && Ca.x >= ma - da && Ca.x < oa; })
.sort(function (Ca, Da) { return Ca.y - Da.y; });
var ra = la.y + la.h, sa = 8 * da;
for (var ta = 0; ta < qa.length; ta++) {
if (qa[ta].y - ra > sa) break;
ra = Math.max(ra, qa[ta].y + qa[ta].h);
}
pa = Math.min(pa, ra + ia);
var ua = (ma + oa) / 2;
ca.forEach(function (Ca) {
if (Ca.y >= na && Ca.y <= pa && Ca.x > ua && Ca.x < oa && /^(A[ÇC]O|CA-?\d{2}|DIAM|QUANT|C\.?\s?UNIT|C\.?\s?TOTAL)$/i.test(Ca.t)) oa = Math.min(oa, Ca.x - ha);
});
var va = ca.filter(function (Ca) { return Ca.y >= na && Ca.y <= pa && Ca.x >= ma && Ca.x < oa; });
var wa = la.x + la.w;
va.forEach(function (Ca) { wa = Math.max(wa, Ca.x + Ca.w); });
oa = Math.min(oa, wa + ia);
var xa = K(la.t);
var ya = [], za = [];
va.forEach(function (Ca) {
if (Ca.y > pa) return;
w(Ca.t).forEach(function (Da) { Da.x = f(Ca.x + Ca.w / 2); Da.y = f(Ca.y); ya.push(Da); });
if (Ca !== la && !Ca.ang && /^P\d+[A-Z]?$/i.test(Ca.t) && Ca.s < 1.4 * da) za.push({ nome: Ca.t.toUpperCase(), x: Ca.x, y: Ca.y });
});
za.sort(function (Ca, Da) { return Ca.x - Da.x; });
var Aa = [], Ba = null;
za.forEach(function (Ca) { if (Aa.indexOf(Ca.nome) < 0) Aa.push(Ca.nome); Ba = Ba == null ? Ca.y : Math.min(Ba, Ca.y); });
ja.push({ id: "p" + aa + "-" + xa.join("=") , pagina: aa, titulo: h(la.t), elementos: xa, multiplicidade: xa.length,
pavimento: ba && ba.pavimento ? ba.pavimento.nome : "", auto: true,
rect: [g(ma / $.w), g(na / $.h), g(oa / $.w), g(pa / $.h)], armacao: ya, apoios: Aa, apoiosY: Ba });
});
var ka = [];
ca.forEach(function (la) { if (la.x < ea.x1 && la.y < ea.y1) w(la.t).forEach(function (ma) { ma.x = f(la.x + la.w / 2); ma.y = f(la.y); ka.push(ma); }); });
ja.push({ id: "p" + aa + "-folha", pagina: aa, titulo: ba && ba.titulo ? ba.titulo : "Prancha " + (aa + 1), elementos: [], multiplicidade: 1,
pavimento: ba && ba.pavimento ? ba.pavimento.nome : "", auto: true, folha: true,
rect: [0, 0, g(ea.x1 / $.w), g(ea.y1 / $.h)], armacao: ka });
return ja;
}
function N($) {
var aa = i($);
if (/\bFORMA\b/.test(aa) && !/ARMA[CÇ]/.test(aa)) return "formas";
if (/SAPATA|BLOCO/.test(aa)) return "sapatas";
if (/LAJE/.test(aa) && !/VIGA/.test(aa)) return "lajes";
if (/VIGA/.test(aa)) return "vigas";
if (/PILAR/.test(aa)) return "pilares";
if (/LOCA[CÇ]/.test(aa)) return "locacao";
if (/F[OÔ]RMA/.test(aa)) return "formas";
return "";
}
function O($, aa) {
var ba = i($), ca = "";
aa.forEach(function (da) {
var ea = i(da.nome).split(/\s+/).filter(function (fa) { return fa.length > 3; });
if (ea.some(function (fa) { return ba.indexOf(fa) >= 0; }) && !ca) ca = da.nome;
});
return ca;
}
function P($, aa) {
aa = aa || {};
var ba = e($);
var ca = ba.map(function (la, ma) { return D(la, ma); });
var da = [], ea = {};
ca.forEach(function (la) { if (la.pavimento && !ea[la.pavimento.nome]) { ea[la.pavimento.nome] = 1; da.push({ nome: la.pavimento.nome, nivel: la.pavimento.nivel, pagina: la.pagina }); } });
ca.forEach(function (la) {
la.grupo = N(la.titulo);
if (!la.pavimento && la.grupo === "vigas") { var ma = O(la.titulo, da); if (ma) la.pavimentoArmacao = ma; }
});
var fa = [];
ba.forEach(function (la, ma) { C(la, ma).forEach(function (na) { na.grupo = ca[ma].grupo || N(na.titulo); na.pavimento = ca[ma].pavimentoArmacao || (ca[ma].pavimento ? ca[ma].pavimento.nome : ""); fa.push(na); }); });
var ga = [];
ba.forEach(function (la, ma) { M(la, ma, ca[ma]).forEach(function (na) { na.grupo = ca[ma].grupo; if (!na.pavimento && ca[ma].pavimentoArmacao) na.pavimento = ca[ma].pavimentoArmacao; ga.push(na); }); });
var ha = I(ba, ca);
var ia = E(ba);
var ja = "";
ca.forEach(function (la) { if (!ja && la.codigo) ja = la.codigo.replace(/_\d+_R/, "_R"); });
var ka = {
versao: b,
origem: { arquivo: d(aa.arquivo), paginas: ba.length, lidoEm: d(aa.agora), tamanhos: ba.map(function (la) { return [f(la.w), f(la.h)]; }) },
codigo: ja, data: (ca[0] || {}).data || "",
documento: (ca.filter(function (la) { return la.documento; })[0] || {}).documento || "",
folhas: ca, pavimentos: da,
especificacoes: ia,
pilares: ha.pilares, vigas: ha.vigas, lajes: ha.lajes,
tabelas: fa, vistas: ga
};
ka.conferencia = Q(ka);
return ka;
}
function Q($) {
var aa = [];
function ba(ha, ia, ja, ka, la, ma) { aa.push({ grupo: ha, item: ia, ok: ja, esperado: ka, lido: la, nota: ma || "" }); }
e($.tabelas).forEach(function (ha) {
var ia = ha.titulo + " (prancha " + (ha.pagina + 1) + ")";
if (!ha.barras.length) { ba(ia, "relação do aço", false, "linhas", 0, "nenhuma linha lida"); return; }
ha.barras.forEach(function (ma) {
if (ma.cUnit === "VAR" || ma.cTotal === "VAR") return;
var na = ma.quant * ma.cUnit;
if (Math.abs(na - ma.cTotal) > 1) ba(ia, "N" + ma.n + " quantidade × C.unit", false, na, ma.cTotal, "a linha não fecha");
});
if (ha.naoLidas.length) ba(ia, "linhas não lidas", false, 0, ha.naoLidas.length, ha.naoLidas.slice(0, 3).join(" · "));
if (!ha.resumoLido) { ba(ia, "resumo do aço", false, "lido", "não lido", "nenhuma das duas ordens fechou a conta do peso"); }
var ja = {};
ha.barras.forEach(function (ma) {
var na = ma.aco + "|" + k(ma.diam);
var oa = ja[na] || (ja[na] = { aco: ma.aco, diam: ma.diam, cm: 0, temVar: false });
if (ma.cTotal === "VAR") oa.temVar = true; else oa.cm += ma.cTotal;
});
Object.keys(ja).forEach(function (ma) {
var na = ja[ma];
var oa = e(ha.resumo).filter(function (qa) { return Math.abs(qa.diam - na.diam) < 0.05; })[0];
if (!oa) { if (ha.resumoLido) ba(ia, na.aco + " ø" + k(na.diam), false, "no resumo", "ausente"); return; }
if (na.temVar) { ba(ia, na.aco + " ø" + k(na.diam) + " (tem C=VAR)", true, "—", oa.m, "comprimento variável: vale o total do resumo"); return; }
var pa = na.cm / 100;
ba(ia, na.aco + " ø" + k(na.diam) + " m (relação × resumo)", Math.abs(pa - oa.m) <= Math.max(0.15, oa.m * 0.005), f(pa), oa.m);
});
e(ha.resumo).forEach(function (ma) {
var na = ma.m * (l(ma.diam) || 0) * 1.10;
ba(ia, "ø" + k(ma.diam) + " peso (m × massa × 1,10)", A(ma.diam, ma.m, ma.kg), f(na), ma.kg);
});
e(ha.pesoTotal).forEach(function (ma) {
var na = 0; e(ha.resumo).forEach(function (oa) { if (oa.aco === ma.aco) na += oa.kg; });
ba(ia, ma.aco + " peso total", Math.abs(na - ma.kg) <= 0.25, f(na), ma.kg);
});
var ka = e($.vistas).filter(function (ma) { return ma.pagina === ha.pagina && !ma.folha; });
if (!ka.length) ka = e($.vistas).filter(function (ma) { return ma.pagina === ha.pagina && ma.folha; });
var la = {};
ka.forEach(function (ma) {
e(ma.armacao).forEach(function (na) {
if (!na.definitiva) return;
la[na.n] = (la[na.n] || 0) + na.quant * (ma.multiplicidade || 1);
});
});
if (ka.length) {
ha.barras.forEach(function (ma) {
var na = la[ma.n] || 0;
ba(ia, "N" + ma.n + " ø" + k(ma.diam) + " detalhes × relação", na === ma.quant, ma.quant, na, na === ma.quant ? "" : "as chamadas dentro das vistas não somam a relação (vista cortada ou chamada fora do detalhe)");
});
}
});
var ca = e($.pilares).filter(function (ha) { return ha.fundacao && ha.fundacao.B; });
var da = e($.tabelas).filter(function (ha) { return ha.grupo === "sapatas"; })[0];
if (ca.length && da && (da.concretoM3 != null || da.formaM2 != null)) {
var ea = ca.every(function (ha) { return ha.fundacao.h0 === ha.fundacao.h1; });
if (ea) {
var fa = 0, ga = 0;
ca.forEach(function (ha) { var ia = ha.fundacao; fa += ia.B * ia.H * ia.h1 / 1e6; ga += 2 * (ia.B + ia.H) * ia.h0 / 1e4; });
if (da.concretoM3 != null) ba("Sapatas", "volume de concreto (B × H × h)", Math.abs(fa - da.concretoM3) <= Math.max(0.02, da.concretoM3 * 0.01), f(fa), da.concretoM3);
if (da.formaM2 != null) ba("Sapatas", "área de fôrma (perímetro × h0)", Math.abs(ga - da.formaM2) <= Math.max(0.05, da.formaM2 * 0.01), f(ga), da.formaM2);
} else ba("Sapatas", "volume de concreto", true, "—", da.concretoM3, "sapata com tronco de pirâmide (h0 ≠ h1): volume do projeto sem recálculo");
}
return aa;
}
function R($) {
var aa = 0, ba = 0;
e($).forEach(function (ca) { if (ca.ok) aa++; else ba++; });
return { ok: aa, falhas: ba, total: aa + ba };
}
var S = { sapatas: "Sapatas", vigas: "Vigas", lajes: "Lajes", pilares: "Pilares", locacao: "Locação", formas: "Fôrmas" };
function T($) {
var aa = {}, ba = [], ca = [], da = [];
e($.tabelas).forEach(function (ga) {
var ha = (S[ga.grupo] || ga.titulo) + (ga.pavimento && ga.grupo === "vigas" ? " — " + ga.pavimento : "");
var ia = 0;
e(ga.resumo).forEach(function (ja) {
var ka = ja.aco + "|" + k(ja.diam);
var la = aa[ka] || (aa[ka] = { aco: ja.aco, diam: ja.diam, m: 0, kg: 0 });
la.m += ja.m; la.kg += ja.kg; ia += ja.kg;
});
if (ga.concretoM3 != null) ba.push({ origem: ha, m3: ga.concretoM3, classe: ga.concretoClasse });
if (ga.formaM2 != null) ca.push({ origem: ha, m2: ga.formaM2 });
da.push({ grupo: ha, pagina: ga.pagina, acoKg: f(ia), concretoM3: ga.concretoM3, formaM2: ga.formaM2, resumoLido: ga.resumoLido });
});
var ea = Object.keys(aa).map(function (ga) {
var ha = aa[ga];
return { aco: ha.aco, diam: ha.diam, m: f(ha.m), kg: f(ha.kg), barras12m: Math.ceil(ha.m * 1.10 / 12 - 1e-9) };
}).sort(function (ga, ha) { return (ga.aco < ha.aco ? -1 : ga.aco > ha.aco ? 1 : 0) || ga.diam - ha.diam; });
var fa = { acoKg: 0, concretoM3: 0, formaM2: 0 };
ea.forEach(function (ga) { fa.acoKg += ga.kg; });
ba.forEach(function (ga) { fa.concretoM3 += ga.m3; });
ca.forEach(function (ga) { fa.formaM2 += ga.m2; });
fa.acoKg = f(fa.acoKg); fa.concretoM3 = f(fa.concretoM3); fa.formaM2 = f(fa.formaM2);
fa.taxaKgM3 = fa.concretoM3 ? f(fa.acoKg / fa.concretoM3) : null;
return { aco: ea, concreto: ba, forma: ca, porGrupo: da, totais: fa,
cobrimentos: e(($.especificacoes || {}).cobrimentos), fckMPa: ($.especificacoes || {}).fckMPa };
}
function U($, aa, ba, ca) {
var da = h(aa).toUpperCase();
var ea = e($.vistas).filter(function (ha) { return !ha.folha && ha.elementos.indexOf(da) >= 0; });
if (ca) { var fa = ea.filter(function (ha) { return ha.grupo === ca; }); if (fa.length) ea = fa; }
if (ba) { var ga = ea.filter(function (ha) { return i(ha.pavimento) === i(ba); }); if (ga.length) ea = ga; }
return ea[0] || null;
}
function V($, aa, ba) {
var ca = e($.tabelas).filter(function (da) { return da.pagina === aa.pagina; })[0];
if (!ca) return null;
return e(ca.barras).filter(function (da) { return da.n === ba.n; })[0] || null;
}
function W($, aa) {
var ba = [];
e(aa && aa.armacao).forEach(function (ea) {
if (!ea.definitiva) return;
var fa = V($, aa, ea);
var ga = ea.comp === "VAR" ? null : ea.comp;
var ha = l(ea.diam);
var ia = ga != null ? ea.quant * ga / 100 : null;
ba.push({ n: ea.n, aco: fa ? fa.aco : "", diam: ea.diam, quant: ea.quant, espac: ea.espac, comp: ea.comp, m: ia != null ? f(ia) : null,
kg: ia != null && ha != null ? f(ia * ha) : null, texto: ea.texto });
});
var ca = {}, da = [];
ba.forEach(function (ea) {
var fa = ea.n + "|" + k(ea.diam) + "|" + ea.comp;
var ga = ca[fa];
if (!ga) { ga = ca[fa] = { n: ea.n, aco: ea.aco, diam: ea.diam, quant: 0, espac: ea.espac, comp: ea.comp, m: ea.m != null ? 0 : null, kg: ea.kg != null ? 0 : null, chamadas: [] }; da.push(ga); }
ga.quant += ea.quant;
if (ga.espac !== ea.espac) ga.espac = null;
if (ga.m != null && ea.m != null) ga.m = f(ga.m + ea.m); else ga.m = null;
if (ga.kg != null && ea.kg != null) ga.kg = f(ga.kg + ea.kg); else ga.kg = null;
ga.chamadas.push(ea.texto);
});
return da;
}
function X($, aa) {
var ba = e(($.especificacoes || {}).cobrimentos).filter(function (ca) { return ca.tipo === aa; })[0];
return ba ? ba.cm : null;
}
function Y($, aa) {
var ba = h($).toUpperCase();
if (/^S\d/.test(ba) || /^BL\d/.test(ba)) return "sapata";
if (/^P\d/.test(ba)) return "pilar";
if (/^L\d/.test(ba)) return "laje";
if (/^V[BE]\d/.test(ba)) return "viga-baldrame";
if (/^V\d/.test(ba)) return aa === "vigas-baldrame" ? "viga-baldrame" : "viga";
return "outro";
}
function Z($) {
return !!($ && typeof $ === "object" && Array.isArray($.vistas) && Array.isArray($.tabelas) && Array.isArray($.pilares));
}
var _ = {
VERSAO: b, MASSA: c,
num: j, massa: l, chaveBitola: k,
itensDaPagina: s, linhas: t, anotacoes: w,
tabelasDaPagina: C, fichaPagina: D, especificacoes: E,
vistasDaPagina: M, ler: P, conferir: Q, resumoConferencia: R,
listaMaterial: T, vistaDoElemento: U, armacaoDaVista: W,
cobrimentoDe: X, tipoDoNome: Y, tipoCobrimento: F, valido: Z,
elementosDoTitulo: K
};
a.EstrutPDF = _;
if (typeof module !== "undefined" && module.exports) module.exports = _;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
