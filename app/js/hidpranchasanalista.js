/*RA:73e0c3ac219a7b9f41818f0b9f51f4f8:7d6ecf8c082fd969a5f55ac67a66ecbe*/
(function (a) {
"use strict";
function b(ka, la) {
if (a[ka]) return a[ka];
if (typeof require === "function") { try { return require(la); } catch (ma) { } }
return null;
}
function c(ka) { return Array.isArray(ka) ? ka : []; }
function d(ka) { return ka == null ? "" : String(ka); }
function e(ka) { return typeof ka === "number" && isFinite(ka); }
function f(ka, la) { if (!e(ka)) return "-"; var ma = Math.pow(10, la); return (Math.round(ka * ma) / ma).toFixed(la).replace(".", ","); }
var g = {
casas: { pressao_kpa: 1, vazao_ls: 2, perda_m: 2, cota_m: 2, comp_m: 2, decl_pct: 2, uhc: 1 },
letra: 2.5, linhaF: 1.9, padF: 1.4, corCab: "#ffffff", corZebra: "#ffffff",
corGrupo: "#e3e9f0", vermelho: "#c00000", nota: { k: 0.9, linha: 1.35, folga: 1.4 },
letraFolha: { base: 560, max: 1.5 }, ramal: { minPapel: 14, repete: 45, caixaMin: 6 },
redeEntre: [7.5],
plano: { fracAlt: 0.46, fracPerfil: 0.28, margem: 8, ci: 2.2, kMax: 60, exagero: 10, setaTam: 1.6, tolVertice: 0.08, niveis: 4, folgaRot: 0.8, maxRotuloLongo: 8 },
tit: { pontos: "QUADRO DE PRESSÕES NOS PONTOS DE UTILIZAÇÃO", rede: "REDE EXTERNA DE ESGOTO - PLANTA E PERFIL LONGITUDINAL" }
};
function h(ka) {
var la = c(ka && ka.verificacoes).filter(function (na) { return /pressão estática máxima/.test(d(na.nome)); });
var ma = null;
la.forEach(function (na) { if (!ma && (na.ok === false || d(na.status) === "reprovado")) ma = na; });
la.forEach(function (na) { if (!ma && (na.ok !== true || d(na.status) === "pendente")) ma = na; });
if (!ma) ma = la[0] || null;
return ma ? { pendente: ma.ok !== true || d(ma.status) === "pendente", limite: e(ma.limite) ? ma.limite : null, item: ma.fonte && ma.fonte.tabela ? d(ma.fonte.tabela) : "", norma: ma.fonte ? (d(ma.fonte.norma) + " " + d(ma.fonte.edicao)).replace(/\s*\(.*$/, "").trim() : "" } : null;
}
function i(ka, la) {
if (ka.ok === false) return "NÃO";
if (la && e(la.limite) && e(ka.pressaoEstatica_kpa) && ka.pressaoEstatica_kpa > la.limite) return "NÃO";
if (ka.ok !== true) return "PENDENTE";
if (!la || la.pendente || !e(la.limite) || !e(ka.pressaoEstatica_kpa)) return "PENDENTE";
return "SIM";
}
function j(ka) { var la = d(ka && ka.aparelho).replace(/_/g, " "); return la ? la.charAt(0).toUpperCase() + la.slice(1) : "Ponto de água"; }
function k(ka) { return !!c(ka).length && c(ka).every(function (la) { return la.atende === "PENDENTE" && !e(la.pDin_kpa); }); }
function l(ka, la) {
la = la || {};
var ma = (ka && ka.sistemas) || {}, na = [];
[["agua_fria", "AF"], ["agua_quente", "AQ"]].forEach(function (oa) {
var pa = h(ma[oa[0]]);
c(ma[oa[0]] && ma[oa[0]].pontos).forEach(function (qa) {
var ra = qa.famInst != null ? qa.famInst : qa.no, sa = typeof la.nomeAp === "function" && qa.famInst != null ? d(la.nomeAp(qa.famInst)) : "";
var ta = la.limites && la.limites.pontos[oa[0] + "|" + qa.famInst], ua = i(qa, pa); if (ta && ta.cor === "vermelho") ua = "NÃO";
na.push({ sistema: oa[0], sigla: oa[1], id: d(ra), nome: sa || j(qa), aparelho: d(qa.aparelho), cota_m: qa.cota, vazao_ls: qa.vazao_ls,
pDin_kpa: qa.pressaoDinamica_kpa, pEst_kpa: qa.pressaoEstatica_kpa, pMin_kpa: ta && e(ta.pmin) ? ta.pmin : qa.pressaoMinima_kpa, atende: ua, cor: ta ? ta.cor : null, estMax_kpa: ta && e(ta.pmax) ? ta.pmax : pa ? pa.limite : null, status: d(qa.status) });
});
});
return na;
}
function m(ka) {
var la = null;
[["agua_fria", "AF"], ["agua_quente", "AQ"]].forEach(function (ma) { var na = h(ka && ka.sistemas && ka.sistemas[ma[0]]); if (na && !la) la = na; });
return la;
}
function n(ka) {
return [ka.nome, ka.aparelho.replace(/_/g, " "), ka.sigla, f(ka.cota_m, g.casas.cota_m), f(ka.vazao_ls, g.casas.vazao_ls), f(ka.pDin_kpa, g.casas.pressao_kpa),
f(ka.pEst_kpa, g.casas.pressao_kpa), e(ka.pMin_kpa) ? f(ka.pMin_kpa, g.casas.pressao_kpa) : "não verif.", ka.atende];
}
function o(ka) {
return ka.nome + (ka.aparelho ? " (" + ka.aparelho.replace(/_/g, " ") + ")" : "") + " " + ka.sigla + ": P din. " + f(ka.pDin_kpa, g.casas.pressao_kpa) + " / est. " + f(ka.pEst_kpa, g.casas.pressao_kpa) + " / mín. " + (e(ka.pMin_kpa) ? f(ka.pMin_kpa, g.casas.pressao_kpa) : "não verif.") + (e(ka.estMax_kpa) ? " / máx. " + f(ka.estMax_kpa, g.casas.pressao_kpa) : "") + " kPa - " + ka.atende;
}
var p = { verde: "#1f7d45", amarelo: "#b27b00", vermelho: "#c00000" };
var q = ["PONTO", "APARELHO", "SIST.", "COTA (m)", "Q (L/s)", "P DINÂMICA (kPa)", "P ESTÁTICA (kPa)", "P MÍNIMA (kPa)", "ATENDE"];
function r(ka) { var la = {}; c(ka && ka.sistemas && ka.sistemas.agua_fria && ka.sistemas.agua_fria.trechos).forEach(function (ma) { la[ma.id] = ma; }); return la; }
function s(ka) { var la = {}; c(ka && ka.sistemas && ka.sistemas.agua_fria && ka.sistemas.agua_fria.trechos).forEach(function (ma) { (la[ma.id] = la[ma.id] || []).push(ma); }); return la; }
function t(ka, la, ma) {
var na = {}; c(ka.trechos).forEach(function (ta) { if (na[ta.para] == null) na[ta.para] = ta; });
var oa = 0, pa = false, qa = la, ra = c(ka.trechos).length + 1;
while (qa != null && na[qa] && ra-- > 0) { var sa = na[qa]; if (e(sa.perda_m)) { oa += sa.perda_m; pa = true; } qa = sa.de; }
if (ma) ma.fim = qa;
return pa ? oa : null;
}
function u(ka) {
var la = {}, ma = {}, na = [], oa = ka && ka.alimentacao && ka.alimentacao.no;
c(ka && ka.trechos).forEach(function (qa) { (la[qa.de] = la[qa.de] || []).push(qa.para); });
if (oa == null) return ma;
ma[oa] = 0; na.push(oa);
while (na.length) { var pa = na.shift(); c(la[pa]).forEach(function (qa) { if (ma[qa] == null) { ma[qa] = ma[pa] + 1; na.push(qa); } }); }
return ma;
}
function v(ka, la, ma) {
var na = []; ka.forEach(function (ra) { c(la[ra]).forEach(function (sa) { na.push(sa); }); });
var oa = {}; na.forEach(function (ra) { oa[ra.para] = 1; });
var pa = na.filter(function (ra) { return !oa[ra.de]; });
if (ma && pa.length > 1) { var qa = function (ra) { return ma[ra.de] == null ? Infinity : ma[ra.de]; }; pa = pa.slice().sort(function (ra, sa) { return qa(ra) - qa(sa); }); }
return pa.length ? pa[0] : null;
}
function w(ka, la, ma, na) {
var oa = { tipo: la, rotulo: ma, trecho: ka.id, dn: ka.dn, vazao_ls: ka.vazao_ls, pDin_kpa: ka.pressaoMontante_kpa, perda_m: ka.perda_m, famInst: null };
if (na) Object.keys(na).forEach(function (pa) { oa[pa] = na[pa]; });
return oa;
}
function x(ka, la) {
la = la || {};
var ma = ka && ka.sistemas && ka.sistemas.agua_fria, na = [];
if (!ma) return na;
var oa = r(ka), pa = {};
function qa(Ea) {
if (!Ea || pa[Ea.tipo + "|" + Ea.trecho]) return; pa[Ea.tipo + "|" + Ea.trecho] = 1;
if (Ea.tipo === "saida_reservatorio" || Ea.tipo === "entrada" || Ea.tipo === "derivacao_coluna") {
if (pa["origem|" + Ea.trecho]) {
if (Ea.tipo === "derivacao_coluna") na.forEach(function (Fa) { if (Fa.trecho === Ea.trecho && (Fa.tipo === "saida_reservatorio" || Fa.tipo === "entrada") && Fa.rotulo.indexOf(Ea.rotulo) < 0) Fa.rotulo += " / " + Ea.rotulo; });
return;
}
pa["origem|" + Ea.trecho] = 1;
}
na.push(Ea);
}
var ra = ma.pontoCritico;
if (ra && ra.no && c(ra.caminho).length) {
var sa = null; c(ma.pontos).forEach(function (Ea) { if (Ea.no === ra.no || (ra.famInst != null && Ea.famInst === ra.famInst)) sa = Ea; });
var ta = null; c(ma.trechos).forEach(function (Ea) { if (!ta && Ea.para === ra.no) ta = Ea; });
if (!ta) ta = oa[ra.caminho[ra.caminho.length - 1]];
var ua = {}, va = t(ma, ra.no, ua), wa = va != null;
var xa = c(ma.bombas).length > 0 && ma.alimentacao && ma.alimentacao.no != null && ua.fim != null && ua.fim !== ma.alimentacao.no;
if (ta && sa) qa({ tipo: "desfavoravel", rotulo: "PONTO MAIS DESFAVORÁVEL", trecho: ta.id, dn: ta.dn, vazao_ls: ta.vazao_ls, pDin_kpa: sa.pressaoDinamica_kpa, perda_m: wa ? va : null, acum: true, parcial: xa, famInst: sa.famInst });
}
var ya = ma.alimentacao;
if (ya && ya.no != null) {
var za = null; c(ma.trechos).forEach(function (Ea) { if (!za && Ea.de === ya.no) za = Ea; });
if (za) qa(w(za, ya.tipo === "reservatorio" ? "saida_reservatorio" : "entrada", ya.tipo === "reservatorio" ? "SAÍDA DO RESERVATÓRIO" : "ENTRADA DA REDE"));
}
var Aa = {}, Ba = [];
Object.keys(la.colunas || {}).forEach(function (Ea) { var Fa = d(la.colunas[Ea] && la.colunas[Ea].nome); if (!Fa || !oa[Ea]) return; if (!Aa[Fa]) { Aa[Fa] = []; Ba.push(Fa); } Aa[Fa].push(Ea); });
var Ca = s(ka), Da = u(ma);
Ba.sort().forEach(function (Ea) { var Fa = v(Aa[Ea], Ca, Da); if (Fa) qa(w(Fa, "derivacao_coluna", Ea)); });
return na;
}
function y(ka) {
return ka.rotulo + "  Q " + f(ka.vazao_ls, g.casas.vazao_ls) + " L/s  DN " + d(ka.dn) + "  P " + f(ka.pDin_kpa, g.casas.pressao_kpa) + " kPa" +
(e(ka.perda_m) ? (ka.acum ? (ka.parcial ? "  perda acum. (até a bomba) " : "  perda acum. ") : "  perda trecho ") + f(ka.perda_m, g.casas.perda_m) + " m.c.a" : "");
}
function z(ka, la) {
var ma = [];
c(ka).forEach(function (na) {
if (!la.temTrecho(na.trecho)) return;
var oa = (na.famInst != null && la.ancoraPonto(na.famInst)) || la.ancoraTrecho(na.trecho);
if (!oa) return;
ma.push({ s: y(na), no: na, anchors: [oa] });
});
return ma;
}
function A(ka) { return f(ka, g.casas.uhc).replace(/,0+$/, ""); }
function B(ka) {
var la = ka && ka.sistemas && ka.sistemas.esgoto, ma = {};
c(la && la.trechos).forEach(function (na) { ma[na.id] = na; });
return c(la && la.tubosQueda).map(function (na, oa) {
var pa = {}, qa = [];
c(na.trechos).forEach(function (ra) { if (pa[ra]) return; pa[ra] = 1; C(ka, ra).forEach(function (sa) { qa.push(sa.uhc); }); });
return { nome: "TQ-" + (oa + 1), id: na.id, uhc: na.uhc, dn: na.dn, pavimentos: na.pavimentos, ventilacaoPrimaria: !!na.ventilacaoPrimaria, partes: qa,
trechos: c(na.trechos).map(function (ra) { var sa = ma[ra]; return { id: ra, uhc: sa ? sa.uhc : null, dn: sa ? sa.dn : null }; }) };
});
}
function C(ka, la) {
var ma = ka && ka.sistemas && ka.sistemas.esgoto, na = [];
c(ma && ma.trechos).forEach(function (oa) { if (oa.id === la && e(oa.uhc)) na.push({ parte: e(oa.parte) ? oa.parte : na.length + 1, uhc: oa.uhc, dn: oa.dn }); });
return na.sort(function (oa, pa) { return oa.parte - pa.parte; });
}
function D(ka) {
var la = c(ka.partes).filter(function (ma) { return ma > 0; }).map(A).join(", ");
return "UHC acum. por trecho " + (la ? la + " " : "") + "(total " + A(ka.uhc) + ")  DN " + d(ka.dn) + (e(ka.pavimentos) ? "  " + ka.pavimentos + " pav." : "");
}
function E(ka) {
var la = ka.B, ma = ka.PC, na = ka.est, oa = c(ka.lq), pa = { porId: {}, itens: oa.length, semItem: [] };
if (!la || !ma || !na) return pa;
var qa = {}; oa.forEach(function (ta, ua) { if (!ta.grupo) qa[d(ta.sistema) + "|" + d(ta.descricao) + "|" + d(ta.unidade)] = ua + 1; });
var ra = la.qto(na, ka.aval);
function sa(ta, ua) {
var va = {}; va[ta] = [ua];
var wa = []; try { wa = ma.listaMaterial(va, c(na.familias)); } catch (ya) { wa = []; }
var xa = null; wa.forEach(function (ya) { if (!xa && (ya.classe === "conexao" || ya.classe === "peca")) xa = ya; });
return xa ? qa[d(xa.sistema) + "|" + d(xa.descricao) + "|" + (d(xa.unidade) || "un")] : null;
}
["conexoes", "pecas"].forEach(function (ta) {
c(ra[ta]).forEach(function (ua) {
var va = sa(ta, ua);
c(ua.ids).forEach(function (wa) { if (va) pa.porId[wa] = va; else pa.semItem.push(wa); });
});
});
return pa;
}
function F(ka, la) { var ma = ka.x - la.x, na = ka.z - la.z; return Math.sqrt(ma * ma + na * na); }
function G(ka, la) {
var ma = c(ka && ka.hidRedes), na = (ka && ka.instalacoes) || {}, oa = c(na.trechos), pa = c(na.pecas), qa = [];
ma.forEach(function (ra) {
var sa = d(ra.id) + "-", ta = new RegExp("^" + sa.replace(/[^A-Za-z0-9_-]/g, "\\$&") + "(c(\\d+)|saida)$");
var ua = oa.filter(function (Ca) { return Ca.sistema === "esgoto" && ta.test(d(Ca.id)); }).sort(function (Ca, Da) {
function Ea(Fa) { var Ga = ta.exec(d(Fa.id)); return Ga[2] ? +Ga[2] : Infinity; }
return Ea(Ca) - Ea(Da);
});
if (!ua.length) return;
var va = pa.filter(function (Ca) { return Ca.peca === "caixa_inspecao" && d(Ca.id).indexOf(sa) === 0; });
var wa = 0, xa = [{ x: ua[0].p1.x, z: ua[0].p1.z, y: ua[0].p1.y, s: 0 }], ya = [];
ua.forEach(function (Ca) {
var Da = F(Ca.p1, Ca.p2), Ea = (la && la.esgoto && la.esgoto[Ca.id]) || {}, Fa = wa;
wa += Da; xa.push({ x: Ca.p2.x, z: Ca.p2.z, y: Ca.p2.y, s: wa });
var Ga = Ea.declividade_pct, Ha = Ea.declividadeMin_pct, Ia = (!e(Ga) || !e(Ha)) ? "pendente" : (Ga < Ha ? "abaixo" : "ok");
ya.push({ id: Ca.id, sit: Ia, dn: Ea.dn != null ? Ea.dn : Ca.dn, decl_pct: Ga, declMin_pct: Ha, comp_m: Da, yMont: Ca.p1.y, yJus: Ca.p2.y, s0: Fa, s1: wa,
saida: /-saida$/.test(d(Ca.id)), p1: { x: Ca.p1.x, z: Ca.p1.z }, p2: { x: Ca.p2.x, z: Ca.p2.z } });
});
var za = va.map(function (Ca) {
var Da = null, Ea = Infinity; xa.forEach(function (Ha) { var Ia = F(Ha, Ca); if (Ia < Ea) { Ea = Ia; Da = Ha; } });
var Fa = Ca.y, Ga = e(Ca.prof) ? Ca.prof : null;
return { id: Ca.id, nome: d(Ca.nome) || d(Ca.id), x: Ca.x, z: Ca.z, s: Da ? Da.s : 0, tampa: Fa, prof: Ga, fundo: Ga == null ? null : Fa - Ga };
}).sort(function (Ca, Da) { return Ca.s - Da.s; });
var Aa = ua[ua.length - 1], Ba = { x: Aa.p2.x, z: Aa.p2.z, y: Aa.p2.y, s: wa };
qa.push({ id: ra.id, nome: d(ra.nome), cotaTerreno: ra.cotaTerreno, caixas: za, trechos: ya, vertices: xa, comprimento_m: wa, ligacao: { x: Ba.x, z: Ba.z, y: Ba.y, s: wa, livre: Aa.continua === "p2", dn: e(Aa.dn) ? Aa.dn : null, cotaPublica: e(ra.cotaRedePublica) ? ra.cotaRedePublica : null } });
});
return qa.length ? qa : null;
}
function H(ka, la, ma) {
var na = g.padF, oa = ma.h, pa = [];
ka.forEach(function (qa, ra) { pa[ra] = ma.larg(qa, oa) + 2 * na; });
la.forEach(function (qa) { qa.forEach(function (ra, sa) { pa[sa] = Math.max(pa[sa], ma.larg(d(ra), oa) + 2 * na); }); });
return pa;
}
function I(ka, la, ma, na, oa, pa, qa) {
qa = qa || {};
var ra = pa.h, sa = g.padF, ta = ra * g.linhaF, ua = H(na, oa, pa);
var va = ua.reduce(function (ya, za) { return ya + za; }, 0), wa = [la];
ua.forEach(function (ya) { wa.push(wa[wa.length - 1] + ya); });
ka.fundo(la, ma, va, ta, g.corCab);
na.forEach(function (ya, za) { ka.texto(wa[za] + sa, ma + ta / 2 + ra * 0.36, ya, ra, { peso: 0.2, attr: ' data-analista="cab"' }); });
var xa = ma; ka.linha(la, ma, la + va, ma, "HID-TABELA");
ma += ta; ka.linha(la, ma, la + va, ma, "HID-TABELA");
oa.forEach(function (ya, za) {
if (za % 2) ka.fundo(la, ma, va, ta, g.corZebra);
ya.forEach(function (Aa, Ba) {
var Ca = qa.vermelho && qa.vermelho(ya, Ba);
ka.texto(qa.dir && qa.dir(Ba) ? wa[Ba + 1] - sa : wa[Ba] + sa, ma + ta / 2 + ra * 0.36, d(Aa), ra, { al: qa.dir && qa.dir(Ba) ? "D" : "E", cor: Ca ? g.vermelho : undefined, attr: ' data-analista="cel"' });
});
ma += ta; ka.linha(la, ma, la + va, ma, "HID-COTA");
});
ka.linha(la, ma, la + va, ma, "HID-TABELA"); wa.forEach(function (ya) { ka.linha(ya, xa, ya, ma, "HID-TABELA"); });
return { y: ma, w: va, xs: wa };
}
function J(ka, la, ma) { var na = ma * g.linhaF; return Math.max(1, Math.floor((ka.h - la - 2 * na) / na)); }
function K(ka, la, ma) {
var na = J(la, ma, g.letra), oa = [];
for (var pa = 0; pa < ka.length; pa += na) oa.push(ka.slice(pa, pa + na));
return oa;
}
function L(ka) { return ka > 1 ? q.map(function (la) { return la.replace("P DINÂMICA (kPa)", "P DIN.").replace("P ESTÁTICA (kPa)", "P EST.").replace("P MÍNIMA (kPa)", "P MÍN."); }) : q; }
function M(ka) { return (ka + 1) * g.letra * g.linhaF + g.letra * 4; }
function N(ka, la, ma, na, oa) {
var pa = c(ka).map(n), qa;
for (qa = 1; qa <= 2; qa++) {
var ra = H(L(qa), pa, { larg: oa.larg, h: g.letra }).reduce(function (ua, va) { return ua + va; }, 0);
var sa = Math.ceil(pa.length / qa), ta = na + M(sa);
if (qa * ra + (qa - 1) * g.letra * 4 + 8 <= la && ta <= ma) return { cols: qa, por: sa, h: ta };
}
return null;
}
function O(ka, la) {
var ma = ka.D, na = ka.geo.area, oa = c(ka.linhasPontos).map(n), pa = ka.colunasPontos || 1, qa = Math.ceil(oa.length / pa), ra = na.x + 4, sa = 0, ta;
ka.AP.tituloVista(ma, na.x + 4, na.y + 2, ka.titulo, "Valores do resultado do Dimensionar - pressões em kPa; vazão em L/s" + (pa > 1 ? " (DIN. = dinâmica, EST. = estática, MÍN. = mínima)" : ""));
var ua = function (Ba, Ca) { return Ca === 8 && Ba[8] !== "SIM"; };
for (ta = 0; ta < pa; ta++) {
var va = I(ma, ra, na.y + la.titulo, L(pa), oa.slice(ta * qa, (ta + 1) * qa), { larg: la.larg, h: g.letra }, { vermelho: ua, dir: function (Ba) { return Ba >= 3 && Ba <= 7; } });
ra += va.w + g.letra * 4; sa = Math.max(sa, va.y);
}
var wa = ka.estaticaMax, xa = wa && e(wa.limite) ? "; P estática ≤ " + f(wa.limite, g.casas.pressao_kpa) + " kPa" + (wa.item ? " (" + wa.norma + ", " + wa.item + ")" : "") : "";
var ya = "ATENDE = P dinâmica ≥ P mínima da peça" + xa + ", como no resultado do Dimensionar; PENDENTE = não verificado, nunca aprovado.", za = g.letra * 0.9, Aa = Math.max(ra - g.letra * 4 - na.x - 4, na.w / 2);
c(la.quebrar ? la.quebrar(ya, za, Aa) : [ya]).forEach(function (Ba, Ca) { ma.texto(na.x + 4, sa + g.letra * 1.6 + Ca * za * 1.5, Ba, za, { attr: ' data-analista="nota"' }); });
return { escala: "SEM ESCALA" };
}
var P = ["CAIXA", "DIST. (m)", "COTA TAMPA (m)", "PROF. (m)", "COTA FUNDO (m)"];
var Q = ["TRECHO", "DN", "i (%)", "i min (%)", "L (m)", "COTA MONT. EIXO (m)", "COTA JUS. EIXO (m)"];
function R(ka, la) { return ka.caixas.map(function (ma, na) { return [la ? (na + 1) + " - " + ma.nome : ma.nome, f(ma.s + (ka.sIni || 0), g.casas.comp_m), f(ma.tampa, g.casas.cota_m), f(ma.prof, g.casas.cota_m), e(ma.fundo) ? f(ma.fundo, g.casas.cota_m) : "a definir"]; }); }
function S(ka) {
return ka.trechos.map(function (la) {
var ma = [d(la.nome) || la.id.replace(/^.*-/, "").replace(/^saida$/, "saída"), d(la.dn), e(la.decl_pct) ? f(la.decl_pct, g.casas.decl_pct) : "PENDENTE", e(la.declMin_pct) ? f(la.declMin_pct, g.casas.decl_pct) : "PENDENTE", f(la.comp_m, g.casas.comp_m), f(la.yMont, g.casas.cota_m), f(la.yJus, g.casas.cota_m)];
ma.sit = la.sit; return ma;
});
}
function T(ka, la) { return (la === 2 || la === 3) && (ka.sit === "abaixo" || ka.sit === "pendente"); }
function U(ka, la, ma, na, oa) {
var pa = [], qa = [], ra = g.plano;
ka.caixas.forEach(function (ta, ua) {
var va = oa ? String(ua + 1) : ta.nome, wa = na(va, g.letra), xa = ma + ta.s * la, ya = 0, za = false;
while (!za) {
za = true; for (var Aa = 0; Aa < pa.length; Aa++) if (pa[Aa].nivel === ya && xa - wa / 2 < pa[Aa].x1 + ra.folgaRot && xa + wa / 2 > pa[Aa].x0 - ra.folgaRot) { za = false; break; }
if (!za) ya++;
}
pa.push({ nivel: ya, x0: xa - wa / 2, x1: xa + wa / 2 }); qa.push({ cx: ta, x: xa, nivel: ya, rot: va });
});
if (!oa && qa.some(function (ta) { return ta.nivel >= ra.niveis; })) { var sa = U(ka, la, ma, na, true); sa.numerado = true; return sa; }
return qa;
}
function V(ka, la, ma, na) {
var oa = g.plano, pa = g.letra, qa = la.y + ma, ra = la.h - ma, sa = ra * oa.fracAlt, ta = ra * oa.fracPerfil, ua = oa.margem, va = la.w - 2 * ua;
var wa = (va * 0.7) / Math.max(ka.comprimento_m, 1e-6), xa = qa + sa + ta - ua, ya = xa + pa * 0.2;
var za = U(ka, wa, la.x + ua, na.larg), Aa = 0; za.forEach(function (La) { if (La.nivel > Aa) Aa = La.nivel; });
var Ba = X(ka, la, na), Ca = Ba.length * pa * g.nota.k * g.nota.linha + pa * g.nota.folga;
var Da = Math.max(qa + sa + ta + pa * 0.4, ya + Aa * pa * 1.3 + pa * 1.8), Ea = pa * g.linhaF, Fa = la.y + la.h - Ca;
var Ga = H(P, R(ka, za.numerado), na).reduce(function (La, Ma) { return La + Ma; }, 0), Ha = H(Q, S(ka), na).reduce(function (La, Ma) { return La + Ma; }, 0);
var Ia = Ga + Ha + pa * 3 > la.w - 8;
var Ja = Ia ? Math.max(0, Math.floor((Fa - Da - pa * 1.2) / (2 * Ea)) - 1) : Math.max(0, Math.floor((Fa - Da) / Ea) - 1);
var Ka = Math.max(1, Math.floor((la.h - ma - Ca - pa * 1.2) / Ea) - (Ia ? 3 : 1));
return { nota: Ba, yNota: Fa + pa * g.nota.folga, P: oa, h: pa, yTop: qa, hPlano: sa, hPerfil: ta, mg: ua, wA: va, kH: wa, yP1: xa, yTx: ya, niveis: za, numerado: !!za.numerado, yQ: Da, rowH: Ea, empilha: Ia, cap1: Ja, capC: Ia ? Math.max(1, Math.floor(Ka / 2)) : Ka, wC: Ga, wT: Ha };
}
function W(ka, la, ma, na) {
var oa = V(ka, la, ma, na), pa = Math.max(ka.caixas.length, ka.trechos.length), qa = [], ra = 0, sa = Math.min(pa, oa.cap1);
qa.push({ k: 0, ini: 0, fim: sa }); ra = sa;
while (ra < pa) { sa = Math.min(pa, ra + oa.capC); qa.push({ k: qa.length, ini: ra, fim: sa }); ra = sa; }
qa.forEach(function (ta) { ta.n = qa.length; });
return qa;
}
function X(ka, la, ma) {
return (ka.manual ? (ka.proposta ? [$, aa] : ka.sistema === "esgoto" || ka.sistema === "pluvial" ? [aa] : []) : [_(ka), aa]).reduce(function (na, oa) { return na.concat(ma.quebrar ? ma.quebrar(oa, g.letra * g.nota.k, la.w - 8) : [oa]); }, []);
}
function Y(ka, la, ma) { ma.nota.forEach(function (na, oa) { ka.texto(la.x + 4, ma.yNota + (oa + 1) * g.letra * g.nota.k * g.nota.linha - g.letra * g.nota.k * (g.nota.linha - 1), na, g.letra * g.nota.k, { attr: ' data-analista="nota"' }); }); }
function Z(ka, la, ma, na, oa, pa, qa, ra) {
var sa = g.letra, ta = R(la.redeExt, na.numerado).slice(qa.ini, qa.fim), ua = S(la.redeExt).slice(qa.ini, qa.fim), va = { larg: ma.larg, h: sa };
if (!ba(la).caixas.length) { if (ua.length) I(ka, oa, pa, Q, ua, va, { dir: function (xa) { return xa > 0; }, vermelho: T }); return; }
var wa = ta.length ? I(ka, oa, pa, P, ta, va, { dir: function (xa) { return xa > 0; } }) : { y: pa, w: 0 };
if (na.empilha) { if (ua.length) I(ka, oa, wa.y + sa * 1.2, Q, ua, va, { dir: function (xa) { return xa > 0; }, vermelho: T }); }
else if (ua.length) I(ka, oa + wa.w + sa * 3, pa, Q, ua, va, { dir: function (xa) { return xa > 0; }, vermelho: T });
void ra;
}
function _(ka) {
var la = (ka && ka.ligacao) || {}, ma = e(la.y) && e(la.dn) ? la.y - la.dn / 2000 : null, na = function (oa) { return f(oa, 2); };
if (ma == null) return "Cota e ponto da rede pública: não constam do modelo - confirmar com a concessionária antes da execução.";
if (e(la.cotaPublica)) {
if (la.cotaPublica > ma - 1e-4) return "ATENÇÃO: rede pública informada na cota " + na(la.cotaPublica) + " m, acima da geratriz inferior da saída (" + na(ma) + " m) - o ramal predial não escoa por gravidade; rever com a concessionária.";
return "Premissa: rede pública com geratriz inferior na cota " + na(la.cotaPublica) + " m (informada); saída do coletor com geratriz inferior em " + na(ma) + " m. Confirmar com a concessionária antes da execução.";
}
return "Premissa adotada: a rede pública recebe o ramal predial abaixo da cota " + na(ma) + " m (geratriz inferior da saída do coletor), descontada a declividade do ramal até ela. Cota e ponto reais não constam do modelo - confirmar com a concessionária antes da execução.";
}
var $ = "PROPOSTA: não há tubo do projeto neste caminho. DN, caimento e profundidade são os escolhidos no perfil; nada foi lançado no modelo nem no quadro de materiais.";
var aa = "Recobrimento mínimo do tubo enterrado (NBR 17015:2023, Tabela B.4): 0,80 m sob passeio; 1,00 m sob via pavimentada; 1,20 m sob via de terra. Dentro do lote a NBR 8160 não fixa valor: seguir o fabricante do tubo.";
function ba(ka) { return ka.redeExt; }
function ca(ka) { return ka.trechos.map(function (la) { return Math.max(0, da(ka.terreno) - Math.min(la.yMont, la.yJus) + la.dn / 2000); }); }
function da(ka) { return e(ka) ? ka : 0; }
function ea(ka) { var la = ka.caixas.map(function (na) { return na.s; }).concat(ka.trechos.reduce(function (na, oa) { return na.concat([oa.s0, oa.s1]); }, [])).sort(function (na, oa) { return na - oa; }), ma = []; la.forEach(function (na) { if (!ma.length || na - ma[ma.length - 1] > 0.05) ma.push(na); }); return ma; }
function fa(ka, la, ma, na, oa) {
var pa = la.detReal, qa = ka.redeExt, ra = ka.D, sa = g.letra, ta = pa && pa.REX, ua, va = null, wa = null, xa = null, ya = null; if (!ta || !la.ferr || !e(qa.comprimento_m) || !(qa.caixas.length || qa.manual) || qa.caixas.some(function (ob) { return !e(ob.fundo); })) return null;
if (oa.n > 1 || ma.numerado) return null;
var za = la.ferr(ka), Aa = [], Ba = []; qa.vertices.forEach(function (ob) { Aa.push(ob.x); Ba.push(ob.z); });
var Ca = Math.min.apply(null, Aa), Da = Math.max.apply(null, Aa), Ea = Math.min.apply(null, Ba), Fa = Math.max.apply(null, Ba), Ga = 30;
var Ha = pa.paredesDaRede(ka, qa, za); if (Ha.b) { Ca = Math.min(Ca, Ha.b[0]); Ea = Math.min(Ea, Ha.b[1]); Da = Math.max(Da, Ha.b[2]); Fa = Math.max(Fa, Ha.b[3]); }
var Ia = Math.max.apply(null, qa.caixas.map(function (ob) { return ob.tampa - ob.fundo; }).concat(qa.manual ? ca(qa) : []));
for (ua = 0; ua < ta.perfil.length && !wa; ua++) if ((qa.manual || ta.perfil[ua] <= ta.redePerfil) && (qa.comprimento_m + 1.1) * 1000 / ta.perfil[ua] <= na.w - 34) wa = ta.perfil[ua];
if (!wa) return null;
var Ja = ma.yNota - sa * g.nota.folga - ma.yQ, Ka = (Math.max(qa.caixas.length, qa.trechos.length) + 1) * ma.rowH, La = Ja - Ka * (ma.empilha ? 2 : 1) - 6;
var Ma = Math.max(qa.caixas.length ? ma.wC : 0, ma.wT), Na = ma.yNota - sa * g.nota.folga;
function Oa(ob, pb, qb) {
var rb = 1000 / ob, sb = 14 + 13 + (Ia + 0.25) * rb + 30, tb = qb ? na.y + 15 : ma.yQ, ub = (qb ? Na : tb) - sb, vb = ub - (na.y + 15), wb = na.w - 2 * Ga - 20 - (qb ? Ma + sa * 3 : 0), xb;
if (!qb && La > 0) { tb += La; ub += La; vb += La; }
for (xb = 0; xb < pb.length; xb++) if ((qa.manual || pb[xb] <= ta.redePlanta) && (Da - Ca) * 1000 / pb[xb] <= wb && (Fa - Ea) * 1000 / pb[xb] + 2 * Ga <= vb) return { eV: ob, eP: pb[xb], kv: rb, yQ: tb, yPf: ub, hPl: vb, lado: !!qb };
return null;
}
var Pa = Oa(wa, ta.escalas); if (!Pa) return null;
if (la.enche) {
var Qa = la.enche.escalas.concat(g.redeEntre).filter(function (ob) { return ob < ta.escalas[0]; }).sort(function (ob, pb) { return ob - pb; });
var Ra = Qa.concat(ta.escalas), Sa = Qa.filter(function (ob) { return ob < ta.perfil[0]; }).concat(ta.perfil);
var Ta = function (ob) { return (Da - Ca) * (Fa - Ea) / (ob.eP * ob.eP) + qa.comprimento_m * (Ia + 0.25) / (ob.eV * ob.eV); };
Sa.forEach(function (ob) {
if (ob > Pa.eV || (qa.comprimento_m + 1.1) * 1000 / ob > na.w - 34) return;
[false, true].forEach(function (pb) { var qb = Oa(ob, Ra, pb); if (qb && qb.eP <= Pa.eP && Ta(qb) > Ta(Pa)) Pa = qb; });
});
}
wa = Pa.eV; va = Pa.eP;
var Ua = Pa.kv, Va = Pa.yQ, Wa = Pa.yPf, Xa = Pa.hPl, Ya = 1000 / va;
try { xa = pa.plantaRede(ka, qa, za, Ya, Ha); ya = pa.perfilRede(ka, qa, za, Ua); } catch (ob) { xa = ya = null; } if (!xa || !ya) return null;
var Za = function (ob) { return String(ob).replace(".", ","); };
ka.AP.tituloVista(ra, na.x + 4, na.y + 2, qa.manual ? "PLANTA DO CAMINHO - " + d(qa.nome).toUpperCase() : "PLANTA DA REDE EXTERNA DE ESGOTO", "1 : " + Za(va));
var _a = na.x + (la.enche ? Ga : (na.w - (Da - Ca) * Ya) / 2) - Ca * Ya, $a = Pa.lado ? _a + Da * Ya + Ga + sa * 3 : na.x + 4, ab = na.y + 15 + (Xa - (Fa - Ea) * Ya) / 2 - Ea * Ya; xa.desenhar(ra, _a, ab);
var bb = [], cb = _a + xa.J.u0 * Ya, db = ab + xa.J.v0 * Ya;
qa.trechos.forEach(function (ob) {
var pb = [_a + ob.p1.x * Ya, ab + ob.p1.z * Ya], qb = [_a + ob.p2.x * Ya, ab + ob.p2.z * Ya], rb = qb[0] - pb[0], sb = qb[1] - pb[1], tb = Math.sqrt(rb * rb + sb * sb) || 1;
if (tb > 26 && ob.dn * Ya / 1000 >= 1.8) pa.setaTubo(ra, pb[0] + rb * 0.64, pb[1] + sb * 0.64, rb / tb, sb / tb, 9);
var ub = ob.sit === "abaixo" ? "i " + f(ob.decl_pct, g.casas.decl_pct) + " % (mín. " + f(ob.declMin_pct, g.casas.decl_pct) + " %: corrigir)" : ob.sit === "pendente" ? "i PENDENTE" : "i = " + f(ob.decl_pct, 1) + " %";
if (ob.sit !== "ok") ka.avisos.push((qa.manual ? "Perfil " : "Rede externa ") + (d(qa.nome) || d(qa.id)) + ", trecho " + (d(ob.nome) || ob.id.replace(/^.*-/, "")) + (ob.sit === "abaixo" ? ": declividade de " + f(ob.decl_pct, g.casas.decl_pct) + " % abaixo do mínimo de " + f(ob.declMin_pct, g.casas.decl_pct) + " % do resultado - corrigir o desnível." : ": declividade não verificada (nula ou sem mínimo no resultado) - PENDENTE."));
bb.push({ p: [pb[0] + rb * 0.42, pb[1] + sb * 0.42], linhas: ["DN " + d(ob.dn) + "  " + ub, "L = " + f(ob.comp_m, g.casas.comp_m) + " m"], rMin: 5, cor: ob.sit === "ok" ? undefined : g.vermelho });
});
qa.caixas.forEach(function (ob) { bb.push({ p: [_a + ob.x * Ya, ab + ob.z * Ya], linhas: [ob.nome, "tampa " + f(ob.tampa, g.casas.cota_m), "fundo " + f(ob.fundo, g.casas.cota_m)], rMin: 7 }); });
if (!qa.manual) bb.push({ p: [_a + qa.ligacao.x * Ya, ab + qa.ligacao.z * Ya], linhas: ["LIGAÇÃO NA REDE DA", "CONCESSIONÁRIA"], rMin: 6 });
ga(ra, ka, qa, _a, ab, Ya, bb);
var eb = pa.rotula(ra, bb, { h: sa, larg: la.larg, v: xa.v, x: cb, y: db, area: [na.x + 3, na.y + 15, Pa.lado ? $a - 3 : na.x + na.w - 3, na.y + 15 + Xa], obst: Ha.paredes.map(function (ob) { var pb = ob.pts.map(function (rb) { return _a + rb[0] * Ya; }), qb = ob.pts.map(function (rb) { return ab + rb[1] * Ya; }); return [Math.min.apply(null, pb), Math.min.apply(null, qb), Math.max.apply(null, pb), Math.max.apply(null, qb)]; }), rMax: 44, pDuas: 0 });
if (eb.length) ka.avisos.push("Planta da rede externa: sem lugar para " + eb.map(function (ob) { return ob.linhas[0]; }).join(", ") + ".");
ka.AP.tituloVista(ra, na.x + 4, Wa, "PERFIL LONGITUDINAL" + (qa.proposta ? " - PROPOSTA" : ""), "1 : " + Za(wa) + " (horizontal e vertical)");
var fb = na.x + (la.enche ? 4 : Math.max(4, (na.w - 34 - ya.w) / 2)), gb = Wa + 14 + 13, hb = function (ob) { return fb + (ob - ya.u0) * Ua; }, ib = function (ob) { return gb + (ya.yT - ob) * Ua; }, jb = gb + ya.h;
ya.desenhar(ra, fb, gb);
qa.caixas.forEach(function (ob) { ra.texto(hb(ob.s), ib(ob.tampa) - 2.4 - sa * 1.35, ob.nome, sa * 1.1, { al: "C", peso: 0.2, attr: ' data-analista="perfil"' }); ra.texto(hb(ob.s), ib(ob.tampa) - 2, "prof. " + f(ob.tampa - ob.fundo, g.casas.cota_m) + " m", sa, { al: "C", attr: ' data-analista="perfil"' }); });
qa.trechos.forEach(function (ob) {
var pb = (hb(ob.s0) + hb(ob.s1)) / 2, qb = (ob.s1 - ob.s0) * Ua, rb = "DN " + d(ob.dn) + "  i = " + (e(ob.decl_pct) ? f(ob.decl_pct, 1) + " %" : "PENDENTE");
if (la.larg(rb, sa) + 1.6 < qb) ra.texto(pb, jb + 6 + sa * 1.35, rb, sa, { al: "C", cor: ob.sit === "ok" ? undefined : g.vermelho, attr: ' data-analista="perfil"' });
if (qb > 26) pa.setaTubo(ra, pb, ib((ob.yMont + ob.yJus) / 2), 1, 0, 9);
});
if (!qa.manual) ra.texto(fb + ya.w + 2, ib(qa.ligacao.y) + 0.9, "para a rede pública", sa, { attr: ' data-analista="perfil"' });
var kb = qa.caixas.map(function (ob) { return ob.s; }); if (qa.manual) kb = ea(qa); else if (qa.ligacao.s - kb[kb.length - 1] > 0.05) kb.push(qa.ligacao.s);
var lb = []; for (ua = 1; ua < kb.length; ua++) lb.push(f(kb[ua] - kb[ua - 1], g.casas.comp_m)); if (lb.length) pa.cotasH(ra, kb.map(hb), jb + 6, lb, sa, jb + 0.8);
var mb = ma; if (Pa.lado) { mb = {}; for (var nb in ma) mb[nb] = ma[nb]; mb.empilha = true; }
Z(ra, ka, la, mb, $a, Va, oa, na); Y(ra, na, ma);
return { escala: "1:" + Za(va) + (va === wa ? "" : " / 1:" + Za(wa)) };
}
function ga(ka, la, ma, na, oa, pa, qa) {
var ra = la.redeTotal || la.rede || {}, sa = {}, ta = [], ua = g.ramal;
ma.trechos.forEach(function (va) { sa[va.id] = 1; });
c(ra.trechos).forEach(function (va) {
if (va.sistema !== "esgoto" || sa[va.id] || va.vertical) return;
var wa = [na + va.p1.x * pa, oa + va.p1.z * pa], xa = [na + va.p2.x * pa, oa + va.p2.z * pa], ya = d(va.dn), za = [(wa[0] + xa[0]) / 2, (wa[1] + xa[1]) / 2];
if (!ya || Math.sqrt(Math.pow(xa[0] - wa[0], 2) + Math.pow(xa[1] - wa[1], 2)) < ua.minPapel) return;
if (ta.some(function (Aa) { return Aa.dn === ya && Math.sqrt(Math.pow(Aa.p[0] - za[0], 2) + Math.pow(Aa.p[1] - za[1], 2)) < ua.repete; })) return;
ta.push({ dn: ya, p: za }); qa.push({ p: za, linhas: ["DN " + ya], rMin: 4 });
});
c(ra.pecas).forEach(function (va) {
var wa = va.peca === "caixa_sifonada", xa = /^ralo/.test(d(va.peca));
if ((!wa && !xa) || !e(va.x) || !e(va.z)) return;
var ya = d(va.dn).replace(/\s/g, ""), za = Math.max((parseFloat(ya) || 100) * pa / 1000, ua.caixaMin), Aa = na + va.x * pa, Ba = oa + va.z * pa, Ca = za / 2;
if (wa) { ka.fundo(Aa - Ca, Ba - Ca, za, za, "#ffffff"); ka.ret(Aa - Ca, Ba - Ca, za, za, "HID-SIMBOLO"); ka.circ(Aa, Ba, Ca * 0.6, "HID-SIMBOLO"); }
else { ka.circ(Aa, Ba, Ca, "HID-SIMBOLO"); ka.linha(Aa - Ca * 0.7, Ba - Ca * 0.7, Aa + Ca * 0.7, Ba + Ca * 0.7, "HID-SIMBOLO"); ka.linha(Aa - Ca * 0.7, Ba + Ca * 0.7, Aa + Ca * 0.7, Ba - Ca * 0.7, "HID-SIMBOLO"); }
qa.push({ p: [Aa, Ba], linhas: [(wa ? "CS " : "RALO ") + (ya ? ya + " mm" : "")], rMin: Ca + 2 });
});
}
function ha(ka, la) {
var ma = ka.redePag, na = la.enche && !(ma && ma.n > 1) ? Math.max(1, Math.min(g.letraFolha.max, ka.geo.area.w / g.letraFolha.base)) : 1, oa = g.letra, pa = ka.D.E.T, qa = pa.titulo, ra = pa.escala;
if (na > 1) { g.letra = oa * na; pa.titulo = qa * na; pa.escala = ra * na; }
try { return ia(ka, la); } finally { g.letra = oa; pa.titulo = qa; pa.escala = ra; }
}
function ia(ka, la) {
var ma = ka.D, na = ka.geo.area, oa = ka.redeExt, pa = g.letra, qa = ka.redePag || { k: 0, n: 1, ini: 0, fim: 1e9 }, ra = V(oa, na, la.titulo, la), sa = ra.P;
if (oa.proposta) { var ta = la.perfil && la.perfil(), ua = ka; if (ta) { ka = {}; for (var va in ua) ka[va] = ua[va]; ka.rede = ta.redeDaProposta(ua.rede, oa); } }
if (qa.k > 0) {
ka.AP.tituloVista(ma, na.x + 4, na.y + 2, ka.titulo, "Continuação dos quadros - cotas em m");
Z(ma, ka, la, ra, na.x + 4, ra.yTop + pa * 1.2, qa, na);
Y(ma, na, ra);
return { escala: "SEM ESCALA" };
}
var wa = fa(ka, la, ra, na, qa); if (wa) return wa;
ka.AP.tituloVista(ma, na.x + 4, na.y + 2, ka.titulo, "SEM ESCALA - cotas em m; i = declividade do dimensionamento");
var xa = [], ya = [];
oa.vertices.forEach(function (cb) { xa.push(cb.x); ya.push(cb.z); });
var za = Math.min.apply(null, xa), Aa = Math.max.apply(null, xa), Ba = Math.min.apply(null, ya), Ca = Math.max.apply(null, ya);
var Da = ra.yTop, Ea = ra.hPlano, Fa = ra.hPerfil, Ga = ra.mg, Ha = ra.wA;
var Ia = Math.min(Ha * 0.7 / Math.max(Aa - za, 1e-6), (Ea - 2 * Ga) / Math.max(Ca - Ba, 1e-6), sa.kMax);
var Ja = na.x + Ga + (Ha * 0.7 - (Aa - za) * Ia) / 2, Ka = Da + Ga + (Ea - 2 * Ga - (Ca - Ba) * Ia) / 2;
function La(cb) { return Ja + (cb - za) * Ia; }
function Ma(cb) { return Ka + (cb - Ba) * Ia; }
var Na = { linhas: [], simbolos: [], textos: [], trechos: [] }, Oa = [], Pa = [];
[["faixa-perfil", na.x, Da + Ea, na.x + na.w, na.y + na.h], ["faixa-titulo", na.x, na.y, na.x + na.w, Da], ["faixa-esq", na.x - 400, na.y - 50, na.x, na.y + na.h + 50], ["faixa-dir", na.x + na.w, na.y - 50, na.x + na.w + 400, na.y + na.h + 50]].forEach(function (cb) {
Na.simbolos.push({ tipo: "obst", x: cb[1], y: cb[2], r: 0, camada: "HID-SIMBOLO", box: [cb[1], cb[2], cb[3], cb[4]], id: cb[0] + "-" + oa.id, desenhado: true });
});
ma.texto(na.x + 4, Da + pa * 0.9, oa.manual ? "PLANTA DO CAMINHO" : "PLANTA DA REDE EXTERNA", pa * 1.1, { peso: 0.2 });
oa.trechos.forEach(function (cb) {
var db = [La(cb.p1.x), Ma(cb.p1.z)], eb = [La(cb.p2.x), Ma(cb.p2.z)];
Na.linhas.push({ x1: db[0], y1: db[1], x2: eb[0], y2: eb[1], camada: "HID-ES-TUBO", tipo: "tubo", trecho: cb.id }); Pa.push([db[0], db[1], eb[0], eb[1]]);
var fb = [(db[0] + eb[0]) / 2, (db[1] + eb[1]) / 2], gb = eb[0] - db[0], hb = eb[1] - db[1], ib = Math.sqrt(gb * gb + hb * hb);
if (ib > sa.setaTam * 2) { var jb = gb / ib, kb = hb / ib; Na.simbolos.push({ tipo: "seta", x: fb[0], y: fb[1], r: 0, camada: "HID-SIMBOLO", pts: [[fb[0] + jb * sa.setaTam, fb[1] + kb * sa.setaTam], [fb[0] - jb * 0.5 - kb * 0.7, fb[1] - kb * 0.5 + jb * 0.7], [fb[0] - jb * 0.5 + kb * 0.7, fb[1] - kb * 0.5 - jb * 0.7]], box: [fb[0] - 1, fb[1] - 1, fb[0] + 1, fb[1] + 1], id: "seta-" + cb.id, desenhado: true }); }
var lb = cb.sit === "abaixo" ? "i " + f(cb.decl_pct, g.casas.decl_pct) + " % (mín. " + f(cb.declMin_pct, g.casas.decl_pct) + " %: corrigir)" : (cb.sit === "pendente" ? "i PENDENTE" : "i " + f(cb.decl_pct, g.casas.decl_pct) + " %");
if (cb.sit === "abaixo") ka.avisos.push((oa.manual ? "Perfil " : "Rede externa ") + (d(oa.nome) || d(oa.id)) + ", trecho " + (d(cb.nome) || cb.id.replace(/^.*-/, "")) + ": declividade de " + f(cb.decl_pct, g.casas.decl_pct) + " % abaixo do mínimo de " + f(cb.declMin_pct, g.casas.decl_pct) + " % do resultado - corrigir o desnível.");
if (cb.sit === "pendente") ka.avisos.push((oa.manual ? "Perfil " : "Rede externa ") + (d(oa.nome) || d(oa.id)) + ", trecho " + (d(cb.nome) || cb.id.replace(/^.*-/, "")) + ": declividade não verificada (nula ou sem mínimo no resultado) - PENDENTE.");
Oa.push({ s: "DN " + d(cb.dn) + "  " + lb + "  L " + f(cb.comp_m, g.casas.comp_m) + " m", h: pa, tipo: "dn", camada: "HID-TEXTO", trecho: cb.id, anchors: [fb], prio: 3, comprimento: ib });
});
oa.caixas.forEach(function (cb) {
var db = La(cb.x), eb = Ma(cb.z), fb = sa.ci;
Na.simbolos.push({ tipo: "caixa", x: db, y: eb, r: fb, camada: "HID-SIMBOLO", box: [db - fb, eb - fb, db + fb, eb + fb], id: cb.id });
Oa.push({ s: oa.caixas.length > sa.maxRotuloLongo ? cb.nome : cb.nome + "  fundo " + (e(cb.fundo) ? f(cb.fundo, g.casas.cota_m) : "a definir"), h: pa, tipo: "coluna", camada: "HID-TEXTO", trecho: cb.id, anchors: [[db, eb]], prio: 1, d0: fb });
});
var Qa = oa.ligacao, Ra = La(Qa.x), Sa = Ma(Qa.z);
Na.simbolos.push({ tipo: "obst", x: Ra, y: Sa, r: 0, camada: "HID-SIMBOLO", box: [Ra - 1, Sa - 1, Ra + 1, Sa + 1], id: "lig-" + oa.id, desenhado: true });
if (!oa.manual) Oa.push({ s: "LIGAÇÃO NA REDE DA CONCESSIONÁRIA", h: pa, tipo: "dn", camada: "HID-TEXTO", trecho: "lig-" + oa.id, anchors: [[Ra, Sa]], prio: 1, d0: 2.4 });
la.afastar(Oa, Na.simbolos, Na.linhas, Na.textos, Pa, ka.avisos);
la.desenhar(ma, Na, 0, 0, ka.chk);
var Ta = Da + Ea + Ga, Ua = ra.yP1, Va = [];
oa.vertices.forEach(function (cb) { if (e(cb.y)) Va.push(cb.y); }); oa.trechos.forEach(function (cb) { Va.push(cb.yMont, cb.yJus); });
oa.caixas.forEach(function (cb) { Va.push(cb.tampa); if (e(cb.fundo)) Va.push(cb.fundo); });
var Wa = Math.min.apply(null, Va), Xa = Math.max.apply(null, Va), Ya = ra.kH, Za = Math.min((Ua - Ta - 2 * Ga) / Math.max(Xa - Wa, 1e-6), Ya * sa.exagero), _a = na.x + Ga;
function $a(cb) { return _a + cb * Ya; }
function ab(cb) { return Ua - Ga - (cb - Wa) * Za; }
ma.texto(na.x + 4, Ta - pa * 0.2, "PERFIL LONGITUDINAL DO COLETOR (eixo do tubo; escala vertical exagerada)", pa * 1.1, { peso: 0.2 });
oa.trechos.forEach(function (cb) { ma.linha($a(cb.s0), ab(cb.yMont), $a(cb.s1), ab(cb.yJus), "HID-ES-TUBO"); });
oa.caixas.forEach(function (cb) {
var db = $a(cb.s), eb = ab(cb.tampa), fb = e(cb.fundo) ? ab(cb.fundo) : eb + sa.ci * 2, gb = sa.ci * 0.6;
ma.linha(db - gb, eb, db - gb, fb, "HID-SIMBOLO"); ma.linha(db + gb, eb, db + gb, fb, "HID-SIMBOLO"); ma.linha(db - gb, fb, db + gb, fb, "HID-SIMBOLO"); ma.linha(db - gb * 2, eb, db + gb * 2, eb, "HID-EIXO");
});
ra.niveis.forEach(function (cb) { ma.texto(cb.x, ra.yTx + cb.nivel * pa * 1.3, cb.rot, pa, { al: "C", attr: ' data-analista="perfil"' }); });
var bb = $a(oa.ligacao.s);
if (!oa.manual) ma.texto(Math.min(bb + 3, na.x + na.w - Ga), ab(oa.ligacao.y) - pa * 0.6, "→ ligação na rede pública", pa, { attr: ' data-analista="perfil"' });
if (qa.fim <= qa.ini) ma.texto(na.x + 4, ra.yQ + pa, "Quadros de caixas e trechos nas folhas seguintes.", pa, { attr: ' data-analista="nota"' });
else Z(ma, ka, la, ra, na.x + 4, ra.yQ, qa, na);
Y(ma, na, ra);
return { escala: "SEM ESCALA" };
}
var ja = {
VERSAO: 1, K: g, TITULO: g.tit,
pontosUtilizacao: l, nadaVerificado: k, textoPonto: o, notaEstatica: m, paginarRede: W, celulasPonto: n, COR_SIT: p, CAB_PONTOS: q, paginarPontos: K,
nosCriticos: x, textoNo: y, rotulosDosNos: z,
tubosQueda: B, uhcPorParte: C, textoTQ: D, textoUhc: A,
numeracaoConexoes: E,
redeExterna: G, notaLigacao: _, NOTA_RECOBRIMENTO: aa,
folhaPontos: O, encaixePontos: N, folhaRedeExterna: ha, _dep: b
};
if (typeof module !== "undefined" && module.exports) module.exports = ja;
if (typeof window !== "undefined") window.HidPranchasAnalista = ja;
a.HidPranchasAnalista = ja;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
