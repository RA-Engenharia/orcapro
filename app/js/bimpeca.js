/*RA:5bd52bcc817a3e0ddd7a705ff75541d2:9afafd94d2bf4d8503c1624d79023205*/
(function (a) {
"use strict";
var b = {
ESG: 'esgoto', AF: 'agua-fria', AQ: 'agua-quente', PLUV: 'pluvial',
AN: 'esgoto', UT: 'louca-metal', USO: 'louca-metal', RES: 'reservatorio',
VLV: 'registro', INC: 'incendio', GAS: 'gas', DRE: 'drenagem', HID: 'hidraulica'
};
var c = {
standard: 1, 'var': 1, padrao: 1, default: 1, tipo: 1, tipos: 1, generico: 1,
generica: 1, mep: 1, shared: 1, num: 1, novo: 1, nova: 1, m: 1, basic: 1,
wall: 1, floor: 1, roof: 1, family: 1, type: 1, sem: 1, com: 1, de: 1, da: 1,
do: 1, para: 1, e: 1, ou: 1, no: 1, na: 1, em: 1, a: 1, o: 1, as: 1, os: 1
};
function d(aa) {
return String(aa == null ? '' : aa)
.replace(/[àáâãäå]/gi, 'a').replace(/[èéêë]/gi, 'e').replace(/[ìíîï]/gi, 'i')
.replace(/[òóôõö]/gi, 'o').replace(/[ùúûü]/gi, 'u').replace(/[ç]/gi, 'c')
.replace(/[ñ]/gi, 'n');
}
function e(aa) { return d(aa).toLowerCase().replace(/\s+/g, ' ').trim(); }
var f = 6;
var g = { IFCFLOWSEGMENT: 1, IFCPIPESEGMENT: 1, IFCDUCTSEGMENT: 1 };
function h(aa) { return !!g[String(aa || '').toUpperCase()]; }
var i = 1e-9;
function j(aa) {
var ba = Number(aa);
if (!isFinite(ba) || ba <= 0) return 0;
return Math.ceil(ba / f - i);
}
function k(aa) {
var ba = String(aa == null ? '' : aa).trim();
var ca = ba.indexOf(':');
var da = ca >= 0 ? ba.slice(0, ca) : ba;
var ea = ca >= 0 ? ba.slice(ca + 1) : '';
if (e(ea) === e(da)) ea = '';
var fa = '';
var ga = /^([A-Za-z]{2,5})_/.exec(da);
if (ga && b[ga[1].toUpperCase()]) fa = ga[1].toUpperCase();
return { esquerda: da, direita: ea, prefixo: fa };
}
function l(aa) {
var ba = ' ' + d(String(aa == null ? '' : aa)).toLowerCase()
.replace(/[Øø]/g, ' ') + ' ';
var ca = { dn: [], pol: [], mm: [], trio: [], graus: [], litros: [] };
function da(ga, ha) { ba = ba.replace(ga, function () { ha.apply(null, arguments); return ' '; }); }
function ea(ga) {
var ha = {}, ia = 0;
for (var ja = 0; ja < ga.length; ja++) { if (!ha[ga[ja]]) { ha[ga[ja]] = 1; ia++; } }
if (ia > 1) ca.reducaoTexto = true;
}
da(/\bdn\s*(\d+)\s*x\s*(\d+)(?:\s*x\s*(\d+))?\s*mm\b/g, function (ga, ha, ia, ja) {
var ka = [ha, ia, ja].filter(Boolean).map(function (la) { return parseInt(la, 10); });
ka.forEach(function (la) { ca.dn.push(la); });
ea(ka);
});
da(/(\d+)\s*x\s*(\d+)(?:\s*x\s*(\d+))?\s*mm\b/g, function (ga, ha, ia, ja) {
var ka = [ha, ia, ja].filter(Boolean).map(function (la) { return parseInt(la, 10); });
ka.forEach(function (la) { ca.mm.push(la); });
ea(ka);
});
da(/(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)(?:\s*x\s*(\d+(?:[.,]\d+)?))?/g, function (ga, ha, ia, ja) {
var ka = [ha, ia, ja].filter(Boolean).map(function (la) { return parseFloat(String(la).replace(',', '.')); });
ca.trio.push(ka.join('x'));
});
da(/(\d+)\s+(\d+)\s*\/\s*(\d+)\s*"/g, function (ga, ha, ia, ja) { ca.pol.push(parseInt(ha, 10) + parseInt(ia, 10) / parseInt(ja, 10)); });
da(/(\d+)\s*\/\s*(\d+)\s*"/g, function (ga, ha, ia) { ca.pol.push(parseInt(ha, 10) / parseInt(ia, 10)); });
da(/(\d+)\s*"/g, function (ga, ha) { ca.pol.push(parseInt(ha, 10)); });
da(/\bdn\s*(\d+)/g, function (ga, ha) { ca.dn.push(parseInt(ha, 10)); });
da(/(\d+(?:[.,]\d+)?)\s*mm\b/g, function (ga, ha) { ca.mm.push(Math.round(parseFloat(String(ha).replace(',', '.')))); });
da(/(\d+)\s*(?:graus|grau|[°º])/g, function (ga, ha) { ca.graus.push(parseInt(ha, 10)); });
da(/(\d+(?:[.,]\d+)?)\s*(?:l|litros?)\b/g, function (ga, ha) { ca.litros.push(Math.round(parseFloat(String(ha).replace(',', '.')))); });
var fa = {};
ca.dn.concat(ca.mm).forEach(function (ga) { if (ga > 0) fa[ga] = 1; });
ca.bitola = Object.keys(fa).map(Number).sort(function (ga, ha) { return ga - ha; });
ca.pol = ca.pol.filter(function (ga) { return ga > 0 && ga <= 24; })
.sort(function (ga, ha) { return ga - ha; });
ca.trio = ca.trio.filter(function (ga, ha, ia) { return ia.indexOf(ga) === ha; });
ca.graus = ca.graus.filter(function (ga, ha, ia) { return ia.indexOf(ga) === ha; }).sort();
ca.litros = ca.litros.filter(function (ga, ha, ia) { return ia.indexOf(ga) === ha; }).sort();
ca.vazio = !ca.bitola.length && !ca.pol.length && !ca.trio.length && !ca.graus.length && !ca.litros.length;
return ca;
}
function m(aa, ba) {
if (!aa || !ba || aa.vazio || ba.vazio) return 'muda';
var ca = !!aa.reducaoTexto || (aa.bitola || []).length > 1;
var da = !!ba.reducaoTexto || (ba.bitola || []).length > 1;
if (ca !== da) return 'diverge';
var ea = ['bitola', 'pol', 'trio', 'graus', 'litros'];
var fa = false, ga = true;
for (var ha = 0; ha < ea.length; ha++) {
var ia = ea[ha], ja = aa[ia] || [], ka = ba[ia] || [];
if (!ja.length || !ka.length) continue;
fa = true;
var la = false;
for (var ma = 0; ma < ja.length; ma++) {
for (var na = 0; na < ka.length; na++) {
if (ia === 'pol') { if (Math.abs(ja[ma] - ka[na]) < 0.01) la = true; }
else if (String(ja[ma]) === String(ka[na])) la = true;
}
}
if (!la) ga = false;
}
if (!fa) return 'muda';
return ga ? 'confere' : 'diverge';
}
var n = {
m: 'comprimento', ml: 'comprimento', cm: 'comprimento', mm: 'comprimento',
m2: 'area', 'm²': 'area', m3: 'volume', 'm³': 'volume',
un: 'contagem', und: 'contagem', 'un.': 'contagem', pc: 'contagem', pç: 'contagem',
cj: 'contagem', par: 'contagem', kg: 'massa', t: 'massa', l: 'volume', h: 'tempo'
};
function o(aa) {
var ba = e(aa).replace(/[.\s]/g, '');
return n[ba] || n[ba.replace('2', '²').replace('3', '³')] || '';
}
function h(aa) {
return /^IFC(PIPESEGMENT|DUCTSEGMENT|FLOWSEGMENT|CABLESEGMENT|CABLECARRIERSEGMENT)/.test(String(aa || '').toUpperCase());
}
function p(aa, ba) {
var ca = o(aa), da = o(ba);
if (!ca || !da) return 'muda';
return ca === da ? 'confere' : 'diverge';
}
var q = [
['te', /\bte\b|\btes\b/],
['juncao', /\bjuncao\b|\bjuncoes\b/],
['joelho', /\bjoelho\b|\bcotovelo\b/],
['curva', /\bcurva\b/],
['luva', /\bluva\b/],
['cap', /\bcap\b|\btampao\b|\bplugue?\b/],
['bucha', /\bbucha\b/],
['reducao', /\breducao\b/],
['adaptador', /\badaptador\b/],
['tubo', /\btubo\b|\beletroduto\b/],
['terminal', /\bterminal\b/],
['anel', /\banel\b/],
['sifao', /\bsifao\b/],
['ralo', /\bralo\b/],
['caixa', /\bcaixa\b/],
['registro', /\bregistro\b/],
['valvula', /\bvalvula\b/],
['torneira', /\btorneira\b/],
['bacia', /\bbacia\b|\bvaso sanitario\b/],
['lavatorio', /\blavatorio\b/],
['pia', /\bpia\b/],
['tanque', /\btanque\b/],
['chuveiro', /\bchuveiro\b/],
['cruzeta', /\bcruzeta\b/],
['nipple', /\bnipple\b|\bniple\b/],
['flange', /\bflange\b/],
['uniao', /\buniao\b/],
['calha', /\bcalha\b/]
];
function r(aa) {
var ba = ' ' + e(aa).replace(/[_\-.,;:/()\[\]"]/g, ' ') + ' ';
var ca = '', da = Infinity, ea = 0, fa = {};
for (var ga = 0; ga < q.length; ga++) {
var ha = q[ga][1].exec(ba);
if (!ha) continue;
if (!fa[q[ga][0]]) { fa[q[ga][0]] = 1; ea++; }
if (ha.index < da) { da = ha.index; ca = q[ga][0]; }
}
return { tipo: ca, quantos: ea };
}
function s(aa) { return r(aa).tipo; }
function t(aa) {
var ba = r(aa);
return ba.quantos === 1 ? ba.tipo : '';
}
function u(aa, ba) {
if (!aa || !ba) return 'muda';
return aa === ba ? 'confere' : 'diverge';
}
function v(aa) {
var ba = ' ' + e(aa).replace(/[_\-.,;:/()\[\]"]/g, ' ') + ' ';
if (/\bserie\s+refor/.test(ba) || /\bserie\s+r\b/.test(ba)) return 'reforcada';
if (/\bserie\s+normal\b/.test(ba)) return 'normal';
return '';
}
function w(aa, ba) {
if (!aa || !ba) return 'muda';
return aa === ba ? 'confere' : 'diverge';
}
function x(aa) { return aa === 'reforcada' ? 'série reforçada (R)' : aa === 'normal' ? 'série normal' : '?'; }
var y = {
te: 'um tê', juncao: 'uma junção', joelho: 'um joelho', curva: 'uma curva',
luva: 'uma luva', cap: 'um cap', bucha: 'uma bucha', reducao: 'uma redução',
adaptador: 'um adaptador', tubo: 'um tubo', terminal: 'um terminal',
anel: 'um anel', sifao: 'um sifão', ralo: 'um ralo', caixa: 'uma caixa',
registro: 'um registro', valvula: 'uma válvula', torneira: 'uma torneira',
bacia: 'uma bacia', lavatorio: 'um lavatório', pia: 'uma pia',
tanque: 'um tanque', chuveiro: 'um chuveiro', cruzeta: 'uma cruzeta',
nipple: 'um nipple', flange: 'um flange', uniao: 'uma união', calha: 'uma calha'
};
function z(aa) { return y[aa] || ('"' + (aa || '?') + '"'); }
var A = {
tubo: 'tubos',
te: 'conexoes', juncao: 'conexoes', joelho: 'conexoes', curva: 'conexoes',
luva: 'conexoes', cap: 'conexoes', bucha: 'conexoes', reducao: 'conexoes',
adaptador: 'conexoes', cruzeta: 'conexoes', nipple: 'conexoes',
flange: 'conexoes', uniao: 'conexoes', anel: 'conexoes',
registro: 'registros', valvula: 'registros',
bacia: 'loucas', lavatorio: 'loucas', pia: 'loucas', tanque: 'loucas',
chuveiro: 'loucas', torneira: 'loucas', sifao: 'loucas',
ralo: 'caixas', caixa: 'caixas', terminal: 'caixas', calha: 'calhas'
};
var B = {
IFCFLOWSEGMENT: 'tubos', IFCPIPESEGMENT: 'tubos', IFCDUCTSEGMENT: 'tubos',
IFCCABLECARRIERSEGMENT: 'tubos',
IFCFLOWFITTING: 'conexoes', IFCPIPEFITTING: 'conexoes', IFCDUCTFITTING: 'conexoes',
IFCFLOWCONTROLLER: 'registros', IFCVALVE: 'registros',
IFCFLOWTERMINAL: 'loucas', IFCSANITARYTERMINAL: 'loucas',
IFCWALL: 'alvenaria', IFCWALLSTANDARDCASE: 'alvenaria', IFCSLAB: 'alvenaria',
IFCBEAM: 'estrutura', IFCCOLUMN: 'estrutura', IFCFOOTING: 'estrutura'
};
var C = {
tubos: 'Tubos', conexoes: 'Conexões', registros: 'Registros e válvulas',
loucas: 'Louças e metais', caixas: 'Caixas e ralos', calhas: 'Calhas',
alvenaria: 'Alvenaria e lajes', estrutura: 'Estrutura', outros: 'Outros'
};
function D(aa) {
if (!aa) return 'outros';
var ba = A[aa.tipoPeca];
if (ba) return ba;
return B[String(aa.tipo || '').toUpperCase()] || 'outros';
}
function E(aa) { return C[aa] || 'Outros'; }
function F(aa, ba) {
var ca = k(aa);
var da = (ca.esquerda + ' ' + ca.direita + ' ' + (ba || ''));
if (ca.prefixo) da = da.replace(new RegExp('\\b' + ca.prefixo + '_', 'gi'), ' ');
da = da.replace(/\bAN_/gi, ' ');
var ea = e(da).replace(/[_\-.,;:/()\[\]"]/g, ' ').split(/\s+/);
var fa = {}, ga = [];
for (var ha = 0; ha < ea.length; ha++) {
var ia = ea[ha];
if (!ia || ia.length < 3) continue;
if (/\d/.test(ia) && /^[\d.,x]+(mm|cm|m)?$/i.test(ia)) continue;
if (c[ia]) continue;
if (/^\d+$/.test(ia)) continue;
if (fa[ia]) continue;
fa[ia] = 1; ga.push(ia);
}
return ga;
}
var G = {
IFCPIPESEGMENT: 'hidraulica', IFCPIPEFITTING: 'hidraulica', IFCFLOWSEGMENT: 'hidraulica',
IFCFLOWFITTING: 'hidraulica', IFCFLOWTERMINAL: 'hidraulica', IFCFLOWCONTROLLER: 'hidraulica',
IFCSANITARYTERMINAL: 'hidraulica', IFCVALVE: 'hidraulica',
IFCCABLECARRIERSEGMENT: 'eletrica', IFCCABLESEGMENT: 'eletrica', IFCCABLEFITTING: 'eletrica', IFCLIGHTFIXTURE: 'eletrica',
IFCOUTLET: 'eletrica', IFCSWITCHINGDEVICE: 'eletrica', IFCELECTRICDISTRIBUTIONPOINT: 'eletrica',
IFCJUNCTIONBOX: 'eletrica', IFCPROTECTIVEDEVICE: 'eletrica',
IFCWALL: 'arquitetura', IFCWALLSTANDARDCASE: 'arquitetura', IFCSLAB: 'arquitetura',
IFCDOOR: 'arquitetura', IFCWINDOW: 'arquitetura', IFCCOVERING: 'arquitetura',
IFCRAILING: 'arquitetura', IFCSTAIR: 'arquitetura', IFCROOF: 'arquitetura',
IFCPLATE: 'arquitetura', IFCFURNISHINGELEMENT: 'arquitetura',
IFCBEAM: 'estrutura', IFCCOLUMN: 'estrutura', IFCFOOTING: 'estrutura',
IFCPILE: 'estrutura', IFCMEMBER: 'estrutura', IFCREINFORCINGBAR: 'estrutura'
};
function H(aa) {
var ba = e(aa);
if (!ba) return '';
if (/agua\s*fria|af\b/.test(ba)) return 'agua-fria';
if (/agua\s*quente/.test(ba)) return 'agua-quente';
if (/gordura/.test(ba)) return 'esgoto-gordura';
if (/ventila/.test(ba)) return 'esgoto-ventilacao';
if (/sabao|secundari/.test(ba)) return 'esgoto-secundario';
if (/esgoto|sanitar/.test(ba)) return 'esgoto';
if (/pluvial|chuva|drenagem/.test(ba)) return 'pluvial';
if (/incendio|hidrante|sprinkler/.test(ba)) return 'incendio';
if (/gas\b/.test(ba)) return 'gas';
if (/eletric|energia|iluminac|tomada/.test(ba)) return 'eletrica';
return '';
}
function I(aa) {
var ba = H(aa.sistemaIfc);
if (ba) return { disciplina: ba === 'eletrica' ? 'eletrica' : 'hidraulica', subsistema: ba, origem: 'sistema-do-projeto' };
var ca = k(aa.familia).prefixo;
if (ca && b[ca]) {
var da = b[ca];
var ea = (da === 'eletrica') ? 'eletrica' : 'hidraulica';
return { disciplina: ea, subsistema: da, origem: 'prefixo-da-familia' };
}
var fa = G[String(aa.tipo || '').toUpperCase()];
if (fa) return { disciplina: fa, subsistema: '', origem: 'classe-ifc' };
return { disciplina: '', subsistema: '', origem: 'nao-classificado' };
}
function J(aa, ba) {
ba = ba || {};
var ca = {}, da = [];
var ea = 0, fa = 0;
(aa || []).forEach(function (ia) {
if (!ia) return;
var ja = ia.n || 1;
fa += ja;
var ka = String(ia.familia || '').trim();
var la = !!ka;
if (!la) { ea += ja; }
var ma = String(ia.descricao || '').trim();
var na = I(ia);
if (ba.disciplina && na.disciplina !== ba.disciplina) return;
if (ba.subsistema && na.subsistema !== ba.subsistema) return;
var oa = (ia.bitolaPar && ia.bitolaPar.length) ? ia.bitolaPar.join('x') : '';
var pa = na.subsistema || String(ia.sistemaIfc || '');
var qa = String(ia.tipo || '?') + '|' + (ka || '(sem familia)') + '|' + pa +
(ia.bitolaMm > 0 ? '|DN' + ia.bitolaMm : '') + (oa ? '|RED' + oa : '');
var ra = ca[qa];
if (!ra) {
var sa = k(ka);
var ta = l(ka);
if (ia.bitolaMm > 0) {
if (ta.bitola.indexOf(ia.bitolaMm) < 0) ta.bitola.push(ia.bitolaMm);
ta.bitola.sort(function (ya, za) { return ya - za; });
ta.vazio = false;
ta.bitolaMedida = ia.bitolaMm;
}
if (ta.vazio && !oa && ma) {
var ua = l(ma);
if (!ua.vazio) { ta = ua; ta.deDescricao = true; }
}
if (!oa && ma) {
var va = l(ma);
['graus', 'litros', 'pol', 'trio'].forEach(function (ya) {
if (!ta[ya].length && va[ya].length) {
ta[ya] = va[ya].slice();
ta.vazio = false;
(ta.deDescricaoEm = ta.deDescricaoEm || []).push(ya);
}
});
if (!ta.bitola.length && va.bitola.length) {
ta.bitola = va.bitola.slice();
ta.vazio = false;
(ta.deDescricaoEm = ta.deDescricaoEm || []).push('bitola');
}
}
ra = ca[qa] = {
chave: qa, familia: ka, temFamilia: la,
descricao: ma, descricaoFonte: ma ? String(ia.descricaoFonte || '') : '',
tipoPeca: ma ? s(ma) : t(ka),
serie: v(ma || ka),
tipo: String(ia.tipo || ''), rotulo: String(ia.nome || ''),
sistemaIfc: String(ia.sistemaIfc || ''),
disciplina: na.disciplina, subsistema: na.subsistema, origemDisciplina: na.origem,
termos: F(ka, ma), dims: ta, bitolaMm: ia.bitolaMm || 0,
bitolaPar: oa ? ia.bitolaPar.slice() : null,
fonteBitola: ia.fonteBitola || (ia.bitolaMm > 0 ? 'geometria' : ''),
nomeCurto: sa.esquerda, variante: sa.direita,
n: 0, quantidade: 0, unidade: '', fonteQtd: 'contagem', uids: []
};
da.push(qa);
}
ra.n += ja;
if (!ra._famVistas) ra._famVistas = {};
if (ka) ra._famVistas[ka] = 1;
if (!ra._sisVistos) ra._sisVistos = {};
if (ia.sistemaIfc) ra._sisVistos[String(ia.sistemaIfc)] = 1;
if (ma) {
ra.nComDescricao = (ra.nComDescricao || 0) + ja;
if (!ra._descrVistas) ra._descrVistas = {};
ra._descrVistas[ma] = 1;
if (!ra.descricao) {
ra.descricao = ma;
ra.descricaoFonte = String(ia.descricaoFonte || '');
ra.termos = F(ra.familia, ma);
ra.tipoPeca = s(ma);
ra.serie = v(ma) || ra.serie;
if (ra.dims.vazio && !ra.bitolaPar) {
var wa = l(ma);
if (!wa.vazio) { wa.deDescricao = true; ra.dims = wa; }
}
if (!ra.bitolaPar) {
var xa = l(ma);
['graus', 'litros', 'pol', 'trio', 'bitola'].forEach(function (ya) {
if (!ra.dims[ya].length && xa[ya].length) {
ra.dims[ya] = xa[ya].slice();
ra.dims.vazio = false;
(ra.dims.deDescricaoEm = ra.dims.deDescricaoEm || []).push(ya);
}
});
}
}
} else {
ra.nSemDescricao = (ra.nSemDescricao || 0) + ja;
}
if (ia.quantidade > 0 && ia.unidade) {
ra.quantidade += ia.quantidade; ra.unidade = ia.unidade;
ra.nMedidos = (ra.nMedidos || 0) + ja;
if (ra.fonteQtd !== 'parcial') ra.fonteQtd = ia.fonteQtd || 'ifc';
} else {
ra.nSemMedida = (ra.nSemMedida || 0) + ja;
}
if (ia.uid && ra.uids.length < 200) ra.uids.push(ia.uid);
});
function ga() {
var ia = {}, ja = [];
da.forEach(function (ka) {
var la = ca[ka];
if (!la) return;
var ma = la.descricao ? e(la.descricao) : '';
if (!ma) { ja.push(ka); return; }
var na = ma + (la.bitolaMm > 0 ? '|DN' + la.bitolaMm : '') +
(la.bitolaPar ? '|RED' + la.bitolaPar.join('x') : '');
var oa = ia[na];
if (!oa) { ia[na] = la; ja.push(ka); return; }
if (la.unidade && oa.unidade && la.unidade !== oa.unidade) { ja.push(ka); return; }
var pa = oa.quantidade > 0;
oa.n += la.n;
oa.quantidade += la.quantidade;
if (!oa.unidade && la.unidade) oa.unidade = la.unidade;
if (!pa && la.quantidade > 0) oa.fonteQtd = la.fonteQtd;
oa.nMedidos = (oa.nMedidos || 0) + (la.nMedidos || 0);
oa.nSemMedida = (oa.nSemMedida || 0) + (la.nSemMedida || 0);
oa.nComDescricao = (oa.nComDescricao || 0) + (la.nComDescricao || 0);
oa.nSemDescricao = (oa.nSemDescricao || 0) + (la.nSemDescricao || 0);
['_descrVistas', '_famVistas', '_sisVistos'].forEach(function (qa) {
if (!la[qa]) return;
if (!oa[qa]) oa[qa] = {};
Object.keys(la[qa]).forEach(function (ra) { oa[qa][ra] = 1; });
});
(la.uids || []).forEach(function (qa) { if (oa.uids.length < 200) oa.uids.push(qa); });
oa.fundidas = (oa.fundidas || 1) + 1;
ca[ka] = null;
});
da = ja;
}
ga();
var ha = da.map(function (ia) {
var ja = ca[ia];
ja.grupo = D(ja);
var ka = ja._descrVistas ? Object.keys(ja._descrVistas) : [];
ja.descricaoVariantes = ka.length;
if (ka.length > 1) ja.descricaoOutras = ka.slice(0, 6);
delete ja._descrVistas;
if (!(ja.quantidade > 0)) { ja.quantidade = ja.n; ja.unidade = ja.unidade || 'un'; ja.fonteQtd = 'contagem'; }
else if (ja.nSemMedida > 0) {
ja.fonteQtd = 'parcial';
ja.faltamMedida = ja.nSemMedida;
}
var la = ja._famVistas ? Object.keys(ja._famVistas) : [];
var ma = ja._sisVistos ? Object.keys(ja._sisVistos) : [];
ja.familiasReunidas = la.length;
if (la.length > 1) ja.familiasOutras = la.slice(0, 6);
ja.sistemasReunidos = ma.length;
if (ma.length > 1) ja.sistemasOutros = ma.slice(0, 6);
delete ja._famVistas; delete ja._sisVistos;
if (h(ja.tipo) && ja.unidade === 'm' && ja.fonteQtd !== 'parcial' && ja.quantidade > 0) {
ja.barraM = f;
ja.barras = j(ja.quantidade);
}
return ja;
}).sort(function (ia, ja) { return ja.n - ia.n || ia.familia.localeCompare(ja.familia); });
return {
pecas: ha,
resumo: {
elementos: fa, pecas: ha.length, semFamilia: ea,
porContagem: ha.filter(function (ia) { return ia.fonteQtd === 'contagem'; }).length,
semDisciplina: ha.filter(function (ia) { return !ia.disciplina; }).length,
linhasFundidas: ha.filter(function (ia) { return ia.familiasReunidas > 1 || ia.sistemasReunidos > 1; }).length,
barraM: f,
metrosTubo: ha.reduce(function (ia, ja) { return ia + (ja.barras ? ja.quantidade : 0); }, 0),
barrasTubo: ha.reduce(function (ia, ja) { return ia + (ja.barras || 0); }, 0),
comDescricao: ha.filter(function (ia) { return !!ia.descricao; }).length,
descricaoDivergente: ha.filter(function (ia) { return ia.descricaoVariantes > 1; }).length
}
};
}
var K = 30;
function L(aa, ba) {
if (!aa) return 1;
var ca = aa[ba];
if (!(ca > 0)) return 1.6;
var da = Math.log((aa._n || 1000) / ca);
return da < 0.2 ? 0.2 : (da > 3 ? 3 : da);
}
function M(aa, ba, ca, da) {
var ea = String(ba.descricao || '');
var fa = e(ea).replace(/[_\-.,;:/()\[\]"]/g, ' ');
var ga = {};
fa.split(/\s+/).forEach(function (qa) { if (qa.length >= 3) ga[qa] = 1; });
function ha(qa) { return L(da, qa); }
var ia = 0, ja = 0, ka = 0;
aa.termos.forEach(function (qa) { ja += ha(qa); });
if (!ja) ja = 1;
aa.termos.forEach(function (qa) {
if (ga[qa]) { ia += ha(qa); return; }
var ra = ca && ca[qa];
if (!ra) return;
var sa = Array.isArray(ra) ? ra : [ra];
for (var ta = 0; ta < sa.length; ta++) {
var ua = e(sa[ta]);
if (ga[ua] || new RegExp('\\b' + ua.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').test(fa)) { ia += ha(qa); ka++; return; }
}
});
var la = Math.round((ia / ja) * 100);
var ma = l(ea);
var na = m(aa.dims, ma);
if (na === 'diverge') la = Math.max(0, la - 60);
var oa = aa.unidade;
if (aa.fonteQtd === 'contagem' && h(aa.tipo)) oa = 'm';
var pa = (aa.fonteQtd === 'contagem' && !h(aa.tipo))
? 'muda' : p(oa, ba.unidade);
if (pa === 'diverge') la = Math.max(0, la - 80);
return { conf: la, achou: ia, tot: ja, viaSinonimo: ka, dim: na, uni: pa, dimAlvo: ma };
}
function N(aa) { return /^IFC(PIPE|FLOW|DUCT|VALVE)/.test(String(aa || '').toUpperCase()); }
function O(aa) {
var ba = aa.dims || {};
if (aa.bitolaPar && aa.bitolaPar.length > 1) return false;
if (N(aa.tipo)) return !((ba.bitola || []).length || (ba.pol || []).length);
return !!ba.vazio;
}
function P(aa, ba, ca) {
ca = ca || {};
var da = ca.sinonimos || null;
var ea = (ba || []).map(function (ka) {
var la = ka.item || ka;
var ma = M(aa, la, da, ca.peso || null);
return {
item: la, fonte: ka.fonte || la.fonte || '',
conf: ma.conf, dim: ma.dim, uni: ma.uni, achou: ma.achou, de: ma.tot, viaSinonimo: ma.viaSinonimo,
tipoPeca: u(aa.tipoPeca, s(la.descricao)),
serie: w(aa.serie, v(la.descricao))
};
}).filter(function (ka) { return ka.conf > 0; })
.sort(function (ka, la) {
var ma = { confere: 0, muda: 1, diverge: 2 };
function na(sa) {
var ta = 0;
if (sa.tipoPeca === 'diverge') ta++;
if (sa.serie === 'diverge') ta++;
if (sa.uni === 'diverge') ta++;
if (sa.dim === 'diverge') ta++;
return ta;
}
var oa = ka.conf < K ? 1 : 0, pa = la.conf < K ? 1 : 0;
if (oa !== pa) return oa - pa;
var qa = na(ka), ra = na(la);
if (qa !== ra) return qa - ra;
if (la.conf !== ka.conf) return la.conf - ka.conf;
if (ma[ka.uni] !== ma[la.uni]) return ma[ka.uni] - ma[la.uni];
if (ma[ka.dim] !== ma[la.dim]) return ma[ka.dim] - ma[la.dim];
if (ma[ka.tipoPeca] !== ma[la.tipoPeca]) return ma[ka.tipoPeca] - ma[la.tipoPeca];
return (ma[ka.serie] - ma[la.serie]);
});
var fa = ea.filter(function (ka) { return ka.conf >= K; });
var ga = 'pendente', ha = '';
if (!aa.temFamilia && !aa.descricao) {
ga = 'pendente';
ha = 'a peça não traz nome de família no modelo — só o rótulo genérico do tipo, que é igual para dezenas de peças diferentes';
} else if (!fa.length) {
ga = 'pendente';
ha = 'nenhum insumo da base ficou acima do mínimo de confiança';
} else {
var ia = fa[0];
var ja = fa.filter(function (ka) {
return ka.conf === ia.conf && ka.tipoPeca === ia.tipoPeca;
});
if (ia.tipoPeca === 'diverge') {
ga = 'ambiguo';
ha = 'o melhor candidato é ' + z(s(ia.item.descricao)) +
' e o modelo pede ' + z(aa.tipoPeca) +
' — confira na lista ou busque o item na base';
} else if (ia.serie === 'diverge') {
ga = 'ambiguo';
ha = 'o melhor candidato é ' + x(v(ia.item.descricao)) +
' e o modelo pede ' + x(aa.serie) +
' — confira na lista ou busque o item na base';
} else if (ia.uni === 'diverge') {
ga = 'ambiguo';
ha = 'o melhor candidato é vendido em ' + (ia.item.unidade || '?') +
' e o modelo mediu em ' + (aa.unidade || '?') + ' — são coisas diferentes';
} else if (ia.dim === 'diverge') {
ga = 'ambiguo';
ha = 'o melhor candidato tem outra bitola/medida — a do modelo é ' + Q(aa.dims, aa.bitolaPar);
} else if (ja.length > 1) {
ga = 'ambiguo';
ha = ja.length + ' insumos empatam em ' + ia.conf + '%' +
(ja.some(function (ka) { return ka.dim === 'muda'; }) ? ' e nenhum declara a medida que decidiria' : '');
} else if (O(aa)) {
ga = 'ambiguo';
ha = 'não dá para confirmar a bitola: o modelo não a traz para esta peça';
} else if (ia.dim === 'muda') {
ga = 'ambiguo';
ha = 'o insumo não declara a medida que o modelo traz (' + Q(aa.dims, aa.bitolaPar) + ')';
} else {
ga = 'ok';
ha = 'nome e medida conferem (' + Q(aa.dims, aa.bitolaPar) + ')';
if (aa.descricao && !aa.temFamilia) ha += ' — nome vindo da Descrição do modelo, que é a única que esta peça traz';
else if (aa.dims && aa.dims.deDescricao) ha += ' — a medida veio da Descrição do modelo, não da geometria';
}
}
return { candidatos: ea.slice(0, ca.max || 8), status: ga, porque: ha, empate: fa.length ? fa.filter(function (ka) { return ka.conf === fa[0].conf && ka.tipoPeca === fa[0].tipoPeca; }).length : 0 };
}
function Q(aa, ba) {
if (ba && ba.length > 1) return 'reducao ' + ba.join(' x ') + ' mm';
if (!aa || aa.vazio) return 'sem medida';
var ca = [];
if (aa.bitola.length) ca.push('DN ' + aa.bitola.join('/'));
if (aa.pol.length) ca.push(aa.pol.map(function (da) { return R(da); }).join('/') + '"');
if (aa.trio.length) ca.push(aa.trio.join(' '));
if (aa.graus.length) ca.push(aa.graus.join('/') + '°');
if (aa.litros.length) ca.push(aa.litros.join('/') + ' L');
return ca.join(' · ');
}
function R(aa) {
var ba = Math.floor(aa), ca = aa - ba;
var da = { 0.25: '1/4', 0.5: '1/2', 0.75: '3/4', 0.125: '1/8', 0.375: '3/8', 0.625: '5/8' };
var ea = null;
for (var fa in da) if (Math.abs(ca - parseFloat(fa)) < 0.01) ea = da[fa];
if (!ea) return String(Math.round(aa * 100) / 100);
return (ba ? ba + ' ' : '') + ea;
}
var S = 4;
var T = /reduc|reduç|bucha\s*de\s*red|adaptador|te[_\s-]*reduc|luva\s*de\s*red/i;
function U(aa) { return /TERMINAL$/.test(String(aa || '').toUpperCase()); }
function V(aa, ba) {
ba = ba || {};
var ca = ba.portaDe || {}, da = ba.ligacao || {}, ea = ba.portasDe || {};
var fa = {}, ga = 0;
(aa || []).forEach(function (la) {
if (!la || !la.uid) return;
fa[la.uid] = {
uid: la.uid, tipo: la.tipo || '', familia: la.familia || '',
mm: la.bitolaMm > 0 ? [la.bitolaMm] : [],
fonte: la.bitolaMm > 0 ? 'geometria' : '',
saltos: la.bitolaMm > 0 ? 0 : -1,
reducao: false,
parcial: false,
declaraTransicao: T.test(la.familia || ''),
foraDaBitola: U(la.tipo)
};
if (!ea[la.uid]) ga++;
});
function ha(la) {
var ma = ea[la] || [], na = [];
for (var oa = 0; oa < ma.length; oa++) {
var pa = da[ma[oa]];
if (pa == null) continue;
var qa = ca[pa];
if (qa && qa !== la) na.push(qa);
}
return na;
}
var ia = true, ja = 0;
while (ia && ja < S) {
ia = false; ja++;
Object.keys(fa).forEach(function (la) {
var ma = fa[la];
if (ma.foraDaBitola) return;
if (ma.fonte && !(ma.reducao && ma.parcial)) return;
var na = {};
ha(la).forEach(function (ra) {
var sa = fa[ra];
if (!sa || !sa.fonte || sa.reducao || sa.mm.length !== 1) return;
if (sa.saltos >= ja) return;
na[sa.mm[0]] = 1;
});
var oa = Object.keys(na).map(Number).sort(function (ra, sa) { return ra - sa; });
if (!oa.length) return;
if (ma.reducao && ma.parcial) {
var pa = {};
ma.mm.concat(oa).forEach(function (ra) { pa[ra] = 1; });
var qa = Object.keys(pa).map(Number).sort(function (ra, sa) { return ra - sa; });
if (qa.length > ma.mm.length) {
ma.mm = qa; ma.saltos = ja; ia = true;
if (qa.length > 1) ma.parcial = false;
}
return;
}
if (oa.length > 1) {
ma.mm = oa; ma.fonte = 'topologia'; ma.reducao = true; ma.saltos = ja; ia = true;
return;
}
if (ma.declaraTransicao) {
ma.mm = oa; ma.fonte = 'topologia'; ma.reducao = true; ma.parcial = true;
ma.saltos = ja; ia = true;
return;
}
ma.mm = oa; ma.fonte = 'topologia'; ma.saltos = ja; ia = true;
});
}
var ka = { geometria: 0, topologia: 0, reducao: 0, reducaoParcial: 0, terminal: 0, semBitola: 0, semTopologia: ga, ondas: ja };
Object.keys(fa).forEach(function (la) {
var ma = fa[la];
if (ma.fonte === 'geometria') ka.geometria++;
else if (ma.reducao) { ka.topologia++; ka.reducao++; if (ma.parcial) ka.reducaoParcial++; }
else if (ma.fonte === 'topologia') ka.topologia++;
else if (ma.foraDaBitola) ka.terminal++;
else ka.semBitola++;
});
return { porUid: fa, resumo: ka };
}
function W(aa, ba) {
(aa || []).forEach(function (ca) {
var da = ba && ba.porUid && ba.porUid[ca.uid];
if (!da || !da.fonte) return;
ca.fonteBitola = da.fonte;
if (da.reducao) { ca.bitolaPar = da.mm.slice(); ca.bitolaMm = 0; }
else if (!(ca.bitolaMm > 0)) ca.bitolaMm = da.mm[0];
});
return aa;
}
function X(aa) {
var ba = String(aa == null ? '' : aa).replace(/[\r\n\t]+/g, ' ').trim();
return /^[=+\-@]/.test(ba) ? "'" + ba : ba;
}
function Y(aa, ba) {
ba = ba || {};
var ca = [], da = 0;
(aa || []).forEach(function (ea) {
var fa = ba[ea.chave];
var ga = !!(fa && fa.codigo);
if (!ga) da++;
var ha = ga ? fa.descricao : (ea.descricao || ea.familia || ea.rotulo || 'peça do modelo');
var ia = Q(ea.dims, ea.bitolaPar);
var ja = (ea.barras > 0) ? (' · ' + ea.barras + ' barra' + (ea.barras > 1 ? 's' : '') +
' de ' + (ea.barraM || f) + ' m') : '';
ca.push({
codigo: ga ? String(fa.codigo) : '',
descricao: X(ha + (!ga && ia !== 'sem medida' ? ' — ' + ia : '') + ja),
unidade: (ga && fa.unidade) || ea.unidade || 'un',
quantidade: ea.quantidade,
precoRef: ga ? (Number(fa.custoUnitario) || 0) : 0,
categoria: 'MAT',
fonte: ga ? (fa.fonte || '') : '',
pendente: !ga,
origemBim: {
chave: ea.chave, familia: ea.familia, tipo: ea.tipo,
sistema: ea.sistemaIfc || '', subsistema: ea.subsistema || '',
bitolaMm: ea.bitolaMm || 0, bitolaPar: ea.bitolaPar || null,
fonteBitola: ea.fonteBitola || '', fonteQtd: ea.fonteQtd,
faltamMedida: ea.faltamMedida || 0, pecas: ea.n,
barras: ea.barras || 0, barraM: ea.barras ? (ea.barraM || f) : 0,
familiasReunidas: ea.familiasReunidas || 1,
familias: (ea.familiasOutras && ea.familiasOutras.length) ? ea.familiasOutras.slice() : null,
sistemas: (ea.sistemasOutros && ea.sistemasOutros.length) ? ea.sistemasOutros.slice() : null,
descricao: ea.descricao || '', descricaoFonte: ea.descricaoFonte || ''
}
});
});
return {
itens: ca,
pendentes: da,
totalParcial: da > 0
};
}
function Z(aa) {
var ba = Q(aa.dims, aa.bitolaPar);
return {
descricao: X((aa.descricao || aa.familia) + (ba !== 'sem medida' ? ' — ' + ba : '')),
unidade: aa.unidade || 'un',
categoria: 'MAT',
preco: 0,
origemBim: { chave: aa.chave, familia: aa.familia, tipo: aa.tipo, bitolaMm: aa.bitolaMm || 0,
descricao: aa.descricao || '' }
};
}
function _(aa) {
var ba = { _n: (aa || []).length || 1 };
(aa || []).forEach(function (ca) {
var da = ca.item || ca, ea = {};
e(String(da.descricao || '')).replace(/[^a-z0-9]+/g, ' ').split(' ').forEach(function (fa) {
if (fa.length < 3 || ea[fa]) return;
ea[fa] = 1; ba[fa] = (ba[fa] || 0) + 1;
});
});
return ba;
}
var $ = {
levantar: J,
casar: P,
paraRequisicao: Y,
paraInsumoProprio: Z,
bitolasPorTopologia: V,
aplicarTopologia: W,
seguro: X,
dimsDe: l,
pesosDe: _,
termosDe: F,
compararDims: m,
compararUnidade: p,
grandezaDaUnidade: o,
disciplinaDe: I,
subsistemaDe: H,
partir: k,
resumoDim: Q,
MIN_CONF: K,
BARRA_M: f,
barrasDe: j,
grupoDeCompra: D,
rotuloGrupo: E,
tipoDaDescricao: s,
tipoDaFamilia: t,
rotuloTipo: z,
ehSegmento: h
};
a.BimPeca = $;
if (typeof module !== "undefined" && module.exports) module.exports = $;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
