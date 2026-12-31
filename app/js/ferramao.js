/*RA:6136b7ba6d7762401dffbb75e04e64b0:834ae8081c6b8b4f6325b24d66aef4a2*/
(function (a) {
"use strict";
var b = "orcapro:bim:ferramao:v1";
var c = Math.PI, d = c / 180;
var e = [{ id: "real", rot: "Real" }, { id: "linha", rot: "Seta normal" }];
function f(ha, ia, ja, ka) { return { id: ha, rot: ia, dica: ja, pronta: true, opcoes: e, padrao: "real", gesto: ka || null }; }
var g = [
{ id: "medir", rot: "Medir", dica: "Trena, no 3D e nas vistas", pronta: true,
opcoes: [{ id: "trena", rot: "Trena de obra" }, { id: "laser", rot: "Trena a laser" }, { id: "linha", rot: "Linha simples" }], padrao: "trena" },
f("nivel", "Nível a laser", "Topografia, platô e cotas de nível", "linha"),
f("esquadro", "Esquadro", "Ângulo, cota angular e inclinação", "giro"),
f("colher", "Colher de pedreiro", "Parede, pilar, viga, fundação, escada e rampa"),
f("desempenadeira", "Desempenadeira", "Laje, piso, rodapé e ambiente", "desliza"),
f("grifo", "Chave grifo", "Tubos e peças de água, esgoto, gás e ar"),
f("alicate", "Alicate", "Eletroduto, eletrocalha e pontos de elétrica"),
f("serrote", "Serrote", "Aparar, estender e dividir"),
f("rolo", "Rolo de pintura", "Pintar e tirar a pintura", "faixa"),
f("marreta", "Marreta", "Apagar e demolir", "golpe"),
f("lapis", "Lápis de carpinteiro", "Eixos, divisas, linhas, cotas e textos"),
f("tocha", "Tocha de solda", "Pilar, viga, terça e chapa de aço", "faisca"),
f("carimbo", "Carimbo", "Símbolos e legendas das vistas e da prancha", "bate")
];
function h(ha) { var ia = {}, ja; for (ja in ha) if (ha.hasOwnProperty(ja)) ha[ja].split(" ").forEach(function (ka) { if (ka) ia[ka] = ja; }); return ia; }
var i = h({
nivel: "p11-topo p11-plataforma p11-rotular",
colher: "parede pilar viga fundacao escada rampa",
desempenadeira: "laje piso rodape ambiente",
grifo: "cob-descida",
serrote: "aparar aparar-varios dividir dividir-face",
rolo: "pintar remover-pintura",
marreta: "apagar",
lapis: "eixo separador anotar cota extrusao varredura p11-divisa p11-subregiao p11-eixo p11-cerca",
tocha: "met-pilar met-viga met-diagonal met-terca met-chapa-cliques met-pronta-colocar met-tanque-colocar"
});
var j = { angular: "esquadro", inclinacao: "esquadro", elevacao: "nivel" };
var k = h({
esquadro: "p7-cota-angular p7-cota-inclinacao", nivel: "p7-cota-elevacao p7-nivel-cota", carimbo: "p7-simbolo p7-legenda p7-componente p7-nota-chave",
lapis: "p7-cota-alinhada cota-continua p7-cota-linear p7-cota-radial p7-cota-diametro p7-cota-arco cota-coordenada p7-texto p7-linha-detalhe p7-regiao p7-mascara p7-nuvem"
});
var l = { norte: 1, imagem: 1, escala: 1 };
var m = { eletrica: 1, bandeja: 1 };
function n(ha) {
if (!ha) return null;
if (ha.folha) return l[ha.folha] ? "carimbo" : "lapis";
if (ha.anot) return k[ha.anot] || null;
if (ha.ang) return "esquadro";
if (ha.corte) return "lapis";
if (ha.sub === "inst") { var ia = ha.inst || {}; if (ia.ferramenta === "linha-ref") return "lapis"; if (!ia.grupo) return null; return m[ia.grupo] ? "alicate" : "grifo"; }
if (ha.sub === "cota3d") return j[ha.cota3d] || "lapis";
return ha.sub && i.hasOwnProperty(ha.sub) ? i[ha.sub] : null;
}
function o(ha, ia) { var ja = n(ha), ka = ja && p(ja); return ka && ka.pronta && w(ia, ja) === "real" ? ja : null; }
function p(ha) { for (var ia = 0; ia < g.length; ia++) if (g[ia].id === ha) return g[ia]; return null; }
function q() { return g.filter(function (ha) { return ha.pronta; }); }
var r = { pequeno: 0.76, medio: 1 };
var s = { auto: { rot: "Automática", sobre: 0.35, mira: 0.35 }, forte: { rot: "Mais visível", sobre: 0.65, mira: 0.5 }, leve: { rot: "Mais discreta", sobre: 0.22, mira: 0.15 } };
var t = 14;
function u() {
var ha = { v: 1, ligado: true, tam: "medio", transp: "auto", laser: "auto", la: 1, itens: {} };
g.forEach(function (ia) { ha.itens[ia.id] = ia.padrao; });
return ha;
}
function v(ha) {
var ia = u(), ja = null;
try { ja = typeof ha === "string" ? JSON.parse(ha) : ha; } catch (la) { ja = null; }
if (!ja || typeof ja !== "object") return ia;
if (typeof ja.ligado === "boolean") ia.ligado = ja.ligado;
if (typeof ja.tam === "string" && r.hasOwnProperty(ja.tam)) ia.tam = ja.tam;
if (typeof ja.transp === "string" && s.hasOwnProperty(ja.transp)) ia.transp = ja.transp;
if (ja.la === 1 && (ja.laser === "auto" || ja.laser === "vao" || ja.laser === "dois")) ia.laser = ja.laser;
var ka = ja.itens && typeof ja.itens === "object" ? ja.itens : {};
g.forEach(function (la) { var ma = ka[la.id]; if (typeof ma === "string" && la.opcoes.some(function (na) { return na.id === ma; })) ia.itens[la.id] = ma; });
return ia;
}
function w(ha, ia) { if (!ha || !ha.ligado) return "linha"; return (ha.itens && ha.itens[ia]) || "linha"; }
var x = 38 * d, y = 26;
function z(ha, ia, ja, ka, la, ma, na) {
var oa = ma || { sx: 1, sy: na ? 1 : -1 }, pa = { sx: oa.sx, sy: oa.sy };
var qa = la * Math.cos(x), ra = la * Math.sin(x), sa = na ? 1 : -1;
if (pa.sx > 0) { if (ha + qa > ja) pa.sx = -1; } else if (ha + qa + y < ja) pa.sx = 1;
if (ha - qa < 0 && pa.sx < 0) pa.sx = 1;
if (pa.sy === sa) { if (sa < 0 ? ia - ra < 0 : ia + ra > ka) pa.sy = -sa; } else if (sa < 0 ? ia - ra - y > 0 : ia + ra + y < ka) pa.sy = sa;
pa.ang = Math.atan2(pa.sy * Math.sin(x), pa.sx * Math.cos(x));
return pa;
}
function A(ha, ia, ja) {
var ka = ja === "pequeno", la = r[ka ? "pequeno" : "medio"], ma = ia.sx > 0 ? "d" : "e", na = ia.sy > 0 ? "b" : "c", oa = ha.poses[ma + na] || ha.poses[ma + (na === "b" ? "c" : "b")], pa = oa.rec[ka ? 1 : 0];
return { pose: oa.i, x: oa.u[0] * pa - oa.anc[0] * la, y: oa.u[1] * pa - oa.anc[1] * la, w: ha.cel[0] * la, h: ha.cel[1] * la, larg: oa.tam[0] * la, alt: oa.tam[1] * la, ax: oa.anc[0] * la, ay: oa.anc[1] * la, ux: oa.u[0], uy: oa.u[1], k: la };
}
function B(ha, ia) { var ja = A(ha, { sx: 1, sy: -1 }, ia); return Math.max((ja.x + ja.larg) / Math.cos(x), -ja.y / Math.sin(x)); }
function C(ha) { while (ha > c) ha -= 2 * c; while (ha <= -c) ha += 2 * c; return ha; }
function D(ha, ia, ja, ka) { var la = C(ia - ha); if (!ka || Math.abs(la) < 0.002) return C(ia); return C(ha + la * (1 - Math.exp(-ja / ka))); }
function E(ha, ia, ja) { var ka = (ja - ha) / (ia - ha); ka = ka < 0 ? 0 : ka > 1 ? 1 : ka; return ka * ka * (3 - 2 * ka); }
function F(ha, ia, ja, ka) {
var la = 1, ma = C(ha);
if (ja) {
var na = Math.abs(ma), oa = 9 * d;
la = ka === 1 ? (na > c / 2 + oa ? -1 : 1) : ka === -1 ? (na < c / 2 - oa ? 1 : -1) : (na > c / 2 ? -1 : 1);
if (la < 0) ma = C(ma - c);
}
var pa = ma / d, qa = ia.length, ra;
if (pa <= ia[0]) { if (!ja && ia[qa - 1] - ia[0] < 359) { var sa = ia[0] + 360 - ia[qa - 1], ta = (pa + 360 - ia[qa - 1]) / sa; return { lado: la, giro: ma, a: qa - 1, b: 0, p: Math.max(0, Math.min(1, ta)) }; } return { lado: la, giro: ma, a: 0, b: 0, p: 0 }; }
if (pa >= ia[qa - 1]) return { lado: la, giro: ma, a: qa - 1, b: qa - 1, p: 0 };
for (ra = 0; ra + 1 < qa; ra++) if (pa <= ia[ra + 1]) return { lado: la, giro: ma, a: ra, b: ra + 1, p: (pa - ia[ra]) / (ia[ra + 1] - ia[ra]) };
return { lado: la, giro: ma, a: qa - 1, b: qa - 1, p: 0 };
}
var G = 200, H = 300;
function I(ha, ia) {
var ja = s[ia] || s.auto;
if (ha.clique != null && ha.clique < G) return 1;
if (!ha.sobre) return 1;
return ha.parado >= H ? ja.mira : ja.sobre;
}
function J(ha, ia, ja, ka) { if (ka) return ia; var la = ia - ha; return Math.abs(la) < 0.01 ? ia : ha + la * (1 - Math.exp(-ja / (la > 0 ? 28 : 75))); }
function K(ha) { return Math.max(0.62, ha); }
function L(ha) { return 0.72 + 0.28 * ha; }
var M = 1e-4;
function N(ha, ia, ja, ka) {
var la = 0, ma = 1, na = ia[3] - ha[3];
if (ha[3] < M && ia[3] < M) return null;
if (ha[3] < M) la = (M - ha[3]) / na + 1e-6; else if (ia[3] < M) ma = (M - ha[3]) / na - 1e-6;
var oa = ja / 2, pa = ka / 2;
var qa = (ha[0] + ha[3]) * oa, ra = (ia[0] + ia[3]) * oa - qa, sa = (ha[3] - ha[1]) * pa, ta = (ia[3] - ia[1]) * pa - sa, ua = ha[3];
var va = ra * ua - qa * na, wa = ta * ua - sa * na, xa = Math.sqrt(va * va + wa * wa);
function ya(Ba) { var Ca = ua + na * Ba; return [(qa + ra * Ba) / Ca, (sa + ta * Ba) / Ca, Ca]; }
var za = ya(la), Aa = ya(ma);
return { f0: la, f1: ma, a: za, b: Aa, em: ya, dw: na, W0: ua, K: xa, comp: Math.hypot ? Math.hypot(Aa[0] - za[0], Aa[1] - za[1]) : Math.sqrt((Aa[0] - za[0]) * (Aa[0] - za[0]) + (Aa[1] - za[1]) * (Aa[1] - za[1])), cortadoA: la > 0, cortadoB: ma < 1 };
}
function O(ha, ia, ja) { var ka = ha.W0 + ha.dw * ja; return ha.K / (ka * ka) / ia; }
var P = [0.001, 0.005, 0.01, 0.05, 0.1, 0.5, 1, 5, 10, 50, 100];
var Q = [0.01, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100];
function R(ha, ia, ja) { var ka = ha * ia / ja; return Math.abs(ka - Math.round(ka)) < 1e-6; }
function S(ha, ia, ja, ka) {
var la = Math.sqrt(ha.K * ja / (ka * ia));
if (Math.abs(ha.dw) < 1e-12) return ha.W0 <= la ? [ha.f0, ha.f1] : null;
var ma = (la - ha.W0) / ha.dw, na = ha.dw > 0 ? [ha.f0, Math.min(ha.f1, ma)] : [Math.max(ha.f0, ma), ha.f1];
return na[1] >= na[0] ? na : null;
}
function T(ha, ia) {
if (!ia) return [ha.f0, ha.f1];
var ja = ha.a, ka = ha.b, la = 0, ma = 1, na = ka[0] - ja[0], oa = ka[1] - ja[1];
var pa = [[-na, ja[0] - ia[0]], [na, ia[2] - ja[0]], [-oa, ja[1] - ia[1]], [oa, ia[3] - ja[1]]];
for (var qa = 0; qa < 4; qa++) { var ra = pa[qa][0], sa = pa[qa][1]; if (Math.abs(ra) < 1e-9) { if (sa < 0) return null; continue; } var ta = sa / ra; if (ra < 0) { if (ta > ma) return null; if (ta > la) la = ta; } else { if (ta < la) return null; if (ta < ma) ma = ta; } }
function ua(xa) { var ya = ja[0] + na * xa, za = ja[1] + oa * xa, Aa = Math.abs(na) >= Math.abs(oa), Ba = Aa ? ha.a[0] : ha.a[1], Ca = Aa ? ha.b[0] : ha.b[1], Da = Aa ? ya : za; if (Math.abs(Ca - Ba) < 1e-9) return ha.f0; var Ea = (Da - Ba) / (Ca - Ba), Fa = ha.a[2], Ga = ha.b[2]; return ha.f0 + (ha.f1 - ha.f0) * (Ea * Fa) / (Ga + Ea * (Fa - Ga)); }
var va = ua(la), wa = ua(ma); return va <= wa ? [va, wa] : [wa, va];
}
function U(ha) {
var ia = Math.round(ha * 1000), ja = Math.floor(ia / 1000), ka = ia - ja * 1000;
if (ka === 0) return { txt: ja + " m", metro: true };
return { txt: String(ka / 10).replace(".", ","), dez: ka % 100 === 0 };
}
function V(ha, ia, ja) {
var ka = ja || {}, la = ka.minRisco || 4.5, ma = ka.minRotulo || 26, na = Math.max(ma, ka.minMetro || 0), oa = ka.teto || 700, pa = { riscos: [], rotulos: [], passo: 0 }, qa, ra;
if (!ha || !(ia > 0)) return pa;
var sa = T(ha, ka.caixa); if (!sa) return pa;
var ta = P.map(function (Ma) { return S(ha, ia, Ma, la); });
function ua(Ma) { for (var Na = 0; Na < P.length; Na++) if (ta[Na] && Ma >= ta[Na][0] - 1e-9 && Ma <= ta[Na][1] + 1e-9) return Na; return P.length; }
for (qa = P.length - 1; qa >= 0; qa--) {
var va = P[qa], wa = ta[qa]; if (!wa) continue;
var xa = Math.ceil(Math.max(wa[0], sa[0]) * ia / va - 1e-6), ya = Math.floor(Math.min(wa[1], sa[1]) * ia / va + 1e-6), za = P[qa + 1];
if (ya < xa) continue; if (pa.riscos.length + (ya - xa) > oa) break;
pa.passo = va;
for (ra = xa; ra <= ya; ra++) { if (za && R(ra, va, za)) continue; var Aa = ra * va / ia; if (Aa > 1 + 1e-9) continue; var Ba = ha.em(Aa); pa.riscos.push({ t: ra * va, x: Ba[0], y: Ba[1], W: Ba[2], n: Math.min(3, qa - ua(Aa)) }); }
}
for (qa = 0; qa < Q.length; qa++) {
var Ca = Q[qa], Da = Math.max(1, Math.ceil(sa[0] * ia / Ca - 1e-6)), Ea = Math.floor(Math.min(1, sa[1]) * ia / Ca + 1e-6); if (Ea < Da) break;
if (Ea - Da > 160) continue;
if (Ea > Da) { var Fa = ha.dw > 0 ? Ea : Da, Ga = ha.em(Fa * Ca / ia), Ha = ha.em((Fa === Ea ? Ea - 1 : Da + 1) * Ca / ia), Ia = Ga[0] - Ha[0], Ja = Ga[1] - Ha[1]; if (Math.sqrt(Ia * Ia + Ja * Ja) < (Ca >= 1 ? na : ma)) continue; }
pa.passoNum = Ca;
for (ra = Da; ra <= Ea; ra++) { var Ka = ha.em(ra * Ca / ia), La = U(ra * Ca); pa.rotulos.push({ t: ra * Ca, x: Ka[0], y: Ka[1], W: Ka[2], txt: La.txt, metro: !!La.metro, dez: !!La.dez }); }
break;
}
return pa;
}
var W = 1100, X = 16, Y = 150;
function Z() { this.fase = "fora"; this.desde = 0; this.saindo = false; this.dur = 0; this.mx = 0; this.my = 0; }
Z.prototype.vai = function (ha, ia) { this.fase = ha; this.desde = ia; };
Z.prototype.ligar = function (ha) { if (this.fase === "fora" || this.saindo) this.vai("livre", ha); this.saindo = false; };
Z.prototype.desligar = function (ha, ia, ja) { if (this.fase === "fora") return; var ka = this.fase === "puxando" || this.fase === "travada" || this.fase === "recolhe"; if (!ka || ja || !(ia > 4)) { this.vai("fora", ha); this.saindo = false; return; } if (this.fase !== "recolhe") this.recolher(ha, ia); this.saindo = true; };
Z.prototype.ponto = function (ha) { this.vai("puxando", ha); this.saindo = false; };
Z.prototype.medida = function (ha, ia, ja) { this.vai("travada", ha); this.mx = ia; this.my = ja; };
Z.prototype.recolher = function (ha, ia) { this.vai("recolhe", ha); this.dur = Math.max(130, Math.min(280, 110 + ia * 0.25)); };
Z.prototype.quadro = function (ha, ia, ja, ka, la) {
var ma = ha - this.desde;
if (this.fase === "travada") {
if (ma > W || Math.abs(ia - this.mx) + Math.abs(ja - this.my) > X) { if (la) this.vai("livre", ha); else this.recolher(ha, ka); }
return true;
}
if (this.fase === "recolhe") { if (la || ma >= this.dur + Y) { this.vai(this.saindo ? "fora" : "livre", ha); this.saindo = false; } return true; }
return false;
};
Z.prototype.fora = function (ha) { if (this.fase !== "recolhe") return this.fase === "puxando" || this.fase === "travada" ? 1 : 0; var ia = Math.min(1, (ha - this.desde) / this.dur); return 1 - ia * ia * (0.35 + 0.65 * ia); };
Z.prototype.tranco = function (ha) { if (this.fase !== "recolhe") return 0; var ia = (ha - this.desde - this.dur) / Y; return ia <= 0 || ia >= 1 ? 0 : 6 * Math.sin(ia * c * 2) * (1 - ia) * (1 - ia); };
var _ = 0.005;
function $(ha) { for (var ia = 0; ia < (ha || []).length; ia++) { var ja = ha[ia]; if (ja && ja.visivel && ja.dist > _) return ja; } return null; }
function aa(ha) {
var ia = String(ha || ""), ja = [], ka = /([MLZ])([^MLZ]*)/g, la, ma = null, na; if (/[^MLZ\d\s.,eE+-]/.test(ia)) return ja;
while ((la = ka.exec(ia))) { if (la[1] === "Z") { if (ma) ma.f = true; continue; } na = la[2].match(/-?\d*\.?\d+(?:[eE][+-]?\d+)?/g) || []; if (la[1] === "M") { ma = { pts: [], f: false }; ja.push(ma); } for (var oa = 0; ma && oa + 1 < na.length; oa += 2) ma.pts.push([+na[oa], +na[oa + 1]]); }
return ja.filter(function (pa) { return pa.pts.length > 1; });
}
function ba(ha, ia) { var ja, ka, la; for (ja = 0; ja < ha.length; ja++) for (ka = 0; ka < ha[ja].length; ka++) { var ma = ha[ja][ka], na = ma.pts, oa = ma.f ? na.length : na.length - 1; for (la = 0; la < oa; la++) ia(na[la], na[(la + 1) % na.length]); } }
function ca(ha, ia, ja) {
for (var ka = 0; ka < ha.length; ka++) { var la = false; for (var ma = 0; ma < ha[ka].length; ma++) { var na = ha[ka][ma], oa = na.pts; if (!na.f) continue; for (var pa = 0, qa = oa.length - 1; pa < oa.length; qa = pa++) if ((oa[pa][1] > ja) !== (oa[qa][1] > ja) && ia < (oa[qa][0] - oa[pa][0]) * (ja - oa[pa][1]) / (oa[qa][1] - oa[pa][1]) + oa[pa][0]) la = !la; } if (la) return true; }
return false;
}
function da(ha, ia, ja) {
var ka = ja, la = null, ma = null, na = _ + 0.001;
ba(ha || [], function (ua, va) { var wa = va[0] - ua[0], xa = va[1] - ua[1], ya = wa * wa + xa * xa; if (ya < 1e-10) return; var za = Math.max(0, Math.min(1, ((ia.x - ua[0]) * wa + (ia.y - ua[1]) * xa) / ya)), Aa = ua[0] + wa * za, Ba = ua[1] + xa * za, Ca = Math.sqrt((ia.x - Aa) * (ia.x - Aa) + (ia.y - Ba) * (ia.y - Ba)); if (Ca < ka) { ka = Ca; la = { x: Aa, y: Ba }; var Da = Math.sqrt(ya); ma = [-xa / Da, wa / Da]; } });
if (!la) return { ok: false, motivo: "longe" };
var oa = ca(ha, la.x + ma[0] * na, la.y + ma[1] * na), pa = ca(ha, la.x - ma[0] * na, la.y - ma[1] * na), qa = oa && !pa ? -1 : pa && !oa ? 1 : (ia.x - la.x) * ma[0] + (ia.y - la.y) * ma[1] < 0 ? -1 : 1;
if (oa && pa) return { ok: false, motivo: "dentro" };
var ra = ma[0] * qa, sa = ma[1] * qa, ta = Infinity;
ba(ha, function (ua, va) { var wa = va[0] - ua[0], xa = va[1] - ua[1], ya = ra * xa - sa * wa; if (Math.abs(ya) < 1e-9) return; var za = ua[0] - la.x, Aa = ua[1] - la.y, Ba = (za * xa - Aa * wa) / ya, Ca = (za * sa - Aa * ra) / ya; if (Ba > _ && Ba < ta && Ca > -1e-9 && Ca < 1 + 1e-9) ta = Ba; });
return ta < Infinity ? { ok: true, a: la, b: { x: la.x + ra * ta, y: la.y + sa * ta }, d: ta } : { ok: false, motivo: "aberto" };
}
function ea(ha, ia, ja, ka, la) {
var ma = 0, na = 1, oa = [ia[0] - ha[0], ia[1] - ha[1]], pa = [ja - la, ka - la];
for (var qa = 0; qa < 2; qa++) { if (Math.abs(oa[qa]) < 1e-9) { if (ha[qa] < la || ha[qa] > pa[qa]) return null; continue; } var ra = (la - ha[qa]) / oa[qa], sa = (pa[qa] - ha[qa]) / oa[qa]; if (ra > sa) { var ta = ra; ra = sa; sa = ta; } if (ra > ma) ma = ra; if (sa < na) na = sa; }
if (ma >= na) return null; var ua = (ma + na) / 2; return [ha[0] + oa[0] * ua, ha[1] + oa[1] * ua];
}
function fa(ha) { var ia = /(-?\d+(?:[.,]\d+)?)\s*(m²|(?:mm|cm|m)\b)/.exec(String(ha || "")); return ia ? { n: ia[1], un: ia[2] } : { n: "\u2013 \u2013", un: "m" }; }
var ga = {
CHAVE: b, FERRAMENTAS: g, TAMANHOS: r, TRANSP: s, FURO: t, PASSOS: P, COLADO: _, T_MIRA: H, T_CLIQUE: G,
comando: n, naMao: o, MAPA: { sub: i, anot: k, folha: l, cota3d: j }, posicao: A, alcance: B,
ferramenta: p, prontas: q, padrao: u, lerPrefs: v, escolha: w,
ladoLivre: z, norm: C, giraPara: D, suave: E, fotoDe: F,
alfaAlvo: I, alfaPasso: J, alfaPonta: K, alfaFita: L,
segmento: N, pxPorM: O, visivel: T, graduacao: V, rotuloDe: U,
Estado: Z, oposta: $, contornos: aa, vaoDesenho: da, visor: fa, meioVisivel: ea
};
a.Ferramao = ga;
if (typeof module !== "undefined" && module.exports) module.exports = ga;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
