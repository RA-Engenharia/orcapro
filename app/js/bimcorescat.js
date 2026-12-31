/*RA:f582a641a6520bf8ebc587de9e73b6d5:5ee89f72b41bed5bb2e624d935b1bf00*/
(function (a) {
"use strict";
function b(ja) { return ja == null ? "" : String(ja); }
function c(ja) { return Array.isArray(ja) ? ja : []; }
function d(ja) { return ja && typeof ja === "object" && !Array.isArray(ja) ? ja : {}; }
function e(ja) {
return b(ja).toLowerCase().replace(/[áàâãä]/g, "a").replace(/[éèêë]/g, "e").replace(/[íìîï]/g, "i")
.replace(/[óòôõö]/g, "o").replace(/[úùûü]/g, "u").replace(/ç/g, "c").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
}
function f(ja) { return /^#[0-9a-fA-F]{6}$/.test(b(ja)); }
var g = [
{ id: "pilares", nome: "Pilares", cor: "#D93A2B", dica: "Pilares de concreto, aço ou madeira, colunas e pilaretes — também os de mezanino, plataforma, rack, rampa e torre de tanque." },
{ id: "vigas", nome: "Vigas", cor: "#2478D0", dica: "Vigas de concreto, aço ou madeira, vigas de rolamento e de cobertura, banzos, longarinas e consoles de piso e de plataforma." },
{ id: "contravent", nome: "Contraventamento e diagonais", cor: "#9659CE", dica: "Contraventos, diagonais, tirantes e mãos-francesas." },
{ id: "tercas", nome: "Terças e travessas", cor: "#E2711A", dica: "Terças, travessas de fechamento, caibros e barras sem outra função declarada." },
{ id: "lajes", nome: "Lajes e pisos de concreto", cor: "#198D76", dica: "Lajes, radier, contrapiso e pisos." },
{ id: "pisoind", nome: "Piso industrial", cor: "#B38B00", dica: "Piso em grade, chapa xadrez, chapa expandida e steel deck — de mezanino, plataforma, passarela e rampa." },
{ id: "guardacorpos", nome: "Guarda-corpos", cor: "#E0489A", dica: "Montantes, travessas, corrimãos, rodapés, cancelas e a gaiola da escada de marinheiro." },
{ id: "escadas", nome: "Escadas e rampas", cor: "#E813EC", dica: "Degraus, patamares, longarinas de escada, escada de marinheiro e rampas." },
{ id: "tanques", nome: "Tanques", cor: "#4477A0", dica: "Costado, fundo, teto, bocais e selas de tanque (o equipamento)." },
{ id: "fundacoes", nome: "Fundações", cor: "#A46942", dica: "Sapatas, blocos, estacas, baldrames e radier." },
{ id: "paredes", nome: "Paredes", cor: "#757D43", dica: "Paredes, alvenaria, painéis e fachadas." },
{ id: "esquadrias", nome: "Esquadrias", cor: "#3FA34D", dica: "Portas e janelas." },
{ id: "ligacoes", nome: "Ligações", cor: "#00A0B4", dica: "Chapas de ligação, gussets, placas de base, parafusos, chumbadores e soldas." },
{ id: "instalacoes", nome: "Instalações", cor: "#6FA010", dica: "Tubos, conexões, louças, eletrodutos, quadros e luminárias." },
{ id: "coberturas", nome: "Coberturas", cor: "#947EC1", dica: "Telhados, telhas e coberturas." },
{ id: "parametricos", nome: "Componentes paramétricos", cor: "#C6798E", dica: "Só o que um gerador criou e a função não foi reconhecida (hoje, nenhum gerador cai aqui)." },
{ id: "outros", nome: "Outros", cor: "#8E959C", dica: "O que não se encaixa nas demais." }
];
var h = {}; g.forEach(function (ja, ka) { ja.ordem = ka; h[ja.id] = ja; });
var i = "#8E959C";
function j(ja) { return h[ja] || null; }
function k() { return g.map(function (ja) { return ja.id; }); }
function l() { var ja = {}; g.forEach(function (ka) { ja[ka.id] = ka.cor; }); return ja; }
var m = {
ligacao: /gusset|chapa de (base|topo|extremidade|ligacao|apoio|reforco|assento|fixacao|emenda|cisalhamento|ancoragem|extensao)|chapa (simples|de topo curta)|placa de base|cantoneira de (ligacao|topo|assento)|enrijecedor|\bclip\b|chumbador|parafuso|porca|arruela|solda|cadeira de ancoragem|suporte \((base|aba)\)|base da coluna|capitel da coluna|^chapa$/,
guarda: /guarda|corrimao|rodape|gaiola|cancela/,
tanquePeca: /costado|fundo|^teto|tampo|bocal|pescoco|boca de visita|mastro|indicador|sela\b|anel anular|^flange/,
pilar: /^pilar|^coluna|pilarete|^pe de apoio/,
pisoInd: /(^| )piso( |$)|painel de piso|\(grade\)|\bgrade\b|steel ?deck|xadrez|expandida|perfurada|gradil|chapa de piso/,
naoPiso: /^viga|degrau|corrimao|guarda|gaiola|montante|rodape|marinheiro|longarina|console|consolo|travessa|mao.francesa|suporte do|contravent|diagonal|tirante|escada/,
escada: /degrau|escada|rampa|patamar|helicoidal|marinheiro|espelho|antiderrapante/,
apoioEscada: /longarina|travessa|viga|montante|mastro/,
contravent: /contravent|diagonal|tirante|mao.francesa|cruz de santo/,
viga: /^viga|trilho|banzo|longarina|consolo|console|cabeceira/,
terca: /terca|caibro|ripa|correia|travessa/,
fundacao: /sapata|bloco de fundacao|bloco de coroamento|estaca|tubulao|baldrame|radier|fundacao|brocas?\b|viga de equilibrio/,
pisoNome: /grade|gradil|xadrez|steel ?deck|expandida|perfurada|piso (metalico|industrial|em chapa|em grade)/,
concreto: /concreto|radier|laje/,
parede: /parede|alvenaria|painel|fachada|vedacao|muro/,
cobertura: /telha|cobertura|telhado|teto em|caibro/
};
function n(ja) {
return /^(PIPE|DUCT|CABLE|FLOW|DISTRIBUTION|ELECTRIC|LIGHTFIXTURE|OUTLET|SWITCHINGDEVICE|LAMP|PROTECTIVEDEVICE|SANITARYTERMINAL|WASTETERMINAL|VALVE|PUMP|FIRESUPPRESSION|ALARM|SENSOR|AIRTERMINAL|BOILER|CHILLER|FAN|FILTER|HEATEXCHANGER|INTERCEPTOR|JUNCTIONBOX|COMMUNICATIONSAPPLIANCE|AUDIOVISUALAPPLIANCE|SPACEHEATER|TRANSFORMER|MOTORCONNECTION|UNITARYEQUIPMENT)/.test(ja);
}
function o(ja, ka, la) {
var ma = /^(escada|rampa|helicoidal|marinheiro)$/.test(ka), na = !!(la.pronta || la.tanque);
if (m.guarda.test(ja)) return "guardacorpos";
if (la.tanque && m.tanquePeca.test(ja)) return "tanques";
if (m.pilar.test(ja)) return "pilares";
if (m.pisoInd.test(ja) && !m.naoPiso.test(ja)) return "pisoind";
if (m.contravent.test(ja)) return "contravent";
if (m.escada.test(ja) || (ma && m.apoioEscada.test(ja))) return "escadas";
if (ka === "trelica") {
if (/^montante/.test(ja)) return "tercas";
}
if (/^montante/.test(ja)) return "pilares";
if (m.viga.test(ja)) return "vigas";
if (/fechamento/.test(ja)) return "tercas";
if (/^travessa|travessa (do|da|de) /.test(ja) && na) return "vigas";
if (m.terca.test(ja)) return "tercas";
return null;
}
function p(ja) {
ja = d(ja);
var ka = b(ja.ifc).toUpperCase().replace(/^IFC/, ""), la = e(ja.papel), ma = b(ja.kind), na = b(ja.edTipo);
var oa = e(b(ja.nome) + " " + b(ja.familia)), pa = (la + " " + oa).replace(/^ +| +$/g, "");
var qa = !!(ja.pronta || ja.tanque || ja.acessorio || ja.acesso);
if (na === "vedacao") return ja.vedCat === "paredes" ? "paredes" : "coberturas";
if (ma === "parafuso" || /^(MECHANICALFASTENER|FASTENER|DISCRETEACCESSORY)/.test(ka)) return "ligacoes";
if (la && m.ligacao.test(la) && !(m.pisoInd.test(la) && !m.naoPiso.test(la))) return "ligacoes";
if (la === "flange" && !ja.tanque) return "ligacoes";
if (!na && ka === "PLATE" && !m.parede.test(oa) && !/vidro|painel|fachada|cortina|esquadria/.test(oa) && !m.pisoNome.test(oa)) return "ligacoes";
if (la) {
var ra = o(la, b(ja.prontaTipo), ja);
if (ra) return ra;
}
if (na === "metal" && ma === "chapa") return "ligacoes";
if (ja.tanque) return "tanques";
if (qa) return "parametricos";
if (!la && m.pisoNome.test(oa) && !m.concreto.test(oa) && /^(SLAB|PLATE|COVERING|MEMBER|BUILDINGELEMENTPROXY)$/.test(ka || "SLAB")) return "pisoind";
if (na === "escada" || /^(STAIR|STAIRFLIGHT|RAMP|RAMPFLIGHT)$/.test(ka)) return "escadas";
if (na === "guarda" || ka === "RAILING") return "guardacorpos";
if (ka === "TANK") return "tanques";
if (na === "fundacao" || /^(FOOTING|PILE|CAISSON)$/.test(ka) || ja.famCat === "fundacao") return "fundacoes";
if (/^(BEAM|MEMBER|SLAB|COLUMN)$/.test(ka) && m.fundacao.test(pa)) return "fundacoes";
if (na === "pilar" || ja.famCat === "pilar" || ka === "COLUMN" || m.pilar.test(la)) return "pilares";
if (na === "viga" || ja.famCat === "viga" || ka === "BEAM") return "vigas";
if (ka === "MEMBER" || ja.famCat === "estrutural" || na === "metal") {
if (m.contravent.test(pa)) return "contravent";
return "tercas";
}
if (na === "laje" || ka === "SLAB" || ja.famCat === "laje" || ja.famCat === "piso") return "lajes";
if (ka === "COVERING") {
if (/forro|gesso|drywall|ceiling/.test(oa)) return "outros";
if (m.cobertura.test(oa)) return "coberturas";
return "lajes";
}
if (na === "cobertura" || ka === "ROOF" || ja.famCat === "cobertura") return "coberturas";
if (na === "parede" || /^(WALL|WALLSTANDARDCASE|CURTAINWALL)$/.test(ka) || ja.famCat === "parede") return "paredes";
if (ka === "DOOR" || ka === "WINDOW" || ja.famCat === "porta" || ja.famCat === "janela") return "esquadrias";
if (!ka || ka === "BUILDINGELEMENTPROXY") {
if (/^(pilar|coluna)\b/.test(oa)) return "pilares";
if (/^viga\b/.test(oa)) return "vigas";
if (/^laje\b/.test(oa)) return "lajes";
if (/^parede\b/.test(oa)) return "paredes";
if (/^(sapata|estaca|bloco de fundacao|bloco de coroamento)\b/.test(oa)) return "fundacoes";
if (/^(porta|janela)\b/.test(oa)) return "esquadrias";
}
if (ja.instalacao || n(ka) || /^(loucas|equipamento|acessorio_tubo|conexao_tubo|conexao_duto|dispositivo_eletrico|luminaria|equipamento_eletrico|conexao_eletroduto)$/.test(b(ja.famCat))) return "instalacoes";
return "outros";
}
function q(ja, ka) {
ja = d(ja); var la = d(ja.metal), ma = { ifc: ja.ifc, edTipo: ja.tipo, nome: la.nome || ja.nome || "", papel: la.papel, kind: la.kind };
if (ja.pronta) ma.pronta = ja.pronta;
if (ja.tanque) ma.tanque = ja.tanque;
if (la.acessorio) ma.acessorio = la.acessorio;
if (ja.galpao) ma.galpao = ja.galpao;
if (ja.tipo === "vedacao" && ja.vedacao) ma.vedCat = String(ja.vedacao.categoria || "");
if (ka && ka.famCat) ma.famCat = ka.famCat;
if (ja.pronta && ka && ka.prontaTipos && ka.prontaTipos[ja.pronta]) ma.prontaTipo = ka.prontaTipos[ja.pronta];
else if (ja.prontaInfo && ja.prontaInfo.tipo) ma.prontaTipo = ja.prontaInfo.tipo;
return ma;
}
function r(ja) {
var ka = {}; c(ja).forEach(function (la) { if (la && la.pronta && la.prontaInfo && la.prontaInfo.tipo) ka[String(la.pronta)] = String(la.prontaInfo.tipo); });
return ka;
}
function s(ja, ka) {
ja = d(ja); var la = { ifc: ja.tipo, nome: ja.nome, familia: b(typeof ja.familia === "string" ? ja.familia : "") };
if (ka && ka.famCat) la.famCat = ka.famCat;
if (ka && ka.instalacao) la.instalacao = true;
return la;
}
function t(ja) { ja = b(ja).replace("#", ""); return [parseInt(ja.substr(0, 2), 16), parseInt(ja.substr(2, 2), 16), parseInt(ja.substr(4, 2), 16)]; }
function u(ja, ka, la) {
function ma(na) { na = Math.max(0, Math.min(255, Math.round(na))); return (na < 16 ? "0" : "") + na.toString(16); }
return "#" + ma(ja) + ma(ka) + ma(la);
}
function v(ja, ka) { var la = t(ja); return u(la[0] * (1 - ka), la[1] * (1 - ka), la[2] * (1 - ka)); }
function w(ja) { ja /= 255; return ja <= 0.03928 ? ja / 12.92 : Math.pow((ja + 0.055) / 1.055, 2.4); }
function x(ja) { var ka = t(ja); return 0.2126 * w(ka[0]) + 0.7152 * w(ka[1]) + 0.0722 * w(ka[2]); }
function y(ja, ka) { var la = x(ja), ma = x(ka); return (Math.max(la, ma) + 0.05) / (Math.min(la, ma) + 0.05); }
function z(ja) {
var ka = t(ja), la = w(ka[0]), ma = w(ka[1]), na = w(ka[2]);
var oa = (la * 0.4124 + ma * 0.3576 + na * 0.1805) / 0.95047, pa = la * 0.2126 + ma * 0.7152 + na * 0.0722, qa = (la * 0.0193 + ma * 0.1192 + na * 0.9505) / 1.08883;
function ra(sa) { return sa > 0.008856 ? Math.pow(sa, 1 / 3) : 7.787 * sa + 16 / 116; }
return [116 * ra(pa) - 16, 500 * (ra(oa) - ra(pa)), 200 * (ra(pa) - ra(qa))];
}
function A(ja, ka) { var la = z(ja), ma = z(ka); return Math.sqrt(Math.pow(la[0] - ma[0], 2) + Math.pow(la[1] - ma[1], 2) + Math.pow(la[2] - ma[2], 2)); }
var B = "orcapro:bim:cores-cat:paleta";
var C = "orcapro:bim:cores-cat:vistas:";
var D = {};
var E = "geral";
function F(ja) {
var ka = null;
try { ka = a.localStorage ? a.localStorage.getItem(ja) : null; } catch (la) { ka = null; }
if (ka == null) ka = D.hasOwnProperty(ja) ? D[ja] : null;
if (ka == null) return null;
try { return JSON.parse(ka); } catch (la) { return null; }
}
function G(ja, ka) {
var la = JSON.stringify(ka);
D[ja] = la;
try { if (a.localStorage) a.localStorage.setItem(ja, la); return true; } catch (ma) { return false; }
}
var H = null;
function I() {
if (H) return H;
var ja = d(F(B)), ka = {};
Object.keys(ja).forEach(function (la) { if (h[la] && f(ja[la])) ka[la] = ja[la].toLowerCase(); });
H = ka;
return ka;
}
function J() {
var ja = l(), ka = I();
Object.keys(ka).forEach(function (la) { ja[la] = ka[la]; });
return ja;
}
function K(ja) { var ka = J(); return ka[ja] || i; }
function L(ja, ka) {
if (!h[ja]) return { ok: false, motivo: "Categoria desconhecida." };
if (!f(ka)) return { ok: false, motivo: "Cor inválida: use #rrggbb." };
var la = JSON.parse(JSON.stringify(I())); ka = ka.toLowerCase();
if (ka === h[ja].cor.toLowerCase()) delete la[ja]; else la[ja] = ka;
H = la;
G(B, la);
return { ok: true, cor: ka };
}
function M() { H = {}; G(B, {}); return J(); }
function N() { return Object.keys(I()).length > 0; }
var O = null, P = null;
function Q() {
if (O && P === E) return O;
var ja = d(F(C + E));
ja.ligadas = d(ja.ligadas); ja.ocultas = d(ja.ocultas); ja.imprimir = d(ja.imprimir);
O = ja; P = E;
return ja;
}
function R(ja) { return ja === "3d" || /^d2[a-z]-/.test(ja); }
function S() {
var ja = Q(), ka = { ligadas: {}, ocultas: {}, imprimir: {} };
["ligadas", "ocultas", "imprimir"].forEach(function (la) { Object.keys(ja[la]).forEach(function (ma) { if (R(ma)) ka[la][ma] = ja[la][ma]; }); });
G(C + E, ka);
}
function T(ja) {
ja = ja || {};
if (ja.obra != null && b(ja.obra) !== E) { E = b(ja.obra) || "geral"; O = null; }
if (ja.recarregar) { H = null; O = null; }
return E;
}
function U() { D = {}; H = null; O = null; }
function V(ja) { return !!Q().ligadas[b(ja)]; }
function W(ja, ka) {
var la = Q(), ma = b(ja);
if (!ma) return false;
if (ka) la.ligadas[ma] = 1; else { delete la.ligadas[ma]; }
S();
return !!la.ligadas[ma];
}
function X(ja) { return W(ja, !V(ja)); }
function Y() { return Object.keys(Q().ligadas); }
function Z(ja) { var ka = d(Q().ocultas[b(ja)]), la = {}; Object.keys(ka).forEach(function (ma) { if (h[ma]) la[ma] = 1; }); return la; }
function _(ja, ka) { return !!Z(ja)[ka]; }
function $(ja, ka) {
var la = Q(), ma = b(ja), na = {};
Object.keys(d(ka)).forEach(function (oa) { if (h[oa] && ka[oa]) na[oa] = 1; });
if (Object.keys(na).length) la.ocultas[ma] = na; else delete la.ocultas[ma];
S();
return na;
}
function aa(ja, ka) {
if (!h[ka]) return Z(ja);
var la = Z(ja); if (la[ka]) delete la[ka]; else la[ka] = 1;
return $(ja, la);
}
function ba(ja, ka, la) {
if (!h[ka]) return Z(ja);
var ma = c(la).filter(function (qa) { return h[qa]; });
var na = Z(ja), oa = !na[ka] && ma.length > 1 && ma.every(function (qa) { return qa === ka ? !na[qa] : !!na[qa]; });
if (oa) return $(ja, {});
var pa = {}; ma.forEach(function (qa) { if (qa !== ka) pa[qa] = 1; });
return $(ja, pa);
}
function ca(ja) { return $(ja, {}); }
function da(ja) { return !!Q().imprimir[b(ja)]; }
function ea(ja, ka) {
var la = Q(), ma = b(ja); if (!ma) return false;
if (ka) la.imprimir[ma] = 1; else delete la.imprimir[ma];
S();
return !!la.imprimir[ma];
}
function fa(ja) {
var ka = Q(), la = b(ja);
delete ka.ligadas[la]; delete ka.ocultas[la]; delete ka.imprimir[la];
S();
}
function ga(ja, ka) {
var la = d(ja), ma = J(), na = ka != null ? Z(ka) : {};
return g.filter(function (oa) { return la[oa.id] > 0; }).map(function (oa) {
return { id: oa.id, nome: oa.nome, cor: ma[oa.id] || i, n: la[oa.id], oculta: !!na[oa.id] };
});
}
function ha(ja, ka, la) {
la = la || {};
var ma = typeof la.catDe === "function" ? la.catDe : function () { return "outros"; };
var na = la.paleta || J(), oa = la.ocultas || {};
var pa = {}, qa = d(ka), ra = {}, sa = {};
Object.keys(qa).forEach(function (xa) { pa[xa] = qa[xa]; });
function ta(xa, ya, za) {
var Aa = xa || ya ? ma(xa, ya) : "outros";
if (!h[Aa]) Aa = "outros";
var Ba = "cc:" + Aa + "|" + (za || "_");
if (!pa[Ba]) {
var Ca = d(qa[za] || qa._), Da = f(na[Aa]) ? na[Aa] : i, Ea = {};
Object.keys(Ca).forEach(function (Fa) { Ea[Fa] = Ca[Fa]; });
Ea.cor = v(Da, 0.35); Ea.meioTom = false; Ea.preench = "solido"; Ea.corPreench = Da; Ea.corCat = Da;
Ea.visivel = Ca.visivel !== false && !oa[Aa];
pa[Ba] = Ea;
}
if (xa) { (sa[Aa] = sa[Aa] || {})[xa] = 1; }
return { k: Ba, cat: Aa };
}
var ua = ja || {}, va = {};
Object.keys(ua).forEach(function (xa) { va[xa] = ua[xa]; });
va.cortes = c(ua.cortes).map(function (xa) {
var ya = ta(xa.u, xa.t, xa.k), za = {}; Object.keys(xa).forEach(function (Aa) { za[Aa] = xa[Aa]; }); za.k = ya.k; za._cat = ya.cat; return za;
});
var wa = c(ua.linhasUd);
va.linhasK = c(ua.linhas).map(function (xa, ya) { var za = wa[ya] || {}; return ta(za.u, za.t, c(ua.linhasK)[ya]).k; });
va.portas = c(ua.portas).map(function (xa) {
if (!xa) return xa;
var ya = ta(xa.u, xa.t || "IFCDOOR", xa.k), za = {}; Object.keys(xa).forEach(function (Aa) { za[Aa] = xa[Aa]; }); za.k = ya.k; za._cat = ya.cat; return za;
}).filter(function (xa) { return !xa || !oa[xa._cat]; });
va.acima = c(ua.acima).map(function (xa) {
if (!xa) return xa;
var ya = xa.u || xa.t ? ma(xa.u, xa.t) : "outros"; if (!h[ya]) ya = "outros";
if (xa.u) (sa[ya] = sa[ya] || {})[xa.u] = 1;
var za = {}; Object.keys(xa).forEach(function (Aa) { za[Aa] = xa[Aa]; }); za.cor = na[ya] || i; za._cat = ya; za._oculta = !!oa[ya];
return za;
}).filter(function (xa) { return !xa || !xa._oculta; });
Object.keys(sa).forEach(function (xa) { ra[xa] = Object.keys(sa[xa]).length; });
return { dados: va, estilos: pa, contagem: ra };
}
var ia = {
CATEGORIAS: g, CHAVE_PALETA: B, CHAVE_VISTAS: C, COR_PADRAO: i, RX: m,
ids: k, get: j, paletaPadrao: l, paleta: J, corDe: K, definirCor: L, voltarPadrao: M, personalizada: N,
categoria: p, tiposDePronta: r, descritorDeCaixa: q, descritorDeElemento: s,
configurar: T, esquecer: U,
ligadoEm: V, ligar: W, alternar: X, vistasLigadas: Y, esquecerVista: fa,
ocultasEm: Z, categoriaOculta: _, definirOcultas: $, alternarOculta: aa, isolar: ba, mostrarTodas: ca,
imprimirComCores: da, definirImprimir: ea,
legenda: ga, pintar2D: ha,
cor: { ehHex: f, escurecer: v, luminancia: x, contraste: y, distancia: A, rgb: t, hex: u },
norm: e
};
a.BimCoresCat = ia;
if (typeof module !== "undefined" && module.exports) module.exports = ia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
