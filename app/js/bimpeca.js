/*RA:6cc9e29c41c22ab83b23e61e0c0e0a54:cf7f11657e6a6775088c3e000febf3a2*/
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
function d(ba) {
return String(ba == null ? '' : ba)
.replace(/[àáâãäå]/gi, 'a').replace(/[èéêë]/gi, 'e').replace(/[ìíîï]/gi, 'i')
.replace(/[òóôõö]/gi, 'o').replace(/[ùúûü]/gi, 'u').replace(/[ç]/gi, 'c')
.replace(/[ñ]/gi, 'n');
}
function e(ba) { return d(ba).toLowerCase().replace(/\s+/g, ' ').trim(); }
var f = 6;
var g = { IFCFLOWSEGMENT: 1, IFCPIPESEGMENT: 1, IFCDUCTSEGMENT: 1 };
function h(ba) { return !!g[String(ba || '').toUpperCase()]; }
var i = 1e-9;
function j(ba) {
var ca = Number(ba);
if (!isFinite(ca) || ca <= 0) return 0;
return Math.ceil(ca / f - i);
}
function k(ba) {
var ca = String(ba == null ? '' : ba).trim();
var da = ca.indexOf(':');
var ea = da >= 0 ? ca.slice(0, da) : ca;
var fa = da >= 0 ? ca.slice(da + 1) : '';
if (e(fa) === e(ea)) fa = '';
var ga = '';
var ha = /^([A-Za-z]{2,5})_/.exec(ea);
if (ha && b[ha[1].toUpperCase()]) ga = ha[1].toUpperCase();
return { esquerda: ea, direita: fa, prefixo: ga };
}
function l(ba) {
var ca = ' ' + d(String(ba == null ? '' : ba)).toLowerCase()
.replace(/[Øø]/g, ' ') + ' ';
var da = { dn: [], pol: [], mm: [], trio: [], graus: [], litros: [] };
function ea(ha, ia) { ca = ca.replace(ha, function () { ia.apply(null, arguments); return ' '; }); }
function fa(ha) {
var ia = {}, ja = 0;
for (var ka = 0; ka < ha.length; ka++) { if (!ia[ha[ka]]) { ia[ha[ka]] = 1; ja++; } }
if (ja > 1) da.reducaoTexto = true;
}
ea(/\bdn\s*(\d+)\s*x\s*(\d+)(?:\s*x\s*(\d+))?\s*mm\b/g, function (ha, ia, ja, ka) {
var la = [ia, ja, ka].filter(Boolean).map(function (ma) { return parseInt(ma, 10); });
la.forEach(function (ma) { da.dn.push(ma); });
fa(la);
});
ea(/(\d+)\s*x\s*(\d+)(?:\s*x\s*(\d+))?\s*mm\b/g, function (ha, ia, ja, ka) {
var la = [ia, ja, ka].filter(Boolean).map(function (ma) { return parseInt(ma, 10); });
la.forEach(function (ma) { da.mm.push(ma); });
fa(la);
});
ea(/(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)(?:\s*x\s*(\d+(?:[.,]\d+)?))?/g, function (ha, ia, ja, ka) {
var la = [ia, ja, ka].filter(Boolean).map(function (ma) { return parseFloat(String(ma).replace(',', '.')); });
da.trio.push(la.join('x'));
});
ea(/(\d+)\s+(\d+)\s*\/\s*(\d+)\s*"/g, function (ha, ia, ja, ka) { da.pol.push(parseInt(ia, 10) + parseInt(ja, 10) / parseInt(ka, 10)); });
ea(/(\d+)\s*\/\s*(\d+)\s*"/g, function (ha, ia, ja) { da.pol.push(parseInt(ia, 10) / parseInt(ja, 10)); });
ea(/(\d+)\s*"/g, function (ha, ia) { da.pol.push(parseInt(ia, 10)); });
ea(/\bdn\s*(\d+)/g, function (ha, ia) { da.dn.push(parseInt(ia, 10)); });
ea(/(\d+(?:[.,]\d+)?)\s*mm\b/g, function (ha, ia) { da.mm.push(Math.round(parseFloat(String(ia).replace(',', '.')))); });
ea(/(\d+)\s*(?:graus|grau|[°º])/g, function (ha, ia) { da.graus.push(parseInt(ia, 10)); });
ea(/(\d+(?:[.,]\d+)?)\s*(?:l|litros?)\b/g, function (ha, ia) { da.litros.push(Math.round(parseFloat(String(ia).replace(',', '.')))); });
var ga = {};
da.dn.concat(da.mm).forEach(function (ha) { if (ha > 0) ga[ha] = 1; });
da.bitola = Object.keys(ga).map(Number).sort(function (ha, ia) { return ha - ia; });
da.pol = da.pol.filter(function (ha) { return ha > 0 && ha <= 24; })
.sort(function (ha, ia) { return ha - ia; });
da.trio = da.trio.filter(function (ha, ia, ja) { return ja.indexOf(ha) === ia; });
da.graus = da.graus.filter(function (ha, ia, ja) { return ja.indexOf(ha) === ia; }).sort();
da.litros = da.litros.filter(function (ha, ia, ja) { return ja.indexOf(ha) === ia; }).sort();
da.vazio = !da.bitola.length && !da.pol.length && !da.trio.length && !da.graus.length && !da.litros.length;
return da;
}
function m(ba, ca) {
if (!ba || !ca || ba.vazio || ca.vazio) return 'muda';
var da = !!ba.reducaoTexto || (ba.bitola || []).length > 1;
var ea = !!ca.reducaoTexto || (ca.bitola || []).length > 1;
if (da !== ea) return 'diverge';
var fa = ['bitola', 'pol', 'trio', 'graus', 'litros'];
var ga = false, ha = true;
for (var ia = 0; ia < fa.length; ia++) {
var ja = fa[ia], ka = ba[ja] || [], la = ca[ja] || [];
if (!ka.length || !la.length) continue;
ga = true;
var ma = false;
for (var na = 0; na < ka.length; na++) {
for (var oa = 0; oa < la.length; oa++) {
if (ja === 'pol') { if (Math.abs(ka[na] - la[oa]) < 0.01) ma = true; }
else if (String(ka[na]) === String(la[oa])) ma = true;
}
}
if (!ma) ha = false;
}
if (!ga) return 'muda';
return ha ? 'confere' : 'diverge';
}
var n = {
m: 'comprimento', ml: 'comprimento', cm: 'comprimento', mm: 'comprimento',
m2: 'area', 'm²': 'area', m3: 'volume', 'm³': 'volume',
un: 'contagem', und: 'contagem', 'un.': 'contagem', pc: 'contagem', pç: 'contagem',
cj: 'contagem', par: 'contagem', kg: 'massa', t: 'massa', l: 'volume', h: 'tempo'
};
function o(ba) {
var ca = e(ba).replace(/[.\s]/g, '');
return n[ca] || n[ca.replace('2', '²').replace('3', '³')] || '';
}
function h(ba) {
return /^IFC(PIPESEGMENT|DUCTSEGMENT|FLOWSEGMENT|CABLESEGMENT|CABLECARRIERSEGMENT)/.test(String(ba || '').toUpperCase());
}
function p(ba, ca) {
var da = o(ba), ea = o(ca);
if (!da || !ea) return 'muda';
return da === ea ? 'confere' : 'diverge';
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
function r(ba) {
var ca = ' ' + e(ba).replace(/[_\-.,;:/()\[\]"]/g, ' ') + ' ';
var da = '', ea = Infinity, fa = 0, ga = {};
for (var ha = 0; ha < q.length; ha++) {
var ia = q[ha][1].exec(ca);
if (!ia) continue;
if (!ga[q[ha][0]]) { ga[q[ha][0]] = 1; fa++; }
if (ia.index < ea) { ea = ia.index; da = q[ha][0]; }
}
return { tipo: da, quantos: fa };
}
function s(ba) { return r(ba).tipo; }
function t(ba) {
var ca = r(ba);
return ca.quantos === 1 ? ca.tipo : '';
}
function u(ba, ca) {
if (!ba || !ca) return 'muda';
return ba === ca ? 'confere' : 'diverge';
}
function v(ba) {
var ca = ' ' + e(ba).replace(/[_\-.,;:/()\[\]"]/g, ' ') + ' ';
if (/\bserie\s+refor/.test(ca) || /\bserie\s+r\b/.test(ca)) return 'reforcada';
if (/\bserie\s+normal\b/.test(ca)) return 'normal';
return '';
}
function w(ba, ca) {
if (!ba || !ca) return 'muda';
return ba === ca ? 'confere' : 'diverge';
}
function x(ba) { return ba === 'reforcada' ? 'série reforçada (R)' : ba === 'normal' ? 'série normal' : '?'; }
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
function z(ba) { return y[ba] || ('"' + (ba || '?') + '"'); }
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
function D(ba) {
if (!ba) return 'outros';
var ca = A[ba.tipoPeca];
if (ca) return ca;
return B[String(ba.tipo || '').toUpperCase()] || 'outros';
}
function E(ba) { return C[ba] || 'Outros'; }
function F(ba, ca) {
var da = k(ba);
var ea = (da.esquerda + ' ' + da.direita + ' ' + (ca || ''));
if (da.prefixo) ea = ea.replace(new RegExp('\\b' + da.prefixo + '_', 'gi'), ' ');
ea = ea.replace(/\bAN_/gi, ' ');
var fa = e(ea).replace(/[_\-.,;:/()\[\]"]/g, ' ').split(/\s+/);
var ga = {}, ha = [];
for (var ia = 0; ia < fa.length; ia++) {
var ja = fa[ia];
if (!ja || ja.length < 3) continue;
if (/\d/.test(ja) && /^[\d.,x]+(mm|cm|m)?$/i.test(ja)) continue;
if (c[ja]) continue;
if (/^\d+$/.test(ja)) continue;
if (ga[ja]) continue;
ga[ja] = 1; ha.push(ja);
}
return ha;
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
function H(ba) {
var ca = e(ba);
if (!ca) return '';
if (/agua\s*fria|af\b/.test(ca)) return 'agua-fria';
if (/agua\s*quente/.test(ca)) return 'agua-quente';
if (/gordura/.test(ca)) return 'esgoto-gordura';
if (/ventila/.test(ca)) return 'esgoto-ventilacao';
if (/sabao|secundari/.test(ca)) return 'esgoto-secundario';
if (/esgoto|sanitar/.test(ca)) return 'esgoto';
if (/pluvial|chuva|drenagem/.test(ca)) return 'pluvial';
if (/incendio|hidrante|sprinkler/.test(ca)) return 'incendio';
if (/gas\b/.test(ca)) return 'gas';
if (/eletric|energia|iluminac|tomada/.test(ca)) return 'eletrica';
return '';
}
function I(ba) {
var ca = H(ba.sistemaIfc);
if (ca) return { disciplina: ca === 'eletrica' ? 'eletrica' : 'hidraulica', subsistema: ca, origem: 'sistema-do-projeto' };
var da = k(ba.familia).prefixo;
if (da && b[da]) {
var ea = b[da];
var fa = (ea === 'eletrica') ? 'eletrica' : 'hidraulica';
return { disciplina: fa, subsistema: ea, origem: 'prefixo-da-familia' };
}
var ga = G[String(ba.tipo || '').toUpperCase()];
if (ga) return { disciplina: ga, subsistema: '', origem: 'classe-ifc' };
return { disciplina: '', subsistema: '', origem: 'nao-classificado' };
}
function J(ba, ca) {
ca = ca || {};
var da = {}, ea = [];
var fa = 0, ga = 0;
(ba || []).forEach(function (ja) {
if (!ja) return;
var ka = ja.n || 1;
ga += ka;
var la = String(ja.familia || '').trim();
var ma = !!la;
if (!ma) { fa += ka; }
var na = String(ja.descricao || '').trim();
var oa = I(ja);
if (ca.disciplina && oa.disciplina !== ca.disciplina) return;
if (ca.subsistema && oa.subsistema !== ca.subsistema) return;
var pa = (ja.bitolaPar && ja.bitolaPar.length) ? ja.bitolaPar.join('x') : '';
var qa = oa.subsistema || String(ja.sistemaIfc || '');
var ra = String(ja.tipo || '?') + '|' + (la || '(sem familia)') + '|' + qa +
(ja.bitolaMm > 0 ? '|DN' + ja.bitolaMm : '') + (pa ? '|RED' + pa : '') +
(ja.familiaRef ? '|F' + ja.familiaRef : '');
var sa = da[ra];
if (!sa) {
var ta = k(la);
var ua = l(la);
if (ja.bitolaMm > 0) {
if (ua.bitola.indexOf(ja.bitolaMm) < 0) ua.bitola.push(ja.bitolaMm);
ua.bitola.sort(function (za, Aa) { return za - Aa; });
ua.vazio = false;
ua.bitolaMedida = ja.bitolaMm;
}
if (ua.vazio && !pa && na) {
var va = l(na);
if (!va.vazio) { ua = va; ua.deDescricao = true; }
}
if (!pa && na) {
var wa = l(na);
['graus', 'litros', 'pol', 'trio'].forEach(function (za) {
if (!ua[za].length && wa[za].length) {
ua[za] = wa[za].slice();
ua.vazio = false;
(ua.deDescricaoEm = ua.deDescricaoEm || []).push(za);
}
});
if (!ua.bitola.length && wa.bitola.length) {
ua.bitola = wa.bitola.slice();
ua.vazio = false;
(ua.deDescricaoEm = ua.deDescricaoEm || []).push('bitola');
}
}
sa = da[ra] = {
chave: ra, familia: la, temFamilia: ma,
ficha: ja.ficha || null,
descricao: na, descricaoFonte: na ? String(ja.descricaoFonte || '') : '',
tipoPeca: na ? s(na) : t(la),
serie: v(na || la),
tipo: String(ja.tipo || ''), rotulo: String(ja.nome || ''),
sistemaIfc: String(ja.sistemaIfc || ''),
disciplina: oa.disciplina, subsistema: oa.subsistema, origemDisciplina: oa.origem,
termos: F(la, na), dims: ua, bitolaMm: ja.bitolaMm || 0,
bitolaPar: pa ? ja.bitolaPar.slice() : null,
fonteBitola: ja.fonteBitola || (ja.bitolaMm > 0 ? 'geometria' : ''),
nomeCurto: ta.esquerda, variante: ta.direita,
n: 0, quantidade: 0, unidade: '', fonteQtd: 'contagem', uids: []
};
ea.push(ra);
}
sa.n += ka;
if (!sa._famVistas) sa._famVistas = {};
if (la) sa._famVistas[la] = 1;
if (!sa._sisVistos) sa._sisVistos = {};
if (ja.sistemaIfc) sa._sisVistos[String(ja.sistemaIfc)] = 1;
if (na) {
sa.nComDescricao = (sa.nComDescricao || 0) + ka;
if (!sa._descrVistas) sa._descrVistas = {};
sa._descrVistas[na] = 1;
if (!sa.descricao) {
sa.descricao = na;
sa.descricaoFonte = String(ja.descricaoFonte || '');
sa.termos = F(sa.familia, na);
sa.tipoPeca = s(na);
sa.serie = v(na) || sa.serie;
if (sa.dims.vazio && !sa.bitolaPar) {
var xa = l(na);
if (!xa.vazio) { xa.deDescricao = true; sa.dims = xa; }
}
if (!sa.bitolaPar) {
var ya = l(na);
['graus', 'litros', 'pol', 'trio', 'bitola'].forEach(function (za) {
if (!sa.dims[za].length && ya[za].length) {
sa.dims[za] = ya[za].slice();
sa.dims.vazio = false;
(sa.dims.deDescricaoEm = sa.dims.deDescricaoEm || []).push(za);
}
});
}
}
} else {
sa.nSemDescricao = (sa.nSemDescricao || 0) + ka;
}
if (ja.quantidade > 0 && ja.unidade) {
sa.quantidade += ja.quantidade; sa.unidade = ja.unidade;
sa.nMedidos = (sa.nMedidos || 0) + ka;
if (sa.fonteQtd !== 'parcial') sa.fonteQtd = ja.fonteQtd || 'ifc';
} else {
sa.nSemMedida = (sa.nSemMedida || 0) + ka;
}
if (ja.uid && sa.uids.length < 200) sa.uids.push(ja.uid);
});
function ha() {
var ja = {}, ka = [];
ea.forEach(function (la) {
var ma = da[la];
if (!ma) return;
var na = ma.descricao ? e(ma.descricao) : '';
if (!na) { ka.push(la); return; }
var oa = na + (ma.bitolaMm > 0 ? '|DN' + ma.bitolaMm : '') +
(ma.bitolaPar ? '|RED' + ma.bitolaPar.join('x') : '');
var pa = ja[oa];
if (!pa) { ja[oa] = ma; ka.push(la); return; }
if (ma.unidade && pa.unidade && ma.unidade !== pa.unidade) { ka.push(la); return; }
if (JSON.stringify(pa.ficha || null) !== JSON.stringify(ma.ficha || null)) pa.ficha = null;
var qa = pa.quantidade > 0;
pa.n += ma.n;
pa.quantidade += ma.quantidade;
if (!pa.unidade && ma.unidade) pa.unidade = ma.unidade;
if (!qa && ma.quantidade > 0) pa.fonteQtd = ma.fonteQtd;
pa.nMedidos = (pa.nMedidos || 0) + (ma.nMedidos || 0);
pa.nSemMedida = (pa.nSemMedida || 0) + (ma.nSemMedida || 0);
pa.nComDescricao = (pa.nComDescricao || 0) + (ma.nComDescricao || 0);
pa.nSemDescricao = (pa.nSemDescricao || 0) + (ma.nSemDescricao || 0);
['_descrVistas', '_famVistas', '_sisVistos'].forEach(function (ra) {
if (!ma[ra]) return;
if (!pa[ra]) pa[ra] = {};
Object.keys(ma[ra]).forEach(function (sa) { pa[ra][sa] = 1; });
});
(ma.uids || []).forEach(function (ra) { if (pa.uids.length < 200) pa.uids.push(ra); });
pa.fundidas = (pa.fundidas || 1) + 1;
da[la] = null;
});
ea = ka;
}
ha();
var ia = ea.map(function (ja) {
var ka = da[ja];
ka.grupo = D(ka);
var la = ka._descrVistas ? Object.keys(ka._descrVistas) : [];
ka.descricaoVariantes = la.length;
if (la.length > 1) ka.descricaoOutras = la.slice(0, 6);
delete ka._descrVistas;
if (!(ka.quantidade > 0)) { ka.quantidade = ka.n; ka.unidade = ka.unidade || 'un'; ka.fonteQtd = 'contagem'; }
else if (ka.nSemMedida > 0) {
ka.fonteQtd = 'parcial';
ka.faltamMedida = ka.nSemMedida;
}
var ma = ka._famVistas ? Object.keys(ka._famVistas) : [];
var na = ka._sisVistos ? Object.keys(ka._sisVistos) : [];
ka.familiasReunidas = ma.length;
if (ma.length > 1) ka.familiasOutras = ma.slice(0, 6);
ka.sistemasReunidos = na.length;
if (na.length > 1) ka.sistemasOutros = na.slice(0, 6);
delete ka._famVistas; delete ka._sisVistos;
if (h(ka.tipo) && ka.unidade === 'm' && ka.fonteQtd !== 'parcial' && ka.quantidade > 0) {
ka.barraM = f;
ka.barras = j(ka.quantidade);
}
return ka;
}).sort(function (ja, ka) { return ka.n - ja.n || ja.familia.localeCompare(ka.familia); });
return {
pecas: ia,
resumo: {
elementos: ga, pecas: ia.length, semFamilia: fa,
porContagem: ia.filter(function (ja) { return ja.fonteQtd === 'contagem'; }).length,
semDisciplina: ia.filter(function (ja) { return !ja.disciplina; }).length,
linhasFundidas: ia.filter(function (ja) { return ja.familiasReunidas > 1 || ja.sistemasReunidos > 1; }).length,
barraM: f,
metrosTubo: ia.reduce(function (ja, ka) { return ja + (ka.barras ? ka.quantidade : 0); }, 0),
barrasTubo: ia.reduce(function (ja, ka) { return ja + (ka.barras || 0); }, 0),
comDescricao: ia.filter(function (ja) { return !!ja.descricao; }).length,
descricaoDivergente: ia.filter(function (ja) { return ja.descricaoVariantes > 1; }).length
}
};
}
var K = 30;
function L(ba, ca) {
if (!ba) return 1;
var da = ba[ca];
if (!(da > 0)) return 1.6;
var ea = Math.log((ba._n || 1000) / da);
return ea < 0.2 ? 0.2 : (ea > 3 ? 3 : ea);
}
function M(ba, ca, da, ea) {
var fa = String(ca.descricao || '');
var ga = e(fa).replace(/[_\-.,;:/()\[\]"]/g, ' ');
var ha = {};
ga.split(/\s+/).forEach(function (ra) { if (ra.length >= 3) ha[ra] = 1; });
function ia(ra) { return L(ea, ra); }
var ja = 0, ka = 0, la = 0;
ba.termos.forEach(function (ra) { ka += ia(ra); });
if (!ka) ka = 1;
ba.termos.forEach(function (ra) {
if (ha[ra]) { ja += ia(ra); return; }
var sa = da && da[ra];
if (!sa) return;
var ta = Array.isArray(sa) ? sa : [sa];
for (var ua = 0; ua < ta.length; ua++) {
var va = e(ta[ua]);
if (ha[va] || new RegExp('\\b' + va.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').test(ga)) { ja += ia(ra); la++; return; }
}
});
var ma = Math.round((ja / ka) * 100);
var na = l(fa);
var oa = m(ba.dims, na);
if (oa === 'diverge') ma = Math.max(0, ma - 60);
var pa = ba.unidade;
if (ba.fonteQtd === 'contagem' && h(ba.tipo)) pa = 'm';
var qa = (ba.fonteQtd === 'contagem' && !h(ba.tipo))
? 'muda' : p(pa, ca.unidade);
if (qa === 'diverge') ma = Math.max(0, ma - 80);
return { conf: ma, achou: ja, tot: ka, viaSinonimo: la, dim: oa, uni: qa, dimAlvo: na };
}
function N(ba) { return /^IFC(PIPE|FLOW|DUCT|VALVE)/.test(String(ba || '').toUpperCase()); }
function O(ba) {
var ca = ba.dims || {};
if (ba.bitolaPar && ba.bitolaPar.length > 1) return false;
if (N(ba.tipo)) return !((ca.bitola || []).length || (ca.pol || []).length);
return !!ca.vazio;
}
function P(ba, ca, da) {
da = da || {};
var ea = da.sinonimos || null;
var fa = (ca || []).map(function (la) {
var ma = la.item || la;
var na = M(ba, ma, ea, da.peso || null);
return {
item: ma, fonte: la.fonte || ma.fonte || '',
conf: na.conf, dim: na.dim, uni: na.uni, achou: na.achou, de: na.tot, viaSinonimo: na.viaSinonimo,
tipoPeca: u(ba.tipoPeca, s(ma.descricao)),
serie: w(ba.serie, v(ma.descricao))
};
}).filter(function (la) { return la.conf > 0; })
.sort(function (la, ma) {
var na = { confere: 0, muda: 1, diverge: 2 };
function oa(ta) {
var ua = 0;
if (ta.tipoPeca === 'diverge') ua++;
if (ta.serie === 'diverge') ua++;
if (ta.uni === 'diverge') ua++;
if (ta.dim === 'diverge') ua++;
return ua;
}
var pa = la.conf < K ? 1 : 0, qa = ma.conf < K ? 1 : 0;
if (pa !== qa) return pa - qa;
var ra = oa(la), sa = oa(ma);
if (ra !== sa) return ra - sa;
if (ma.conf !== la.conf) return ma.conf - la.conf;
if (na[la.uni] !== na[ma.uni]) return na[la.uni] - na[ma.uni];
if (na[la.dim] !== na[ma.dim]) return na[la.dim] - na[ma.dim];
if (na[la.tipoPeca] !== na[ma.tipoPeca]) return na[la.tipoPeca] - na[ma.tipoPeca];
return (na[la.serie] - na[ma.serie]);
});
var ga = fa.filter(function (la) { return la.conf >= K; });
var ha = 'pendente', ia = '';
if (!ba.temFamilia && !ba.descricao) {
ha = 'pendente';
ia = 'a peça não traz nome de família no modelo — só o rótulo genérico do tipo, que é igual para dezenas de peças diferentes';
} else if (!ga.length) {
ha = 'pendente';
ia = 'nenhum insumo da base ficou acima do mínimo de confiança';
} else {
var ja = ga[0];
var ka = ga.filter(function (la) {
return la.conf === ja.conf && la.tipoPeca === ja.tipoPeca;
});
if (ja.tipoPeca === 'diverge') {
ha = 'ambiguo';
ia = 'o melhor candidato é ' + z(s(ja.item.descricao)) +
' e o modelo pede ' + z(ba.tipoPeca) +
' — confira na lista ou busque o item na base';
} else if (ja.serie === 'diverge') {
ha = 'ambiguo';
ia = 'o melhor candidato é ' + x(v(ja.item.descricao)) +
' e o modelo pede ' + x(ba.serie) +
' — confira na lista ou busque o item na base';
} else if (ja.uni === 'diverge') {
ha = 'ambiguo';
ia = 'o melhor candidato é vendido em ' + (ja.item.unidade || '?') +
' e o modelo mediu em ' + (ba.unidade || '?') + ' — são coisas diferentes';
} else if (ja.dim === 'diverge') {
ha = 'ambiguo';
ia = 'o melhor candidato tem outra bitola/medida — a do modelo é ' + Q(ba.dims, ba.bitolaPar);
} else if (ka.length > 1) {
ha = 'ambiguo';
ia = ka.length + ' insumos empatam em ' + ja.conf + '%' +
(ka.some(function (la) { return la.dim === 'muda'; }) ? ' e nenhum declara a medida que decidiria' : '');
} else if (O(ba)) {
ha = 'ambiguo';
ia = 'não dá para confirmar a bitola: o modelo não a traz para esta peça';
} else if (ja.dim === 'muda') {
ha = 'ambiguo';
ia = 'o insumo não declara a medida que o modelo traz (' + Q(ba.dims, ba.bitolaPar) + ')';
} else if (ba.ficha && ba.ficha.codigo && ja.conf < 100) {
ha = 'ambiguo';
ia = 'o modelo pede ' + (ba.ficha.fabricante ? ba.ficha.fabricante + ' ' : '') + ba.ficha.codigo + ' e o insumo mais próximo não descreve exatamente essa peça';
} else {
ha = 'ok';
ia = 'nome e medida conferem (' + Q(ba.dims, ba.bitolaPar) + ')';
if (ba.descricao && !ba.temFamilia) ia += ' — nome vindo da Descrição do modelo, que é a única que esta peça traz';
else if (ba.dims && ba.dims.deDescricao) ia += ' — a medida veio da Descrição do modelo, não da geometria';
}
}
return { candidatos: fa.slice(0, da.max || 8), status: ha, porque: ia, empate: ga.length ? ga.filter(function (la) { return la.conf === ga[0].conf && la.tipoPeca === ga[0].tipoPeca; }).length : 0 };
}
function Q(ba, ca) {
if (ca && ca.length > 1) return 'reducao ' + ca.join(' x ') + ' mm';
if (!ba || ba.vazio) return 'sem medida';
var da = [];
if (ba.bitola.length) da.push('DN ' + ba.bitola.join('/'));
if (ba.pol.length) da.push(ba.pol.map(function (ea) { return R(ea); }).join('/') + '"');
if (ba.trio.length) da.push(ba.trio.join(' '));
if (ba.graus.length) da.push(ba.graus.join('/') + '°');
if (ba.litros.length) da.push(ba.litros.join('/') + ' L');
return da.join(' · ');
}
function R(ba) {
var ca = Math.floor(ba), da = ba - ca;
var ea = { 0.25: '1/4', 0.5: '1/2', 0.75: '3/4', 0.125: '1/8', 0.375: '3/8', 0.625: '5/8' };
var fa = null;
for (var ga in ea) if (Math.abs(da - parseFloat(ga)) < 0.01) fa = ea[ga];
if (!fa) return String(Math.round(ba * 100) / 100);
return (ca ? ca + ' ' : '') + fa;
}
var S = 4;
var T = /reduc|reduç|bucha\s*de\s*red|adaptador|te[_\s-]*reduc|luva\s*de\s*red/i;
function U(ba) { return /TERMINAL$/.test(String(ba || '').toUpperCase()); }
function V(ba, ca) {
ca = ca || {};
var da = ca.portaDe || {}, ea = ca.ligacao || {}, fa = ca.portasDe || {};
var ga = {}, ha = 0;
(ba || []).forEach(function (ma) {
if (!ma || !ma.uid) return;
ga[ma.uid] = {
uid: ma.uid, tipo: ma.tipo || '', familia: ma.familia || '',
mm: ma.bitolaMm > 0 ? [ma.bitolaMm] : [],
fonte: ma.bitolaMm > 0 ? 'geometria' : '',
saltos: ma.bitolaMm > 0 ? 0 : -1,
reducao: false,
parcial: false,
declaraTransicao: T.test(ma.familia || ''),
foraDaBitola: U(ma.tipo)
};
if (!fa[ma.uid]) ha++;
});
function ia(ma) {
var na = fa[ma] || [], oa = [];
for (var pa = 0; pa < na.length; pa++) {
var qa = ea[na[pa]];
if (qa == null) continue;
var ra = da[qa];
if (ra && ra !== ma) oa.push(ra);
}
return oa;
}
var ja = true, ka = 0;
while (ja && ka < S) {
ja = false; ka++;
Object.keys(ga).forEach(function (ma) {
var na = ga[ma];
if (na.foraDaBitola) return;
if (na.fonte && !(na.reducao && na.parcial)) return;
var oa = {};
ia(ma).forEach(function (sa) {
var ta = ga[sa];
if (!ta || !ta.fonte || ta.reducao || ta.mm.length !== 1) return;
if (ta.saltos >= ka) return;
oa[ta.mm[0]] = 1;
});
var pa = Object.keys(oa).map(Number).sort(function (sa, ta) { return sa - ta; });
if (!pa.length) return;
if (na.reducao && na.parcial) {
var qa = {};
na.mm.concat(pa).forEach(function (sa) { qa[sa] = 1; });
var ra = Object.keys(qa).map(Number).sort(function (sa, ta) { return sa - ta; });
if (ra.length > na.mm.length) {
na.mm = ra; na.saltos = ka; ja = true;
if (ra.length > 1) na.parcial = false;
}
return;
}
if (pa.length > 1) {
na.mm = pa; na.fonte = 'topologia'; na.reducao = true; na.saltos = ka; ja = true;
return;
}
if (na.declaraTransicao) {
na.mm = pa; na.fonte = 'topologia'; na.reducao = true; na.parcial = true;
na.saltos = ka; ja = true;
return;
}
na.mm = pa; na.fonte = 'topologia'; na.saltos = ka; ja = true;
});
}
var la = { geometria: 0, topologia: 0, reducao: 0, reducaoParcial: 0, terminal: 0, semBitola: 0, semTopologia: ha, ondas: ka };
Object.keys(ga).forEach(function (ma) {
var na = ga[ma];
if (na.fonte === 'geometria') la.geometria++;
else if (na.reducao) { la.topologia++; la.reducao++; if (na.parcial) la.reducaoParcial++; }
else if (na.fonte === 'topologia') la.topologia++;
else if (na.foraDaBitola) la.terminal++;
else la.semBitola++;
});
return { porUid: ga, resumo: la };
}
function W(ba, ca) {
(ba || []).forEach(function (da) {
var ea = ca && ca.porUid && ca.porUid[da.uid];
if (!ea || !ea.fonte) return;
da.fonteBitola = ea.fonte;
if (ea.reducao) { da.bitolaPar = ea.mm.slice(); da.bitolaMm = 0; }
else if (!(da.bitolaMm > 0)) da.bitolaMm = ea.mm[0];
});
return ba;
}
function X(ba) {
var ca = String(ba == null ? '' : ba).replace(/[\r\n\t]+/g, ' ').trim();
return /^[=+\-@]/.test(ca) ? "'" + ca : ca;
}
function Y(ba) {
var ca = ba.ficha, da = Number(ba.quantidade), ea, fa = [], ga = {}, ha, ia; if (!ca) return { txt: '', dados: null };
for (ha in ca) if (Object.prototype.hasOwnProperty.call(ca, ha)) ga[ha] = ca[ha];
ea = e(ba.unidade || 'un'); ea = (ea === 'un' || ea === 'und' || ea === 'pc' || ea === 'peca') && da > 0 && da % 1 === 0;
if (ca.codigo) fa.push('ref. ' + (ca.fabricante ? ca.fabricante + ' ' : '') + ca.codigo + (ca.equivalentes ? ' ou ' + ca.equivalentes.join(' ou ') : ''));
if (ca.foraDeLinha) fa.push('fora de linha: confirmar substituto');
if (ea && ca.porEmbalagem > 1) { ia = Math.ceil(da / ca.porEmbalagem); ga.embalagens = ia; ga.sobra = ia * ca.porEmbalagem - da; fa.push(ia + (ia > 1 ? ' embalagens de ' : ' embalagem de ') + ca.porEmbalagem + (ga.sobra ? ' (sobram ' + ga.sobra + ')' : '')); }
if (ea && ca.kg > 0) fa.push(String(Math.round(ca.kg * 10000) / 10000).replace('.', ',') + ' kg cada');
return { txt: fa.length ? ' · ' + fa.join(' · ') : '', dados: ga };
}
function Z(ba, ca) {
ca = ca || {};
var da = [], ea = 0;
(ba || []).forEach(function (fa) {
var ga = ca[fa.chave];
var ha = !!(ga && ga.codigo);
if (!ha) ea++;
var ia = ha ? ga.descricao : (fa.descricao || fa.familia || fa.rotulo || 'peça do modelo');
var ja = Q(fa.dims, fa.bitolaPar);
var ka = (fa.barras > 0) ? (' · ' + fa.barras + ' barra' + (fa.barras > 1 ? 's' : '') +
' de ' + (fa.barraM || f) + ' m') : '';
var la = Y(fa);
da.push({
codigo: ha ? String(ga.codigo) : '',
descricao: X(ia + (!ha && ja !== 'sem medida' ? ' — ' + ja : '') + ka + la.txt),
unidade: (ha && ga.unidade) || fa.unidade || 'un',
quantidade: fa.quantidade,
precoRef: ha ? (Number(ga.custoUnitario) || 0) : 0,
categoria: 'MAT',
fonte: ha ? (ga.fonte || '') : '',
pendente: !ha,
origemBim: {
chave: fa.chave, familia: fa.familia, tipo: fa.tipo,
sistema: fa.sistemaIfc || '', subsistema: fa.subsistema || '',
bitolaMm: fa.bitolaMm || 0, bitolaPar: fa.bitolaPar || null,
fonteBitola: fa.fonteBitola || '', fonteQtd: fa.fonteQtd,
faltamMedida: fa.faltamMedida || 0, pecas: fa.n,
barras: fa.barras || 0, barraM: fa.barras ? (fa.barraM || f) : 0,
ficha: la.dados,
familiasReunidas: fa.familiasReunidas || 1,
familias: (fa.familiasOutras && fa.familiasOutras.length) ? fa.familiasOutras.slice() : null,
sistemas: (fa.sistemasOutros && fa.sistemasOutros.length) ? fa.sistemasOutros.slice() : null,
descricao: fa.descricao || '', descricaoFonte: fa.descricaoFonte || ''
}
});
});
return {
itens: da,
pendentes: ea,
totalParcial: ea > 0
};
}
function _(ba) {
var ca = Q(ba.dims, ba.bitolaPar);
return {
descricao: X((ba.descricao || ba.familia) + (ca !== 'sem medida' ? ' — ' + ca : '')),
unidade: ba.unidade || 'un',
categoria: 'MAT',
preco: 0,
origemBim: { chave: ba.chave, familia: ba.familia, tipo: ba.tipo, bitolaMm: ba.bitolaMm || 0,
descricao: ba.descricao || '' }
};
}
function $(ba) {
var ca = { _n: (ba || []).length || 1 };
(ba || []).forEach(function (da) {
var ea = da.item || da, fa = {};
e(String(ea.descricao || '')).replace(/[^a-z0-9]+/g, ' ').split(' ').forEach(function (ga) {
if (ga.length < 3 || fa[ga]) return;
fa[ga] = 1; ca[ga] = (ca[ga] || 0) + 1;
});
});
return ca;
}
var aa = {
levantar: J,
casar: P,
paraRequisicao: Z,
paraInsumoProprio: _,
bitolasPorTopologia: V,
aplicarTopologia: W,
seguro: X,
dimsDe: l,
pesosDe: $,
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
a.BimPeca = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
