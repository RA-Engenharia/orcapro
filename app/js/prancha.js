/*RA:db0a11b1a16d4434b10c8883a7fe3e1a:478498912e7b5dc3fa1b808e6f68133b*/
(function (a) {
'use strict';
var b = { A0: [1189, 841], A1: [841, 594], A2: [594, 420], A3: [420, 297], A4: [297, 210] };
var c = 25, d = 10;
var e = 150, f = 5000;
var g = [['P1189x594', 'Alongado 1189 × 594 (altura do A1)'], ['P1682x594', 'Alongado 1682 × 594 (altura do A1)'], ['P1189x420', 'Alongado 1189 × 420 (altura do A2)'], ['P841x420', 'Alongado 841 × 420 (altura do A2)'],
['P1189x297', 'Alongado 1189 × 297 (altura do A3)'], ['P841x297', 'Alongado 841 × 297 (altura do A3)'], ['P594x297', 'Alongado 594 × 297 (altura do A3)']];
function h() { return a.FolhaNorma || (typeof require === 'function' ? (function () { try { return require('./folhanorma.js'); } catch (Cb) { return null; } })() : null); }
function i(Cb) { return Cb == null ? '' : String(Cb); }
function j(Cb, Db) { var Eb = +Cb; return isFinite(Eb) ? Eb : Db; }
function k(Cb) { return Array.isArray(Cb) ? Cb : []; }
function l(Cb) {
if (b[Cb] && Object.prototype.hasOwnProperty.call(b, Cb)) return b[Cb];
var Db = /^P(\d{3,4})x(\d{3,4})$/.exec(i(Cb)); if (!Db) return null;
var Eb = +Db[1], Fb = +Db[2]; return Eb >= e && Eb <= f && Fb >= e && Fb <= f ? [Eb, Fb] : null;
}
function m(Cb) { return !!l(Cb); }
function n(Cb, Db) { var Eb = 'P' + Math.round(j(Cb, 0)) + 'x' + Math.round(j(Db, 0)); return l(Eb) ? Eb : null; }
function o(Cb) { if (b[Cb]) return Cb; var Db = l(Cb); return Db ? Db[0] + ' × ' + Db[1] + ' mm' : ''; }
function p(Cb) {
var Db = {}, Eb = ['esquerda', 'demais'], Fb;
for (Fb = 0; Fb < Eb.length; Fb++) { var Gb = Cb ? Cb[Eb[Fb]] : null; if (Gb !== null && Gb !== undefined && Gb !== '' && isFinite(+Gb) && +Gb >= 0 && +Gb <= 100) Db[Eb[Fb]] = Math.round(+Gb * 10) / 10; }
return Db.esquerda !== undefined || Db.demais !== undefined ? Db : null;
}
function q(Cb, Db) {
var Eb = l(Cb) || b.A1;
return Db === 'retrato' ? { w: Eb[1], h: Eb[0] } : { w: Eb[0], h: Eb[1] };
}
function r(Cb, Db, Eb, Fb, Gb) {
var Hb = Gb ? h() : null, Ib = Hb ? Hb.normalizar(Gb) : null;
if (Ib && Ib.ativa) {
var Jb = Eb === 'RA' && Db !== 'retrato' ? y() : null, Kb = q(Cb, Db), Lb = p(Fb) || {}, Mb = Hb.dados().margens;
if (Jb) return Hb.decorar(x().geometria(Jb, Kb, Lb.esquerda !== undefined ? Lb.esquerda : Mb.esquerda, Lb.demais !== undefined ? Lb.demais : Mb.demais), Ib);
return Hb.geometria({ papel: Kb, modelo: Eb, margens: Lb, norma: Ib });
}
if (Eb === 'RA') return B(Cb, Db, Fb);
var Nb = q(Cb, Db), Ob = p(Fb) || {};
var Pb = Ob.esquerda !== undefined ? Ob.esquerda : 25, Qb = Ob.demais !== undefined ? Ob.demais : 10;
var Rb = Math.round(Math.min(205, Math.max(70, Nb.w * 0.244)));
var Sb = Math.round(Math.min(150, Math.max(58, Nb.h * 0.25)));
return {
papel: Nb, colW: Rb,
moldura: { x: Pb, y: Qb, w: Nb.w - Pb - Qb, h: Nb.h - 2 * Qb },
area: { x: Pb + 3, y: Qb + 3, w: Nb.w - Pb - Qb - Rb - 6, h: Nb.h - 2 * Qb - 6 },
coluna: { x: Nb.w - Qb - Rb, y: Qb, w: Rb, h: Nb.h - 2 * Qb },
carimbo: { x: Nb.w - Qb - Rb, y: Nb.h - Qb - Sb, w: Rb, h: Sb }
};
}
var s = { w: 180, h: 115, fator: { A0: 1, A1: 1, A2: 1, A3: 0.75, A4: 0.6 }, margens: { esquerda: 20, demais: 10 } };
var t = [{ id: 'RA', nome: 'RA (padrão do escritório)' }, { id: 'simples', nome: 'Simples' }];
function u(Cb) { return Math.round(Cb * 100) / 100; }
function v(Cb) { return Cb && Cb.carimbo && Cb.carimbo.modelo === 'RA' ? 'RA' : 'simples'; }
var w;
function x() { return a.QibCarimbo || (typeof require === 'function' ? (function () { try { return require('./qibcarimbo.js'); } catch (Cb) { return null; } })() : null); }
function y() {
var Cb = x(), Db = null;
if (!Cb) return null;
if (w !== undefined) Db = w;
else { try { Db = a.Empresa && a.Empresa.carimboConta ? a.Empresa.carimboConta() : null; } catch (Eb) { Db = null; } }
return Db ? Cb.validar(Db) : null;
}
function z(Cb) { w = Cb; }
function A(Cb, Db) { if (s.fator[Cb]) return s.fator[Cb]; var Eb = Math.min(Db.w, Db.h); return Eb >= 420 ? 1 : Eb >= 297 ? 0.75 : 0.6; }
function B(Cb, Db, Eb) {
var Fb = m(Cb) ? Cb : 'A1', Gb = q(Fb, Db), Hb = p(Eb) || {};
var Ib = Hb.esquerda !== undefined ? Hb.esquerda : s.margens.esquerda, Jb = Hb.demais !== undefined ? Hb.demais : s.margens.demais;
var Kb = Db !== 'retrato' ? y() : null;
if (Kb) return x().geometria(Kb, Gb, Ib, Jb);
var Lb = A(Fb, Gb), Mb = u(s.w * Lb), Nb = u(s.h * Lb);
var Ob = { x: Ib, y: Jb, w: Gb.w - Ib - Jb, h: Gb.h - 2 * Jb }, Pb = { x: u(Gb.w - Jb - Mb), y: u(Gb.h - Jb - Nb), w: Mb, h: Nb, k: Lb };
if (Db === 'retrato') return { papel: Gb, colW: Mb, modelo: 'RA', semColuna: true, moldura: Ob, carimbo: Pb,
area: { x: Ib + 3, y: Jb + 3, w: Ob.w - 6, h: u(Ob.h - Nb - 6) }, coluna: { x: Pb.x, y: Pb.y, w: Mb, h: Nb } };
return { papel: Gb, colW: Mb, modelo: 'RA', moldura: Ob, carimbo: Pb,
area: { x: Ib + 3, y: Jb + 3, w: u(Ob.w - Mb - 6), h: Ob.h - 6 }, coluna: { x: Pb.x, y: Jb, w: Mb, h: Ob.h } };
}
function C(Cb, Db) {
Cb = Cb || {}; Db = Db || {};
return { formato: m(Db.formato) ? Db.formato : (m(Cb.formato) ? Cb.formato : 'A1'),
orientacao: (Db.orientacao === 'retrato' || Db.orientacao === 'paisagem') ? Db.orientacao : (Cb.orientacao === 'retrato' ? 'retrato' : 'paisagem') };
}
function D(Cb, Db) { Cb = Cb || {}; var Eb = C(Cb, Db); return r(Eb.formato, Eb.orientacao, v(Cb), Cb.margens, Cb.norma); }
var E = ['vista', 'imagem', 'texto', 'tabela', 'viewport', 'desenho'];
function F() { return a.FolhaDesenho || (typeof require === 'function' ? (function () { try { return require('./folhadesenho.js'); } catch (Cb) { return null; } })() : null); }
function G(Cb) {
var Db = H(Cb);
if (Db && Cb && Cb.fixa === true) Db.fixa = true;
if (Db && Cb && Cb.grp) Db.grp = i(Cb.grp).slice(0, 24);
return Db;
}
function H(Cb) {
Cb = Cb || {};
var Db = E.indexOf(Cb.tipo) >= 0 ? Cb.tipo : null;
if (!Db) return null;
if (Db === 'desenho') { var Eb = F(); return Eb ? Eb.normalizar(Cb) : null; }
var Fb = { tipo: Db, x: j(Cb.x, 0), y: j(Cb.y, 0), w: Math.max(5, j(Cb.w, 50)), h: Math.max(5, j(Cb.h, 40)),
titulo: i(Cb.titulo), subtitulo: i(Cb.subtitulo) };
if (Db === 'viewport') return da(Cb, Fb);
if (Db === 'vista') { Fb.vistaId = i(Cb.vistaId); Fb.origemVista = i(Cb.origemVista); if (!Fb.vistaId && !Fb.origemVista) return null; }
if (Db === 'imagem') { Fb.chave = i(Cb.chave); if (!Fb.chave) return null; }
if (Db === 'texto') { Fb.linhas = k(Cb.linhas).map(i); var Gb = j(Cb.alt, 0); if (Gb > 0) Fb.alt = Math.max(1, Math.min(20, Gb)); if (Cb.negrito) Fb.negrito = true;
if (/^#[0-9a-fA-F]{6}$/.test(i(Cb.cor))) Fb.cor = i(Cb.cor).toLowerCase(); if (Cb.italico === true) Fb.italico = true;
if (Cb.alinh === 'centro' || Cb.alinh === 'direita') Fb.alinh = Cb.alinh; if (Cb.fonte === 'mono') Fb.fonte = 'mono'; }
if (Db === 'tabela') { Fb.cabecalho = k(Cb.cabecalho).map(i); Fb.linhas = k(Cb.linhas).map(function (Jb) { return k(Jb).map(i); }); }
if (Db === 'tabela' && k(Cb.colunas).length) {
var Hb = k(Cb.colunas).slice(0, 40).map(function (Jb) { return Math.max(0, j(Jb, 0)); }), Ib = Hb.reduce(function (Jb, Kb) { return Jb + Kb; }, 0);
if (Ib > 0) Fb.colunas = Hb.map(function (Jb) { return Math.round(Math.max(0.02, Jb / Ib) * 10000) / 10000; });
}
if (Db === 'tabela' && k(Cb.amostras).length) {
Fb.amostras = k(Cb.amostras).slice(0, 40).map(function (Jb) {
Jb = Jb || {};
var Kb = i(Jb.hachura); if (['diagonal', 'azul', 'drywall'].indexOf(Kb) < 0) Kb = '';
return { cor: /^#[0-9a-fA-F]{6}$/.test(i(Jb.cor)) ? i(Jb.cor) : '#000000', fill: /^#[0-9a-fA-F]{6}$/.test(i(Jb.fill)) ? i(Jb.fill) : 'none', hachura: Kb, tracejado: Jb.tracejado === true };
});
}
return Fb;
}
var I = ['w', 'h', 'dpi', 'cota_corte', 'cota_piso'];
function J(Cb) {
if (!Cb || typeof Cb !== 'object') return null;
var Db = k(Cb.m);
if (Db.length !== 3 || !Db.every(function (Hb) { return k(Hb).length === 3 && Hb.every(function (Ib) { return isFinite(+Ib); }); })) return null;
var Eb = { m: Db.map(function (Hb) { return Hb.map(Number); }) };
I.forEach(function (Hb) { if (Cb[Hb] != null && isFinite(+Cb[Hb])) Eb[Hb] = +Cb[Hb]; });
if (!(Eb.w > 0 && Eb.h > 0 && Eb.dpi > 0)) return null;
var Fb = k(Cb.papel_mm); if (Fb.length === 2 && +Fb[0] > 0 && +Fb[1] > 0) Eb.papel_mm = [+Fb[0], +Fb[1]];
if (/^(planta|corte|fachada)$/.test(i(Cb.tipo))) Eb.tipo = i(Cb.tipo);
var Gb = Cb.eixos && k(Cb.eixos.d_olhar); if (Gb && Gb.length === 3 && Gb.every(function (Hb) { return isFinite(+Hb); })) Eb.eixos = { d_olhar: Gb.map(Number) };
Eb.titulo = i(Cb.titulo).slice(0, 120); Eb.pavimento = i(Cb.pavimento).slice(0, 80);
Eb.ambientes = k(Cb.ambientes).slice(0, 400).filter(function (Hb) { return Hb && k(Hb.xy).length >= 2 && isFinite(+Hb.xy[0]) && isFinite(+Hb.xy[1]); })
.map(function (Hb) { return { nome: i(Hb.nome).slice(0, 80), area: j(Hb.area, 0), xy: [+Hb.xy[0], +Hb.xy[1]] }; });
return Eb;
}
function K(Cb) {
if (!Cb || typeof Cb !== 'object') return null;
var Db = { ativo: Cb.ativo !== false, incluir: {}, desligadas: [], variantes: {} }, Eb = /^[a-z][a-z-]{0,30}$/;
Object.keys(Cb.incluir || {}).forEach(function (Gb) { if (Eb.test(Gb) && Cb.incluir[Gb] === false) Db.incluir[Gb] = false; });
k(Cb.desligadas).forEach(function (Gb) { if (Eb.test(String(Gb)) && Db.desligadas.indexOf(String(Gb)) < 0) Db.desligadas.push(String(Gb)); });
var Fb = Cb.variantes || {};
if (Fb.cotas === 'cor' || Fb.cotas === 'preta') Db.variantes.cotas = Fb.cotas;
if (Eb.test(String(Fb.parede || '')) && /^parede-/.test(Fb.parede)) Db.variantes.parede = Fb.parede;
if (Db.ativo && !Object.keys(Db.incluir).length && !Db.desligadas.length && !Object.keys(Db.variantes).length) return null;
return Db;
}
function L(Cb) { return K(Cb && Cb.pdfCamadas) || { ativo: true, incluir: {}, desligadas: [], variantes: {} }; }
function M(Cb) {
var Db = {}, Eb = false;
var Fb = k(Cb).map(function (Gb) {
var Hb = i(Gb && Gb.id); if (!Hb) return Gb;
var Ib = Hb, Jb = 2; while (Db[Ib]) Ib = Hb + '-p' + (Jb++);
Db[Ib] = 1;
if (Ib === Hb) return Gb;
var Kb = {}; Object.keys(Gb).forEach(function (Lb) { Kb[Lb] = Gb[Lb]; }); Kb.id = Ib; Eb = true; return Kb;
});
return Eb ? Fb : Cb;
}
function N(Cb) {
Cb = Cb || {};
var Db = m(Cb.formato) ? Cb.formato : 'A1';
var Eb = Cb.orientacao === 'retrato' ? 'retrato' : 'paisagem';
var Fb = Cb.carimbo || {};
var Gb = k(Cb.folhas).map(function (Mb, Nb) {
Mb = Mb || {};
var Ob = { id: i(Mb.id) || ('f' + (Nb + 1)), n: j(Mb.n, Nb + 1), conteudo: i(Mb.conteudo), escala: i(Mb.escala) || 'indicada',
blocos: k(Mb.blocos).map(G).filter(function (Qb) { return !!Qb; }), imagemInteira: i(Mb.imagemInteira),
auto: i(Mb.auto) };
if (Mb.cdDe) Ob.cdDe = i(Mb.cdDe).slice(0, 60);
if (Mb.gerTit) Ob.gerTit = i(Mb.gerTit);
if (Mb.gerAss) Ob.gerAss = i(Mb.gerAss);
if (Mb.guardada) Ob.guardada = i(Mb.guardada).slice(0, 80);
ea(Mb, Ob);
if (m(Mb.formato) && Mb.formato !== Db) Ob.formato = Mb.formato;
if ((Mb.orientacao === 'retrato' || Mb.orientacao === 'paisagem') && Mb.orientacao !== Eb) Ob.orientacao = Mb.orientacao;
var Pb = J(Mb.pv); if (Pb) Ob.pv = Pb;
return Ob;
});
Gb = M(Gb);
var Hb = K(Cb.pdfCamadas), Ib = {
id: i(Cb.id), obraId: i(Cb.obraId), nome: i(Cb.nome) || 'Prancha', formato: Db, orientacao: Eb,
origem: i(Cb.origem), origemId: i(Cb.origemId), criadoEm: i(Cb.criadoEm),
carimbo: { empresa: i(Fb.empresa), responsavel: i(Fb.responsavel), registro: i(Fb.registro), contratante: i(Fb.contratante),
obra: i(Fb.obra), proprietario: i(Fb.proprietario), projeto: i(Fb.projeto), local: i(Fb.local),
codigo: i(Fb.codigo), data: i(Fb.data), revisoes: k(Fb.revisoes).map(function (Mb) { return k(Mb).map(i); }),
logos: k(Fb.logos).map(i).filter(function (Mb) { return !!Mb; }).slice(0, 3),
modelo: Fb.modelo === 'RA' ? 'RA' : 'simples', titulo: i(Fb.titulo), cnpj: i(Fb.cnpj), endereco: i(Fb.endereco), contato: i(Fb.contato) },
coluna: k(Cb.coluna).map(function (Mb) { return { titulo: i(Mb && Mb.titulo), itens: k(Mb && Mb.itens).map(i) }; }),
folhas: Gb, pdf: Cb.pdf && Cb.pdf.chave ? { chave: i(Cb.pdf.chave), nome: i(Cb.pdf.nome) } : null
};
if (Hb) Ib.pdfCamadas = Hb;
var Jb = p(Cb.margens); if (Jb) Ib.margens = Jb;
var Kb = Cb.norma && h() ? h().normalizar(Cb.norma) : null; if (Kb) Ib.norma = Kb;
var Lb = wa(Fb); if (Lb.length) Ib.carimbo.campos = Lb;
return Ib;
}
function O(Cb, Db, Eb) {
Cb = N(Cb); Eb = Eb || {};
var Fb = C(Cb, Db);
var Gb = m(Eb.formato) ? Eb.formato : Fb.formato, Hb = Eb.orientacao === 'retrato' || Eb.orientacao === 'paisagem', Ib = Hb ? Eb.orientacao : Fb.orientacao;
if (!Hb && Gb !== Fb.formato && h() && h().ativa(Cb)) Ib = Gb === 'A4' ? 'retrato' : Fb.formato === 'A4' ? Cb.orientacao : Ib;
if (Gb === Fb.formato && Ib === Fb.orientacao) return { ok: true, folha: Db, mudou: false, fora: [], de: Fb, para: Fb };
var Jb = JSON.parse(JSON.stringify(Db));
if (Gb !== Cb.formato) Jb.formato = Gb; else delete Jb.formato;
if (Ib !== Cb.orientacao) Jb.orientacao = Ib; else delete Jb.orientacao;
var Kb = D(Cb, Jb).area, Lb = P(Jb, Kb);
return { ok: true, folha: Jb, mudou: true, fora: Lb, area: Kb, de: Fb, para: { formato: Gb, orientacao: Ib } };
}
function P(Cb, Db) {
var Eb = [];
k(Cb.blocos).forEach(function (Fb, Gb) {
var Hb = Fb.tipo === 'viewport' && Fb.mostrarTitulo !== false ? ca : 0, Ib = Fb.h + Hb;
if (Fb.w > Db.w + 0.5 || Ib > Db.h + 0.5) {
Fb.x = Db.x; Fb.y = Db.y; Eb.push({ ix: Gb, tipo: Fb.tipo, titulo: i(Fb.tituloVista || Fb.titulo || (Fb.linhas && Fb.linhas[0]) || Fb.tipo) });
} else { Fb.x = Math.max(Db.x, Math.min(Fb.x, Db.x + Db.w - Fb.w)); Fb.y = Math.max(Db.y, Math.min(Fb.y, Db.y + Db.h - Ib)); }
});
return Eb;
}
function Q(Cb) { return i(Cb && (Cb.gerTit || Cb.conteudo)).replace(/^\s*\S*\d\S*\s+-\s+/, '').replace(/\s+/g, ' ').trim().toUpperCase(); }
function R(Cb) { return Cb.replace(/\s*\(\d+\s*\/\s*\d+\)/g, ''); }
function S(Cb) { var Db = Cb.lastIndexOf(' - '); return /^PLANTAS?\b/.test(Cb) && Db > 0 ? Cb.slice(Db + 3) : ''; }
function T(Cb) { return Cb == null ? Cb : JSON.parse(JSON.stringify(Cb)); }
function U(Cb) { return !!(Cb && !Cb.guardada && !Cb.cdDe && Cb.imagemInteira && String(Cb.id).indexOf('-') >= 0); }
var V = ['numero', 'desenhadoPor', 'projetadoPor', 'verificadoPor', 'aprovadoPor', 'dataEmissao', 'eixoGuia'];
function W(Cb, Db) {
Cb.forEach(function (Eb) {
Eb.x = Math.max(0, Math.min(j(Eb.x, 0), Math.max(0, Db.w - j(Eb.w, 0))));
Eb.y = Math.max(0, Math.min(j(Eb.y, 0), Math.max(0, Db.h - j(Eb.h, 0))));
});
}
function X(Cb, Db, Eb) {
Eb = Eb || {};
var Fb = T(Cb), Gb = [], Hb = Db ? T(Db) : null;
var Ib = k(Fb.folhas);
Ib.forEach(function (ac) { ac.blocos = k(ac.blocos); ac.gerTit = i(ac.conteudo); });
if (!Hb) return { reg: Fb, avisos: Gb };
if (Hb.margens && !Fb.margens) Fb.margens = Hb.margens;
if (Hb.norma) Fb.norma = Hb.norma; else delete Fb.norma;
var Jb = k(Hb.folhas), Kb = Jb.filter(U), Lb = Jb.filter(function (ac) { return ac && ac.guardada; });
var Mb = [], Nb = [], Ob = [];
function Pb(ac) { return Nb.indexOf(Jb.indexOf(ac)) < 0; }
function Qb(ac, bc) { Nb.push(Jb.indexOf(ac)); (Mb[bc] = Mb[bc] || []).push(ac); }
function Rb(ac, bc, cc) {
ac.forEach(function (dc) {
if (!Pb(dc)) return;
var ec = [];
Ib.forEach(function (fc, gc) { if (!Mb[gc] && bc(dc, fc)) ec.push(gc); });
if (!ec.length || (cc && ec.length > 1)) return;
if (cc && ac.filter(function (fc) { return Pb(fc) && bc(fc, Ib[ec[0]]); }).length > 1) return;
Qb(dc, ec[0]);
});
}
var Sb = function (ac) { return ac.guardada || ac.id; };
Rb(Kb, function (ac, bc) { return bc.id === Sb(ac) && Q(bc) === Q(ac); });
Rb(Kb, function (ac, bc) { return Q(bc) === Q(ac); }, true);
Rb(Kb, function (ac, bc) { return bc.id === Sb(ac) && R(Q(bc)) === R(Q(ac)); });
var Tb = Nb.length;
Rb(Kb, function (ac, bc) { var cc = S(Q(ac)); return !!cc && cc === S(Q(bc)); }, true);
Nb.slice(Tb).forEach(function (ac) { Ob.push(Jb[ac]); });
Lb.forEach(function (ac) {
var bc = [], cc = [];
Ib.forEach(function (ec, fc) { if (Q(ec) === Q(ac)) { bc.push(fc); if (ec.id === ac.guardada) cc.push(fc); } });
var dc = cc.length ? cc[0] : (bc.length === 1 ? bc[0] : -1);
if (dc >= 0) Qb(ac, dc);
});
var Ub = function (ac, bc) { var cc = C(ac, bc); return { nome: cc.formato + (cc.orientacao === 'retrato' ? ' retrato' : ''), papel: r(cc.formato, cc.orientacao, 'RA').papel }; };
Ib.forEach(function (ac, bc) {
k(Mb[bc]).forEach(function (cc) {
var dc = k(cc.blocos);
if (!cc.guardada) {
V.forEach(function (hc) { if (cc[hc]) ac[hc] = cc[hc]; });
if (k(cc.revisoes).length) ac.revisoes = cc.revisoes;
if (cc.apareceNaLista === false) ac.apareceNaLista = false;
if (cc.gerTit && cc.conteudo && cc.conteudo !== cc.gerTit) ac.conteudo = cc.conteudo;
}
if (!dc.length) return;
var ec = Ub(Hb, cc), fc = Ub(Fb, ac), gc = T(dc);
if (i(cc.escala) && i(ac.escala) && cc.escala !== ac.escala) Gb.push({ tipo: 'escala', folha: ac.gerTit, n: gc.length, de: cc.escala, para: ac.escala });
if (ec.nome !== fc.nome) { Gb.push({ tipo: 'papel', folha: ac.gerTit, n: gc.length, de: ec.nome, para: fc.nome }); W(gc, fc.papel); }
if (Ob.indexOf(cc) >= 0 || (cc.gerAss && ac.gerAss && cc.gerAss !== ac.gerAss)) Gb.push({ tipo: 'conteudo', folha: ac.gerTit, n: gc.length });
ac.blocos = ac.blocos.concat(gc);
});
});
var Vb = {}, Wb = [];
Ib.forEach(function (ac) { Vb[ac.id] = 1; });
var Xb = function (ac) { var bc = ac, cc = 2; while (Vb[bc]) bc = ac + '-' + (cc++); Vb[bc] = 1; return bc; };
var Yb = function (ac) { return i(ac.gerTit || ac.conteudo); };
var Zb = function (ac, bc) { var cc = C(bc, ac); ac.formato = cc.formato; ac.orientacao = cc.orientacao; };
Jb.forEach(function (ac, bc) {
if (!ac || Nb.indexOf(bc) >= 0) return;
if (U(ac)) {
if (Eb.parcial && !Vb[ac.id]) { Vb[ac.id] = 1; Zb(ac, Hb); Wb.push(ac); return; }
if (!k(ac.blocos).length) return;
var cc = C(Hb, ac);
Wb.push({ id: Xb('guardada-' + ac.id), guardada: ac.id, gerTit: Yb(ac), conteudo: 'GUARDADO (folha que saiu): ' + Yb(ac), escala: ac.escala,
formato: cc.formato, orientacao: cc.orientacao, blocos: ac.blocos, imagemInteira: '' });
Gb.push({ tipo: 'some', folha: Yb(ac), n: ac.blocos.length });
return;
}
if (ac.guardada && !k(ac.blocos).length) return;
var dc = null;
if (!ac.guardada && ac.imagemInteira) {
var ec = Kb.filter(function (ic) { return ic.imagemInteira === ac.imagemInteira; });
if (ec.length === 1) Ib.forEach(function (ic, jc) { if (k(Mb[jc]).indexOf(ec[0]) >= 0) dc = ic; });
if (!dc && ac.gerTit) { var fc = Ib.filter(function (ic) { return Q(ic) === Q({ gerTit: ac.gerTit }); }); if (fc.length === 1) dc = fc[0]; }
if (dc) ac.imagemInteira = dc.imagemInteira;
else if (!Eb.parcial) { ac.imagemInteira = ''; Gb.push({ tipo: 'copia', folha: i(ac.conteudo), n: k(ac.blocos).length }); }
}
if (!dc || !ac.imagemInteira) Zb(ac, Hb);
else {
var gc = Ub(Hb, ac), hc = Ub(Fb, dc);
if (gc.nome !== hc.nome && k(ac.blocos).length) { Gb.push({ tipo: 'papel', folha: i(ac.conteudo), n: ac.blocos.length, de: gc.nome, para: hc.nome }); W(ac.blocos, hc.papel); }
ac.formato = C(Fb, dc).formato; ac.orientacao = C(Fb, dc).orientacao;
}
ac.id = Xb(ac.id); Wb.push(ac);
});
Fb.folhas = Ib.concat(Wb);
Fb.folhas.forEach(function (ac, bc) { ac.n = bc + 1; });
var _b = Hb.carimbo || {}, $b = Fb.carimbo = Fb.carimbo || {};
Object.keys(_b).forEach(function (ac) { var bc = _b[ac]; if (bc != null && bc !== '' && !(Array.isArray(bc) && !bc.length)) $b[ac] = bc; });
if (k(Hb.coluna).length && !k(Fb.coluna).length) Fb.coluna = Hb.coluna;
if (Hb.pdfCamadas) Fb.pdfCamadas = Hb.pdfCamadas;
return { reg: Fb, avisos: Gb };
}
function Y(Cb, Db) {
if (!k(Cb).length) return '';
var Eb = function (Gb) { return Gb + (Gb === 1 ? ' item seu' : ' itens seus'); };
var Fb = Cb.slice(0, 12).map(function (Gb) {
var Hb = '"' + Gb.folha + '"';
if (Gb.tipo === 'some') return '- ' + Hb + ' não sai nesta geração: ' + Eb(Gb.n) + (Gb.n === 1 ? ' vai' : ' vão') + ' para uma folha "GUARDADO" no fim do conjunto, sem o desenho de fundo.';
if (Gb.tipo === 'escala') return '- ' + Hb + ': a escala muda de ' + Gb.de + ' para ' + Gb.para + '; ' + Eb(Gb.n) + (Gb.n === 1 ? ' fica no mesmo lugar do papel e pode' : ' ficam no mesmo lugar do papel e podem') + ' não apontar para o mesmo ponto.';
if (Gb.tipo === 'papel') return '- ' + Hb + ': o papel muda de ' + Gb.de + ' para ' + Gb.para + '; confira a posição de ' + Eb(Gb.n) + '.';
if (Gb.tipo === 'copia') return '- A cópia ' + Hb + ' mostrava uma folha que não sai nesta geração: fica sem o desenho de fundo.';
return '- ' + Hb + ': o conteúdo da folha mudou; confira a posição de ' + Eb(Gb.n) + '.';
});
if (Cb.length > 12) Fb.push('- e mais ' + (Cb.length - 12) + '.');
if (Db) return 'O que você desenhou ou escreveu nas folhas foi mantido; confira:\n' + Fb.join('\n');
return 'O que você desenhou ou escreveu nas folhas não é apagado, mas confira antes de gerar:\n' + Fb.join('\n') + '\n\nGerar mesmo assim? (Cancelar deixa tudo como está.)';
}
function Z(Cb, Db, Eb) {
var Fb = JSON.parse(JSON.stringify(N(Cb))), Gb = Db + (Eb < 0 ? -1 : 1);
if (Db < 0 || Db >= Fb.folhas.length || Gb < 0 || Gb >= Fb.folhas.length) return null;
var Hb = Fb.folhas[Db], Ib = Fb.folhas[Gb], Jb = Hb.n, Kb = Hb.numero;
Hb.n = Ib.n; Hb.numero = Ib.numero; Ib.n = Jb; Ib.numero = Kb;
Fb.folhas[Db] = Ib; Fb.folhas[Gb] = Hb;
return { pr: Fb, de: Db, para: Gb };
}
function _(Cb) {
var Db = N(Cb), Eb = [];
Db.folhas.forEach(function (Fb) {
var Gb = D(Db, Fb).area;
Fb.blocos.forEach(function (Hb, Ib) {
if (Hb.x < Gb.x - 0.5 || Hb.y < Gb.y - 0.5 || Hb.x + Hb.w > Gb.x + Gb.w + 0.5 || Hb.y + Hb.h > Gb.y + Gb.h + 0.5) Eb.push({ folha: Fb.n, bloco: Ib, titulo: Hb.titulo });
else if (Hb.tipo === 'viewport' && Hb.mostrarTitulo && Hb.y + Hb.h + ca > Gb.y + Gb.h + 0.5) Eb.push({ folha: Fb.n, bloco: Ib, titulo: Hb.tituloVista });
});
});
return { ok: !Eb.length, fora: Eb };
}
function $(Cb, Db, Eb) {
Eb = Eb || {};
var Fb = j(Eb.titulo, 12), Gb = j(Eb.espaco, 6), Hb = j(Eb.proporcao, 1.6);
var Ib = null;
for (var Jb = 1; Jb <= Cb; Jb++) {
var Kb = Math.ceil(Cb / Jb);
var Lb = (Db.w - (Jb - 1) * Gb) / Jb, Mb = (Db.h - (Kb - 1) * Gb) / Kb - Fb;
if (Lb <= 10 || Mb <= 10) continue;
var Nb = Lb / Mb, Ob = Math.abs(Math.log(Nb / Hb)) + (Jb * Kb - Cb) * 0.05;
if (!Ib || Ob < Ib.pena) Ib = { c: Jb, l: Kb, cw: Lb, ch: Mb, pena: Ob };
}
if (!Ib) return [];
var Pb = [];
for (var Qb = 0; Qb < Cb; Qb++) {
var Rb = Qb % Ib.c, Sb = Math.floor(Qb / Ib.c);
Pb.push({ x: Db.x + Rb * (Ib.cw + Gb), y: Db.y + Sb * (Ib.ch + Fb + Gb), w: Ib.cw, h: Ib.ch, tituloY: Db.y + Sb * (Ib.ch + Fb + Gb) + Ib.ch + 2 });
}
return Pb;
}
function aa(Cb) {
Cb = Cb || {};
var Db = m(Cb.formato) ? Cb.formato : 'A1', Eb = Cb.orientacao === 'retrato' ? 'retrato' : 'paisagem';
var Fb = r(Db, Eb, Cb.carimbo && Cb.carimbo.modelo === 'RA' ? 'RA' : 'simples', null, Cb.norma), Gb = k(Cb.vistas), Hb = Math.max(1, j(Cb.porFolha, Db === 'A1' || Db === 'A0' ? 6 : (Db === 'A2' ? 4 : 2)));
var Ib = [];
for (var Jb = 0; Jb < Gb.length; Jb += Hb) {
var Kb = Gb.slice(Jb, Jb + Hb), Lb = $(Kb.length, Fb.area, { titulo: 12 });
Ib.push({ n: Ib.length + 1, conteudo: i(Cb.conteudo) || i(Cb.nome), escala: 'sem escala', blocos: Kb.map(function (Mb, Nb) {
var Ob = Lb[Nb];
return { tipo: 'vista', vistaId: i(Mb.id), origemVista: i(Mb.origemId), x: Ob.x, y: Ob.y, w: Ob.w, h: Ob.h, titulo: i(Mb.nome), subtitulo: i(Mb.descricao) };
}) });
}
return N({ nome: Cb.nome, formato: Db, orientacao: Eb, carimbo: Cb.carimbo, coluna: Cb.coluna, folhas: Ib, origem: 'vistas', norma: Cb.norma });
}
var ba = {
fina: { corte: 0.35, vista: 0.13, cota: 0.13, marca: 0.13 },
media: { corte: 0.50, vista: 0.18, cota: 0.18, marca: 0.18 },
grossa: { corte: 0.70, vista: 0.25, cota: 0.25, marca: 0.25 }
};
var ca = 12;
function da(Cb, Db) {
Db.vistaId = i(Cb.vistaId); if (!Db.vistaId) return null;
Db.escala = Math.max(1, Math.round(j(Cb.escala, 50)));
var Eb = Cb.recorte;
Db.recorte = (Eb && isFinite(+Eb.x0) && isFinite(+Eb.y0) && isFinite(+Eb.x1) && isFinite(+Eb.y1) && +Eb.x1 > +Eb.x0 && +Eb.y1 > +Eb.y0)
? { x0: +Eb.x0, y0: +Eb.y0, x1: +Eb.x1, y1: +Eb.y1 } : null;
Db.numeroDetalhe = i(Cb.numeroDetalhe);
Db.tituloVista = i(Cb.tituloVista);
Db.mostrarTitulo = Cb.mostrarTitulo !== false;
if (Cb.escalaPropria) Db.escalaPropria = true;
var Fb = ((Math.round(j(Cb.rot, 0)) % 360) + 360) % 360; if (Fb === 90 || Fb === 180 || Fb === 270) Db.rot = Fb;
if (Cb.fixa === true) Db.fixa = true;
if (Cb.convencao === 'construirDemolir' || Cb.convencao === 'reforma') Db.convencao = Cb.convencao;
if (Cb.semInst === 'arquitetura' || Cb.semInst === 'estrutural') Db.semInst = Cb.semInst;
Db.titulo = ''; Db.subtitulo = '';
return Db;
}
function ea(Cb, Db) {
Db.numero = i(Cb.numero);
Db.desenhadoPor = i(Cb.desenhadoPor);
Db.projetadoPor = i(Cb.projetadoPor);
Db.verificadoPor = i(Cb.verificadoPor);
Db.aprovadoPor = i(Cb.aprovadoPor);
Db.dataEmissao = i(Cb.dataEmissao);
Db.apareceNaLista = Cb.apareceNaLista !== false;
Db.revisoes = k(Cb.revisoes).map(i).filter(function (Fb) { return !!Fb; });
var Eb = Cb.eixoGuia;
Db.eixoGuia = Eb && j(Eb.espaco, 0) >= 5 ? { espaco: Math.min(200, j(Eb.espaco, 25)) } : null;
return Db;
}
function fa(Cb, Db) {
Cb = Cb || {};
return { id: i(Cb.id) || ('rev' + (Db + 1)), numero: i(Cb.numero) || ('R' + ('0' + Db).slice(-2)), data: i(Cb.data), descricao: i(Cb.descricao),
emitidoPor: i(Cb.emitidoPor), emitidoPara: i(Cb.emitidoPara), emitida: !!Cb.emitida };
}
function ga(Cb) { return k(Cb && Cb.revisoes).map(fa); }
function ha(Cb, Db) {
var Eb = k(Cb && Cb.revisoes).map(i);
var Fb = F(); if (Fb && Cb) Fb.revisoesDasNuvens(Cb.blocos).forEach(function (Gb) { if (Eb.indexOf(Gb) < 0) Eb.push(Gb); });
return ga(Db).filter(function (Gb) { return Eb.indexOf(Gb.id) >= 0; });
}
function ia(Cb, Db) { var Eb = ha(Cb, Db); return Eb.length ? Eb[Eb.length - 1] : null; }
function ja(Cb) { return ('0' + Cb).slice(-2); }
function ka(Cb, Db) {
if (Db && Db.numero) return Db.numero;
var Eb = (Cb && Cb.carimbo) || {};
return (Eb.codigo ? Eb.codigo + '-' : '') + ja(Db ? Db.n : 1);
}
function la(Cb) {
var Db = {}, Eb = 0;
k(Cb && Cb.blocos).forEach(function (Fb) { if (Fb && Fb.tipo === 'viewport') { if (!Db[Fb.escala]) Eb++; Db[Fb.escala] = 1; } });
if (Eb === 1) return '1:' + Object.keys(Db)[0];
if (Eb > 1) return 'Como indicada';
return (Cb && Cb.escala) || 'indicada';
}
function ma(Cb) { return String(Cb || '').replace(/[\\\/:*?"<>|]+/g, '-').replace(/\s+/g, ' ').trim(); }
function na(Cb, Db, Eb, Fb) {
var Gb = ia(Db, Eb), Hb = [ka(Cb, Db), Db.conteudo || Cb.nome || 'Folha'];
if (Gb) Hb.push(Gb.numero);
return ma(Hb.join(' - ')).slice(0, 150) + '.' + (Fb || 'pdf');
}
function oa(Cb, Db, Eb) {
var Fb = (Cb && Cb.carimbo) || {}, Gb = k(Db);
var Hb = Gb.length > 1 ? 'folhas ' + ja(Gb[0].n) + ' a ' + ja(Gb[Gb.length - 1].n) : 'folha ' + ja(Gb.length ? Gb[0].n : 1);
return ma([Fb.codigo || '', Cb.nome || 'Pranchas', Hb].filter(function (Ib) { return !!Ib; }).join(' - ')) + '.' + (Eb || 'pdf');
}
function pa(Cb, Db, Eb) {
var Fb = (Cb && Cb.carimbo) || {}, Gb = D(Cb, Db), Hb = ia(Db, Eb);
var Ib = ha(Db, Eb).map(function (Jb) { return Jb.numero; }).join(', ');
return [
{ bip: 'SHEET_NAME', nome: 'Nome da folha', valor: Db.conteudo || Cb.nome || '', campo: 'conteudo' },
{ bip: 'SHEET_NUMBER', nome: 'Número da folha', valor: ka(Cb, Db), campo: 'numero' },
{ bip: 'SHEET_ISSUE_DATE', nome: 'Data de emissão da folha', valor: Db.dataEmissao || Fb.data || '', campo: 'dataEmissao' },
{ bip: 'SHEET_DESIGNED_BY', nome: 'Projetado por', valor: Db.projetadoPor || [Fb.responsavel, Fb.registro].filter(function (Jb) { return !!Jb; }).join(' - '), campo: 'projetadoPor' },
{ bip: 'SHEET_DRAWN_BY', nome: 'Desenhadas por', valor: Db.desenhadoPor, campo: 'desenhadoPor' },
{ bip: 'SHEET_CHECKED_BY', nome: 'Verificado por', valor: Db.verificadoPor, campo: 'verificadoPor' },
{ bip: 'SHEET_APPROVED_BY', nome: 'Aprovado por', valor: Db.aprovadoPor, campo: 'aprovadoPor' },
{ bip: 'SHEET_SCHEDULED', nome: 'Aparece na lista de folhas', valor: Db.apareceNaLista !== false, campo: 'apareceNaLista', simnao: true },
{ bip: 'SHEET_REVISIONS_ON_SHEET', nome: 'Revisões na folha', valor: Ib, campo: 'revisoes' },
{ bip: 'SHEET_CURRENT_REVISION', nome: 'Revisão atual', valor: Hb ? Hb.numero : '', leitura: true },
{ bip: 'SHEET_CURRENT_REVISION_DATE', nome: 'Data da revisão atual', valor: Hb ? Hb.data : '', leitura: true },
{ bip: 'SHEET_CURRENT_REVISION_DESCRIPTION', nome: 'Descrição da revisão atual', valor: Hb ? Hb.descricao : '', leitura: true },
{ bip: 'SHEET_CURRENT_REVISION_ISSUED', nome: 'Revisão atual emitida', valor: Hb ? Hb.emitida : false, leitura: true, simnao: true },
{ bip: 'SHEET_CURRENT_REVISION_ISSUED_BY', nome: 'Revisão atual emitida por', valor: Hb ? Hb.emitidoPor : '', leitura: true },
{ bip: 'SHEET_CURRENT_REVISION_ISSUED_TO', nome: 'Revisão atual emitida para', valor: Hb ? Hb.emitidoPara : '', leitura: true },
{ bip: 'SHEET_SCALE', nome: 'Escala', valor: la(Db), leitura: true },
{ bip: 'SHEET_WIDTH', nome: 'Largura da folha', valor: Gb.papel.w, leitura: true },
{ bip: 'SHEET_HEIGHT', nome: 'Altura da folha', valor: Gb.papel.h, leitura: true },
{ bip: 'SHEET_GUIDE_GRID', nome: 'Eixo guia', valor: Db.eixoGuia ? Db.eixoGuia.espaco + ' mm' : '<Nenhum>', campo: 'eixoGuia' }
];
}
function qa(Cb, Db, Eb) {
var Fb = {}; pa(Cb, Db, Eb).forEach(function (Gb) { Fb[Gb.bip] = Gb.valor; }); return Fb;
}
function ra(Cb) {
var Db = i(Cb).trim();
return Db.replace(/^engenheir[oa]\s+/i, 'Eng. ').replace(/^arquitet[oa]\s+e\s+urbanista$/i, 'Arq. e Urb.').replace(/^arquitet[oa]$/i, 'Arq.').replace(/^t[eé]cnic[oa]\s+em\s+/i, 'Téc. ');
}
function sa(Cb, Db) {
var Eb = i(Cb).trim(); if (!Eb) return '';
if (/^(crea|cau|cft|crt)\b/i.test(Eb)) return Eb;
return (/arquitet/i.test(Db) ? 'CAU' : (/t[eé]cnic/i.test(Db) ? 'CFT' : 'CREA')) + ' nº ' + Eb;
}
function ta(Cb, Db) { return Cb.map(function (Eb) { return i(Eb).trim(); }).filter(function (Eb) { return !!Eb; }).join(Db); }
var ua = { 'á': 'a', 'à': 'a', 'â': 'a', 'ã': 'a', 'ä': 'a', 'é': 'e', 'ê': 'e', 'è': 'e', 'ë': 'e', 'í': 'i', 'ì': 'i', 'î': 'i', 'ï': 'i',
'ó': 'o', 'ò': 'o', 'ô': 'o', 'õ': 'o', 'ö': 'o', 'ú': 'u', 'ù': 'u', 'û': 'u', 'ü': 'u', 'ç': 'c', 'ñ': 'n' };
function va(Cb) {
return i(Cb).replace(/^#+/, '').trim().toLowerCase().replace(/[áàâãäéêèëíìîïóòôõöúùûüçñ]/g, function (Db) { return ua[Db]; })
.replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '');
}
function wa(Cb) {
var Db = {}, Eb = [];
k(Cb && Cb.campos).forEach(function (Fb) {
if (!Fb || Eb.length >= 20) return;
var Gb = i(Fb.nome).replace(/^#+/, '').replace(/\s+/g, ' ').trim().slice(0, 40), Hb = va(Gb);
if (!Hb || Db[Hb]) return; Db[Hb] = 1;
Eb.push({ nome: Gb, valor: i(Fb.valor).slice(0, 200) });
});
return Eb;
}
var xa = /#([A-Za-z0-9_\u00C0-\u00FF]+)/g;
function ya(Cb, Db) {
var Eb = i(Cb); if (Eb.indexOf('#') < 0 || !Db) return Eb;
return Eb.replace(xa, function (Fb, Gb) { var Hb = va(Gb); return Object.prototype.hasOwnProperty.call(Db, Hb) ? i(Db[Hb]) : Fb; });
}
function za(Cb) { var Db = {}; wa(Cb).forEach(function (Eb) { Db[va(Eb.nome)] = Eb.valor; }); return Db; }
function Aa(Cb) {
return wa({ campos: i(Cb).split(/[;\n]+/).map(function (Db) {
var Eb = Db.search(/[=:]/); if (Eb < 0) return null;
return { nome: Db.slice(0, Eb), valor: Db.slice(Eb + 1).trim() };
}) });
}
function Ba(Cb) { return wa(Cb).map(function (Db) { return Db.nome + ' = ' + Db.valor; }).join('; '); }
var Ca = ['obra', 'proprietario', 'contratante', 'local', 'codigo', 'data', 'projeto'];
function Da(Cb) {
var Db = (Cb && Cb.carimbo) || {}, Eb = za(Db), Fb = {}, Gb = {}, Hb;
Ca.forEach(function (Ib) { Fb[Ib] = ya(Db[Ib], Eb); });
for (Hb in Fb) if (!Object.prototype.hasOwnProperty.call(Eb, Hb)) Eb[Hb] = Fb[Hb];
for (Hb in Db) if (Object.prototype.hasOwnProperty.call(Db, Hb)) Gb[Hb] = Db[Hb];
Ca.forEach(function (Ib) { if (Db[Ib] != null) Gb[Ib] = ya(Db[Ib], Eb); });
return Gb;
}
function Ea(Cb, Db, Eb, Fb) {
Cb = Cb || {}; Db = Db || {};
var Gb = Cb.carimbo || {}, Hb = Fb || {}, Ib = qa(Cb, Db, Eb);
var Jb = Gb.titulo || Hb.titulo || '', Kb = Gb.responsavel || Hb.responsavel || '', Lb = Gb.registro || sa(Hb.crea, Jb);
var Mb = Gb.empresa || Hb.nome || '';
var Nb = Kb ? ta([ra(Jb), Kb], ' ') + (Lb ? ' — ' + Lb : '') : Lb;
var Ob = ha(Db, Eb), Pb;
function Qb(Sb) { return { rev: Sb.rev, desc: Sb.desc, data: Sb.data, exec: Ib.SHEET_DRAWN_BY || Sb.exec || '', ver: Ib.SHEET_CHECKED_BY || '', aprov: Ib.SHEET_APPROVED_BY || '', atual: true }; }
if (Ob.length) Pb = Ob.slice(-3).map(function (Sb) { return { rev: Sb.numero, desc: Sb.descricao, data: Sb.data, exec: Sb.emitidoPor, ver: '', aprov: '' }; });
else if (k(Gb.revisoes).length) Pb = k(Gb.revisoes).slice(-3).map(function (Sb) { return { rev: i(Sb[0]), desc: i(Sb[1]), data: i(Sb[2]), exec: '', ver: '', aprov: '' }; });
else Pb = [{ rev: '00', desc: 'EMISSÃO INICIAL', data: Ib.SHEET_ISSUE_DATE || '', exec: '', ver: '', aprov: '' }];
Pb[Pb.length - 1] = Qb(Pb[Pb.length - 1]);
var Rb = {
empresa: Mb, cnpj: Gb.cnpj || Hb.cnpj || '', titulo: Jb, responsavel: Kb, registro: Lb, rt: Nb,
endereco: Gb.endereco || ta([Hb.endereco, Hb.cidade], ' — '),
contato: Gb.contato || ta([Hb.email, Hb.telefone], '   |   ') || i(Hb.contato),
aviso: 'AS INFORMAÇÕES DESTE DOCUMENTO SÃO PROPRIEDADE ' + (Mb ? 'DA ' + Mb.toUpperCase() : 'DO AUTOR DO PROJETO') +
' E DO CONTRATANTE; É PROIBIDA A UTILIZAÇÃO FORA DA FINALIDADE DESTA OBRA.',
obra: Gb.obra, proprietario: Gb.proprietario, contratante: Gb.contratante || Gb.proprietario || '', local: Gb.local,
conteudo: Ib.SHEET_NAME, data: Ib.SHEET_ISSUE_DATE, escala: Ib.SHEET_SCALE, codigo: Ib.SHEET_NUMBER,
folha: ja(Db.n || 1) + '/' + ja(k(Cb.folhas).length || 1), revisoes: Pb
};
return Ha(Rb, Gb);
}
var Fa = [['obra', 'Obra'], ['proprietario', 'Proprietário'], ['contratante', 'Contratante'], ['local', 'Local'], ['conteudo', 'Nome da folha'], ['numero', 'Número da folha'],
['folha', 'Folha (n/total)'], ['escala', 'Escala'], ['data', 'Data'], ['revisao', 'Revisão atual'], ['empresa', 'Empresa'], ['responsavel', 'Responsável técnico'], ['registro', 'Registro']];
function Ga(Cb, Db, Eb, Fb) {
var Gb = Ea(Cb, Db, Eb, Fb), Hb = {}, Ib = (Cb && Cb.carimbo) || {}, Jb = za(Ib), Kb;
Fa.forEach(function (Lb) { var Mb = Lb[0] === 'numero' ? Gb.codigo : Lb[0] === 'revisao' ? (Gb.revisoes.length ? Gb.revisoes[Gb.revisoes.length - 1].rev : '') : Gb[Lb[0]]; Hb[Lb[0]] = i(Mb); });
Hb.codigo = Hb.numero; Hb.nome_da_folha = Hb.conteudo;
for (Kb in Jb) if (Object.prototype.hasOwnProperty.call(Jb, Kb)) Hb[Kb] = Jb[Kb];
return Hb;
}
function Ha(Cb, Db) {
var Eb = za(Db), Fb = {}, Gb, Hb = ['obra', 'proprietario', 'contratante', 'local', 'conteudo', 'codigo', 'data'];
Hb.concat(['escala', 'folha', 'empresa', 'responsavel', 'registro']).forEach(function (Ib) { Fb[Ib] = ya(Cb[Ib], Eb); });
Fb.numero = Fb.codigo; Fb.nome_da_folha = Fb.conteudo;
for (Gb in Fb) if (!Object.prototype.hasOwnProperty.call(Eb, Gb)) Eb[Gb] = Fb[Gb];
Hb.forEach(function (Ib) { if (Cb[Ib] != null) Cb[Ib] = ya(Cb[Ib], Eb); });
Cb.revisoes = k(Cb.revisoes).map(function (Ib) { if (Ib && Ib.desc) Ib.desc = ya(Ib.desc, Eb); return Ib; });
Cb.campos = wa(Db);
return Cb;
}
var Ia = {
'RA-CARIMBO-MOLDURA': [7, 0.50], 'RA-CARIMBO-LINHA': [8, 0.18], 'RA-CARIMBO-TEXTO': [7, 0.18],
'RA-CARIMBO-ROTULO': [8, 0.13], 'RA-CARIMBO-LOGO': [5, 0], 'RA-CARIMBO-DESTAQUE': [5, 0.35]
};
var Ja = 0.716;
var Ka = { x: 4, y: 65, w: 30.58, h: 25 };
var La = (function () {
var Cb = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556,
1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556,
333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];
var Db = {};
for (var Eb = 0; Eb < Cb.length; Eb++) Db[String.fromCharCode(32 + Eb)] = Cb[Eb];
Db['º'] = 365; Db['ª'] = 370; Db['°'] = 400; Db['×'] = 584; Db['²'] = 333; Db['³'] = 333; Db['—'] = 1000; Db['–'] = 556; Db['·'] = 278; Db['≥'] = 549; Db['≤'] = 549; Db['Ø'] = 778; Db['ø'] = 611; Db['φ'] = 600;
return Db;
})();
var Ma = { 'Á': 'A', 'À': 'A', 'Â': 'A', 'Ã': 'A', 'Ä': 'A', 'É': 'E', 'È': 'E', 'Ê': 'E', 'Ë': 'E', 'Í': 'I', 'Ì': 'I', 'Î': 'I', 'Ï': 'I', 'Ó': 'O', 'Ò': 'O', 'Ô': 'O', 'Õ': 'O', 'Ö': 'O',
'Ú': 'U', 'Ù': 'U', 'Û': 'U', 'Ü': 'U', 'Ç': 'C', 'Ñ': 'N', 'á': 'a', 'à': 'a', 'â': 'a', 'ã': 'a', 'ä': 'a', 'é': 'e', 'è': 'e', 'ê': 'e', 'ë': 'e', 'í': 'i', 'ì': 'i', 'î': 'i', 'ï': 'i',
'ó': 'o', 'ò': 'o', 'ô': 'o', 'õ': 'o', 'ö': 'o', 'ú': 'u', 'ù': 'u', 'û': 'u', 'ü': 'u', 'ç': 'c', 'ñ': 'n' };
function Na(Cb, Db, Eb) {
Cb = i(Cb); var Fb = 0;
for (var Gb = 0; Gb < Cb.length; Gb++) { var Hb = Cb.charAt(Gb), Ib = La[Ma[Hb] || Hb]; Fb += Ib != null ? Ib : 600; }
return Fb / 1000 * (Db / Ja) * (Eb ? 1.08 : 1);
}
function Oa(Cb, Db, Eb, Fb) { var Gb = Na(Cb, Db, Fb); return (Eb > 0 && Gb > Eb) ? Math.max(0.5, Math.floor(Db * Eb / Gb * 100) / 100) : Db; }
function Pa(Cb, Db) { var Eb = (Cb && Cb.carimbo) || {}, Fb = Db || {}; return ta([ra(Eb.titulo || Fb.titulo), Eb.responsavel || Fb.responsavel], ' '); }
function Qa(Cb, Db, Eb, Fb, Gb, Hb) {
Hb = Hb || {};
var Ib = Gb || D(Cb, Db), Jb = Ib.carimbo, Kb = Jb.k || Jb.w / s.w, Lb = s.h, Mb = s.w;
var Nb = Ib.modeloConta ? y() : null;
if (Nb) {
var Ob = Ea(Cb, Db, Eb, Fb), Pb = (Cb && Cb.carimbo) || {};
Ob.pavimento = i(Pb.pavimento || (Db && Db.pavimento) || '');
Ob.projeto = i(Pb.projeto || (Cb && Cb.disciplina) || '');
return x().desenhar(Nb, Ob, Jb);
}
if (Ib.norma && h()) {
var Qb = za((Cb && Cb.carimbo) || {}), Rb = function (fc) { for (var gc = 0; gc < fc.length; gc++) if (Qb[fc[gc]]) return Qb[fc[gc]]; return ''; };
return h().carimbo({ compacto: Ib.compacto, d: Ea(Cb, Db, Eb, Fb), car: Jb, logos: Hb.logos, cabe: Oa, largTexto: Na, qr: !!h().qrDaFolha(Ib, Fb), nomeRt: Pa(Cb, Fb),
campos: { art: Rb(['art', 'rrt', 'art_rrt', 'trt']), fase: Rb(['fase', 'etapa']), disciplina: Rb(['disciplina']) || i(Cb && Cb.carimbo && Cb.carimbo.projeto) } });
}
var Sb = Ea(Cb, Db, Eb, Fb), Tb = { x: Jb.x, y: Jb.y, w: Jb.w, h: Jb.h, k: Kb, retangulos: [], linhas: [], textos: [], logos: [], zonas: [], dados: Sb };
function Ub(fc) { return u(fc * Kb); }
function Vb(fc) { return u((Lb - fc) * Kb); }
function Wb(fc, gc, hc, ic, jc) { Tb.linhas.push({ x1: Ub(fc), y1: Vb(gc), x2: Ub(hc), y2: Vb(ic), camada: jc || 'RA-CARIMBO-LINHA' }); }
function Xb(fc, gc, hc, ic, jc) {
jc = jc || {}; fc = i(fc);
if (!fc && !jc.param) return;
Tb.textos.push({ s: fc, x: Ub(gc), y: Vb(hc), h: u(Oa(fc, ic, jc.wmax || 0, jc.negrito) * Kb), al: jc.al || 'E', camada: jc.camada || 'RA-CARIMBO-TEXTO',
negrito: !!jc.negrito, destaque: !!jc.destaque, param: jc.param || '', campo: jc.campo || '' });
}
function Yb(fc, gc, hc) { Xb(fc, gc + 1, hc - 2.4, 1.6, { camada: 'RA-CARIMBO-ROTULO', campo: 'rotulo' }); }
function Zb(fc, gc, hc, ic, jc) { jc = jc || {}; Xb(fc, gc, hc - ic / 2, ic, jc); }
Tb.retangulos.push({ x: 0, y: 0, w: Ub(Mb), h: Ub(Lb), camada: 'RA-CARIMBO-MOLDURA' });
[28, 56, 140].forEach(function (fc) { Wb(fc, 0, fc, 14); });
Wb(0, 14, Mb, 14, 'RA-CARIMBO-MOLDURA');
Yb('DATA', 0, 14); Yb('ESCALA', 28, 14); Yb('CÓDIGO DO DESENHO', 56, 14); Yb('FOLHA', 140, 14);
Zb(Sb.data, 14, 5.5, 2.5, { al: 'C', wmax: 26, param: 'SHEET_ISSUE_DATE', campo: 'data' });
Zb(Sb.escala, 42, 5.5, 2.5, { al: 'C', wmax: 26, param: 'SHEET_SCALE', campo: 'escala' });
Zb(Sb.codigo, 98, 5.5, 2.5, { al: 'C', wmax: 80, param: 'SHEET_NUMBER', campo: 'codigo' });
Zb(Sb.folha, 160, 5.0, 4.5, { al: 'C', wmax: 38, campo: 'folha' });
Wb(0, 26, Mb, 26);
Yb('CONTEÚDO DA PRANCHA', 0, 26);
Zb(Sb.conteudo, 90, 18.5, 3.0, { al: 'C', wmax: 174, param: 'SHEET_NAME', campo: 'conteudo' });
Wb(0, 33, Mb, 33); Wb(0, 40, Mb, 40); Wb(0, 47, Mb, 47, 'RA-CARIMBO-MOLDURA');
Yb('LOCAL', 0, 33); Yb('PROPRIETÁRIO', 0, 40); Yb('OBRA', 0, 47);
Zb(Sb.obra, 3, 42.2, 1.9, { wmax: 174, campo: 'obra' });
Zb(Sb.proprietario, 3, 35.2, 1.9, { wmax: 174, campo: 'proprietario' });
Zb(Sb.local, 3, 28.2, 1.9, { wmax: 174, campo: 'local' });
Wb(90, 47, 90, 63); Wb(0, 63, Mb, 63);
Yb('RESPONSÁVEL TÉCNICO', 0, 63); Yb('CONTRATANTE / PROPRIETÁRIO', 90, 63);
Wb(8, 52.5, 82, 52.5, 'RA-CARIMBO-ROTULO'); Wb(98, 52.5, 172, 52.5, 'RA-CARIMBO-ROTULO');
Xb(Sb.rt, 45, 49.2, 1.9, { al: 'C', wmax: 86, campo: 'rt' });
Zb(Sb.contratante, 135, 49.2, 1.4, { al: 'C', wmax: 86, campo: 'contratante' });
Wb(0, 92, Mb, 92);
var _b = Math.max(0, Math.min(3, Math.round(j(Hb.logos, 0)))), $b = 4;
for (var ac = 0; ac < _b; ac++) Tb.logos.push({ x: Ub(Ka.x + ac * (Ka.w + 3)), y: Vb(Ka.y + Ka.h), w: Ub(Ka.w), h: Ub(Ka.h) });
if (_b) { $b = Ka.x + _b * Ka.w + (_b - 1) * 3 + 5; Wb($b - 2.5, 66, $b - 2.5, 89, 'RA-CARIMBO-DESTAQUE'); }
var bc = Mb - $b - 2;
Xb(Sb.empresa ? Sb.empresa.toUpperCase() : '', $b, 83.3, 4.0, { camada: 'RA-CARIMBO-DESTAQUE', negrito: true, destaque: true, wmax: bc, campo: 'empresa' });
Xb(Sb.cnpj ? 'CNPJ ' + Sb.cnpj : '', $b, 78.2, 2.2, { wmax: bc, campo: 'cnpj' });
Xb(Sb.endereco, $b, 74.6, 2.0, { wmax: bc, campo: 'endereco' });
Xb(Sb.contato, $b, 71.0, 2.0, { wmax: bc, campo: 'contato' });
Wb(0, 96, Mb, 96);
Xb(Sb.aviso, 90, 93.4, 1.45, { al: 'C', camada: 'RA-CARIMBO-ROTULO', wmax: 176, campo: 'aviso' });
[100.5, 105.25, 110].forEach(function (fc) { Wb(0, fc, Mb, fc); });
var cc = [[0, 'REV'], [10, 'DESCRIÇÃO'], [122, 'DATA'], [141, 'EXEC'], [154, 'VER'], [167, 'APROV']], dc = cc.map(function (fc) { return fc[0]; }).concat([Mb]);
cc.slice(1).forEach(function (fc) { Wb(fc[0], 96, fc[0], 115); });
function ec(fc, gc, hc, ic, jc) { Tb.zonas.push({ campo: fc, x: Ub(gc), y: Vb(jc), w: Ub(ic - gc), h: Ub(jc - hc) }); }
ec('data', 0, 0, 28, 11.5); ec('codigo', 56, 0, 140, 11.5); ec('conteudo', 0, 14, Mb, 23.5);
ec('local', 0, 26, Mb, 30.8); ec('proprietario', 0, 33, Mb, 37.8); ec('obra', 0, 40, Mb, 44.8); ec('contratante', 90, 47, Mb, 52.4);
cc.forEach(function (fc, gc) { Xb(fc[1], (fc[0] + dc[gc + 1]) / 2, 111.6, 1.8, { al: 'C', camada: 'RA-CARIMBO-ROTULO', negrito: true, campo: 'rotulo' }); });
[106.6, 101.85, 97.1].forEach(function (fc, gc) {
var hc = Sb.revisoes[gc]; if (!hc) return;
var ic = hc.atual ? function (jc) { return jc; } : function () { return ''; };
Xb(hc.rev, 5, fc, 1.9, { al: 'C', wmax: 9, campo: 'rev' });
Xb(hc.desc, 12, fc, 1.9, { wmax: 108, campo: 'rev-desc' });
Xb(hc.data, 131.5, fc, 1.9, { al: 'C', wmax: 17, campo: 'rev-data' });
Xb(hc.exec, 147.5, fc, 1.9, { al: 'C', wmax: 12, param: ic('SHEET_DRAWN_BY'), campo: 'rev-exec' });
Xb(hc.ver, 160.5, fc, 1.9, { al: 'C', wmax: 12, param: ic('SHEET_CHECKED_BY'), campo: 'rev-ver' });
Xb(hc.aprov, 173.5, fc, 1.9, { al: 'C', wmax: 12, param: ic('SHEET_APPROVED_BY'), campo: 'rev-aprov' });
});
return Tb;
}
function Ra(Cb) {
var Db = {}; k(Cb && Cb.blocos).forEach(function (Fb) { if (Fb && Fb.tipo === 'viewport' && Fb.numeroDetalhe) Db[Fb.numeroDetalhe] = 1; });
for (var Eb = 1; Eb < 1000; Eb++) if (!Db[String(Eb)]) return String(Eb);
return '';
}
function Sa(Cb, Db) {
var Eb = null;
k(Cb).forEach(function (Fb) { k(Fb && Fb.folhas).forEach(function (Gb) { k(Gb && Gb.blocos).forEach(function (Hb) {
if (!Eb && Hb && Hb.tipo === 'viewport' && Hb.vistaId === Db) Eb = { prancha: Fb, folha: Gb, bloco: Hb };
}); }); });
return Eb;
}
var Ta = [1, 2, 5, 10, 20, 25, 50, 75, 100, 125, 200, 250, 500, 1000];
function Ua(Cb, Db) { return Cb.recorte ? { x: Cb.recorte.x0, y: Cb.recorte.y0, w: Cb.recorte.x1 - Cb.recorte.x0, h: Cb.recorte.y1 - Cb.recorte.y0 } : { x: j(Db && Db.x, 0), y: j(Db && Db.y, 0), w: j(Db && Db.w, 1), h: j(Db && Db.h, 1) }; }
function Va(Cb, Db, Eb) {
var Fb = Math.round(j(Eb, 0)); if (!(Fb >= 1 && Fb <= 5000)) return null;
var Gb = JSON.parse(JSON.stringify(Cb)), Hb = db(Db || { w: 1, h: 1 }, Fb, Cb.recorte, Cb.rot), Ib = Cb.x + Cb.w / 2, Jb = Cb.y + Cb.h / 2;
Gb.escala = Fb; Gb.escalaPropria = true; Gb.w = Hb.w; Gb.h = Hb.h; Gb.x = Math.round((Ib - Hb.w / 2) * 10) / 10; Gb.y = Math.round((Jb - Hb.h / 2) * 10) / 10;
return Gb;
}
function Wa(Cb, Db, Eb) {
var Fb = Cb && k(Cb.blocos)[Db];
if (!Fb || Fb.tipo !== 'viewport' || !Eb || !Eb.vistaId) return null;
var Gb = Math.max(1, Math.round(j(Eb.escala, 50))), Hb = db(Eb.caixa || { w: 1, h: 1 }, Gb, null, Fb.rot);
var Ib = Fb.x + Fb.w / 2 - Hb.w / 2, Jb = Fb.y + Fb.h / 2 - Hb.h / 2, Kb = Eb.area;
if (Kb) { Ib = Math.max(Kb.x, Math.min(Ib, Kb.x + Kb.w - Hb.w)); Jb = Math.max(Kb.y, Math.min(Jb, Kb.y + Kb.h - Hb.h - ca)); }
var Lb = JSON.parse(JSON.stringify(Fb));
delete Lb.recorte; delete Lb.escalaPropria; delete Lb.semInst; delete Lb.convencao;
Lb.vistaId = String(Eb.vistaId); Lb.tituloVista = String(Eb.nome || ''); Lb.escala = Gb; if (Eb.propria) Lb.escalaPropria = true;
Lb.w = Hb.w; Lb.h = Hb.h; Lb.x = Math.round(Ib * 10) / 10; Lb.y = Math.round(Jb * 10) / 10;
var Mb = JSON.parse(JSON.stringify(Cb)); Mb.blocos[Db] = G(Lb);
return { ok: true, folha: Mb, bloco: Mb.blocos[Db] };
}
function Xa(Cb, Db, Eb, Fb) {
var Gb = JSON.parse(JSON.stringify(Cb)), Hb = Ua(Cb, Db), Ib = (+Cb.escala || 50) / 1000;
var Jb = hb(Cb.rot || 0, j(Eb, 0), j(Fb, 0));
var Kb = -Jb[0] * Ib, Lb = -Jb[1] * Ib;
Gb.recorte = { x0: Hb.x + Kb, y0: Hb.y + Lb, x1: Hb.x + Hb.w + Kb, y1: Hb.y + Hb.h + Lb };
return Gb;
}
function Ya(Cb, Db, Eb, Fb) {
var Gb = JSON.parse(JSON.stringify(Cb)), Hb = Ua(Cb, Db), Ib = (+Cb.escala || 50) / 1000;
var Jb = Math.max(10, j(Eb, Cb.w)), Kb = Math.max(10, j(Fb, Cb.h));
Gb.w = Math.round(Jb * 10) / 10; Gb.h = Math.round(Kb * 10) / 10;
var Lb = eb(Cb) ? Gb.h : Gb.w, Mb = eb(Cb) ? Gb.w : Gb.h;
Gb.recorte = { x0: Hb.x, y0: Hb.y, x1: Hb.x + Lb * Ib, y1: Hb.y + Mb * Ib };
return Gb;
}
function Za(Cb, Db, Eb, Fb) {
var Gb = k(Cb).map(i), Hb = Math.max(1, Math.min(20, j(Fb, 2.5))), Ib = 1;
Gb.forEach(function (Jb) { Ib = Math.max(Ib, Jb.length); });
return G({ tipo: 'texto', x: Db, y: Eb, w: Math.max(8, Ib * Hb * 0.62 + 2), h: Math.max(Hb * 1.6, Gb.length * Hb * 1.35 + 1), linhas: Gb, alt: Hb });
}
var _a = { data: 'dataEmissao', codigo: 'numero', conteudo: 'conteudo' };
var $a = { obra: 1, proprietario: 1, local: 1, contratante: 1 };
function ab(Cb, Db, Eb) { if (!(Db > 0)) return Cb; return Eb + Math.round((Cb - Eb) / Db) * Db; }
function bb(Cb, Db) {
if (!Cb || !Cb.eixoGuia) return { xs: [], ys: [] };
var Eb = Db.area, Fb = Cb.eixoGuia.espaco, Gb = [], Hb = [], Ib;
for (Ib = Eb.x; Ib <= Eb.x + Eb.w + 1e-6; Ib += Fb) Gb.push(Math.round(Ib * 100) / 100);
for (Ib = Eb.y; Ib <= Eb.y + Eb.h + 1e-6; Ib += Fb) Hb.push(Math.round(Ib * 100) / 100);
return { xs: Gb, ys: Hb };
}
function cb(Cb, Db, Eb) {
var Fb = Eb ? Eb.x1 - Eb.x0 : Cb.w, Gb = Eb ? Eb.y1 - Eb.y0 : Cb.h;
return { w: Math.max(5, Fb * 1000 / Db), h: Math.max(5, Gb * 1000 / Db) };
}
function db(Cb, Db, Eb, Fb) { var Gb = cb(Cb, Db, Eb); return Fb === 90 || Fb === 270 ? { w: Gb.h, h: Gb.w } : Gb; }
function eb(Cb) { return Cb && (Cb.rot === 90 || Cb.rot === 270); }
function fb(Cb, Db) {
var Eb = JSON.parse(JSON.stringify(Cb)), Fb = Math.round(j(Db, 90) / 90) * 90, Gb = (((Eb.rot || 0) + Fb) % 360 + 360) % 360, Hb = Cb.x + Cb.w / 2, Ib = Cb.y + Cb.h / 2;
if (Math.abs(Fb / 90) % 2 === 1) { Eb.w = Cb.h; Eb.h = Cb.w; }
if (Gb) Eb.rot = Gb; else delete Eb.rot;
Eb.x = Math.round((Hb - Eb.w / 2) * 10) / 10; Eb.y = Math.round((Ib - Eb.h / 2) * 10) / 10;
return Eb;
}
function gb(Cb, Db) {
var Eb = Db.area, Fb = JSON.parse(JSON.stringify(Cb)), Gb = Fb.h + (Fb.tipo === 'viewport' && Fb.mostrarTitulo !== false ? ca : 0);
Fb.x = Math.round((Eb.x + (Eb.w - Fb.w) / 2) * 10) / 10; Fb.y = Math.round((Eb.y + (Eb.h - Gb) / 2) * 10) / 10;
return Fb;
}
function hb(Cb, Db, Eb) { return Cb === 90 ? [Eb, -Db] : Cb === 180 ? [-Db, -Eb] : Cb === 270 ? [-Eb, Db] : [Db, Eb]; }
function ib(Cb, Db, Eb, Fb) {
Cb = N(Cb);
var Gb = D(Cb, Db), Hb = Gb.area;
if (!Eb || !Eb.vistaId) return { ok: false, erro: 'Vista sem identificação.' };
var Ib = Eb.repetir ? null : Sa(Fb || [Cb], Eb.vistaId);
if (Ib) return { ok: false, erro: 'A vista "' + (Eb.nome || Eb.vistaId) + '" já está na folha ' + ka(Ib.prancha, Ib.folha) + ' (uma vista entra em uma folha só). Duplique a vista para usar em outra folha.' };
var Jb = Math.max(1, Math.round(j(Eb.escala, 50))), Kb = cb(Eb.caixa || { w: 1, h: 1 }, Jb, null);
var Lb = isFinite(+Eb.cx) ? +Eb.cx : Hb.x + Hb.w / 2, Mb = isFinite(+Eb.cy) ? +Eb.cy : Hb.y + (Hb.h - ca) / 2;
var Nb = Lb - Kb.w / 2, Ob = Mb - Kb.h / 2;
if (Db.eixoGuia) { Nb = ab(Nb, Db.eixoGuia.espaco, Hb.x); Ob = ab(Ob, Db.eixoGuia.espaco, Hb.y); }
var Pb = '';
if (Kb.w > Hb.w || Kb.h + ca > Hb.h) Pb = 'A vista em 1:' + Jb + ' (' + Math.round(Kb.w) + ' × ' + Math.round(Kb.h) + ' mm) não cabe na área de desenho desta folha. Troque a escala da vista ou use uma folha maior.';
Nb = Math.max(Hb.x, Math.min(Nb, Hb.x + Hb.w - Kb.w)); Ob = Math.max(Hb.y, Math.min(Ob, Hb.y + Hb.h - Kb.h - ca));
var Qb = G({ tipo: 'viewport', vistaId: Eb.vistaId, x: Nb, y: Ob, w: Kb.w, h: Kb.h, escala: Jb, numeroDetalhe: Ra(Db), tituloVista: Eb.nome || '' });
var Rb = JSON.parse(JSON.stringify(Db)); Rb.blocos = k(Rb.blocos).concat([Qb]);
return { ok: true, folha: Rb, bloco: Qb, aviso: Pb };
}
var jb = [20, 25, 50, 75, 100, 125, 200, 500];
var kb = ['arquitetura', 'estrutural', 'hidraulica', 'eletrica', 'mecanica', 'coordenacao'];
var lb = { arquitetura: '', estrutural: 'Estrutural', hidraulica: 'Hidráulica', eletrica: 'Elétrica', mecanica: 'Mecânica', coordenacao: 'Coordenação' };
var mb = { planta: 0, corte: 1, elevacao: 2 };
var nb = 15;
function ob(Cb, Db) {
var Eb = 5381, Fb = String(Cb);
for (var Gb = 0; Gb < Fb.length; Gb++) Eb = ((Eb * 33) ^ Fb.charCodeAt(Gb)) >>> 0;
var Hb = 'g' + Eb.toString(36), Ib = 2;
while (Db[Hb]) Hb = 'g' + Eb.toString(36) + '-' + (Ib++);
Db[Hb] = 1;
return Hb;
}
function pb(Cb, Db, Eb, Fb, Gb) {
var Hb = Eb ? [Db] : [Db].concat(jb.filter(function (Kb) { return Kb > Db; }));
for (var Ib = 0; Ib < Hb.length; Ib++) {
var Jb = cb(Cb, Hb[Ib], null);
if (Jb.w <= Fb.w * Gb + 1e-6 && Jb.h + ca <= Fb.h * Gb + 1e-6) return Hb[Ib];
}
return 0;
}
function qb(Cb, Db) {
var Eb = [], Fb = { linhas: [], h: 0 }, Gb = null;
function Hb() { return Fb.linhas.length ? nb : 0; }
function Ib() { if (Gb && Gb.itens.length) { Fb.h += Hb() + Gb.h; Fb.linhas.push(Gb); } Gb = null; }
Cb.forEach(function (Jb) {
if (Gb && (Gb.w + nb + Jb.w > Db.w || Fb.h + Hb() + Math.max(Gb.h, Jb.hT) > Db.h)) Ib();
if (!Gb) {
if (Fb.linhas.length && Fb.h + nb + Jb.hT > Db.h) { Eb.push(Fb); Fb = { linhas: [], h: 0 }; }
Gb = { itens: [], w: 0, h: 0 };
}
Gb.w += (Gb.itens.length ? nb : 0) + Jb.w; Gb.h = Math.max(Gb.h, Jb.hT); Gb.itens.push(Jb);
});
Ib();
if (Fb.linhas.length) Eb.push(Fb);
return Eb.map(function (Jb) {
var Kb = [], Lb = Db.y + (Db.h - Jb.h) / 2;
Jb.linhas.forEach(function (Mb, Nb) {
if (Nb) Lb += nb;
var Ob = Db.x + (Db.w - Mb.w) / 2;
Mb.itens.forEach(function (Pb) { Kb.push({ it: Pb, x: Ob, y: Lb }); Ob += Pb.w + nb; });
Lb += Mb.h;
});
return Kb;
});
}
function rb(Cb) {
Cb = Cb || {};
var Db = m(Cb.formato) ? Cb.formato : 'A1', Eb = Cb.orientacao === 'retrato' ? 'retrato' : 'paisagem';
var Fb = Math.max(0.3, Math.min(1, j(Cb.folga, 1)));
var Gb = N(Cb.base || { nome: 'Folhas do projeto', origem: 'folhas', carimbo: Cb.carimbo || { modelo: 'RA' }, folhas: [] });
if (!Cb.base) Gb.origem = 'folhas';
if (Cb.modelo === 'RA' || Cb.modelo === 'simples') Gb.carimbo.modelo = Cb.modelo;
Gb.formato = Db; Gb.orientacao = Eb;
var Hb = D(Gb), Ib = Hb.area, Jb = { ok: true, prancha: null, escalas: {}, criadas: 0, atualizadas: 0, puladas: [] };
var Kb = {};
k(Cb.outras).forEach(function (Vb) {
var Wb = N(Vb); if (Gb.id && Wb.id === Gb.id) return;
Wb.folhas.forEach(function (Xb) { Xb.blocos.forEach(function (Yb) { if (Yb.tipo === 'viewport') Kb[Yb.vistaId] = ka(Wb, Xb); }); });
});
Gb.folhas.forEach(function (Vb) { if (!Vb.auto) Vb.blocos.forEach(function (Wb) { if (Wb.tipo === 'viewport') Kb[Wb.vistaId] = ka(Gb, Vb); }); });
function Lb(Vb) { var Wb = kb.indexOf(Vb || 'arquitetura'); return Wb < 0 ? 99 : Wb; }
var Mb = k(Cb.vistas).filter(function (Vb) { return Vb && mb[Vb.tipo] != null; }).slice().sort(function (Vb, Wb) {
return (Lb(Vb.disciplina) - Lb(Wb.disciplina)) || (mb[Vb.tipo] - mb[Wb.tipo]) || (j(Vb.ordem, 0) - j(Wb.ordem, 0)) || tb(Vb.nome, Wb.nome);
});
var Nb = {}, Ob = [];
function Pb(Vb, Wb) { if (!Nb[Vb]) { Nb[Vb] = { chave: Vb, rotulo: Wb, itens: [] }; Ob.push(Vb); } return Nb[Vb]; }
Mb.forEach(function (Vb) {
var Wb = i(Vb.id), Xb = i(Vb.nome) || Wb; if (!Wb) return;
if (Kb[Wb]) { Jb.puladas.push({ id: Wb, nome: Xb, motivo: 'já está na folha ' + Kb[Wb] + ' (uma vista entra numa folha só)' }); return; }
var Yb = Vb.caixa || {};
if (!(+Yb.w > 0 && +Yb.h > 0)) { Jb.puladas.push({ id: Wb, nome: Xb, motivo: 'sem desenho (abra o modelo da obra)' }); return; }
var Zb = Math.max(1, Math.round(j(Vb.escala, 50))), _b = pb({ w: +Yb.w, h: +Yb.h }, Zb, !!Vb.fixa, Ib, Fb);
if (!_b) { Jb.puladas.push({ id: Wb, nome: Xb, motivo: Vb.fixa ? 'em 1:' + Zb + ' (escala travada pelo modelo de vista) não cabe no ' + Db : 'não cabe no ' + Db + ' nem em 1:' + jb[jb.length - 1] }); return; }
Jb.escalas[Wb] = _b;
var $b = cb({ w: +Yb.w, h: +Yb.h }, _b, null), ac = Lb(Vb.disciplina) < 99 ? (Vb.disciplina || 'arquitetura') : 'arquitetura';
var bc = { v: Vb, id: Wb, nome: Xb, esc: _b, w: $b.w, h: $b.h, hT: $b.h + ca };
if (Vb.tipo === 'planta') Pb('v:' + Wb, Xb).itens.push(bc);
else Pb('g:' + ac + ':' + Vb.tipo, (lb[ac] ? lb[ac] + ' — ' : '') + (Vb.tipo === 'elevacao' ? 'Elevações' : 'Cortes')).itens.push(bc);
});
var Qb = {}, Rb = {};
Gb.folhas.forEach(function (Vb) { Rb[Vb.id] = 1; if (Vb.auto) Qb[Vb.auto] = Vb; });
var Sb = [], Tb = {};
Ob.forEach(function (Vb) {
var Wb = Nb[Vb], Xb = qb(Wb.itens, Ib);
Xb.forEach(function (Yb, Zb) {
var _b = Vb + (Zb ? ':' + (Zb + 1) : ''), $b = Qb[_b];
var ac = $b ? JSON.parse(JSON.stringify($b)) : { id: ob(_b, Rb), conteudo: Wb.rotulo + (Xb.length > 1 ? ' ' + (Zb + 1) + '/' + Xb.length : ''), escala: 'indicada' };
var bc = {}; k($b && $b.blocos).forEach(function (cc) { if (cc.tipo === 'viewport') bc[cc.vistaId] = cc; });
ac.auto = _b;
ac.blocos = Yb.map(function (cc, dc) {
var ec = bc[cc.it.id];
return G({ tipo: 'viewport', vistaId: cc.it.id, x: u(cc.x), y: u(cc.y), w: cc.it.w, h: cc.it.h, escala: cc.it.esc,
numeroDetalhe: ec && ec.numeroDetalhe ? ec.numeroDetalhe : String(dc + 1), tituloVista: ec && ec.tituloVista ? ec.tituloVista : cc.it.nome,
mostrarTitulo: ec ? ec.mostrarTitulo !== false : true });
});
if ($b) Jb.atualizadas++; else Jb.criadas++;
Tb[ac.id] = 1; Sb.push(ac);
});
});
var Ub = Sb.concat(Gb.folhas.filter(function (Vb) { return !Tb[Vb.id]; }));
Ub.forEach(function (Vb, Wb) { Vb.n = Wb + 1; });
Gb.folhas = Ub;
Jb.prancha = N(Gb);
Jb.conferir = _(Jb.prancha);
return Jb;
}
function sb(Cb) {
Cb = Cb || {};
var Db = k(Cb.formatos).filter(function (Jb) { return b[Jb]; });
if (!Db.length) Db = ['A3', 'A2', 'A1', 'A0'];
var Eb = Math.max(25, j(Cb.escalaMax, 100)), Fb = [], Gb = null;
Db.forEach(function (Jb) {
var Kb = {}; Object.keys(Cb).forEach(function (Pb) { Kb[Pb] = Cb[Pb]; }); Kb.formato = Jb;
var Lb = rb(Kb), Mb = 0, Nb = Object.keys(Lb.escalas);
Nb.forEach(function (Pb) { if (Lb.escalas[Pb] > Mb) Mb = Lb.escalas[Pb]; });
var Ob = { formato: Jb, puladas: Lb.puladas.length, escalaMax: Mb, vistas: Nb.length, resultado: Lb };
Fb.push(Ob);
if (!Gb && !Ob.puladas && Ob.vistas && Mb <= Eb) Gb = Ob;
});
var Hb = false;
if (!Gb) {
Hb = true;
Gb = Fb.slice().sort(function (Jb, Kb) { return (Jb.puladas - Kb.puladas) || (Jb.escalaMax - Kb.escalaMax) || (Db.indexOf(Jb.formato) - Db.indexOf(Kb.formato)); })[0];
}
var Ib = 'Formato ' + Gb.formato + ' escolhido' + (Gb.escalaMax ? ' (a vista mais apertada ficou em 1:' + Gb.escalaMax + ')' : '') +
(Hb ? (Gb.puladas ? ': nem no maior formato tudo coube — ' + Gb.puladas + ' vista(s) ficaram de fora' : ': coube só em escala menor que 1:' + Eb + ' — confira a legibilidade') : ': o menor onde tudo cabe em 1:' + Eb + ' ou melhor') + '.';
return { ok: true, formato: Gb.formato, resultado: Gb.resultado, tentativas: Fb.map(function (Jb) { return { formato: Jb.formato, puladas: Jb.puladas, escalaMax: Jb.escalaMax }; }), apertado: Hb, aviso: Ib };
}
function tb(Cb, Db) { return String(Cb).localeCompare(String(Db), 'pt-BR', { numeric: true }); }
function ub(Cb, Db) {
var Eb = [];
k(Cb).forEach(function (Fb) {
var Gb = N(Fb);
Gb.folhas.forEach(function (Hb) {
if (Hb.apareceNaLista === false) return;
var Ib = qa(Gb, Hb, Db);
Eb.push([Ib.SHEET_NUMBER, Ib.SHEET_NAME, Ib.SHEET_CURRENT_REVISION, Ib.SHEET_ISSUE_DATE, Ib.SHEET_DRAWN_BY]);
});
});
Eb.sort(function (Fb, Gb) { return tb(Fb[0], Gb[0]); });
return { titulo: 'LISTA DE FOLHAS', cabecalho: ['Número da folha', 'Nome da folha', 'Revisão atual', 'Data de emissão da folha', 'Desenhadas por'], linhas: Eb };
}
function vb(Cb, Db) {
var Eb = k(Cb).map(function (Fb) {
var Gb = Sa(k(Db).map(N), Fb.id);
return [i(Fb.nome), i(Fb.tipo), Fb.escala ? '1:' + Fb.escala : '', Gb ? ka(Gb.prancha, Gb.folha) : '', Gb ? (Gb.folha.conteudo || Gb.prancha.nome) : '', Gb ? Gb.bloco.numeroDetalhe : ''];
});
Eb.sort(function (Fb, Gb) { return tb(Fb[0], Gb[0]); });
return { titulo: 'LISTA DE VISTAS', cabecalho: ['Nome da vista', 'Tipo', 'Escala', 'Número da folha', 'Nome da folha', 'Número de detalhe'], linhas: Eb };
}
function wb(Cb, Db) {
var Eb = ga(Cb);
var Fb = Eb.map(function (Gb) {
var Hb = [];
k(Db).forEach(function (Ib) { var Jb = N(Ib); Jb.folhas.forEach(function (Kb) { if (Kb.revisoes.indexOf(Gb.id) >= 0) Hb.push(ka(Jb, Kb)); }); });
return [Gb.numero, Gb.data, Gb.descricao, Gb.emitidoPor, Gb.emitida ? 'Sim' : 'Não', Hb.sort(tb).join(', ')];
});
return { titulo: 'REVISÕES DO PROJETO', cabecalho: ['Número', 'Data', 'Descrição', 'Emitido por', 'Emitida', 'Folhas'], linhas: Fb };
}
function xb(Cb, Db, Eb, Fb) {
return G({ tipo: 'tabela', x: Db, y: Eb, w: Fb || 180, h: Math.max(10, (Cb.linhas.length + 1) * 5), titulo: Cb.titulo, cabecalho: Cb.cabecalho, linhas: Cb.linhas });
}
function yb(Cb, Db) { return String(Cb == null ? '' : Cb).length * Db * 0.55; }
function zb(Cb, Db, Eb) {
Eb = Eb || yb;
var Fb = k(Cb && Cb.cabecalho), Gb = k(Cb && Cb.linhas), Hb = Math.max(Fb.length, (Gb[0] || []).length, 1), Ib = Math.max(1, j(Db, 1));
var Jb = k(Cb && Cb.colunas);
if (Jb.length === Hb) { var Kb = Jb.reduce(function (Pb, Qb) { return Pb + Math.max(0, j(Qb, 0)); }, 0); if (Kb > 0) return Jb.map(function (Pb) { return Ib * Math.max(0, j(Pb, 0)) / Kb; }); }
var Lb = [];
for (var Mb = 0; Mb < Hb; Mb++) {
var Nb = Fb[Mb] != null ? Eb(Fb[Mb], 2.4, true) : 0;
Gb.forEach(function (Pb) { if (Pb && Pb[Mb] != null) Nb = Math.max(Nb, Eb(Pb[Mb], 2.4, false)); });
Lb.push(Math.max(6, Nb + 1.6));
}
var Ob = Lb.reduce(function (Pb, Qb) { return Pb + Qb; }, 0);
return Lb.map(function (Pb) { return Ib * Pb / Ob; });
}
function Ab(Cb, Db, Eb, Fb, Gb) {
Fb = Fb || yb;
var Hb = Fb(Cb, Eb, Gb), Ib = Math.max(0.5, Db - 1.2);
return Hb <= Ib ? Eb : Math.max(Eb * 0.45, Eb * Ib / Hb);
}
var Bb = { dimensoes: l, formatoValido: m, idFormato: n, rotuloFormato: o, margensNorm: p, FORMATOS_LIVRES: g, camposDoTexto: Ga, CAMPOS_TEXTO: Fa, FORMATOS: b, colunasTabela: zb, fonteQueCabe: Ab, papel: q, geometria: r, normalizar: N, bloco: G, conferir: _, grade: $, deVistas: aa,
PENAS_PAPEL: ba, TITULO_VISTA_H: ca, revisao: fa, revisoesProjeto: ga, revisoesNaFolha: ha,
revisaoAtual: ia, numeroFolha: ka, escalaFolha: la, nomeArquivo: na, nomeArquivoLote: oa,
parametrosFolha: pa, mapaParametros: qa, proximoNumeroDetalhe: Ra, vistaEmFolha: Sa,
ajustarEixo: ab, eixoGuiaLinhas: bb, tamanhoViewport: cb, colocarViewport: ib,
ESCALAS_VISTA: Ta, escalaViewport: Va, trocarVistaViewport: Wa, deslocarRecorte: Xa, redimensionarViewport: Ya, blocoTexto: Za,
pdfCamadasNorm: K, pdfCamadasDe: L,
CAMPOS_CARIMBO_FOLHA: _a, CAMPOS_CARIMBO_CONJ: $a,
listaFolhas: ub, listaVistas: vb, tabelaRevisoes: wb, blocoDeLista: xb,
CARIMBO_RA: s, MODELOS_CARIMBO: t, carimboConta: y, usarCarimboConta: z, CAMADAS_CARIMBO_RA: Ia, ALT_MAIUSCULA: Ja, ESCALAS_FOLHA: jb,
girarViewport: fb, moverFolhaNoConjunto: Z, tamanhoViewportGirado: db, centralizarBloco: gb, desfazerGiro: hb, modeloCarimbo: v, geometriaDe: D, formatoDaFolha: C, trocarPapelFolha: O, encaixarBlocos: P, dadosCarimbo: Ea, carimboRA: Qa, autotexto: ya, chaveCampo: va, camposLivres: wa,
lerCamposTexto: Aa, camposTexto: Ba, carimboResolvido: Da, tituloCurto: ra, fmtRegistro: sa, cabe: Oa, largTexto: Na,
escolherEscala: pb, empacotar: qb, gerarJogo: rb, gerarJogoAuto: sb,
manterDesenho: X, textoAvisosDesenho: Y, idsUnicos: M };
a.Prancha = Bb;
if (typeof module !== 'undefined' && module.exports) module.exports = Bb;
})(typeof window !== 'undefined' ? window : this);
