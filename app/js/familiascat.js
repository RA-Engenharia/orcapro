/*RA:dde360a9925ba98ca53648521cff4fa8:3b49f440c36a88a67641e5e84cc5ddd6*/
(function (a) {
"use strict";
function b(ia, ja) {
if (a[ia]) return a[ia];
if (typeof require === "function") { try { return require("./" + ja); } catch (ka) { return null; } }
return null;
}
var c = b("Mob", "mobgeo.js"), d = b("FamiliasMob", "familiasmob.js"), e = b("MobCatalogoDados", "mobcatalogodados.js");
if (typeof require === "function" && d && !d.gerador("ra-coz-geladeira")) { try { require("./familiasmobcoz.js"); } catch (ia) { } }
if (!c || !d || !e) return;
var f = d.H, g = d.MAT, h = d.P, i = d.T, j = d.def;
function k(ia, ja) { return typeof ia === "number" && isFinite(ia) ? ia : ja; }
function l(ia, ja, ka) { return ia < ja ? ja : (ia > ka ? ka : ia); }
var m = 12000;
var n = {
LINHO: "tecido linho", VELUDO_V: "tecido veludo verde", VELUDO_A: "tecido veludo azul", VELUDO_R: "tecido veludo rosa", BOUCLE: "tecido boucle",
OFF: "tecido off-white", MOSTARDA: "tecido mostarda", ROSA: "tecido rosa", COURO_P: "couro preto", COURO_M: "couro marrom", COURO_C: "couro caramelo", SINT_P: "couro sintetico preto",
MDF_CARV: "mdf carvalho", MDF_NOG: "mdf nogueira", MDF_FREI: "mdf freijo", MDF_BR: "mdf branco", MDF_OFF: "mdf off-white", MDF_GRAF: "mdf grafite", MDF_PRETO: "mdf preto", MDF_VERDE: "mdf verde", MDF_AZUL: "mdf azul",
MET_BR: "metal branco", COBRE: "metal cobre", DOURADO: "metal dourado", RATTAN: "rattan natural", CONCRETO: "concreto", VIDRO: "vidro"
};
var o = { "tecido linho": "#cbbd9f", "tecido veludo verde": "#2f5a46", "tecido veludo azul": "#2d4a6e", "tecido veludo rosa": "#c98f8f", "tecido boucle": "#e6e0d3",
"tecido off-white": "#e9e4d8", "tecido mostarda": "#c79a2e", "tecido rosa": "#d6a2a0", "couro preto": "#1c1b1b", "couro marrom": "#5a3a25", "couro sintetico preto": "#222222",
"mdf carvalho": "#b8916a", "mdf nogueira": "#6e4c33", "mdf freijo": "#a8794a", "mdf branco": "#f1f0ec", "mdf off-white": "#e8e2d4", "mdf grafite": "#3d4043", "mdf preto": "#1e1f21",
"mdf verde": "#5d7462", "mdf azul": "#3f5a78", "metal branco": "#eeeeec", "metal cobre": "#b87333", "metal dourado": "#c9a24a", "rattan natural": "#c4a068", "concreto": "#a3a19c", "vidro": "#9fd3f0" };
Object.keys(o).forEach(function (ia) { if (!d.CORES[ia]) d.CORES[ia] = o[ia]; });
var p = { "á": "a", "à": "a", "â": "a", "ã": "a", "é": "e", "ê": "e", "í": "i", "ó": "o", "ô": "o", "õ": "o", "ú": "u", "ü": "u", "ç": "c" };
function q(ia) { return String(ia == null ? "" : ia).toLowerCase().replace(/[áàâãéêíóôõúüç]/g, function (ja) { return p[ja] || ja; }); }
function r(ia) { return q([ia.n, (ia.k || []).join(" "), ia.m || ""].join(" | ")); }
var s = [["off", /off.?white|offwhite|gelo|marfim|creme|perola/], ["branco", /branc|white/], ["preto", /pret|black|onix/], ["grafite", /grafite|chumbo|cinza escuro|antracite|carbono/],
["cinza", /cinza|gray|grey|prata|fendi/], ["bege", /bege|areia|cru\b|natural|aveia|caqui|linho|nude|camel|palha|cappuccino/], ["verde", /verde|oliva|musgo|green/],
["azul", /azul|marinho|petroleo|blue/], ["terracota", /terracota|ferrugem|telha|tijolo|laranja|cobre|caramelo|conhaque|whisky|mostarda/], ["rosa", /rosa|rose|blush/],
["marrom", /marrom|cafe|chocolate|tabaco|castanh|nogueira|imbuia|tabaco/]];
function t(ia) { for (var ja = 0; ja < s.length; ja++) if (s[ja][1].test(ia)) return s[ja][0]; return ""; }
function u(ia) { return t(q(ia.n)) || t(q((ia.k || [])[0])) || t(q(ia.m)); }
function v(ia) {
var ja = r(ia), ka = u(ia);
if (/couro|courino|corino|courissimo|\bpu\b|sintetico/.test(ja)) return /sintetic|courino|corino|\bpu\b/.test(ja) && ka === "preto" ? n.SINT_P : (ka === "preto" ? n.COURO_P : (ka === "marrom" ? n.COURO_M : n.COURO_C));
if (/veludo|velvet/.test(ja)) return ka === "azul" ? n.VELUDO_A : (ka === "rosa" ? n.VELUDO_R : (ka === "verde" ? n.VELUDO_V : w(ka, n.VELUDO_V)));
if (/boucle/.test(ja)) return n.BOUCLE;
if (/linho|linhao/.test(ja) && (ka === "bege" || ka === "" || ka === "off")) return n.LINHO;
return w(ka, "tecido cinza");
}
function w(ia, ja) {
return ({ off: n.OFF, branco: n.OFF, preto: "tecido grafite", grafite: "tecido grafite", cinza: "tecido cinza", bege: "tecido bege", verde: "tecido verde", azul: "tecido azul",
terracota: "tecido terracota", rosa: n.ROSA, marrom: "tecido terracota" })[ia] || ja;
}
function x(ia, ja) {
var ka = r(ia), la = t(q(ia.n));
if (/carvalho|\boak\b|rustic|demolicao|pinus|eucalipto|pinho/.test(ka) && !la) return n.MDF_CARV;
if (la === "branco") return n.MDF_BR; if (la === "off") return n.MDF_OFF; if (la === "preto") return n.MDF_PRETO; if (la === "grafite" || la === "cinza") return n.MDF_GRAF;
if (la === "verde") return n.MDF_VERDE; if (la === "azul") return n.MDF_AZUL;
if (/nogueira|imbuia|tabaco|castanh|cafe|wengue|\bipe\b|mogno|marrom|jatoba|cumaru|amendoa escur/.test(ka)) return n.MDF_NOG;
if (/carvalho|\boak\b|rustic|demolicao|pinus|eucalipto|pinho/.test(ka)) return n.MDF_CARV;
if (/freijo|cinamomo|\bmel\b|jequitiba|teca|tauari|amendoa|nature|natural|madeira/.test(ka)) return n.MDF_FREI;
return ja || n.MDF_FREI;
}
function y(ia) {
var ja = r(ia);
if (/dourad|\bgold|latao|champagne/.test(ja)) return n.DOURADO;
if (/cobre|rose gold|bronze/.test(ja)) return n.COBRE;
if (/cromad|inox|prata|aluminio|niquel|escovad/.test(ja)) return "inox";
if (/metal branco|aco branco|estrutura branca|pintura branca|epoxi branc/.test(ja)) return n.MET_BR;
return g.PRETO;
}
function z(ia) { var ja = r(ia); return /pes? (de |em )?madeira|pe palito|pes? (de )?(eucalipto|tauari|pinus|freijo|carvalho)|madeira macica/.test(ja) && !/pes? (de |em )?(metal|aco|ferro)/.test(ja) ? x(ia, g.ESC) : y(ia); }
function A(ia, ja) {
var ka = r(ia);
if (/marmore|marble|travertino/.test(ka)) return g.MARMORE; if (/granito|quartzo|silestone/.test(ka)) return /branc|quartzo/.test(ka) ? g.QUARTZO : g.GRANITO;
if (/vidro|cristal/.test(ka)) return /fume|preto/.test(ka) ? g.FUME : n.VIDRO; if (/concreto|cimento/.test(ka)) return n.CONCRETO;
return ja || x(ia);
}
var B = null;
function C(ia, ja, ka, la, ma) {
var na = ia.env; if (!na || !isFinite(na.x0)) return null;
var oa = na.x1 - na.x0, pa = na.y1 - na.y0, qa = na.z1 - na.z0;
var ra = oa > 1e-6 ? ja / oa : 1, sa = pa > 1e-6 ? la / pa : 1, ta = qa > 1e-6 ? ka / qa : 1;
var ua = -ja / 2, va = 0, wa = ma ? -ka / 2 : 0;
function xa(Aa) { return ua + (Aa - na.x0) * ra; } function ya(Aa) { return va + (Aa - na.y0) * sa; } function za(Aa) { return wa + (Aa - na.z0) * ta; }
ia.ordem.forEach(function (Aa) {
var Ba = ia.grupos[Aa], Ca = Ba.v;
for (var Da = 0; Da + 2 < Ca.length; Da += 3) { Ca[Da] = Math.round(xa(Ca[Da]) * 1e6) / 1e6; Ca[Da + 1] = Math.round(ya(Ca[Da + 1]) * 1e6) / 1e6; Ca[Da + 2] = Math.round(za(Ca[Da + 2]) * 1e6) / 1e6; }
Ba.volume *= ra * sa * ta;
});
ia.partes.forEach(function (Aa) {
if (Aa.eixo) Aa.eixo = [xa(Aa.eixo[0]), ya(Aa.eixo[1]), za(Aa.eixo[2])];
if (Aa.curso != null && Aa.vetor) { var Ba = Aa.vetor; Aa.curso = Aa.curso * Math.sqrt(Math.pow(Ba[0] * ra, 2) + Math.pow(Ba[1] * sa, 2) + Math.pow(Ba[2] * ta, 2)) / (Math.sqrt(Ba[0] * Ba[0] + Ba[1] * Ba[1] + Ba[2] * Ba[2]) || 1); }
});
ia.env = { x0: -ja / 2, y0: 0, z0: wa, x1: ja / 2, y1: la, z1: wa + ka };
B = { sx: ra, sy: sa, sz: ta };
return B;
}
function D(ia, ja, ka) {
var la = d.gerador(ja), ma = d.obter(ja);
if (!la || !ma) return false;
var na = {};
ma.parametros.forEach(function (oa) { na[oa.nome] = oa.valor; });
Object.keys(ka).forEach(function (oa) { if (ka[oa] != null) na[oa] = ka[oa]; });
la(ia, na);
return true;
}
function E(ia, ja, ka, la, ma, na, oa, pa) {
var qa = oa == null ? 0.06 : oa, ra = [[-ka / 2 + qa, ma + qa], [ka / 2 - qa, ma + qa], [-ka / 2 + qa, ma + la - qa], [ka / 2 - qa, ma + la - qa]];
ra.forEach(function (sa, ta) {
var ua = sa[0] < 0 ? -1 : 1, va = sa[1] < ma + la / 2 ? -1 : 1;
if (pa === "palito") ia.tronco(ja, sa[0], 0, sa[1], 0.022, 0.022, 0.034, 0.034, na, { rotX: va * 6, rotZ: -ua * 6 });
else if (pa === "quadrado") ia.caixa(ja, sa[0], 0, sa[1], 0.03, na, 0.03);
else if (pa === "tubo") ia.cil(ja, sa[0], 0, sa[1], 0.014, na, { seg: 10 });
else ia.tronco(ja, sa[0], 0, sa[1], 0.03, 0.03, 0.045, 0.045, na);
});
}
function F(ia, ja, ka, la, ma, na, oa) {
oa = oa || 0.018;
ia.caixa(ja, 0, ma, la / 2, ka, oa, la); ia.caixa(ja, 0, ma + na - oa, la / 2, ka, oa, la);
ia.caixa(ja, -ka / 2 + oa / 2, ma + oa, la / 2, oa, na - 2 * oa, la); ia.caixa(ja, ka / 2 - oa / 2, ma + oa, la / 2, oa, na - 2 * oa, la);
ia.caixa(ja, 0, ma + oa, 0.003, ka - 2 * oa, na - 2 * oa, 0.006);
}
function G(ia, ja, ka, la, ma, na, oa, pa, qa, ra, sa) {
f.giro(ia, ja, la + qa * oa / 2, ma + pa / 2, na + 0.009, qa, function () {
f.porta(ia, ka, la, ma, na, oa, pa, 0.018, ra || "liso");
if (sa) f.puxador(ia, la - qa * (oa / 2 - 0.04), ma + pa * 0.5, na + 0.018, Math.min(0.16, pa * 0.4), true, sa); else f.cava(ia, la - qa * (oa / 2 - 0.02), ma + pa - 0.03, na + 0.018, 0.012);
});
}
function H(ia, ja, ka, la, ma, na, oa, pa, qa, ra) {
f.gaveta(ia, ja, qa * 0.7, function () {
f.porta(ia, ka, la, ma, na, oa, pa, 0.018, "liso");
if (ra) f.puxador(ia, la, ma + pa * 0.62, na + 0.018, Math.min(0.16, oa * 0.35), false, ra); else f.cava(ia, la, ma + pa - 0.03, na + 0.018, oa * 0.45);
f.gavetaCaixa(ia, g.CLARA, la, ma, na, oa, pa, qa);
});
}
function I(ia, ja, ka, la, ma, na, oa) {
var pa = c.sorteio(oa || 3), qa = ja, ra = ["tecido terracota", "tecido azul", "tecido verde", "tecido bege", "tecido grafite", "laca branca"];
while (qa < ka - 0.05) {
if (pa() < 0.12) { qa += 0.08 + pa() * 0.1; continue; }
var sa = 0.02 + pa() * 0.03, ta = 0.17 + pa() * 0.1, ua = Math.min(na - 0.04, 0.15 + pa() * 0.07);
if (qa + sa > ka) break;
ia.caixa(ra[Math.floor(pa() * ra.length)], qa + sa / 2, la, ma, sa, ta, ua); qa += sa + 0.002;
}
}
var J = {};
function K(ia) { return ia.Largura; } function L(ia) { return ia.Profundidade; } function M(ia) { return ia.Altura; }
function N(ia, ja) { return ja.test(q(ia.Modelo)); }
J.sofa = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = Math.max(1, Math.round(ja.Lugares || (ka < 1.7 ? 2 : 3)));
D(ia, "ra-mob-sofa-reto", { Largura: ka, Profundidade: la, Altura: ma, Altura_assento: l(k(ja.Assento, 0.44), 0.36, ma - 0.2), Braco: l(ka * 0.075, 0.1, 0.22), Lugares: na, Almofadas: ma >= 0.85 ? 2 : 0,
Tecido: ja.Acabamento, Cor_almofada: ja.Detalhe, Pe: ja.Estrutura });
return "";
};
J.chaise = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = l(Math.min(la * 0.62, 0.98), 0.8, 1.0);
if (la < 1.25) return J.sofa(ia, ja);
D(ia, "ra-mob-sofa-l", { Largura: ka, Profundidade: na, Altura: ma, Altura_assento: l(k(ja.Assento, 0.44), 0.36, ma - 0.2), Braco: l(ka * 0.06, 0.1, 0.2), Lugares: ka > 2.7 ? 4 : 3, Almofadas: ma >= 0.85 ? 2 : 0,
Tecido: ja.Acabamento, Cor_almofada: ja.Detalhe, Pe: ja.Estrutura, Largura_chaise: l(ka * 0.36, 0.75, 1.1), Comprimento_chaise: Math.max(la, na + 0.25), Lado_chaise: N(ja, /esquerd/) ? "esquerda" : "direita" });
return "";
};
J.retratil = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = l(ka * 0.09, 0.16, 0.26), pa = ka > 2.1 ? 3 : 2, qa = l(k(ja.Assento, 0.45), 0.38, 0.5), ra = 0.06;
var sa = Math.min(la, 1.0);
if (la > sa + 0.05) { ia.caixaR(na, 0, qa - 0.24, sa + (la - sa) / 2 - 0.01, ka - 2 * oa - 0.04, 0.12, la - sa, 0.04, { k: 2 }); ia.caixa(g.PRETO, 0, qa - 0.36, sa + (la - sa) / 2, ka * 0.5, 0.02, (la - sa) * 0.6, { rotX: 30 }); }
[-1, 1].forEach(function (wa) { ia.caixaR(g.PRETO, wa * (ka / 2 - oa / 2), 0, sa / 2, oa - 0.04, ra, sa - 0.1, 0.01, { k: 1 }); });
ia.caixaR(na, 0, ra, sa / 2 - 0.05, ka - 2 * oa + 0.02, qa - 0.18 - ra, sa - 0.12, 0.03, { k: 1 });
[-1, 1].forEach(function (wa) { ia.caixaR(na, wa * (ka / 2 - oa / 2), ra, sa / 2, oa, qa + 0.16 - ra, sa, 0.07, { k: 2 }); });
ia.caixaR(na, 0, qa - 0.18, 0.12, ka - 2 * oa, ma - 0.06 - (qa - 0.18), 0.24, 0.05, { k: 1 });
var ta = (ka - 2 * oa) / pa;
for (var ua = 0; ua < pa; ua++) {
var va = -ka / 2 + oa + ta * (ua + 0.5);
ia.caixaR(na, va, qa - 0.02, 0.33, ta - 0.015, ma - (qa - 0.02), 0.22, 0.08, { k: 2, rotX: -10 });
ia.caixaR(na, va, ma - 0.17, 0.25, ta - 0.03, 0.16, 0.2, 0.07, { k: 2, rotX: -18 });
(function (wa, xa) { f.gaveta(ia, "assento" + (xa + 1), Math.max(0.15, la - sa) || 0.3, function () { ia.caixaR(na, wa, qa - 0.19, (sa - 0.32) / 2 + 0.36, ta - 0.015, 0.21, sa - 0.33, 0.07, { k: 2 }); }); })(va, ua);
}
return "";
};
J.poltrona = function (ia, ja) {
D(ia, "ra-mob-poltrona", { Largura: K(ja), Profundidade: L(ja), Altura: M(ja), Altura_assento: l(k(ja.Assento, 0.42), 0.34, M(ja) - 0.18), Tecido: ja.Acabamento, Pe: ja.Estrutura });
return "centro";
};
J.longarina = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = l(Math.round(ka / 0.56), 2, 6), oa = ka / na, pa = l(k(ja.Assento, 0.45), 0.4, 0.48), qa = ja.Estrutura, ra = ja.Acabamento;
ia.caixa(qa, 0, pa - 0.1, 0, ka - 0.04, 0.05, 0.06);
[-1, 1].forEach(function (ua) { var va = ua * (ka / 2 - 0.12); ia.caixa(qa, va, 0.02, 0, 0.05, pa - 0.1, 0.05); ia.caixaR(qa, va, 0, 0, 0.06, 0.025, la - 0.04, 0.01, { k: 1 }); });
for (var sa = 0; sa < na; sa++) {
var ta = -ka / 2 + oa * (sa + 0.5);
ia.caixa(qa, ta, pa - 0.05, 0.02, 0.04, 0.03, la * 0.6);
ia.caixaR(ra, ta, pa - 0.03, 0.04, oa - 0.05, 0.05, la * 0.62, 0.02, { k: 2, rotX: -4 });
ia.caixaR(ra, ta, pa + 0.04, -la / 2 + 0.06, oa - 0.06, ma - pa - 0.05, 0.04, 0.02, { k: 2, rotX: -10 });
ia.caixa(qa, ta, pa - 0.02, -la / 2 + 0.03, 0.03, 0.12, 0.03, { rotX: -10 });
}
return "centro";
};
J.puff = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento;
if (Math.abs(ka - la) < 0.12 * ka && ka < 0.75 && !N(ja, /banco|bau/)) {
var oa = Math.min(ka, la) / 2;
ia.torno(na, 0, 0, 0, [[oa * 0.9, 0], [oa * 0.98, 0.02], [oa, ma * 0.25], [oa, ma * 0.75], [oa * 0.97, ma - 0.02], [oa * 0.85, ma], [0, ma]], { seg: 28 });
ia.torno(g.PRETO, 0, ma * 0.5 - 0.004, 0, [[oa + 0.003, 0], [oa + 0.003, 0.008]], { seg: 28, aberto: true });
return "centro";
}
var pa = N(ja, /bau/), qa = l(ma * 0.25, 0.06, 0.14);
E(ia, ja.Estrutura, ka, la, -la / 2, qa + 0.01, 0.07, "palito");
ia.caixaR(pa ? ja.Detalhe : na, 0, qa, 0, ka, ma - qa - 0.1, la, 0.02, { k: 1 });
ia.caixaR(na, 0, ma - 0.12, 0, ka, 0.12, la, 0.04, { k: 2 });
return "centro";
};
J.cadeira = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = l(k(ja.Assento, 0.46), 0.4, 0.5), oa = ja.Acabamento, pa = ja.Estrutura, qa = q(ja.Modelo);
var ra = la / 2, sa = -la / 2 + 0.04;
if (/concha/.test(qa)) {
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (va) { ia.tronco(pa, va[0] * (ka / 2 - 0.08), 0, va[1] * (la / 2 - 0.1), 0.022, 0.022, 0.03, 0.03, na - 0.05, { rotX: va[1] * 8, rotZ: -va[0] * 8 }); });
ia.caixa(g.PRETO, 0, na * 0.45, -la / 2 + 0.1, ka * 0.62, 0.012, 0.012); ia.caixa(g.PRETO, 0, na * 0.45, la / 2 - 0.1, ka * 0.62, 0.012, 0.012);
ia.caixaR(oa, 0, na - 0.05, 0.02, ka - 0.02, 0.05, la * 0.78, 0.022, { k: 3 });
ia.caixaR(oa, 0, na - 0.02, sa + 0.03, ka - 0.04, ma - na + 0.02, 0.05, 0.022, { k: 3, rotX: -12 });
return "centro";
}
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (va) { ia.tronco(pa, va[0] * (ka / 2 - 0.035), 0, va[1] * (la / 2 - 0.04), 0.032, 0.032, 0.026, 0.026, na - 0.06, { rotX: va[1] * -3, rotZ: va[0] * 3 }); });
ia.caixa(pa, 0, na - 0.11, -la / 2 + 0.04, ka - 0.08, 0.04, 0.02); ia.caixa(pa, 0, na - 0.11, la / 2 - 0.04, ka - 0.08, 0.04, 0.02);
ia.caixaR(pa, 0, na - 0.06, 0, ka, 0.03, la - 0.02, 0.008, { k: 1 });
[-1, 1].forEach(function (va) { ia.caixaR(pa, va * (ka / 2 - 0.03), na - 0.06, sa, 0.035, ma - na + 0.06, 0.03, 0.008, { k: 1, rotX: -7 }); });
if (/madeira|ripa|palha/.test(qa)) {
ia.caixaR(/palha/.test(qa) ? g.PALHA : pa, 0, na - 0.035, 0.005, ka - 0.06, 0.03, la - 0.07, 0.01, { k: 1 });
var ta = /palha/.test(qa) ? 1 : 3;
for (var ua = 0; ua < ta; ua++) ia.caixaR(/palha/.test(qa) ? g.PALHA : pa, 0, ma - 0.09 - ua * 0.075 - (ta === 1 ? 0.14 : 0), sa + 0.005, ka - 0.09, ta === 1 ? 0.22 : 0.05, 0.02, 0.006, { k: 1, rotX: -7 });
} else {
ia.caixaR(oa, 0, na - 0.035, 0.01, ka - 0.03, 0.06, la - 0.06, 0.025, { k: 2 });
ia.caixaR(oa, 0, na + 0.09, sa + 0.025, ka - 0.08, ma - na - 0.1, 0.05, 0.02, { k: 2, rotX: -7 });
}
return "centro";
};
J.giratoria = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = l(k(ja.Assento, 0.48), 0.42, 0.56), oa = ja.Acabamento, pa = ja.Estrutura, qa = Math.min(ka, la) / 2 - 0.03;
for (var ra = 0; ra < 5; ra++) {
var sa = (ra * 72 + 18) * Math.PI / 180, ta = Math.cos(sa), ua = Math.sin(sa);
ia.caixaR(pa, ta * qa / 2, 0.055, ua * qa / 2, qa, 0.028, 0.045, 0.01, { k: 1, rotY: -(ra * 72 + 18) });
ia.cil(g.BORRACHA, ta * (qa - 0.01), 0.03, ua * (qa - 0.01), 0.026, 0.05, { seg: 10, rotX: 90, centro: true });
ia.caixa(pa, ta * (qa - 0.01), 0.04, ua * (qa - 0.01), 0.02, 0.03, 0.02);
}
ia.cil(g.CROMO, 0, 0.07, 0, 0.026, na - 0.16, { seg: 12 });
ia.caixa(g.PRETO, 0, na - 0.1, 0, 0.2, 0.03, 0.2);
ia.caixaR(oa, 0, na - 0.08, 0.03, ka - 0.12, 0.08, la * 0.68, 0.03, { k: 2 });
ia.caixa(g.PRETO, 0, na - 0.06, -la / 2 + 0.14, 0.06, 0.25, 0.03, { rotX: -8 });
ia.caixaR(oa, 0, na + 0.08, -la / 2 + 0.1, ka - 0.16, ma - na - 0.08, 0.06, 0.03, { k: 2, rotX: -8 });
[-1, 1].forEach(function (va) { ia.caixa(g.PRETO, va * (ka / 2 - 0.035), na - 0.06, 0.0, 0.025, 0.2, 0.025); ia.caixa(g.PRETO, va * (ka / 2 - 0.06), na - 0.07, 0.0, 0.07, 0.02, 0.025); ia.caixaR(g.PRETO, va * (ka / 2 - 0.025), na + 0.14, 0.0, 0.05, 0.03, 0.26, 0.012, { k: 1 }); });
return "centro";
};
J.visitante = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = l(k(ja.Assento, 0.46), 0.42, 0.5), oa = ja.Acabamento, pa = ja.Estrutura;
if (N(ja, /treno|\bs\b|balanco/)) {
[-1, 1].forEach(function (qa) {
var ra = qa * (ka / 2 - 0.03);
ia.cilH(pa, ra, 0.012, 0, 0.012, la - 0.04, "z", { seg: 8 });
ia.cil(pa, ra, 0, la / 2 - 0.04, 0.012, na - 0.04, { seg: 8 }); ia.cil(pa, ra, 0, -la / 2 + 0.06, 0.012, ma - 0.02, { seg: 8, rotX: -6 });
ia.cilH(pa, ra, na - 0.04, 0.0, 0.012, la - 0.1, "z", { seg: 8 });
});
} else E(ia, pa, ka, la, -la / 2, na - 0.06, 0.04, "tubo");
ia.caixaR(g.PRETO, 0, na - 0.07, 0.01, ka - 0.06, 0.02, la - 0.1, 0.008, { k: 1 });
ia.caixaR(oa, 0, na - 0.06, 0.02, ka - 0.03, 0.07, la - 0.08, 0.025, { k: 2 });
ia.caixaR(oa, 0, na + 0.07, -la / 2 + 0.05, ka - 0.07, ma - na - 0.07, 0.055, 0.025, { k: 2, rotX: -6 });
return "centro";
};
J.banqueta = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = k(ja.Assento, 0);
if (!(na > 0.4)) na = ma > 0.9 ? ma - 0.28 : ma;
na = l(na, 0.45, 0.85);
if (Math.abs(ka - la) > 0.12 * Math.max(ka, la)) {
var oa = ja.Estrutura, pa = ja.Acabamento, qa = Math.min(na, ma);
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (ra) { ia.tronco(oa, ra[0] * (ka / 2 - 0.04), 0, ra[1] * (la / 2 - 0.04), 0.022, 0.022, 0.03, 0.03, qa - 0.05, { rotX: -ra[1] * 5, rotZ: ra[0] * 5 }); });
[-1, 1].forEach(function (ra) { ia.caixa(oa, 0, qa * 0.3, ra * (la / 2 - 0.065), ka - 0.12, 0.018, 0.018); ia.caixa(oa, ra * (ka / 2 - 0.065), qa * 0.3, 0, 0.018, 0.018, la - 0.12); });
ia.caixaR(oa, 0, qa - 0.06, 0, ka - 0.04, 0.025, la - 0.04, 0.008, { k: 1 });
ia.caixaR(pa, 0, qa - 0.045, 0, ka - 0.02, 0.045, la - 0.02, 0.02, { k: 2 });
if (ma > qa + 0.12) { ia.caixa(oa, 0, qa - 0.02, -la / 2 + 0.03, 0.025, ma - qa - 0.06, 0.02, { rotX: -6 }); ia.caixaR(pa, 0, ma - 0.16, -la / 2 + 0.025, ka * 0.8, 0.15, 0.04, 0.015, { k: 2, rotX: -6 }); }
return "centro";
}
f.banqueta(ia, Math.min(na, ma) - 0.005, Math.min(ka, la) * 0.92, ja.Acabamento, ja.Estrutura);
if (ma > na + 0.07) {
ia.caixa(ja.Estrutura, -0.0, na - 0.02, -Math.min(ka, la) / 2 + 0.04, 0.025, ma - na - 0.05, 0.02, { rotX: -8 });
ia.caixaR(ja.Acabamento, 0, ma - 0.16, -Math.min(ka, la) / 2 + 0.03, Math.min(ka, la) * 0.78, 0.15, 0.04, 0.015, { k: 2, rotX: -8 });
}
return "centro";
};
J.varanda = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja);
if (N(ja, /cadeira|poltrona/)) {
var na = 0.43, oa = ja.Estrutura;
E(ia, oa, ka, la, -la / 2, na - 0.04, 0.05, "tubo");
ia.caixaR(oa, 0, na - 0.05, 0, ka - 0.02, 0.03, la - 0.04, 0.012, { k: 1 });
for (var pa = 0; pa < 7; pa++) ia.cil(n.RATTAN, -ka / 2 + 0.05 + pa * (ka - 0.1) / 6, na - 0.02, -la / 2 + 0.05, 0.006, ma - na, { seg: 6, rotX: -10 });
ia.caixaR(oa, 0, ma - 0.04, -la / 2 + 0.01, ka - 0.04, 0.03, 0.03, 0.01, { k: 1, rotX: -10 });
ia.caixaR(ja.Acabamento, 0, na - 0.02, 0.02, ka - 0.08, 0.07, la - 0.12, 0.03, { k: 2 });
return "centro";
}
var qa = Math.min(ka, la) / 2;
ia.prisma(ja.Detalhe, 0, ma - 0.025, 0, c.contornoElipse(ka / 2, la / 2, 40), 0.025);
ia.torno(ja.Estrutura, 0, 0, 0, [[qa * 0.6, 0], [qa * 0.6, 0.015], [0.05, 0.04], [0.035, ma - 0.06], [0.12, ma - 0.025]], { seg: 20 });
return "centro";
};
J.mesaCentro = function (ia, ja) {
var ka = N(ja, /redond/) ? "redonda" : (N(ja, /oval|organic/) ? "oval" : "retangular");
D(ia, "ra-mob-mesa-centro", { Formato: ka, Largura: K(ja), Profundidade: L(ja), Altura: M(ja), Espessura_tampo: l(k(ja.Espessura_tampo, 0.03), 0.015, 0.08), Tampo: ja.Acabamento, Estrutura: ja.Estrutura });
return "centro";
};
J.mesaLateral = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = 0.025;
if (N(ja, /quadrad|retangul|cubo/)) { ia.caixaR(ja.Acabamento, 0, ma - na, 0, ka, na, la, 0.004, { k: 1 }); E(ia, ja.Estrutura, ka, la, -la / 2, ma - na, 0.03, "quadrado"); ia.caixa(ja.Estrutura, 0, ma * 0.3, 0, ka - 0.04, 0.015, la - 0.04); return "centro"; }
ia.prisma(ja.Acabamento, 0, ma - na, 0, c.contornoElipse(ka / 2, la / 2, 36), na);
if (N(ja, /3 pes|tripe|palito/)) { [0, 120, 240].forEach(function (oa) { var pa = oa * Math.PI / 180; ia.tronco(ja.Estrutura, Math.cos(pa) * ka * 0.32, 0, Math.sin(pa) * la * 0.32, 0.02, 0.02, 0.028, 0.028, ma - na, { rotZ: -Math.cos(pa) * 7, rotX: Math.sin(pa) * 7 }); }); }
else ia.torno(ja.Estrutura, 0, 0, 0, [[Math.min(ka, la) * 0.36, 0], [Math.min(ka, la) * 0.36, 0.012], [0.03, 0.03], [0.022, ma - na - 0.03], [0.07, ma - na]], { seg: 18 });
return "centro";
};
function O(ia, ja, ka, la, ma, na, oa) {
var pa = ja.Estrutura;
if (oa === "pedestal") {
var qa = Math.min(ka, la) * 0.3;
ia.torno(pa, 0, 0, 0, [[qa, 0], [qa, 0.02], [qa * 0.4, 0.06], [0.06, 0.2], [0.05, ma - na - 0.12], [qa * 0.6, ma - na]], { seg: 24, ez: la / ka });
} else if (oa === "cavalete") {
[-1, 1].forEach(function (ra) {
var sa = ra * (ka / 2 - Math.min(0.3, ka * 0.18));
ia.caixa(pa, sa, 0, 0, 0.05, 0.03, la - 0.16); ia.caixa(pa, sa, ma - na - 0.03, 0, 0.05, 0.03, la - 0.16);
ia.caixa(pa, sa, 0.03, -la / 2 + 0.16, 0.05, ma - na - 0.06, 0.05, { rotX: 8 }); ia.caixa(pa, sa, 0.03, la / 2 - 0.16, 0.05, ma - na - 0.06, 0.05, { rotX: -8 });
});
ia.caixa(pa, 0, ma - na - 0.03, 0, ka - 2 * Math.min(0.3, ka * 0.18), 0.03, 0.05);
} else if (oa === "painel") {
[-1, 1].forEach(function (ra) { ia.caixa(pa, ra * (ka / 2 - 0.12), 0, 0, 0.03, ma - na, la - 0.2); });
ia.caixa(pa, 0, ma - na - 0.32, 0, ka - 0.27, 0.3, 0.02);
} else {
ia.caixa(ja.Acabamento, 0, ma - na - 0.07, 0, ka - 0.2, 0.07, la - 0.2);
[-1, 1].forEach(function (ra) { [-1, 1].forEach(function (sa) { ia.tronco(pa, ra * (ka / 2 - 0.1), 0, sa * (la / 2 - 0.1), 0.045, 0.045, 0.065, 0.065, ma - na); }); });
}
}
J.mesaJantar = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = l(k(ja.Espessura_tampo, 0.035), 0.018, 0.08), oa = q(ja.Modelo);
var pa = /redond|oval/.test(oa) || (Math.abs(ka - la) < 0.05 && /redond/.test(oa));
if (pa) ia.prisma(ja.Acabamento, 0, ma - na, 0, c.contornoElipse(ka / 2, la / 2, 48), na);
else ia.caixaR(ja.Acabamento, 0, ma - na, 0, ka, na, la, Math.min(0.01, na / 3), { k: 2 });
O(ia, ja, ka, la, ma, na, /pedestal|tulipa|redond/.test(oa) ? "pedestal" : (/cavalete|trapezio|\bx\b/.test(oa) ? "cavalete" : "pes"));
return "centro";
};
J.mesaReuniao = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = 0.03, oa = q(ja.Modelo);
if (/redond/.test(oa) || Math.abs(ka - la) < 0.06) { ia.prisma(ja.Acabamento, 0, ma - na, 0, c.contornoElipse(ka / 2, la / 2, 48), na); O(ia, ja, ka, la, ma, na, "pedestal"); return "centro"; }
ia.caixaR(ja.Acabamento, 0, ma - na, 0, ka, na, la, 0.006, { k: 1 });
if (ka > 2.6) { O(ia, ja, ka, la, ma, na, "painel"); ia.caixa(ja.Estrutura, 0, 0, 0, 0.03, ma - na, la - 0.3); } else O(ia, ja, ka, la, ma, na, "painel");
ia.caixa(g.PRETO, 0, ma - 0.002, 0, 0.3, 0.004, 0.12); ia.caixa(g.INOX, 0, ma, 0, 0.28, 0.003, 0.1);
return "centro";
};
J.escrivaninha = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja);
if (N(ja, /\bl\b|em l|canto/) && la > 0.95) {
var na = 0.025, oa = Math.min(0.7, la * 0.45), pa = Math.min(0.6, ka * 0.35);
ia.caixaR(ja.Acabamento, 0, ma - na, oa / 2, ka, na, oa, 0.004, { k: 1 });
ia.caixaR(ja.Acabamento, ka / 2 - pa / 2, ma - na, oa + (la - oa) / 2, pa, na, la - oa, 0.004, { k: 1 });
ia.caixa(ja.Estrutura, -ka / 2 + 0.025, 0, oa / 2, 0.03, ma - na, oa - 0.06);
ia.caixa(ja.Estrutura, ka / 2 - pa / 2, 0, la - 0.025, pa - 0.06, ma - na, 0.03);
ia.caixa(ja.Estrutura, 0, ma - na - 0.3, 0.02, ka - 0.1, 0.26, 0.015);
return "";
}
D(ia, "ra-mob-escrivaninha", { Largura: ka, Profundidade: la, Altura: ma, Com_cadeira: false, Tampo: ja.Acabamento, Estrutura: ja.Estrutura });
return "";
};
J.recepcao = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = ja.Detalhe, pa = 0.74;
ia.caixa(g.PRETO, 0, 0, la - 0.06, ka - 0.04, 0.06, 0.05);
ia.caixaR(na, 0, 0.06, la - 0.05, ka, ma - 0.06 - 0.03, 0.05, 0.004, { k: 1 });
ia.caixaR(oa, 0, ma - 0.03, la - 0.15, ka + 0.0, 0.03, 0.3, 0.004, { k: 1 });
[-1, 1].forEach(function (qa) { ia.caixa(na, qa * (ka / 2 - 0.025), 0, (la - 0.05) / 2, 0.05, pa, la - 0.05); });
ia.caixaR(na, 0, pa - 0.03, (la - 0.08) / 2, ka - 0.02, 0.03, la - 0.08, 0.004, { k: 1 });
ia.caixa(n.MDF_GRAF, 0, ma * 0.35, la + 0.002 - 0.0, ka * 0.8, 0.04, 0.004);
return "";
};
J.maca = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Estrutura, oa = ja.Acabamento, pa = ma - 0.08, qa = la / 2 - 0.5;
E(ia, na, ka, la, -la / 2, pa - 0.03, 0.05, "tubo");
[-1, 1].forEach(function (ra) { ia.cilH(na, ra * (ka / 2 - 0.05), 0.15, 0, 0.012, la - 0.1, "z", { seg: 8 }); ia.cilH(na, ra * (ka / 2 - 0.05), pa - 0.03, 0, 0.014, la - 0.1, "z", { seg: 8 }); });
ia.caixaR(na, 0, pa - 0.03, 0, ka - 0.02, 0.03, la, 0.01, { k: 1 });
ia.caixaR(oa, 0, pa, 0.25, ka, 0.08, la - 0.5, 0.03, { k: 2 });
ia.caixaR(oa, 0, pa, qa - 0.25 + 0.02, ka, 0.08, 0.5, 0.03, { k: 2, rotX: 14 });
ia.caixa(g.PRETO, 0, pa - 0.2, -la / 2 + 0.05, ka * 0.7, 0.015, 0.02);
return "centro";
};
J.rack = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = ja.Detalhe, pa = Math.min(0.55, ma);
if (ma > 1.0) {
ia.caixa(na, 0, 0, 0.0125, ka, ma, 0.025);
var qa = Math.floor(ka / 0.07); for (var ra = 0; ra < qa; ra++) ia.caixa(na, -ka / 2 + (ka - qa * 0.07) / 2 + 0.035 + ra * 0.07, 0, 0.0375, 0.035, ma, 0.02);
var sa = 0.25, ta = Math.min(0.42, ma * 0.22), ua = Math.max(0.2, la - 0.05);
ia.caixaR(na, 0, sa, 0.05 + ua / 2, ka * 0.92, ta, ua, 0.005, { k: 1 });
var va = Math.max(2, Math.round(ka * 0.92 / 0.6)), wa = ka * 0.92 / va;
for (var xa = 0; xa < va; xa++) { var ya = -ka * 0.46 + wa * (xa + 0.5); if (xa === 1 && va >= 3) continue; G(ia, "porta" + (xa + 1), oa, ya, sa + 0.01, 0.05 + ua, wa - 0.01, ta - 0.02, xa % 2 ? 1 : -1, "liso", null); }
ia.caixa(g.GRAFITE, 0, sa + ta + 0.45, 0.05 + 0.11, ka * 0.6, 0.02, 0.22);
return "";
}
var za = l(ma * 0.25, 0.08, 0.2), Aa = ma - za;
E(ia, ja.Estrutura, ka, la, 0, za + 0.005, 0.08, N(ja, /palito|madeira/) ? "palito" : "quadrado");
ia.caixaR(na, 0, za, la / 2, ka, Aa, la, 0.006, { k: 1 });
var Ba = Math.max(2, Math.round(ka / 0.55)), Ca = ka / Ba;
for (var Da = 0; Da < Ba; Da++) {
var Ea = -ka / 2 + Ca * (Da + 0.5);
if (Da === Math.floor(Ba / 2) && Ba >= 3) { ia.caixa(g.GRAFITE, Ea, za + 0.02, la - 0.02 - (la - 0.06) / 2 + 0.0, Ca - 0.03, Aa - 0.04, 0.01); ia.caixa(na, Ea, za + Aa / 2, la / 2, Ca - 0.04, 0.018, la - 0.04); continue; }
if (N(ja, /gaveta/) && Da === 0) H(ia, "gaveta" + (Da + 1), oa, Ea, za + 0.01, la, Ca - 0.012, Aa - 0.02, la - 0.06, ja.Estrutura);
else G(ia, "porta" + (Da + 1), oa, Ea, za + 0.01, la, Ca - 0.012, Aa - 0.02, Da % 2 ? 1 : -1, N(ja, /ripad|friso/) ? "friso" : "liso", null);
}
return "";
};
J.aparador = function (ia, ja) {
D(ia, "ra-mob-aparador", { Comprimento: K(ja), Profundidade: L(ja), Altura: M(ja), Altura_pe: l(M(ja) * 0.18, 0.08, 0.2), Corpo: ja.Acabamento, Tampo: ja.Detalhe });
return "";
};
J.buffet = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = l(ma * 0.17, 0.08, 0.2), pa = ma - oa, qa = 0.025;
E(ia, ja.Estrutura, ka, la, 0, oa + 0.005, 0.07, "palito");
ia.caixaR(na, 0, oa, la / 2, ka, pa - qa, la - 0.01, 0.005, { k: 1 });
ia.caixaR(ja.Detalhe, 0, ma - qa, la / 2, ka, qa, la, 0.004, { k: 1 });
var ra = Math.max(2, Math.round(ka / 0.5)), sa = ka / ra, ta = Math.min(0.16, pa * 0.22);
for (var ua = 0; ua < ra; ua++) {
var va = -ka / 2 + sa * (ua + 0.5);
if (N(ja, /adega|bar|garraf/) && ua === ra - 1) {
ia.caixa(g.PRETO, va, oa + 0.02, la - 0.02 - 0.3, sa - 0.03, pa - qa - 0.04, 0.01);
for (var wa = 0; wa < 4; wa++) ia.caixa(na, va, oa + 0.04 + wa * (pa - qa - 0.08) / 4, la / 2, sa - 0.04, 0.012, la - 0.04);
continue;
}
H(ia, "gaveta" + (ua + 1), na, va, oa + pa - qa - ta - 0.005, la, sa - 0.01, ta, la - 0.08, null);
G(ia, "porta" + (ua + 1), na, va, oa + 0.01, la, sa - 0.01, pa - qa - ta - 0.03, ua % 2 ? 1 : -1, "friso", ja.Estrutura);
}
return "";
};
J.criado = function (ia, ja) {
D(ia, "ra-mob-criado", { Largura: K(ja), Profundidade: L(ja), Altura: M(ja), Altura_pe: l(M(ja) * 0.22, 0.06, 0.2), Corpo: ja.Acabamento });
return "";
};
J.cabeceira = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = Math.min(la, 0.12), pa = l(Math.round(ka / 0.3), 3, 10), qa = ka / pa, ra = oa * 0.4, sa = oa - ra;
ia.caixa(ja.Detalhe, 0, 0, ra / 2, ka, ma, ra);
for (var ta = 0; ta < pa; ta++) ia.caixaR(na, -ka / 2 + qa * (ta + 0.5), ma * 0.32, ra + sa / 2, qa - 0.008, ma * 0.68 - 0.005, sa, Math.min(0.022, sa / 2.2), { k: 2 });
if (la > 0.2) [-1, 1].forEach(function (ua) { ia.caixaR(ja.Detalhe, ua * (ka / 2 - 0.25), 0.45, la / 2, 0.5, 0.2, la, 0.004, { k: 1 }); });
return "";
};
J.guardaRoupa = function (ia, ja) {
var ka = K(ja), la = q(ja.Modelo), ma = /correr/.test(la), na = /(\d+)\s*portas?/.exec(la), oa = na ? +na[1] : (ma ? (ka > 2.2 ? 3 : 2) : Math.max(2, Math.round(ka / 0.45)));
D(ia, "ra-mob-guarda-roupa", { Largura: ka, Profundidade: L(ja), Altura: M(ja), Altura_bagageiro: M(ja) > 2.1 ? 0.4 : 0, Tipo_porta: ma ? "correr" : "abrir", Portas: l(oa, 2, 8),
Corpo: ja.Detalhe, Frente: ja.Acabamento, Espelho: /espelh/.test(la) });
return "";
};
J.comoda = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = l(ma * 0.1, 0.05, 0.14), pa = ma - oa, qa = N(ja, /sapateir/);
E(ia, ja.Estrutura, ka, la, 0, oa + 0.005, 0.05, "quadrado");
ia.caixaR(na, 0, oa, la / 2, ka, pa, la - 0.01, 0.005, { k: 1 });
var ra = ka > 1.1 ? 2 : 1, sa = l(Math.round(pa / (qa ? 0.3 : 0.2)), 2, 9), ta = ka / ra, ua = pa / sa;
for (var va = 0; va < ra; va++) for (var wa = 0; wa < sa; wa++) {
var xa = -ka / 2 + ta * (va + 0.5), ya = oa + 0.008 + wa * ua, za = (qa ? "porta" : "gaveta") + (va * sa + wa + 1);
if (qa) { (function (Aa, Ba, Ca) { ia.parte(Ca, { tipo: "basculante", eixo: [Aa, Ba, la + 0.009], angulo: 35, sentido: 1 }, function () { f.porta(ia, na, Aa, Ba, la - 0.005, ta - 0.01, ua - 0.012, 0.018, "liso"); f.cava(ia, Aa, Ba + ua - 0.04, la + 0.013, ta * 0.5); }); })(xa, ya, za); }
else H(ia, za, na, xa, ya, la - 0.005, ta - 0.01, ua - 0.012, la - 0.08, ja.Detalhe === na ? null : ja.Detalhe);
}
return "";
};
J.estante = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = 0.02, pa = l(Math.round(ma / 0.36), 2, 8), qa = ka > 1.1 ? 2 : 1;
ia.caixa(na, -ka / 2 + oa / 2, 0, la / 2, oa, ma, la); ia.caixa(na, ka / 2 - oa / 2, 0, la / 2, oa, ma, la);
ia.caixa(na, 0, 0, 0.004, ka - 2 * oa, ma, 0.008);
if (qa === 2) ia.caixa(na, 0, 0, la / 2, oa, ma - oa, la - 0.01);
for (var ra = 0; ra <= pa; ra++) {
var sa = ra === 0 ? 0.04 : (ra === pa ? ma - oa : 0.04 + ra * (ma - 0.04 - oa) / pa);
ia.caixa(na, 0, sa, la / 2, ka - 2 * oa, oa, la - 0.005);
if (ra < pa && (ra % 2 === 0 || ra === 1)) I(ia, -ka / 2 + oa + 0.02, (qa === 2 && ra % 2 ? 0 : ka / 2 - oa - 0.03), sa + oa, la / 2 + 0.01, la, 11 + ra);
}
ia.caixa(na, 0, 0, la - 0.01, ka - 2 * oa, 0.04, 0.02);
return "";
};
J.estanteMetal = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Estrutura, oa = ja.Acabamento, pa = l(Math.round(ma / 0.4), 2, 6);
[[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(function (ua) { ia.caixa(na, ua[0] * (ka / 2 - 0.0125), 0, ua[1] ? la - 0.0125 : 0.0125, 0.025, ma, 0.025); });
for (var qa = 0; qa < pa; qa++) { var ra = 0.08 + qa * (ma - 0.11) / (pa - 1); ia.caixa(oa, 0, ra, la / 2, ka - 0.01, 0.025, la - 0.01); ia.caixa(na, 0, ra - 0.025, la - 0.0125, ka - 0.05, 0.025, 0.012); ia.caixa(na, 0, ra - 0.025, 0.0125, ka - 0.05, 0.025, 0.012); }
var sa = Math.atan2(ma - 0.2, ka - 0.06) * 180 / Math.PI, ta = Math.sqrt(Math.pow(ma - 0.2, 2) + Math.pow(ka - 0.06, 2));
ia.cil(na, 0, ma / 2, 0.006, 0.004, ta, { seg: 6, centro: true, rotZ: 90 - sa });
ia.cil(na, 0, ma / 2, 0.006, 0.004, ta, { seg: 6, centro: true, rotZ: -(90 - sa) });
return "";
};
J.nicho = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento;
if (ma < 0.08) { ia.caixaR(na, 0, 0, la / 2, ka, ma, la, 0.003, { k: 1 }); return ""; }
var oa = l(Math.round(ka / Math.max(0.2, ma)), 1, 4), pa = ka / oa;
for (var qa = 0; qa < oa; qa++) F(ia, na, pa - 0.002, la, 0, ma, 0.015), ia.empilhar(0, 0, 0, 0), ia.desempilhar();
if (oa > 1) { ia.ordem.length = 0; ia.grupos = {}; ia.env = null; ia.tri = 0; for (var ra = 0; ra < oa; ra++) ia.grupo(-ka / 2 + pa * (ra + 0.5), 0, 0, 0, function (sa) { F(sa, na, pa - 0.004, la, 0, ma, 0.015); }); }
return "";
};
J.gaveteiro = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = 0.06, pa = ma - oa;
[[-1, 0.06], [1, 0.06], [-1, la - 0.06], [1, la - 0.06]].forEach(function (ta) { ia.cil(g.BORRACHA, ta[0] * (ka / 2 - 0.05), 0.025, ta[1], 0.025, 0.025, { seg: 10, rotZ: 90, centro: true }); ia.caixa(g.PRETO, ta[0] * (ka / 2 - 0.05), 0.04, ta[1], 0.02, 0.02, 0.02); });
ia.caixaR(na, 0, oa, la / 2, ka, pa, la, 0.004, { k: 1 });
var qa = [0.15, 0.15, pa - 0.33];
var ra = oa + 0.01;
for (var sa = 2; sa >= 0; sa--) { H(ia, "gaveta" + (3 - sa), ja.Detalhe, 0, ra, la, ka - 0.02, qa[sa] - 0.01, la - 0.08, null); ra += qa[sa]; }
return "";
};
J.armario = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = 0.06;
ia.caixa(g.PRETO, 0, 0, la / 2 - 0.02, ka - 0.04, oa, la - 0.05);
ia.caixaR(na, 0, oa, la / 2, ka, ma - oa, la - 0.01, 0.004, { k: 1 });
var pa = Math.max(2, Math.round(ka / 0.45)), qa = ka / pa, ra = ma > 1.3 ? 2 : 1, sa = (ma - oa - 0.01) / ra;
for (var ta = 0; ta < ra; ta++) for (var ua = 0; ua < pa; ua++) G(ia, "porta" + (ta * pa + ua + 1), ja.Detalhe, -ka / 2 + qa * (ua + 0.5), oa + 0.005 + ta * sa, la - 0.005, qa - 0.008, sa - 0.008, ua % 2 ? 1 : -1, "liso", ja.Estrutura);
return "";
};
J.vitrine = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Estrutura, oa = ja.Acabamento, pa = ma < 1.2 ? ma * 0.55 : 0.12;
ia.caixaR(oa, 0, 0, la / 2, ka, pa, la, 0.004, { k: 1 });
var qa = ma - pa - 0.04;
[[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(function (ta) { ia.caixa(na, ta[0] * (ka / 2 - 0.01), pa, ta[1] ? la - 0.01 : 0.01, 0.02, qa, 0.02); });
ia.caixa(n.VIDRO, 0, pa, la - 0.004, ka - 0.04, qa, 0.006); ia.caixa(n.VIDRO, -ka / 2 + 0.004, pa, la / 2, 0.006, qa, la - 0.04); ia.caixa(n.VIDRO, ka / 2 - 0.004, pa, la / 2, 0.006, qa, la - 0.04);
ia.caixa(g.ESPELHO, 0, pa, 0.004, ka - 0.04, qa, 0.006);
var ra = l(Math.round(qa / 0.4), 1, 4); for (var sa = 1; sa <= ra; sa++) ia.caixa(n.VIDRO, 0, pa + sa * qa / (ra + 1), la / 2, ka - 0.05, 0.008, la - 0.05);
ia.caixaR(oa, 0, ma - 0.04, la / 2, ka, 0.04, la, 0.004, { k: 1 });
return "";
};
J.cabideiro = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = ja.Estrutura, pa;
if (ma > 1.4 && ka < 0.7) {
ia.cil(oa, 0, 0, 0, Math.min(ka, la) / 2 - 0.01, 0.025, { seg: 24 }); ia.cil(na, 0, 0.025, 0, 0.018, ma - 0.06, { seg: 10 }); ia.elipsoide(na, 0, ma - 0.025, 0, 0.025, 0.025, 0.025, { seg: 10 });
for (pa = 0; pa < 6; pa++) { var qa = pa * 60 * Math.PI / 180, ra = ma - 0.12 - (pa % 2) * 0.12; ia.cil(oa, Math.cos(qa) * 0.05, ra, Math.sin(qa) * 0.05, 0.008, 0.12, { seg: 6, rotZ: -Math.cos(qa) * 55, rotX: Math.sin(qa) * 55 }); }
return "centro";
}
var sa = Math.min(0.48, ma);
E(ia, oa, ka, la, 0, Math.max(0.05, sa - 0.04), 0.04, "quadrado");
ia.caixaR(na, 0, sa - 0.04, la / 2, ka, 0.04, la, 0.004, { k: 1 });
ia.caixa(na, 0, 0.12, la / 2, ka - 0.06, 0.02, la - 0.04);
if (ma > 0.9) { ia.caixa(na, 0, ma - 0.45, 0.01, ka, 0.45, 0.02); for (pa = 0; pa < Math.max(3, Math.round(ka / 0.2)); pa++) ia.cil(oa, -ka / 2 + 0.1 + pa * (ka - 0.2) / Math.max(2, Math.round(ka / 0.2) - 1), ma - 0.22, 0.02, 0.008, 0.08, { seg: 6, rotX: 70 }); }
return "";
};
J.tanque = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = Math.min(0.3, ma * 0.45), oa = ma - na, pa = ja.Detalhe;
if (ma > 0.6) {
ia.caixa(g.PRETO, 0, 0, la / 2 - 0.02, ka - 0.04, 0.08, la - 0.06);
ia.caixaR(ja.Acabamento, 0, 0.08, la / 2, ka, oa - 0.08, la - 0.02, 0.004, { k: 1 });
G(ia, "porta1", ja.Acabamento, 0, 0.09, la - 0.01, ka - 0.02, oa - 0.11, -1, "liso", g.CROMO);
} else { ia.torno(pa, 0, 0, la * 0.4, [[0.14, 0], [0.12, 0.05], [0.1, oa * 0.5], [0.13, oa]], { seg: 20, ez: 0.7 }); }
var qa = c.contornoRR(ka, la, 0.03, 4), ra = c.contornoRR(ka - 0.06, la * 0.62, 0.04, 4);
ia.bandeja(pa, pa, 0, oa, la / 2, qa, ra.map(function (ta) { return [ta[0], ta[1] + la * 0.14]; }), na, 0.03);
for (var sa = 0; sa < 6; sa++) ia.caixa(pa, 0, ma - 0.02, la / 2 - la * 0.3 + sa * 0.022, ka - 0.1, 0.012, 0.01);
return "";
};
J.cama = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento;
if (ma >= 0.75) {
D(ia, "ra-mob-cama", { Largura_colchao: ka - 0.22, Comprimento_colchao: la - 0.16, Altura_base: 0.3, Altura_colchao: l(k(ja.Altura_colchao, 0.26), 0.15, 0.35), Altura_cabeceira: ma,
Travesseiros: ka > 1.8 ? 4 : (ka < 1.2 ? 1 : 2), Base: na, Cabeceira: ja.Detalhe });
return "";
}
[[-1, 0.12], [1, 0.12], [-1, la - 0.12], [1, la - 0.12]].forEach(function (qa) { ia.cil(g.PRETO, qa[0] * (ka / 2 - 0.08), 0, qa[1], 0.03, 0.08, { r2: 0.022, seg: 10 }); });
var oa = ma < 0.45 ? ma - 0.07 : Math.min(0.3, ma * 0.5);
ia.caixaR(na, 0, 0.07, la / 2, ka, oa, la, 0.025, { k: 2 });
if (ma >= 0.45) {
var pa = ma - 0.12;
ia.caixaR(g.COLCHAO, 0, 0.07 + oa, la / 2, ka - 0.02, Math.max(0.08, pa - 0.07 - oa), la - 0.02, 0.05, { k: 2 });
ia.caixaR(g.ROUPA, 0, pa - 0.01, la / 2 + 0.02, ka, 0.03, la - 0.06, 0.012, { k: 1 });
ia.caixaR(ja.Detalhe, 0, pa - 0.005, la * 0.68, ka + 0.02, 0.04, la * 0.55, 0.02, { k: 2 });
ia.caixaR(g.ROUPA, -ka / 4 + 0.02, pa + 0.02, 0.32, Math.min(0.62, ka / 2 - 0.08), 0.1, 0.38, 0.045, { k: 2 });
if (ka > 1.2) ia.caixaR(g.ROUPA, ka / 4 - 0.02, pa + 0.02, 0.32, Math.min(0.62, ka / 2 - 0.08), 0.1, 0.38, 0.045, { k: 2 });
}
return "";
};
J.beliche = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = 0.06, pa;
var qa = ma > 1.3 ? [0.25, ma - 0.62] : [Math.min(0.2, ma * 0.25)], ra = ma < 0.75;
[[-1, 0], [1, 0], [-1, 1], [1, 1]].forEach(function (ua) { ia.caixa(na, ua[0] * (ka / 2 - oa / 2), 0, ua[1] ? la - oa / 2 : oa / 2, oa, ma, oa); });
qa.forEach(function (ua) {
ia.caixa(na, 0, ua, oa / 2, ka - 2 * oa, 0.12, 0.025); ia.caixa(na, 0, ua, la - oa / 2, ka - 2 * oa, 0.12, 0.025);
ia.caixa(na, -ka / 2 + oa / 2, ua, la / 2, 0.025, 0.12, la - 2 * oa); ia.caixa(na, ka / 2 - oa / 2, ua, la / 2, 0.025, 0.12, la - 2 * oa);
var va = Math.min(0.16, ma - ua - 0.08);
ia.caixaR(g.COLCHAO, 0, ua + 0.04, la / 2, ka - 2 * oa - 0.01, va, la - 2 * oa - 0.01, Math.min(0.04, va / 2.5), { k: 2 });
ia.caixaR(g.ROUPA, 0, ua + 0.03 + va, la / 2 + 0.05, ka - 2 * oa, 0.03, la - 2 * oa - 0.2, 0.012, { k: 1 });
});
if (ra) return "";
var sa = qa[qa.length - 1];
ia.caixa(na, 0, sa + 0.12, la - oa / 2, ka - 2 * oa, 0.04, 0.03); ia.caixa(na, 0, sa + 0.3, la - oa / 2, ka - 2 * oa, 0.04, 0.03);
for (pa = 0; pa < 4; pa++) ia.caixa(na, -ka / 2 + oa + 0.05 + pa * (ka - 2 * oa - 0.1) / 3, sa + 0.12, la - oa / 2, 0.025, 0.2, 0.025);
if (qa.length > 1) { var ta = ka / 2 - oa / 2; for (pa = 1; pa <= 4; pa++) ia.cilH(na, ta + 0.0, pa * (sa / 4.2), la * 0.2, 0.014, 0.36, "z", { seg: 8 }); }
return "";
};
J.colchao = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = Math.min(0.06, ma * 0.25);
ia.caixaR(g.COLCHAO, 0, 0, la / 2, ka, ma - na, la, 0.035, { k: 2 });
ia.caixaR(ja.Acabamento, 0, (ma - na) * 0.15, la / 2, ka + 0.004, (ma - na) * 0.7, la + 0.004, 0.02, { k: 1 });
ia.caixaR(g.COLCHAO, 0, ma - na - 0.005, la / 2, ka - 0.01, na + 0.005, la - 0.01, Math.min(0.03, na / 2), { k: 2 });
[-1, 1].forEach(function (oa) { ia.caixa(g.ROUPA, oa * (ka / 2 + 0.002), (ma - na) * 0.5, la / 2, 0.006, 0.03, 0.14); });
return "";
};
J.geladeira = function (ia, ja) {
var ka = q(ja.Modelo), la = /side/.test(ka) ? "sidebyside" : (/french/.test(ka) ? "frenchdoor" : (/inverse|bottom/.test(ka) ? "inverse" : "duplex"));
if (!D(ia, "ra-coz-geladeira", { Largura: K(ja), Altura: M(ja), Profundidade: L(ja), Modelo: la, Acabamento: ja.Acabamento })) {
ia.caixaR(ja.Acabamento, 0, 0, L(ja) / 2, K(ja), M(ja), L(ja), 0.01, { k: 1 });
}
return "";
};
J.lavadora = function (ia, ja) {
if (!D(ia, "ra-coz-lavadora", { Largura: K(ja), Altura: M(ja), Profundidade: L(ja), Modelo: N(ja, /superior|tanquinho|top/) ? "superior" : "frontal", Corpo: ja.Acabamento })) ia.caixaR(ja.Acabamento, 0, 0, L(ja) / 2, K(ja), M(ja), L(ja), 0.01, { k: 1 });
return "";
};
J.fogao = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = /(\d)\s*(bocas|queimadores|zonas)/.exec(q(ja.Modelo)), pa = oa ? +oa[1] : (ka > 0.7 ? 5 : 4), qa;
function ra(ua, va, wa, xa) {
ia.caixaR(/inducao|vitro/.test(q(ja.Modelo)) ? g.TELA : g.FUME, 0, ua, xa + wa / 2, va, 0.006, wa, 0.003, { k: 1 });
var ya = pa === 5 ? [[-0.3, -0.25], [0.3, -0.25], [-0.3, 0.25], [0.3, 0.25], [0, 0]] : (pa === 2 ? [[-0.25, 0], [0.25, 0]] : [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]]);
var za = /inducao|vitro|eletric/.test(q(ja.Modelo));
ya.slice(0, pa).forEach(function (Aa) {
var Ba = Aa[0] * va, Ca = xa + wa / 2 + Aa[1] * wa, Da = Math.min(va, wa) * (Aa[0] === 0 && Aa[1] === 0 ? 0.11 : 0.085);
if (za) { ia.torno(g.CROMO, Ba, ua + 0.006, Ca, [[Da, 0], [Da, 0.0008], [Da - 0.004, 0.0008], [Da - 0.004, 0]], { seg: 24, aberto: false }); return; }
ia.cil(g.PRETO, Ba, ua + 0.006, Ca, Da * 0.62, 0.014, { seg: 16 }); ia.cil(g.PRETO, Ba, ua + 0.02, Ca, Da * 0.36, 0.008, { seg: 14 });
[0, 90].forEach(function (Ea) { ia.caixa(g.PRETO, Ba, ua + 0.024, Ca, Ea ? 0.012 : Da * 2.2, 0.012, Ea ? Da * 2.2 : 0.012); });
});
}
if (ma < 0.3) { var sa = Math.max(0.01, ma - 0.036); ra(sa, ka, la, 0); ia.caixa(g.PRETO, 0, 0, la / 2, ka - 0.06, sa, la - 0.06); for (qa = 0; qa < pa; qa++) ia.cil(g.INOX, -ka / 2 + 0.08 + qa * 0.04, sa + 0.006, la - 0.04, 0.008, 0.004, { seg: 10 }); return ""; }
var ta = 0.88 > ma - 0.02 ? ma - 0.06 : 0.86;
ia.caixa(g.PRETO, 0, 0, la / 2 - 0.01, ka - 0.04, 0.08, la - 0.05);
ia.caixaR(na, 0, 0.08, la / 2, ka, ta - 0.08, la, 0.004, { k: 1 });
ia.parte("porta_forno", { tipo: "basculante", eixo: [0, 0.12, la + 0.01], angulo: 85, sentido: 1 }, function () {
ia.caixaR(na, 0, 0.12, la + 0.0, ka - 0.04, ta - 0.32, 0.02, 0.004, { k: 1 }); ia.caixa(g.FUME, 0, 0.18, la + 0.016, ka - 0.18, ta - 0.48, 0.008);
ia.cilH(g.INOX, 0, ta - 0.24, la + 0.06, 0.012, ka - 0.16, "x", { seg: 8 });
[-1, 1].forEach(function (ua) { ia.cilH(g.INOX, ua * (ka / 2 - 0.1), ta - 0.24, la + 0.03, 0.007, 0.06, "z", { seg: 5 }); });
});
ia.caixa(g.GRAFITE, 0, 0.09, la + 0.001, ka - 0.1, 0.03, 0.003);
ia.caixa(g.PRETO, 0, ta - 0.17, la - 0.06 + 0.07, ka - 0.04, 0.13, 0.004);
for (qa = 0; qa < pa + 1; qa++) ia.cilH(g.INOX, -ka / 2 + 0.08 + qa * (ka - 0.16) / pa, ta - 0.1, la + 0.03, 0.02, 0.03, "z", { seg: 12 });
ra(ta, ka - 0.02, la - 0.04, 0.0);
if (ma > ta + 0.05) ia.caixa(n.VIDRO, 0, ta, 0.03, ka - 0.02, ma - ta, 0.008);
return "";
};
J.forno = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = N(ja, /micro/);
ia.caixa(g.PRETO, 0, 0, (la - 0.025) / 2, ka - 0.02, ma - 0.01, la - 0.025);
if (oa) {
ia.parte("porta", { tipo: "giro", eixo: [-ka / 2, ma / 2, la], angulo: 100, sentido: -1 }, function () { ia.caixaR(g.FUME, -0.12 * ka / 2 - ka * 0.06 + 0.0, 0.0, la - 0.025, ka * 0.76, ma, 0.025, 0.004, { k: 1 }); ia.caixa(g.TELA, -ka * 0.1, 0.05, la - 0.003, ka * 0.6, ma - 0.1, 0.003); });
ia.caixaR(na, ka * 0.38, 0, la - 0.025, ka * 0.24, ma, 0.025, 0.004, { k: 1 });
for (var pa = 0; pa < 4; pa++) ia.cil(g.PRETO, ka * 0.38, ma * 0.7 - pa * 0.05, la, 0.01, 0.004, { seg: 10, rotX: 90 });
ia.caixa(g.TELA, ka * 0.38, ma * 0.85, la + 0.0005, ka * 0.18, ma * 0.1, 0.003);
ia.caixa(na, ka * 0.255, ma * 0.15, la + 0.012, 0.014, ma * 0.7, 0.014); [0.25, 0.75].forEach(function (ra) { ia.caixa(na, ka * 0.255, ma * ra - 0.005, la + 0.003, 0.01, 0.01, 0.012); });
} else {
ia.caixaR(na, 0, ma - 0.11, la - 0.025, ka, 0.11, 0.025, 0.004, { k: 1 });
ia.parte("porta", { tipo: "basculante", eixo: [0, 0.0, la], angulo: 85, sentido: 1 }, function () { ia.caixaR(g.FUME, 0, 0, la - 0.025, ka, ma - 0.115, 0.025, 0.004, { k: 1 }); ia.cilH(na, 0, ma - 0.16, la + 0.03, 0.01, ka * 0.7, "x", { seg: 8 }); ia.caixa(na, -ka * 0.35, ma - 0.17, la + 0.005, 0.015, 0.02, 0.03); ia.caixa(na, ka * 0.35, ma - 0.17, la + 0.005, 0.015, 0.02, 0.03); });
ia.cilH(g.PRETO, -ka * 0.3, ma - 0.055, la + 0.008, 0.02, 0.02, "z", { seg: 12 }); ia.cilH(g.PRETO, ka * 0.3, ma - 0.055, la + 0.008, 0.02, 0.02, "z", { seg: 12 });
ia.caixa(g.TELA, 0, ma - 0.075, la + 0.0, 0.12, 0.04, 0.003);
for (var qa = 0; qa < 5; qa++) ia.caixa(g.PRETO, 0, 0.012 + qa * 0.009, la + 0.0, ka * 0.6, 0.003, 0.004);
}
return "";
};
J.lavaLoucas = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento;
ia.caixa(g.PRETO, 0, 0, la / 2 - 0.02, ka - 0.04, 0.08, la - 0.05);
ia.caixaR(na, 0, 0.08, la / 2, ka, ma - 0.08, la - 0.02, 0.004, { k: 1 });
ia.parte("porta", { tipo: "basculante", eixo: [0, 0.09, la], angulo: 85, sentido: 1 }, function () {
ia.caixaR(na, 0, 0.09, la - 0.02, ka - 0.01, ma - 0.22, 0.02, 0.004, { k: 1 }); ia.caixa(g.PRETO, 0, ma - 0.2, la - 0.002, ka - 0.01, 0.07, 0.004);
ia.cilH(g.INOX, 0, ma - 0.17, la + 0.025, 0.008, ka * 0.5, "x", { seg: 8 });
[-1, 1].forEach(function (qa) { ia.cilH(g.INOX, qa * ka * 0.23, ma - 0.17, la + 0.0125, 0.005, 0.025, "z", { seg: 5 }); });
});
ia.caixa(g.TELA, ka * 0.25, ma - 0.1, la - 0.0, 0.14, 0.03, 0.003);
for (var oa = 0; oa < 4; oa++) ia.cil(g.CROMO, -ka * 0.3 + oa * 0.05, ma - 0.105, la, 0.009, 0.005, { seg: 10, rotX: 90 });
for (var pa = 0; pa < 3; pa++) ia.caixa(g.GRAFITE, 0, 0.02 + pa * 0.015, la - 0.0, ka * 0.5, 0.006, 0.004);
return "";
};
J.coifa = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento;
if (ma < 0.25 || N(ja, /depurador|embutir|slim/)) { ia.caixaR(na, 0, 0, la / 2, ka, ma, la, 0.004, { k: 1 }); ia.caixa(g.FUME, 0, -0.0, la / 2, ka - 0.1, 0.004, la - 0.06); ia.caixa(g.PRETO, 0, ma * 0.4, la + 0.0, ka * 0.3, 0.02, 0.004); return ""; }
var oa = Math.min(0.18, ma * 0.35);
ia.caixaR(na, 0, 0, la / 2, ka, 0.05, la, 0.004, { k: 1 });
ia.tronco(na, 0, 0.05, 0.14, ka, la * 0.56, 0.3, 0.22, oa, {});
ia.caixa(g.INOX, 0, 0.002, la / 2, ka - 0.04, 0.002, la - 0.04);
ia.caixa(na, 0, 0.05 + oa, 0.12, 0.28, ma - 0.05 - oa, 0.24);
ia.caixa(g.PRETO, 0, 0.015, la + 0.001, ka * 0.25, 0.02, 0.002);
for (var pa = 0; pa < 7; pa++) ia.caixa(g.GRAFITE, -ka * 0.36 + pa * ka * 0.12, -0.001, la * 0.45, ka * 0.09, 0.003, la * 0.6);
[-1, 1].forEach(function (ra) { ia.cil(g.LACA, ra * ka * 0.3, 0.0, la * 0.8, 0.012, 0.004, { seg: 8 }); });
for (var qa = 0; qa < 3; qa++) ia.cil(g.CROMO, -ka * 0.1 + qa * 0.04, 0.016, la + 0.003, 0.007, 0.004, { seg: 8, rotX: 90 });
ia.caixa(g.GRAFITE, 0, 0.05 + oa + (ma - 0.05 - oa) * 0.5, 0.12, 0.282, 0.004, 0.242);
return "";
};
J.tv = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = la > 0.12, oa = na ? Math.min(0.08, ma * 0.1) : 0, pa = ma - oa, qa = na ? la / 2 - 0.02 : 0;
if (na) { ia.caixaR(g.PRETO, 0, 0, la / 2, Math.min(0.4, ka * 0.35), 0.012, la, 0.004, { k: 1 }); ia.caixa(g.PRETO, 0, 0.012, la / 2, 0.06, oa + 0.06, 0.03); }
var ra = na ? 0.03 : Math.min(0.025, la * 0.45), sa = na ? 0.04 : la - ra, ta = na ? qa : sa;
ia.caixaR(g.PRETO, 0, oa, ta + ra / 2, ka, pa, ra, 0.004, { k: 1 });
ia.caixa(g.TELA, 0, oa + 0.008, ta + ra - 0.0015, ka - 0.016, pa - 0.03, 0.002);
ia.caixaR(g.PRETO, 0, oa + pa * 0.2, ta - sa / 2 + 0.001, ka * 0.62, pa * 0.55, sa, Math.min(0.01, sa / 3), { k: 1 });
return "";
};
J.arCond = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento;
ia.caixaR(na, 0, 0.03, la / 2, ka, ma - 0.03, la, Math.min(0.04, la / 3), { k: 3 });
ia.caixaR(na, 0, 0.0, la * 0.62, ka - 0.06, 0.03, la * 0.6, 0.01, { k: 1, rotX: -14 });
for (var oa = 0; oa < 8; oa++) ia.caixa(g.GRAFITE, 0, ma - 0.004, la * 0.15 + oa * la * 0.09, ka - 0.1, 0.004, 0.006);
ia.caixa(g.TELA, ka * 0.3, ma * 0.42, la + 0.0, 0.05, 0.02, 0.002);
return "";
};
function P(ia, ja, ka, la, ma, na, oa, pa) { ia.torno(ja, 0, ka, 0, [[la, 0], [ma, na], [ma - 0.004, na], [la - 0.004, 0.0]], { seg: oa || 28, ez: pa || 1 }); }
J.lumPiso = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Estrutura, oa = ja.Acabamento, pa = Math.min(ka, la) / 2;
if (N(ja, /arco/)) {
ia.caixaR(g.MARMORE, -ka / 2 + 0.17, 0, 0, 0.32, 0.06, Math.min(0.3, la * 0.6), 0.01, { k: 1 });
var qa = 10, ra = (ka - 0.34) / 2, sa = -ka / 2 + 0.17;
ia.cil(na, sa, 0.06, 0, 0.012, ma * 0.55, { seg: 8 });
for (var ta = 0; ta < qa; ta++) { var ua = Math.PI * ta / qa, va = Math.PI * (ta + 1) / qa, wa = sa + ra - Math.cos(ua) * ra, xa = ma * 0.6 + Math.sin(ua) * (ma * 0.36), ya = sa + ra - Math.cos(va) * ra, za = ma * 0.6 + Math.sin(va) * (ma * 0.36);
var Aa = Math.sqrt((ya - wa) * (ya - wa) + (za - xa) * (za - xa)), Ba = Math.atan2(za - xa, ya - wa) * 180 / Math.PI;
ia.cil(na, (wa + ya) / 2, (xa + za) / 2, 0, 0.011, Aa + 0.004, { seg: 8, centro: true, rotZ: Ba - 90 }); }
var Ca = la / 2 - 0.004; ia.torno(oa, ka / 2 - Ca, ma * 0.45, 0, [[Ca, 0], [Ca * 0.6, 0.15], [0.03, 0.17], [0, 0.18]], { seg: 24 });
return "centro";
}
ia.cil(na, 0, 0, 0, pa * 0.75, 0.025, { seg: 24 }); ia.cil(na, 0, 0.025, 0, 0.011, ma - 0.3, { seg: 8 });
P(ia, oa, ma - 0.32, pa, pa * 0.72, 0.32, 28);
return "centro";
};
J.pendente = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = Math.min(ka, la) / 2, pa = Math.min(ma * 0.45, oa * 1.2), qa = q(ja.Modelo);
if (ka > 1.6 * la) {
var ra = Math.min(0.08, ma * 0.3);
ia.caixaR(na, 0, 0, 0, ka, ra, la, Math.min(0.01, ra / 3), { k: 1 }); ia.caixa(g.ACRILICO, 0, -0.0, 0, ka - 0.02, 0.002, la - 0.02);
[-1, 1].forEach(function (sa) { ia.cil(g.PRETO, sa * (ka / 2 - 0.1), ra, 0, 0.002, ma - ra - 0.02, { seg: 6 }); ia.cil(ja.Estrutura, sa * (ka / 2 - 0.1), ma - 0.02, 0, 0.04, 0.02, { seg: 14 }); });
return "centro";
}
ia.cil(ja.Estrutura, 0, ma - 0.025, 0, 0.06, 0.025, { seg: 18 }); ia.cil(g.PRETO, 0, pa, 0, 0.002, ma - 0.025 - pa, { seg: 6 });
if (/globo|bola|esfer/.test(qa)) ia.elipsoide(n.VIDRO, 0, pa / 2, 0, ka / 2, pa / 2, la / 2, { seg: 24 });
else if (/cone|funil/.test(qa)) P(ia, na, 0, oa, 0.03, pa, 28);
else ia.torno(na, 0, 0, 0, [[oa, 0], [oa * 0.96, pa * 0.35], [oa * 0.75, pa * 0.75], [oa * 0.3, pa * 0.98], [0, pa], [0, pa - 0.003], [oa * 0.3 - 0.004, pa * 0.98 - 0.003], [oa * 0.75 - 0.004, pa * 0.75 - 0.003], [oa * 0.96 - 0.004, pa * 0.35], [oa - 0.004, 0.0]], { seg: 28 });
ia.elipsoide(g.ACRILICO, 0, Math.min(0.06, pa * 0.4), 0, 0.03, 0.04, 0.03, { seg: 10 });
return "centro";
};
J.abajur = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ka / 2, oa = la / ka, pa = ma * 0.45;
ia.torno(ja.Estrutura, 0, 0, 0, [[na * 0.45, 0], [na * 0.5, pa * 0.3], [na * 0.38, pa * 0.8], [0.012, pa]], { seg: 22, ez: oa });
ia.cil(g.CROMO, 0, pa, 0, 0.006, ma * 0.2, { seg: 6 });
P(ia, ja.Acabamento, ma - ma * 0.38, na, na * 0.7, ma * 0.38, 28, oa);
return "centro";
};
J.plafon = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Estrutura, oa = q(ja.Modelo), pa;
if (/trilho/.test(oa) && ka > 0.3) {
var qa = Math.min(0.03, ma * 0.45), ra = l(Math.round(ka / 0.3), 2, 6);
ia.caixa(na, 0, ma - qa, 0, ka, qa, Math.min(la, 0.035));
for (pa = 0; pa < ra; pa++) {
var sa = -ka / 2 + ka * (pa + 0.5) / ra;
if (ma > 0.1) { ia.cil(na, sa, ma - qa - 0.04, 0, 0.012, 0.04, { seg: 8 }); ia.cil(na, sa, 0, 0, Math.min(0.03, la / 2 - 0.002), ma - qa - 0.04, { seg: 14 }); }
else ia.cilH(na, sa, (ma - qa) / 2 + 0.0005, 0, Math.max(0.004, (ma - qa) / 2), Math.min(0.08, la), "z", { seg: 12 });
}
return "centro";
}
if (/spot/.test(oa) || ka < 0.2) { ia.cil(na, 0, ma - Math.min(0.015, ma * 0.2), 0, Math.min(ka, la) / 2, Math.min(0.015, ma * 0.2), { seg: 20 }); ia.cil(na, 0, 0, 0, Math.min(ka, la) / 2 * 0.7, ma - Math.min(0.015, ma * 0.2), { seg: 18 }); return "centro"; }
if (Math.abs(ka - la) > 0.1) { ia.caixaR(na, 0, 0, 0, ka, ma, la, Math.min(0.01, ma / 3), { k: 1 }); ia.caixa(g.ACRILICO, 0, -0.0, 0, ka - 0.02, 0.002, la - 0.02); return "centro"; }
ia.cil(na, 0, ma * 0.5, 0, ka / 2, ma * 0.5, { seg: 36 });
ia.torno(g.ACRILICO, 0, 0, 0, [[ka / 2 - 0.01, ma * 0.5], [ka / 2 * 0.8, ma * 0.15], [0, 0]], { seg: 36 });
return "centro";
};
J.cortina = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento;
if (N(ja, /persiana|rolo|romana|blackout rolo/)) {
var oa = Math.min(0.09, ma * 0.05);
ia.caixaR(g.LACA, 0, ma - oa, la / 2, ka, oa, la, 0.004, { k: 1 }); ia.cilH(g.PRETO, 0, ma - oa / 2, la * 0.5, Math.min(0.025, oa / 2 - 0.004), ka - 0.04, "x", { seg: 12 });
ia.caixa(na, 0, 0.03, la * 0.6, ka - 0.03, ma - oa - 0.03, 0.003); ia.caixaR(g.PRETO, 0, 0.0, la * 0.6, ka - 0.03, 0.03, Math.min(0.016, la * 0.3), 0.006, { k: 1 });
return "";
}
var pa = Math.min(0.012, la * 0.15);
ia.cilH(ja.Estrutura, 0, ma - 0.02, la * 0.5, pa, ka - 0.02, "x", { seg: 10 });
[-1, 1].forEach(function (xa) { ia.cil(ja.Estrutura, xa * (ka / 2 - 0.01), ma - 0.02, la * 0.5, pa * 1.6, 0.02, { seg: 10, rotZ: 90, centro: true }); ia.caixa(ja.Estrutura, xa * (ka / 2 - 0.1), ma - 0.04, la * 0.25, 0.015, 0.03, la * 0.5); });
var qa = l(Math.round(ka / 0.11), 6, 40), ra = Math.max(0.005, la * 0.45 - 0.005), sa = [], ta = [], ua;
for (ua = 0; ua <= qa * 4; ua++) { var va = -ka / 2 + 0.02 + (ka - 0.04) * ua / (qa * 4), wa = la * 0.5 + Math.sin(ua / 4 * Math.PI * 2) * ra; sa.push([va, wa + 0.004]); ta.push([va, wa - 0.004]); }
ia.prisma(na, 0, 0.01, 0, sa.concat(ta.reverse()), ma - 0.05);
return "";
};
J.espelho = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Estrutura, oa = q(ja.Modelo), pa = Math.max(0.006, la);
if (/redond|oval|organic|circ/.test(oa)) {
ia.prisma(na, 0, ma / 2, 0, c.contornoElipse(ka / 2, ma / 2, 48), pa * 0.7, { rotX: 90 });
ia.prisma(g.ESPELHO, 0, ma / 2, 0, c.contornoElipse(ka / 2 - 0.018, ma / 2 - 0.018, 48), pa, { rotX: 90 });
} else {
ia.caixa(na, 0, 0, pa * 0.35, ka, ma, pa * 0.7);
ia.caixa(g.ESPELHO, 0, 0.02, pa * 0.7 + 0.0015, ka - 0.04, ma - 0.04, 0.003);
}
return "";
};
J.vaso = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Acabamento, oa = Math.min(ka, la) / 2, pa = N(ja, /planta|artificial|folha|arvore|costela|samambaia|ficus|oliveira/), qa = pa ? ma * 0.4 : ma;
ia.torno(na, 0, 0, 0, [[oa * 0.6, 0], [oa * 0.95, qa * 0.35], [oa, qa * 0.6], [oa * 0.7, qa * 0.92], [oa * 0.72, qa], [oa * 0.66, qa], [oa * 0.64, qa * 0.92]], { seg: 24 });
if (pa) {
ia.cil(g.TERRA, 0, qa * 0.9, 0, oa * 0.62, qa * 0.06, { seg: 18 });
var ra = c.sorteio(9), sa = 14;
for (var ta = 0; ta < sa; ta++) ia.lamina(ta % 3 ? "folha verde" : "folha verde escura", Math.cos(ta * 2.4) * 0.01, qa * 0.95, Math.sin(ta * 2.4) * 0.01, (ma - qa) * (0.95 + ra() * 0.15), oa * 0.45, { rotY: ta * 360 / sa + ra() * 15, inclina: 80 + ra() * 8, curva: 25 + ra() * 20, seg: 6 });
}
return "centro";
};
J.quadro = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = Math.max(0.02, la), oa = ja.Estrutura;
ia.caixa(oa, 0, 0, na / 2, ka, ma, na);
ia.caixa("laca branca", 0, 0.03, na + 0.0005, ka - 0.06, ma - 0.06, 0.002);
var pa = [ja.Acabamento, "tecido terracota", "tecido azul", "tecido bege"], qa = c.sorteio(Math.round(ka * 100 + ma * 10));
for (var ra = 0; ra < 3; ra++) ia.caixa(pa[ra % pa.length], -ka / 4 + qa() * ka / 2 * 0.5, 0.08 + qa() * ma * 0.4, na + 0.0015, (ka - 0.2) * (0.25 + qa() * 0.3), (ma - 0.2) * (0.2 + qa() * 0.35), 0.001);
return "";
};
J.tapete = function (ia, ja) {
D(ia, "ra-mob-tapete", { Formato: N(ja, /redond/) ? "redondo" : "retangular", Largura: K(ja), Profundidade: L(ja), Espessura: Math.max(0.0005, M(ja) - 0.0015), Miolo: ja.Acabamento, Borda: ja.Detalhe });
return "centro";
};
J.espreguicadeira = function (ia, ja) {
var ka = K(ja), la = L(ja), ma = M(ja), na = ja.Estrutura, oa = ja.Acabamento;
if (la < 1.2) return J.varanda(ia, { Largura: ka, Profundidade: la, Altura: ma, Modelo: "poltrona", Estrutura: na, Acabamento: oa, Detalhe: ja.Detalhe });
var pa = Math.min(0.32, ma * 0.85), qa = Math.min(0.75, la * 0.38), ra = -la / 2;
[-1, 1].forEach(function (wa) {
var xa = wa * (ka / 2 - 0.02);
ia.caixa(na, xa, pa - 0.05, ra + qa + (la - qa) / 2, 0.035, 0.035, la - qa);
ia.cil(na, xa, 0, ra + qa + 0.05, 0.018, pa - 0.04, { seg: 8 }); ia.cil(na, xa, 0, la / 2 - 0.08, 0.018, pa - 0.04, { seg: 8 });
ia.cil(g.BORRACHA, xa, 0.04, la / 2 - 0.08, 0.04, 0.03, { seg: 12, rotZ: 90, centro: true });
});
ia.caixaR(oa, 0, pa - 0.02, ra + qa + (la - qa) / 2, ka - 0.04, 0.07, la - qa - 0.02, 0.03, { k: 2 });
var sa = qa - 0.05, ta = ma - 0.04 - pa, ua = Math.sqrt(sa * sa + ta * ta), va = Math.atan2(sa, ta) * 180 / Math.PI;
ia.caixaR(oa, 0, pa - 0.02, ra + qa, ka - 0.04, ua, 0.07, 0.03, { k: 2, rotX: -va });
[-1, 1].forEach(function (wa) { ia.caixa(na, wa * (ka / 2 - 0.02), pa - 0.05, ra + qa, 0.035, ua, 0.035, { rotX: -va }); });
return "centro";
};
var Q = {
"sofa-2-lugares": ["sofa", "Sofá 2 lugares", "tec", 2], "sofa-3-lugares": ["sofa", "Sofá 3 lugares", "tec", 3], "sofa-retratil-reclinavel": ["retratil", "Sofá retrátil e reclinável", "tec"],
"sofa-canto-chaise": ["chaise", "Sofá de canto ou com chaise", "tec"], "sofa-espera-longarina": ["longarina", "Longarina de espera", "tec"], "poltrona": ["poltrona", "Poltrona", "tec"],
"poltrona-externa-espreguicadeira": ["espreguicadeira", "Espreguiçadeira e poltrona externa", "tec"], "puff-banco": ["puff", "Puff e banco estofado", "tec"],
"cadeira-jantar": ["cadeira", "Cadeira de jantar", "tec"], "cadeira-escritorio-giratoria": ["giratoria", "Cadeira de escritório giratória", "tec"], "cadeira-visitante-fixa": ["visitante", "Cadeira de visitante (fixa)", "tec"],
"banqueta-bancada": ["banqueta", "Banqueta de bancada", "tec"], "mesa-cadeira-varanda-gourmet": ["varanda", "Mesa e cadeira de varanda / gourmet", "tampo"],
"mesa-centro": ["mesaCentro", "Mesa de centro", "tampo"], "mesa-lateral": ["mesaLateral", "Mesa lateral", "tampo"],
"mesa-jantar-4": ["mesaJantar", "Mesa de jantar 4 lugares", "tampo"], "mesa-jantar-6": ["mesaJantar", "Mesa de jantar 6 lugares", "tampo"], "mesa-jantar-8": ["mesaJantar", "Mesa de jantar 8 lugares", "tampo"],
"mesa-reuniao-4-lugares": ["mesaReuniao", "Mesa de reunião 4 lugares", "tampo"], "mesa-reuniao-6-lugares": ["mesaReuniao", "Mesa de reunião 6 lugares", "tampo"],
"mesa-reuniao-8-lugares": ["mesaReuniao", "Mesa de reunião 8 lugares", "tampo"], "mesa-reuniao-10-lugares": ["mesaReuniao", "Mesa de reunião 10 lugares", "tampo"],
"escrivaninha-home-office": ["escrivaninha", "Escrivaninha / home office", "tampo"], "mesa-escritorio-reta-L": ["escrivaninha", "Mesa de escritório (reta ou em L)", "tampo"],
"balcao-recepcao": ["recepcao", "Balcão de recepção", "mad"], "maca-consultorio-mesa-clinica": ["maca", "Maca de consultório", "tec"],
"rack-painel-tv": ["rack", "Rack e painel de TV", "mad"], "aparador": ["aparador", "Aparador", "mad"], "buffet-bar": ["buffet", "Buffet e bar", "mad"], "criado-mudo": ["criado", "Criado-mudo", "mad"],
"cabeceira-painel": ["cabeceira", "Cabeceira e painel de cama", "tec"], "guarda-roupa-pronto": ["guardaRoupa", "Guarda-roupa", "mad"], "comoda-sapateira": ["comoda", "Cômoda e sapateira", "mad"],
"estante-livros": ["estante", "Estante de livros", "mad"], "estante-industrial-metal": ["estanteMetal", "Estante industrial (metal)", "mad"], "nicho-prateleira-modular": ["nicho", "Nicho e prateleira", "mad"],
"gaveteiro-arquivo": ["gaveteiro", "Gaveteiro e arquivo", "mad"], "armario-baixo-escritorio": ["armario", "Armário de escritório", "mad"], "vitrine-expositor-loja": ["vitrine", "Vitrine e expositor", "mad"],
"cabideiro-hall-banco-hall": ["cabideiro", "Cabideiro e banco de hall", "mad"], "tanque-lavanderia-gabinete": ["tanque", "Tanque com gabinete", "mad"],
"cama-casal": ["cama", "Cama de casal", "tec"], "cama-queen": ["cama", "Cama queen", "tec"], "cama-king": ["cama", "Cama king", "tec"], "cama-solteiro": ["cama", "Cama de solteiro", "tec"],
"beliche-cama-infantil": ["beliche", "Beliche e cama infantil", "mad"], "colchao": ["colchao", "Colchão", "tec"],
"geladeira": ["geladeira", "Geladeira", "eletro"], "fogao-cooktop": ["fogao", "Fogão e cooktop", "eletro"], "forno-embutir-micro-ondas": ["forno", "Forno de embutir e micro-ondas", "eletro"],
"lava-loucas": ["lavaLoucas", "Lava-louças", "eletro"], "coifa-depurador": ["coifa", "Coifa e depurador", "eletro"], "lava-seca-maquina": ["lavadora", "Lava e seca", "eletro"],
"tv": ["tv", "TV", "eletro"], "ar-condicionado-split": ["arCond", "Ar-condicionado split (evaporadora)", "eletro"],
"luminaria-piso": ["lumPiso", "Luminária de piso", "lum"], "luminaria-pendente": ["pendente", "Luminária pendente", "lum"], "abajur-mesa": ["abajur", "Abajur", "lum"],
"plafon-spot-trilho": ["plafon", "Plafon, spot e trilho", "lum"], "cortina-persiana": ["cortina", "Cortina e persiana", "tec"], "espelho-decorativo": ["espelho", "Espelho decorativo", "mad"],
"vaso-planta-decorativa": ["vaso", "Vaso e planta decorativa", "louca"], "quadro-painel-decorativo": ["quadro", "Quadro e painel decorativo", "tec"], "tapete": ["tapete", "Tapete", "tec"]
};
var R = { sofa: 0.5, chaise: 1, retratil: 1, poltrona: 0.5, longarina: 1, puff: 0, cadeira: 0.5, giratoria: 0.5, visitante: 0.5, banqueta: 0.5, varanda: 0.5,
mesaCentro: 1, mesaLateral: 0.5, mesaJantar: 2, mesaReuniao: 3, escrivaninha: 2, recepcao: 4, maca: 1, rack: 3, aparador: 2, buffet: 3, criado: 1.5, cabeceira: 2,
guardaRoupa: 6, comoda: 3, estante: 3, estanteMetal: 2, nicho: 1, gaveteiro: 1.5, armario: 3, vitrine: 3, cabideiro: 1, tanque: 2, cama: 2, beliche: 4, colchao: 0,
geladeira: 0, lavadora: 0, fogao: 0, forno: 1, lavaLoucas: 1, coifa: 2, tv: 1, arCond: 0, lumPiso: 0, pendente: 0, abajur: 0, plafon: 0, cortina: 1, espelho: 1, vaso: 0, quadro: 0.5, tapete: 0, espreguicadeira: 0 };
function S(ia) {
if (/geladeira|fogao|forno|lava-loucas|coifa|tanque/.test(ia)) return "cozinha";
if (/lava-seca|tv|ar-condicionado/.test(ia)) return "equipamento";
if (/luminaria|abajur|plafon/.test(ia)) return "luminaria";
if (/varanda|espreguicadeira/.test(ia)) return "lazer";
return "mobiliario";
}
function T(ia, ja, ka) {
var la = r(ka), ma = u(ka), na = {};
if (ja === "tec") { na.Acabamento = ia === "cortina-persiana" ? w(ma, n.LINHO) : v(ka); na.Estrutura = z(ka); na.Detalhe = /cabeceira|cama/.test(ia) ? x(ka, n.MDF_NOG) : (na.Acabamento === "tecido terracota" ? "tecido bege" : "tecido terracota"); if (/cama/.test(ia)) { na.Acabamento = v(ka); na.Detalhe = v(ka); } }
else if (ja === "mad") { na.Acabamento = x(ka); na.Estrutura = y(ka); na.Detalhe = /bicolor|com tampo|tampo/.test(la) ? A(ka, x(ka, n.MDF_FREI)) : na.Acabamento; if (/guarda-roupa/.test(ia)) na.Detalhe = /branc/.test(la) ? n.MDF_BR : na.Acabamento; }
else if (ja === "tampo") { na.Acabamento = A(ka); na.Estrutura = /madeira|eucalipto|tauari|pinus/.test(q(ka.m)) && !/(pes?|estrutura|base) (de |em )?(metal|aco|ferro)/.test(la) ? x(ka, g.ESC) : y(ka); na.Detalhe = A(ka, n.MDF_FREI); }
else if (ja === "eletro") { na.Acabamento = /pret|black|grafite/.test(la) && !/inox/.test(q(ka.n)) ? (/vidro/.test(la) ? g.FUME : g.GRAFITE) : (/branc|white/.test(la) && !/inox/.test(q(ka.n)) ? g.LACA : g.INOX); na.Estrutura = g.PRETO; na.Detalhe = g.PRETO; }
else if (ja === "lum") { na.Acabamento = /vidro|cristal|acrilic/.test(la) ? n.VIDRO : (/palha|rattan|vime|bambu|fibra natural/.test(la) ? n.RATTAN : (/tecido|linho|cupula/.test(la) ? w(ma, n.LINHO) : y(ka))); na.Estrutura = y(ka); na.Detalhe = g.PRETO; }
else { na.Acabamento = /ceramica|terracota/.test(la) ? g.CERAMICA : (/concreto|cimento/.test(la) ? n.CONCRETO : (/vidro/.test(la) ? n.VIDRO : (/metal|aco/.test(la) ? y(ka) : "louça branca"))); na.Estrutura = g.PRETO; na.Detalhe = g.PRETO; }
if (ia === "espelho-decorativo" || ia === "quadro-painel-decorativo") { na.Estrutura = /madeira|mdf|freijo|carvalho|nogueira/.test(la) ? x(ka) : y(ka); if (ia === "quadro-painel-decorativo") na.Acabamento = w(ma, "tecido verde"); }
if (ia === "vaso-planta-decorativa" && /planta|artificial/.test(la) && na.Acabamento === "louça branca") na.Acabamento = g.CERAMICA;
return na;
}
function U(ia, ja) {
var ka = q(ja.n), la = r(ja), ma = [];
[/redond/, /oval/, /organic/, /quadrad/, /retangul/, /pedestal|tulipa|saarinen/, /cavalete|trapezio/, /correr/, /abrir/, /espelh/, /esquerd/, /direit/, /\bl\b|em l\b|canto/, /bau/, /banco/,
/sapateir/, /gaveta/, /ripad|friso/, /palito/, /adega|bar\b|garraf/, /cooktop/, /inducao/, /vitro/, /micro/, /depurador/, /side/, /french/, /inverse|bottom freezer/, /superior|tanquinho/,
/persiana|rolo|romana/, /arco/, /globo|bola|esfer/, /cone|funil/, /trilho/, /spot/, /planta|artificial/, /\bcadeira|\bpoltrona/, /treno/, /3 pes|tripe/].forEach(function (pa) { var qa = pa.exec(ka); if (qa) ma.push(qa[0]); });
var na = /(\d)\s*(bocas|queimadores|zonas)/.exec(la); if (na) ma.push(na[0]);
var oa = /(\d+)\s*portas?/.exec(ka); if (oa) ma.push(oa[0]);
if (ia === "cadeira-jantar") ma.push(/concha|polipropileno|eames|charles|tulip|eiffel/.test(la) ? "concha" : (/palha|rattan|tela|junco/.test(la) ? "palha" : (/estofad|tecido|linho|veludo|couro|boucle/.test(la) ? "estofada" : "madeira")));
if (ia === "fogao-cooktop" && !/cooktop/.test(ka) && /cooktop/.test(la)) ma.push("cooktop");
return ma.join(" ");
}
function V(ia) { return String(Math.round(ia * 1000) / 10).replace(".", ","); }
function W(ia) { var ja = (Math.round(ia * 100) / 100).toFixed(2).split("."); return "R$ " + ja[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + ja[1]; }
var X = { contemporaneo: "contemporâneo", moderno: "moderno", industrial: "industrial", escandinavo: "escandinavo", minimalista: "minimalista", classico: "clássico", rustico: "rústico", boho: "boho", retro: "retrô" };
function Y(ia) { return ia.pt === "provisorio-maior-da-categoria" || /^\s*provis/i.test(String(ia.pf || "")); }
function Z(ia) {
if (!Y(ia)) return "";
var ja = /\(([^)]*)\)/.exec(String(ia.pf || "")), ka = ja ? ja[1] : "";
if (/sob consulta/i.test(ka)) return "fabricante " + ka + ", sem preço público; valor = o maior preço de varejo lido da categoria";
return "peça sem preço público; valor = o maior preço lido na categoria" + (ka ? " (" + ka + ")" : "");
}
var _ = {}, $ = {};
e.pecas.forEach(function (ia) { (_[ia.c] = _[ia.c] || []).push(ia); $[ia.id] = ia; });
var aa = [];
e.categorias.forEach(function (ia) {
var ja = Q[ia], ka = (_[ia] || []).slice();
if (!ja || !ka.length) return;
ka.sort(function (xa, ya) { return xa.L - ya.L || xa.pr - ya.pr; });
var la = ja[0], ma = J[la], na = ja[2], oa = ka[0], pa = T(ia, na, oa);
var qa = "Medida da ficha do fabricante (tipo)";
var ra = [
h("Largura", "comprimento", oa.L, "Dimensões", qa + " — ao longo da parede (X)."), h("Profundidade", "comprimento", oa.P, "Dimensões", qa + " — da parede para a frente (Z)."),
h("Altura", "comprimento", oa.A, "Dimensões", qa + " — do piso ao topo."), h("Assento", "comprimento", 0, "Dimensões", "Altura do assento (ficha); 0 = a usual da categoria"),
h("Espessura_tampo", "comprimento", 0, "Dimensões", "Espessura do tampo (ficha); 0 = a usual"), h("Altura_colchao", "comprimento", 0, "Dimensões", "Altura do colchão (cama completa); 0 = 26 cm"),
h("Lugares", "inteiro", ja[3] || 0, "Construção", "Lugares (sofá)"), h("Modelo", "texto", "", "Construção", "Variante lida do nome comercial (redonda, de correr, cooktop, 5 bocas, palha…)"),
h("Acabamento", "material", pa.Acabamento, "Materiais", "Estofado, corpo, tampo ou cúpula (o principal da peça)"), h("Estrutura", "material", pa.Estrutura, "Materiais", "Pés, base, estrutura ou moldura"),
h("Detalhe", "material", pa.Detalhe, "Materiais", "Frente, tampo, almofada ou puxador"),
h("Preco_unitario", "numero", oa.pr, "Catálogo e preço", "R$ por unidade, SEM BDI — só o fornecimento da peça (montagem e frete são outra linha)"),
h("Fonte_preco", "texto", oa.pf, "Catálogo e preço", "De onde veio o preço (varejo à vista com o site e a data, ou provisório = o maior da categoria)"),
h("Data_preco", "texto", oa.pd, "Catálogo e preço", "Data da consulta do preço (AAAA-MM-DD)"), h("Composicao_id", "texto", oa.pc || "", "Catálogo e preço", "Composição (SINAPI ou própria PROP-…); vazio = peça de varejo"),
h("Fabricante", "texto", oa.f || "", "Catálogo e preço"), h("Estilo", "texto", "", "Catálogo e preço", "Estilos da peça (classificação da pesquisa, não da ficha)"),
h("Url_ficha", "texto", oa.u || "", "Catálogo e preço", "Ficha do fabricante/loja de onde vieram as medidas"), h("Medida_conferir", "texto", "", "Catálogo e preço", "Medida que a ficha não trouxe (veio da mediana da categoria) — conferir no produto comprado"),
h("Peca_catalogo", "texto", oa.id, "Catálogo e preço", "Identificador da peça no catálogo da pesquisa"),
h("Linha", "texto", oa.li || "", "Catálogo e preço", "Linha/coleção do fabricante"), h("Alto_padrao", "simnao", !!oa.ap, "Catálogo e preço", "Peça de linha de alto padrão (especificação de arquiteto)"),
h("Horas_montagem", "numero", R[la] || 0, "Catálogo e preço", "Montagem e frete da peça pronta (marceneiro, h) — PROVISÓRIO RA, a medir; 0 = chega pronta"),
h("Preco_provisorio", "simnao", Y(oa), "Catálogo e preço", "Sim = o preço é PROVISÓRIO (o maior da categoria) — cotar com o fornecedor antes de fechar"),
h("Motivo_preco", "texto", Z(oa), "Catálogo e preço", "Por que o preço é provisório")
];
ra.forEach(function (xa) { if (xa.tipoDado === "material") xa.escopo = "instancia"; });
var sa = ka.map(function (xa) {
var ya = T(ia, na, xa), za = xa.x || {}, Aa = { Largura: xa.L, Profundidade: xa.P, Altura: xa.A, Acabamento: ya.Acabamento, Estrutura: ya.Estrutura, Detalhe: ya.Detalhe, Modelo: U(ia, xa),
Preco_unitario: xa.pr, Fonte_preco: xa.pf, Data_preco: xa.pd, Composicao_id: xa.pc || "", Fabricante: xa.f || "", Estilo: (xa.e || []).map(function (Ca) { return X[Ca] || Ca; }).join(", "),
Url_ficha: xa.u || "", Linha: xa.li || "", Alto_padrao: !!xa.ap, Medida_conferir: xa.sem ? xa.sem.map(function (Ca) { return { L: "largura", P: "profundidade", A: "altura" }[Ca]; }).join(", ") + " pela faixa da categoria" : "", Peca_catalogo: xa.id,
Preco_provisorio: Y(xa), Motivo_preco: Z(xa) };
if (za.altura_assento) Aa.Assento = za.altura_assento;
if (za.espessura_tampo) Aa.Espessura_tampo = za.espessura_tampo;
var Ba = i(xa.id, xa.n + " — " + V(xa.L) + " × " + V(xa.P) + " × " + V(xa.A) + " cm", Aa, xa.u || "");
if (xa.pc) Ba.codigo = xa.pc;
Ba.preco = { valor: xa.pr, fonte: xa.pf, data: xa.pd, provisorio: xa.pt === "provisorio-maior-da-categoria" };
return Ba;
});
var ta = /retratil|rack|buffet|criado|guardaRoupa|comoda|gaveteiro|armario|aparador|tanque|geladeira|lavadora|fogao|forno|lavaLoucas|escrivaninha/.test(la);
var ua = "ra-cat-" + ia, va = null;
var wa = j({
id: ua, nome: ja[1], categoria: S(ia), moveis: ta, semOrigem: true,
descricao: ja[1] + " — família do catálogo de mobiliário RA: cada tipo é uma peça comercial com medida da ficha, acabamento, estilo e preço com fonte (" + ka.length + " tipos). Geometria da categoria (" + la + ") dirigida por Largura × Profundidade × Altura.",
parametros: ra, tipos: sa,
gerar: function (xa, ya) { var za = ma(xa, ya); C(xa, ya.Largura, ya.Profundidade, ya.Altura, za === "centro"); }
});
wa.catalogo = { categoria: ia, gerador: la, pecas: ka.length };
wa.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Fornecimento de " + ja[1].toLowerCase() + " (peça pronta; preço do tipo, sem montagem nem frete)" };
wa.servicos = [{ id: "montagem", descricao: "Montagem e frete da peça pronta (" + ja[1].toLowerCase() + ") — marceneiro, horas provisórias RA", unidade: "h", quantidade: "Horas_montagem", codigo: "88273" }];
aa.push(wa);
});
d.registrar();
function ba(ia) { for (var ja = 0; ja < aa.length; ja++) if (aa[ja].id === ia) return aa[ja]; return null; }
function ca(ia) { var ja = $[ia]; return ja ? ba("ra-cat-" + ja.c) : null; }
function da(ia, ja, ka) {
var la = ba(ia); if (!la) return [];
var ma = null; la.tipos.forEach(function (sa) { if (sa.id === ja) ma = sa; });
if (!ma) ma = la.tipos[0];
var na = String(ma.valores.Estilo || "").split(", ").filter(Boolean);
var oa = la.tipos.filter(function (sa) { return sa.id !== ma.id; }).map(function (sa) {
var ta = String(sa.valores.Estilo || "").split(", ").filter(Boolean), ua = ta.filter(function (va) { return na.indexOf(va) >= 0; }).length;
return { famId: la.id, tipoId: sa.id, nome: sa.nome, largura: sa.valores.Largura, profundidade: sa.valores.Profundidade, altura: sa.valores.Altura, preco: sa.valores.Preco_unitario, fontePreco: sa.valores.Fonte_preco,
estilo: sa.valores.Estilo, fabricante: sa.valores.Fabricante, mesmoEstilo: ua > 0, provisorio: !!sa.valores.Preco_provisorio, motivoPreco: sa.valores.Motivo_preco || "", _o: (ua > 0 ? 0 : 1) * 100 + Math.abs(sa.valores.Largura - ma.valores.Largura) };
});
oa.sort(function (sa, ta) { return sa._o - ta._o || sa.preco - ta.preco; });
oa.forEach(function (sa) { delete sa._o; sa.precoTexto = W(sa.preco); sa.altoPadrao = !!($[sa.tipoId] && $[sa.tipoId].ap); });
var pa = ka || 8, qa = oa.slice(0, pa);
var ra = oa.slice(pa).filter(function (sa) { return sa.altoPadrao; }).slice(0, Math.max(0, 3 - qa.filter(function (sa) { return sa.altoPadrao; }).length));
return qa.concat(ra);
}
function ea(ia, ja) {
function ka(la) { var ma = la && la.catalogo ? la.catalogo.gerador : ""; return /poltrona|longarina|puff|cadeira|giratoria|visitante|banqueta|varanda|mesa|maca|lumPiso|pendente|abajur|plafon|vaso|tapete|espreguicadeira|cabideiro/.test(ma) && !/escrivaninha/.test(ma); }
return { centroAntes: ka(ia), centroDepois: ka(ja) };
}
function fa(ia) {
var ja = ba(ia); if (!ja) return [];
var ka = {}, la = [];
ja.tipos.forEach(function (ma) {
var na = ma.valores, oa = na.Fabricante || "(sem fabricante)", pa = na.Linha || String(ma.nome).split(" — ")[0];
if (!ka[oa]) { ka[oa] = { fabricante: oa, altoPadrao: false, linhas: {}, ordemL: [] }; la.push(oa); }
var qa = ka[oa]; if (na.Alto_padrao) qa.altoPadrao = true;
if (!qa.linhas[pa]) { qa.linhas[pa] = []; qa.ordemL.push(pa); }
qa.linhas[pa].push({ tipoId: ma.id, nome: ma.nome, acabamento: na.Acabamento, estrutura: na.Estrutura, preco: na.Preco_unitario, precoTexto: W(na.Preco_unitario) + (na.Preco_provisorio ? " (provisório — cotar com o fornecedor)" : ""), provisorio: !!na.Preco_provisorio, motivoPreco: na.Motivo_preco || "", fonte: na.Fonte_preco, largura: na.Largura, profundidade: na.Profundidade, altura: na.Altura });
});
la.sort(function (ma, na) { return (ka[na].altoPadrao ? 1 : 0) - (ka[ma].altoPadrao ? 1 : 0) || ma.localeCompare(na); });
return la.map(function (ma) { var na = ka[ma]; return { fabricante: ma, altoPadrao: na.altoPadrao, linhas: na.ordemL.map(function (oa) { return { linha: oa, tipos: na.linhas[oa] }; }) }; });
}
var ga = {
tecido: ["tecido linho", "tecido boucle", "tecido off-white", "tecido bege", "tecido cinza", "tecido grafite", "tecido verde", "tecido azul", "tecido terracota", "tecido mostarda", "tecido rosa", "tecido veludo verde", "tecido veludo azul", "tecido veludo rosa"],
couro: ["couro caramelo", "couro marrom", "couro preto", "couro sintetico preto"],
madeira: ["mdf carvalho", "mdf nogueira", "mdf freijo", "madeira escura", "mdf branco", "mdf off-white", "mdf grafite", "mdf preto", "mdf verde", "mdf azul", "laca branca", "laca grafite"],
metal: ["metal preto", "metal branco", "inox", "metal cromado", "metal dourado", "metal cobre"],
pedra: ["marmore branco", "granito preto", "quartzo branco", "vidro", "vidro fume"]
};
var ha = {
arvore: fa, ACABAMENTOS: ga,
ids: function () { return aa.map(function (ia) { return ia.id; }); },
familias: function () { return aa; },
obter: function (ia) { return ba(ia); },
familiaDaPeca: ca, peca: function (ia) { return $[ia] || null; },
alternativas: da, encaixeTroca: ea,
geradores: J, categorias: Q, ultimoAjuste: function () { return B; }, TETO_TRI: m,
_modeloDe: U, _acabamentos: T, _norm: q, precoProvisorio: Y, motivoPreco: Z
};
a.FamiliasCat = ha;
if (typeof module !== "undefined" && module.exports) module.exports = ha;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
