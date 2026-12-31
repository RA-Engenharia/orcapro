/*RA:bbecd093b5cb85d32698b2152c89a20d:57aed917bfc1f31c4ac498f43ebbffcd*/
(function (a) {
"use strict";
function b(_) {
if (a[_]) return a[_];
if (typeof require === "function") {
try { var $ = require("./" + _.toLowerCase() + ".js"); if ($) return $; } catch (aa) {}
}
return null;
}
function c() { return b("Util"); }
function d() { return b("Orcamento"); }
function e() {
if (a.Arred) return a.Arred;
if (typeof require === "function") { try { return require("./arredondamento.js"); } catch (_) {} }
return null;
}
function f(_) { var $ = c(); return $ ? $.num(_) : (Number(_) || 0); }
function g(_) { var $ = c(); return $ && $.fmtMoeda ? $.fmtMoeda(_) : ("R$ " + Number(_).toFixed(2)); }
function h(_) { var $ = c(); return ($ && $.fmtNum ? $.fmtNum(_, 2) : Number(_).toFixed(2)) + "%"; }
function i(_) {
var $ = e();
if ($ && $.valor) return $.valor(_, "truncar2");
var aa = Number(_); if (!isFinite(aa)) return 0;
return (aa < 0 ? -1 : 1) * (Math.floor(Math.abs(aa) * 100 + 1e-9) / 100);
}
function j(_) { return String(_ == null ? "" : _).trim(); }
var k = 0.75;
var l = 0.85;
function m(_) { return String((_ && _.tipo) || "").toUpperCase() === "COMPOSICAO"; }
function n(_) {
if (m(_)) return "";
var $ = String((_ && _.categoria) || "").toUpperCase();
return ($ === "MO" || $ === "MAT" || $ === "EQ") ? $ : "";
}
function o(_) { return Math.round(_ * 1e4) / 1e4; }
function p(_) {
var $ = String(_ == null ? "" : _).toUpperCase();
try { $ = $.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (aa) {}
return $.replace(/[^A-Z0-9]/g, "");
}
function q(_) { return Math.max(0.02, Math.abs(_) * 0.005); }
function r(_, $, aa, ba, ca, da) {
var ea = [], fa = 0, ga = 0;
(_ || []).forEach(function (ha) {
if (!ha || typeof ha !== "object") { ea.push(ha); return; }
var ia = JSON.parse(JSON.stringify(ha)), ja = f(ha.coeficiente), ka = f(ha.custoUnitario);
var la = (m(ha) && ba && ba.insumoReal) ? ba.insumoReal(j(ha.codigo), ha.descricao) : null;
if (la && la.porBase && la.cat) {
if (la.cat === aa) ia.custoUnitario = o(ka * $);
if (ba.reclass) ba.reclass[j(ha.codigo)] = la.cat;
} else if (m(ha)) {
var ma = s(ha, ka, $, aa, ba, ca, da);
if (ma != null) ia.custoUnitario = ma;
} else if (n(ha) === aa) ia.custoUnitario = o(ka * $);
if (ia.custoTotal != null) ia.custoTotal = o(ja * f(ia.custoUnitario));
fa += ja * ka; ga += ja * f(ia.custoUnitario);
ea.push(ia);
});
return { lista: ea, antes: fa, depois: ga };
}
function s(_, $, aa, ba, ca, da, ea) {
var fa = j(_.codigo);
if (!ca || !fa) { if (ca) ca.semComp[fa || "(sem código)"] = 1; return null; }
if (da[fa]) { ca.ciclo[fa] = 1; return null; }
if (ca.memoFator !== aa) { ca.memo = {}; ca.memoFator = aa; }
var ga = ca.memo[fa];
if (!ga) {
var ha = null;
try { ha = ca.obter(fa); } catch (na) { ha = null; }
if (!ha || !Array.isArray(ha.insumos) || !ha.insumos.length) { ca.memo[fa] = ga = { sem: true }; }
else {
var ia = {};
da[fa] = 1;
var ja = r(ha.insumos, aa, ba, ca, da, ia);
delete da[fa];
var ka = f(ha.custoUnitario) > 0 ? f(ha.custoUnitario) : ja.antes;
ca.memo[fa] = ga = { soma: ja.antes, delta: ja.antes - ja.depois, sub: ia,
ent: { codigo: fa, descricao: j(ha.descricao), unidade: j(ha.unidade), fonte: j(ha.fonte || _.fonte), custoBase: ka, insumos: ja.lista } };
}
}
if (ga.sem) { ca.semComp[fa] = 1; return null; }
if (Math.abs(ga.soma - $) > q($)) { ca.divergente[fa] = 1; return null; }
var la = ga.delta > 1e-9 ? Math.max(0, Math.min($, ca.arrAux($ - ga.delta))) : $;
Object.keys(ga.sub).forEach(function (na) { ea[na] = JSON.parse(JSON.stringify(ga.sub[na])); });
var ma = JSON.parse(JSON.stringify(ga.ent));
ma.custoUnitario = ga.delta > 1e-9 ? la : ma.custoBase;
ea[fa] = ma;
return la;
}
function t(_, $, aa) {
var ba = 0;
(_ || []).forEach(function (ca) {
if (!ca || typeof ca !== "object") return;
var da = f(ca.custoUnitario);
ba += f(ca.coeficiente) * ((!aa || n(ca) === aa) ? da * $ : da);
});
return ba;
}
function u(_, $) {
if ($.custoMO !== undefined || $.custoMAT !== undefined || $.custoEQ !== undefined) return;
var aa = f(_.custoMO) + f(_.custoMAT) + f(_.custoEQ);
if (!(aa > 0) || Math.abs(aa - f(_.custoUnitario)) <= 0.02) return;
delete _.custoMO; delete _.custoMAT; delete _.custoEQ;
}
function v(_) {
return (_ && Array.isArray(_.insumos) && _.insumos.length) ? JSON.parse(JSON.stringify(_.insumos)) : null;
}
function w(_, $) {
if (!(_ && Array.isArray(_.insumos) && _.insumos.length) || !($ > 0) || $ === 1) return;
_.insumos.forEach(function (aa) {
if (!aa || typeof aa !== "object") return;
aa.custoUnitario = Math.round(f(aa.custoUnitario) * $ * 1e4) / 1e4;
if (aa.custoTotal != null) aa.custoTotal = Math.round(f(aa.coeficiente) * f(aa.custoUnitario) * 1e4) / 1e4;
});
}
function x(_) { return Math.round(_ * 1e8) / 1e8; }
function y(_, $) {
var aa = { mo: 0, ajuste: 0 };
if (!(_ && Array.isArray(_.insumos) && _.insumos.length) || !($ > 0) || $ === 1) return aa;
var ba = _.insumos, ca = false, da = 0;
ba.forEach(function (ka) {
if (!ka || typeof ka !== "object") return;
da += f(ka.coeficiente) * f(ka.custoUnitario);
if (n(ka) === "MO" && f(ka.coeficiente) > 0 && f(ka.custoUnitario) > 0) ca = true;
});
if (!ca) return aa;
var ea = null, fa = -1, ga = 0;
ba.forEach(function (ka) {
if (!ka || typeof ka !== "object") return;
if (n(ka) === "MO" && f(ka.coeficiente) > 0 && f(ka.custoUnitario) > 0) {
ka.coeficiente = x(f(ka.coeficiente) * $);
aa.mo++;
var la = f(ka.coeficiente) * f(ka.custoUnitario);
if (la > fa) { fa = la; ea = ka; }
} else {
ka.custoUnitario = Math.round(f(ka.custoUnitario) * $ * 1e4) / 1e4;
}
ga += f(ka.coeficiente) * f(ka.custoUnitario);
});
var ha = da * $ - ga;
if (ea && Math.abs(ha) > 1e-9) {
var ia = f(ea.coeficiente), ja = x(ia + ha / f(ea.custoUnitario));
if (ja > 0 && Math.abs(ja - ia) <= ia * 0.01) { ea.coeficiente = ja; aa.ajuste = ha; }
}
ba.forEach(function (ka) {
if (ka && typeof ka === "object" && ka.custoTotal != null) ka.custoTotal = Math.round(f(ka.coeficiente) * f(ka.custoUnitario) * 1e4) / 1e4;
});
return aa;
}
var z = ["nome", "cnpj", "inscricaoMunicipal", "endereco", "telefone", "email", "banco", "agencia", "conta",
"socioNome", "socioCargo", "rtNome", "rtCrea", "cidade", "socioRg", "socioCpf"];
var A = 560000, B = 6;
var C = 2000000;
function D(_) {
var $ = 0;
Object.keys(_.por).forEach(function (aa) { var ba = _.por[aa] || {}; $ += String(ba.topo || "").length + String(ba.fundo || "").length + String(ba.pagina || "").length; });
return $;
}
var E = "orcapro:timbrado-certame";
var F = null;
function G(_) { return String(_ == null ? "" : _).replace(/\D+/g, ""); }
function H(_) { _ = j(_); return /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+\/=]+$/.test(_) && _.length <= A ? _ : ""; }
function I(_) {
if (!_ || typeof _ !== "object" || Array.isArray(_)) return null;
var $ = Number(_.topo_cm), aa = Number(_.base_cm), ba = _.livre_ate_cm;
if (!isFinite($) || !isFinite(aa) || $ < 0 || aa < 0 || $ > 15 || aa > 15) return null;
if (ba === null || ba === undefined || ba === "") ba = null;
else { ba = Number(ba); if (!isFinite(ba) || ba < 0 || ba > 21) return null; }
return { topo_cm: Math.round($ * 100) / 100, base_cm: Math.round(aa * 100) / 100, livre_ate_cm: ba === null ? null : Math.round(ba * 100) / 100 };
}
function J() {
if (F) return F;
var _ = { ordem: [], por: {} };
try {
var $ = (typeof localStorage !== "undefined") ? localStorage.getItem(E) : null;
var aa = $ ? JSON.parse($) : null;
if (aa && Array.isArray(aa.ordem) && aa.por && typeof aa.por === "object") _ = aa;
} catch (ba) {}
F = _;
return _;
}
function K(_) {
F = _;
try { if (typeof localStorage !== "undefined") { localStorage.setItem(E, JSON.stringify(_)); return true; } } catch ($) {}
return false;
}
var L = 99;
var M = 20000;
function N(_, $) {
var aa = (_ && _.bdi) ? f(_.bdi.percentual) : 0;
var ba = (_ && _.bdiDiferenciado) ? f(_.bdiDiferenciado.percentual) : 0;
if (!($ && $.bdiDiferenciado === true && ba > 0)) return aa;
var ca = d().garantirConfig(_);
return ca.bdiIncidencia === "final" ? aa : ba;
}
function O(_, $, aa) {
var ba = $ && $.bdiDiferenciado === true && _ && _.bdiDiferenciado && f(_.bdiDiferenciado.percentual) > 0
&& d().garantirConfig(_).bdiIncidencia !== "final";
if (ba) {
if (aa && aa.bdiRefDif != null && f(aa.bdiRefDif) > 0) return f(aa.bdiRefDif);
return N(_, $);
}
return f(aa.bdiRef);
}
function P(_) { return Math.round(Number(_) * 100); }
function Q(_) { return Math.round(_) / 100; }
function R(_, $, aa) {
var ba = _.a, ca = ba.unitario(aa, _.modo), da = ba.unitario(aa * _.f, _.modo);
var ea = _.exato ? ca * _.f : da;
return { c: aa, pu: ea, total: ba.valor($ * ea, _.modo) };
}
function S(_, $) {
if (!($ > 0)) return null;
var aa = Math.round(($ + (_.trunca ? 0.005 : 0)) / _.f * 1e4) / 1e4, ba, ca, da;
for (ba = 0; ba <= 400; ba++) {
for (ca = 0; ca < 2; ca++) {
da = Math.round((aa + (ca ? -ba : ba) * 1e-4) * 1e4) / 1e4;
if (da > 0 && P(_.a.unitario(da * _.f, _.modo)) === P($)) return da;
}
}
return null;
}
function T(_, $) {
if ($ == null || $ === _.f) return _;
return { a: _.a, modo: _.modo, exato: _.exato, f: $, trunca: _.trunca };
}
function U(_, $, aa) {
var ba, ca;
_ = T(_, $.f);
if (!_.exato) {
var da = Q(P(_.a.unitario($.pu0 * aa, _.modo)));
if (!(da > 0)) da = 0.01;
ca = S(_, da);
if (ca === null) return null;
ba = R(_, $.q, ca);
} else {
var ea = $.pu0 * aa, fa = P(_.a.valor($.q * ea, _.modo)), ga = Math.round(ea / _.f * 100) / 100, ha = null, ia, ja, ka, la;
for (ia = -2; ia <= 2; ia++) {
ja = Math.round((ga + ia * 0.01) * 100) / 100;
if (!(ja > 0)) continue;
ka = R(_, $.q, ja); la = Math.abs(P(ka.total) - fa);
if (!ha || la < ha.d) ha = { s: ka, d: la };
}
if (!ha) return null;
ba = ha.s;
}
return { etapaId: $.etapaId, itemId: $.itemId, numero: $.numero, q: $.q, opcional: $.opcional, ref: $.ref, custo: $.custo, pu0: $.pu0, total0: $.total0, f: $.f,
c: ba.c, pu: ba.pu, total: ba.total, totalFator: ba.total, mexeu: 0 };
}
function V(_) {
var $ = 0, aa;
for (aa = 0; aa < _.length; aa++) if (!_[aa].opcional) $ += P(_[aa].total);
return $;
}
function W(_, $, aa) {
var ba, ca, da, ea, fa;
_ = T(_, $.f);
for (ba = 1; ba <= 5; ba++) {
if (_.exato) ca = Q(P($.c) + aa * ba);
else {
da = Q(P($.pu) + aa * ba);
if (!(da > 0)) return null;
ca = S(_, da);
if (ca === null) return null;
}
if (!(ca > 0)) return null;
ea = R(_, $.q, ca);
fa = P(ea.total) - P($.total);
if (fa * aa > 0) return { c: ca, pu: ea.pu, total: ea.total, d: fa };
}
return null;
}
function X(_, $, aa) {
if (Math.abs(P($.total) - P(_.totalFator)) > L) return false;
if (aa > 0 && _.ref !== null && $.pu > _.ref + 0.005) return false;
if (aa < 0 && _.custo !== null && $.pu < _.custo - 0.005 && _.pu >= _.custo - 0.005) return false;
return true;
}
function Y(_, $, aa) {
var ba = {}, ca = [], da = [], ea, fa;
function ga(qa, ra) {
var sa = qa + "|" + ra;
if (!(sa in ba)) { var ta = W(_, $[qa], ra); ba[sa] = (ta && X($[qa], ta, ra)) ? ta : null; }
return ba[sa];
}
function ha(qa, ra) { return (ra.d > qa.d || (ra.d === qa.d && (ra.t > qa.t || (ra.t === qa.t && ra.i < qa.i)))) ? ra : qa; }
function ia(qa, ra) { return (ra.d < qa.d || (ra.d === qa.d && (ra.t > qa.t || (ra.t === qa.t && ra.i < qa.i)))) ? ra : qa; }
for (fa = 0; fa < $.length; fa++) if (!$[fa].opcional) da.push(fa);
for (ea = 0; ea < M; ea++) {
var ja = aa - V($), ka = [], la = null, ma, na;
if (ja === 0) break;
if (ja > 0) {
for (ma = 0; ma < da.length; ma++) { na = ga(da[ma], 1); if (na && na.d <= ja) ka.push({ d: na.d, t: P($[da[ma]].total), i: da[ma], m: na }); }
if (!ka.length) break;
la = ka.reduce(ha);
} else {
for (ma = 0; ma < da.length; ma++) { na = ga(da[ma], -1); if (na) ka.push({ d: -na.d, t: P($[da[ma]].total), i: da[ma], m: na }); }
if (!ka.length) break;
var oa = ka.filter(function (qa) { return qa.d >= -ja; });
la = oa.length ? oa.reduce(ia) : ka.reduce(ha);
}
var pa = $[la.i];
pa.c = la.m.c; pa.pu = la.m.pu; pa.total = la.m.total; pa.mexeu++;
ca.push({ numero: pa.numero, centavos: la.m.d });
delete ba[la.i + "|1"]; delete ba[la.i + "|-1"];
}
return ca;
}
var Z = {
LIM_INEXEQUIVEL: k,
LIM_GARANTIA: l,
cfg: function (_) {
return (_ && _.config && _.config.licitacao && typeof _.config.licitacao === "object") ? _.config.licitacao : null;
},
ativo: function (_) { var $ = this.cfg(_); return !!($ && $.ativo); },
temPacote: function (_) { var $ = this.cfg(_); return !!($ && $.certamepro); },
temLicitante: function (_) {
var $ = _ && _.config ? this.cfg(_) : _;
return !!($ && $.licitante && typeof $.licitante === "object" && ($.licitante.semIdentificacao === true || z.some(function (aa) { return j($.licitante[aa]); })));
},
guardarTimbrado: function (_, $, aa, ba, ca, da) {
var ea = G(_), fa = { topo: false, fundo: false, pagina: false, recusadas: 0, guardou: true, descartados: 0 };
var ga = H($), ha = H(aa), ia = H(ba), ja = I(ca);
if (j($) && !ga) fa.recusadas++;
if (j(aa) && !ha) fa.recusadas++;
if (j(ba) && !ia) fa.recusadas++;
if (ia && !ja) { ia = ""; fa.recusadas++; }
if (!ea) { fa.guardou = !(ga || ha || ia); return fa; }
var ka = J(), la = ka.por[ea] || { topo: "", fundo: "" };
var ma = da === true ? { topo: true, fundo: true, pagina: true } : ((da && typeof da === "object") ? da : null);
var na = false;
if (ma) {
if (ma.topo) { la.topo = ga; na = true; }
if (ma.fundo) { la.fundo = ha; na = true; }
if (ma.pagina) { la.pagina = ia; if (ia) la.margens = ja; else delete la.margens; na = true; }
}
if (ga && !(ma && ma.topo)) la.topo = ga;
if (ha && !(ma && ma.fundo)) la.fundo = ha;
if (ia && !(ma && ma.pagina)) { la.pagina = ia; la.margens = ja; }
if (!la.topo && !la.fundo && !la.pagina && (na || ka.por[ea])) {
delete ka.por[ea]; ka.ordem = ka.ordem.filter(function (oa) { return oa !== ea; });
fa.guardou = K(ka);
return fa;
}
fa.topo = !!la.topo; fa.fundo = !!la.fundo; fa.pagina = !!la.pagina;
if (!(ga || ha || ia || na)) return fa;
ka.por[ea] = la;
ka.ordem = ka.ordem.filter(function (oa) { return oa !== ea; }); ka.ordem.push(ea);
while ((ka.ordem.length > B || D(ka) > C) && ka.ordem.length > 1) { delete ka.por[ka.ordem.shift()]; fa.descartados++; }
fa.guardou = K(ka);
while (!fa.guardou && ka.ordem.length > 1) { delete ka.por[ka.ordem.shift()]; fa.descartados++; fa.guardou = K(ka); }
return fa;
},
timbradoDe: function (_) {
var $ = G(_);
if (!$) return { topo: "", fundo: "", pagina: "", margens: null };
var aa = J().por[$] || {};
var ba = H(aa.pagina), ca = ba ? I(aa.margens) : null;
return { topo: j(aa.topo), fundo: j(aa.fundo), pagina: ca ? ba : "", margens: ca };
},
_timbradoLimpar: function () { F = null; try { if (typeof localStorage !== "undefined") localStorage.removeItem(E); } catch (_) {} },
descricoesOficiais: function (_, $, aa) {
if (!_ || typeof $ !== "function") return 0;
var ba = j(aa || "SEINFRA").toUpperCase(), ca = 0;
function da(ea, fa) {
if (!ea || !fa) return 0;
if (ea === fa) return 1;
var ga = ea.length, ha = fa.length, ia = new Array(ha + 1).fill(0), ja;
for (var ka = 1; ka <= ga; ka++) {
ja = new Array(ha + 1).fill(0);
for (var la = 1; la <= ha; la++) ja[la] = ea[ka - 1] === fa[la - 1] ? ia[la - 1] + 1 : Math.max(ia[la], ja[la - 1]);
ia = ja;
}
return 2 * ia[ha] / (ga + ha);
}
(_.etapas || []).forEach(function (ea) {
((ea && ea.itens) || []).forEach(function (fa) {
if (!fa || j(fa.baseFonte || fa.origem).toUpperCase() !== ba) return;
var ga = j(fa.codigo).toUpperCase(), ha = null;
if (!ga) return;
try { ha = $(ga); } catch (la) { ha = null; }
var ia = j(ha && (ha.descricao || ha.desc));
if (!ia || j(fa.descricao) === ia) return;
var ja = p(fa.descricao), ka = p(ia);
if (ja.length < 6 || da(ja, ka) < 0.8) return;
if (!fa.descricaoOrgaoLida) fa.descricaoOrgaoLida = j(fa.descricao);
fa.descricao = ia; ca++;
});
});
return ca;
},
vocabulario: function (_) {
var $ = {}, aa = {};
(_ || []).forEach(function (ba) {
(String(ba || "").toUpperCase().match(/[A-ZÀ-Ü]+/g) || []).forEach(function (ca) {
var da = p(ca); if (!da) return;
$[da] = $[da] || {}; $[da][ca] = ($[da][ca] || 0) + 1;
});
});
Object.keys($).forEach(function (ba) {
var ca = $[ba], da = null;
Object.keys(ca).forEach(function (ea) { if (!da || ca[ea] > ca[da] || (ca[ea] === ca[da] && ea.length > da.length)) da = ea; });
if (ba.length <= 2 && !/^(A|E|O|AS|OS|DA|DE|DO|EM|NA|NO|AO|OU)$/.test(ba)) return;
aa[ba] = { forma: da, n: Object.keys(ca).reduce(function (ea, fa) { return ea + ca[fa]; }, 0) };
});
"ABERTO ACABAMENTO ACESSIBILIDADE ACRÍLICA ACRÍLICO ADESIVA ADITIVO ADMINISTRATIVO ADMINISTRAÇÃO ADQUIRIDA ADQUIRIDO ADVERTÊNCIA AJUDANTE ALERTA ALTURA ALVENARIA AMPLIAÇÃO ANTICHAMA ANTICORROSIVO APARENTE APLICADA APLICAÇÃO APROXIMADO AREIA ARGAMASSA ARMADO ARRIMO ASFALTO ASSENTADO ASSENTAMENTO ATERRAMENTO ATÉ AUXÍLIO AVENIDA AÇO BANQUETA BANQUETAS BARRAMENTO BARREIRAS BASCULANTE BATATAIS BRAÇO BRILHANTE CABEÇA CABO CAIAÇÃO CAL CALCETEIRO CALÇADA CALÇADAS CAMINHONETE CAMINHÃO CAMPO CANTEIRAS CANTEIRO CANTEIROS CAPACIDADE CARBONO CARGA CARPINTEIRO CARREGADEIRA CARROCERIA CATEGORIA CAVA CAVALO CENTRAL CERÂMICO CHAPA CHAVE CIMENTO CIRCULAR COBERTURA COM COMANDO COMPACTADOR COMPENSADA COMPLEMENTARES COMPOSIÇÃO COMPOSIÇÕES COMPRESSOR COMPRESSÃO COMUM COMUNICAÇÃO CONCRETO CONFECÇÃO CONSTANTE CONSTRUÇÃO CONTENÇÃO CONTROLE CORRUGADO CORTADORA DAS DEMOLIÇÃO DEMOLIÇÕES DEMÃOS DESEMPOLADO DESEMPOLAMENTO DESMATAMENTO DESMOBILIZAÇÃO DIRECIONAL DISCOS DISJUNTOR DISTRIBUIÇÃO DIVERSAS DIVERSOS DOS DRENAGEM DUAS DUTO EDUCAÇÃO EIXOS ELETRICISTA ELETRODO ELETRODUTO ELEVADA ELEVADAS ELÉTRICA ELÉTRICO ENCARGOS ENCARREGADO ENERGIA ENFERMIDADE ENGENHEIRO ENSAIOS ENTERRADA ENTULHO EQUIPAMENTO EQUIPAMENTOS ESCAVAÇÃO ESGOTO ESMALTE ESQUADRIAS ESTABILIZAÇÃO ESTRUTURA ESTRUTURAL ESTRUTURAS EXECUÇÃO EXPURGO EXTERNAS FAIXA FAIXAS FERRO FERROSOS FINAL FIO FITA FLEXÍVEL FORMA FORNECEDOR FORNECIMENTO FOTOELÉTRICO FRETE FRIO FUNDAÇÃO FUNDAÇÕES FUNDO FURADO GALVANIZADA GALVANIZADO GASOLINA GERAL GRADE GRAMA GRANULOMÉTRICA GROSSA GUINDASTE GUINDAUTO HASTE HIDRATADA HIDROSSANITÁRIA HIDRÁULICA HIDRÁULICO HIDRÓFUGO IGUAL ILUMINAÇÃO INDENIZADAS INDENIZADO INDENIZAÇÃO INFRAESTRUTURA INSTALAÇÃO INSTALAÇÕES INTERTRAVADA INTERTRAVADO ISOLANTE JARDIM JARDINEIRO JARDINS JAZIDA JÚNIOR KOMBI LANÇAMENTO LASTRO LATERAIS LATERAL LED LEI LIMPEZA LOCAL LOMBO LONA LUMINÁRIA MADEIRA MANUAL MANUTENÇÃO MARCADOR MARTELETE MASSA MATERIAIS MATERIAL MATERNIDADE MECANIZADA MECÂNICO MEIO MENOR MESTRE METAIS MICROESFERA MISTA MISTURA MOBILIZAÇÃO MOBILIÁRIO MOLDADO MONOPOLAR MOTONIVELADORA MOTOR MOVIMENTAÇÃO MUDA MURO MÁXIMA MÉDIA NAS NIVELADOR NIVELADORA NOMINAL NOS NÃO OBRA OBRAS ORNAMENTAL PADRÃO PAISAGISMO PALMEIRA PARA PARALELEPÍPEDO PAREDE PAREDES PASSEIO PASSEIOS PATERNIDADE PAVIMENTAÇÃO PAVIMENTO PEAD PEDESTRE PEDESTRES PEDRA PEDREIRA PEDREIRO PENEIRADA PERFURADA PESO PINTOR PINTURA PISO PISOS PLACA PLACAS PLANA PLANTIO PLUVIAIS PLÁSTICA PNEUMÁTICO PNEUS PODOTÁTIL POLIDO PONTALETE PORTLAND POSTE POSTO PRANCHA PRAÇA PREGO PRELIMINAR PRELIMINARES PREPARO PRETA PRETO PROJETO PROJETOS PVC PÚBLICA QUADRO RAMPA REFLETIVA REFORMA REGULARIZAÇÃO REINCIDÊNCIA REJUNTAMENTO RELÉ RESCISÃO RESINA RESINADA RESISTÊNCIA RETIRADA RETIRADAS REVERSÍVEL REVESTIDO REVESTIMENTO REVESTIMENTOS REVITALIZAÇÃO RUA SAVEIRO SECA SEGURANÇA SELADOR SEM SERRALHEIRO SERVENTE SERVIÇO SERVIÇOS SIMPLES SINALIZAÇÃO SINTÉTICO SISTEMA SOBRE SOLDADOR SOLO STANDARD SUBSTITUIÇÃO SUPERCAL SUPERESTRUTURA SUPERFÍCIE TANQUE TECNOLÓGICO TEMPOS TEODOLITO TERRA TERRAPLENAGEM TEXTURA TIJOLINHO TIJOLO TINTA TIPO TOPOGRÁFICO TOPÓGRAFO TOSCA TRANSPORTE TRATOR TRAÇO TRIFÁSICO TRÂNSITO URBANAS URBANIZADA URBANIZAÇÃO URBANO USINADA UTILITÁRIO VALA VEGETAL VEÍCULO VIAS VIBRATÓRIA VIDRO VISUAL VIÁRIA VIÁRIO ÁGUA ÁGUAS ÁREA SUBLEITO VIÁRIO VIÁRIA VIÁRIOS URBANA URBANO MEIO-FIO".split(" ").forEach(function (ba) { var ca = p(ba); if (ca && !aa[ca]) aa[ca] = { forma: ba, n: 5 }; });
["DA", "DE", "DO", "DAS", "DOS", "EM", "NA", "NO", "E", "A", "O", "COM", "PARA", "SEM", "AO"].forEach(function (ba) { if (!aa[ba]) aa[ba] = { forma: ba, n: 1000 }; });
return aa;
},
corrigirTexto: function (_, $) {
_ = String(_ == null ? "" : _);
if (!$ || !_ || _ !== _.toUpperCase()) return _;
function aa(da) { var ea = p(da); return !ea || /\d/.test(da) || !!$[ea]; }
function ba(da) {
var ea = da.length, fa = new Array(ea + 1); fa[0] = { c: 0, w: [] };
for (var ga = 0; ga < ea; ga++) {
if (!fa[ga]) continue;
for (var ha = ga + 1; ha <= Math.min(ea, ga + 24); ha++) {
var ia = $[da.slice(ga, ha)]; if (!ia) continue;
var ja = fa[ga].c + 1 + (ha - ga <= 2 ? 0.6 : 0) - Math.min(0.3, Math.log(ia.n + 1) / 40);
if (!fa[ha] || ja < fa[ha].c) fa[ha] = { c: ja, w: fa[ga].w.concat([ia.forma]) };
}
}
return fa[ea] ? fa[ea].w : null;
}
function ca(da) {
if (da.length <= 2 || /[À-Ü]/.test(da)) return da;
if (/^(CERA|REVOLVER|SECRETARIA|ESTA|ESTAO|SERIA|PUBLICO|PRATICA|PRATICO|DUVIDA|CAMARA|MEDICO|SABIA|VARIA|VARIO|INICIO|CRITICA|ARVORES?)$/.test(da)) return da;
var ea = $[p(da)];
return ea && /[À-Ü]/.test(ea.forma) && p(ea.forma) === p(da) ? ea.forma : da;
}
return _.replace(/[A-ZÀ-Ü]+(?: +[A-ZÀ-Ü]+)*/g, function (da) {
var ea = da.split(/( +)/), fa = [], ga, ha;
for (ga = 0; ga < ea.length; ga += 2) fa.push(ga);
var ia = {};
for (var ja = 0; ja < fa.length; ja++) {
var ka = ea[fa[ja]];
if (ia[ja] || aa(ka) || p(ka).length < 4) continue;
var la = [[0, 0], [-1, 0], [0, 1], [-1, 1], [-2, 0], [0, 2], [-2, 1], [-1, 2], [-2, 2]], ma = null;
for (ha = 0; ha < la.length && !ma; ha++) {
var na = ja + la[ha][0], oa = ja + la[ha][1];
if (na < 0 || oa >= fa.length) continue;
var pa = true; for (ga = na; ga <= oa; ga++) if (ia[ga]) pa = false;
if (!pa) continue;
var qa = ""; for (ga = na; ga <= oa; ga++) qa += p(ea[fa[ga]]);
var ra = ba(qa);
if (ra) ma = { de: na, ate: oa, seg: ra };
}
if (!ma) continue;
var sa = ma.seg, ta = ma.de > 0 ? ea[fa[ma.de - 1]] : null;
for (var ua = 0; ua < sa.length - 1; ua++) if (/^(O|A|OS|AS)$/.test(sa[ua]) && (ua > 0 || ta)) sa[ua] = "D" + sa[ua];
ea[fa[ma.de]] = sa.join(" ");
for (ga = ma.de + 1; ga <= ma.ate; ga++) { ea[fa[ga]] = ""; ea[fa[ga] - 1] = ""; }
for (ga = ma.de; ga <= ma.ate; ga++) ia[ga] = true;
}
for (ja = 0; ja < fa.length; ja++) if (!ia[ja]) ea[fa[ja]] = ca(ea[fa[ja]]);
return ea.join("");
});
},
corrigirEscrita: function (_, $) {
if (!_ || !$ || !this.cfg(_)) return 0;
var aa = this, ba = 0;
(_.etapas || []).forEach(function (ca) {
if (!ca) return;
var da = j(ca.nome); var ea = aa.corrigirTexto(da, $);
if (ea && ea !== da) { if (!ca.nomeOrgaoLido) ca.nomeOrgaoLido = da; ca.nome = ea; ba++; }
(ca.itens || []).forEach(function (fa) {
if (!fa || !fa.travadoOrgao) return;
var ga = j(fa.descricao), ha = aa.corrigirTexto(ga, $);
if (ha && ha !== ga) { if (!fa.descricaoOrgaoLida) fa.descricaoOrgaoLida = ga; fa.descricao = ha; ba++; }
});
});
return ba;
},
aplicarPacote: function (_, $) {
if (!_ || !$ || typeof $ !== "object") return null;
_.config = (_.config && typeof _.config === "object") ? _.config : {};
var aa = (_.config.licitacao && typeof _.config.licitacao === "object") ? _.config.licitacao : {};
_.config.licitacao = aa;
aa.ativo = true;
aa.certamepro = true;
aa.certame = j($.certame);
aa.pncp = j($.numero_controle_pncp);
if (j($.numero_edital) && !j(aa.numero_edital)) aa.numero_edital = j($.numero_edital);
if ($.processo !== undefined && aa.processo_adm === undefined) aa.processo_adm = j($.processo);
var ba = ($.orgao && typeof $.orgao === "object") ? $.orgao : {};
aa.orgao = { nome: j(ba.nome), cnpj: j(ba.cnpj) };
aa.criterio = j($.criterio_julgamento);
aa.valorEstimado = f($.valor_estimado) > 0 ? f($.valor_estimado) : 0;
aa.bdiRef = ($.bdi_referencia_pct != null && isFinite(Number($.bdi_referencia_pct))) ? Number($.bdi_referencia_pct) : null;
aa.dataBase = j($.data_base);
aa.precosIncluemBdi = $.precos_incluem_bdi === true;
aa.devolverPara = j($.devolver_para);
var ca = $.bdi_diferenciado;
if (ca && typeof ca === "object" && !Array.isArray(ca) && f(ca.percentual) > 0 && f(ca.percentual) < 100) {
_.bdiDiferenciado = { percentual: f(ca.percentual) };
if (ca.params && typeof ca.params === "object" && !Array.isArray(ca.params)) {
try { _.bdiDiferenciado.params = JSON.parse(JSON.stringify(ca.params)); } catch (Ca) {}
}
}
if ($.ultimo_lance != null && f($.ultimo_lance) > 0) aa.ultimoLance = f($.ultimo_lance);
aa.urlCertame = /^https?:\/\//i.test(j($.url_certame)) ? j($.url_certame) : "";
aa.urlArquivo = /^https?:\/\//i.test(j($.url_arquivo)) ? j($.url_arquivo) : "";
aa.avisosPacote = (Array.isArray($.avisos) ? $.avisos : []).map(function (Ca) { return j(Ca); }).filter(function (Ca) { return !!Ca; }).slice(0, 10);
if ($.obra_engenharia === true || $.obra_engenharia === false) {
aa.obra = $.obra_engenharia; aa.obraInformada = true;
} else if (!aa.obraInformada) {
aa.obra = false; aa.obraInformada = false;
}
var da = {}, ea = {}, fa = {}, ga = 0;
var ha = Array.isArray($.itens_referencia) ? $.itens_referencia : [];
var ia = function (Ca) { var Da = f(Ca.preco_unitario_bdi); return Da > 0 ? Da : null; };
ha.forEach(function (Ca) {
if (!Ca || typeof Ca !== "object") return;
var Da = f(Ca.preco_unitario);
if (!(Da > 0)) return;
var Ea = { numero: j(Ca.numero), codigo: j(Ca.codigo), fonte: j(Ca.fonte), preco: Da, precoBdi: ia(Ca) };
if (Ea.numero) { da[Ea.numero] = Ea; ga++; }
if (Ea.codigo) fa[Ea.codigo] = (fa[Ea.codigo] || 0) + 1;
});
ha.forEach(function (Ca) {
if (!Ca || typeof Ca !== "object") return;
var Da = j(Ca.codigo), Ea = f(Ca.preco_unitario);
if (Da && Ea > 0 && fa[Da] === 1) ea[Da] = { numero: j(Ca.numero), codigo: Da, fonte: j(Ca.fonte), preco: Ea, precoBdi: ia(Ca) };
});
if ($.leitura && typeof $.leitura === "object" && !Array.isArray($.leitura)) {
try { aa.leitura = JSON.parse(JSON.stringify($.leitura)); } catch (Ca) {}
}
if ($.orcamento_automatico === true || $.orcamento_automatico === false) aa.orcamentoAutomatico = $.orcamento_automatico;
if (j($.preset)) aa.presetPacote = j($.preset);
if (j($.regime_execucao)) aa.regimeExecucao = j($.regime_execucao);
if (j($.arredondamento)) aa.arredondamentoPacote = j($.arredondamento);
if ($.licitante && typeof $.licitante === "object" && !Array.isArray($.licitante)) {
var ja = {}, ka = false;
z.forEach(function (Ca) { var Da = j($.licitante[Ca]); ja[Ca] = Da; if (Da) ka = true; });
if ($.licitante.semIdentificacao === true && !ka) {
ja.semIdentificacao = true;
aa.licitante = ja;
aa.licitanteTimbrado = null;
} else if (ka) {
if ($.licitante.semIdentificacao === true) ja.semIdentificacao = true;
aa.licitante = ja;
var la = function (Ca) { return Object.prototype.hasOwnProperty.call($.licitante, Ca); };
var ma = { topo: la("timbradoTopo"), fundo: la("timbradoFundo"), pagina: la("timbradoPagina") };
var na = this.guardarTimbrado(ja.cnpj, $.licitante.timbradoTopo, $.licitante.timbradoFundo, $.licitante.timbradoPagina, $.licitante.timbradoMargens, ma);
aa.licitanteTimbrado = na;
}
}
if (Object.prototype.hasOwnProperty.call($, "carta_do_edital")) {
var oa = $.carta_do_edital;
if (oa && typeof oa === "object" && !Array.isArray(oa) && j(oa.nome)) {
var pa = Number(oa.pagina);
aa.cartaDoEdital = { nome: j(oa.nome).slice(0, 200), pagina: (isFinite(pa) && pa > 0) ? Math.floor(pa) : null };
} else delete aa.cartaDoEdital;
}
var qa = Number($.prazo_execucao_dias);
if (isFinite(qa) && Math.floor(qa) === qa && qa >= 1 && qa <= 3650) aa.prazoExecucaoDias = qa;
if (j($.objeto)) aa.objeto = j($.objeto).slice(0, 2000);
var ra = Number($.validade_dias);
if (isFinite(ra) && Math.floor(ra) === ra && ra >= 1 && ra <= 3650) aa.validadeDiasEdital = ra;
if (j($.validade_inicio)) aa.validadeInicio = j($.validade_inicio).slice(0, 200);
var sa = $.encargos_totais;
if (!(sa && typeof sa === "object" && !Array.isArray(sa)) && $.leitura && typeof $.leitura === "object") sa = $.leitura.encargos_totais;
if (sa && typeof sa === "object" && !Array.isArray(sa)) {
var ta = Number(sa.horista), ua = Number(sa.mensalista);
if (isFinite(ta) && isFinite(ua) && ta > 0 && ua > 0) {
var va = j(sa.regime);
if (!va) va = sa.desonerado === true ? "desonerado" : (sa.desonerado === false ? "nao_desonerado" : "");
aa.encargosTotais = { horista: ta, mensalista: ua, regime: va, fonte: j(sa.fonte) };
var wa = j(sa.uf).toUpperCase();
if (/^[A-Z]{2}$/.test(wa)) aa.encargosTotais.uf = wa;
}
}
if (Array.isArray($.licitante_pendencias)) {
aa.licitantePendencias = $.licitante_pendencias.slice(0, 30).map(function (Ca) {
if (typeof Ca === "string") return { campo: "", texto: j(Ca).slice(0, 300), link: "" };
Ca = (Ca && typeof Ca === "object") ? Ca : {};
var Da = j(Ca.link);
return { campo: j(Ca.campo).slice(0, 80), texto: j(Ca.texto).slice(0, 300), link: /^https?:\/\//i.test(Da) ? Da.slice(0, 500) : "" };
}).filter(function (Ca) { return !!(Ca.campo || Ca.texto); });
}
aa.refs = { n: da, c: ea };
aa.nRefs = ga || Object.keys(ea).length;
aa.travaLiberada = false;
if (Array.isArray($.bases_exigidas)) {
var fa = { proprias: 0 };
aa.basesExigidas = this.lerBasesExigidas($.bases_exigidas, fa);
aa.basesProprias = fa.proprias;
aa.basesExigidasIgnoradas = $.bases_exigidas.length - aa.basesExigidas.length - fa.proprias;
}
var xa = 0;
var ya = ($.leitura && $.leitura.tabelas && typeof $.leitura.tabelas === "object") ? $.leitura.tabelas : {};
var za = "";
try { za = JSON.stringify(($.leitura && ($.leitura.cabecalho || $.leitura.desonerado)) || ""); } catch (Ca) { za = ""; }
var Aa = !!j(ya.seinfra) || /SEINFRA/i.test(za)
|| (aa.basesExigidas || []).some(function (Ca) { return /SEINFRA/i.test(j(Ca && Ca.fonte)); });
(_.etapas || []).forEach(function (Ca) {
((Ca && Ca.itens) || []).forEach(function (Da) {
if (!Da || j(Da.baseFonte)) return;
var Ea = j(Da.origem).toUpperCase(), Fa = j(Da.fonte).toUpperCase();
var Ga = /SEINFRA/.test(Fa) || /SEINFRA/.test(Ea);
if ((Aa || Ga) && /^C\d{4}$/.test(j(Da.codigo).toUpperCase()) && !/SINAPI/.test(Ea)) {
Da.baseFonte = "SEINFRA"; Da.origem = "SEINFRA";
}
});
});
(_.etapas || []).forEach(function (Ca) {
((Ca && Ca.itens) || []).forEach(function (Da) {
if (!Da) return;
Da.travadoOrgao = true; xa++;
if (!Da.orgao) Da.orgao = { custo: f(Da.custoUnitario), mo: Da.custoMO != null ? f(Da.custoMO) : null, mat: Da.custoMAT != null ? f(Da.custoMAT) : null,
eq: Da.custoEQ != null ? f(Da.custoEQ) : null, codigo: j(Da.codigo), origem: Da.origem, baseFonte: Da.baseFonte };
});
});
aa.nTravados = xa;
if (Array.isArray($.itens_identificados)) {
var Ba = this.aplicarItensIdentificados(_, $.itens_identificados);
aa.itensIdentificados = { recebidos: $.itens_identificados.length, novos: Ba.novos, mantidos: Ba.mantidos, ignorados: Ba.ignorados };
}
this.prepararPeloEdital(_, aa);
return aa;
},
prepararPeloEdital: function (_, $) {
if (!_ || !$) return [];
var aa = [], ba = ($.leitura && typeof $.leitura === "object") ? $.leitura : {};
var ca = Array.isArray($.basesExigidas) ? $.basesExigidas : [];
var da = "AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO".split(" ");
if (!j(_.uf)) {
var ea = j(_.obra && _.obra.local).toUpperCase(), fa = /(?:^|[^A-Z])([A-Z]{2})\s*$/.exec(ea), ga = "", ha = "";
if (fa && da.indexOf(fa[1]) >= 0) { ga = fa[1]; ha = "local da obra (" + j(_.obra.local) + ")"; }
if (!ga) {
var ia = []; ca.forEach(function (na) { var oa = j(na && na.uf).toUpperCase(); if (oa && ia.indexOf(oa) < 0) ia.push(oa); });
if (ia.length === 1) { ga = ia[0]; ha = "base exigida no edital"; }
}
if (ga) { _.uf = ga; aa.push({ campo: "UF", valor: ga, de: ha }); }
}
if (_.desonerado !== true && _.desonerado !== false) {
var ja = null, ka = "";
if (ba.encargos && (ba.encargos.desonerado === true || ba.encargos.desonerado === false)) { ja = ba.encargos.desonerado; ka = "tabela de encargos do orgao"; }
else if (ba.tabelas && (ba.tabelas.desonerado === true || ba.tabelas.desonerado === false)) { ja = ba.tabelas.desonerado; ka = "tabelas do projeto"; }
else {
var la = []; ca.forEach(function (na) { var oa = j(na && na.regime) || "?"; if (la.indexOf(oa) < 0) la.push(oa); });
if (la.length === 1 && la[0] !== "?") { ja = la[0] === "desonerado"; ka = "base exigida no edital"; }
}
if (ja !== null) { _.desonerado = ja; aa.push({ campo: "regime", valor: ja ? "desonerado" : "nao desonerado", de: ka }); }
}
if (!j(_.competenciaSinapi)) {
var ma = []; ca.forEach(function (na) { if (na && /SINAPI/.test(j(na.catId)) && j(na.competencia) && ma.indexOf(j(na.competencia)) < 0) ma.push(j(na.competencia)); });
if (ma.length === 1) { _.competenciaSinapi = ma[0]; aa.push({ campo: "competencia SINAPI", valor: ma[0], de: "base exigida no edital" }); }
}
if ($.prazoExecucaoDias && _.comercial && !j(_.comercial.prazoExecucao)) {
_.comercial.prazoExecucao = $.prazoExecucaoDias + " dias"; aa.push({ campo: "prazo de execucao", valor: _.comercial.prazoExecucao, de: "edital" });
}
$.preparoAuto = aa;
return aa;
},
NOME_ETAPA_IDENTIFICADOS: "Itens identificados no edital (fora da planilha do órgão)",
ID_ETAPA_IDENTIFICADOS: "eta-ident-edital",
ehEtapaIdentificados: function (_) { return !!(_ && (_.identificadosEdital === true || _.id === this.ID_ETAPA_IDENTIFICADOS)); },
ehVaga: function (_) { return !!(_ && _.vaga === true); },
vagas: function (_) {
var $ = [];
((_ && _.etapas) || []).forEach(function (aa, ba) {
((aa && aa.itens) || []).forEach(function (ca, da) {
if (ca && ca.vaga === true) $.push({ etapaId: aa.id, itemId: ca.id, numero: j(ca.numeroOrigem) || (typeof Orcamento !== "undefined" ? Orcamento.itemNumero(ba, da) : "") || j(ca.descricao).slice(0, 40), motivo: j(ca.vagaMotivo) });
});
});
return $;
},
textoVagas: function (_) {
var $ = _.length, aa = _.slice(0, 12).map(function (ba) { return ba.numero; }).join(", ") + ($ > 12 ? " e mais " + ($ - 12) : "");
return $ + " item(ns) do órgão ainda não preenchidos: " + aa;
},
linkVagaPdf: function (_, $) {
var aa = $ && $.vagaPdf, ba = this.cfg(_);
if (!aa || !j(aa.caminho) || !ba || !/^https?:\/\//i.test(j(ba.urlArquivo))) return "";
var ca = parseInt(aa.pagina, 10);
return j(ba.urlArquivo) + encodeURIComponent(j(aa.caminho)) + (ca > 0 ? "#page=" + ca : "");
},
ehItemAComporIdentificado: function (_) { return !!(_ && _.identificadoEdital && _.aCompor === true); },
_memoriaIdentificado: function (_) {
var $ = (_.origem && typeof _.origem === "object") ? _.origem : {};
var aa = j(_.tipo) === "divergencia_quantidade" ? "divergência de quantidade" : "omissão (não está na planilha do órgão)";
var ba = "Item identificado no edital, FORA da planilha do órgão — " + aa + ".";
if (j(_.motivo)) ba += "\nMotivo: " + j(_.motivo);
var ca = j($.arquivo), da = ($.pagina != null && j($.pagina) !== "") ? j($.pagina) : "", ea = j($.trecho);
if (ca || da || ea) ba += "\nOrigem: " + (ca ? "documento " + ca : "documento não informado") + (da ? ", página " + da : "") + (ea ? "\nTrecho: “" + ea + "”" : "");
if (j(_.tipo) === "divergencia_quantidade") {
var fa = _.quantidade_planilha != null && j(_.quantidade_planilha) !== "" ? j(_.quantidade_planilha) : "";
ba += "\nQuantidade na planilha do órgão: " + (fa || "não informada") + (j(_.item_planilha) ? " (item " + j(_.item_planilha) + ")" : "") + "; quantidade do memorial/projeto: " + (f(_.quantidade) > 0 ? j(_.quantidade) : "não informada") + ".";
}
ba += "\nSem preço e sem código: escolha a composição. Não entra no valor da proposta (etapa opcional); serve para justificar preço/risco e para o pedido de esclarecimento.";
return ba;
},
aplicarItensIdentificados: function (_, $) {
var aa = this, ba = { novos: 0, mantidos: 0, ignorados: 0 };
if (!_ || !Array.isArray($) || !$.length) return ba;
_.etapas = Array.isArray(_.etapas) ? _.etapas : [];
var ca = _.etapas.filter(function (fa) { return aa.ehEtapaIdentificados(fa); })[0] || null;
var da = {};
if (ca) (ca.itens || []).forEach(function (fa) { if (fa && fa.identificadoEdital && fa.identificadoEdital.id != null) da[String(fa.identificadoEdital.id)] = 1; });
var ea = [];
$.forEach(function (fa) {
if (!fa || typeof fa !== "object" || fa.id == null || j(fa.id) === "" || !j(fa.descricao)) { ba.ignorados++; return; }
var ga = j(fa.id);
if (da[ga]) { ba.mantidos++; return; }
da[ga] = 1;
var ha = f(fa.quantidade);
var ia = (fa.origem && typeof fa.origem === "object") ? fa.origem : {};
var ja = {
id: "ident-" + ga.replace(/[^A-Za-z0-9_-]/g, "_"), origem: "PROPRIA", baseFonte: null, codigo: "—",
descricao: j(fa.descricao), unidade: j(fa.unidade), quantidade: ha > 0 ? ha : 0, custoUnitario: 0,
custoMO: 0, custoMAT: 0, custoEQ: 0,
aCompor: true,
identificadoEdital: { id: ga, tipo: j(fa.tipo), motivo: j(fa.motivo), arquivo: j(ia.arquivo), pagina: (ia.pagina != null ? j(ia.pagina) : ""), trecho: j(ia.trecho) },
memoriaCalculo: aa._memoriaIdentificado(fa)
};
if (!(ha > 0)) ja.qtdPendente = true;
ea.push(ja);
});
if (!ea.length) return ba;
if (!ca) {
ca = { id: this.ID_ETAPA_IDENTIFICADOS, codigo: "", nome: this.NOME_ETAPA_IDENTIFICADOS, itens: [], opcional: true, identificadosEdital: true };
_.etapas.push(ca);
_.etapas.forEach(function (fa, ga) { fa.codigo = String(ga + 1) + ".0"; });
}
ca.opcional = true; ca.identificadosEdital = true;
ca.itens = Array.isArray(ca.itens) ? ca.itens : [];
ea.forEach(function (fa) {
var ga = fa.id, ha = 2;
while (ca.itens.some(function (ia) { return ia && ia.id === fa.id; })) fa.id = ga + "-" + (ha++);
ca.itens.push(fa);
ba.novos++;
});
return ba;
},
itemTravado: function (_, $) {
var aa = this.cfg(_);
return !!(aa && aa.ativo && !aa.travaLiberada && $ && $.travadoOrgao && $.vaga !== true);
},
liberarTrava: function (_, $) {
var aa = this.cfg(_); if (!aa) return false;
aa.travaLiberada = !!$; return true;
},
CAMPOS_TRAVADOS: ["quantidade", "descricao", "unidade"],
recadoTrava: function (_) {
var $ = {
quantidade: "a quantidade está travada",
campos: "quantidade, descrição e unidade estão travadas",
remover: "ele não pode ser removido"
}[_] || "quantidade, descrição e unidade estão travadas, e ele não pode ser removido";
return "Item da planilha do órgão: " + $ + " no modo licitação, para a proposta sair igual ao edital. O preço continua editável. " +
"Se o edital permitir alterar a planilha, use 'Liberar edição' no painel Licitação, no topo do orçamento.";
},
avisoDeComposicao: function (_) {
_ = String(_ || "");
if (!/Conferir no PDF/i.test(_)) return false;
return /insumo|composi[çc][ãa]o|do grupo|TOTAL do grupo/i.test(_) && !/sint[ée]tico|item do [óo]rg[ãa]o perdido/i.test(_);
},
PRECO_SIMBOLICO: 0.01,
itensSimbolicos: function (_) {
var $ = this, aa = [];
if (!this.ativo(_)) return aa;
(_.etapas || []).forEach(function (ba) {
((ba && ba.itens) || []).forEach(function (ca) {
if (ca && ca.semPrecoReferencia === true && f(ca.custoUnitario) <= $.PRECO_SIMBOLICO + 1e-9) {
aa.push({ itemId: ca.id, etapaId: ba.id, numero: j(ca.numeroOrigem) || j(ca.codigo) || j(ca.descricao).slice(0, 40) });
}
});
});
return aa;
},
textoSimbolicos: function (_) {
var $ = (_ || []).map(function (ba) { return ba.numero; }), aa = $.slice(0, 8);
return _.length + " item(ns) do órgão vieram SEM preço na planilha do órgão e estão com o preço simbólico de R$ 0,01, que o CertamePRO põe só para o pacote entrar: " +
"preencha o preço antes de devolver (itens " + aa.join(", ") + ($.length > aa.length ? " e mais " + ($.length - aa.length) : "") + ").";
},
contarTravados: function (_, $) {
var aa = this, ba = 0;
($ || []).forEach(function (ca) { if (aa.itemTravado(_, ca)) ba++; });
return ba;
},
mesclarParametros: function (_, $) {
var aa = (_ && typeof _ === "object") ? _ : {}, ba = {}, ca;
for (ca in aa) { if (Object.prototype.hasOwnProperty.call(aa, ca)) ba[ca] = aa[ca]; }
$ = $ || {};
ba.ativo = !!$.ativo;
ba.tipo = $.ativo ? ($.tipo || "") : "";
ba.abertura = $.ativo ? ($.abertura || "") : "";
ba.processo = $.ativo ? ($.processo || "") : "";
if ($.obra !== undefined) {
var da = $.obra === true;
if (da !== (aa.obra === true)) ba.obraInformada = true;
ba.obra = da;
}
if ($.encargosProposta !== undefined) ba.encargosProposta = ($.encargosProposta === "sinapi" || $.encargosProposta === "empresa") ? $.encargosProposta : "orgao";
return ba;
},
refDoItem: function (_, $) {
var aa = this.cfg(_);
if (!$) return null;
var ba = f($.precoReferencia), ca = f($.precoReferenciaSemBdi);
if (ba > 0 || ca > 0) {
var da = { preco: ca > 0 ? ca : ba, semBdi: ca > 0 ? ca : 0, fonte: j($.baseFonte || $.origem), numero: j($.numeroOrigem),
codigo: j($.codigo), origem: j($.referenciaOrigem), doOrgao: true, bdiAssumido: false };
if (ba > 0) { da.comBdi = i(ba); return da; }
var ea, fa = false;
if (aa && aa.precosIncluemBdi) ea = 0;
else if (aa && aa.bdiRef != null) ea = O(_, $, aa);
else { ea = N(_, $); fa = true; }
da.comBdi = i(ca * (1 + ea / 100)); da.bdiAssumido = fa; da.doOrgao = false; da.soSemBdi = true;
return da;
}
var ga = null;
var ha = j($.numeroOrigem);
if (aa && aa.refs && ha && aa.refs.n && aa.refs.n[ha]) ga = aa.refs.n[ha];
else if (aa && aa.refs && !ha && $.codigo && aa.refs.c && aa.refs.c[j($.codigo)]) ga = aa.refs.c[j($.codigo)];
if (!ga) {
var ia = f($.precoComBDI);
if (ia > 0) return { preco: ia, comBdi: i(ia), fonte: j($.baseFonte || $.origem), numero: ha, codigo: j($.codigo), origem: "preço do órgão (base importada)", doOrgao: true, bdiAssumido: false };
return null;
}
var ja = { preco: ga.preco, fonte: ga.fonte, numero: ga.numero, codigo: ga.codigo, semBdi: ga.preco };
var ka = f(ga.precoBdi);
if (ka > 0 && (aa.bdiRef != null || ka > f(ga.preco) + 0.005)) {
ja.comBdi = i(ka); ja.bdiAssumido = false; ja.doOrgao = true;
return ja;
}
var la, ma = false;
if (aa.precosIncluemBdi) la = 0;
else if (aa.bdiRef != null) la = O(_, $, aa);
else { la = N(_, $); ma = true; }
ja.comBdi = aa.precosIncluemBdi ? i(ga.preco) : i(ga.preco * (1 + la / 100));
ja.bdiAssumido = ma; ja.doOrgao = false;
return ja;
},
_puComBdi: function (_, $) {
var aa = d().garantirConfig(_);
if (aa.bdiIncidencia !== "final") return f($.precoUnit);
var ba = (_.bdi ? f(_.bdi.percentual) : 0);
var ca = e();
return ca && ca.unitario ? ca.unitario(f($.custoUnitario) * (1 + ba / 100), aa.arredondamento) : i(f($.custoUnitario) * (1 + ba / 100));
},
totalProposta: function (_) {
var $ = d().totais(_);
var aa = (_.etapas || []).some(function (ba) { return ba && ba.opcional; });
return aa ? f($.precoObrigatorio) : f($.precoVenda);
},
avisos: function (_) {
var $ = { ativo: false, itens: [], porItem: {}, semReferencia: 0, comReferencia: 0, bdiAssumido: false,
total: null, estimado: 0, razao: null, faixa: "", resumo: [], simbolicos: [] };
var aa = this.cfg(_);
if (!aa || !aa.ativo) return $;
$.ativo = true;
var ba = this, ca = d().calcular(_);
(ca.linhas || []).forEach(function (ma) {
var na = ba.refDoItem(_, ma.item);
if (!na) { if (ma.item && ma.item.travadoOrgao) $.semReferencia++; return; }
$.comReferencia++;
if (na.bdiAssumido) $.bdiAssumido = true;
var oa = ba._puComBdi(_, ma);
if (oa > na.comBdi + 0.005) {
var pa = { itemId: ma.itemId, numero: ma.numero, codigo: ma.codigo, descricao: ma.descricao,
precoUnit: oa, refComBdi: na.comBdi, excesso: i(oa - na.comBdi),
excessoPct: na.comBdi > 0 ? (oa / na.comBdi - 1) * 100 : 0,
qtd: ma.quantidade, impacto: i((oa - na.comBdi) * ma.quantidade) };
$.itens.push(pa); $.porItem[ma.itemId] = pa;
}
});
var da = f(aa.valorEstimado);
$.estimado = da;
$.obra = aa.obra === true;
if (da > 0) {
var ea = this.totalProposta(_);
$.total = ea; $.razao = ea / da;
var fa = h($.razao * 100), ga = g(i(da - ea));
var ha = "O total (" + g(ea) + ") é " + fa + " do valor orçado pela Administração (" + g(da) + ", o valor estimado do edital). ";
if (ea > da + 0.005) {
$.faixa = "acima";
$.resumo.push({ tom: "erro", chave: "teto", texto: "O total da proposta (" + g(ea) + ") está ACIMA do valor estimado do edital (" + g(da) + ") em " + g(i(ea - da)) +
". Preço acima do orçado pela Administração costuma desclassificar." });
} else if (!$.obra) {
$.faixa = "sem-limites";
} else if ($.razao < k) {
$.faixa = "inexequivel";
$.resumo.push({ tom: "erro", chave: "exeq", texto: ha +
"Lei 14.133/2021, art. 59, § 4º: no caso de obras e serviços de engenharia, são consideradas inexequíveis as propostas inferiores a 75% do valor orçado pela Administração. " +
"O § 2º permite à Administração exigir que a exequibilidade seja demonstrada — confira no edital como ela é aferida. " +
"Se a proposta for aceita, vale também o § 5º: garantia adicional equivalente à diferença entre o valor orçado e a proposta (" + ga + "), sem prejuízo das demais garantias." });
} else if ($.razao < l) {
$.faixa = "garantia";
$.resumo.push({ tom: "alerta", chave: "exeq", texto: ha +
"Lei 14.133/2021, art. 59, § 5º: nas contratações de obras e serviços de engenharia, será exigida do licitante vencedor cuja proposta for inferior a 85% do valor orçado pela Administração " +
"garantia adicional equivalente à diferença entre esse valor e o da proposta (" + ga + "), sem prejuízo das demais garantias exigíveis." });
} else {
$.faixa = "ok";
}
if (!$.obra) {
$.resumo.push(aa.obraInformada
? { tom: "info", chave: "obra", texto: "Objeto marcado como NÃO sendo obra nem serviço de engenharia: os limites de 75% e 85% do valor orçado (Lei 14.133/2021, art. 59, §§ 4º e 5º) não se aplicam e não são calculados aqui." }
: { tom: "alerta", chave: "obra", texto: (aa.certamepro ? "O pacote do certame não informou se o objeto é obra ou serviço de engenharia. " : "O orçamento não está marcado como obra ou serviço de engenharia. ") +
"Os limites de 75% e 85% do valor orçado pela Administração (Lei 14.133/2021, art. 59, §§ 4º e 5º) NÃO estão sendo aplicados. " +
"Se for obra ou serviço de engenharia, marque \"Obra ou serviço de engenharia (limites de 75%/85%)\" em ⚙ Parâmetros, no bloco da licitação." });
}
}
if ($.itens.length) {
var ia = 0; $.itens.forEach(function (ma) { ia += ma.impacto; });
$.resumo.push({ tom: "alerta", chave: "itens", texto: $.itens.length + " item(ns) com preço unitário COM BDI acima da referência do órgão (excesso somado de " + g(i(ia)) + " nas quantidades do edital). Marcados na planilha." });
}
if ($.bdiAssumido) {
$.resumo.push({ tom: "info", chave: "bdi", texto: "O pacote não trouxe o BDI de referência do órgão; a referência sem BDI foi levada a COM BDI pelo BDI deste orçamento (" + h(_.bdi ? f(_.bdi.percentual) : 0) + "). Informe o BDI do edital para uma comparação fiel." });
}
if ($.semReferencia) {
$.resumo.push({ tom: "info", chave: "semref", texto: $.semReferencia + " item(ns) do órgão sem preço de referência no pacote — não há como compará-los." });
}
var ja = this.itensSimbolicos(_);
$.simbolicos = ja;
if (ja.length) $.resumo.unshift({ tom: "erro", chave: "simbolico", texto: this.textoSimbolicos(ja) });
var ka = this.vagas(_);
if (ka.length) $.resumo.unshift({ tom: "alerta", chave: "vagas", texto: this.textoVagas(ka) + " — abra a vaga e preencha." });
var la = [];
(aa.avisosPacote || []).forEach(function (ma) {
if (/R\$\s?0,01/.test(ma)) return;
if (Z.avisoDeComposicao(ma)) { la.push(ma); return; }
$.resumo.push({ tom: "info", chave: "pacote", texto: "Ao montar o pacote, o CertamePRO avisou: " + ma });
});
if (la.length) $.resumo.push({ tom: "info", chave: "pacote-comp", detalhes: la,
texto: "Leitura das composições do órgão: " + la.length + " aviso(s) de conferência. Não mudam preço: a proposta usa o preço da planilha do órgão e a composição da base que fecha com ele." });
return $;
},
_custoParaPU: function (_, $, aa) {
var ba = d().garantirConfig(_), ca = e(), da = ba.arredondamento;
var ea = N(_, aa), fa = 1 + ea / 100;
function ga(ka) { return ca && ca.unitario ? ca.unitario(ka * fa, da) : i(ka * fa); }
var ha = i($ / fa);
if (!(ha > 0)) ha = 0.01;
for (var ia = 0; ia < 5; ia++) {
var ja = Math.round((ha + 0.01) * 100) / 100;
if (ga(ja) <= $ + 0.0049) ha = ja; else break;
}
while (ha > 0.01 && ga(ha) > $ + 0.0049) ha = Math.round((ha - 0.01) * 100) / 100;
return ha;
},
_moCoefOpt: function (_, $) {
if ($ && $.moCoeficiente !== undefined && $.moCoeficiente !== null) return !!$.moCoeficiente;
var aa = this.cfg(_);
return !(aa && aa.descontoMoCoef === false);
},
moCoefEscolhido: function (_) { return this._moCoefOpt(_, null); },
escalarInsumosMO: function (_, $) { return y(_, $); },
_escalarPlano: function (_, $, aa) {
var ba = { itensMO: 0, semMO: [], semComposicao: [] };
$.forEach(function (ca) {
var da = ca.item, ea = f(da.custoUnitario) > 0 ? ca.custo / f(da.custoUnitario) : 1;
var fa = Array.isArray(da.insumos) && da.insumos.length;
var ga = ca.numero || ca.itemId;
d().atualizarItem(_, ca.etapaId, ca.itemId, { custoUnitario: ca.custo });
if (!fa) { ba.semComposicao.push(ga); return; }
if (aa) {
var ha = y(da, ea);
if (ha.mo) { ba.itensMO++; return; }
ba.semMO.push(ga);
}
w(da, ea);
});
return ba;
},
descontoPlano: function (_, $) {
var aa = this, ba = [], ca = f($);
if (!(ca > 0 && ca < 100)) return { ok: false, erro: "Informe um desconto entre 0 e 100%." };
if (!this.ativo(_)) return { ok: false, erro: "Este orçamento não está em modo licitação." };
var da = d().calcular(_), ea = 0;
(da.linhas || []).forEach(function (fa) {
var ga = fa.item;
if (fa.opcional) return;
var ha = aa.refDoItem(_, ga);
if (!ha) { ea++; return; }
if (ga.qtdPendente || !(f(ga.quantidade) > 0)) return;
var ia = i(ha.comBdi * (1 - ca / 100));
ba.push({ etapaId: fa.etapaId, itemId: fa.itemId, numero: fa.numero, alvoPU: ia, custo: aa._custoParaPU(_, ia, ga), item: ga });
});
if (!ba.length) return { ok: false, erro: "Nenhum item tem preço de referência do órgão para aplicar o desconto." };
return { ok: true, pct: ca, plano: ba, semReferencia: ea };
},
simularDesconto: function (_, $, aa) {
aa = aa || {};
if (aa.incidencia && aa.incidencia !== "todos") {
var ba = JSON.parse(JSON.stringify(_));
var ca = this.aplicarDescontoIncidencia(ba, $, aa.incidencia, aa);
if (!ca.ok) return ca;
return { ok: true, pct: ca.pct, itens: ca.itens, semReferencia: ca.semReferencia, semComposicao: ca.semComposicao, fator: ca.fator, efetivo: ca.efetivo,
auxDescontadas: ca.auxDescontadas, auxSemComposicao: ca.auxSemComposicao, auxDivergentes: ca.auxDivergentes, auxCiclo: ca.auxCiclo, baseRecusada: ca.baseRecusada,
totalAntes: ca.totalAntes, totalDepois: ca.totalDepois, avisos: this.avisos(ba) };
}
var da = this.descontoPlano(_, $);
if (!da.ok) return da;
var ea = JSON.parse(JSON.stringify(_));
var fa = this.aplicarDesconto(ea, $, { semRegistro: true, moCoeficiente: aa.moCoeficiente });
if (!fa.ok) return fa;
var ga = this.avisos(ea);
return { ok: true, pct: da.pct, itens: da.plano.length, semReferencia: da.semReferencia, moCoeficiente: fa.moCoeficiente, moCoef: fa.moCoef,
totalAntes: this.totalProposta(_), totalDepois: this.totalProposta(ea), avisos: ga };
},
aplicarDesconto: function (_, $, aa) {
aa = aa || {};
var ba = d();
if (_.fechamento) return { ok: false, erro: "Este orçamento tem um \"Fechar valor\" ativo. Desfaça o fechamento antes de aplicar o desconto linear." };
var ca = this.cfg(_);
if (aa.incidencia && aa.incidencia !== "todos") return this.aplicarDescontoIncidencia(_, $, aa.incidencia, aa);
if (ca && ca.descontoLinear) return { ok: false, erro: "Já existe um desconto linear aplicado (" + h(ca.descontoLinear.pct) + "). Desfaça-o antes de aplicar outro." };
if (ca && ca.descontoItens) return { ok: false, erro: "Já existe um desconto por item aplicado. Desfaça-o antes de aplicar o desconto linear." };
var da = this.descontoPlano(_, $);
if (!da.ok) return da;
var ea = [];
da.plano.forEach(function (ia) {
var ja = ia.item;
ea.push({ etapaId: ia.etapaId, itemId: ia.itemId, custoUnitario: f(ja.custoUnitario), custoMO: ja.custoMO, custoMAT: ja.custoMAT, custoEQ: ja.custoEQ,
custoBase: ja.custoBase != null ? f(ja.custoBase) : null, insumos: v(ja) });
});
var fa = this.totalProposta(_);
var ga = this._moCoefOpt(_, aa), ha = this._escalarPlano(_, da.plano, ga);
if (ca && aa.moCoeficiente !== undefined) ca.descontoMoCoef = ga;
ca.descontoLinear = { pct: da.pct, em: (c() && c().agoraISO) ? c().agoraISO() : new Date().toISOString(), antes: ea, totalAntes: fa, moCoeficiente: ga };
return { ok: true, pct: da.pct, itens: da.plano.length, semReferencia: da.semReferencia, totalAntes: fa, totalDepois: this.totalProposta(_), moCoeficiente: ga, moCoef: ha };
},
desfazerDesconto: function (_) {
var $ = this.cfg(_);
if (!$ || !$.descontoLinear) return { ok: false, erro: "Não há desconto linear para desfazer." };
if (_.fechamento) return { ok: false, erro: "Este orçamento tem um \"Fechar valor\" ativo por cima do desconto. Desfaça o fechamento antes." };
var aa = $.descontoLinear, ba = 0;
aa.antes.forEach(function (ca) {
var da = (_.etapas || []).filter(function (fa) { return fa.id === ca.etapaId; })[0];
var ea = da && (da.itens || []).filter(function (fa) { return fa.id === ca.itemId; })[0];
if (!ea) return;
ea.custoUnitario = ca.custoUnitario;
if (ca.custoMO !== undefined) ea.custoMO = ca.custoMO;
if (ca.custoMAT !== undefined) ea.custoMAT = ca.custoMAT;
if (ca.custoEQ !== undefined) ea.custoEQ = ca.custoEQ;
u(ea, ca);
if (ca.custoBase != null) ea.custoBase = ca.custoBase;
if (ca.insumos) ea.insumos = ca.insumos; else if (ca.insumos === null) delete ea.insumos;
if (ca.auxiliaresDesconto) ea.auxiliaresDesconto = ca.auxiliaresDesconto; else delete ea.auxiliaresDesconto;
ba++;
});
delete $.descontoLinear;
return { ok: true, itens: ba };
},
INCIDENCIAS: { MAT: "no material", MO: "na mão de obra", EQ: "no equipamento" },
_insumosDoItem: function (_) {
var $ = function (ca) {
var da = f(_.custoUnitario), ea = t(ca, 1, "");
return da > 0 && Math.abs(ea - da) <= Math.max(0.02, da * 0.01);
};
if (Array.isArray(_.insumos) && _.insumos.length) return $(_.insumos) ? _.insumos : null;
var aa = null;
try {
if (_.origem === "PROPRIA" && typeof Bases !== "undefined" && Bases.obter) aa = Bases.obter("PROPRIA", String(_.codigo));
else if (typeof Analitico !== "undefined" && Analitico.obter) aa = Analitico.obter(_.codigo);
} catch (ca) { aa = null; }
var ba = aa && Array.isArray(aa.insumos) ? aa.insumos : null;
if (!ba || !ba.length) return null;
if (!$(ba)) return null;
return JSON.parse(JSON.stringify(ba));
},
_ctxAux: function (_, $) {
var aa = this.cfg(_) || {}, ba = (aa.leitura && aa.leitura.tabelas) || {}, ca = null, da = "";
if ($ && $.base && typeof $.base.obter === "function") ca = $.base;
else {
try {
if (typeof AnaliticoBases !== "undefined" && AnaliticoBases.urlsDe && AnaliticoBases._cache) {
var ea = AnaliticoBases.urlsDe("SEINFRA"), fa = ea.nomes.length ? AnaliticoBases._cache[ea.nomes[0]] : null;
if (fa && fa.pacote && fa.porCodigo) ca = { mes: j(fa.pacote.mes), obter: function (ka) { return fa.porCodigo[String(ka)] || null; },
_dados: function () { return Array.isArray(fa.pacote.dados) ? fa.pacote.dados : []; } };
}
} catch (ka) { ca = null; }
}
if (ca && j(ba.seinfra) && j(ca.mes) && p(ca.mes) !== p(ba.seinfra)) { da = j(ca.mes); ca = null; }
var ga = null;
var ha = function (ka) {
if (!ca) return null;
if (typeof ca.insumo === "function") return ca.insumo(ka);
if (!ga) {
ga = {};
var la = (ca._dados && ca._dados()) || [];
la.forEach(function (ma) { ((ma && ma.insumos) || []).forEach(function (na) { if (na && na.codigo != null && !ga[String(na.codigo)]) ga[String(na.codigo)] = na; }); });
}
return ga[String(ka)] || null;
};
var ia = e(), ja = d().garantirConfig(_).arredondamento;
return {
arrAux: function (ka) { return o(ia && ia.auxiliar ? ia.auxiliar(ka, ja) : ka); },
baseRecusada: da, temBase: !!ca, memo: {}, memoFator: null, semComp: {}, divergente: {}, ciclo: {}, reclass: {},
insumoReal: function (ka, la) {
if (!ka) return null;
if (ca) {
var ma = null; try { ma = ca.obter(ka); } catch (ta) { ma = null; }
if (ma) return null;
var na = null; try { na = ha(ka); } catch (ta) { na = null; }
if (!na && la && typeof ca.codigosInsumo === "function") {
var oa = String(ka).replace(/\D/g, ""), pa = a.LicitacaoDocs;
var qa = pa && pa._util && pa._util.parecido;
if (qa && oa.length >= 3 && oa === String(ka).replace(/\s/g, "")) {
var ra = ca.codigosInsumo().filter(function (ta) {
if (!/^[IC]\d{4}$/i.test(ta) || ta.slice(-oa.length) !== oa) return false;
var ua = ca.insumo(ta); return !!(ua && qa(la, ua.descricao) >= 0.8);
});
if (ra.length === 1) na = ca.insumo(ra[0]);
}
}
if (na && String(na.tipo || "").toUpperCase() !== "COMPOSICAO") {
var sa = String(na.categoria || "").toUpperCase();
return { cat: (sa === "MO" || sa === "MAT" || sa === "EQ") ? sa : null, porBase: true };
}
}
return /^I\d{4}$/i.test(ka) ? { cat: null } : null;
},
obter: function (ka) {
var la = null;
try { if (ca) la = ca.obter(ka); } catch (ma) { la = null; }
if (!la) { try { if (typeof Analitico !== "undefined" && Analitico.obter) la = Analitico.obter(ka); } catch (ma) { la = null; } }
return la;
}
};
},
_itemComFator: function (_, $, aa, ba, ca, da) {
var ea = e(), fa = d().garantirConfig(_).arredondamento;
var ga = function (la) { return ea && ea.unitario ? ea.unitario(la, fa) : i(la); };
var ha = {}, ia = r(aa, ca, ba, da, {}, ha);
var ja = f($.custoUnitario), ka;
if (ca === 1) ka = ja;
else if (Math.abs(ga(ia.antes) - ga(ja)) < 0.005) ka = Math.min(ja, ga(ia.depois));
else ka = Math.min(ja, ga(ja - (ia.antes - ia.depois)));
return { custo: ka, lista: ia.lista, aux: ha, queda: ia.antes - ia.depois };
},
_custoComFator: function (_, $, aa, ba, ca, da) {
return this._itemComFator(_, $, aa, ba, ca, da).custo;
},
aplicarDescontoIncidencia: function (_, $, aa, ba) {
var ca = this, da = d(), ea = f($);
if (!this.INCIDENCIAS[aa]) return { ok: false, erro: "Escolha onde o desconto incide." };
if (!(ea > 0 && ea < 100)) return { ok: false, erro: "Informe um desconto entre 0 e 100%." };
if (!this.ativo(_)) return { ok: false, erro: "Este orçamento não está em modo licitação." };
if (_.fechamento) return { ok: false, erro: "Este orçamento tem um \"Fechar valor\" ativo. Desfaça o fechamento antes de aplicar o desconto." };
var fa = this.cfg(_);
if (fa && fa.descontoLinear) return { ok: false, erro: "Já existe um desconto aplicado (" + h(fa.descontoLinear.pct) + "). Desfaça-o antes de aplicar outro." };
if (fa && fa.descontoItens) return { ok: false, erro: "Já existe um desconto por item aplicado. Desfaça-o antes de aplicar este." };
var ga = this._ctxAux(_, ba);
var ha = da.calcular(_), ia = [], ja = 0, ka = 0, la = 0;
(ha.linhas || []).forEach(function (Fa) {
var Ga = Fa.item;
if (Fa.opcional || !Ga || Ga.qtdPendente || !(f(Ga.quantidade) > 0)) return;
var Ha = ca.refDoItem(_, Ga);
if (Ha) la += f(Ga.quantidade) * Ha.comBdi;
else { la += f(Ga.quantidade) * ca._puComBdi(_, Fa); ka++; }
var Ia = ca._insumosDoItem(Ga);
if (!Ia) { ja++; return; }
if (!(r(Ia, 0, aa, ga, {}, {}).depois < t(Ia, 1, "") - 1e-9)) return;
ia.push({ etapaId: Fa.etapaId, itemId: Fa.itemId, item: Ga, lista: Ia });
});
if (!ia.length) return { ok: false, erro: "Nenhum item tem " + (aa === "MAT" ? "material" : aa === "MO" ? "mão de obra" : "equipamento") + " na composição para receber o desconto." };
var ma = i(la * (1 - ea / 100));
var na = this, oa = function (Fa) {
var Ga = JSON.parse(JSON.stringify(_));
var Ha = {};
(Ga.etapas || []).forEach(function (Ia) { (Ia.itens || []).forEach(function (Ja) { Ha[Ja.id] = Ja; }); });
ia.forEach(function (Ia) { Ha[Ia.itemId].custoUnitario = na._custoComFator(_, Ia.item, Ia.lista, aa, Fa, ga); });
return na.totalProposta(Ga);
};
var pa = oa(0);
if (pa > ma) {
var qa = la > 0 ? (1 - pa / la) * 100 : 0;
return { ok: false, erro: "A parcela " + this.INCIDENCIAS[aa].replace(/^n[oa] /, "de ") + " não comporta " + h(ea) + " sobre o total. O máximo possível zerando essa parcela é " + h(Math.floor(qa * 100) / 100) + "." };
}
var ra = 0, sa = 1;
for (var ta = 0; ta < 34; ta++) {
var ua = (ra + sa) / 2;
if (oa(ua) <= ma + 0.0049) ra = ua; else sa = ua;
}
var va = Math.floor(ra * 1e6) / 1e6;
var wa = ia.map(function (Fa) { return na._itemComFator(_, Fa.item, Fa.lista, aa, va, ga); });
var xa = null;
ia.forEach(function (Fa, Ga) { if (!xa && !(wa[Ga].custo > 0)) xa = Fa; });
if (xa) return { ok: false, erro: "O desconto zeraria o custo do item " + (xa.item.codigo || xa.itemId) + ". Reduza o percentual ou confira a composição." };
var ya = [], za = this.totalProposta(_), Aa = {};
ia.forEach(function (Fa, Ga) {
var Ha = Fa.item, Ia = wa[Ga];
ya.push({ etapaId: Fa.etapaId, itemId: Fa.itemId, custoUnitario: f(Ha.custoUnitario), custoMO: Ha.custoMO, custoMAT: Ha.custoMAT, custoEQ: Ha.custoEQ,
custoBase: Ha.custoBase != null ? f(Ha.custoBase) : null, insumos: v(Ha),
auxiliaresDesconto: Ha.auxiliaresDesconto ? JSON.parse(JSON.stringify(Ha.auxiliaresDesconto)) : null });
da.atualizarItem(_, Fa.etapaId, Fa.itemId, { custoUnitario: Ia.custo });
Ha.insumos = Ia.lista;
var Ja = Object.keys(Ia.aux);
if (Ja.length) { Ha.auxiliaresDesconto = Ia.aux; Ja.forEach(function (Ka) { Aa[Ka] = 1; }); }
else delete Ha.auxiliaresDesconto;
});
var Ba = this.totalProposta(_);
var Ca = Object.keys(ga.semComp).sort(), Da = Object.keys(ga.divergente).sort(), Ea = Object.keys(ga.ciclo).sort();
fa.descontoLinear = { pct: ea, incidencia: aa, fator: va, em: (c() && c().agoraISO) ? c().agoraISO() : new Date().toISOString(), antes: ya, totalAntes: za,
auxDescontadas: Object.keys(Aa).sort(), auxSemComposicao: Ca, auxDivergentes: Da, auxCiclo: Ea, baseRecusada: ga.baseRecusada || "",
insumosReclassificados: Object.keys(ga.reclass || {}).sort() };
return { ok: true, pct: ea, incidencia: aa, fator: va, efetivo: la > 0 ? (1 - Ba / la) * 100 : 0, itens: ia.length, semComposicao: ja, semReferencia: ka,
auxDescontadas: Object.keys(Aa).length, auxSemComposicao: Ca, auxDivergentes: Da, auxCiclo: Ea, baseRecusada: ga.baseRecusada || "",
insumosReclassificados: Object.keys(ga.reclass || {}).sort(), totalAntes: za, totalDepois: Ba };
},
readequarAoLance: function (_, $, aa) {
aa = aa || {};
var ba = this, ca = d(), da = e();
var ea = function (Ra) { return { ok: false, erro: Ra }; };
if (!_ || !ca || !da) return ea("O orçamento não foi carregado.");
if (!this.ativo(_)) return ea("Este orçamento não está em modo licitação.");
var fa = ca.garantirConfig(_), ga = da.normalizar(fa.arredondamento), ha = ga === "arred2puexato";
if (ga === "nenhum") return ea("O modo \"Não arredondar\" não fecha centavo no lance. Escolha um modo de arredondamento no orçamento antes de readequar.");
if (fa.bdiIncidencia === "final") return ea("Este orçamento aplica o BDI no preço final, não em cada preço unitário: a readequação por item não vale nele.");
var ia = Math.round(f($) * 100) / 100;
if (!(ia > 0)) return ea("Informe o valor do último lance (maior que zero).");
var ja = _.bdi ? f(_.bdi.percentual) : 0, ka = 1 + ja / 100;
var la = { a: da, modo: ga, exato: ha, f: ka, trunca: (ga === "truncar2" || ga === "arred2truncpu") };
var ma = ca.calcular(_), na = [], oa = 0;
(ma.linhas || []).forEach(function (Ra) {
var Sa = Ra.item;
if (!Sa || Sa.qtdPendente || !(f(Sa.quantidade) > 0) || !(f(Ra.precoUnit) > 0)) { oa++; return; }
var Ta = ba.refDoItem(_, Sa);
var Ua = 1 + (Ra.bdiPct != null ? f(Ra.bdiPct) : ja) / 100;
var Va = R(T(la, Ua), Ra.quantidade, f(Sa.custoUnitario));
na.push({ f: Ua, etapaId: Ra.etapaId, itemId: Ra.itemId, numero: Ra.numero, q: Ra.quantidade, opcional: !!Ra.opcional,
ref: Ta && Ta.comBdi > 0 ? Ta.comBdi : null, custo: da.unitario(f(Sa.custoUnitario), ga), c0: f(Sa.custoUnitario),
pu0: Va.pu, total0: Va.total });
});
if (!na.some(function (Ra) { return !Ra.opcional; })) return ea("O orçamento não tem item com quantidade e preço para readequar.");
var pa = Q(na.reduce(function (Ra, Sa) { return Sa.opcional ? Ra : Ra + P(Sa.total0); }, 0));
var qa = this.totalProposta(_);
if (Math.abs(pa - qa) > 0.015)
return ea("A soma dos itens (" + g(pa) + ") não fecha com o total do orçamento (" + g(qa) + "): confira o orçamento antes de readequar.");
if (ia > pa + 0.005)
return ea("O lance (" + g(ia) + ") é maior que a proposta atual (" + g(pa) + "): a readequação só reduz os preços. Confira o valor do lance.");
var ra = P(ia), sa = ia / pa, ta = [], ua = [], va, wa;
for (va = 0; va < 30; va++) {
ta = [];
for (var xa = 0; xa < na.length; xa++) {
var ya = U(la, na[xa], sa);
if (!ya) return ea("Não foi possível calcular o preço do item " + na[xa].numero + " no lance informado.");
ta.push(ya);
}
ua = Y(la, ta, ra);
wa = V(ta);
if (wa <= ra) break;
sa = sa * (ra / wa) * (1 - 2e-7);
}
var za = Q(V(ta));
if (za > ia + 0.005) return ea("Não foi possível fechar a proposta no lance: o total ficaria em " + g(za) + ". Confira o orçamento.");
var Aa = ca.copiarDe(_, { numero: aa.numero || ((_.numero || "ORC") + "-LANCE"), nome: aa.nome || ((_.nome || "Orçamento") + " (readequada ao lance)"),
manterCliente: true, manterObra: true });
var Ba = {};
(Aa.etapas || []).forEach(function (Ra) { (Ra.itens || []).forEach(function (Sa) { Ba[Sa.id] = Sa; }); });
var Ca = [], Da = null;
ta.forEach(function (Ra) {
var Sa = Ba[Ra.itemId];
if (!Sa) { Da = Ra.numero; return; }
Ca.push({ etapaId: Ra.etapaId, itemId: Ra.itemId, numero: Ra.numero, custo: Ra.c, item: Sa });
});
if (Da) return ea("Não achei o item " + Da + " na cópia do orçamento.");
var Ea = this._moCoefOpt(Aa, aa), Fa = this._escalarPlano(Aa, Ca, Ea);
var Ga = this.cfg(Aa);
delete Ga.descontoLinear; delete Ga.descontoItens;
Ga.devolverPara = "";
Ga.ultimoLance = ia;
Ga.readequadaAoLance = { lance: ia, fator: sa, totalAnterior: pa, totalNovo: za, origemId: _.id || "", origemNumero: _.numero || "",
moCoeficiente: Ea,
em: (c() && c().agoraISO) ? c().agoraISO() : new Date().toISOString() };
var Ha = ca.calcular(Aa), Ia = {};
(Ha.linhas || []).forEach(function (Ra) { Ia[Ra.itemId] = Ra; });
var Ja = null;
ta.forEach(function (Ra) {
var Sa = Ia[Ra.itemId];
if (!Sa || P(Sa.precoTotal) !== P(Ra.total) || (!ha && P(Sa.precoUnit) !== P(Ra.pu))) { if (!Ja) Ja = Ra.numero; }
});
if (Ja) return ea("O motor do orçamento calculou o item " + Ja + " diferente da regra da readequação. Nada foi gerado; avise o suporte.");
var Ka = this.totalProposta(Aa);
if (Math.abs(Ka - za) > 0.005) return ea("O total da cópia (" + g(Ka) + ") não fechou com o da regra (" + g(za) + "). Nada foi gerado.");
var La = [], Ma = [], Na = [];
ta.forEach(function (Ra) {
La.push({ numero: Ra.numero, quantidade: Ra.q, opcional: Ra.opcional, precoAtual: Ra.pu0, precoNovo: Ra.pu, totalAtual: Ra.total0, totalNovo: Ra.total,
totalPeloFator: Ra.totalFator, ajustado: Ra.mexeu > 0, ajuste: Q(P(Ra.total) - P(Ra.totalFator)) });
var Sa = ha ? Math.round(Ra.pu * 100) / 100 : Ra.pu;
if (Ra.ref != null && Sa > Ra.ref + 0.005) Ma.push(Ra.numero);
if (Ra.custo != null && Ra.pu < Ra.custo - 0.005) Na.push(Ra.numero);
});
var Oa = Math.round((ia - za) * 100) / 100, Pa = [], Qa = {};
ua.forEach(function (Ra) { Qa[Ra.numero] = 1; });
if (Na.length) Pa.push(Na.length + " item(ns) ficaram com preço unitário abaixo do custo (itens " + Na.slice(0, 20).join(", ") + "): confira se a empresa aceita vender abaixo do custo.");
if (Ma.length) Pa.push(Ma.length + " item(ns) ficaram acima do preço do órgão (itens " + Ma.slice(0, 20).join(", ") + "): o órgão pode desclassificar preço unitário acima do orçado.");
if (Oa >= 0.01) Pa.push("O total ficou " + g(Oa) + " abaixo do lance (" + g(ia) + "): não há como fechar esses centavos sem passar do preço do órgão ou do custo de algum item" + (ha ? ", ou sem mexer em item de quantidade grande (neste modo o item anda em degraus maiores que um centavo)" : "") + ".");
return { ok: true, copia: Aa, relatorio: { modo: ga, lance: ia, totalAtual: pa, fator: sa, descontoPct: Math.round((1 - sa) * 1e8) / 1e6,
totalNovo: za, diferencaParaOLance: Oa, itens: La, passos: ua, ajustados: Object.keys(Qa).sort(), acimaDaReferencia: Ma,
abaixoDoCusto: Na, avisos: Pa, itensSemPreco: oa, moCoeficiente: Ea, moCoef: Fa,
somaConfere: Q(La.reduce(function (Ra, Sa) { return Sa.opcional ? Ra : Ra + P(Sa.totalNovo); }, 0)) === za } };
},
descontoItensPlano: function (_, $, aa, ba) {
ba = ba || {};
var ca = this, da = [], ea = 0, fa = "";
$ = ($ && typeof $ === "object") ? $ : {};
var ga = (aa === undefined || aa === null || aa === "") ? 0 : f(aa);
if (!(ga >= 0 && ga < 100)) return { ok: false, erro: "O percentual padrão deve estar entre 0 e 100% (100% não é permitido)." };
if (!this.ativo(_)) return { ok: false, erro: "Este orçamento não está em modo licitação." };
var ha = d().calcular(_);
(ha.linhas || []).forEach(function (ia) {
var ja = ia.item;
if (fa || ia.opcional || !ja) return;
if (ja.qtdPendente || !(f(ja.quantidade) > 0)) return;
var ka = Object.prototype.hasOwnProperty.call($, ia.itemId) && $[ia.itemId] !== "" && $[ia.itemId] !== null && $[ia.itemId] !== undefined;
var la = ka ? f($[ia.itemId]) : ga;
if (!(la >= 0 && la < 100)) { fa = "O desconto do item " + (ia.numero || ia.itemId) + " deve estar entre 0 e 100% (100% não é permitido)."; return; }
var ma = ca.refDoItem(_, ja), na, oa;
if (ma) { na = ma.comBdi; oa = "referencia"; }
else { na = ca._puComBdi(_, ia); oa = "propria"; ea++; }
if (!(la > 0) && !(ba.incluirZero && oa === "referencia")) return;
var pa = i(na * (1 - la / 100));
da.push({ etapaId: ia.etapaId, itemId: ia.itemId, numero: ia.numero, pct: la, base: na, baseOrigem: oa,
alvoPU: pa, custo: ca._custoParaPU(_, pa, ja), item: ja });
});
if (fa) return { ok: false, erro: fa };
return { ok: true, plano: da, semReferencia: ea, padrao: ga };
},
simularDescontoItens: function (_, $, aa, ba) {
ba = ba || {};
var ca = this.descontoItensPlano(_, $, aa, ba);
if (!ca.ok) return ca;
var da = JSON.parse(JSON.stringify(_));
var ea = this.aplicarDescontoItens(da, $, aa, { permitirVazio: true, incluirZero: !!ba.incluirZero, moCoeficiente: ba.moCoeficiente });
if (!ea.ok) return ea;
return { ok: true, itens: ca.plano.length, semReferencia: ca.semReferencia, moCoeficiente: ea.moCoeficiente, moCoef: ea.moCoef, totalAntes: this.totalProposta(_),
totalDepois: this.totalProposta(da), avisos: this.avisos(da), plano: ca.plano.map(function (fa) {
return { itemId: fa.itemId, numero: fa.numero, pct: fa.pct, base: fa.base, baseOrigem: fa.baseOrigem, alvoPU: fa.alvoPU };
}) };
},
aplicarDescontoItens: function (_, $, aa, ba) {
ba = ba || {};
var ca = d();
if (_.fechamento) return { ok: false, erro: "Este orçamento tem um \"Fechar valor\" ativo. Desfaça o fechamento antes de aplicar o desconto por item." };
var da = this.cfg(_);
if (da && da.descontoLinear) return { ok: false, erro: "Já existe um desconto linear aplicado (" + h(da.descontoLinear.pct) + "). Desfaça-o antes de aplicar o desconto por item." };
if (da && da.descontoItens) return { ok: false, erro: "Já existe um desconto por item aplicado. Desfaça-o antes de aplicar outro." };
var ea = this.descontoItensPlano(_, $, aa, { incluirZero: !!ba.incluirZero });
if (!ea.ok) return ea;
if (!ea.plano.length && !ba.permitirVazio) return { ok: false, erro: "Nenhum item recebeu desconto: informe um percentual padrão ou o percentual de algum item." };
var fa = [];
ea.plano.forEach(function (ja) {
var ka = ja.item;
fa.push({ etapaId: ja.etapaId, itemId: ja.itemId, custoUnitario: f(ka.custoUnitario), custoMO: ka.custoMO, custoMAT: ka.custoMAT, custoEQ: ka.custoEQ,
custoBase: ka.custoBase != null ? f(ka.custoBase) : null, insumos: v(ka) });
});
var ga = this.totalProposta(_);
var ha = this._moCoefOpt(_, ba), ia = this._escalarPlano(_, ea.plano, ha);
if (da && ba.moCoeficiente !== undefined) da.descontoMoCoef = ha;
da.descontoItens = { em: (c() && c().agoraISO) ? c().agoraISO() : new Date().toISOString(), padrao: ea.padrao,
mapa: JSON.parse(JSON.stringify($ || {})), antes: fa, totalAntes: ga, moCoeficiente: ha };
return { ok: true, itens: ea.plano.length, semReferencia: ea.semReferencia, totalAntes: ga, totalDepois: this.totalProposta(_), moCoeficiente: ha, moCoef: ia };
},
desfazerDescontoItens: function (_) {
var $ = this.cfg(_);
if (!$ || !$.descontoItens) return { ok: false, erro: "Não há desconto por item para desfazer." };
if (_.fechamento) return { ok: false, erro: "Este orçamento tem um \"Fechar valor\" ativo por cima do desconto. Desfaça o fechamento antes." };
var aa = $.descontoItens, ba = 0;
aa.antes.forEach(function (ca) {
var da = (_.etapas || []).filter(function (fa) { return fa.id === ca.etapaId; })[0];
var ea = da && (da.itens || []).filter(function (fa) { return fa.id === ca.itemId; })[0];
if (!ea) return;
ea.custoUnitario = ca.custoUnitario;
if (ca.custoMO !== undefined) ea.custoMO = ca.custoMO;
if (ca.custoMAT !== undefined) ea.custoMAT = ca.custoMAT;
if (ca.custoEQ !== undefined) ea.custoEQ = ca.custoEQ;
u(ea, ca);
if (ca.custoBase != null) ea.custoBase = ca.custoBase;
if (ca.insumos) ea.insumos = ca.insumos; else if (ca.insumos === null) delete ea.insumos;
ba++;
});
delete $.descontoItens;
return { ok: true, itens: ba };
},
cenarios: function (_, $, aa) {
var ba = this, ca = (aa && aa.incidencia && aa.incidencia !== "todos") ? aa.incidencia : null;
var da = (Array.isArray($) && $.length) ? $ : [0, 5, 10, 15, 20, 25];
if (!this.ativo(_)) return { ok: false, erro: "Este orçamento não está em modo licitação." };
var ea = JSON.parse(JSON.stringify(_)), fa = this.cfg(ea);
if (fa && fa.descontoLinear) this.desfazerDesconto(ea);
if (fa && fa.descontoItens) this.desfazerDescontoItens(ea);
var ga = f(d().totais(ea).custoDireto);
var ha = f((this.cfg(_) || {}).valorEstimado);
var ia = [], ja = "";
var ka = this.totalProposta(ea), la = this.avisos(ea);
var ma = { total: ka, pctDoEstimado: ha > 0 ? (ka / ha) * 100 : null,
margemSobreCusto: ga > 0 ? (ka / ga - 1) * 100 : null,
exequivel: !la.resumo.some(function (na) { return na.chave === "exeq" && na.tom === "erro"; }) };
da.forEach(function (na) {
if (ja) return;
var oa = f(na);
var pa = (ca && oa > 0) ? ba.simularDesconto(ea, oa, { incidencia: ca, base: aa && aa.base }) : ba.simularDescontoItens(ea, {}, oa, { incluirZero: true });
if (!pa.ok) { if (ca) { ia.push({ pct: oa, erro: pa.erro }); return; } ja = pa.erro; return; }
var qa = pa.totalDepois;
var ra = pa.avisos.resumo.some(function (sa) { return sa.chave === "exeq" && sa.tom === "erro"; });
ia.push({ pct: oa, total: qa, pctDoEstimado: ha > 0 ? (qa / ha) * 100 : null,
custoDiretoOriginal: ga, margemSobreCusto: ga > 0 ? (qa / ga - 1) * 100 : null,
exequivel: !ra, avisos: pa.avisos.resumo.filter(function (sa) { return sa.chave === "exeq" || sa.chave === "teto"; }) });
});
if (ja) return { ok: false, erro: ja };
return { ok: true, linhas: ia, atual: ma };
},
_regime: function (_) {
var $ = j(_).toLowerCase();
try { $ = $.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (aa) {}
if (/^(nao|sem)[ -]desoner/.test($) || /^oner/.test($)) return "onerado";
if (/^desoner/.test($) || /^com[ -]desoner/.test($)) return "desonerado";
return "";
},
_comp: function (_) {
var $ = j(_), aa = /^(\d{4})-(\d{2})$/.exec($) || null;
if (aa) return $;
aa = /^(\d{2})\/(\d{4})$/.exec($);
return aa ? (aa[2] + "-" + aa[1]) : "";
},
FONTES_PROPRIAS: { CCU: 1, CPU: 1, COT: 1 },
FONTES_FIXAS: { ORSE: { uf: "SE" }, SUDECAP: { uf: "MG", praca: "BH" }, SIURB: { uf: "SP" }, SIURB_INFRA: { uf: "SP" }, AGESUL: { uf: "MS" }, DERPR: { uf: "PR" }, SEDOP: { uf: "PA" }, CAERN: { uf: "RN" }, CPOS: { uf: "SP" }, SCO: { uf: "RJ" }, IOPES: { uf: "ES" } },
lerBasesExigidas: function (_, $) {
var aa = this, ba = [], ca = {};
(Array.isArray(_) ? _ : []).forEach(function (da) {
if (!da || typeof da !== "object") return;
var ea = j(da.fonte).toUpperCase().replace(/[^A-Z0-9_]/g, "");
if (aa.FONTES_PROPRIAS[ea]) { if ($) $.proprias = ($.proprias || 0) + 1; return; }
var fa = aa._comp(da.competencia), ga = aa._regime(da.regime), ha = j(da.uf).toUpperCase(), ia = j(da.praca).toUpperCase();
if (!ea || !fa || (ha && !/^[A-Z]{2}$/.test(ha))) return;
var ja = aa.FONTES_FIXAS[ea];
if (ja) { ha = ja.uf; if (ja.praca && !ia) ia = ja.praca; }
if (ea === "SINAPIDESONERADA" || ea === "SINAPI_DES") { ea = "SINAPI"; ga = "desonerado"; }
var ka = ea === "SINAPI" ? (ga === "desonerado" ? "SINAPI_DES" : "SINAPI") : ea;
if (ea === "SINAPI" && !ga) ga = "onerado";
var la = { fonte: ea, catId: ka, uf: ha, competencia: fa, regime: ga };
if (ia) la.praca = ia;
var ma = aa.chaveBase(la);
if (ca[ma]) return;
ca[ma] = 1; ba.push(la);
});
return ba;
},
chaveBase: function (_) { return [j(_.catId || _.fonte).toUpperCase(), j(_.uf).toUpperCase(), j(_.competencia), j(_.regime)].join("|"); },
fmtComp: function (_) { var $ = /^(\d{4})-(\d{2})$/.exec(j(_)); return $ ? ($[2] + "/" + $[1]) : j(_); },
fmtBase: function (_) {
if (!_) return "";
return j(_.fonte || _.catId).replace(/_DES$/, "") + (_.praca ? "-" + _.praca : (_.uf ? "-" + _.uf : "")) + " " + this.fmtComp(_.competencia) + (_.regime ? " " + _.regime : "");
},
basesExigidas: function (_) { var $ = this.cfg(_); return ($ && $.ativo && Array.isArray($.basesExigidas)) ? $.basesExigidas : []; },
temBasesExigidas: function (_) { return this.basesExigidas(_).length > 0; },
escolhaDe: function (_, $) {
var aa = this.cfg(_), ba = this.chaveBase($);
return ((aa && aa.basesEscolhas) || []).filter(function (ca) { return ca && ca.chave === ba; })[0] || null;
},
_emUso: function (_, $) {
$ = $ || {};
if (_.catId === "SINAPI") {
var aa = $.sinapi || {};
return aa.carregado === false || !aa.competencia ? null : { catId: "SINAPI", fonte: "SINAPI", uf: j(aa.uf).toUpperCase(), competencia: this._comp(aa.competencia), regime: "onerado" };
}
var ba = ($.instaladas || []).filter(function (da) { return da && j(da.fonte).toUpperCase() === _.catId; })[0];
if (!ba) return null;
var ca = ba.desonerado === true ? "desonerado" : (ba.desonerado === false ? "onerado" : (_.catId === "SINAPI_DES" ? "desonerado" : ""));
return { catId: _.catId, fonte: _.fonte, uf: j(ba.uf).toUpperCase(), competencia: this._comp(ba.competencia), regime: ca, fixada: !!(ba.sel && ba.sel.competencia) };
},
_confere: function (_, $) {
if (!$) return false;
if (_.praca) { if ($.uf !== _.praca && $.uf !== _.uf) return false; }
else if (_.uf && $.uf !== _.uf) return false;
if ($.competencia !== _.competencia) return false;
if (_.regime && $.regime && $.regime !== _.regime) return false;
return true;
},
situacaoBases: function (_, $) {
var aa = this;
$ = $ || {};
var ba = $.catalogo || a.BasesCat || null;
var ca = $.fatos || {};
return this.basesExigidas(_).map(function (da) {
var ea = aa._emUso(da, $), fa = aa.escolhaDe(_, da), ga = { exigida: da, emUso: ea, escolha: fa, estado: "", onde: "", texto: "" };
if (aa._confere(da, ea)) { ga.estado = "instalada"; ga.texto = "em uso"; return ga; }
if (fa && aa._confere(fa.usada, ea)) {
ga.estado = "outra";
ga.texto = "em uso " + aa.fmtBase(ea) + " — o edital pede " + aa.fmtComp(da.competencia) + " (escolha registrada na justificativa de preços)";
return ga;
}
var ha = [];
if (da.catId === "SINAPI") {
ha = (($.compsOnerada || {})[da.uf] || []).slice();
var ia = ca.servidor && ca.servidor.sinapi;
if (ia && aa._comp(ia.competencia)) ha.push(aa._comp(ia.competencia));
} else if (ba && ba.temHistorico && ba.temHistorico(da.catId)) {
ha = ba.competenciasConhecidas(da.catId, da.praca || da.uf, ca, da.regime);
} else if (ba && ba.get && ba.get(da.catId)) {
var ja = ba.get(da.catId), ka = ja.chaveStatus && ca.servidor ? ca.servidor[ja.chaveStatus] : null;
if (ja.versaoPacote) ha.push(aa._comp(ja.versaoPacote));
if (ka && ka.competencia) ha.push(aa._comp(ka.competencia));
ga.semHistorico = true;
} else {
ga.semFonte = true;
}
if (ha.indexOf(da.competencia) >= 0) { ga.estado = "disponivel"; ga.texto = "disponível para baixar"; }
else {
ga.estado = "indisponivel";
ga.texto = ga.semFonte ? "não distribuída pelo OrçaPRO — importe a planilha oficial do órgão desta competência em Tabelas"
: "não encontrada nas fontes conhecidas (disco, servidor da RA, espelho)";
}
ga.pede = aa.fmtBase(da); ga.tem = ea ? aa.fmtBase(ea) : "";
ga.texto = "o edital pede " + ga.pede + "; " + (ea ? "você tem " + ga.tem : "você não tem nenhuma " + da.fonte + " instalada") + " — " + ga.texto;
return ga;
});
},
basesPendentes: function (_, $) {
return this.situacaoBases(_, $).filter(function (aa) { return aa.estado !== "instalada" && aa.estado !== "outra"; });
},
familiaSinapiExigida: function (_) {
var $ = [];
this.basesExigidas(_).forEach(function (aa) { if ((aa.catId === "SINAPI" || aa.catId === "SINAPI_DES") && $.indexOf(aa.catId) < 0) $.push(aa.catId); });
return $.length === 1 ? $[0] : null;
},
declararBaseUsada: function (_, $) {
if (!_ || !$ || !$.catId) return;
if ($.catId === "SINAPI") {
if ($.uf) _.uf = $.uf;
if ($.competencia) _.competenciaSinapi = $.competencia;
return;
}
_.config = (_.config && typeof _.config === "object") ? _.config : {};
var aa = Array.isArray(_.config.bases) ? _.config.bases : (_.config.bases = []);
var ba = aa.filter(function (ca) { return ca && j(ca.fonte).toUpperCase() === $.catId; })[0];
if (!ba) { ba = { fonte: $.catId }; aa.push(ba); }
ba.uf = $.uf || ba.uf || ""; ba.competencia = $.competencia || ba.competencia || "";
},
registrarEscolhaBase: function (_, $, aa, ba) {
var ca = this.cfg(_);
if (!ca || !$ || !aa || !aa.competencia) return null;
ba = ba || {};
var da = this.chaveBase($);
var ea = { chave: da, exigida: { fonte: $.fonte, catId: $.catId, uf: $.uf, competencia: $.competencia, regime: $.regime },
usada: { fonte: aa.fonte || $.fonte, catId: aa.catId || $.catId, uf: j(aa.uf).toUpperCase(), competencia: this._comp(aa.competencia), regime: aa.regime || $.regime },
motivo: j(ba.motivo), por: j(ba.por), em: j(ba.em) || ((c() && c().agoraISO) ? c().agoraISO() : new Date().toISOString()) };
ca.basesEscolhas = (Array.isArray(ca.basesEscolhas) ? ca.basesEscolhas : []).filter(function (fa) { return fa && fa.chave !== da; });
ca.basesEscolhas.push(ea);
this.declararBaseUsada(_, ea.usada);
return ea;
},
justificativaBases: function (_) {
var $ = this, aa = this.cfg(_);
if (!aa || !aa.ativo) return [];
var ba = {};
this.basesExigidas(_).forEach(function (ca) { ba[$.chaveBase(ca)] = 1; });
return ((aa.basesEscolhas) || []).filter(function (ca) { return ca && ba[ca.chave]; }).map(function (ca) {
var da = /^(\d{4})-(\d{2})-(\d{2})/.exec(j(ca.em));
var ea = da ? (da[3] + "/" + da[2] + "/" + da[1]) : "";
return { exigida: $.fmtBase(ca.exigida), usada: $.fmtBase(ca.usada), motivo: ca.motivo, por: ca.por, em: ea,
texto: "O edital exige " + $.fmtBase(ca.exigida) + "; os preços usam " + $.fmtBase(ca.usada) + "." +
(ca.motivo ? " Motivo: " + ca.motivo + "." : "") + " Escolha registrada" + (ca.por ? " por " + ca.por : "") + (ea ? " em " + ea : "") + "." };
});
},
destino: function (_) {
var $ = j(_);
var aa = { ok: false, erro: "O endereço de devolução do certame é inválido." };
if (typeof URL === "function") {
var ba;
try { ba = new URL($); } catch (ha) { return aa; }
if (ba.protocol !== "http:" && ba.protocol !== "https:") return aa;
if (ba.username || ba.password) return { ok: false, erro: "O endereço de devolução do certame leva usuário ou senha, o que esconde para onde ele realmente vai. Recusado." };
var ca = String(ba.hostname || "").toLowerCase();
var da = (ca === "127.0.0.1" || ca === "localhost" || ca === "[::1]");
return { ok: true, url: $, host: String(ba.host || "").toLowerCase(), local: da, confiavel: da || (ba.protocol === "https:" && String(ba.host || "").toLowerCase() === "app.certamepro.com.br") };
}
var ea = $.match(/^(https?):\/\/([^\/:?#@]+)(?::(\d+))?(\/[^?#@]*)?(?:[?#].*)?$/i);
if (!ea) return aa;
var fa = ea[2].toLowerCase();
var ga = (fa === "127.0.0.1" || fa === "localhost" || fa === "[::1]");
return { ok: true, url: $, host: fa + (ea[3] ? ":" + ea[3] : ""), local: ga, confiavel: ga || (ea[1].toLowerCase() === "https" && fa === "app.certamepro.com.br" && !ea[3]) };
},
motivoNaoAplicado: function (_) {
var $ = "";
if (_ && typeof _ === "object") {
["erro", "detail", "mensagem"].forEach(function (aa) { if (!$ && typeof _[aa] === "string" && j(_[aa])) $ = j(_[aa]); });
}
$ = $.replace(/\s+/g, " ").slice(0, 300);
return $ ? "Não aplicado: " + $ : "Não aplicado: o CertamePRO não aceitou este orçamento agora; nada foi gravado lá.";
},
lerDevolucao: function (_, $) {
if (!_ || typeof _ !== "object" || !Array.isArray(_.alertas)) return null;
var aa = (_.preenchido && typeof _.preenchido === "object") ? _.preenchido : {};
var ba = function (fa) { return fa != null && fa !== "" && isFinite(Number(fa)); };
var ca = ba(aa.valor_proposta) ? f(aa.valor_proposta) : (ba(_.total) ? f(_.total) : null);
if (ca == null) return null;
var da = {
valor: ca,
custo: ba(aa.custo_estimado) ? f(aa.custo_estimado) : (ba(_.custo_direto) ? f(_.custo_direto) : null),
bdi: ba(aa.bdi_minimo_pct) ? f(aa.bdi_minimo_pct) : (ba(_.bdi_pct) ? f(_.bdi_pct) : null),
arquivo: j(_.arquivo),
carta: (_.carta && typeof _.carta === "object") ? { refeita: _.carta.refeita === true, aviso: j(_.carta.aviso) } : null,
modelo: (_.modelo_orgao && typeof _.modelo_orgao === "object") ? { gerado: _.modelo_orgao.gerado === true, itens: f(_.modelo_orgao.itens_preenchidos) } : null,
alertas: [], divergencia: null
};
var ea = { critica: 0, alta: 1, media: 2, baixa: 3, info: 4 };
_.alertas.forEach(function (fa) {
if (!fa || typeof fa !== "object") return;
var ga = j(fa.gravidade).toLowerCase(), ha = j(fa.mensagem) || j(fa.tipo);
var ia = Array.isArray(fa.itens) ? fa.itens.map(function (la) { return la && typeof la === "object" ? (j(la.numero) || j(la.descricao)) : ""; }).filter(function (la) { return !!la; }) : [];
if (ia.length) {
var ja = Math.max(f(fa.total_itens), ia.length), ka = ia.slice(0, 8);
ha += " Itens: " + ka.join(", ") + (ja > ka.length ? " e mais " + (ja - ka.length) : "") + ".";
}
da.alertas.push({ tipo: j(fa.tipo), gravidade: ga, tom: (ga === "critica" || ga === "alta") ? "erro" : (ga === "info" ? "info" : "alerta"),
texto: ha, peso: ea[ga] != null ? ea[ga] : 2 });
});
da.alertas.sort(function (fa, ga) { return fa.peso - ga.peso; });
if ($ != null && isFinite(Number($)) && Math.abs(f($) - ca) > 0.005) da.divergencia = { certame: ca, local: f($) };
return da;
},
identificacao: function (_) {
var $ = this.cfg(_);
if (!$ || !$.ativo) return null;
function aa(ca) {
var da = String(ca || "").match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
return da ? (da[3] + "/" + da[2] + "/" + da[1] + (da[4] ? " " + da[4] + ":" + da[5] : "")) : "";
}
var ba = ($.orgao && $.orgao.nome) || (_.cliente && _.cliente.nome) || "";
return {
orgao: ba,
cnpj: ($.orgao && $.orgao.cnpj) || (_.cliente && _.cliente.doc) || "",
processo: j($.processo),
edital: j($.pncp) || j($.certame) || j($.numero_edital),
numeroEdital: j($.numero_edital),
sessao: aa($.abertura),
modalidade: j($.tipo),
criterio: j($.criterio),
valorEstimado: f($.valorEstimado),
dataBase: j($.dataBase)
};
}
};
a.Licitacao = Z;
if (typeof module !== "undefined" && module.exports) module.exports = Z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
