/*RA:0eb4d6da4802d5795cd75d971cc34fa3:50d566b98e749efabea8cf496e46941e*/
(function (a) {
"use strict";
function b(da, ea) { if (a[da]) return a[da]; if (typeof require === "function") { try { return require(ea); } catch (fa) { } } return null; }
var c = null, d = null, e = null, f = null;
function g() {
c = c || b("WoodFrameQuadro", "./woodframequadro.js");
d = d || b("MadEngPranchas", "./madengpranchas.js"); e = d && d._p; f = e && e.I;
return !!(c && d && e && f);
}
var h = "#c00000";
function i(da) { return Array.isArray(da) ? da : []; }
function j(da, ea) { if (da == null || da === "") return ea; var fa = Number(da); return isFinite(fa) ? fa : ea; }
function k(da) { return Math.round(da * 1e6) / 1e6; }
function l(da) { return Math.round(da * 1e4) / 1e4; }
function m(da) { return Math.round(da * 1000); }
function n(da) { return (da < 10 ? "0" : "") + da; }
function o(da, ea) { return f.br(da, ea); }
function p(da) { var ea = Math.round(da * 1000) / 10; return Math.abs(ea - Math.round(ea)) < 1e-6 ? String(Math.round(ea)) : o(ea, 1); }
function q(da) { return String(da.nivelBase || da.nivelId || da.nivel || "n0"); }
function r(da, ea) {
var fa = i(da), ga; if (!fa.length) return 0;
for (ga = 0; ga < fa.length; ga++) if (ea >= fa[ga].u0 - 1e-9 && ea <= fa[ga].u1 + 1e-9) return fa[ga].a + fa[ga].b * ea;
var ha = fa[ea < fa[0].u0 ? 0 : fa.length - 1]; return ha.a + ha.b * ea;
}
var s = { "guia-inferior": "Guia inferior", "guia-superior": "Guia superior (dupla)", "montante": "Montante", "montante-extremo": "Montante de extremidade",
"montante-canto": "Montante de canto", "montante-encontro": "Montante de encontro T/X", "ombreira-rei": "Ombreira rei (king)", "ombreira-jack": "Ombreira jack (trimmer)",
"verga": "Verga", "cripple-superior": "Cripple superior", "cripple-inferior": "Cripple inferior", "peitoril": "Peitoril", "bloco": "Bloco de pregação",
"bloqueador": "Bloqueador", "espacador-verga": "Espaçador da verga (OSB/compensado)" };
var t = { "guia-inferior": "GI", "guia-superior": "GS", "montante": "M", "montante-extremo": "ME", "montante-canto": "MC", "montante-encontro": "MT", "ombreira-rei": "OR",
"ombreira-jack": "OJ", "verga": "V", "cripple-superior": "CS", "cripple-inferior": "CI", "peitoril": "PT", "bloco": "BL", "bloqueador": "BQ", "espacador-verga": "EV" };
var u = ["guia-inferior", "guia-superior", "montante", "montante-extremo", "montante-canto", "montante-encontro", "ombreira-rei", "ombreira-jack", "verga", "espacador-verga",
"cripple-superior", "cripple-inferior", "peitoril", "bloco", "bloqueador"];
function v(da) { return /^guia-superior/.test(da) ? "guia-superior" : da; }
function w(da, ea) {
g();
var fa = [], ga = [], ha = {};
if (!c) return { lista: [], avisos: ["js/woodframequadro.js não carregou."] };
ha = c.vaosDasParedes(da, ea || {}) || {};
var ia = (ea && ea.numeracao) || {}, ja = {}, ka = 0, la = i(da && da.caixas).filter(function (ma) { return c.ehWf(ma); });
la.forEach(function (ma) { var na = Math.round(j(ma.wfPainel != null ? ma.wfPainel : ia[ma.id], 0)); if (na > 0 && !ja[na]) { ja[na] = 1; ma._wfN = na; if (na > ka) ka = na; } else ma._wfN = 0; });
la.forEach(function (ma) { if (!ma._wfN) { ma._wfN = ++ka; ja[ma._wfN] = 1; } ma.wfPainel = ma._wfN; if (ea) { ea.numeracao = ea.numeracao || {}; ea.numeracao[ma.id] = ma._wfN; } });
la.slice().sort(function (ma, na) { return ma._wfN - na._wfN; }).forEach(function (ma) {
var na = ha[ma.id] ? i(ha[ma.id].aceitos) : [];
var oa = c.paraParede(ma, na);
if (!oa || !oa.ok) { fa.push("Wood Frame " + ma.id + ": " + (oa && oa.motivo ? oa.motivo : "quadro não gerado")); return; }
var pa = ma._wfN;
ga.push({ marca: "P" + n(pa), n: pa, parede: String(ma.id), nivel: q(ma), c: ma, vaos: na, res: oa, espelho: !!ma.inverterFaces,
tipo: String((ma.tipoParede && (ma.tipoParede.rotulo || ma.tipoParede.id)) || "Wood Frame") });
});
ga.forEach(function (ma) { ma.res.avisos.forEach(function (na) { fa.push(ma.marca + " (" + ma.parede + "): " + na); }); });
return { lista: ga, avisos: fa };
}
function x(da) {
var ea = /^(\d+)x(\d+)$/.exec(String(da.compra || ""));
return ea ? (+ea[1] / 1000) * (+ea[2] / 1000) * da.comp : da.vol;
}
function y(da) {
g();
var ea = da.res, fa = {}, ga = [], ha = {}, ia = [], ja = {};
ea.pecas.forEach(function (qa) {
if (qa.grupo === "osb") {
var ra = m(qa.u1 - qa.u0), sa = m(qa.y1 - qa.y0), ta = ra + "x" + sa + (qa.pol ? "|" + qa.pol.map(function (za) { return m(za[0] - qa.u0) + "," + m(za[1] - qa.y0); }).join(";") : "");
if (!ha[ta]) { ha[ta] = { w: ra, h: sa, qtd: 0, ids: [], rec: !!qa.pol }; ia.push(ta); }
ha[ta].qtd++; ha[ta].ids.push(qa.id); return;
}
var ua = v(qa.tipo), va = m(qa.comp), wa = qa.pol ? m(qa.compMin != null ? qa.compMin : qa.comp) : va, xa = qa.pol && qa.ang ? qa.ang : 0, ya = ua + "|" + qa.secao + "|" + va + (qa.pol ? "|" + wa + "|" + xa + (qa.duplo ? "|bico" : "") : "");
if (!fa[ya]) { fa[ya] = { tipo: ua, nome: s[ua] || ua, secao: qa.secao, compra: qa.compra || null, comp_mm: va, comp_min_mm: wa, ang: xa || null, bico: !!qa.duplo, qtd: 0, vol_m3: 0, vol_bruta_m3: 0, ids: [], grupo: qa.grupo, vao: qa.vao || null }; ga.push(ya); }
fa[ya].qtd++; fa[ya].vol_m3 += qa.vol; fa[ya].ids.push(qa.id);
fa[ya].vol_bruta_m3 += x(qa);
});
var ka = ga.map(function (qa) { return fa[qa]; });
ka.sort(function (qa, ra) {
var sa = u.indexOf(qa.tipo), ta = u.indexOf(ra.tipo); if (sa < 0) sa = 99; if (ta < 0) ta = 99;
return sa !== ta ? sa - ta : (ra.comp_mm - qa.comp_mm || (qa.secao < ra.secao ? -1 : 1));
});
if (da.calc) {
var la = da.calc.montante ? da.calc.montante.secao[0] + "x" + da.calc.montante.secao[1] : null, ma = {};
i(da.calc.vergas).forEach(function (qa) { ma[String(qa.vao)] = qa.secao[0] + "x" + qa.secao[1]; });
ka.forEach(function (qa) {
if (/^(montante|montante-extremo|montante-canto|montante-encontro|ombreira-rei|ombreira-jack)$/.test(qa.tipo) && la) qa.secaoCalc = la;
else if (qa.tipo === "verga" && qa.vao != null && ma[String(qa.vao)]) qa.secaoCalc = ma[String(qa.vao)];
});
}
var na = {};
ka.forEach(function (qa) {
var ra = t[qa.tipo] || "X"; na[ra] = (na[ra] || 0) + 1;
qa.marca = da.marca + "-" + ra + na[ra]; qa.vol_m3 = k(qa.vol_m3); qa.vol_bruta_m3 = k(qa.vol_bruta_m3);
qa.ids.forEach(function (sa) { ja[sa] = qa.marca; });
});
var oa = ia.map(function (qa) { return ha[qa]; });
oa.sort(function (qa, ra) { return (ra.w * ra.h) - (qa.w * qa.h); });
oa.forEach(function (qa, ra) { qa.marca = da.marca + "-O" + (ra + 1); qa.nome = qa.rec ? "Chapa de OSB (recorte inclinado)" : "Chapa de OSB (recorte)"; qa.secao = "OSB " + o(j(ea.osb.e, 0), 1) + " mm"; qa.comp_mm = Math.max(qa.w, qa.h); qa.dim = qa.w + "×" + qa.h + (qa.rec ? " (inclin.)" : ""); qa.ids.forEach(function (sa) { ja[sa] = qa.marca; }); });
var pa = { pecas: 0, espacadores: 0, vol_m3: 0, vol_bruta_m3: 0 };
ka.forEach(function (qa) { if (qa.grupo === "madeira") { pa.pecas += qa.qtd; pa.vol_m3 += qa.vol_m3; pa.vol_bruta_m3 += qa.vol_bruta_m3; } else pa.espacadores += qa.qtd; });
pa.vol_m3 = k(pa.vol_m3); pa.vol_bruta_m3 = k(pa.vol_bruta_m3);
pa.osbChapas = ea.osb.chapas; pa.osbRecortes = ea.pecas.filter(function (qa) { return qa.grupo === "osb"; }).length; pa.osbArea_m2 = ea.osb.area;
return { painel: da.marca, modulo: i(ea.params.osbModulo).join("×"), linhas: ka, osb: oa, totais: pa, marcaDe: ja, temCalc: !!da.calc, temEmpena: !!ea.empena };
}
function z(da) {
var ea = {}, fa = [], ga = {}, ha = [], ia = { chapas: 0, recortes: 0, area_m2: 0, itens: [] }, ja = { qtd: 0 };
var ka = { pecas: 0, vol_m3: 0, vol_bruta_m3: 0, comp_m: 0 };
da.forEach(function (na) {
var oa = na.corte;
oa.linhas.forEach(function (ra) {
if (ra.grupo !== "madeira") { ja.qtd += ra.qtd; return; }
var sa = ra.tipo + "|" + ra.secao + "|" + ra.comp_mm + (ra.ang ? "|" + ra.comp_min_mm + "|" + ra.ang + (ra.bico ? "|bico" : "") : "");
if (!ea[sa]) { ea[sa] = { tipo: ra.tipo, nome: ra.nome, secao: ra.secao, compra: ra.compra, comp_mm: ra.comp_mm, comp_min_mm: ra.comp_min_mm, ang: ra.ang || null, bico: !!ra.bico, qtd: 0, vol_m3: 0, vol_bruta_m3: 0, paineis: [] }; fa.push(sa); }
var ta = ea[sa]; ta.qtd += ra.qtd; ta.vol_m3 += ra.vol_m3; ta.vol_bruta_m3 += ra.vol_bruta_m3; if (ta.paineis.indexOf(na.marca) < 0) ta.paineis.push(na.marca);
var ua = ra.secao;
if (!ga[ua]) { ga[ua] = { secao: ra.secao, compra: ra.compra, pecas: 0, comp_m: 0, vol_m3: 0, vol_bruta_m3: 0 }; ha.push(ua); }
if (!ga[ua].compra && ra.compra) ga[ua].compra = ra.compra;
ga[ua].pecas += ra.qtd; ga[ua].comp_m += ra.qtd * ra.comp_mm / 1000; ga[ua].vol_m3 += ra.vol_m3; ga[ua].vol_bruta_m3 += ra.vol_bruta_m3;
ka.pecas += ra.qtd; ka.vol_m3 += ra.vol_m3; ka.vol_bruta_m3 += ra.vol_bruta_m3; ka.comp_m += ra.qtd * ra.comp_mm / 1000;
});
ia.chapas += oa.totais.osbChapas; ia.recortes += oa.totais.osbRecortes; ia.area_m2 += oa.totais.osbArea_m2;
if (oa.totais.osbChapas > 0) {
var pa = na.res.osb.e == null ? null : na.res.osb.e, qa = ia.itens.filter(function (ra) { return ra.e === pa && ra.modulo === oa.modulo; })[0];
if (!qa) ia.itens.push(qa = { e: pa, modulo: oa.modulo, chapas: 0 }); qa.chapas += oa.totais.osbChapas;
}
});
var la = fa.map(function (na) { var oa = ea[na]; oa.vol_m3 = k(oa.vol_m3); oa.vol_bruta_m3 = k(oa.vol_bruta_m3); return oa; });
la.sort(function (na, oa) {
if (na.secao !== oa.secao) { var pa = A(na.secao), qa = A(oa.secao); return pa[1] !== qa[1] ? pa[1] - qa[1] : pa[0] - qa[0]; }
var ra = u.indexOf(na.tipo), sa = u.indexOf(oa.tipo); if (ra < 0) ra = 99; if (sa < 0) sa = 99;
return ra !== sa ? ra - sa : oa.comp_mm - na.comp_mm;
});
var ma = ha.map(function (na) { var oa = ga[na]; oa.comp_m = l(oa.comp_m); oa.vol_m3 = k(oa.vol_m3); oa.vol_bruta_m3 = k(oa.vol_bruta_m3); return oa; });
ma.sort(function (na, oa) { var pa = A(na.secao), qa = A(oa.secao); return pa[1] !== qa[1] ? pa[1] - qa[1] : pa[0] - qa[0]; });
ia.area_m2 = l(ia.area_m2); ka.vol_m3 = k(ka.vol_m3); ka.vol_bruta_m3 = k(ka.vol_bruta_m3); ka.comp_m = l(ka.comp_m);
return { linhas: la, secoes: ma, totais: ka, osb: ia, espacadores: ja.qtd };
}
function A(da) { var ea = /(\d+)x(\d+)/.exec(String(da)); return ea ? [+ea[1], +ea[2]] : [0, 0]; }
function B(da) { return String(da).replace("x", "×"); }
function C(da, ea, fa) { return e.MP.largTexto(ea, fa); }
function D(da, ea, fa, ga, ha, ia, ja) {
var ka, la = 1.4, ma, na, oa, pa = 24, qa = null;
for (na = 1.5; na <= ja; na += la) {
for (oa = 0; oa < pa; oa++) {
ma = (oa * 2 * Math.PI) / pa + (na * 0.37);
var ra = ea + na * Math.cos(ma), sa = fa + na * Math.sin(ma), ta = [ra - ga / 2, sa - ha / 2, ra + ga / 2, sa + ha / 2];
if (ta[0] < ia[0] || ta[2] > ia[2] || ta[1] < ia[1] || ta[3] > ia[3]) continue;
if (!da.livre(ta, 0.5)) continue;
var ua = Math.max(ta[0], Math.min(ea, ta[2])), va = Math.max(ta[1], Math.min(fa, ta[3]));
if (da.cortaTexto(ua, va, ea, fa)) continue;
qa = [ra, sa, ua, va]; return qa;
}
}
return qa;
}
function E(da, ea, fa, ga, ha, ia) {
var ja = da.E.T.nota, ka = C(da, ga, ja) + 1.0, la = D(da, ea, fa, ka, ja + 0.6, ha, ia || 40);
if (!la) return false;
da.texto(la[0], la[1], ga, ja, { al: "C", meio: true });
var ma = Math.sqrt((la[2] - ea) * (la[2] - ea) + (la[3] - fa) * (la[3] - fa));
if (ma > 0.6) da.linha(la[2], la[3], ea, fa, "MAD-FINA");
da.ponto(ea, fa, 0.4);
return true;
}
function F(da, ea, fa, ga, ha, ia) {
var ja = C(da, ga, ha) + 0.8, ka, la, ma = 16;
for (ka = 0; ka <= ia; ka += 1.2) for (la = 0; la < (ka === 0 ? 1 : ma); la++) {
var na = la * 2 * Math.PI / ma, oa = ea + ka * Math.cos(na), pa = fa + ka * Math.sin(na), qa = [oa - ja / 2, pa - ha * 0.76, oa + ja / 2, pa + ha * 0.18];
if (da.livre(qa, 0.4)) { da.texto(oa, pa, ga, ha, { al: "C" }); return true; }
}
return false;
}
function G(da, ea, fa, ga, ha) {
var ia = 4, ja, ka = [];
for (ja = 0; ja <= ia; ja++) { var la = ja / ia, ma = (ja % 2 ? 1.2 : -1.2); ka.push(ha ? [ea + (ja === 0 || ja === ia ? 0 : ma), fa + (ga - fa) * la] : [fa + (ga - fa) * la, ea + (ja === 0 || ja === ia ? 0 : ma)]); }
da.poli(ka, "MAD-FINA", false);
}
var H = [20, 25, 50, 100];
function I(da) {
var ea = [{ t: "MARCA", al: "E" }, { t: "PEÇA", al: "E" }, { t: ["SEÇÃO", "mm"] }, { t: ["COMPRA", "bruta mm"] }, { t: ["COMP.", "mm"] }, { t: "QTD" }, { t: ["VOL. final / bruta", "m³"] }];
if (da && da.temCalc) ea.splice(3, 0, { t: ["SEÇÃO CALC.", "mm"] });
if (da && da.temEmpena) ea.splice(da.temCalc ? 6 : 5, 0, { t: ["COMP. MÍN.", "mm"] }, { t: ["CORTE", "graus"] });
return ea;
}
function J(da) {
var ea = [], fa = !!(da && da.temCalc), ga = !!(da && da.temEmpena);
function ha(ka, la, ma, na) {
if (fa && Array.isArray(ka)) ka.splice(3, 0, la);
if (ga && Array.isArray(ka)) ka.splice(fa ? 6 : 5, 0, ma == null ? "-" : ma, na == null ? "-" : na);
return ka;
}
da.linhas.forEach(function (ka) { ea.push(ha([ka.marca, ka.nome, ka.secao.replace("x", "×"), ka.compra ? ka.compra.replace("x", "×") : "-", String(ka.comp_mm), String(ka.qtd), ka.grupo === "madeira" ? o(ka.vol_m3, 4) + " / " + o(ka.vol_bruta_m3, 4) : "-"],
ka.secaoCalc ? ka.secaoCalc.replace("x", "×") + (ka.secaoCalc !== ka.secao ? " *" : "") : "-",
ka.ang ? String(ka.comp_min_mm) : "-", ka.ang ? o(ka.ang, 1) + (ka.bico ? " (bico)" : "") : "-")); });
if (da.osb.length) {
ea.push({ titulo: "CHAPAS DE OSB (recortes dos módulos de " + da.modulo + " mm)" });
da.osb.forEach(function (ka) { ea.push(ha([ka.marca, ka.nome, ka.secao.replace("OSB ", "") , "-", ka.dim, String(ka.qtd), "-"], "-", "-", "-")); });
}
var ia = da.totais, ja = ["QTD (madeira)", String(ia.pecas) + " peças de madeira" + (ia.espacadores ? " + " + ia.espacadores + " espaçador(es)" : "") + " · " + ia.osbChapas + " chapa(s) de OSB", "", "", "", String(ia.pecas), o(ia.vol_m3, 4) + " / " + o(ia.vol_bruta_m3, 4)];
ea.push({ total: ha(ja, "", "", "") });
return ea;
}
function K(da) {
var ea = da.calc, fa = [], ga = ea.montante, ha = ea.pregoBorda, ia = ea.hd, ja = function (ka, la) { return o(ka, la); };
if (ga) fa.push({ t: "CÁLCULO NBR 7190-1:2022 (MEMORIAL): MONTANTE 38×" + ga.secao[1] + " C/ " + ga.espac + " MM, η = " + ja(ga.eta, 2) + (ga.modelo[1] !== ga.secao[1] || ga.espacModelo !== ga.espac ? " - MODELO 38×" + ga.modelo[1] + " C/ " + ga.espacModelo + " MM REPROVA (η = " + ja(ga.etaModelo, 2) + "): ATUALIZAR O TIPO" : " - MODELO ATENDE"), verm: !!(ga.modelo[1] !== ga.secao[1] || ga.espacModelo !== ga.espac) });
else fa.push({ t: "CÁLCULO NBR 7190-1:2022: NENHUM MONTANTE DO CATÁLOGO ATENDE (VER MEMORIAL)", verm: true });
ea.vergas.forEach(function (ka) { fa.push({ t: "VERGA " + String(ka.vao).toUpperCase() + ": 2×38×" + ka.secao[1] + " (COMPRA " + String(ka.compra || "-").replace("x", "×") + "), η = " + ja(ka.eta, 2) + ", " + ka.jacks + " JACK(S) POR LADO" + (ka.mudou ? " - TABELA DO MODELO 38×" + ka.tabela[1] + " NÃO ATENDE" : ""), verm: !ka.ok || !!ka.mudou }); });
if (ha) fa.push({ t: "PREGO DE BORDA DO OSB (" + ha.prego.toUpperCase() + ") A " + ha.s + " MM" + (ha.s !== ha.modelo ? " (MODELO " + ha.modelo + " MM NÃO ATENDE)" : "") + ", η = " + ja(ha.eta, 2) + (ia ? " - HOLD-DOWN Td = " + ja(ia.ini, 1) + " kN (PONTA A) / " + ja(ia.fim, 1) + " kN (PONTA B); MÁX. " + ja(ia.max, 1) + " kN" : ""), verm: !ha.atende || ha.s !== ha.modelo });
if (ea.preliminar) fa.push({ t: "PRELIMINAR: HÁ PREMISSA A CONFIRMAR PELO RT E/OU VERIFICAÇÃO DO MODELO QUE REPROVA (MEMORIAL, SEÇÃO DE PREMISSAS).", verm: true });
return fa;
}
function L(da, ea) {
return function (fa) {
var ga = fa.D, ha = fa.geo.area, ia = ga.E.T, ja = da.res, ka = ja.L, la = ja.H, ma = ja.deslocU, na = 1000 / ea, oa = da.espelho, pa = da.corte, qa = ja.params;
var ra = ja.b;
function sa(sb) { var tb = sb - ma; return xa + (oa ? ka - tb : tb) * na; }
function ta(sb) { return Ba - sb * na; }
function ua(sb, tb) { var ub = sa(sb), vb = sa(tb); return [Math.min(ub, vb), Math.max(ub, vb)]; }
var va = f.tituloVista(ga, ha.x + 2, ha.y + 2, "PAINEL " + da.marca + " - ELEVAÇÃO DO QUADRO E MODULAÇÃO DO OSB", "ESC. 1:" + ea + "  -  PAREDE " + da.parede + "  -  " + da.tipo.toUpperCase() + "  -  VISTA PELO LADO INTERNO", da.marca);
var wa = f.medirTabela(ga, I(pa), J(pa), { fs: ia.tabela });
var xa = ha.x + 30, ya = ka * na, za = xa + ya;
var Aa = ha.y + 2 + va + 36, Ba = Aa + la * na;
var Ca = za + 24 + wa.w <= ha.x + ha.w - 1;
var Da = {}, Ea;
var Fa = { "verga": "MAD-PRINCIPAL", "peitoril": "MAD-PRINCIPAL", "bloco": "MAD-FINA", "bloqueador": "MAD-FINA" };
ja.pecas.forEach(function (sb) {
if (sb.grupo !== "madeira") return;
var tb = ua(sb.u0, sb.u1), ub = ta(sb.y1), vb = ta(sb.y0), wb = sb.tipo + "|" + tb[0].toFixed(2) + "|" + tb[1].toFixed(2) + "|" + ub.toFixed(2) + "|" + vb.toFixed(2) + (sb.pol ? "|p" : "");
if (Da[wb]) return; Da[wb] = 1;
if (sb.pol) ga.poli(sb.pol.map(function (xb) { return [sa(xb[0]), ta(xb[1])]; }), Fa[sb.tipo] || "MAD-PECA", true);
else ga.ret(tb[0], ub, tb[1] - tb[0], vb - ub, Fa[sb.tipo] || "MAD-PECA");
});
var Ga = qa.origem === "fim" ? ka : 0, Ha = [];
ja.pecas.forEach(function (sb) {
if (sb.grupo !== "madeira" || !/^(montante|montante-extremo)$/.test(sb.tipo)) return;
Ha.push({ u: (sb.u0 + sb.u1) / 2 - ma, prio: 1, eixo: true });
});
ja.vaos.forEach(function (sb) { Ha.push({ u: sb.x0 - ma, prio: 0 }); Ha.push({ u: sb.x1 - ma, prio: 0 }); });
function Ia(sb) { return xa + (oa ? ka - sb : sb) * na; }
var Ja = [];
Ha.filter(function (sb) { return Ia(sb.u) - xa > 3.6 && za - Ia(sb.u) > 3.6; }).sort(function (sb, tb) { return sb.prio - tb.prio || sb.u - tb.u; }).forEach(function (sb) {
var tb = Ia(sb.u); if (Ja.every(function (ub) { return Math.abs(ub.x - tb) >= 3.6; })) Ja.push({ u: sb.u, x: tb, eixo: sb.eixo });
});
Ja.sort(function (sb, tb) { return sb.x - tb.x; });
var Ka = Aa - 12, La = Ka - 11;
ja.pecas.forEach(function (sb) {
if (sb.grupo !== "madeira" || !/^(montante|montante-extremo)$/.test(sb.tipo)) return;
var tb = sa((sb.u0 + sb.u1) / 2); ga.linha(tb, Aa - 3, tb, Ba + 2, "MAD-EIXO");
});
ga.linha(xa, Ka, za, Ka, "MAD-COTA");
Ja.forEach(function (sb) {
if (!sb.eixo) ga.linha(sb.x, Aa - 0.5, sb.x, Ka, "MAD-FINA");
else ga.linha(sb.x, Aa - 3, sb.x, Ka, "MAD-EIXO");
ga.linha(sb.x - 0.9, Ka + 0.9, sb.x + 0.9, Ka - 0.9, "MAD-FINA");
ga.texto(sb.x + ia.cota * 0.29, Ka - 1.3, p(Math.abs(sb.u - Ga)), ia.cota, { rot: -90 });
});
ga.linha(xa - 0.9, Ka + 0.9, xa + 0.9, Ka - 0.9, "MAD-FINA"); ga.linha(za - 0.9, Ka + 0.9, za + 0.9, Ka - 0.9, "MAD-FINA");
ga.texto(xa - 3.6, Ka - 1.6, "COTAS ACUM. cm", ia.nota * 0.84, { al: "D", cor: "#555" });
ga.linha(xa, Aa - 1, xa, La - 1.5, "MAD-COTA"); ga.linha(za, Aa - 1, za, La - 1.5, "MAD-COTA");
ga.cadeia([[xa, La], [za, La]], 0, [p(ka)], { semExt: true });
var Ma = oa ? za : xa, Na = oa ? xa : za;
ga.balao(Ma + (oa ? 6 : -6), La, "A"); ga.balao(Na + (oa ? -6 : 6), La, "B");
var Oa = [0]; ja.vaos.forEach(function (sb) { [sb.y0, sb.y1].forEach(function (tb) { if (tb > 0.001 && tb < la - 0.001 && Oa.every(function (ub) { return Math.abs(ub - tb) > 0.004; })) Oa.push(tb); }); });
var Pa = ja.empena, Qa = la, Ra = la;
if (Pa) { var Sa = oa ? ma + ka : ma, Ta = oa ? ma : ma + ka; Qa = r(Pa.topo, Sa); Ra = r(Pa.topo, Ta); Oa = Oa.filter(function (sb) { return sb < Qa - 0.001; }); }
Oa.push(Qa); Oa.sort(function (sb, tb) { return sb - tb; });
if (Oa.length > 2) ga.cadeia(Oa.map(function (sb) { return [xa, ta(sb)]; }), 9, Oa.slice(1).map(function (sb, tb) { return p(sb - Oa[tb]); }));
ga.cadeia([[xa, ta(0)], [xa, ta(Qa)]], Oa.length > 2 ? 21 : 9, [p(Qa)]);
var Ua = Ra - 2 * ra;
ga.cadeia([[za, ta(0)], [za, ta(ra)], [za, ta(Ua)], [za, ta(Ra)]], -11, [p(ra), p(Ua - ra), p(2 * ra)].map(function (sb) { return sb; }));
if (Pa) {
i(Pa.topo).forEach(function (sb) {
var tb = Math.max(sb.u0, ma), ub = Math.min(sb.u1, ma + ka); if (ub <= tb) return;
ga.linha(Ia(tb - ma), ta(sb.a + sb.b * tb), Ia(ub - ma), ta(sb.a + sb.b * ub), "MAD-OCULTA");
});
var Va = ma, Wa = -1; i(Pa.topo).forEach(function (sb) { [Math.max(sb.u0, ma), Math.min(sb.u1, ma + ka)].forEach(function (tb) { var ub = sb.a + sb.b * tb; if (ub > Wa + 1e-6) { Wa = ub; Va = tb; } }); });
ga.texto(Ia(Va - ma), ta(Wa) - 2.6, "TOPO DO TELHADO - ALT. MÁX. " + p(Wa) + " cm - INCL. " + Pa.angulos.map(function (sb) { return o(sb, 1); }).join(" / ") + "°", ia.nota * 0.92, { al: "C" });
}
ja.vaos.forEach(function (sb) {
var tb = ua(sb.x0, sb.x1), ub = (ta(sb.y0) + ta(sb.y1)) / 2;
ga.cadeia([[tb[0], ub], [tb[1], ub]], 0, [p(sb.x1 - sb.x0)], { semExt: true });
var vb = (tb[0] + tb[1]) / 2 + 0;
var wb = String(sb.id).toUpperCase(); ga.texto(vb, ta(sb.y1) + 4.6, /^(PORTA|JANELA)/.test(wb) ? wb : (sb.porta ? "PORTA " : "JANELA ") + wb, ia.nota * 0.92, { al: "C" });
ga.texto(vb, ub + 7.2, "H = " + p(sb.y1 - sb.y0) + (sb.porta ? "" : "  PEIT. " + p(sb.y0)), ia.nota * 0.92, { al: "C" });
});
var Xa = 5;
ga.ret(xa - 5, Ba, ya + 10, Xa, "MAD-FINA");
ga.hachura(xa - 5, Ba, ya + 10, Xa, 1.8, "MAD-HACHURA");
var Ya = c.posChumbadores(ja);
Ya.forEach(function (sb) {
var tb = Ia(sb); ga.linha(tb, ta(ra) - 2.0, tb, Ba + Xa - 0.8, "MAD-FERRAGEM"); ga.ret(tb - 1.0, ta(ra) - 2.8, 2.0, 0.8, "MAD-FERRAGEM");
});
var Za = [xa].concat(Ya.map(Ia).sort(function (sb, tb) { return sb - tb; })).concat([za]).filter(function (sb, tb, ub) { return tb === 0 || sb - ub[tb - 1] > 3.6; });
var _a = Ba + Xa + 7;
if (Za.length > 2) ga.cadeia(Za.map(function (sb) { return [sb, Ba + Xa]; }), -7, Za.slice(1).map(function (sb, tb) { return p((sb - Za[tb]) / na); }), { semExt: false });
function $a(sb) { return sb === "L" || sb === "Lb" ? 0.5 : (sb === "T" ? 0 : 1); }
var ab = [];
[["ini", ja.pontas.ini], ["fim", ja.pontas.fim]].forEach(function (sb) {
if (!$a(sb[1])) return;
var tb = sb[0] === "ini" ? sa(ma) : sa(ma + ka), ub = (sb[0] === "ini") === !oa ? 1 : -1, vb = tb + ub * (ra * na + 0.4);
var wb = Math.min(vb, vb + ub * 3.4), xb = Math.max(vb, vb + ub * 3.4);
ga.ret(wb, ta(ra) - 10, xb - wb, 10, "MAD-FERRAGEM"); ga.hachura(wb, ta(ra) - 10, xb - wb, 10, 1.2, "MAD-FERRAGEM");
ab.push([(wb + xb) / 2, ta(ra) - 5, sb[1], sb[0]]);
});
var bb = _a + 11 + (Za.length > 2 ? 7 : 0), cb = bb + 7, db = cb + la * na;
var eb = ja.pecas.some(function (sb) { return sb.grupo === "osb"; });
if (eb) {
ga.texto(xa, bb, "MODULAÇÃO DO OSB (CHAPA " + o(j(ja.osb.e, 0), 1) + " mm, MÓDULO " + qa.osbModulo[0] + "×" + qa.osbModulo[1] + " mm) - MESMA ORIENTAÇÃO DO QUADRO", ia.nota * 1.1, { peso: 0.06 });
var fb = ja.pecas.filter(function (sb) { return sb.grupo === "osb"; });
fb.forEach(function (sb) {
var tb = ua(sb.u0, sb.u1), ub = db - sb.y1 * na, vb = db - sb.y0 * na;
if (sb.pol) ga.poli(sb.pol.map(function (yb) { return [sa(yb[0]), db - yb[1] * na]; }), "MAD-PECA", true);
else ga.ret(tb[0], ub, tb[1] - tb[0], vb - ub, "MAD-PECA");
var wb = pa.marcaDe[sb.id], xb = wb ? wb.replace(da.marca + "-", "") : "";
if (xb && tb[1] - tb[0] > C(ga, xb, ia.nota) + 2 && vb - ub > ia.nota + 2) ga.texto((tb[0] + tb[1]) / 2, (ub + vb) / 2, xb, ia.nota, { al: "C", meio: true });
});
ja.vaos.forEach(function (sb) { var tb = ua(sb.x0, sb.x1); ga.ret(tb[0], db - sb.y1 * na, tb[1] - tb[0], (sb.y1 - sb.y0) * na, "MAD-OCULTA"); });
var gb = db + 7;
ga.linha(xa, gb, za, gb, "MAD-COTA");
var hb = i(ja.juntasOsb).map(function (sb) { return { u: sb.u - ma, apoio: sb.apoio }; });
hb.forEach(function (sb) {
var tb = Ia(sb.u), ub = sb.apoio ? null : h;
ga.linha(tb, db + 0.5, tb, gb + 1.2, sb.apoio ? "MAD-FINA" : "MAD-PEND");
ga.texto(tb, gb + 4.4, p(Math.abs(sb.u - Ga)) + (sb.apoio ? "" : " (FORA DO MONTANTE)"), ia.cota, { al: "C", cor: ub });
});
ga.texto(xa, gb + 9.4, "JUNTAS VERTICAIS DO OSB (cm, a partir da origem" + (qa.origem === "fim" ? ": ponta B" : ": ponta A") + ")  -  FIXAÇÃO: BORDA A " + qa.espOsbBorda + " mm, CAMPO A " + qa.espOsbCampo + " mm", ia.nota * 0.92);
var ib = qa.osbModulo[1] / 1000;
if (la > ib + 0.05) ga.texto(za + 2, db - ib * na - 0.8, "junta horizontal " + p(ib), ia.nota * 0.84);
} else { db = bb - 10; ga.texto(xa, bb - 4, "SEM OSB NESTE PAINEL (PAREDE INTERNA SEM CONTRAVENTAMENTO DE CHAPA).", ia.nota * 1.1, { peso: 0.06 }); }
var jb = [xa + 0.6, Aa + 0.6, za - 0.6, Ba - 0.6], kb = {}, lb = 0;
var mb = {};
ja.pecas.forEach(function (sb) { if (sb.grupo === "madeira") { var tb = pa.marcaDe[sb.id]; if (tb && !mb[tb]) mb[tb] = sb; } });
ab.forEach(function (sb) {
var tb = da.calc && da.calc.hd ? da.calc.hd[sb[3]] : null;
if (!E(ga, sb[0], sb[1], "HD", jb, 30)) lb++;
if (tb != null && !F(ga, sb[0], sb[1] - 3, (tb > 0.05 ? "Td " + o(tb, 1) + " kN" : "ancor. mín."), ia.nota * 0.92, 60)) lb++;
});
if (Ya.length) { var nb = Ia(Ya[Math.floor(Ya.length / 2)]); if (!E(ga, nb, ta(ra) - 1.2, "CH", jb, 30)) lb++; }
pa.linhas.forEach(function (sb) {
var tb = mb[sb.marca]; if (!tb) return;
var ub = ua(tb.u0, tb.u1), vb = [ta(tb.y1), ta(tb.y0)], wb = (ub[0] + ub[1]) / 2, xb = (vb[0] + vb[1]) / 2;
if (/^(montante|ombreira|cripple|montante-)/.test(tb.tipo)) xb = vb[0] + (vb[1] - vb[0]) * 0.32;
if (tb.tipo === "bloqueador" || tb.tipo === "bloco") xb = (vb[0] + vb[1]) / 2;
if (!E(ga, wb, xb, sb.marca.replace(da.marca + "-", ""), jb, 46)) lb++;
});
if (lb) fa.avisos.push("Painel " + da.marca + ": " + lb + " rótulo(s) de marca sem lugar livre na elevação (a marca consta da lista de corte).");
var ob, pb;
if (Ca) { ob = za + 24; pb = Aa - 8; } else { ob = ha.x + 2; pb = db + 24 + 6; }
ga.texto(ob, pb - 3.2, "LISTA DE CORTE DO PAINEL " + da.marca, ia.nota * 1.1, { peso: 0.06 });
ga.tabela(ob, pb, I(pa), J(pa), { fs: ia.tabela });
var qb = Math.max(pb + wa.h + rb, db + 24);
if (ja.empena) ga.texto(ob, pb + wa.h + 8.6, "EMPENA: guias superiores inclinadas (corte de prumo); montantes cortados no ângulo da água - COMP. = ponta alta, COMP. MÍN. = ponta baixa; OSB recortado pelo topo.", ia.nota * 0.92);
ga.texto(ob, pb + wa.h + 5.4, "Marcas iguais = peças iguais (mesma seção e corte). CH = chumbador na guia inferior; HD = hold-down (esquema: modelo " + (da.calc ? "pelo fabricante; Td = força de cálculo, kN" : "e capacidade pelo cálculo") + ").", ia.nota * 0.92);
var rb = 0;
if (da.calc) {
rb = K(da).length * 3.6 + 1;
K(da).forEach(function (sb, tb) { ga.texto(ob, pb + wa.h + 9.4 + tb * 3.6, sb.t, ia.nota * 0.92, sb.verm ? { cor: h } : undefined); });
}
F(ga, za + 20, Ba + 3.2, "FUNDAÇÃO", ia.nota * 0.84, 16);
if (qb > ha.y + ha.h + 0.01 || (!Ca && pb + wa.h + 8 + rb > ha.y + ha.h)) fa.avisos.push("Painel " + da.marca + ": o desenho passa da área da folha na escala 1:" + ea + ".");
return { escala: "1:" + ea };
};
}
function M(da, ea, fa) {
var ga = ea.area, ha = da.res.L, ia = da.res.H, ja = new f.Desenho(fa, null), ka = f.medirTabela(ja, I(da.corte), J(da.corte), { fs: fa.T.tabela }), la;
for (la = 0; la < H.length; la++) {
var ma = 1000 / H[la], na = ha * ma, oa = 30 + na + 24 + 16, pa = 12 + 36 + ia * ma + 5 + 18 + 18 + ia * ma + 16;
var qa = 30 + na + 24 + ka.w <= ga.w - 3, ra = (qa ? pa : pa + 30 + ka.h) + (da.calc ? K(da).length * 3.6 + 1 : 0);
if (oa <= ga.w - 3 && ra <= ga.h - 4) return H[la];
}
return H[H.length - 1];
}
var N = [25, 50, 75, 100, 125, 150, 200, 250, 300];
function O() { return [{ t: "PAINEL" }, { t: "PAREDE" }, { t: "TIPO", al: "E" }, { t: ["COMP.", "cm"] }, { t: ["ALT.", "cm"] }, { t: ["ESP.", "mm"] }, { t: "VÃOS" }, { t: "PEÇAS" }, { t: ["MADEIRA", "m³"] }, { t: ["OSB", "chapas"] }]; }
function P(da) {
return da.map(function (ea) {
return [ea.marca, ea.parede, ea.tipo, p(ea.res.L), p(ea.res.H), o(ea.res.t * 1000, 1), String(ea.res.vaos.length), String(ea.corte.totais.pecas), o(ea.corte.totais.vol_m3, 3), String(ea.corte.totais.osbChapas)];
});
}
function Q(da) {
var ea = [], fa = [];
da.forEach(function (ga) { var ha = ga.res.parede, ia = Math.cos(ha.rotY), ja = Math.sin(ha.rotY), ka = ha.comprimento, la = ga.res.t / 2;
[[0, -la], [ka, -la], [ka, la], [0, la]].forEach(function (ma) { var na = ma[0] - ka / 2, oa = ma[1]; ea.push(ha.cx + na * ia + oa * ja); fa.push(ha.cz - na * ja + oa * ia); }); });
return { x0: Math.min.apply(null, ea), x1: Math.max.apply(null, ea), z0: Math.min.apply(null, fa), z1: Math.max.apply(null, fa) };
}
function R(da, ea, fa) {
return function (ga) {
var ha = ga.D, ia = ga.geo.area, ja = ha.E.T, ka = Q(da), la = ka.x1 - ka.x0, ma = ka.z1 - ka.z0, na;
var oa = P(fa), pa = f.medirTabela(ha, O(), oa, { fs: ja.tabela });
var qa = 12, ra = null, sa = false, ta;
var ua = 34;
for (ta = 0; ta < N.length && !ra; ta++) { var va = 1000 / N[ta]; if (la * va + 2 * ua <= ia.w - pa.w - 30 && ma * va + 2 * ua + qa <= ia.h - 4) ra = N[ta]; }
if (!ra) { sa = true; for (ta = 0; ta < N.length && !ra; ta++) { var wa = 1000 / N[ta]; if (la * wa + 2 * ua <= ia.w - 4 && ma * wa + 2 * ua + qa + pa.h + 14 <= ia.h - 4) ra = N[ta]; } }
if (!ra) { ra = N[N.length - 1]; ga.avisos.push("Planta de painéis: não coube em nenhuma escala padrão."); }
qa = f.tituloVista(ha, ia.x + 2, ia.y + 2, "PLANTA DE PAINÉIS - " + (ea === "n0" ? "NÍVEL TÉRREO" : "NÍVEL " + String(ea).toUpperCase()), "ESCALA 1:" + ra + "  -  CORTE A 1,00 m DO PISO", null);
var xa = 1000 / ra, ya = ia.x + ua - ka.x0 * xa, za = ia.y + qa + ua - ka.z0 * xa;
function Aa(Fa, Ga) { return [ya + Fa * xa, za + Ga * xa]; }
da.forEach(function (Fa) {
var Ga = c.planta(Fa.c, Fa.vaos, 1.0); if (!Ga) return;
var Ha = Ga.itens.filter(function (Pa) { return Pa.k === "camada"; }), Ia = [];
Ha.forEach(function (Pa) { ha.poli(Pa.pts.map(function (Qa) { return Aa(Qa[0], Qa[1]); }), "MAD-FINA", true); });
Ha.forEach(function (Pa) { if (Ia.indexOf(Pa.camada) < 0) Ia.push(Pa.camada); });
var Ja = Ha.filter(function (Pa) { return Pa.camada === Ia[0]; }).length, Ka;
for (Ka = 0; Ka < Ja; Ka++) {
var La = [], Ma = [];
Ia.forEach(function (Pa, Qa) { var Ra = Ha[Qa * Ja + Ka]; if (Ra) Ra.pts.forEach(function (Sa) { La.push(Sa[0]); Ma.push(Sa[1]); }); });
var Na = Aa(Math.min.apply(null, La), Math.min.apply(null, Ma)), Oa = Aa(Math.max.apply(null, La), Math.max.apply(null, Ma));
ha.poli([[Na[0], Na[1]], [Oa[0], Na[1]], [Oa[0], Oa[1]], [Na[0], Oa[1]]], "MAD-PECA", true);
}
Ga.itens.filter(function (Pa) { return Pa.k === "montante"; }).forEach(function (Pa) { ha.poli(Pa.pts.map(function (Qa) { return Aa(Qa[0], Qa[1]); }), "MAD-FINA", true); });
});
var Ba = [];
da.forEach(function (Fa) {
var Ga = Fa.res.parede, Ha = Math.cos(Ga.rotY), Ia = Math.sin(Ga.rotY), Ja = Ga.inverterFaces ? -1 : 1, Ka = Fa.res.t / 2;
var La = [Ha, -Ia], Ma = [Ja * Ia, Ja * Ha], Na = [-Ma[0], -Ma[1]];
var Oa = Aa(Ga.cx, Ga.cz), Pa = ha.raioBalao(Fa.marca);
function Qa($a, ab, bb) { return [Oa[0] + $a[0] * ab + La[0] * bb, Oa[1] + $a[1] * ab + La[1] * bb]; }
var Ra = false, Sa = Ka * xa + Pa + 3.6, Ta = [0, 12, -12, 24, -24, 36, -36, 48, -48];
for (var Ua = 0; Ua < Ta.length && !Ra; Ua++) for (var Va = 0; Va < 3 && !Ra; Va++) {
var Wa = Qa(Na, Sa + Va * 5, Ta[Ua]);
if (ha.livre([Wa[0] - Pa - 0.6, Wa[1] - Pa - 0.6, Wa[0] + Pa + 0.6, Wa[1] + Pa + 0.6], 0.3)) { ha.balao(Wa[0], Wa[1], Fa.marca, ' data-painel="' + Fa.marca + '"'); Ra = true; }
}
if (!Ra) ga.avisos.push("Planta de painéis: o número " + Fa.marca + " ficou sem lugar livre.");
var Xa = Ga.comprimento * xa, Ya = Math.min(Xa * 0.30, 28), Za = Qa(Ma, Ka * xa + 4.0, -Ya / 2), _a = Qa(Ma, Ka * xa + 4.0, Ya / 2);
if (ha.livre([Math.min(Za[0], _a[0]) - 0.5, Math.min(Za[1], _a[1]) - 0.5, Math.max(Za[0], _a[0]) + 0.5, Math.max(Za[1], _a[1]) + 0.5], 0.1)) {
ha.linha(Za[0], Za[1], _a[0], _a[1], "MAD-PRINCIPAL"); ha.seta(_a[0], _a[1], La[0], La[1], 2.4);
F(ha, Za[0] - La[0] * 3.0, Za[1] - La[1] * 3.0, "A", ja.nota * 0.92, 7);
F(ha, _a[0] + La[0] * 5.6, _a[1] + La[1] * 5.6, "B", ja.nota * 0.92, 7);
}
});
da.forEach(function (Fa) {
var Ga = Fa.res.parede, Ha = Math.cos(Ga.rotY), Ia = Math.sin(Ga.rotY), Ja = Ga.inverterFaces ? -1 : 1, Ka = Ga.comprimento;
Fa.res.vaos.forEach(function (La) {
var Ma = (La.x0 + La.x1) / 2 - Ka / 2 + 0; Ma = (La.x0 + La.x1) / 2 - Ka / 2;
var Na = Ga.cx + Ma * Ha, Oa = Ga.cz - Ma * Ia, Pa = Aa(Na, Oa), Qa = (La.porta ? "P" : "J") + String(La.id).replace(/^.*-/, "");
var Ra = [Ja * Ia, Ja * Ha], Sa = [Pa[0] + Ra[0] * (Fa.res.t / 2 * xa + 8.4), Pa[1] + Ra[1] * (Fa.res.t / 2 * xa + 8.4)];
var Ta = C(ha, Qa, ja.nota * 0.92) + 0.8;
if (ha.livre([Sa[0] - Ta / 2, Sa[1] - 2, Sa[0] + Ta / 2, Sa[1] + 1.4], 0.3)) ha.texto(Sa[0], Sa[1], Qa, ja.nota * 0.92, { al: "C" });
});
});
var Ca = sa ? ia.x + 2 : ia.x + ia.w - pa.w - 2, Da = sa ? ia.y + ia.h - pa.h - 4 : ia.y + qa + 12;
ha.texto(Ca, Da - 3.2, "QUADRO DE PAINÉIS", ja.nota * 1.1, { peso: 0.06 });
ha.tabela(Ca, Da, O(), oa, { fs: ja.tabela });
var Ea = Da + pa.h + 8;
["Seta = sentido de montagem: ponta A (início da parede no modelador) para a ponta B.", "Ordem de montagem: P01, P02, … (a ordem do modelo). Elevação de cada painel na sua folha.", "Número do painel no balão, fora da parede; P e J = porta e janela.", "Planta cortada a 1,00 m do piso: camadas do tipo de parede e montantes na posição real."].forEach(function (Fa, Ga) { ha.texto(Ca, Ea + Ga * 4.4, Fa, ja.nota * 0.92); });
return { escala: "1:" + ra, _esc: ra };
};
}
function S() { return [{ t: ["SEÇÃO FINAL", "mm"] }, { t: ["COMPRA", "bruta mm"] }, { t: "PEÇAS" }, { t: ["COMPRIMENTO", "total m"] }, { t: ["VOLUME final / bruta", "m³"] }]; }
function T() { return [{ t: "PEÇA", al: "E" }, { t: ["SEÇÃO", "mm"] }, { t: ["COMP.", "mm"] }, { t: "QTD" }, { t: ["VOL. final / bruta", "m³"] }, { t: "PAINÉIS", al: "E" }]; }
function U(da) { return da.linhas.map(function (ea) { return [ea.nome, B(ea.secao), String(ea.comp_mm), String(ea.qtd), o(ea.vol_m3, 4) + " / " + o(ea.vol_bruta_m3, 4), ea.paineis.join(", ")]; }); }
function V(da, ea) {
var fa = [], ga = T(), ha = U(da);
return { linhas: ha, cols: ga };
}
function W(da, ea, fa) {
var ga = new f.Desenho(ea, null), ha = ea.T, ia = Math.max(4.4, ha.tabela * 1.85), ja = fa.area;
var ka = da.secoes.map(function (ta) { return [B(ta.secao), ta.compra ? B(ta.compra) : "-", String(ta.pecas), o(ta.comp_m, 2), o(ta.vol_m3, 4) + " / " + o(ta.vol_bruta_m3, 4)]; });
ka.push({ total: ["TOTAL", "", String(da.totais.pecas), o(da.totais.comp_m, 2), o(da.totais.vol_m3, 4) + " / " + o(da.totais.vol_bruta_m3, 4)] });
var la = f.medirTabela(ga, S(), ka, { fs: ha.tabela });
var ma = U(da), na = f.medirTabela(ga, T(), [], { fs: ha.tabela }).h;
var oa = 14 + la.h + 14, pa = Math.max(1, Math.floor((ja.h - oa - na - 6) / ia)), qa = Math.max(1, Math.floor((ja.h - 24 - na - 6) / ia));
var ra = [], sa = ma.slice();
ra.push(sa.splice(0, pa));
while (sa.length) ra.push(sa.splice(0, qa));
return { secL: ka, secT: la, paginas: ra, tit: "LISTA DE CORTE CONSOLIDADA DA OBRA" };
}
function X(da, ea, fa) {
return function (ga) {
var ha = ga.D, ia = ga.geo.area, ja = ha.E.T, ka = ea.paginas.length;
var la = f.tituloVista(ha, ia.x + 2, ia.y + 2, ea.tit + (ka > 1 ? " (" + (fa + 1) + "/" + ka + ")" : ""), "TODOS OS PAINÉIS - MADEIRA DO QUADRO E OSB", null);
var ma = ia.y + 2 + la + 4;
if (fa === 0) {
ha.texto(ia.x + 2, ma, "TOTAL POR SEÇÃO", ja.nota * 1.1, { peso: 0.06 });
ha.tabela(ia.x + 2, ma + 3.2, S(), ea.secL, { fs: ja.tabela });
var na = da.osb, oa = ia.x + 2 + ea.secT.w + 16, pa = [];
na.itens.forEach(function (qa) { pa.push(["OSB " + o(j(qa.e, 0), 1) + " mm (" + qa.modulo + ")", String(qa.chapas) + " chapas"]); });
pa.push({ total: ["RECORTES (peças de OSB)", String(na.recortes)] }); pa.push(["ÁREA LÍQUIDA DE OSB", o(na.area_m2, 2) + " m²"]);
if (da.espacadores) pa.push(["ESPAÇADORES DE VERGA", String(da.espacadores) + " un"]);
ha.texto(oa, ma, "OSB E ESPAÇADORES", ja.nota * 1.1, { peso: 0.06 });
ha.tabela(oa, ma + 3.2, [{ t: "ITEM", al: "E" }, { t: "TOTAL" }], pa, { fs: ja.tabela });
ma += 3.2 + ea.secT.h + 12;
}
ha.texto(ia.x + 2, ma, "PEÇAS DE MADEIRA POR TIPO, SEÇÃO E COMPRIMENTO DE CORTE", ja.nota * 1.1, { peso: 0.06 });
ha.tabela(ia.x + 2, ma + 3.2, T(), ea.paginas[fa], { fs: ja.tabela });
return { escala: "S/ESC." };
};
}
function Y() {
return [{ t: "PAINEL" }, { t: "PAREDE" }, { t: ["MONTANTE", "MODELO"], al: "E" }, { t: ["MONTANTE", "CALCULADO"], al: "E" }, { t: "VERGAS (CALCULADAS)", al: "E" }, { t: ["PREGO BORDA", "OSB mm"] },
{ t: ["HOLD-DOWN", "Td kN"] }, { t: "CHUMBADOR" }, { t: ["η", "MÁX."] }, { t: "SITUAÇÃO", al: "E" }];
}
function Z(da, ea) {
return da.map(function (fa) {
var ga = fa.calc, ha = ea.paredes[fa.parede]; if (!ga || !ha) return [fa.marca, fa.parede, "-", "-", "-", "-", "-", "-", "-", "NÃO CALCULADA"];
var ia = ga.montante, ja = ga.vergas.map(function (la) { return String(la.vao).replace(/^.*-/, "") + ": 2×38×" + la.secao[1] + " η " + o(la.eta, 2); }).join("; ") || "-";
var ka = ha.reprovaModelo ? "MODELO REPROVA - ATUALIZAR" : (ha.semSolucao ? "SEM SOLUÇÃO NO CATÁLOGO" : "ATENDE");
return [fa.marca, fa.parede, ia ? "38×" + ia.modelo[1] + " c/ " + ia.espacModelo + " η " + o(ia.etaModelo, 2) : "-", ia ? "38×" + ia.secao[1] + " c/ " + ia.espac + " η " + o(ia.eta, 2) : "SEM SOLUÇÃO", ja,
ga.pregoBorda ? ga.pregoBorda.s + (ga.pregoBorda.s !== ga.pregoBorda.modelo ? " (mod. " + ga.pregoBorda.modelo + ")" : "") : "-", ga.hd ? o(ga.hd.max, 1) : "-", ga.chumbador ? "ø" + ga.chumbador.d + " η " + o(ga.chumbador.eta, 2) : "-", o(ga.eta, 2), ka];
});
}
function _(da, ea, fa, ga) {
var ha = new f.Desenho(fa, null), ia = fa.T, ja = Math.max(4.4, ia.tabela * 1.85), ka = ga.area, la = Z(da, ea), ma = f.medirTabela(ha, Y(), [], { fs: ia.tabela }).h;
var na = Math.max(1, Math.floor((ka.h - 30 - ma - 40) / ja)), oa = Math.max(1, Math.floor((ka.h - 24 - ma - 40) / ja)), pa = [], qa = la.slice();
pa.push(qa.splice(0, na)); while (qa.length) pa.push(qa.splice(0, oa));
return { paginas: pa };
}
function $(da, ea, fa, ga) {
return function (ha) {
var ia = ha.D, ja = ha.geo.area, ka = ia.E.T, la = fa.paginas.length;
var ma = f.tituloVista(ia, ja.x + 2, ja.y + 2, "RESUMO DO CÁLCULO ESTRUTURAL - NBR 7190-1:2022" + (la > 1 ? " (" + (ga + 1) + "/" + la + ")" : ""), "MONTANTE, VERGAS, PREGO DE BORDA DO OSB, HOLD-DOWN E CHUMBADOR POR PAINEL - DETALHE NO MEMORIAL", null);
var na = ja.y + 2 + ma + 4;
ia.tabela(ja.x + 2, na, Y(), fa.paginas[ga], { fs: ka.tabela });
if (ga === la - 1) {
var oa = f.medirTabela(ia, Y(), fa.paginas[ga], { fs: ka.tabela }), pa = na + oa.h + 6, qa = ea.resumo;
var ra = [
{ t: "η = taxa de utilização (esforço de cálculo ÷ resistência de cálculo); atende com η ≤ 1,00. Seção calculada vale sobre a do modelo: onde diferem, atualizar o tipo de parede (Editar tipo) e o espaçamento." },
{ t: "Combinações NBR 8681:2003 (γ 1,4; ψ0 0,7 sobrecarga, 0,6 vento); kmod, γw e flecha da NBR 7190-1:2022 (itens 5.8.4, 5.8.5, 6.3, 6.5, 8.2); vento NBR 6123 (V0 " + (ea.vento && ea.vento.ok ? o(ea.vento.v0, 0) + " m/s" : "NÃO CALCULADO") + ")." },
{ t: "Hold-down: só a FORÇA de cálculo (kN); o modelo comercial e a ancoragem na fundação são do fabricante e do projeto de fundação (NÃO verificados aqui)." },
{ t: qa.nParedes + " parede(s) calculada(s); " + qa.nReprovadas + " reprova(m) no modelo; " + qa.nSemSolucao + " sem solução; η máx. = " + o(qa.etaMax, 2) + ". " + ea.premissas.filter(function (sa) { return !sa.confirmada; }).length + " premissa(s) a confirmar pelo RT (memorial, seção Premissas).", verm: !!ea.preliminar },
{ t: ea.preliminar ? "PRELIMINAR: " + ea.motivosPreliminar.join("; ") + "." : "Premissas confirmadas pelo RT e todas as verificações atendem.", verm: !!ea.preliminar }
];
ra.forEach(function (sa, ta) { ia.texto(ja.x + 2, pa + ta * 4.2, sa.t, ka.nota * 0.95, sa.verm ? { cor: h } : undefined); });
}
return { escala: "S/ESC." };
};
}
var aa = null;
function ba(da, ea) {
ea = ea || {}; var fa = [];
g();
if (!c || !d || !e || !f) return { ok: false, folhas: [], avisos: ["js/woodframequadro.js ou js/madengpranchas.js não carregou."] };
var ga = e.PR(); if (!ga || !ga.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js) não carregado."] };
var ha = w(da, ea);
fa = fa.concat(ha.avisos);
if (!ha.lista.length) return { ok: false, folhas: [], avisos: fa.concat(["Não há parede de Wood Frame no modelo: nada para as pranchas."]), paineis: [] };
var ia = ea.calculo || null, ja = b("WoodFrameCalc", "./woodframecalc.js");
if (!ia && ea.calcular && ja) {
try { ia = ja.calcular({ estado: da, vaos: c.vaosDasParedes(da, ea) || {}, opc: ea.calcOpc || {} }); } catch (Ka) { fa.push("Cálculo estrutural: " + (Ka && Ka.message ? Ka.message : Ka)); ia = null; }
}
if (ia && !ia.ok) { fa.push("Cálculo estrutural: " + (ia.motivo || "sem resultado")); ia = null; }
if (ia && ja) ha.lista.forEach(function (Ka) { Ka.calc = ja.paraPainel(ia, Ka.parede); });
var ka = !!(ea.preliminar || (ia && ia.preliminar));
var la = ea.preliminarTexto || ((ea.preliminar || (ia && ia.resumo && (ia.resumo.nReprovadas || ia.resumo.nSemSolucao))) ? "PRELIMINAR — NÃO ATENDE — " : "PRELIMINAR — PREMISSAS A CONFIRMAR — ");
ha.lista.forEach(function (Ka) { Ka.corte = y(Ka); });
var ma = z(ha.lista);
var na = f.estilo(ea.padrao);
Object.keys(e.PADRAO_ENG.base).forEach(function (Ka) { var La = na.camadas[e.PADRAO_ENG.base[Ka]]; na.camadas[Ka] = { mm: La.mm, dash: La.dash, cor: La.cor }; });
var oa = ga.FORMATOS[ea.formato] ? ea.formato : "A1", pa = ga.geometria(oa, "paisagem", "RA");
var qa = e.txt(ea.codigo).trim() || "EST-MAD-WF", ra = (e.txt(ea.revisao).trim() || "R00").toUpperCase(), sa = e.txt(ea.data).trim() || e.hoje();
var ta = { E: na, geo: pa, op: ea, rev: ra, avisos: fa, paineis: ha.lista, consolidado: ma };
var ua = [], va = [];
ha.lista.forEach(function (Ka) { if (va.indexOf(Ka.nivel) < 0) va.push(Ka.nivel); });
va.forEach(function (Ka, La) {
var Ma = ha.lista.filter(function (Na) { return Na.nivel === Ka; });
ua.push(["WF" + n(ua.length + 1), "planta" + (va.length > 1 ? "-" + (La + 1) : ""), R(Ma, Ka, ha.lista), null, "PLANTA DE PAINÉIS" + (va.length > 1 ? " - NÍVEL " + String(Ka).toUpperCase() : "") + " - NUMERAÇÃO E SENTIDO DE MONTAGEM"]);
});
ha.lista.forEach(function (Ka) {
var La = M(Ka, pa, na); Ka.escala = La;
ua.push(["WF" + n(ua.length + 1), "painel-" + Ka.marca.toLowerCase(), L(Ka, La), null, "PAINEL " + Ka.marca + " - ELEVAÇÃO, OSB E LISTA DE CORTE"]);
});
var wa = W(ma, na, pa);
wa.paginas.forEach(function (Ka, La) { ua.push(["WF" + n(ua.length + 1), "consolidado" + (wa.paginas.length > 1 ? "-" + (La + 1) : ""), X(ma, wa, La), null, "LISTA DE CORTE CONSOLIDADA DA OBRA" + (wa.paginas.length > 1 ? " (" + (La + 1) + "/" + wa.paginas.length + ")" : "")]); });
if (ia) {
var xa = _(ha.lista, ia, na, pa);
xa.paginas.forEach(function (Ka, La) { ua.push(["WF" + n(ua.length + 1), "calculo" + (xa.paginas.length > 1 ? "-" + (La + 1) : ""), $(ha.lista, ia, xa, La), null, "RESUMO DO CÁLCULO ESTRUTURAL - NBR 7190-1:2022" + (xa.paginas.length > 1 ? " (" + (La + 1) + "/" + xa.paginas.length + ")" : "")]); });
}
var ya = b("WoodFrameDetalhes", "./woodframedetalhes.js"), za = null;
if (ya) {
try { za = ya.defs(da, ha.lista, ea); za.defs.forEach(function (Ka) { ua.push(["WF" + n(ua.length + 1), Ka[0], Ka[1], null, Ka[2]]); }); fa = fa.concat(za.avisos || []); }
catch (Ka) { fa.push("Detalhes típicos: " + Ka.message); }
} else fa.push("Detalhes típicos: js/woodframedetalhes.js não carregou.");
var Aa = [];
ua.forEach(function (Ka, La) {
var Ma = new f.Desenho(na, ea.depurar ? [] : null), Na = {}, Oa = {}; Object.keys(ta).forEach(function (Pa) { Na[Pa] = ta[Pa]; }); Na.D = Ma; Na.rotulo = n(La + 1);
try { Oa = Ka[2](Na) || {}; } catch (Pa) { fa.push("Folha " + Ka[0] + ": " + (Pa && Pa.message ? Pa.message : String(Pa)) + (Pa && Pa.stack ? " @ " + String(Pa.stack).split("\n")[1] : "")); Ma.texto(pa.area.x + 10, pa.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", na.T.titulo, { cor: h }); }
Aa.push({ def: Ka, D: Ma, escala: Oa.escala || "INDICADA", rotulo: Na.rotulo, titulo: Ka[4] });
});
var Ba = ea.empresa, Ca = Ba && typeof Ba === "object" ? Ba : null, Da = ra.replace(/^R/i, "") || "00";
var Ea = ga.normalizar({ id: "woodframepranchas", nome: "Wood Frame - painéis, lista de corte e detalhes típicos", formato: oa, orientacao: "paisagem", origem: "madeira",
carimbo: { modelo: "RA", empresa: Ca ? "" : e.txt(Ba), responsavel: e.txt(ea.responsavel), registro: e.txt(ea.registro), titulo: e.txt(ea.tituloProfissional), obra: e.txt((ka ? la : "") + (ea.obra || "")), proprietario: e.txt(ea.proprietario),
contratante: e.txt(ea.contratante), local: e.txt(ea.local), codigo: qa, data: sa, revisoes: [[Da, e.txt(ea.descricaoRevisao) || "EMISSÃO INICIAL - PAINÉIS E DETALHES", sa]] },
folhas: Aa.map(function (Ka, La) { return { id: Ka.def[1], n: La + 1, conteudo: Ka.titulo, escala: Ka.escala, numero: qa + " " + ra }; }) });
var Fa = [
{ t: "Wood Frame (quadro leve de madeira). Cotas em centímetros, níveis em metros; seções e comprimentos de corte em milímetros. Não medir no desenho." },
{ t: "Elevação vista pelo lado interno (quadro à vista, OSB atrás). Ponta A = início da parede no modelo; B = fim. Cotas acumuladas a partir da ponta de origem do alinhamento." },
{ t: "Marca da peça: <painel>-<tipo><n>. Peças de mesma marca são iguais (seção e corte). Bruta = seção de compra do catálogo; final = beneficiada, premissa a confirmar com o fornecedor." },
{ t: ia ? "Montantes, vergas, prego de borda do OSB, hold-down (força Td) e chumbador CALCULADOS pela NBR 7190-1:2022 (memorial de cálculo). Seção calculada vale sobre a do modelo; modelo comercial do hold-down pelo fabricante." : "Vergas pré-dimensionadas por tabela RA (a confirmar no cálculo: NBR 7190-1:2022 e Diretriz SINAT nº 005). Chumbador e hold-down: esquema; diâmetro, modelo e capacidade pelo cálculo." },
{ t: "Orçamento: os itens com código SINAPI vão ao orçamento (madeira, pregos, gesso, cimentícia, lã, selante e espuma); OSB, membrana, hold-down e fita de vedação entram como COTAÇÃO (sem código, só a quantidade). Nenhum código é inventado." },
{ t: "VERMELHO = o que impede emitir: junta de OSB fora do montante, vão fora da tabela" + (ia ? ", verificação do modelo que reprova e premissa a confirmar (situação do cálculo)." : ".") }];
var Ga = [{ titulo: "NOTAS GERAIS", itens: Fa }];
var Ha = {}; Object.keys(e.MP.PADRAO_MAD.camadas).forEach(function (Ka) { Ha[Ka] = e.MP.PADRAO_MAD.camadas[Ka]; }); Object.keys(e.PADRAO_ENG.layers).forEach(function (Ka) { Ha[Ka] = e.PADRAO_ENG.layers[Ka]; });
var Ia = Aa.map(function (Ka, La) {
var Ma = Ka.D, Na = Ea.folhas[La], Oa = pa.papel.w, Pa = pa.papel.h, Qa = pa.moldura, Ra = new f.Desenho(na, null);
Ra.ret(Qa.x, Qa.y, Qa.w, Qa.h, "MAD-MOLDURA");
try { f.colunaNotas(Ra, pa, Ga); } catch (Wa) { fa.push("Notas: " + Wa.message); }
var Sa = Ka.rotulo + "/" + n(Aa.length); f.carimbo(Ra, Ea, Na, pa, Ca, ea.logo || null, Sa);
var Ta = qa + "-" + Ka.def[0];
var Ua = '<svg xmlns="http://www.w3.org/2000/svg" width="' + f.n(Oa) + 'mm" height="' + f.n(Pa) + 'mm" viewBox="0 0 ' + f.n(Oa) + " " + f.n(Pa) + '" font-family="' + f.FONTE + '" data-folha="' + Ka.def[1] + '" data-numero="' + f.esc(Ta) + '">' +
"<title>" + f.esc(Ta + " - " + Ka.titulo + " - " + ra) + "</title>" + '<rect x="0" y="0" width="' + f.n(Oa) + '" height="' + f.n(Pa) + '" fill="#fff"/>' + '<g data-corpo="1">' + Ma.svg() + "</g>" + Ra.svg() + '<text x="' + f.n(Oa / 2) + '" y="7" font-size="3" text-anchor="middle" fill="#c00000" data-faixa="1">' + f.esc((ka ? la : "") + e.FAIXA) + "</text></svg>";
var Va = { id: Ka.def[1], rotulo: Ka.rotulo, numero: Ta, titulo: Ka.titulo, formato: oa, escala: Ka.escala, svg: Ua, rotuloCarimbo: Sa };
Va.dxf = { familia: "madeira", pr: Ea, folha: Na, geo: pa, empresa: Ca, rotulo: Sa, logo: !!ea.logo, padrao: ea.padrao || null, camadas: Ha, tituloH: na.T.titulo, codigo: qa };
if (ea.depurar) Va.caixasTexto = Ma.caixas;
return Va;
});
Ia.forEach(function (Ka) { if (/NaN|undefined/.test(Ka.svg)) fa.push("Folha " + Ka.numero + ": há valor inválido (NaN/undefined) no desenho."); });
var Ja = {}; ha.lista.forEach(function (Ka) { Ja[Ka.parede] = Ka.marca; });
return { ok: true, folhas: Ia, avisos: fa, paineis: ha.lista.map(function (Ka) { return { marca: Ka.marca, parede: Ka.parede, nivel: Ka.nivel, escala: Ka.escala, espelho: Ka.espelho }; }),
corte: ha.lista.map(function (Ka) { return Ka.corte; }), consolidado: ma, calculo: ia, preliminar: ka, detalhes: za ? za.info : null, marcas: Ja, _lista: ha.lista };
}
var ca = { gerar: ba, linhasCalc: K, paineis: w, corteDe: y, consolidar: z, NOME: s, PREF: t, _i: { acharLugar: D, rotular: E, colocar: F, tracoRuptura: G, cmT: p, lg: C } };
if (typeof module !== "undefined" && module.exports) module.exports = ca; else a.WoodFramePranchas = ca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
