/*RA:a557ca4d46b8855c98086d958f5f0806:2eadb547b29fa2109786ad1e86ef3695*/
(function (a) {
"use strict";
function b(R) { return R == null ? "" : String(R); }
function c(R, S) { var T = parseFloat(R); return isFinite(T) ? T : S; }
function d(R) { return b(R).replace(/[&<>"]/g, function (S) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[S]; }); }
function e(R) { return Math.round(R * 1000) / 1000; }
function f() { return a.PdfInterativo || (typeof require === "function" ? require("./pdfinterativo.js") : null); }
function g() { return a.SvgPdf || (typeof require === "function" ? require("./svgpdf.js") : null); }
function h(R) {
var S = [], T = b(R).replace(/\/\*[\s\S]*?\*\//g, "");
T.replace(/([^{}]+)\{([^{}]*)\}/g, function (U, V, W) {
V.split(",").forEach(function (X) {
X = X.trim().replace(/^\.pv-vp\s+/, "");
if (!X || /:/.test(X) || /\[/.test(X)) return;
S.push({ partes: X.split(/\s+/), decl: W.trim().replace(/;$/, "") });
});
return U;
});
return S;
}
function i(R, S) { return R.charAt(0) === "." ? S.cls.indexOf(R.slice(1)) >= 0 : R === S.tag; }
function j(R, S, T) {
var U = [];
R.forEach(function (V) {
var W = V.partes, X = W.length - 1;
if (!i(W[X], S)) return;
var Y = T.length - 1; X--;
while (X >= 0 && Y >= 0) { if (i(W[X], T[Y])) X--; Y--; }
if (X < 0) U.push(V.decl);
});
return U.join(";");
}
function k(R, S) {
var T = h(S), U = [], V = /<(\/?)([a-zA-Z][\w:-]*)\b([^>]*?)(\/?)>/g;
return b(R).replace(V, function (W, X, Y, Z, _) {
var $ = Y.toLowerCase();
if (X) { U.pop(); return W; }
var aa = /\bclass="([^"]*)"/.exec(Z), ba = { tag: $, cls: aa ? aa[1].split(/\s+/) : [] }, ca = j(T, ba, U);
if (!_) U.push(ba);
if (!ca) return W;
var da = /\bstyle="([^"]*)"/.exec(Z), ea = ca + (da ? ";" + da[1] : "");
Z = da ? Z.replace(/\bstyle="[^"]*"/, "style=\"" + ea + "\"") : Z + " style=\"" + ea + "\"";
return "<" + Y + Z + (_ ? "/" : "") + ">";
});
}
var l = [{ id: "cotas", nome: "Cotas" }, { id: "parede", nome: "Parede (preenchimento)" }, { id: "mobiliario", nome: "Mobiliário" }, { id: "paginacao", nome: "Paginação de piso" }, { id: "cores", nome: "Cores dos ambientes" },
{ id: "construir", nome: "Construir" }, { id: "demolir", nome: "Demolir" }, { id: "existente", nome: "Existente" }, { id: "niveis", nome: "Níveis" }, { id: "textos", nome: "Textos e ambientes" }, { id: "eixos", nome: "Eixos" },
{ id: "estrutura", nome: "Estrutura" }, { id: "hidro", nome: "Hidrossanitário" }, { id: "eletrica", nome: "Elétrica" }, { id: "climat", nome: "Climatização" }, { id: "inst", nome: "Instalações (rótulos e símbolos)" }];
var m = { estrutura: /OST_(Structural\w*|Floors|Framing)\b|IFC(BEAM|COLUMN|SLAB|FOOTING|PILE|MEMBER)\b/i, eletrica: /OST_(Electrical\w*|LightingFixtures|LightingDevices|Conduit\w*|CableTray\w*|DataDevices|CommunicationDevices|FireAlarmDevices)\b|IFC(CABLE\w*|LIGHTFIXTURE|OUTLET|ELECTRIC\w*)/i,
climat: /OST_(Duct\w*|Mechanical\w*|AirTerminals|FlexDuct\w*)\b|IFC(DUCT\w*|AIRTERMINAL|FAN|UNITARYEQUIPMENT)\b/i, hidro: /OST_(Pipe\w*|PlumbingFixtures|Sprinklers)\b|\|(?:inst|fundo):|IFC(PIPE\w*|SANITARYTERMINAL|VALVE|WASTETERMINAL)\b/i };
var n = ["estrutura", "eletrica", "climat", "hidro"];
var o = { "cotas-cor": "Cotas coloridas", "cotas-preta": "Cotas pretas", "parede-hachura": "Parede: hachura 45°", "parede-cinza": "Parede: cinza", "parede-branco": "Parede: branco", "parede-preto": "Parede: preto", "parede-outro": "Parede: preenchimento da vista" };
var p = { cinza: "#cfd3d8", branco: "#ffffff" };
function q(R) {
if (!R || R.ativo === false) return null;
var S = { ativo: true, incluir: R.incluir || {}, desligadas: Array.isArray(R.desligadas) ? R.desligadas : [], variantes: R.variantes || {} };
return S;
}
function r(R) { var S = /\bclass="([^"]*)"/.exec(R); return S ? S[1].split(/\s+/) : []; }
function s(R, S) {
var T = /<(\/?)g\b[^>]*?(\/?)>/g, U = 1, V; T.lastIndex = S;
while ((V = T.exec(R))) { if (V[1]) U--; else if (!V[2]) U++; if (U === 0) return T.lastIndex; }
return -1;
}
function t(R, S, T, U) { return "<" + R + " data-ocg=\"" + U + "\"" + S + (T ? "/" : "") + ">"; }
function u(R) {
return R.replace(/\bstyle="([^"]*)"/g, function (S, T) {
var U = {}, V = [];
T.split(";").forEach(function (W) { var X = W.indexOf(":"); if (X < 1) return; var Y = W.slice(0, X).trim(); if ((Y === "stroke" || Y === "fill") && U[Y]) return; U[Y] = 1; V.push(W.trim()); });
return "style=\"" + V.join(";") + "\"";
});
}
function v(R) {
var S = /;\s*(?:stroke|fill)\s*:\s*#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\s*(?=["';])/g, T;
while ((T = S.exec(R))) { var U = T[1].toLowerCase(); if (!/^(111|111111|000|000000|fff|ffffff)$/.test(U)) return true; }
return false;
}
function w(R, S) {
var T = b(R).trim().toLowerCase();
if (!T || T === "none") return "branco";
if (T === p.cinza) return "cinza";
if (T === "#111111" || T === "#3a3a3a" || T === "#000" || T === "#000000") return "preto";
if (T === "url(#" + S.toLowerCase() + ")") return "hachura";
if (T === "#fff" || T === "#ffffff") return "branco";
return "outro";
}
function x(R, S, T, U) {
var V = T.cam, W = "d2-hach-" + b(U.vistaId).replace(/[^\w-]/g, "_"), X = /<(\/?)([a-zA-Z]+)\b([^>]*?)(\/?)>/g, Y = "", Z = 0, _ = [], $;
function aa(wa) { return S.incluir[wa] !== false; }
function ba(wa) { V.usados[wa] = 1; return wa; }
while (($ = X.exec(R))) {
var ca = $[1] === "/", da = $[2].toLowerCase(), ea = $[3], fa = $[4] === "/", ga = _.some(function (wa) { return wa; });
if (da === "g") {
if (ca) { _.pop(); continue; }
var ha = r(ea), ia = null;
if (!ga) {
if (ha.indexOf("d2-cota") >= 0 || ha.indexOf("a7-cota") >= 0) ia = "cotas";
else if (ha.indexOf("d2-nivel") >= 0) ia = "niveis";
else if (ha.indexOf("d2-eixo-g") >= 0) ia = "eixos";
else if (ha.indexOf("d2-paginacao") >= 0) ia = "paginacao";
else if (ha.indexOf("d2-amb-cores") >= 0) ia = "cores";
else if (ha.indexOf("d2-inst") >= 0) ia = "inst";
else if (ha.indexOf("d2-ambientes") >= 0 || ha.indexOf("d2-amb-legenda") >= 0 || ha.indexOf("d2-identificadores") >= 0) ia = "textos";
}
if (ia && aa(ia) && !fa) {
Y += R.slice(Z, $.index);
if (ia === "cotas") {
var ja = s(R, X.lastIndex);
if (ja > 0) {
var ka = R.slice($.index, ja), la = v(ka);
if (la) {
ba("cotas"); ba("cotas-cor"); ba("cotas-preta");
Y += u(ka).replace(/^<g\b/, "<g data-ocg=\"cotas+cotas-preta\"") + ka.replace(/^<g\b/, "<g data-ocg=\"cotas+cotas-cor\"");
} else Y += ka.replace(/^<g\b/, "<g data-ocg=\"" + ba("cotas") + "\"");
Z = ja; X.lastIndex = ja; continue;
}
}
Y += t("g", ea, false, ba(ia)); Z = X.lastIndex; _.push(true); continue;
}
if (!fa) _.push(ga);
continue;
}
if (ca || ga || !/^(path|line|polyline|polygon|rect|circle)$/.test(da)) continue;
var ma = r(ea), na = (/\bdata-cat="([^"]*)"/.exec(ea) || [])[1] || "", oa = null;
if (ma.indexOf("d2-corte-novo") >= 0 || ma.indexOf("d2-fase-novo") >= 0) oa = "construir";
else if (ma.indexOf("d2-fase-demolido") >= 0 || ma.indexOf("d2-fase-temporario") >= 0) oa = "demolir";
else if (ma.indexOf("d2-fase-existente") >= 0) oa = "existente";
else if (/furniture|mobili|casework|moveis|m[oó]vel/i.test(na)) oa = "mobiliario";
else if (na) { for (var pa = 0; pa < n.length && !oa; pa++) if (m[n[pa]].test(na)) oa = n[pa]; }
if (oa) { if (aa(oa)) { Y += R.slice(Z, $.index) + t(da, ea, fa, ba(oa)); Z = X.lastIndex; } continue; }
if (ma.indexOf("d2-corte") >= 0 && ma.indexOf("d2-p6-sobre") < 0 && (!na || /wall|parede/i.test(na)) && aa("parede")) {
var qa = /\bfill="([^"]*)"/.exec(ea), ra = qa ? qa[1] : "none", sa = R.slice($.index, X.lastIndex), ta = "";
if (!qa || ra === "none") { ta = t(da, ea, fa, ba("parede")); }
else {
var ua = w(ra, W), va = [[ua, ra]];
["hachura", "cinza", "branco"].forEach(function (wa) { if (wa !== ua) va.push([wa, wa === "hachura" ? "url(#" + W + ")" : p[wa]]); });
if (!V.atual.parede) V.atual.parede = "parede-" + ua;
va.reverse().forEach(function (wa) {
var xa = "parede-" + wa[0], ya = ea.replace(/\bfill="[^"]*"/, "fill=\"" + wa[1] + "\"");
ya = /\bstyle="/.test(ya) ? ya.replace(/\bstyle="([^"]*)"/, function (za, Aa) { return "style=\"" + Aa + ";stroke:none\""; }) : ya + " style=\"stroke:none\"";
ba("parede"); ba(xa); ta += "<" + da + " data-ocg=\"parede+" + xa + "\"" + ya + (fa ? "/" : "") + ">";
});
ta += t(da, ea.replace(/\bfill="[^"]*"/, "fill=\"none\""), fa, ba("parede"));
}
void sa;
Y += R.slice(Z, $.index) + ta; Z = X.lastIndex;
}
}
return Y + R.slice(Z);
}
function y(R, S) {
var T = S.usados, U = {}, V = {}, W = [], X = [];
l.forEach(function ($) { U[$.id] = $.nome; }); Object.keys(o).forEach(function ($) { U[$] = o[$]; });
R.desligadas.forEach(function ($) { if (T[$]) V[$] = true; });
var Y = { cotas: ["cotas-cor", "cotas-preta"], parede: ["parede-hachura", "parede-cinza", "parede-branco", "parede-preto", "parede-outro"] };
var Z = { cotas: R.variantes.cotas === "preta" ? "cotas-preta" : "cotas-cor", parede: T[R.variantes.parede] ? R.variantes.parede : S.atual.parede };
l.forEach(function ($) {
if (!T[$.id]) return;
X.push($.id);
var aa = (Y[$.id] || []).filter(function (ba) { return T[ba]; });
if (aa.length > 1) { X.push(aa); W.push(aa); aa.forEach(function (ba) { if (ba !== Z[$.id]) V[ba] = true; }); }
});
var _ = S.dyn || { ordem: [], nomes: {}, off: {} };
_.ordem.forEach(function ($) { if (!T[$]) return; X.push($); U[$] = _.nomes[$] || $; if (_.off[$]) V[$] = true; });
return { nomes: U, off: V, radios: W, ordem: X };
}
function z(R) { return b(R).replace(/^[\s\S]*?<svg\b[^>]*>/, "").replace(/<\/svg>\s*$/, "").replace(/<style>[\s\S]*?<\/style>/g, ""); }
function A(R, S, T, U, V) {
var W = U.viewports && ((S.escalaPropria && U.viewports[S.vistaId + "@" + S.escala]) || U.viewports[S.vistaId]);
if (!W) return "<rect x=\"" + e(S.x) + "\" y=\"" + e(S.y) + "\" width=\"" + e(S.w) + "\" height=\"" + e(S.h) + "\" fill=\"none\" stroke=\"#b3261e\" stroke-width=\"0.3\" stroke-dasharray=\"2 1\"/>" +
"<text x=\"" + e(S.x + S.w / 2) + "\" y=\"" + e(S.y + S.h / 2) + "\" font-size=\"3\" text-anchor=\"middle\" fill=\"#b3261e\">vista sem desenho</text>";
var X = S.recorte ? { x: S.recorte.x0, y: S.recorte.y0, w: S.recorte.x1 - S.recorte.x0, h: S.recorte.y1 - S.recorte.y0 } : W.vb;
var Y = S.rot === 90 || S.rot === 180 || S.rot === 270 ? S.rot : 0, Z = Y === 90 || Y === 270, _ = Z ? X.h : X.w, $ = Z ? X.w : X.h;
var aa = R.viewportSvg(W, S), ba = Math.min(S.w / _, S.h / $), ca = S.x + (S.w - X.w * ba) / 2 - X.x * ba, da = S.y + (S.h - X.h * ba) / 2 - X.y * ba;
aa = k(aa, R.ESTILO_PAPEL);
if (V.cfg) aa = x(aa, V.cfg, V, S);
var ea = aa.indexOf('class="d2-detalhe"') >= 0;
aa = aa.replace(/<image\b([^>]*?)\bhref="(data:[^"]+)"([^>]*?)\/?>/g, function (ia, ja, ka, la) {
var ma = "v" + (V.n++); V.imagens[ma] = ka; if (ea) V.alfa[ma] = 1;
var na = c((/\bx="([^"]*)"/.exec(ja + la) || [])[1], 0), oa = c((/\by="([^"]*)"/.exec(ja + la) || [])[1], 0), pa = c((/\bwidth="([^"]*)"/.exec(ja + la) || [])[1], 0), qa = c((/\bheight="([^"]*)"/.exec(ja + la) || [])[1], 0);
var ra = /\btransform="([^"]*)"/.exec(ja + la);
return "<image data-im=\"" + ma + "\" x=\"" + e(na) + "\" y=\"" + e(oa) + "\" width=\"" + e(pa) + "\" height=\"" + e(qa) + "\"" + (ra ? " transform=\"" + ra[1] + "\"" : "") + "/>";
});
var fa = "", ga = f(), ha = {};
if (V.inter && V.cfg && ga && ga.sobreposicao) { try { fa = ga.sobreposicao({ vp: W, b: S, svg: aa, I: V.inter, cam: V.cam, cfg: V.cfg, pr: V.pr, folha: V.fl, ix: T, saida: ha }) || ""; } catch (ia) { fa = ""; } }
if (V.vps && !Y) V.vps.push({ ix: T, b: S, vp: W, ox: ca, oy: da, k: ba, svg: aa, nuvens: ha.nuvens || [] });
return "<clipPath id=\"cvp" + T + "\"><rect x=\"" + e(S.x) + "\" y=\"" + e(S.y) + "\" width=\"" + e(S.w) + "\" height=\"" + e(S.h) + "\"/></clipPath>" +
"<g clip-path=\"url(#cvp" + T + ")\">" + (Y ? "<g transform=\"translate(" + e(S.x + S.w / 2) + " " + e(S.y + S.h / 2) + ")\"><g transform=\"rotate(" + Y + ")\"><g transform=\"scale(" + (Math.round(ba * 1e9) / 1e9) + ")\"><g transform=\"translate(" + e(-(X.x + X.w / 2)) + " " + e(-(X.y + X.h / 2)) + ")\">" + z(aa) + fa + "</g></g></g></g></g>"
: "<g transform=\"translate(" + e(ca) + " " + e(da) + ") scale(" + (Math.round(ba * 1e9) / 1e9) + ")\">" + z(aa) + fa + "</g></g>") + (V.escuro ? a.BimVisual.vestirFolha(B(S, W, V.norma, R, V.papel), V.escuro) : B(S, W, V.norma, R, V.papel));
}
function B(R, S, T, U, V) {
if (R.mostrarTitulo === false) return "";
var W = U && U.tituloDoModelo ? U.tituloDoModelo(R, S, T, R.x, R.y + R.h + 1.5, V) : null; if (W) return W.svg;
var X = R.x, Y = R.y + R.h + 1.5, Z = b(R.tituloVista).toUpperCase(), _ = g(), $ = _ ? _.largura(Z, 3.528, true) : Z.length * 2;
var aa = S && S.tipo === "3d" ? "SEM ESCALA (VISTA 3D)" : "ESC 1:" + R.escala;
return "<circle cx=\"" + e(X + 4) + "\" cy=\"" + e(Y + 4) + "\" r=\"3.8\" fill=\"none\" stroke=\"#111\" stroke-width=\"0.25\"/>" +
"<text x=\"" + e(X + 4) + "\" y=\"" + e(Y + (T ? 5.28 : 5.1)) + "\" font-size=\"" + (T ? 3.58 : 3.1) + "\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#111\">" + d(R.numeroDetalhe) + "</text>" +
"<text x=\"" + e(X + 10) + "\" y=\"" + e(Y + 3.4) + "\" font-size=\"3.528\" font-weight=\"bold\" fill=\"#111\">" + d(Z) + "</text>" +
"<line x1=\"" + e(X + 10) + "\" y1=\"" + e(Y + 4.5) + "\" x2=\"" + e(X + 10 + $ + 8) + "\" y2=\"" + e(Y + 4.5) + "\" stroke=\"#111\" stroke-width=\"0.5\"/>" +
"<text x=\"" + e(X + 10) + "\" y=\"" + e(Y + (T ? 7.9 : 7.2)) + "\" font-size=\"" + (T ? 3.58 : 2.469) + "\" fill=\"#111\">" + d(aa) + "</text>";
}
function C(R, S, T, U) {
var V = g(), W = b(R).split(/\s+/), X = [], Y = "";
W.forEach(function (Z) { var _ = Y ? Y + " " + Z : Z; if (Y && V.largura(_, S, U) > T) { X.push(Y); Y = Z; } else Y = _; });
if (Y) X.push(Y); return X;
}
function D(R, S, T) {
var U = T ? Math.max(2.5, +R.alt || 0) / 0.716 : R.alt > 0 ? R.alt / 0.716 : 2.822, V = "", W = a.Prancha;
var X = R.alinh === "centro" ? R.x + R.w / 2 : R.alinh === "direita" ? R.x + R.w : R.x;
var Y = (R.alinh ? " text-anchor=\"" + (R.alinh === "centro" ? "middle" : "end") + "\"" : "") + (R.italico ? " font-style=\"italic\"" : "") + (R.fonte === "mono" ? " font-family=\"Courier, monospace\"" : "");
(R.linhas || []).forEach(function (Z, _) { if (Z && S && W && W.autotexto) Z = W.autotexto(Z, S); if (Z) V += "<text x=\"" + e(X) + "\" y=\"" + e(R.y + _ * U * 1.3 + U * 1.0) + "\" font-size=\"" + e(U) + "\" fill=\"" + (/^#[0-9a-fA-F]{6}$/.test(R.cor || "") ? R.cor : "#111") + "\"" + (R.negrito ? " font-weight=\"bold\"" : "") + Y + ">" + d(Z) + "</text>"; });
return V;
}
function E(R, S, T, U, V, W, X, Y) {
var Z = 0, _ = 1, $ = T - R, aa = U - S, ba = [-$, $, -aa, aa], ca = [R - V, V + X - R, S - W, W + Y - S];
for (var da = 0; da < 4; da++) {
if (ba[da] === 0) { if (ca[da] < 0) return null; continue; }
var ea = ca[da] / ba[da];
if (ba[da] < 0) { if (ea > _) return null; if (ea > Z) Z = ea; } else { if (ea < Z) return null; if (ea < _) _ = ea; }
}
return [R + Z * $, S + Z * aa, R + _ * $, S + _ * aa];
}
function F(R, S, T, U, V) {
if (!R) return "";
var W = /^#[0-9a-fA-F]{6}$/.test(String(R.cor || "")) ? R.cor : "#000000", X = /^#[0-9a-fA-F]{6}$/.test(String(R.fill || "")) ? R.fill : "none";
var Y = "<rect x=\"" + e(S) + "\" y=\"" + e(T) + "\" width=\"" + e(U) + "\" height=\"" + e(V) + "\" fill=\"" + X + "\" stroke=\"" + W + "\" stroke-width=\"0.3\"" + (R.tracejado ? " stroke-dasharray=\"1.2 0.8\"" : "") + "/>";
if (R.hachura) {
var Z = "", _, $;
function seg(aa, ba, ca, da) { $ = E(aa, ba, ca, da, S, T, U, V); if ($) Z += "M" + e($[0]) + " " + e($[1]) + "L" + e($[2]) + " " + e($[3]); }
for (_ = -V; _ <= U; _ += 1.4) seg(S + _, T + V, S + _ + V, T);
if (R.hachura === "drywall") for (_ = -V; _ <= U; _ += 1.4) seg(S + _, T, S + _ + V, T + V);
if (Z) Y += "<path d=\"" + Z + "\" stroke=\"" + W + "\" stroke-width=\"0.18\" fill=\"none\"/>";
}
return Y;
}
function G() { return a.FolhaLetra || (typeof require === "function" ? require("./folhaletra.js") : null); }
function H(R, S) {
var T = R.amostras && R.amostras.length ? R.amostras : null, U = T ? Math.min(11, R.w * 0.4) : 0;
var V = R.cabecalho || [], W = Math.max(V.length, ((R.linhas || [])[0] || []).length, 1), X = 3.4, Y = "", Z = R.y;
var _ = a.Prancha || (typeof require === "function" ? (function () { try { return require("./prancha.js"); } catch (ia) { return null; } })() : null);
var $ = g() && g().largura ? function (ia, ja, ka) { return g().largura(String(ia), ja, !!ka); } : null;
var aa = _ && _.colunasTabela ? _.colunasTabela(R, R.w - U, $) : null, ba = [], ca = R.x + U;
if (S && G() && _ && _.colunasTabela) {
var da = G().tabela(R, R.w - U, _.colunasTabela, $), ea = -1;
da.linhas.forEach(function (ia) {
var ja = R.x + U, ka = ia.cab ? "#333" : "#999", la = ia.cab ? "#eef2f5" : "none"; if (!ia.cab) ea++;
function ma(na, oa) { return "<rect x=\"" + e(na) + "\" y=\"" + e(Z) + "\" width=\"" + e(oa) + "\" height=\"" + e(ia.h) + "\" fill=\"" + la + "\" stroke=\"" + ka + "\" stroke-width=\"0.2\"/>"; }
if (T) Y += ma(R.x, U) + (ia.cab ? "" : F(T[ea], R.x + 1, Z + 0.6, U - 2, Math.min(ia.h, 5) - 1.2));
ia.cels.forEach(function (na, oa) {
var pa = da.cws[oa], qa = T && !ia.cab, ra = Z + (ia.h - (na.length - 1) * da.passo) / 2 + da.corpo * 0.36;
Y += ma(ja, pa) + na.map(function (sa, ta) { return sa ? "<text x=\"" + e(qa ? ja + 0.8 : ja + pa / 2) + "\" y=\"" + e(ra + ta * da.passo) + "\" font-size=\"" + da.corpo + "\" text-anchor=\"" + (qa ? "start" : "middle") + "\" fill=\"#111\"" + (ia.cab ? " font-weight=\"bold\"" : "") + ">" + d(sa) + "</text>" : ""; }).join(""); ja += pa;
});
Z += ia.h;
});
return Y + (R.titulo ? "<text x=\"" + e(R.x) + "\" y=\"" + e(Z + 4.5) + "\" font-size=\"3.528\" fill=\"#111\">" + d(R.titulo) + "</text>" : "");
}
for (var fa = 0; fa < W; fa++) { var ga = aa ? aa[fa] : (R.w - U) / W; ba.push([ca, ga]); ca += ga; }
function ha(ia, ja, ka, la, ma) {
if (T) {
Y += "<rect x=\"" + e(R.x) + "\" y=\"" + e(Z) + "\" width=\"" + e(U) + "\" height=\"" + X + "\" fill=\"" + (ja || "none") + "\" stroke=\"" + la + "\" stroke-width=\"0.2\"/>";
if (ma != null) Y += F(T[ma], R.x + 1, Z + 0.5, U - 2, X - 1);
}
ia.forEach(function (na, oa) {
if (!ba[oa]) return;
var pa = ba[oa][0], qa = ba[oa][1], ra = T && ma != null, sa = _ && _.fonteQueCabe ? _.fonteQueCabe(na, qa, 2.4, $, ka) : 2.4;
if ($ && na != null && $(na, sa, ka) > qa - 1.2) { var ta = String(na); while (ta.length > 1 && $(ta + "…", sa, ka) > qa - 1.2) ta = ta.slice(0, -1); na = ta + "…"; }
Y += "<rect x=\"" + e(pa) + "\" y=\"" + e(Z) + "\" width=\"" + e(qa) + "\" height=\"" + X + "\" fill=\"" + (ja || "none") + "\" stroke=\"" + la + "\" stroke-width=\"0.2\"/>" +
"<text x=\"" + e(ra ? pa + 0.8 : pa + qa / 2) + "\" y=\"" + e(Z + 2.4) + "\" font-size=\"" + e(sa) + "\" text-anchor=\"" + (ra ? "start" : "middle") + "\" fill=\"#111\"" + (ka ? " font-weight=\"bold\"" : "") + ">" + d(na) + "</text>";
}); Z += X;
}
if (V.length) ha(V, "#eef2f5", true, "#333", null);
(R.linhas || []).forEach(function (ia, ja) { ha(ia, null, false, "#999", ja); });
if (R.titulo) Y += "<text x=\"" + e(R.x) + "\" y=\"" + e(Z + 4.5) + "\" font-size=\"3.528\" fill=\"#111\">" + d(R.titulo) + "</text>";
return Y;
}
function I(R, S, T) {
if (T.semColuna && T.notas && (S.coluna || []).length) T = { coluna: T.notas, carimbo: { h: -2 }, letraNotas: T.letraNotas };
var U = T.coluna; if (!U || T.semColuna) return "";
var V = U.h - T.carimbo.h - 2; if (V < 6) return "";
var W = (T.letraNotas || Math.max(5.6, Math.min(7.6, U.w / 28))) * 25.4 / 72, X = U.y + 1.6, Y = "<line x1=\"" + e(U.x) + "\" y1=\"" + e(U.y) + "\" x2=\"" + e(U.x) + "\" y2=\"" + e(U.y + V) + "\" stroke=\"#111\" stroke-width=\"0.35\"/>";
(S.coluna || []).forEach(function (Z) {
X += W; Y += "<text x=\"" + e(U.x + 2.5) + "\" y=\"" + e(X) + "\" font-size=\"" + e(W) + "\" font-weight=\"bold\" fill=\"#111\">" + d(Z.titulo) + "</text>" +
"<line x1=\"" + e(U.x + 2.5) + "\" y1=\"" + e(X + 0.4) + "\" x2=\"" + e(U.x + 2.5 + (g() ? g().largura(Z.titulo, W, true) : 10)) + "\" y2=\"" + e(X + 0.4) + "\" stroke=\"#111\" stroke-width=\"0.15\"/>"; X += W * 0.5;
(Z.itens || []).forEach(function (_) {
C(_, W, U.w - 8, false).forEach(function ($, aa) { X += W * 1.28; if (X < U.y + V) Y += (aa === 0 ? "<text x=\"" + e(U.x + 3) + "\" y=\"" + e(X) + "\" font-size=\"" + e(W) + "\" fill=\"#111\">&#8226;</text>" : "") + "<text x=\"" + e(U.x + 5.5) + "\" y=\"" + e(X) + "\" font-size=\"" + e(W) + "\" fill=\"#111\">" + d($) + "</text>"; });
X += W * 0.3;
}); X += W * 0.8;
});
return Y;
}
function J(R, S, T, U, V, W) {
var X = U.carimbo, Y = a.Prancha, Z = Y && Y.modeloCarimbo && Y.modeloCarimbo(S) === "RA" && Y.carimboRA;
if (Z) {
var _ = R.carimboRA(S, T, U, { imagens: V.imagens, logo: V.logo, projeto: V.projeto, empresa: V.empresa, editor: false }), $ = /<svg\b[^>]*>([\s\S]*)<\/svg>/.exec(_); if (!$) return "";
var aa = $[1].replace(/<title>[\s\S]*?<\/title>/g, "").replace(/<image\b[^>]*?\bhref="(data:[^"]+)"([^>]*?)\/?>/g, function (ha, ia, ja) {
var ka = "c" + (W.n++); W.imagens[ka] = ia;
var la = function (ma) { return c((new RegExp("\\b" + ma + "=\"([^\"]*)\"").exec(ja) || [])[1], 0); };
return "<image data-im=\"" + ka + "\" data-fit=\"1\" x=\"" + la("x") + "\" y=\"" + la("y") + "\" width=\"" + la("width") + "\" height=\"" + la("height") + "\"/>";
});
return "<g transform=\"translate(" + e(X.x) + " " + e(X.y) + ")\">" + aa + "</g>";
}
var ba = S.carimbo || {}, ca = V.empresa || {}, da = "<rect x=\"" + e(X.x) + "\" y=\"" + e(X.y) + "\" width=\"" + e(X.w) + "\" height=\"" + e(X.h) + "\" fill=\"#fff\"/><line x1=\"" + e(X.x) + "\" y1=\"" + e(X.y) + "\" x2=\"" + e(X.x + X.w) + "\" y2=\"" + e(X.y) + "\" stroke=\"#111\" stroke-width=\"0.35\"/>";
var ea = Math.max(5.2, Math.min(7.4, X.w / 30)) * 25.4 / 72, fa = X.y;
function ga(ha, ia, ja) { fa += ea * 1.4; da += "<text x=\"" + e(X.x + X.w / 2) + "\" y=\"" + e(fa) + "\" font-size=\"" + e(ea) + "\" text-anchor=\"middle\"" + (ia ? " font-weight=\"bold\"" : "") + " fill=\"" + (ja || "#111") + "\">" + d(ha) + "</text><line x1=\"" + e(X.x) + "\" y1=\"" + e(fa + ea * 0.4) + "\" x2=\"" + e(X.x + X.w) + "\" y2=\"" + e(fa + ea * 0.4) + "\" stroke=\"#111\" stroke-width=\"0.2\"/>"; }
ga(ba.empresa || ca.nome || "", true); ga(ba.obra || S.nome || "", true, "#00406A"); ga("CONTEÚDO: " + (T.conteudo || S.nome || ""), true);
ga("RT: " + (ba.responsavel || ca.responsavel || "")); if (ba.local) ga("LOCAL: " + ba.local);
ga("DATA " + b(ba.data) + "   ESC " + b(T.escala) + "   COD " + b(T.numero || (ba.codigo ? ba.codigo + "-" + ("0" + T.n).slice(-2) : "")) + "   FOLHA " + ("0" + T.n).slice(-2) + "/" + ("0" + (S.folhas || []).length).slice(-2));
return da;
}
function K(R, S) {
var T = a.FolhaDesenho || (typeof require === "function" ? require("./folhadesenho.js") : null), U = "";
var V = S && S.campos, W = a.BimFolhaUI;
if (!V && W && W.camposDeBlocos && (R || []).some(function (X) { return X && X.tipo === "texto" && (X.linhas || []).join("").indexOf("#") >= 0; })) V = W.camposDeBlocos(R);
(R || []).forEach(function (X) {
if (!X) return;
if (X.tipo === "texto") U += D(X, V);
else if (X.tipo === "tabela") U += H(X);
else if (X.tipo === "desenho" && X.forma !== "imagem" && T) U += T.svg(X, { numeroRev: T.numeroRev(X, S && S.projeto) });
});
return U;
}
function L(R, S, T) {
var U = K(S, T);
return U ? String(R).replace(/<\/svg>\s*$/, function () { return "<g data-folha-mao=\"1\">" + U + "</g></svg>"; }) : R;
}
function M(R, S, T, U, V, W, X, Y) {
U = U || {}; W = W || {};
var Z = a.Prancha, _ = Z && Z.camposDoTexto ? Z.camposDoTexto(S, T, U.projeto, U.empresa) : null;
var $ = V, aa = $.papel, ba = $.moldura, ca = { n: 0, imagens: {}, alfa: {}, cfg: q(X), cam: { usados: {}, atual: {}, dyn: { ordem: [], nomes: {}, off: {} } }, vps: [], inter: Y || null, pr: S, fl: T, norma: !!$.norma }, da = "";
ca.papel = R.papelDaFolha ? R.papelDaFolha(T, U) : "#fff";
var ea = ca.escuro = R.modeloEscuro && !T.imagemInteira ? R.modeloEscuro(T, U) : null;
function fa(oa) { return ea && oa ? a.BimVisual.vestirFolha(oa, ea) : oa; }
function ga(oa, pa, qa, ra) { return ea ? "<rect x=\"" + e(oa) + "\" y=\"" + e(pa) + "\" width=\"" + e(qa) + "\" height=\"" + e(ra) + "\" fill=\"#ffffff\" data-vs=\"1\"/>" : ""; }
da += "<rect x=\"0\" y=\"0\" width=\"" + aa.w + "\" height=\"" + aa.h + "\" fill=\"" + ca.papel + "\"/>";
function ha(oa, pa) {
if (oa.tipo === "viewport") da += A(R, oa, pa, U, ca);
else if (oa.tipo === "texto") da += fa(D(oa, _, ca.norma));
else if (oa.tipo === "tabela") da += fa(H(oa, ca.norma));
else if (oa.tipo === "desenho") {
var qa = a.FolhaDesenho || (typeof require === "function" ? require("./folhadesenho.js") : null);
if (qa) da += fa((ca.norma && G() ? function (ta) { return G().piso(ta, 1).svg; } : String)(qa.svg(oa, { numeroRev: qa.numeroRev(oa, U.projeto), imagem: function (ta, ua, va, wa, xa) {
var ya = U.imagens && U.imagens[ta.chave]; if (!ya) return "";
var za = "d" + pa; ca.imagens[za] = ya; return ga(ua, va, wa, xa) + "<image data-im=\"" + za + "\" data-fit=\"1\" x=\"" + e(ua) + "\" y=\"" + e(va) + "\" width=\"" + e(wa) + "\" height=\"" + e(xa) + "\"/>";
} })));
}
else if (oa.tipo === "vista" || oa.tipo === "imagem") {
var ra = oa.tipo === "vista" ? U.vistas && U.vistas[oa.vistaId || oa.origemVista] : U.imagens && U.imagens[oa.chave];
if (ra) { var sa = "b" + pa; ca.imagens[sa] = ra; da += ga(oa.x, oa.y, oa.w, oa.h) + "<image data-im=\"" + sa + "\" data-fit=\"1\" x=\"" + e(oa.x) + "\" y=\"" + e(oa.y) + "\" width=\"" + e(oa.w) + "\" height=\"" + e(oa.h) + "\"/>"; }
if (oa.titulo) da += fa("<text x=\"" + e(oa.x) + "\" y=\"" + e(oa.y + oa.h + 4) + "\" font-size=\"3.528\" fill=\"#111\">" + d(oa.titulo) + "</text>");
}
}
if (T.imagemInteira && U.imagens && U.imagens[T.imagemInteira]) {
ca.imagens.i0 = U.imagens[T.imagemInteira]; da += "<image data-im=\"i0\" x=\"0\" y=\"0\" width=\"" + aa.w + "\" height=\"" + aa.h + "\"/>";
(T.blocos || []).forEach(ha);
} else {
var ia = $.norma ? a.FolhaNorma || (typeof require === "function" ? require("./folhanorma.js") : null) : null;
if (!ia) da += fa("<rect x=\"" + e(ba.x + 0.25) + "\" y=\"" + e(ba.y + 0.25) + "\" width=\"" + e(ba.w - 0.5) + "\" height=\"" + e(ba.h - 0.5) + "\" fill=\"none\" stroke=\"#111\" stroke-width=\"0.5\"/>");
var ja = ia ? ia.elementos(S, T, $, { empresa: U.empresa }) : null; var ka = ja && ja.qr; if (ja && ea) ja.qr = null;
if (ja) da += "<g data-folha-norma=\"1\">" + fa(ia.svg(ja)) + (ea && ka && !ka.noCarimbo ? ia.svgQr(ka, true) : "") + "</g>"; if (ja) ja.qr = ka;
(T.blocos || []).forEach(ha);
da += fa(I(R, S, $)) + J(R, S, T, $, U, ca);
if (ja && ja.qr && ja.qr.noCarimbo) da += ia.svgQr(ja.qr);
if (ia) da += fa("<rect x=\"" + e(ba.x) + "\" y=\"" + e(ba.y) + "\" width=\"" + e(ba.w) + "\" height=\"" + e(ba.h) + "\" fill=\"none\" stroke=\"#111\" stroke-width=\"" + $.linhaQuadro + "\"/>");
var la = ia ? 4.2 : 7.4, ma = ia ? ia.vagaTopo($, 22) : 20;
if (ca.inter && ca.inter.indice !== false && ca.inter.comIndice && ma >= 0) da += fa("<text x=\"" + ma + "\" y=\"" + la + "\" font-size=\"2.6\" fill=\"#0b57a4\">Indice de folhas</text><line x1=\"" + ma + "\" y1=\"" + e(la + 0.8) + "\" x2=\"" + e(ma + (g() ? g().largura("Indice de folhas", 2.6, false) : 20)) + "\" y2=\"" + e(la + 0.8) + "\" stroke=\"#0b57a4\" stroke-width=\"0.15\"/>");
var na = a.PdfInterativo || (typeof require === "function" ? require("./pdfinterativo.js") : null);
if (ca.inter && na && na.rodapeFolha && !(ia && (!ia.dados().tipos[$.norma.tipo].qr || (ja.qr && $.norma.qr.destino === "modelo3d")))) {
ca.rodape = na.rodapeFolha({ pr: S, folha: T }, $, ca.inter); da += ca.rodape.svg; }
}
da = da.replace(/<image data-im="([^"]+)" data-fit="1" x="([^"]*)" y="([^"]*)" width="([^"]*)" height="([^"]*)"\/>/g, function (oa, pa, qa, ra, sa, ta) {
var ua = W[pa]; qa = +qa; ra = +ra; sa = +sa; ta = +ta;
if (ua && ua.w > 0 && ua.h > 0) { var va = Math.min(sa / ua.w, ta / ua.h), wa = ua.w * va, xa = ua.h * va; qa += (sa - wa) / 2; ra += (ta - xa) / 2; sa = wa; ta = xa; }
return "<image data-im=\"" + pa + "\" x=\"" + e(qa) + "\" y=\"" + e(ra) + "\" width=\"" + e(sa) + "\" height=\"" + e(ta) + "\"/>";
});
return { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"" + aa.w + "mm\" height=\"" + aa.h + "mm\" viewBox=\"0 0 " + aa.w + " " + aa.h + "\">" + da + "</svg>", alfa: ca.alfa, imagens: ca.imagens, cam: ca.cam, vps: ca.vps, rodape: ca.rodape || null, escuro: ea };
}
function N(R, S) {
S = S || {}; var T = S.P || a.PranchaUI, U = g();
var V = S.codificar || P, W = S.dimensoes || null;
var X = [], Y = [];
var Z = S.interativo && S.interativo.ativo !== false ? S.interativo : null, _ = a.PdfInterativo || (typeof require === "function" ? require("./pdfinterativo.js") : null);
if (Z && !_) Z = null;
if (Z) Z.comIndice = Z.indice !== false && R.length >= 1;
R.forEach(function (ha, ia) { var ja = M(T, ha.pr, ha.folha, ha.rec, ha.geo, null, null); X.push({ it: ha, imagens: ja.imagens, alfa: ja.alfa, pref: "p" + ia + "_" }); });
var $ = {}, aa = {};
X.forEach(function (ha) { Object.keys(ha.imagens).forEach(function (ia) { $[ha.pref + ia] = ha.imagens[ia]; }); });
if (Z && Z.imagem3d && /^data:image\//.test(b(Z.imagem3d.uri))) $.capa3d = Z.imagem3d.uri;
var ba = Object.keys($), ca = {}, da = {};
X.forEach(function (ha) { Object.keys(ha.alfa || {}).forEach(function (ia) { da[ha.pref + ia] = 1; }); });
var ea = Promise.resolve();
ba.forEach(function (ha) { ea = ea.then(function () { return V($[ha], da[ha] ? { alfa: true } : undefined); }).then(function (ia) { if (ia && (typeof ia.flate === "string" || typeof ia.jpeg === "string")) { ca[ha] = ia; aa[ha] = { w: ia.pxW, h: ia.pxH }; } }); });
var fa = { usados: {}, atual: {}, dyn: { ordem: [], nomes: {}, off: {} } }, ga = q(S.camadas);
return ea.then(function () {
if (Z) { if (ca.capa3d) Z._capa3d = { w: ca.capa3d.pxW, h: ca.capa3d.pxH }; else delete Z._capa3d; }
var ha = [];
var ia = X.map(function (qa) {
var ra = {}; Object.keys(qa.imagens).forEach(function (ta) { if (aa[qa.pref + ta]) ra[ta] = aa[qa.pref + ta]; });
var sa = M(T, qa.it.pr, qa.it.folha, qa.it.rec, qa.it.geo, ra, S.camadas, Z); ha.push(sa);
Object.keys(sa.cam.usados).forEach(function (ta) { fa.usados[ta] = 1; });
sa.cam.dyn.ordem.forEach(function (ta) { if (fa.dyn.ordem.indexOf(ta) < 0) fa.dyn.ordem.push(ta); fa.dyn.nomes[ta] = sa.cam.dyn.nomes[ta]; if (sa.cam.dyn.off[ta]) fa.dyn.off[ta] = true; }); if (sa.cam.atual.parede && !fa.atual.parede) fa.atual.parede = sa.cam.atual.parede;
return sa.svg.replace(/data-im="([^"]+)"/g, function (ta, ua) { return "data-im=\"" + qa.pref.replace(/[^A-Za-z0-9]/g, "") + ua + "\""; });
});
var ja = {}; Object.keys(ca).forEach(function (qa) { ja[qa.replace(/[^A-Za-z0-9]/g, "")] = ca[qa]; });
var ka = ga && Object.keys(fa.usados).length ? y(ga, fa) : null;
var la = null, ma = null, na = ia;
if (Z) {
ma = _.planejar({ itens: R, res: ha, I: Z, P: T, camadas: ka, avisos: [] });
ia = ia.map(function (qa, ra) { var sa = ma.acrescimos && ma.acrescimos[ra], ta = ha[ra].escuro; return sa ? qa.replace(/<\/svg>\s*$/, (ta ? a.BimVisual.vestirFolha(sa, ta) : sa) + "</svg>") : qa; });
na = ma.antes.concat(ia, ma.depois);
la = { anot: ma.anot, outline: ma.outline, anexos: ma.anexos, modos: ma.modos, idioma: "pt-BR" };
}
var oa = U.pdf(na, { titulo: S.titulo || "Folhas", imagensPorChave: ja, camadas: ka, interativo: la });
var pa = (ma ? ma.avisos : []).slice();
if (oa.length > 30 * 1048576) pa.push("O PDF tem " + (oa.length / 1048576).toFixed(1) + " MB (acima de 30 MB): reduza as vistas 3D, as imagens ou os anexos.");
return { bytes: oa, paginas: na.length, folhas: ia.length, imagens: Object.keys(ja).length, svgs: na, camadas: ka ? Object.keys(fa.usados) : [], avisos: pa, interativo: la, snapshots: ma ? ma.snapshots : [], modos: ma ? ma.modos : [] };
});
}
function O(R) { var S = "", T = 0x8000; for (var U = 0; U < R.length; U += T) S += String.fromCharCode.apply(null, R.subarray(U, U + T)); return S; }
function P(R, S) {
S = S || {};
return new Promise(function (T) {
var U = new a.Image();
U.onload = function () {
try {
var V = U.naturalWidth || U.width || 1, W = U.naturalHeight || U.height || 1, X = S.maxPx || 8192;
if (/^data:image\/svg/.test(R) || !(U.naturalWidth > 0)) { var Y = Math.max(1, 2400 / Math.max(V, W)); V = Math.round(V * Y); W = Math.round(W * Y); }
if (Math.max(V, W) > X) { var Z = X / Math.max(V, W); V = Math.round(V * Z); W = Math.round(W * Z); }
var _ = a.document.createElement("canvas"); _.width = V; _.height = W;
var $ = _.getContext("2d"), aa = S.alfa && typeof a.CompressionStream === "function";
if (!aa) { $.fillStyle = "#fff"; $.fillRect(0, 0, V, W); }
$.drawImage(U, 0, 0, V, W);
if (aa) {
var ba = $.getImageData(0, 0, V, W).data, ca = new Uint8Array(V * W * 3), da = new Uint8Array(V * W), ea = false;
for (var fa = 0, Y = 0, ga = 0; fa < ba.length; fa += 4, ga++) { var ha = ba[fa + 3]; da[ga] = ha; if (ha < 255) ea = true; ca[Y++] = ha ? ba[fa] : 255; ca[Y++] = ha ? ba[fa + 1] : 255; ca[Y++] = ha ? ba[fa + 2] : 255; }
var ia = function (ra) { return new a.Response(new a.Blob([ra]).stream().pipeThrough(new a.CompressionStream("deflate"))).arrayBuffer().then(function (sa) { return O(new Uint8Array(sa)); }); };
Promise.all([ia(ca), ea ? ia(da) : null]).then(function (ra) { var sa = { flate: ra[0], pxW: V, pxH: W }; if (ra[1]) sa.alfa = ra[1]; T(sa); }, function () { T(null); });
return;
}
if (typeof a.CompressionStream === "function") {
var ja = $.getImageData(0, 0, V, W).data, ka = new Uint8Array(V * W * 3);
for (var la = 0, ma = 0; la < ja.length; la += 4) { ka[ma++] = ja[la]; ka[ma++] = ja[la + 1]; ka[ma++] = ja[la + 2]; }
var na = new a.CompressionStream("deflate"), oa = new a.Blob([ka]).stream().pipeThrough(na);
new a.Response(oa).arrayBuffer().then(function (ra) { T({ flate: O(new Uint8Array(ra)), pxW: V, pxH: W }); }, function () { T(null); });
return;
}
var pa = _.toDataURL("image/jpeg", 0.97).split(",")[1], qa = a.atob(pa);
T({ jpeg: qa, pxW: V, pxH: W });
} catch (ra) { T(null); }
};
U.onerror = function () { T(null); };
U.src = R;
});
}
var Q = { CAMADAS: l, classificar: x, svgDaFolha: M, svgDosBlocos: K, comBlocos: L, gerar: N, resolverCss: k, codificarNavegador: P };
a.FolhaPdf = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
