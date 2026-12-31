/* OrcaPRO-pacote:metalcalcvista-pacote — gerado de js/metalcalcvista.js por tools/construir-pacotes-js.js. NÃO EDITE. */
import * as THREE from 'three';
import { OrbitControls } from '../bim/vendor/OrbitControls.js';
const a = '1.0.0';
function b(ua, va) { return [ua[0] - va[0], ua[1] - va[1], ua[2] - va[2]]; }
function c(ua, va) { return [ua[0] + va[0], ua[1] + va[1], ua[2] + va[2]]; }
function d(ua, va) { return [ua[0] * va, ua[1] * va, ua[2] * va]; }
function e(ua, va) { return ua[0] * va[0] + ua[1] * va[1] + ua[2] * va[2]; }
function f(ua, va) { return [ua[1] * va[2] - ua[2] * va[1], ua[2] * va[0] - ua[0] * va[2], ua[0] * va[1] - ua[1] * va[0]]; }
function g(ua) { return Math.sqrt(e(ua, ua)); }
function h(ua) { const va = g(ua); return va > 0 ? d(ua, 1 / va) : [0, 0, 0]; }
function i(ua, va) { if (ua == null || ua === '') return va; const wa = Number(ua); return isFinite(wa) ? wa : va; }
function j(ua) { return Array.isArray(ua) ? ua : []; }
function k(ua) { return !!ua && typeof ua === 'object' && !Array.isArray(ua); }
function l(ua, va, wa) { return ua < va ? va : ua > wa ? wa : ua; }
function m(ua) { return Array.isArray(ua) && ua.length >= 3 ? [i(ua[0], 0), i(ua[1], 0), i(ua[2], 0)] : [0, 0, 0]; }
const n = '\u2212';
function o(ua, va) {
if (ua == null || !isFinite(ua)) return '—';
va = va == null ? 2 : va;
const wa = Math.abs(ua).toFixed(va), xa = wa.split('.');
const ya = xa[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
return (ua < 0 && Number(wa) !== 0 ? n : '') + ya + (xa[1] ? ',' + xa[1] : '');
}
function p(ua) { const va = Math.abs(ua); return o(ua, va >= 100 ? 1 : va >= 1 ? 2 : va >= 0.01 ? 3 : 4); }
function q(ua) { return o(ua * 1000, 1) + ' mm'; }
function r(ua) { if (!(ua > 0)) return '0'; if (ua >= 10) return o(Math.round(ua), 0); if (ua >= 1) return o(ua, 1); return o(ua, 2); }
function s(ua) {
if (!(ua > 0) || !isFinite(ua)) return 1;
const va = Math.floor(Math.log10(ua)), wa = Math.pow(10, va), xa = [1, 2, 5, 10].map(za => za * wa);
let ya = xa[0]; for (const za of xa) if (Math.abs(Math.log(za / ua)) < Math.abs(Math.log(ya / ua))) ya = za;
return ya;
}
function t(ua) { return ua <= 0.04045 ? ua / 12.92 : Math.pow((ua + 0.055) / 1.055, 2.4); }
function u(ua) {
ua = String(ua || '#000').replace('#', '');
if (ua.length === 3) ua = ua.split('').map(wa => wa + wa).join('');
const va = parseInt(ua, 16) || 0;
return [(va >> 16 & 255) / 255, (va >> 8 & 255) / 255, (va & 255) / 255];
}
function v(ua) { return u(ua).map(t); }
function w(ua) { const va = v(ua), wa = new THREE.Color(); wa.r = va[0]; wa.g = va[1]; wa.b = va[2]; return wa; }
function x(ua, va) {
ua = l(isFinite(ua) ? ua : 0, 0, 1);
const wa = va.length - 1, xa = ua * wa, ya = Math.min(wa - 1, Math.floor(xa)), za = xa - ya;
const Aa = u(va[ya]), Ba = u(va[ya + 1]);
return [t(Aa[0] + (Ba[0] - Aa[0]) * za), t(Aa[1] + (Ba[1] - Aa[1]) * za), t(Aa[2] + (Ba[2] - Aa[2]) * za)];
}
function y(ua) { return 'linear-gradient(90deg,' + ua.map((va, wa) => va + ' ' + (wa / (ua.length - 1) * 100).toFixed(1) + '%').join(',') + ')'; }
const z = [
{ ate: 0.70, cor: '#0ca30c', faixa: '≤ 0,70', nome: 'com folga', icone: '✓' },
{ ate: 0.90, cor: '#f2a900', faixa: '0,70 a 0,90', nome: 'bem aproveitada', icone: '✓' },
{ ate: 1.00, cor: '#ea6f2d', faixa: '0,90 a 1,00', nome: 'no limite', icone: '!' },
{ ate: Infinity, cor: '#d03b3b', faixa: '> 1,00', nome: 'não passa', icone: '✕' }
];
function A(ua) {
if (ua == null || !isFinite(ua)) return null;
for (const va of z) if (ua <= va.ate + 1e-9) return va;
return z[z.length - 1];
}
const B = ['#b7d3f6', '#9ec5f4', '#86b6ef', '#6da7ec', '#5598e7', '#3987e5', '#2a78d6', '#256abf', '#1c5cab', '#184f95', '#104281', '#0d366b'];
const C = ['#184f95', '#1c5cab', '#256abf', '#2a78d6', '#3987e5', '#5598e7', '#6da7ec', '#86b6ef', '#9ec5f4', '#b7d3f6', '#cde2fb'];
const D = {
claro: {
nome: 'claro', fundo: ['#f6f8fb', '#e1e7ee'], grade: '#c3ccd6', gradeForte: '#aebbc8', sombra: 0.24, contato: 0.07,
neutro: '#b9c3cd', secundaria: '#c9d1d9', fantasma: '#7f91a3', eixo: '#9aabbb', ceu: '#ffffff', chao: '#aab4be',
tinta: '#111d2b', tinta2: '#516375', tinta3: '#7e95aa', painel: '#ffffff', borda: 'rgba(15,39,64,.14)',
rampa: B, tracao: '#2a78d6', compressao: '#e34948', diagrama: '#2a78d6', realce: '#0d6ebd',
luzHemi: 0.78, luzSol: 0.82, luzFill: 0.26
},
escuro: {
nome: 'escuro', fundo: ['#101b27', '#18283a'], grade: '#2a3d50', gradeForte: '#36506a', sombra: 0.42, contato: 0.22,
neutro: '#5a6e82', secundaria: '#3e5064', fantasma: '#8ea3b8', eixo: '#55708a', ceu: '#ffffff', chao: '#2a3542',
tinta: '#ecf2f8', tinta2: '#a9bacb', tinta3: '#7f95aa', painel: '#132331', borda: 'rgba(255,255,255,.10)',
rampa: C, tracao: '#3987e5', compressao: '#e66767', diagrama: '#3987e5', realce: '#3d92cb',
luzHemi: 0.72, luzSol: 0.80, luzFill: 0.22
}
};
function E(ua) {
if (ua === 'claro' || ua === 'escuro') return ua;
try { if (document.documentElement.getAttribute('data-tema') === 'dark') return 'escuro'; } catch (va) {}
return 'claro';
}
const F = 30, G = 12;
const H = { '3d': [-0.8, 0.52, 1.0], iso: [-0.8, 0.52, 1.0], frente: [0, 0.07, 1], lateral: [-1, 0.07, 0], planta: [0, 1, 0.02], topo: [0, 1, 0.02] };
const I = [
{ id: 'aproveitamento', nome: 'Aproveitamento', tecla: '1' },
{ id: 'deformada', nome: 'Deformada', tecla: '2' },
{ id: 'flambagem', nome: 'Flambagem', tecla: '3' },
{ id: 'esforcos', nome: 'Esforços', tecla: '4' },
{ id: 'vento', nome: 'Vento', tecla: '5' }
];
function J(ua) {
const va = String(ua || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
if (/^apro/.test(va) || va === 'razao' || va === 'cores') return 'aproveitamento';
if (/^defor/.test(va) || /^desloc/.test(va)) return 'deformada';
if (/^flamb/.test(va) || /^modo/.test(va)) return 'flambagem';
if (/^esfor/.test(va) || /^diagr/.test(va)) return 'esforcos';
if (/^vent/.test(va)) return 'vento';
return null;
}
const K = { pilar: 'Pilar', viga: 'Viga de cobertura', tapamento: 'Coluna de tapamento' };
function L(ua, va) {
if (va) return va.papel || 'membro';
const wa = String(ua.id);
if (ua.papel === 'contravento' || /^X[PC]/.test(wa)) return 'contravento';
if (/^PT/.test(wa)) return 'travamento';
if (/^(ES|BE|TR|TO)/.test(wa)) return 'escora';
return 'outra';
}
function M(ua) {
const va = ua.id;
if (/^XP/.test(va)) return 'Contraventamento da parede';
if (/^XC/.test(va)) return 'Contraventamento da cobertura';
if (/^BE/.test(va)) return 'Terça do beiral';
if (/^ES/.test(va)) return 'Terça';
if (/^TR/.test(va)) return 'Travessa lateral';
if (/^TO/.test(va)) return 'Travessa do oitão';
if (/^PT/.test(va)) return 'Viga de travamento';
if (ua.tipo === 'contravento') return 'Contraventamento';
return 'Barra';
}
function N(ua) {
const va = { ok: false, motivo: '', avisos: [], problemas: [] };
if (!k(ua)) { va.motivo = 'Nenhum resultado de cálculo para mostrar.'; return va; }
const wa = ua.modelo;
if (!k(wa) || !k(wa.modelo)) {
va.motivo = ua.motivo || (j(ua.problemas)[0] && ua.problemas[0].texto) || 'O cálculo não chegou a montar o modelo.';
va.problemas = j(ua.problemas);
return va;
}
const xa = wa.modelo, ya = k(wa.layout) ? wa.layout : {};
va.r = ua; va.layout = ya;
const za = new Map();
for (const Sa of j(xa.nos)) if (k(Sa) && Sa.id != null) za.set(String(Sa.id), [i(Sa.x, 0), i(Sa.y, 0), i(Sa.z, 0)]);
va.nos = za;
const Aa = [], Ba = new Map(), Ca = new Map();
const Da = j(ua.servico).filter(k);
for (const Sa of j(wa.membros)) {
if (!k(Sa) || Sa.id == null) continue;
const Ta = {
id: String(Sa.id), papel: Sa.papel || 'membro', grupo: Sa.grupo || Sa.papel, k: Sa.k, lado: Sa.lado, L: i(Sa.L, 0),
secao: k(Sa.secao) ? Sa.secao : {}, aco: k(Sa.aco) ? Sa.aco : null, segs: j(Sa.segs).map(String), nos: j(Sa.nos).map(String),
flambagem: k(Sa.flambagem) ? Sa.flambagem : null, maosFrancesas: j(Sa.maosFrancesas), indice: Aa.length, barras: []
};
const Ua = k(ua.membros) ? ua.membros[Ta.id] : null;
Ta.verif = k(Ua) ? Ua : null;
Ta.razaoELU = Ta.verif ? i(Ta.verif.razao, null) : null;
Ta.servico = Da.filter(Va => String(Va.membro) === Ta.id);
Ta.razaoELS = Ta.servico.length ? Math.max.apply(null, Ta.servico.map(Va => i(Va.razao, 0))) : null;
Aa.push(Ta); Ba.set(Ta.id, Ta);
for (const Va of Ta.segs) Ca.set(Va, Ta);
}
va.membros = Aa; va.memPorId = Ba;
const Ea = [], Fa = new Map(), Ga = k(wa.secoes) ? wa.secoes : {};
const Ha = k(ua.travessas) ? ua.travessas : {};
const Ia = { terca: k(ua.tercas) && ua.tercas.perfil ? ua.tercas : null, travLat: k(Ha.lateral) && Ha.lateral.perfil ? Ha.lateral : null, travOit: k(Ha.oitao) && Ha.oitao.perfil ? Ha.oitao : null };
va.SEC = Ia;
let Ja = 0;
for (const Sa of j(xa.barras)) {
if (!k(Sa) || Sa.id == null) continue;
const Ta = String(Sa.id), Ua = za.get(String(Sa.i)), Va = za.get(String(Sa.j));
if (!Ua || !Va) { Ja++; continue; }
const Wa = b(Va, Ua), Xa = g(Wa);
if (!(Xa > 1e-9)) continue;
const Ya = d(Wa, 1 / Xa);
let Za = Array.isArray(Sa.vy) ? Sa.vy.map(Number) : null;
if (!Za || g(f(Ya, h(Za))) < 1e-3) Za = Math.abs(Ya[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
const _a = h(b(Za, d(Ya, e(Za, Ya)))), $a = f(Ya, _a);
const ab = Ca.get(Ta) || null, bb = L(Sa, ab);
let cb = null, db = null;
if (ab) cb = ab.secao;
else if (bb === 'contravento') cb = Ga.contravento;
else if (bb === 'escora') {
db = /^(ES|BE)/.test(Ta) ? 'terca' : /^TO/.test(Ta) ? 'travOit' : /^TR/.test(Ta) ? 'travLat' : null;
const fb = db ? Ia[db] : null;
cb = fb && k(fb.secao) ? { nome: fb.perfil, frio: fb.secao } : Ga.escora;
}
else if (bb === 'travamento') cb = Ga.viga || Ga.pilar;
const eb = {
id:Ta, i: String(Sa.i), j: String(Sa.j), p0: Ua, p1: Va, L: Xa, ex:Ya, ey:_a, ez:$a, libera: k(Sa.libera) ? Sa.libera : {},
tracao: !!Sa.tracao, nElem: Sa.tracao ? 1 : Math.max(1, Math.round(i(Sa.nElem, 1))), membro: ab, tipo:bb,
secao: k(cb) ? cb : null, indice: Ea.length, grupoSec:db, sec: db ? Ia[db] : null
};
Ea.push(eb); Fa.set(Ta, eb);
if (ab) ab.barras.push(eb);
}
if (Ja) va.avisos.push(Ja + ' barra(s) sem nó no resultado (amostra enxugada?) ficaram de fora.');
for (const Sa of Aa) {
Sa.barras.sort((Ua, Va) => Sa.segs.indexOf(Ua.id) - Sa.segs.indexOf(Va.id));
let Ta = 0; for (const Ua of Sa.barras) { Ua.x0 = Ta; Ta += Ua.L; }
Sa.Lgeo = Ta;
}
va.barras = Ea; va.barPorId = Fa;
if (!Ea.length) { va.motivo = 'O resultado não traz as barras do modelo (nós ou barras ausentes).'; return va; }
va.alvos = [];
for (const Sa of Aa) { Sa.chave = va.alvos.length; va.alvos.push({ tipo: 'membro', ref: Sa }); }
for (const Sa of Ea) {
if (Sa.membro) Sa.chave = Sa.membro.chave;
else { Sa.chave = va.alvos.length; va.alvos.push({ tipo: 'barra', ref: Sa }); }
}
const Ka = [1e18, 1e18, 1e18], La = [-1e18, -1e18, -1e18];
for (const Sa of Ea) for (const Ta of [Sa.p0, Sa.p1]) for (let Ua = 0; Ua < 3; Ua++) { if (Ta[Ua] < Ka[Ua]) Ka[Ua] = Ta[Ua]; if (Ta[Ua] > La[Ua]) La[Ua] = Ta[Ua]; }
va.mn = Ka; va.mx = La; va.centro = d(c(Ka, La), 0.5); va.diag = Math.max(1, g(b(La, Ka)));
va.dimMax = Math.max(1, La[0] - Ka[0], La[1] - Ka[1], La[2] - Ka[2]);
const Ma = k(ua.analise) && k(ua.analise.combinacoes) ? ua.analise.combinacoes : {};
va.AC = Ma;
const Na = Sa => k(Ma[Sa]) && Ma[Sa].ok !== false && k(Ma[Sa].barras);
va.combs = [];
for (const Sa of j(ua.combinacoes)) if (k(Sa) && Na(String(Sa.id))) va.combs.push({ id: String(Sa.id), nome: Sa.nome || '', tipo: Sa.tipo || '', descricao: Sa.descricao || '' });
for (const Sa of j(ua.casos)) if (k(Sa) && Na('caso_' + Sa.id)) va.combs.push({ id: 'caso_' + Sa.id, nome: Sa.nome || String(Sa.id), tipo: 'caso', descricao: 'caso ' + Sa.id + ', característico' });
for (const Sa of Object.keys(Ma)) if (Na(Sa) && !va.combs.some(Ta => Ta.id === Sa)) va.combs.push({ id:Sa, nome: Sa, tipo: /^ELU/.test(Sa) ? 'ELU' : /^ELS/.test(Sa) ? 'ELS-rara' : 'outra', descricao: '' });
va.combPorId = new Map(va.combs.map(Sa => [Sa.id, Sa]));
const Oa = k(ua.contravento) ? ua.contravento : null;
let Pa = null;
if (Oa && k(Oa.verificacao)) {
Pa = i(Oa.verificacao.pior && Oa.verificacao.pior.NRd, null);
if (Pa == null) { const Sa = j(Oa.verificacao.verificacoes)[0]; if (Sa) Pa = i(Sa.resistencia, null); }
}
va.cv = { NRd:Pa, perfil: Oa ? Oa.perfil : null, verif: Oa ? Oa.verificacao : null, barra: Oa ? Oa.barra : null };
const Qa = va.combs.filter(Sa => Sa.tipo === 'ELU');
for (const Sa of Ea) {
if (Sa.tipo !== 'contravento') continue;
let Ta = 0, Ua = null, Va = 0, Wa = 0;
for (const Xa of Qa) {
const Ya = Ma[Xa.id].barras[Sa.id];
if (!Ya) continue;
const Za = !Ya.inativa && j(Ya.estacoes)[0] ? i(Ya.estacoes[0].N, 0) : 0;
if (!Ya.inativa && Za > 0) { Va++; if (Za > Ta) { Ta = Za; Ua = Xa.id; } } else Wa++;
}
Sa.cvN = Ta; Sa.cvComb = Ua; Sa.nTracao = Va; Sa.nFrouxa = Wa; Sa.frouxa = Va === 0 && Wa > 0;
Sa.razao = Pa && !Sa.frouxa ? Ta / Pa : (Sa.frouxa ? 0 : null);
}
va.lig = k(ua.ligacoes) ? ua.ligacoes : null;
const Ra = j(ua.ventoCasos).filter(k);
va.vento = k(ua.vento) && j(ua.vento.casos).length ? ua.vento : null;
va.ventoLista = va.vento ? j(va.vento.casos).filter(Sa => k(Sa) && k(Sa.pressao)).map(Sa => {
const Ta = Ra.find(Ua => String(Ua.origem) === String(Sa.id)) || {};
return { id: String(Sa.id), idW: Ta.id ? String(Ta.id) : String(Sa.id), nome: Sa.nome || Ta.nome || String(Sa.id), direcao: i(Sa.direcao, 0), cpi: i(Sa.cpi, null), cpiMotivo: Sa.cpiMotivo || '', q: i(Sa.q, null), pressao: Sa.pressao };
}) : [];
va.ventoNomes = new Map(j(ua.ventoCasos).filter(k).map(Sa => [String(Sa.id), Sa.nome || String(Sa.id)]));
for (const Sa of va.combs) if (Sa.tipo === 'caso' && va.ventoNomes.has(Sa.id.replace(/^caso_/, ''))) Sa.nome = va.ventoNomes.get(Sa.id.replace(/^caso_/, ''));
va.porticos = [];
j(ya.zs).map(Number).forEach((Sa, Ta) => {
const Ua = Ea.filter(Va => Math.abs(Va.p0[2] - Sa) < 1e-3 && Math.abs(Va.p1[2] - Sa) < 1e-3 && Va.tipo !== 'contravento');
if (Ua.length) va.porticos.push({ k:Ta, z:Sa, barras: Ua, membros: Aa.filter(Va => Va.barras.length && Va.barras.every(Wa => Ua.indexOf(Wa) >= 0)) });
});
va.flamb = j(ua.flambagem).filter(Sa => k(Sa) && j(Sa.modos).length).map((Sa, Ta) => ({
i:Ta, combinacao: String(Sa.combinacao || ''), nome: Sa.nome || '', lambda: i(Sa.lambda, null),
modos: j(Sa.modos).filter(Ua => k(Ua) && k(Ua.desloc) && i(Ua.lambda, 0) > 0).map(Ua => ({ lambda: i(Ua.lambda, null), desloc: Ua.desloc }))
})).filter(Sa => Sa.modos.length);
va.flamb.forEach((Sa, Ta) => { Sa.i = Ta; if (!(Sa.lambda > 0)) Sa.lambda = Sa.modos[0].lambda; });
va.flambSem = j(ua.flambagem).filter(Sa => k(Sa) && !(i(Sa.lambda, 0) > 0)).map(Sa => ({ combinacao: String(Sa.combinacao || ''), ate: i(Sa.semPositivoAte, null) }));
va.aprovado = ua.aprovado; va.falhas = i(ua.falhas, 0);
va.incompleto = !!(ua.situacao && ua.situacao.id === 'incompleto'); va.nNaoVerif = j(ua.naoVerificados).length;
va.ok = true;
return va;
}
function O(ua, va) {
const wa = ua.barras; if (!wa.length) return null;
for (const ya of wa) if (va <= ya.x0 + ya.L + 1e-9) { const za = l((va - ya.x0) / ya.L, 0, 1); return c(ya.p0, d(b(ya.p1, ya.p0), za)); }
const xa = wa[wa.length - 1]; return xa.p1.slice();
}
function P(ua, va) {
if (va === 'elu') return ua.razaoELU;
if (va === 'els') return ua.razaoELS;
const wa = ua.razaoELU, xa = ua.razaoELS;
return wa == null ? xa : xa == null ? wa : Math.max(wa, xa);
}
const Q = { terca: 'Terças', travLat: 'Travessas laterais', travOit: 'Travessas do oitão' };
function R(ua, va) {
if (!ua) return null;
if (va !== 'elu' && va !== 'els') return i(ua.razao, null);
let wa = null;
for (const xa of j(ua.verificacoes)) { if (!k(xa)) continue; const ya = /flecha|desloca/i.test(String(xa.nome || '')); if ((va === 'els') === ya) wa = Math.max(wa == null ? 0 : wa, i(xa.razao, 0)); }
return wa;
}
const S = { pilar: ['base', 'joelho'], viga: ['joelho', 'cumeeira', 'clip'], tapamento: ['baseTapamento'], contravento: ['contravento'], terca: ['clip'] };
function T(ua) { return (K[ua.papel] || 'Barra') + ' ' + ua.id; }
function U(ua, va) {
const wa = [];
if (ua.k != null && isFinite(ua.k)) wa.push('pórtico ' + (ua.k + 1));
if (ua.papel === 'pilar' && ua.lado != null) wa.push(ua.lado ? 'lado direito' : 'lado esquerdo');
if (ua.papel === 'viga' && /R$/.test(ua.id)) wa.push('água direita');
if (ua.papel === 'viga' && /L$/.test(ua.id)) wa.push(va && va.layout && va.layout.aguas === 1 ? 'água única' : 'água esquerda');
return wa.join(' · ');
}
function V(ua, va, wa) {
const xa = ua.Lgeo || ua.L || 0, ya = xa > 0 ? va / xa : 0;
let za = 'x = ' + o(va, 2) + ' m';
if (ua.papel === 'pilar' || ua.papel === 'tapamento') { if (ya < 0.02) za += ' (base)'; else if (ya > 0.98) za += ' (topo)'; }
else if (ua.papel === 'viga') { if (ya < 0.02) za += ' (beiral)'; else if (ya > 0.98) za += (wa && wa.layout && wa.layout.aguas === 1 ? ' (beiral)' : ' (cumeeira)'); }
return za;
}
const W = new Map();
function X(ua) { let va = 0; for (let wa = 0; wa < ua.length; wa++) { const xa = ua[wa], ya = ua[(wa + 1) % ua.length]; va += xa[0] * ya[1] - ya[0] * xa[1]; } return va / 2; }
function Y(ua) {
let va = 0, wa = 0, xa = 0;
for (let ya = 0; ya < ua.length; ya++) { const za = ua[ya], Aa = ua[(ya + 1) % ua.length], Ba = za[0] * Aa[1] - Aa[0] * za[1]; va += Ba; wa += (za[0] + Aa[0]) * Ba; xa += (za[1] + Aa[1]) * Ba; }
if (Math.abs(va) < 1e-18) { let ya = 0, za = 0; for (const Aa of ua) { ya += Aa[0]; za += Aa[1]; } return [ya / ua.length, za / ua.length]; }
return [wa / (3 * va), xa / (3 * va)];
}
function Z(ua, va) { const wa = []; for (let xa = 0; xa < va; xa++) { const ya = 2 * Math.PI * xa / va; wa.push([ua * Math.cos(ya), ua * Math.sin(ya)]); } return wa; }
function _(ua, va, wa, xa) {
wa = Math.max(0, Math.min(wa, ua / 2 - 1e-9, va / 2 - 1e-9)); xa = xa || 4;
if (wa <= 1e-9) return [[-ua / 2, -va / 2], [ua / 2, -va / 2], [ua / 2, va / 2], [-ua / 2, va / 2]];
const ya = [], za = [[ua / 2 - wa, -va / 2 + wa, -Math.PI / 2], [ua / 2 - wa, va / 2 - wa, 0], [-ua / 2 + wa, va / 2 - wa, Math.PI / 2], [-ua / 2 + wa, -va / 2 + wa, Math.PI]];
for (const Aa of za) for (let Ba = 0; Ba <= xa; Ba++) { const Ca = Aa[2] + (Math.PI / 2) * Ba / xa; ya.push([Aa[0] + wa * Math.cos(Ca), Aa[1] + wa * Math.sin(Ca)]); }
return ya;
}
function $(ua, va) {
const wa = ua.length, xa = va / 2, ya = [], za = [], Aa = [];
for (let Ba = 0; Ba < wa - 1; Ba++) { const Ca = ua[Ba + 1][0] - ua[Ba][0], Da = ua[Ba + 1][1] - ua[Ba][1], Ea = Math.hypot(Ca, Da) || 1; Aa.push([-Da / Ea, Ca / Ea]); }
for (let Ba = 0; Ba < wa; Ba++) {
let Ca;
if (Ba === 0) Ca = Aa[0]; else if (Ba === wa - 1) Ca = Aa[wa - 2];
else { const Da = Aa[Ba - 1], Ea = Aa[Ba], Fa = [Da[0] + Ea[0], Da[1] + Ea[1]], Ga = Math.hypot(Fa[0], Fa[1]) || 1; Ca = [Fa[0] / Ga, Fa[1] / Ga]; const Ha = 1 / Math.max(0.5, Ca[0] * Ea[0] + Ca[1] * Ea[1]); Ca = [Ca[0] * Ha, Ca[1] * Ha]; }
ya.push([ua[Ba][0] + Ca[0] * xa, ua[Ba][1] + Ca[1] * xa]); za.push([ua[Ba][0] - Ca[0] * xa, ua[Ba][1] - Ca[1] * xa]);
}
return ya.concat(za.reverse());
}
function aa(ua) { return ua.map(va => [va[1] * 0.001, va[0] * 0.001]); }
function ba(ua) {
if (!k(ua)) return null;
const va = ua.forma, wa = xa => i(ua[xa], 0);
if (va === 'I') {
const xa = wa('d'), ya = wa('bf'), za = wa('tw'), Aa = wa('tf'); if (!(xa > 2 * Aa && ya > za && za > 0 && Aa > 0)) return null;
const Ba = xa / 2, Ca = ya / 2, Da = za / 2;
return { ext: aa([[-Ca, -Ba], [Ca, -Ba], [Ca, -Ba + Aa], [Da, -Ba + Aa], [Da, Ba - Aa], [Ca, Ba - Aa], [Ca, Ba], [-Ca, Ba], [-Ca, Ba - Aa], [-Da, Ba - Aa], [-Da, -Ba + Aa], [-Ca, -Ba + Aa]]), furos: [] };
}
if (va === 'U') {
const xa = wa('d'), ya = wa('bf'), za = wa('tw'), Aa = wa('tf'); if (!(xa > 2 * Aa && ya > za && za > 0 && Aa > 0)) return null;
const Ba = xa / 2;
return { ext: aa([[0, -Ba], [ya, -Ba], [ya, -Ba + Aa], [za, -Ba + Aa], [za, Ba - Aa], [ya, Ba - Aa], [ya, Ba], [0, Ba]]), furos: [] };
}
if (va === 'L') {
const xa = i(ua.a, wa('d')), ya = i(ua.b, i(ua.bf, xa)), za = wa('t'); if (!(xa > za && ya > za && za > 0)) return null;
return { ext: aa([[0, 0], [ya, 0], [ya, za], [za, za], [za, xa], [0, xa]]), furos: [] };
}
if (va === 'tubo-ret') {
const xa = wa('h'), ya = wa('b'), za = i(ua.t, wa('tn')), Aa = i(ua.ro, 2 * za); if (!(xa > 2 * za && ya > 2 * za && za > 0)) return null;
return { ext: aa(_(ya, xa, Aa, 4)), furos: [aa(_(ya - 2 * za, xa - 2 * za, Math.max(0, Aa - za), 4))] };
}
if (va === 'tubo-circ') {
const xa = wa('D'), ya = i(ua.t, wa('tn')); if (!(xa > 2 * ya && ya > 0)) return null;
return { ext: aa(Z(xa / 2, 24)), furos: [aa(Z(xa / 2 - ya, 24))] };
}
if (va === 'circ') { const xa = wa('d'); if (!(xa > 0)) return null; return { ext: aa(Z(xa / 2, 14)), furos: [] }; }
if (va === 'ret') { const xa = wa('b'), ya = wa('h'); if (!(xa > 0 && ya > 0)) return null; return { ext: aa(_(xa, ya, 0)), furos: [] }; }
if (Array.isArray(ua.linhaMedia) && ua.linhaMedia.length >= 2 && wa('t') > 0) {
return { ext: aa($(ua.linhaMedia.map(xa => [i(xa[0], 0), i(xa[1], 0)]), wa('t'))), furos: [] };
}
return null;
}
function ca(ua) {
const va = i(ua.t, 0), wa = i(ua.bw, 0), xa = i(ua.bf, 0), ya = i(ua.D, 0), za = String(ua.tipo || 'Ue').replace(/\s+/g, '');
if (!(va > 0 && wa > 2 * va && xa > va)) return null;
const Aa = (wa - va) / 2, Ba = xa - va, Ca = ya - va / 2;
let Da;
if (/^Z/.test(za)) Da = ya > va ? [[Ba, Aa - Ca], [Ba, Aa], [0, Aa], [0, -Aa], [-Ba, -Aa], [-Ba, -Aa + Ca]] : [[Ba, Aa], [0, Aa], [0, -Aa], [-Ba, -Aa]];
else if (za === 'L') Da = [[0, wa - va / 2], [0, 0], [xa - va / 2, 0]];
else if (ya > va && za !== 'U') Da = [[Ba, Aa - Ca], [Ba, Aa], [0, Aa], [0, -Aa], [Ba, -Aa], [Ba, -Aa + Ca]];
else Da = [[Ba, Aa], [0, Aa], [0, -Aa], [Ba, -Aa]];
return { ext: aa($(Da, va)), furos: [] };
}
function da(ua) {
if (ua === 'escora') return { ext: aa($([[58, 55], [58, 74], [0, 74], [0, -74], [58, -74], [58, -55]], 2.6)), furos: [] };
return { ext: aa(_(100, 100, 0)), furos: [aa(_(94, 94, 0))] };
}
function ea(ua) {
let va = ua.ext.map(La => La.slice()), wa = ua.furos.map(La => La.map(Ma => Ma.slice()));
if (X(va) < 0) va.reverse();
wa = wa.map(La => (X(La) > 0 ? La.reverse() : La));
const xa = X(va), ya = Y(va);
let za = xa, Aa = ya[0] * xa, Ba = ya[1] * xa;
for (const La of wa) { const Ma = X(La), Na = Y(La); za += Ma; Aa += Na[0] * Ma; Ba += Na[1] * Ma; }
const Ca = za ? Aa / za : 0, Da = za ? Ba / za : 0, Ea = La => La.map(Ma => [Ma[0] - Ca, Ma[1] - Da]);
va = Ea(va); wa = wa.map(Ea);
const Fa = [];
for (const La of [va].concat(wa)) for (let Ma = 0; Ma < La.length; Ma++) {
const Na = La[Ma], Oa = La[(Ma + 1) % La.length], Pa = Oa[0] - Na[0], Qa = Oa[1] - Na[1], Ra = Math.hypot(Pa, Qa);
if (Ra < 1e-9) continue;
Fa.push({ a:Na, b:Oa, n: [Qa / Ra, -Pa / Ra] });
}
const Ga = La => La.map(Ma => new THREE.Vector2(Ma[0], Ma[1]));
let Ha = [];
try { Ha = THREE.ShapeUtils.triangulateShape(Ga(va), wa.map(Ga)); } catch (La) { Ha = []; }
const Ia = va.concat.apply(va, wa);
const Ja = Ha.map(La => {
const Ma = Ia[La[0]], Na = Ia[La[1]], Oa = Ia[La[2]];
const Pa = (Na[0] - Ma[0]) * (Oa[1] - Ma[1]) - (Na[1] - Ma[1]) * (Oa[0] - Ma[0]);
return Pa >= 0 ? [La[0], La[1], La[2]] : [La[0], La[2], La[1]];
});
let Ka = 0; for (const La of Ia) Ka = Math.max(Ka, Math.hypot(La[0], La[1]));
return { arestas:Fa, capPts: Ia, capTris:Ja, raio:Ka };
}
function fa(ua, va) {
if (ua && k(ua.frio)) {
const za = ua.frio, Aa = 'frio:' + [za.tipo, za.bw, za.bf, za.D, za.t].join('|');
if (W.has(Aa)) return W.get(Aa);
let Ba = null; try { const Ca = ca(za); if (Ca) Ba = ea(Ca); } catch (Ca) { Ba = null; }
if (!Ba || !Ba.arestas.length) Ba = ea(da(va));
W.set(Aa, Ba); return Ba;
}
const wa = ua && k(ua.mm) ? ua.mm : null;
const xa = wa ? JSON.stringify([wa.forma, wa.d, wa.bf, wa.tw, wa.tf, wa.a, wa.b, wa.t, wa.tn, wa.h, wa.D, wa.ro, wa.tipoFrio, wa.bw, wa.linhaMedia ? wa.linhaMedia.length : 0]) : 'gen:' + va;
if (W.has(xa)) return W.get(xa);
let ya = null;
try { const za = ba(wa); if (za) ya = ea(za); } catch (za) { ya = null; }
if (!ya || !ya.arestas.length) ya = ea(da(va));
W.set(xa, ya);
return ya;
}
function ga(ua, va) {
let wa = 0, xa = 0;
for (const Ha of ua) { const Ia = Ha.perfil.arestas.length, Ja = Ha.am.length; wa += Ia * Ja * 2 + 2 * Ha.perfil.capPts.length; xa += Ia * (Ja - 1) * 6 + 2 * Ha.perfil.capTris.length * 3; }
const ya = new Float32Array(wa * 3), za = new Float32Array(wa * 3), Aa = new Float32Array(wa * 3), Ba = new Float32Array(wa);
const Ca = new Float32Array(wa * 3);
const Da = wa > 65535 ? new Uint32Array(xa) : new Uint16Array(xa);
let Ea = 0, Fa = 0;
for (const Ha of ua) {
const Ia = Ha.B, Ja = Ia.ex, Ka = Ia.ey, La = Ia.ez, Ma = Ha.am, Na = Ma.length, Oa = Ha.perfil, Pa = Ha.chave;
const Qa = new Float64Array(Na), Ra = new Float64Array(Na), Sa = new Float64Array(Na);
for (let Ta = 0; Ta < Na; Ta++) { const Ua = Ma[Ta].s * Ia.L; Qa[Ta] = Ia.p0[0] + Ja[0] * Ua; Ra[Ta] = Ia.p0[1] + Ja[1] * Ua; Sa[Ta] = Ia.p0[2] + Ja[2] * Ua; }
for (const Ta of Oa.arestas) {
const Ua = Ka[0] * Ta.n[0] + La[0] * Ta.n[1], Va = Ka[1] * Ta.n[0] + La[1] * Ta.n[1], Wa = Ka[2] * Ta.n[0] + La[2] * Ta.n[1];
const Xa = Ka[0] * Ta.a[0] + La[0] * Ta.a[1], Ya = Ka[1] * Ta.a[0] + La[1] * Ta.a[1], Za = Ka[2] * Ta.a[0] + La[2] * Ta.a[1];
const _a = Ka[0] * Ta.b[0] + La[0] * Ta.b[1], $a = Ka[1] * Ta.b[0] + La[1] * Ta.b[1], ab = Ka[2] * Ta.b[0] + La[2] * Ta.b[1];
const bb = Ea;
for (let cb = 0; cb < Na; cb++) {
const db = Ma[cb].c, eb = Ma[cb].d;
for (let fb = 0; fb < 2; fb++) {
const gb = Ea * 3;
ya[gb] = Qa[cb] + (fb ? _a : Xa); ya[gb + 1] = Ra[cb] + (fb ? $a : Ya); ya[gb + 2] = Sa[cb] + (fb ? ab : Za);
za[gb] = Ua; za[gb + 1] = Va; za[gb + 2] = Wa;
Aa[gb] = db[0]; Aa[gb + 1] = db[1]; Aa[gb + 2] = db[2];
if (eb) { Ca[gb] = eb[0]; Ca[gb + 1] = eb[1]; Ca[gb + 2] = eb[2]; }
Ba[Ea] = Pa; Ea++;
}
}
for (let cb = 0; cb < Na - 1; cb++) {
const db = bb + cb * 2, eb = db + 1, fb = db + 2, gb = db + 3;
Da[Fa++] = db; Da[Fa++] = eb; Da[Fa++] = gb;
Da[Fa++] = db; Da[Fa++] = gb; Da[Fa++] = fb;
}
}
for (let Ta = 0; Ta < 2; Ta++) {
const Ua = Ta ? Na - 1 : 0, Va = Ta ? 1 : -1, Wa = Ma[Ua].c, Xa = Ma[Ua].d, Ya = Ea;
for (const Za of Oa.capPts) {
const _a = Ea * 3;
ya[_a] = Qa[Ua] + Ka[0] * Za[0] + La[0] * Za[1]; ya[_a + 1] = Ra[Ua] + Ka[1] * Za[0] + La[1] * Za[1]; ya[_a + 2] = Sa[Ua] + Ka[2] * Za[0] + La[2] * Za[1];
za[_a] = Ja[0] * Va; za[_a + 1] = Ja[1] * Va; za[_a + 2] = Ja[2] * Va;
Aa[_a] = Wa[0]; Aa[_a + 1] = Wa[1]; Aa[_a + 2] = Wa[2];
if (Xa) { Ca[_a] = Xa[0]; Ca[_a + 1] = Xa[1]; Ca[_a + 2] = Xa[2]; }
Ba[Ea] = Pa; Ea++;
}
for (const Za of Oa.capTris) {
if (Va > 0) { Da[Fa++] = Ya + Za[0]; Da[Fa++] = Ya + Za[1]; Da[Fa++] = Ya + Za[2]; }
else { Da[Fa++] = Ya + Za[0]; Da[Fa++] = Ya + Za[2]; Da[Fa++] = Ya + Za[1]; }
}
}
}
const Ga = new THREE.BufferGeometry();
Ga.setAttribute('position', new THREE.BufferAttribute(ya, 3));
Ga.setAttribute('normal', new THREE.BufferAttribute(za, 3));
Ga.setAttribute('color', new THREE.BufferAttribute(Aa, 3));
Ga.setAttribute('aId', new THREE.BufferAttribute(Ba, 1));
Ga.setAttribute('aDesl', new THREE.BufferAttribute(Ca, 3));
Ga.setIndex(new THREE.BufferAttribute(Da, 1));
Ga.computeBoundingSphere();
if (Ga.boundingSphere) Ga.boundingSphere.radius *= 1.5;
return Ga;
}
const ha = `
uniform vec2 uRes;
uniform float uLarg;
uniform float uEscala;
attribute vec3 iA;
attribute vec3 iB;
attribute vec3 iCA;
attribute vec3 iCB;
attribute vec3 iDA;
attribute vec3 iDB;
attribute float iId;
varying vec3 vCor;
varying float vId;
void aparar(const in vec4 s, inout vec4 e) {
  float a = projectionMatrix[2][2];
  float b = projectionMatrix[3][2];
  float perto = -0.5 * b / a;
  float t = (perto - s.z) / (e.z - s.z);
  e.xyz = mix(s.xyz, e.xyz, t);
}
void main() {
  vec4 va = modelViewMatrix * vec4(iA + uEscala * iDA, 1.0);
  vec4 vb = modelViewMatrix * vec4(iB + uEscala * iDB, 1.0);
  if (va.z < 0.0 && vb.z >= 0.0) aparar(va, vb);
  else if (vb.z < 0.0 && va.z >= 0.0) aparar(vb, va);
  vec4 ca = projectionMatrix * va;
  vec4 cb = projectionMatrix * vb;
  vec2 sa = ca.xy / ca.w * uRes * 0.5;
  vec2 sb = cb.xy / cb.w * uRes * 0.5;
  vec2 d = sb - sa;
  float l = length(d);
  vec2 dir = l > 1e-5 ? d / l : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);
  bool fim = position.y > 0.5;
  vec4 c = fim ? cb : ca;
  vec2 off = nrm * position.x * uLarg * 0.5 + dir * (fim ? 0.5 : -0.5) * uLarg;
  c.xy += off / (uRes * 0.5) * c.w;
  gl_Position = c;
  vCor = fim ? iCB : iCA;
  vId = iId;
}`;
const ia = `
uniform float uOpac;
uniform float uSel;
uniform float uHover;
uniform vec3 uFundo;
varying vec3 vCor;
varying float vId;
void main() {
  vec3 c = vCor;
  if (uSel > -0.5 && abs(vId - uSel) > 0.5) c = mix(c, uFundo, 0.7);
  if (uHover > -0.5 && abs(vId - uHover) < 0.5) c = mix(c, vec3(1.0), 0.3);
  gl_FragColor = vec4(c, uOpac);
  #include <encodings_fragment>
}`;
class ja {
constructor(ua) { this.host = ua; this.itens = []; }
limpar() { for (const ua of this.itens) { if (ua.el && ua.el.parentNode) ua.el.parentNode.removeChild(ua.el); } this.itens = []; }
definir(ua) {
this.limpar();
const va = document.createDocumentFragment();
for (const wa of ua) {
const xa = document.createElement('div');
xa.className = 'mcv-rot mcv-rot--' + (wa.classe || 'valor');
if (wa.cor) { const za = document.createElement('i'); za.className = 'mcv-rot-m'; za.style.background = wa.cor; xa.appendChild(za); }
const ya = document.createElement('b'); ya.textContent = wa.texto; xa.appendChild(ya);
if (wa.sub) { const za = document.createElement('span'); za.textContent = wa.sub; xa.appendChild(za); }
xa.style.visibility = 'hidden';
va.appendChild(xa);
this.itens.push(Object.assign({}, wa, { el:xa }));
}
this.host.appendChild(va);
for (const wa of this.itens) { wa.w = wa.el.offsetWidth || 40; wa.h = wa.el.offsetHeight || 18; }
this.itens.sort((wa, xa) => (xa.prioridade || 0) - (wa.prioridade || 0));
}
layout(ua, va, wa, xa, ya) {
const za = [], Aa = [], Ba = new THREE.Vector3(), Ca = new THREE.Vector3(), Da = ua.matrixWorldInverse;
const Ea = new Map(), Fa = ua.position;
for (const Ga of this.itens) if (Ga.grupo) {
const Ha = Math.hypot(Ga.pos[0] - Fa.x, Ga.pos[1] - Fa.y, Ga.pos[2] - Fa.z), Ia = Ea.get(Ga.grupo);
if (!Ia || Ha < Ia.d) Ea.set(Ga.grupo, { d:Ha, it:Ga });
}
for (const Ga of this.itens) {
if (Ga.grupo && Ea.get(Ga.grupo).it !== Ga) { Ga.vis = false; continue; }
const Ha = Ga.desl ? c(Ga.pos, d(Ga.desl, xa)) : Ga.pos;
Ba.set(Ha[0], Ha[1], Ha[2]);
const Ia = Ba.clone().applyMatrix4(Da).z;
if (Ia > -ua.near) { Ga.vis = false; continue; }
Ba.project(ua);
let Ja = (Ba.x + 1) / 2 * va, Ka = (1 - Ba.y) / 2 * wa;
const La = ya ? ya(Ga).w : Ga.w, Ma = ya ? ya(Ga).h : Ga.h;
let Na, Oa;
if (Ga.ancora === 'centro') { Na = Ja - La / 2; Oa = Ka - Ma / 2; }
else if (Ga.ancora === 'longe' && Ga.pos2) {
const Ua = Ga.desl2 ? c(Ga.pos2, d(Ga.desl2, xa)) : Ga.pos2;
Ca.set(Ua[0], Ua[1], Ua[2]).project(ua);
let Va = Ja - (Ca.x + 1) / 2 * va, Wa = Ka - (1 - Ca.y) / 2 * wa; const Xa = Math.hypot(Va, Wa);
if (Xa > 1e-3) { Va /= Xa; Wa /= Xa; } else { Va = 0; Wa = -1; }
const Ya = 6 + Math.abs(Va) * La / 2 + Math.abs(Wa) * Ma / 2;
Na = Ja + Va * Ya - La / 2; Oa = Ka + Wa * Ya - Ma / 2;
} else { Na = Ja - La / 2; Oa = Ka - Ma - 9; }
if (Na + La < 0 || Oa + Ma < 0 || Na > va || Oa > wa) { Ga.vis = false; continue; }
if (Ga.classe === 'eixo') { if (Na < 2 || Oa < 2 || Na + La > va - 2 || Oa + Ma > wa - 2) { Ga.vis = false; continue; } }
else { Na = l(Na, 4, Math.max(4, va - La - 4)); Oa = l(Oa, 4, Math.max(4, wa - Ma - 4)); }
const Pa = Na - 3, Qa = Oa - 2, Ra = Na + La + 3, Sa = Oa + Ma + 2;
let Ta = false;
for (const Ua of Aa) if (!(Ra < Ua[0] || Pa > Ua[2] || Sa < Ua[1] || Qa > Ua[3])) { Ta = true; break; }
if (Ta && !Ga.fixo) { Ga.vis = false; continue; }
Aa.push([Pa, Qa, Ra, Sa]);
Ga.vis = true; Ga.x = Na; Ga.y = Oa; Ga.ax = Ja; Ga.ay = Ka;
za.push(Ga);
}
return za;
}
atualizar(ua, va, wa, xa) {
this.layout(ua, va, wa, xa);
for (const ya of this.itens) {
if (!ya.vis) { if (ya.el.style.visibility !== 'hidden') ya.el.style.visibility = 'hidden'; continue; }
ya.el.style.visibility = 'visible';
ya.el.style.transform = 'translate(' + Math.round(ya.x) + 'px,' + Math.round(ya.y) + 'px)';
}
}
}
const ka = {
aproveitamento: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.3 14.6a6.7 6.7 0 1 1 13.4 0"/><path d="M10 14.6l3.4-4.4"/><circle cx="10" cy="14.6" r="1.2" fill="currentColor" stroke="none"/></svg>',
deformada: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5h15" opacity=".38"/><path d="M2.5 7.5c3.2 5.6 11.8 5.6 15 0"/><path d="M2.5 5v5M17.5 5v5"/></svg>',
flambagem: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3.2v13.6" opacity=".38"/><path d="M10 3.2c-4.6 3.6-4.6 10 0 13.6"/><path d="M6.4 3.2h7.2M6.4 16.8h7.2"/></svg>',
esforcos: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 14h15"/><path d="M2.5 14c2.2-8.4 12.8-8.4 15 0"/><path d="M6.2 14v-3.7M10 14V8.4M13.8 14v-3.7" opacity=".55"/></svg>',
vento: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.5h9.2a2.4 2.4 0 1 0-2.4-2.4"/><path d="M2.5 11h12.6a2.4 2.4 0 1 1-2.4 2.4"/><path d="M2.5 14.5h5.5" opacity=".55"/></svg>',
enquadrar: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7.5V3h4.5M12.5 3H17v4.5M17 12.5V17h-4.5M7.5 17H3v-4.5"/><rect x="7" y="7" width="6" height="6" rx="1" opacity=".55"/></svg>',
foto: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.8h3.1l1.4-2h5l1.4 2H17v9.2H3z"/><circle cx="10" cy="11.2" r="2.9"/></svg>',
play: '<svg viewBox="0 0 20 20"><path d="M6.5 4.6v10.8l8.6-5.4z" fill="currentColor"/></svg>',
pausa: '<svg viewBox="0 0 20 20"><path d="M5.8 4.6h3v10.8h-3zM11.2 4.6h3v10.8h-3z" fill="currentColor"/></svg>',
esq: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.5L6.5 10l5.5 5.5"/></svg>',
dir: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4.5l5.5 5.5L8 15.5"/></svg>',
fechar: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5.5 5.5l9 9M14.5 5.5l-9 9"/></svg>'
};
const la = `
.mcv{position:relative;overflow:hidden;width:100%;height:100%;min-height:340px;box-sizing:border-box;
  font-family:var(--fonte,"IBM Plex Sans","Segoe UI",system-ui,-apple-system,sans-serif);font-size:13px;line-height:1.35;
  color:var(--mcv-t1);background:linear-gradient(180deg,var(--mcv-f0),var(--mcv-f1));outline:none;
  -webkit-user-select:none;user-select:none;isolation:isolate;-webkit-tap-highlight-color:transparent}
.mcv *{box-sizing:border-box}
.mcv--claro{--mcv-f0:#f6f8fb;--mcv-f1:#e1e7ee;--mcv-t1:#111d2b;--mcv-t2:#516375;--mcv-t3:#7e95aa;--mcv-p:#fff;--mcv-p2:#f3f6f9;
  --mcv-b:rgba(15,39,64,.13);--mcv-b2:rgba(15,39,64,.08);--mcv-lav:rgba(15,39,64,.06);--mcv-ac:var(--aco,#0d6ebd);--mcv-ac-t:#fff;
  --mcv-sh:0 1px 2px rgba(15,39,64,.06),0 6px 18px rgba(15,39,64,.09);--mcv-dica:#122336;--mcv-dica-t:#f4f7fb}
.mcv--escuro{--mcv-f0:#101b27;--mcv-f1:#18283a;--mcv-t1:#ecf2f8;--mcv-t2:#a9bacb;--mcv-t3:#7f95aa;--mcv-p:#142433;--mcv-p2:#182b3c;
  --mcv-b:rgba(255,255,255,.10);--mcv-b2:rgba(255,255,255,.07);--mcv-lav:rgba(255,255,255,.07);--mcv-ac:var(--aco-claro,#3d92cb);--mcv-ac-t:#fff;
  --mcv-sh:0 1px 2px rgba(0,0,0,.45),0 8px 22px rgba(0,0,0,.35);--mcv-dica:#e9f0f7;--mcv-dica-t:#0f1924}
.mcv-tela{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:default}
.mcv-tela.mcv-sobre{cursor:pointer}
.mcv-rotulos{position:absolute;inset:0;pointer-events:none;z-index:1;overflow:hidden}
.mcv-rot{position:absolute;left:0;top:0;display:inline-flex;align-items:baseline;gap:5px;white-space:nowrap;padding:2px 7px 2px 6px;
  border-radius:6px;background:var(--mcv-p);border:1px solid var(--mcv-b);box-shadow:0 1px 2px rgba(15,39,64,.10);
  font-size:11.5px;line-height:15px;color:var(--mcv-t1);will-change:transform}
.mcv-rot b{font-weight:600;font-variant-numeric:tabular-nums}
.mcv-rot span{color:var(--mcv-t2);font-size:10.5px}
.mcv-rot-m{display:inline-block;width:8px;height:8px;border-radius:50%;align-self:center;flex:none}
.mcv-rot--eixo{width:22px;height:22px;padding:0;justify-content:center;align-items:center;border-radius:50%;background:var(--mcv-p);
  border:1.2px solid var(--mcv-t3);box-shadow:none;font-size:11px;color:var(--mcv-t2)}
.mcv-rot--eixo b{font-weight:600}
.mcv-rot--fraco{background:var(--mcv-p2);color:var(--mcv-t2);box-shadow:none}
.mcv-rot--forte{border-color:var(--mcv-t1)}
.mcv-ui{position:absolute;inset:0;pointer-events:none;z-index:2}
.mcv-ui>*{pointer-events:auto}
.mcv-cx{background:var(--mcv-p);border:1px solid var(--mcv-b);border-radius:10px;box-shadow:var(--mcv-sh)}
.mcv-topo{position:absolute;top:12px;left:12px;right:12px;display:flex;align-items:flex-start;gap:8px;pointer-events:none}
.mcv-topo>*{pointer-events:auto}
.mcv-modos{display:inline-flex;gap:2px;padding:3px}
.mcv-modo,.mcv-bt,.mcv-seg button{appearance:none;-webkit-appearance:none;border:0;background:transparent;color:var(--mcv-t2);font:inherit;
  cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;border-radius:7px;transition:background .12s,color .12s}
.mcv-modo{height:32px;padding:0 13px 0 10px;font-size:13px;font-weight:500}
.mcv-modo svg{width:17px;height:17px;flex:none}
.mcv-modo:hover,.mcv-bt:hover,.mcv-seg button:hover{background:var(--mcv-lav);color:var(--mcv-t1)}
.mcv-modo[aria-pressed="true"]{background:var(--mcv-ac);color:var(--mcv-ac-t)}
.mcv-modo:focus-visible,.mcv-bt:focus-visible,.mcv-seg button:focus-visible,.mcv select:focus-visible,.mcv input:focus-visible{outline:2px solid var(--mcv-ac);outline-offset:1px}
.mcv-esp{flex:1 1 auto}
.mcv-acoes{display:inline-flex;align-items:center;gap:2px;padding:3px}
.mcv-bt{height:30px;min-width:30px;padding:0 8px;font-size:12.5px;font-weight:500}
.mcv-bt svg{width:17px;height:17px}
.mcv-sep{width:1px;height:18px;background:var(--mcv-b);margin:0 3px}
.mcv-sit{display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 12px 0 10px;font-size:12.5px;font-weight:600;color:var(--mcv-t1);white-space:nowrap}
.mcv-sit small{font-weight:400;color:var(--mcv-t2);font-size:12px}
.mcv-ic{display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;border-radius:50%;color:#fff;font-size:10.5px;font-weight:700;flex:none;line-height:1}
.mcv-ctx{position:absolute;top:60px;left:12px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;padding:7px 12px;max-width:calc(100% - 340px)}
.mcv-ctx label,.mcv-rotc{display:inline-flex;align-items:center;gap:7px;font-size:12px;color:var(--mcv-t2);white-space:nowrap}
.mcv-seg{display:inline-flex;gap:2px;padding:2px;border-radius:8px;background:var(--mcv-lav)}
.mcv-seg button{height:26px;padding:0 10px;font-size:12px;font-weight:500;border-radius:6px}
.mcv-seg button[aria-pressed="true"]{background:var(--mcv-p);color:var(--mcv-t1);box-shadow:0 1px 2px rgba(15,39,64,.16)}
.mcv--escuro .mcv-seg button[aria-pressed="true"]{background:#24394d}
.mcv select{appearance:none;-webkit-appearance:none;height:28px;max-width:300px;padding:0 26px 0 9px;border-radius:7px;border:1px solid var(--mcv-b);
  background:var(--mcv-p) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%237e95aa' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat right 9px center/10px 6px;
  color:var(--mcv-t1);font:inherit;font-size:12.5px;cursor:pointer;text-overflow:ellipsis}
.mcv input[type=range]{-webkit-appearance:none;appearance:none;width:132px;height:20px;background:transparent;cursor:pointer;margin:0}
.mcv input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:var(--mcv-b)}
.mcv input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;margin-top:-5px;background:var(--mcv-ac);border:2px solid var(--mcv-p);box-shadow:0 0 0 1px var(--mcv-ac)}
.mcv input[type=range]::-moz-range-track{height:4px;border-radius:2px;background:var(--mcv-b)}
.mcv input[type=range]::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:var(--mcv-ac);border:2px solid var(--mcv-p)}
.mcv input[type=checkbox]{accent-color:var(--mcv-ac);width:14px;height:14px;margin:0}
.mcv-num{font-variant-numeric:tabular-nums;color:var(--mcv-t1);font-weight:600;min-width:42px;font-size:12px}
.mcv-col{position:absolute;top:60px;right:12px;bottom:12px;width:312px;display:flex;flex-direction:column;gap:10px;pointer-events:none}
.mcv-col>*{pointer-events:auto}
.mcv-cartao{flex:0 1 auto;min-height:0;overflow:auto;padding:0}
.mcv-info{flex:none;margin-top:auto;padding:12px 14px 13px}
.mcv-h{font-size:11px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--mcv-t3);margin:0 0 7px}
.mcv-big{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;margin:2px 0 6px}
.mcv-big b{white-space:nowrap;font-size:26px;font-weight:600;letter-spacing:-.01em;color:var(--mcv-t1);line-height:1.1}
.mcv-txt{font-size:12.5px;color:var(--mcv-t2);margin:4px 0 0}
.mcv-txt strong{color:var(--mcv-t1);font-weight:600}
.mcv-chip{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:var(--mcv-t1);white-space:nowrap}
.mcv-linhas{display:grid;grid-template-columns:auto 1fr auto;gap:5px 10px;align-items:center;margin-top:8px;font-size:12px}
.mcv-linhas .n{color:var(--mcv-t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mcv-linhas .v{font-variant-numeric:tabular-nums;font-weight:600;color:var(--mcv-t1);text-align:right}
.mcv-linhas .br{height:6px;border-radius:3px;background:var(--mcv-lav);position:relative;overflow:hidden;min-width:40px}
.mcv-linhas .br i{position:absolute;left:0;top:0;bottom:0;border-radius:3px}
.mcv-linhas .lk{cursor:pointer}
.mcv-linhas .lk:hover{color:var(--mcv-ac)}
.mcv-lei{display:grid;grid-template-columns:17px 1fr auto;gap:1px 8px;align-items:center;margin-top:9px;font-size:12.5px}
.mcv-lei .n{color:var(--mcv-t1);font-weight:500}
.mcv-lei .v{font-variant-numeric:tabular-nums;font-weight:600;color:var(--mcv-t1)}
.mcv-lei small{grid-column:2/4;color:var(--mcv-t2);font-size:11.5px}
.mcv-lei.lk{cursor:pointer}.mcv-lei.lk:hover .n{color:var(--mcv-ac)}
.mcv-det{margin-top:9px;border-top:1px solid var(--mcv-b2);padding-top:7px}
.mcv-det summary{cursor:pointer;display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mcv-t1);font-weight:500;list-style:none}
.mcv-det summary::-webkit-details-marker{display:none}
.mcv-det summary::before{content:'';width:0;height:0;border-left:5px solid var(--mcv-t3);border-top:4px solid transparent;border-bottom:4px solid transparent;transition:transform .12s;flex:none}
.mcv-det[open] summary::before{transform:rotate(90deg)}
.mcv-det-r{margin-left:auto;display:inline-flex;align-items:center;gap:4px;color:var(--mcv-t2);font-weight:400;white-space:nowrap}
.mcv-det-r b{color:var(--mcv-t1);font-variant-numeric:tabular-nums}
.mcv-det .mcv-ic{width:15px;height:15px;font-size:9.5px}
.mcv-cab{display:flex;align-items:flex-start;gap:8px;padding:12px 12px 10px 14px;border-bottom:1px solid var(--mcv-b2)}
.mcv-cab div{flex:1;min-width:0}
.mcv-cab h3{margin:0;font-size:14.5px;font-weight:600;color:var(--mcv-t1);line-height:1.25}
.mcv-cab p{margin:2px 0 0;font-size:12px;color:var(--mcv-t2)}
.mcv-cab .mcv-bt{height:26px;min-width:26px;padding:0;margin:-3px -4px 0 0}
.mcv-sec{padding:10px 14px;border-bottom:1px solid var(--mcv-b2)}
.mcv-sec:last-child{border-bottom:0}
.mcv-kv{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;font-size:12px}
.mcv-kv dt{color:var(--mcv-t2)}
.mcv-kv dd{margin:0;color:var(--mcv-t1);font-weight:500;min-width:0;overflow-wrap:anywhere}
.mcv-medidor{position:relative;height:8px;border-radius:4px;margin:8px 0 3px;background:linear-gradient(90deg,#0ca30c33 0 58.3%,#f2a90033 58.3% 75%,#ea6f2d33 75% 83.3%,#d03b3b33 83.3% 100%)}
.mcv-medidor i{position:absolute;top:-3px;width:3px;height:14px;border-radius:2px;background:var(--mcv-t1);transform:translateX(-50%)}
.mcv-medidor u{position:absolute;left:0;top:0;bottom:0;border-radius:4px}
.mcv-esc{display:flex;justify-content:space-between;font-size:10.5px;color:var(--mcv-t3);font-variant-numeric:tabular-nums}
.mcv-regua{position:relative;height:14px;display:block}
.mcv-regua span{position:absolute;top:0;transform:translateX(-50%)}
.mcv-regua span:first-child{transform:none}
.mcv-regua span:last-child{transform:translateX(-100%)}
.mcv-sug{margin:0;padding:9px 11px;border-radius:8px;background:rgba(208,59,59,.08);border-left:3px solid #d03b3b;font-size:12.5px;color:var(--mcv-t1)}
.mcv-sug b{display:block;font-size:11px;letter-spacing:.04em;text-transform:uppercase;color:var(--mcv-t2);margin-bottom:2px}
.mcv-nota{font-size:11.5px;color:var(--mcv-t2);margin:6px 0 0}
.mcv-leg{position:absolute;left:86px;bottom:12px;padding:9px 12px 10px;max-width:min(360px,calc(100% - 440px));min-width:180px}
.mcv-leg .mcv-h{margin-bottom:6px}
.mcv-leg-l{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--mcv-t1);margin-top:3px;white-space:nowrap}
.mcv-leg-l i{width:12px;height:12px;border-radius:3px;flex:none}
.mcv-leg-l span{color:var(--mcv-t2);margin-left:auto;padding-left:10px;font-variant-numeric:tabular-nums}
.mcv-rampa{height:10px;border-radius:3px;margin:4px 0 3px}
.mcv-giz{position:absolute;left:12px;bottom:12px;width:64px;height:64px;pointer-events:none;z-index:0}
.mcv-col{z-index:3}
.mcv-dica{position:absolute;left:0;top:0;z-index:4;pointer-events:none;padding:5px 9px;border-radius:7px;background:var(--mcv-dica);color:var(--mcv-dica-t);
  font-size:12px;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.18);max-width:340px;overflow:hidden;text-overflow:ellipsis}
.mcv-dica b{font-weight:600;font-variant-numeric:tabular-nums}
.mcv-msg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);max-width:min(480px,calc(100% - 32px));padding:18px 20px;z-index:5}
.mcv-msg h3{margin:0 0 6px;font-size:15px}
.mcv-msg p{margin:4px 0 0;color:var(--mcv-t2);font-size:13px}
.mcv [hidden]{display:none!important}
@media (max-width:900px){.mcv-modo span{display:none}.mcv-modo{padding:0 10px}.mcv-ctx{max-width:calc(100% - 24px)}
  .mcv-col{top:auto;width:auto;left:12px;max-height:46%}.mcv-info{display:none}.mcv-leg{left:86px;max-width:calc(100% - 110px)}
  .mcv-col:has(.mcv-cartao:not([hidden])) ~ .mcv-leg{display:none}}
@media (max-width:560px){.mcv-vistas,.mcv-sit small{display:none}.mcv-giz{display:none}.mcv-leg{left:12px}}
`;
function ma() {
if (typeof document === 'undefined' || document.getElementById('mcv-estilo')) return;
const ua = document.createElement('style'); ua.id = 'mcv-estilo'; ua.textContent = la; document.head.appendChild(ua);
}
function na(ua, va, ...wa) {
const xa = document.createElement(ua);
if (va) for (const ya of Object.keys(va)) {
const za = va[ya]; if (za == null || za === false) continue;
if (ya === 'class') xa.className = za; else if (ya === 'text') xa.textContent = za; else if (ya === 'html') xa.innerHTML = za;
else if (ya === 'style') xa.setAttribute('style', za); else if (ya.slice(0, 2) === 'on') xa.addEventListener(ya.slice(2), za); else xa.setAttribute(ya, za === true ? '' : za);
}
for (const ya of wa.flat()) if (ya != null && ya !== false) xa.appendChild(typeof ya === 'string' || typeof ya === 'number' ? document.createTextNode(String(ya)) : ya);
return xa;
}
function oa(ua) { return na('span', { class: 'mcv-ic', style: 'background:' + ua.cor, text: ua.icone, 'aria-hidden': 'true' }); }
function pa(ua, va) { return na('span', { class: 'mcv-chip' }, oa(ua), va || ua.nome); }
class qa {
constructor(ua, va, wa) {
this.host = ua; this.r = va; this.op = wa || {};
this.destruida = false;
this.temaNome = E(this.op.tema);
this.D = N(va);
this.U = { escala: { value: 0 }, sel: { value: -1 }, hover: { value: -1 }, fundo: { value: new THREE.Color() }, res: { value: new THREE.Vector2(1, 1) } };
const xa = String(this.op.esforco || 'M').toUpperCase();
this.est = {
modo: J(this.op.modo) || 'aproveitamento',
apr: { criterio: 'governante', secundarias: true },
def: { comb: null, fator: null, indeformada: true },
fla: { ent: 0, modo: 0, amp: null, animar: this.op.animar !== false },
esf: { k: this.op.portico != null ? Number(this.op.portico) : null, esforco: ['N', 'V', 'M', 'T'].indexOf(xa) >= 0 ? xa : 'M', comb: null },
ven: { caso: 0 }
};
this.cache = new Map(); this.cena = null; this.selChave = -1; this.hoverChave = -1;
this.sujo = true; this.t0 = performance.now();
this._montarDOM();
if (!this.D.ok) { this._mensagem('Sem resultado para mostrar', [this.D.motivo].concat(this.D.problemas.map(ya => ya && ya.texto).filter(Boolean).slice(1))); return; }
if (!this._montarGL()) return;
this._montarBase();
this._iniciarEstados();
this._ligarEventos();
this._trocarModo(this.est.modo, true);
if (this.est.modo === 'esforcos') {
const ya = this._calcEnquadramento(new THREE.Box3(new THREE.Vector3(...this.D.mn), new THREE.Vector3(...this.D.mx)), new THREE.Vector3(...H['3d']), F, this.W, this.H);
this._cam3d = { p: ya.pos, t: ya.alvo };
this._cameraPortico(false);
} else this.vista('3d', true);
this._laco = this._laco.bind(this);
this.raf = requestAnimationFrame(this._laco);
}
_montarDOM() {
ma();
const ua = this.raiz = na('div', { class: 'mcv mcv--' + this.temaNome, tabindex: '0', role: 'application', 'aria-label': 'Vista 3D dos resultados do cálculo da estrutura metálica' });
this.canvas = na('canvas', { class: 'mcv-tela' });
this.camRot = na('div', { class: 'mcv-rotulos' });
this.ui = na('div', { class: 'mcv-ui' });
ua.appendChild(this.canvas); ua.appendChild(this.camRot); ua.appendChild(this.ui);
this.dica = na('div', { class: 'mcv-dica', hidden: true }); ua.appendChild(this.dica);
this.msg = na('div', { class: 'mcv-msg mcv-cx', hidden: true }); ua.appendChild(this.msg);
if (getComputedStyle(this.host).position === 'static') this.host.style.position = 'relative';
this.host.appendChild(ua);
}
_mensagem(ua, va) {
this.msg.textContent = '';
this.msg.appendChild(na('h3', { text: ua }));
for (const wa of va || []) if (wa) this.msg.appendChild(na('p', { text: wa }));
this.msg.hidden = false;
}
_montarGL() {
try {
this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (va) {
this._mensagem('O 3D não abriu neste navegador', ['O WebGL está desligado ou indisponível. Os resultados continuam no memorial e nas tabelas.']);
return false;
}
const ua = this.renderer;
ua.setClearColor(0x000000, 0);
ua.outputEncoding = THREE.sRGBEncoding;
ua.toneMapping = THREE.NoToneMapping;
ua.shadowMap.enabled = true;
ua.shadowMap.type = THREE.PCFSoftShadowMap;
this.dpr = Math.min(window.devicePixelRatio || 1, 2);
ua.setPixelRatio(this.dpr);
this.scene = new THREE.Scene();
this.camera = new THREE.PerspectiveCamera(30, 1, 0.05, 20000);
this.controls = new OrbitControls(this.camera, this.canvas);
this.controls.enableDamping = true; this.controls.dampingFactor = 0.14;
this.controls.enableZoom = true;
this.controls.screenSpacePanning = true;
this.controls.rotateSpeed = 0.75; this.controls.panSpeed = 0.9;
this.controls.maxPolarAngle = Math.PI * 0.497;
this._redimensionar();
this.ro = new ResizeObserver(() => {
const va = this.W < 120 || this.H < 120;
this._redimensionar(); this.sujo = true;
if (va && this.W >= 120 && this.H >= 120 && this.cena) { if (this.est.modo === 'esforcos') this._cameraPortico(false); else this.vista('3d', true); }
});
this.ro.observe(this.raiz);
return true;
}
_redimensionar() {
const ua = Math.max(1, this.raiz.clientWidth), va = Math.max(1, this.raiz.clientHeight);
this.W = ua; this.H = va;
this.renderer.setPixelRatio(this.dpr);
this.renderer.setSize(ua, va, false);
this.camera.aspect = ua / va; this.camera.updateProjectionMatrix();
this.U.res.value.set(ua, va);
this._aplicarCentro(ua, va);
}
_montarBase() {
const ua = D[this.temaNome], va = this.D, wa = this.scene;
this.base = new THREE.Group(); wa.add(this.base);
this.hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1); this.base.add(this.hemi);
this.sol = new THREE.DirectionalLight(0xffffff, 1);
this.sol.castShadow = true;
this.sol.shadow.mapSize.set(2048, 2048);
this.sol.shadow.bias = -0.0004; this.sol.shadow.normalBias = 0.02;
this.base.add(this.sol); this.base.add(this.sol.target);
this.fill = new THREE.DirectionalLight(0xffffff, 1); this.base.add(this.fill);
const xa = va.centro, ya = va.diag / 2;
this.sol.position.set(xa[0] - 0.45 * ya * 2, xa[1] + 1.0 * ya * 2, xa[2] + 0.62 * ya * 2);
this.sol.target.position.set(xa[0], 0, xa[2]);
const za = this.sol.shadow.camera; za.left = -ya * 1.25; za.right = ya * 1.25; za.top = ya * 1.25; za.bottom = -ya * 1.25; za.near = 0.1; za.far = ya * 6; za.updateProjectionMatrix();
this.fill.position.set(xa[0] + ya * 2, xa[1] + ya * 0.6, xa[2] - ya * 1.5);
const Aa = Math.max(4, 0.32 * va.dimMax);
this.chaoExt = { x0: va.mn[0] - Aa, x1: va.mx[0] + Aa, z0: va.mn[2] - Aa, z1: va.mx[2] + Aa };
const Ba = this.chaoExt;
this.chao = new THREE.Mesh(new THREE.PlaneGeometry(Ba.x1 - Ba.x0, Ba.z1 - Ba.z0), new THREE.ShadowMaterial({ opacity: ua.sombra, depthWrite: false }));
this.chao.rotation.x = -Math.PI / 2; this.chao.position.set((Ba.x0 + Ba.x1) / 2, Math.min(0, va.mn[1]) - 0.004, (Ba.z0 + Ba.z1) / 2);
this.chao.receiveShadow = true; this.chao.renderOrder = -2;
this.base.add(this.chao);
const Ca = document.createElement('canvas');
Ca.width = Ca.height = 256;
const Da = Ca.getContext('2d');
Da.fillStyle = '#000'; Da.fillRect(0, 0, 256, 256);
Da.shadowColor = '#fff'; Da.shadowBlur = 46; Da.fillStyle = '#fff'; Da.fillRect(64, 64, 128, 128);
const Ea = new THREE.CanvasTexture(Ca);
const Fa = ((va.mx[0] - va.mn[0]) + 2) * 1.75, Ga = ((va.mx[2] - va.mn[2]) + 2) * 1.75;
this.contato = new THREE.Mesh(new THREE.PlaneGeometry(Fa, Ga), new THREE.MeshBasicMaterial({ color: 0x0b1a2a, alphaMap: Ea, transparent: true, opacity: ua.contato, depthWrite: false }));
this.contato.rotation.x = -Math.PI / 2; this.contato.position.set(va.centro[0], Math.min(0, va.mn[1]) - 0.003, va.centro[2]); this.contato.renderOrder = -3;
this.base.add(this.contato);
this._montarGrade();
this._aplicarTema(this.temaNome, true);
}
_montarGrade() {
if (this.grade) { this.base.remove(this.grade); this.grade.geometry.dispose(); this.grade.material.dispose(); }
if (this.eixosL) { this.base.remove(this.eixosL); this.eixosL.geometry.dispose(); this.eixosL.material.dispose(); }
const ua = D[this.temaNome], va = this.D, wa = this.chaoExt, xa = Math.min(0, va.mn[1]) - 0.002;
const ya = l(s(va.dimMax / 22), 0.5, 20), za = 5;
const Aa = (wa.x0 + wa.x1) / 2, Ba = (wa.z0 + wa.z1) / 2, Ca = (wa.x1 - wa.x0) / 2, Da = (wa.z1 - wa.z0) / 2;
const Ea = [], Fa = [], Ga = v(ua.grade), Ha = v(ua.gradeForte);
const Ia = (Sa, Ta) => { const Ua = Math.max(Math.abs(Sa - Aa) / Ca, Math.abs(Ta - Ba) / Da); return Ua < 0.6 ? 1 : Ua > 1 ? 0 : 1 - (Ua - 0.6) / 0.4; };
const Ja = (Sa, Ta, Ua, Va, Wa) => {
const Xa = 24, Ya = Wa ? Ha : Ga, Za = Wa ? 0.62 : 0.34;
for (let _a = 0; _a < Xa; _a++) {
const $a = _a / Xa, ab = (_a + 1) / Xa, bb = Sa + (Ua - Sa) * $a, cb = Ta + (Va - Ta) * $a, db = Sa + (Ua - Sa) * ab, eb = Ta + (Va - Ta) * ab;
Ea.push(bb, xa, cb, db, xa, eb);
Fa.push(Ya[0], Ya[1], Ya[2], Za * Ia(bb, cb), Ya[0], Ya[1], Ya[2], Za * Ia(db, eb));
}
};
for (let Sa = Math.ceil(wa.x0 / ya) * ya; Sa <= wa.x1 + 1e-9; Sa += ya) Ja(Sa, wa.z0, Sa, wa.z1, Math.round(Sa / ya) % za === 0);
for (let Sa = Math.ceil(wa.z0 / ya) * ya; Sa <= wa.z1 + 1e-9; Sa += ya) Ja(wa.x0, Sa, wa.x1, Sa, Math.round(Sa / ya) % za === 0);
const Ka = new THREE.BufferGeometry();
Ka.setAttribute('position', new THREE.Float32BufferAttribute(Ea, 3));
Ka.setAttribute('color', new THREE.Float32BufferAttribute(Fa, 4));
this.grade = new THREE.LineSegments(Ka, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }));
this.grade.renderOrder = -1;
this.base.add(this.grade);
const La = va.layout, Ma = [], Na = [], Oa = v(ua.eixo);
this.bolhas = [];
const Pa = j(La.zs).map(Number), Qa = i(La.vao, null);
if (Pa.length && Qa != null) {
const Sa = Math.max(2.2, 0.06 * va.dimMax);
const Ta = (Wa, Xa) => { Ma.push(Wa[0], xa + 0.001, Wa[1], Xa[0], xa + 0.001, Xa[1]); Na.push(Oa[0], Oa[1], Oa[2], 0.75, Oa[0], Oa[1], Oa[2], 0.75); };
Pa.forEach((Wa, Xa) => { Ta([-Sa, Wa], [Qa + Sa, Wa]); this.bolhas.push({ pos: [-Sa - 0.9, xa, Wa], texto: String(Xa + 1), grupo: 'f' + Xa }); this.bolhas.push({ pos: [Qa + Sa + 0.9, xa, Wa], texto: String(Xa + 1), grupo: 'f' + Xa }); });
const Ua = Pa[0], Va = Pa[Pa.length - 1];
[[0, 'A'], [Qa, 'B']].forEach(([Wa, Xa]) => { Ta([Wa, Ua - Sa], [Wa, Va + Sa]); this.bolhas.push({ pos: [Wa, xa, Ua - Sa - 0.9], texto: Xa, grupo: 'a' + Xa }); this.bolhas.push({ pos: [Wa, xa, Va + Sa + 0.9], texto: Xa, grupo: 'a' + Xa }); });
}
if (Ma.length) {
const Sa = new THREE.BufferGeometry();
Sa.setAttribute('position', new THREE.Float32BufferAttribute(Ma, 3));
Sa.setAttribute('color', new THREE.Float32BufferAttribute(Na, 4));
this.eixosL = new THREE.LineSegments(Sa, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }));
this.eixosL.renderOrder = -1;
this.base.add(this.eixosL);
}
const Ra = this.est && this.est.modo === 'esforcos';
this.grade.visible = !Ra; if (this.eixosL) this.eixosL.visible = !Ra;
}
_aplicarTema(ua, va) {
this.temaNome = ua;
const wa = D[ua];
this.raiz.classList.toggle('mcv--claro', ua === 'claro');
this.raiz.classList.toggle('mcv--escuro', ua === 'escuro');
if (!this.renderer) return;
const xa = v(wa.fundo[1]);
this.U.fundo.value.r = xa[0]; this.U.fundo.value.g = xa[1]; this.U.fundo.value.b = xa[2];
this.hemi.color.copy(w(wa.ceu)); this.hemi.groundColor.copy(w(wa.chao)); this.hemi.intensity = wa.luzHemi;
this.sol.intensity = wa.luzSol; this.fill.intensity = wa.luzFill;
this.chao.material.opacity = wa.sombra;
if (this.contato) this.contato.material.opacity = wa.contato;
if (!va) { this._montarGrade(); this._limparCache(); this._trocarModo(this.est.modo, true); }
this.sujo = true;
}
_iniciarEstados() {
const ua = this.D;
let va = null, wa = -1;
for (const za of j(this.r.servico)) if (k(za) && ua.combPorId.has(String(za.comb)) && i(za.razao, 0) > wa) { wa = i(za.razao, 0); va = String(za.comb); }
if (!va) { const za = ua.combs.find(Aa => Aa.tipo === 'ELS-rara') || ua.combs.find(Aa => /^ELS/.test(Aa.tipo)) || ua.combs[0]; va = za ? za.id : null; }
this.est.def.comb = this.op.combinacao && ua.combPorId.has(String(this.op.combinacao)) ? String(this.op.combinacao) : va;
let xa = 0, ya = Infinity;
ua.flamb.forEach((za, Aa) => { if (za.lambda > 0 && za.lambda < ya) { ya = za.lambda; xa = Aa; } });
this.est.fla.ent = xa;
if (this.est.esf.k == null || !ua.porticos.some(za => za.k === this.est.esf.k)) {
let za = ua.porticos.length ? ua.porticos[0].k : null, Aa = -1;
for (const Ba of ua.membros) { const Ca = P(Ba, 'elu'); if (Ca != null && Ca > Aa && ua.porticos.some(Da => Da.k === Ba.k && Da.membros.indexOf(Ba) >= 0)) { Aa = Ca; za = Ba.k; } }
this.est.esf.k = za;
}
this.est.esf.comb = this.op.combinacao && ua.combPorId.has(String(this.op.combinacao)) ? String(this.op.combinacao) : this._combGovernaPortico(this.est.esf.k);
}
_combGovernaPortico(ua) {
const va = this.D, wa = va.porticos.find(za => za.k === ua);
let xa = null, ya = -1;
if (wa) for (const za of wa.membros) { if (za.verif && za.verif.pior && va.combPorId.has(String(za.verif.pior.comb)) && i(za.razaoELU, 0) > ya) { ya = i(za.razaoELU, 0); xa = String(za.verif.pior.comb); } }
if (!xa) { const za = va.combs.find(Aa => Aa.tipo === 'ELU') || va.combs[0]; xa = za ? za.id : null; }
return xa;
}
_matSolido(ua) {
const va = this.U;
const wa = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.58, metalness: 0.08 });
wa.onBeforeCompile = xa => {
xa.uniforms.uEscala = va.escala; xa.uniforms.uSel = va.sel; xa.uniforms.uHover = va.hover; xa.uniforms.uFundo = va.fundo;
xa.vertexShader = xa.vertexShader
.replace('#include <common>', '#include <common>\nattribute vec3 aDesl;\nattribute float aId;\nuniform float uEscala;\nvarying float vId;')
.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (ua ? 'transformed += uEscala * aDesl;\n' : '') + 'vId = aId;');
xa.fragmentShader = xa.fragmentShader
.replace('#include <common>', '#include <common>\nuniform float uSel;\nuniform float uHover;\nuniform vec3 uFundo;\nvarying float vId;')
.replace('#include <color_fragment>', '#include <color_fragment>\nif (uSel > -0.5 && abs(vId - uSel) > 0.5) diffuseColor.rgb = mix(diffuseColor.rgb, uFundo, 0.72);\nif (uHover > -0.5 && abs(vId - uHover) < 0.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), 0.32);');
};
wa.customProgramCacheKey = () => 'mcv-solido-' + (ua ? 'd' : 'f');
return wa;
}
_matProfundidade() {
const ua = this.U;
const va = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
va.onBeforeCompile = wa => {
wa.uniforms.uEscala = ua.escala;
wa.vertexShader = wa.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aDesl;\nuniform float uEscala;')
.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed += uEscala * aDesl;');
};
va.customProgramCacheKey = () => 'mcv-prof-d';
return va;
}
_malhaSolidos(ua, va) {
if (!ua.length) return null;
const wa = ga(ua, va), xa = new THREE.Mesh(wa, this._matSolido(va));
xa.castShadow = true; xa.receiveShadow = false;
if (va) xa.customDepthMaterial = this._matProfundidade();
return xa;
}
_malhaLinhas(ua, va) {
if (!ua.length) return null;
va = va || {};
const wa = ua.length, xa = new Float32Array(wa * 3), ya = new Float32Array(wa * 3), za = new Float32Array(wa * 3), Aa = new Float32Array(wa * 3), Ba = new Float32Array(wa * 3), Ca = new Float32Array(wa * 3), Da = new Float32Array(wa);
ua.forEach((Ja, Ka) => {
const La = Ka * 3;
xa.set(Ja.a, La); ya.set(Ja.b, La); za.set(Ja.ca, La); Aa.set(Ja.cb || Ja.ca, La);
if (Ja.da) Ba.set(Ja.da, La); if (Ja.db) Ca.set(Ja.db, La);
Da[Ka] = Ja.id != null ? Ja.id : -10;
});
const Ea = new THREE.InstancedBufferGeometry();
Ea.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0], 3));
Ea.setIndex([0, 2, 1, 2, 3, 1]);
Ea.setAttribute('iA', new THREE.InstancedBufferAttribute(xa, 3)); Ea.setAttribute('iB', new THREE.InstancedBufferAttribute(ya, 3));
Ea.setAttribute('iCA', new THREE.InstancedBufferAttribute(za, 3)); Ea.setAttribute('iCB', new THREE.InstancedBufferAttribute(Aa, 3));
Ea.setAttribute('iDA', new THREE.InstancedBufferAttribute(Ba, 3)); Ea.setAttribute('iDB', new THREE.InstancedBufferAttribute(Ca, 3));
Ea.setAttribute('iId', new THREE.InstancedBufferAttribute(Da, 1));
Ea.instanceCount = wa;
const Fa = this.U;
const Ga = va.opacidade != null && va.opacidade < 1;
const Ha = new THREE.ShaderMaterial({
uniforms: { uRes: Fa.res, uLarg: { value: va.largura || 2 }, uOpac: { value: va.opacidade != null ? va.opacidade : 1 }, uEscala: va.semEscala ? { value: 0 } : Fa.escala, uSel: va.semRealce ? { value: -1 } : Fa.sel, uHover: va.semRealce ? { value: -1 } : Fa.hover, uFundo: Fa.fundo },
vertexShader: ha, fragmentShader: ia, transparent: Ga, depthWrite: !Ga, depthTest: va.semProfundidade ? false : true, side: THREE.DoubleSide
});
const Ia = new THREE.Mesh(Ea, Ha);
Ia.frustumCulled = false;
if (va.ordem != null) Ia.renderOrder = va.ordem;
return Ia;
}
_limparCache() {
for (const ua of this.cache.values()) this._descartar(ua);
this.cache.clear();
if (this.cena && !this.cena._emCache) this._descartar(this.cena);
this.cena = null;
}
_descartar(ua) {
if (!ua || !ua.grupo) return;
if (ua.grupo.parent) ua.grupo.parent.remove(ua.grupo);
ua.grupo.traverse(va => { if (va.geometry) va.geometry.dispose(); if (va.material) { if (va.material.dispose) va.material.dispose(); } if (va.customDepthMaterial) va.customDepthMaterial.dispose(); });
}
_guardar(ua, va) {
va._emCache = true; va.chave = ua;
this.cache.set(ua, va);
if (this.cache.size > 8) { const wa = this.cache.keys().next().value; const xa = this.cache.get(wa); if (xa !== this.cena) { this._descartar(xa); this.cache.delete(wa); } }
return va;
}
_cenaAproveitamento() {
const ua = this.D, va = D[this.temaNome], wa = this.est.apr, xa = 'apr|' + wa.criterio + '|' + wa.secundarias + '|' + this.temaNome;
if (this.cache.has(xa)) return this.cache.get(xa);
const ya = [], za = [], Aa = [], Ba = [0, 0, 0, 0], Ca = { n: 0 };
const Da = v(va.secundaria), Ea = new Set();
for (const Ma of ua.barras) {
let Na = null, Oa = null;
if (Ma.membro) { Oa = P(Ma.membro, wa.criterio); const Qa = A(Oa); Na = Qa ? v(Qa.cor) : v(va.neutro); if (Qa && !Ea.has(Ma.membro.id)) { Ba[z.indexOf(Qa)]++; Ea.add(Ma.membro.id); } }
else if (Ma.tipo === 'contravento') { Oa = wa.criterio === 'els' || Ma.frouxa ? null : Ma.razao; const Qa = A(Oa); Na = Qa ? v(Qa.cor) : v(va.neutro); if (Qa) Ba[z.indexOf(Qa)]++; }
else {
if (!wa.secundarias) continue;
const Qa = Ma.sec ? A(R(Ma.sec, wa.criterio)) : null;
Na = Qa ? v(Qa.cor) : Da; Ca.n++; if (Ma.sec) Ca.comVerif = true;
}
if (Ma.tracao) { za.push({ a: Ma.p0, b: Ma.p1, ca: Na, cb: Na, id: Ma.chave }); Aa.push({ chave: Ma.chave, pts: [Ma.p0, Ma.p1] }); continue; }
const Pa = fa(Ma.secao, Ma.tipo);
ya.push({ B:Ma, perfil: Pa, am: [{ s: 0, d: null, c: Na }, { s: 1, d: null, c: Na }], chave: Ma.chave });
Aa.push({ chave: Ma.chave, pts: [Ma.p0, Ma.p1], raio: Pa.raio });
}
const Fa = new THREE.Group();
const Ga = this._malhaSolidos(ya, false); if (Ga) Fa.add(Ga);
const Ha = this._malhaLinhas(za, { largura: 2.6 }); if (Ha) Fa.add(Ha);
const Ia = [], Ja = new Map();
for (const Ma of ua.membros) { const Na = P(Ma, wa.criterio); if (Na == null || !Ma.barras.length) continue; const Oa = Ma.grupo || Ma.papel; if (!Ja.has(Oa) || Na > Ja.get(Oa).rz) Ja.set(Oa, { M:Ma, rz:Na }); }
const Ka = ua.membros.filter(Ma => Ma.barras.length && i(P(Ma, wa.criterio), 0) > 1).sort((Ma, Na) => P(Na, wa.criterio) - P(Ma, wa.criterio)).slice(0, 5);
for (const Ma of ua.membros) {
const Na = P(Ma, wa.criterio); if (Na == null || !Ma.barras.length) continue;
const Oa = Ja.has(Ma.grupo || Ma.papel) && Ja.get(Ma.grupo || Ma.papel).M === Ma;
if (!(Oa || Ka.indexOf(Ma) >= 0)) continue;
const Pa = A(Na), Qa = O(Ma, (Ma.Lgeo || Ma.L) / 2);
Ia.push({ pos: Qa, texto: o(Na, 2), sub: Ma.id, cor: Pa.cor, prioridade: 100 + Na * 10 + (Oa ? 50 : 0), classe: Na > 1 ? 'forte' : 'valor', chave: Ma.chave });
}
if (wa.criterio !== 'els') {
let Ma = null; for (const Na of ua.barras) if (Na.tipo === 'contravento' && Na.razao != null && (!Ma || Na.razao > Ma.razao)) Ma = Na;
if (Ma) { const Na = A(Ma.razao); Ia.push({ pos: d(c(Ma.p0, Ma.p1), 0.5), texto: o(Ma.razao, 2), sub: 'contravento', cor: Na.cor, prioridade: 90 + Ma.razao * 10, chave: Ma.chave }); }
}
if (wa.secundarias) for (const Ma of ['terca', 'travLat', 'travOit']) {
const Na = ua.SEC[Ma], Oa = R(Na, wa.criterio); if (Oa == null || !(Oa > 0.9 || Na.ok === false)) continue;
let Pa = null, Qa = Infinity;
for (const Ra of ua.barras) if (Ra.grupoSec === Ma) { const Sa = g(b(d(c(Ra.p0, Ra.p1), 0.5), ua.centro)); if (Sa < Qa) { Qa = Sa; Pa = Ra; } }
if (Pa) { const Ra = A(Oa); Ia.push({ pos: d(c(Pa.p0, Pa.p1), 0.5), texto: o(Oa, 2), sub: Q[Ma].toLowerCase(), cor: Ra.cor, prioridade: 80 + Oa * 10, classe: Oa > 1 ? 'forte' : 'valor', chave: Pa.chave }); }
}
const La = { tipo: 'status', titulo: wa.criterio === 'els' ? 'Serviço · deslocamento ÷ limite' : wa.criterio === 'elu' ? 'Aproveitamento · ELU' : 'Aproveitamento · ELU ou ELS', contagens: Ba, secundarias: wa.secundarias && Ca.n ? Ca.n : 0, secComVerif: !!Ca.comVerif };
return this._guardar(xa, { modo: 'aproveitamento', grupo:Fa, alvos:Aa, rotulos: Ia, legenda:La, escala: 0 });
}
_amostrasEstacoes(ua, va) {
const wa = va.barras ? va.barras[ua.id] : null, xa = wa ? j(wa.estacoes) : [];
if (!ua.tracao && xa.length >= 2 && !wa.inativa && Array.isArray(xa[0].u)) {
let Aa = xa.filter(Ca => k(Ca) && Array.isArray(Ca.u)).map(Ca => ({ s: l(i(Ca.x, 0) / ua.L, 0, 1), d: m(Ca.u) }));
const Ba = this.D.barras.length > 900 ? 9 : 25;
if (Aa.length > Ba + 1) { const Ca = (Aa.length - 1) / Ba, Da = []; for (let Ea = 0; Ea <= Ba; Ea++) Da.push(Aa[Math.round(Ea * Ca)]); Aa = Da; }
return Aa;
}
const ya = va.desloc ? va.desloc[ua.i] : null, za = va.desloc ? va.desloc[ua.j] : null;
return [{ s: 0, d: ya ? m(ya) : [0, 0, 0] }, { s: 1, d: za ? m(za) : [0, 0, 0] }];
}
_cenaDeformada() {
const ua = this.D, va = D[this.temaNome], wa = this.est.def.comb, xa = ua.AC[wa];
const ya = 'def|' + wa + '|' + this.temaNome;
if (this.cache.has(ya)) return this.cache.get(ya);
if (!xa) return { modo: 'deformada', grupo: new THREE.Group(), alvos: [], rotulos: [], legenda: null, vazio: 'Sem resultado de análise para esta combinação.' };
const za = new Map(); let Aa = 0, Ba = null;
for (const Za of ua.barras) {
const _a = this._amostrasEstacoes(Za, xa); za.set(Za.id, _a);
for (const $a of _a) { const ab = g($a.d); if (ab > Aa) { Aa = ab; Ba = { B:Za, a:$a }; } }
}
const Ca = Aa > 0 ? Aa : 1;
const Da = [], Ea = [], Fa = [], Ga = [], Ha = v(va.fantasma);
for (const Za of ua.barras) {
const _a = za.get(Za.id).map($a => ({ s: $a.s, d: $a.d, c: x(g($a.d) / Ca, va.rampa) }));
Fa.push({ a: Za.p0, b: Za.p1, ca: Ha, cb: Ha });
if (Za.tracao) { Ea.push({ a: Za.p0, b: Za.p1, ca: _a[0].c, cb: _a[_a.length - 1].c, da: _a[0].d, db: _a[_a.length - 1].d, id: Za.chave }); Ga.push({ chave: Za.chave, pts: [Za.p0, Za.p1], des: [_a[0].d, _a[_a.length - 1].d] }); continue; }
Da.push({ B:Za, perfil: fa(Za.secao, Za.tipo), am:_a, chave: Za.chave });
Ga.push({ chave: Za.chave, pts: _a.map($a => c(Za.p0, d(Za.ex, $a.s * Za.L))), des: _a.map($a => $a.d) });
}
const Ia = new THREE.Group();
const Ja = this._malhaSolidos(Da, true); if (Ja) Ia.add(Ja);
const Ka = this._malhaLinhas(Ea, { largura: 2.4 }); if (Ka) Ia.add(Ka);
const La = this._malhaLinhas(Fa, { largura: 1, opacidade: 0.42, semEscala: true, semRealce: true, ordem: 1 }); if (La) { La.name = 'fantasma'; Ia.add(La); }
const Ma = ua.combPorId.get(wa) || { tipo: '' }, Na = /rara/.test(Ma.tipo);
const Oa = [], Pa = { pilares: [], cumeeiras: [], umax:Aa, onde:Ba };
const Qa = Za => (xa.desloc && xa.desloc[Za] ? m(xa.desloc[Za]) : null);
for (const Za of ua.membros) {
if (Za.papel !== 'pilar' || Za.nos.length < 2) continue;
const _a = Za.nos[Za.nos.length - 1], $a = Za.nos[0], ab = Qa(_a), bb = Qa($a) || [0, 0, 0];
if (!ab || !ua.nos.get(_a)) continue;
const cb = Math.hypot(ab[0] - bb[0], ab[2] - bb[2]), db = Za.L || Za.Lgeo, eb = db / 300;
Pa.pilares.push({ M:Za, dh:cb, lim: eb, razao: cb / eb, no: _a, desl: ab, H:db });
}
const Ra = ua.layout;
if (Ra && Ra.aguas === 2) j(Ra.zs).forEach((Za, _a) => {
const $a = 'C' + _a, ab = 'E' + _a + 'L', bb = 'E' + _a + 'R', cb = Qa($a), db = Qa(ab), eb = Qa(bb);
if (!cb || !db || !eb || !ua.nos.get($a)) return;
const fb = cb[1] - (db[1] + eb[1]) / 2, gb = i(Ra.vao, 0), hb = gb / 250;
Pa.cumeeiras.push({ k:_a, dv:fb, lim: hb, razao: Math.abs(fb) / hb, no: $a, desl: cb, vao:gb });
});
const Sa = Ba ? c(Ba.B.p0, d(Ba.B.ex, Ba.a.s * Ba.B.L)) : null;
let Ta = false;
let Ua = Pa.cumeeiras.slice().sort((Za, _a) => Math.abs(_a.dv) - Math.abs(Za.dv));
if (Sa) { const Za = Ua.findIndex(_a => g(b(Sa, ua.nos.get(_a.no))) < 0.8); if (Za > 0) Ua.unshift(Ua.splice(Za, 1)[0]); }
Ua = Ua.slice(0, 2);
for (const Za of Ua) {
const _a = Na ? (Za.razao <= 1 ? z[0] : z[3]) : null, $a = ua.nos.get(Za.no), ab = Sa && g(b(Sa, $a)) < 0.8;
if (ab) Ta = true;
Oa.push({ pos: $a, desl: Za.desl, texto: q(Math.abs(Za.dv)), sub: 'cumeeira' + (Math.abs(Za.dv) > 1e-6 ? ' · L/' + Math.round(Za.vao / Math.abs(Za.dv)) : ''), cor: _a ? _a.cor : null, classe: ab ? 'forte' : 'valor', prioridade: (ab ? 1000 : 300) + Math.abs(Za.dv) * 1000, fixo: ab });
}
const Va = Pa.pilares.slice().sort((Za, _a) => _a.dh - Za.dh), Wa = new Set();
for (const Za of Va) {
if (Wa.size >= 2) break;
if (Wa.has(Za.M.k)) continue; Wa.add(Za.M.k);
const _a = Na ? (Za.razao <= 1 ? z[0] : z[3]) : null;
Oa.push({ pos: ua.nos.get(Za.no), desl: Za.desl, texto: q(Za.dh), sub: 'topo' + (Za.dh > 1e-6 ? ' · H/' + Math.round(Za.H / Za.dh) : ''), cor: _a ? _a.cor : null, prioridade: 250 + Za.dh * 1000, chave: Za.M.chave });
}
if (Sa && !Ta) Oa.push({ pos: Sa, desl: Ba.a.d, texto: 'máx. ' + q(Aa), classe: 'forte', prioridade: 1000, fixo: true });
const Xa = s(Aa > 0 ? 0.05 * ua.dimMax / Aa : 1);
const Ya = { tipo: 'rampa', titulo: 'Deslocamento total', min: 0, max: Aa, unidade: 'mm', fator: 1000, rampa: va.rampa };
return this._guardar(ya, { modo: 'deformada', grupo:Ia, alvos:Ga, rotulos: Oa, legenda:Ya, escalaAuto: Xa, leituras:Pa, comb:wa, rara:Na, amostras:za });
}
_curvaModo(ua, va, wa) {
const xa = ua.tracao ? 1 : ua.nElem, ya = ua.L / xa, za = [];
const Aa = [ua.i]; for (let Fa = 1; Fa < xa; Fa++) Aa.push(ua.id + '#' + Fa); Aa.push(ua.j);
const Ba = Fa => { const Ga = ua.libera && ua.libera[Fa]; return { ry: !!(Ga && Ga.ry), rz: !!(Ga && Ga.rz) }; };
const Ca = ua.tracao ? { ry: true, rz: true } : Ba('i'), Da = ua.tracao ? { ry: true, rz: true } : Ba('j');
const Ea = (Fa, Ga, Ha, Ia, Ja) => { if (Ha && Ia) return [Ja, Ja]; if (Ia) return [Fa, (3 * Ja - Fa) / 2]; if (Ha) return [(3 * Ja - Ga) / 2, Ga]; return [Fa, Ga]; };
for (let Fa = 0; Fa < xa; Fa++) {
const Ga = va[Aa[Fa]], Ha = va[Aa[Fa + 1]];
const Ia = Ga ? m(Ga) : [0, 0, 0], Ja = Ha ? m(Ha) : [0, 0, 0];
const Ka = Array.isArray(Ga) && Ga.length >= 6 ? [i(Ga[3], 0), i(Ga[4], 0), i(Ga[5], 0)] : null;
const La = Array.isArray(Ha) && Ha.length >= 6 ? [i(Ha[3], 0), i(Ha[4], 0), i(Ha[5], 0)] : null;
const Ma = [e(Ia, ua.ex), e(Ia, ua.ey), e(Ia, ua.ez)], Na = [e(Ja, ua.ex), e(Ja, ua.ey), e(Ja, ua.ez)];
let Oa = Ka ? e(Ka, ua.ez) : 0, Pa = La ? e(La, ua.ez) : 0, Qa = Ka ? -e(Ka, ua.ey) : 0, Ra = La ? -e(La, ua.ey) : 0;
const Sa = Fa === 0, Ta = Fa === xa - 1;
[Oa, Pa] = Ea(Oa, Pa, (Sa && Ca.rz) || !Ka, (Ta && Da.rz) || !La, (Na[1] - Ma[1]) / ya);
[Qa, Ra] = Ea(Qa, Ra, (Sa && Ca.ry) || !Ka, (Ta && Da.ry) || !La, (Na[2] - Ma[2]) / ya);
for (let Ua = (Fa === 0 ? 0 : 1); Ua <= wa; Ua++) {
const Va = Ua / wa, Wa = Va * Va, Xa = Wa * Va;
const Ya = 1 - 3 * Wa + 2 * Xa, Za = ya * (Va - 2 * Wa + Xa), _a = 3 * Wa - 2 * Xa, $a = ya * (-Wa + Xa);
const ab = Ma[0] + (Na[0] - Ma[0]) * Va, bb = Ya * Ma[1] + Za * Oa + _a * Na[1] + $a * Pa, cb = Ya * Ma[2] + Za * Qa + _a * Na[2] + $a * Ra;
za.push({ s: (Fa + Va) / xa, d: c(c(d(ua.ex, ab), d(ua.ey, bb)), d(ua.ez, cb)) });
}
}
return za;
}
_cenaFlambagem() {
const ua = this.D, va = D[this.temaNome], wa = ua.flamb[this.est.fla.ent];
if (!wa) {
const Xa = ua.flambSem.map(Ya => Ya.combinacao + (Ya.ate != null ? ' (examinado até λ = ' + o(Ya.ate, 1) + ')' : '')).join('; ');
return { modo: 'flambagem', grupo: new THREE.Group(), alvos: [], rotulos: [], legenda: null,
vazio: Xa ? 'Nenhum modo de flambagem global com λ positivo: ' + Xa + '. A estrutura não flamba sob essas combinações.' : 'O resultado não traz a análise de flambagem global.' };
}
const xa = Math.min(this.est.fla.modo, wa.modos.length - 1), ya = wa.modos[xa];
const za = 'fla|' + wa.i + '|' + xa + '|' + this.temaNome;
if (this.cache.has(za)) return this.cache.get(za);
const Aa = new Map(); let Ba = 0, Ca = null;
for (const Xa of ua.barras) {
const Ya = Xa.tracao ? 1 : ua.barras.length > 900 ? (Xa.L > 3 ? 5 : 4) : (Xa.L > 3 ? 8 : 6), Za = this._curvaModo(Xa, ya.desloc, Ya);
Aa.set(Xa.id, Za);
for (const _a of Za) { const $a = g(_a.d); if ($a > Ba) { Ba = $a; Ca = { B:Xa, a:_a }; } }
}
const Da = Ba > 0 ? Ba : 1, Ea = [], Fa = [], Ga = [], Ha = [], Ia = v(va.fantasma);
const Ja = new Map();
for (const Xa of ua.barras) {
const Ya = Aa.get(Xa.id).map($a => ({ s: $a.s, d: $a.d, c: x(g($a.d) / Da, va.rampa) }));
let Za = 0; for (const $a of Ya) Za = Math.max(Za, g($a.d));
const _a = Xa.chave; Ja.set(_a, Math.max(Ja.get(_a) || 0, Za / Da));
Ga.push({ a: Xa.p0, b: Xa.p1, ca: Ia, cb: Ia });
if (Xa.tracao) { Fa.push({ a: Xa.p0, b: Xa.p1, ca: Ya[0].c, cb: Ya[Ya.length - 1].c, da: Ya[0].d, db: Ya[Ya.length - 1].d, id: Xa.chave }); Ha.push({ chave: Xa.chave, pts: [Xa.p0, Xa.p1], des: [Ya[0].d, Ya[Ya.length - 1].d] }); continue; }
Ea.push({ B:Xa, perfil: fa(Xa.secao, Xa.tipo), am: Ya, chave: Xa.chave });
Ha.push({ chave: Xa.chave, pts: Ya.map($a => c(Xa.p0, d(Xa.ex, $a.s * Xa.L))), des: Ya.map($a => $a.d) });
}
const Ka = new THREE.Group();
const La = this._malhaSolidos(Ea, true); if (La) Ka.add(La);
const Ma = this._malhaLinhas(Fa, { largura: 2.4 }); if (Ma) Ka.add(Ma);
const Na = this._malhaLinhas(Ga, { largura: 1, opacidade: 0.42, semEscala: true, semRealce: true, ordem: 1 }); if (Na) Ka.add(Na);
const Oa = [0, 0, 0];
for (const Xa of Object.keys(ya.desloc)) { const Ya = ya.desloc[Xa]; if (Array.isArray(Ya)) for (let Za = 0; Za < 3; Za++) Oa[Za] += Math.abs(i(Ya[Za], 0)); }
const Pa = Oa[0] + Oa[1] + Oa[2] || 1, Qa = Oa.indexOf(Math.max.apply(null, Oa));
const Ra = ['transversal (X, no plano dos pórticos)', 'vertical (Y)', 'longitudinal (Z, ao longo do galpão)'][Qa];
const Sa = Ca ? ua.alvos[Ca.B.chave] : null;
const Ta = [];
if (Ca) {
const Xa = c(Ca.B.p0, d(Ca.B.ex, Ca.a.s * Ca.B.L));
const Ya = Sa ? (Sa.tipo === 'membro' ? T(Sa.ref) : M(Sa.ref) + ' ' + Sa.ref.id) : '';
Ta.push({ pos: Xa, desl: d(Ca.a.d, 1), texto: 'maior amplitude', sub: Ya, classe: 'forte', prioridade: 1000, fixo: true });
}
const Ua = { tipo: 'rampa', titulo: 'Amplitude relativa do modo', min: 0, max: 1, unidade: '', fator: 1, rampa: va.rampa, relativa: true };
const Va = Sa ? (Sa.tipo === 'membro' ? (Sa.ref.Lgeo || Sa.ref.L) : Sa.ref.L) : ua.dimMax / 6;
const Wa = l(0.1 * Va, 0.012 * ua.dimMax, 0.05 * ua.dimMax);
return this._guardar(za, { modo: 'flambagem', grupo:Ka, alvos:Ha, rotulos: Ta, legenda:Ua, escalaAuto: Wa / Da, ent:wa, mi:xa, md:ya, direcao:Ra, fracDir: Math.max.apply(null, Oa) / Pa, alvoMax:Sa, partic:Ja, amax:Ba });
}
_valorEsforco(ua, va, wa, xa) {
if (xa === 'N') return i(ua.N, 0);
if (xa === 'T') return i(ua.T, 0);
if (xa === 'V') { const za = c(d(va.ey, i(ua.Vy, 0)), d(va.ez, i(ua.Vz, 0))); return e(za, wa); }
const ya = c(d(va.ey, -i(ua.Mz, 0)), d(va.ez, i(ua.My, 0)));
return e(ya, wa);
}
_normalNoPlano(ua) {
let va = h(f([0, 0, 1], ua.ex));
if (g(va) < 1e-6) va = [0, 1, 0];
if (va[1] < -1e-6 || (Math.abs(va[1]) <= 1e-6 && va[0] > 0)) va = d(va, -1);
return va;
}
_cenaEsforcos() {
const ua = this.D, va = D[this.temaNome], wa = this.est.esf, xa = ua.porticos.find(jb => jb.k === wa.k), ya = ua.AC[wa.comb];
const za = 'esf|' + wa.k + '|' + wa.esforco + '|' + wa.comb + '|' + this.temaNome;
if (this.cache.has(za)) return this.cache.get(za);
if (!xa) return { modo: 'esforcos', grupo: new THREE.Group(), alvos: [], rotulos: [], legenda: null, vazio: 'Não há pórticos identificados neste resultado.' };
if (!ya) return { modo: 'esforcos', grupo: new THREE.Group(), alvos: [], rotulos: [], legenda: null, vazio: 'Sem resultado de análise para esta combinação.' };
const Aa = wa.esforco, Ba = new THREE.Group(), Ca = [], Da = [], Ea = v(va.neutro);
for (const jb of xa.barras) {
Ca.push({ B:jb, perfil: fa(jb.secao, jb.tipo), am: [{ s: 0, d: null, c: Ea }, { s: 1, d: null, c: Ea }], chave: jb.chave });
Da.push({ chave: jb.chave, pts: [jb.p0, jb.p1] });
}
const Fa = this._malhaSolidos(Ca, false); if (Fa) Ba.add(Fa);
const Ga = []; let Ha = 0;
for (const jb of xa.barras) {
const kb = ya.barras[jb.id], lb = kb && !kb.inativa ? j(kb.estacoes).filter(k) : [];
const mb = this._normalNoPlano(jb);
const nb = lb.map(ob => ({ x: l(i(ob.x, 0), 0, jb.L), v: this._valorEsforco(ob, jb, mb, Aa) }));
if (!nb.length) continue;
for (const ob of nb) Ha = Math.max(Ha, Math.abs(ob.v));
Ga.push({ B:jb, n:mb, pts:nb });
}
let Ia = 0; if (Aa === 'T') for (const jb of Ga) { const kb = ya.barras[jb.B.id]; for (const lb of j(kb && kb.estacoes)) Ia = Math.max(Ia, Math.abs(i(lb.Mz, 0)), Math.abs(i(lb.My, 0))); }
const Ja = !(Ha > 1e-4) || (Aa === 'T' && Ha < Math.max(0.01, 2e-3 * Ia));
const Ka = [], La = i(ua.layout.vao, ua.dimMax);
const Ma = Ja ? 0 : 0.12 * Math.max(La, 4) / Ha;
const Na = v(Aa === 'N' ? va.tracao : va.diagrama), Oa = v(Aa === 'N' ? va.compressao : va.diagrama);
const Pa = [], Qa = [], Ra = [], Sa = [];
const Ta = jb => (jb >= 0 ? Na : Oa);
if (!Ja) for (const jb of Ga) {
if (jb.pts.every(sb => Math.abs(sb.v) < 2e-3 * Ha)) continue;
const kb = jb.B, lb = sb => c(kb.p0, d(kb.ex, sb)), mb = (sb, tb) => c(lb(sb), d(jb.n, tb * Ma));
const nb = jb.pts;
for (let sb = 0; sb < nb.length - 1; sb++) {
const tb = nb[sb], ub = nb[sb + 1];
if (ub.x - tb.x < 1e-9) continue;
if (tb.v * ub.v < 0) {
const vb = tb.x + (ub.x - tb.x) * tb.v / (tb.v - ub.v);
Pa.push(lb(tb.x), mb(tb.x, tb.v), lb(vb)); Qa.push(Ta(tb.v), Ta(tb.v), Ta(tb.v));
Pa.push(lb(vb), mb(ub.x, ub.v), lb(ub.x)); Qa.push(Ta(ub.v), Ta(ub.v), Ta(ub.v));
} else {
const vb = Ta(Math.abs(tb.v) > Math.abs(ub.v) ? tb.v : ub.v);
Pa.push(lb(tb.x), mb(tb.x, tb.v), mb(ub.x, ub.v)); Qa.push(vb, vb, vb);
Pa.push(lb(tb.x), mb(ub.x, ub.v), lb(ub.x)); Qa.push(vb, vb, vb);
}
Ra.push({ a: mb(tb.x, tb.v), b: mb(ub.x, ub.v), ca: Ta(tb.v), cb: Ta(ub.v) });
}
const ob = nb[0], pb = nb[nb.length - 1], qb = kb.membro ? kb.membro.barras : null;
if (!qb || qb[0] === kb) Ra.push({ a: lb(ob.x), b: mb(ob.x, ob.v), ca: Ta(ob.v), cb: Ta(ob.v) });
if (!qb || qb[qb.length - 1] === kb) Ra.push({ a: lb(pb.x), b: mb(pb.x, pb.v), ca: Ta(pb.v), cb: Ta(pb.v) });
let rb = -1e9;
for (const sb of nb) { if (sb.x - rb < Math.max(0.18, kb.L / 14) || Math.abs(sb.v) * Ma < 0.03) continue; rb = sb.x; Sa.push({ a: lb(sb.x), b: mb(sb.x, sb.v), ca: Ta(sb.v), cb: Ta(sb.v) }); }
}
if (Pa.length) {
const jb = new Float32Array(Pa.length * 3), kb = new Float32Array(Pa.length * 3);
Pa.forEach((ob, pb) => { jb.set(ob, pb * 3); kb.set(Qa[pb], pb * 3); });
const lb = new THREE.BufferGeometry(); lb.setAttribute('position', new THREE.BufferAttribute(jb, 3)); lb.setAttribute('color', new THREE.BufferAttribute(kb, 3));
const mb = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
const nb = new THREE.Mesh(lb, mb); nb.renderOrder = 2; Ba.add(nb);
}
const Ua = this._malhaLinhas(Ra, { largura: 2, semRealce: true, ordem: 3 }); if (Ua) Ba.add(Ua);
const Va = this._malhaLinhas(Sa, { largura: 1, opacidade: 0.5, semRealce: true, ordem: 3 }); if (Va) Ba.add(Va);
const Wa = new THREE.Box3();
for (const jb of Pa) Wa.expandByPoint(new THREE.Vector3(jb[0], jb[1], jb[2]));
const Xa = i(ua.layout.vao, ua.dimMax), Ya = Math.min(0, ua.mn[1]), Za = xa.z, _a = v(va.eixo), $a = 0.07 * Xa;
const ab = [];
for (const jb of xa.barras) if (jb.membro && jb.membro.papel === 'pilar') ab.push(jb.p0[0]);
const bb = Array.from(new Set(ab.map(jb => Math.round(jb * 1000) / 1000))).sort((jb, kb) => jb - kb);
const cb = [{ a: [Math.min(ua.mn[0], 0) - $a, Ya, Za], b: [Math.max(ua.mx[0], Xa) + $a, Ya, Za], ca: _a, cb: _a }];
bb.forEach((jb, kb) => { cb.push({ a: [jb, Ya, Za], b: [jb, Ya - 0.055 * Xa, Za], ca: _a, cb: _a }); Ka.push({ pos: [jb, Ya - 0.055 * Xa - 0.03 * Xa, Za], texto: String.fromCharCode(65 + Math.min(kb, 25)), classe: 'eixo', ancora: 'centro', prioridade: 6, fixo: true }); });
const db = this._malhaLinhas(cb, { largura: 1.2, opacidade: 0.75, semRealce: true, semEscala: true, ordem: 1 }); if (db) Ba.add(db);
const eb = Aa === 'N' || Aa === 'V' ? 'kN' : 'kN·m';
const fb = new Map();
for (const jb of Ga) { const kb = jb.B.membro ? jb.B.membro.id : jb.B.id; if (!fb.has(kb)) fb.set(kb, []); fb.get(kb).push(jb); }
const gb = [];
if (!Ja) for (const [jb, kb] of fb) {
let lb = null, mb = null;
for (const pb of kb) for (const qb of pb.pts) {
if (qb.v >= 0 && (!lb || qb.v > lb.q.v)) lb = { dd:pb, q:qb };
if (qb.v < 0 && (!mb || qb.v < mb.q.v)) mb = { dd:pb, q:qb };
}
const nb = [lb, mb].filter(Boolean).sort((pb, qb) => Math.abs(qb.q.v) - Math.abs(pb.q.v));
const ob = nb.length > 1 && Math.abs(nb[1].q.v) > 0.22 * Math.abs(nb[0].q.v) ? nb : nb.slice(0, 1);
for (const pb of ob) {
if (Math.abs(pb.q.v) < 0.02 * Ha) continue;
const qb = pb.dd.B, rb = c(qb.p0, d(qb.ex, pb.q.x)), sb = c(rb, d(pb.dd.n, pb.q.v * Ma));
const tb = (Aa === 'N' || Aa === 'T' ? p(pb.q.v) : p(Math.abs(pb.q.v))) + ' ' + eb;
gb.push({ g:jb, B:qb, q: pb.q, v: pb.q.v });
Ka.push({ pos: sb, pos2: rb, ancora: 'longe', texto: tb, prioridade: 100 + Math.abs(pb.q.v) / (Ha || 1) * 100, chave: qb.chave });
}
}
const hb = { N: 'Força normal (N)', V: 'Cortante no plano do pórtico (V)', M: 'Momento fletor no plano do pórtico (M)', T: 'Momento de torção (T)' };
const ib = { tipo: 'esforco', titulo: hb[Aa], qual:Aa, desprezivel:Ja, vmax:Ha, unid:eb };
return this._guardar(za, { modo: 'esforcos', grupo:Ba, alvos:Da, rotulos: Ka, legenda:ib, P:xa, qual:Aa, vmax:Ha, desprezivel:Ja, extremos:gb, dados:Ga, unid:eb, escalaD:Ma, caixaDiag:Wa });
}
_cenaVento() {
const ua = this.D, va = D[this.temaNome], wa = ua.layout, xa = ua.ventoLista[this.est.ven.caso];
if (!xa) return { modo: 'vento', grupo: new THREE.Group(), alvos: [], rotulos: [], legenda: null, vazio: 'O resultado não traz o cálculo do vento (rode o cálculo com o local da obra).' };
const ya = 'ven|' + xa.id + '|' + this.temaNome;
if (this.cache.has(ya)) return this.cache.get(ya);
const za = new THREE.Group(), Aa = [], Ba = [], Ca = v(va.secundaria);
for (const ub of ua.barras) {
if (ub.tracao) { Ba.push({ a: ub.p0, b: ub.p1, ca: Ca, cb: Ca }); continue; }
Aa.push({ B:ub, perfil: fa(ub.secao, ub.tipo), am: [{ s: 0, d: null, c: Ca }, { s: 1, d: null, c: Ca }], chave: ub.chave });
}
const Da = this._malhaSolidos(Aa, false); if (Da) za.add(Da);
const Ea = this._malhaLinhas(Ba, { largura: 1.6, semRealce: true }); if (Ea) za.add(Ea);
const Fa = i(wa.vao, ua.mx[0] - ua.mn[0]), Ga = i(wa.Lt, ua.mx[2] - ua.mn[2]), Ha = i(wa.H, ua.mx[1]), Ia = i(wa.i, 0), Ja = wa.aguas !== 1;
const Ka = ub => (Ja ? Ha + Ia * Math.min(ub, Fa - ub) : Ha + Ia * ub);
const La = 0.38, Ma = xa.pressao, Na = [];
let Oa = 1e-9;
const Pa = (ub, vb, wb) => ub === 'esquerda' ? [-La, wb, vb] : ub === 'direita' ? [Fa + La, wb, vb] : ub === 'frente' ? [vb, wb, -La] : [vb, wb, Ga + La];
for (const ub of ['frente', 'fundo', 'esquerda', 'direita']) for (const vb of j(Ma.paredes && Ma.paredes[ub])) {
if (!k(vb)) continue;
const wb = i(vb.s0, 0), xb = i(vb.s1, 0), yb = i(vb.p, 0); Oa = Math.max(Oa, Math.abs(yb));
let zb;
if (ub === 'esquerda' || ub === 'direita') { const Ab = Ka(ub === 'esquerda' ? 0 : Fa); zb = [Pa(ub, wb, 0), Pa(ub, xb, 0), Pa(ub, xb, Ab), Pa(ub, wb, Ab)]; }
else {
const Ab = [wb]; if (Ja && wb < Fa / 2 - 1e-6 && xb > Fa / 2 + 1e-6) Ab.push(Fa / 2); Ab.push(xb);
zb = [Pa(ub, wb, 0), Pa(ub, xb, 0)].concat(Ab.slice().reverse().map(Bb => Pa(ub, Bb, Ka(Bb))));
}
Na.push({ poli:zb, p:yb, nome: vb.zona, face:ub, cpe: i(vb.cpe, null) });
}
for (const ub of j(Ma.cobertura)) {
if (!k(ub)) continue;
const vb = i(ub.p, 0); Oa = Math.max(Oa, Math.abs(vb));
const wb = i(ub.x0, 0), xb = i(ub.x1, Fa), yb = i(ub.z0, 0), zb = i(ub.z1, Ga);
const Ab = [wb]; if (Ja && wb < Fa / 2 - 1e-6 && xb > Fa / 2 + 1e-6) Ab.push(Fa / 2); Ab.push(xb);
for (let Bb = 0; Bb < Ab.length - 1; Bb++) {
const Cb = Ab[Bb], Db = Ab[Bb + 1];
Na.push({ poli: [[Cb, Ka(Cb) + La, yb], [Db, Ka(Db) + La, yb], [Db, Ka(Db) + La, zb], [Cb, Ka(Cb) + La, zb]], p:vb, nome: ub.zona, face: 'cobertura', cpe: i(ub.cpe, null) });
}
}
const Qa = u(va.secundaria), Ra = u(va.tracao), Sa = u(va.compressao);
const Ta = ub => { const vb = Math.min(1, Math.abs(ub) / Oa), wb = ub >= 0 ? Ra : Sa, xb = 0.22 + 0.78 * vb; return [0, 1, 2].map(yb => t(Qa[yb] + (wb[yb] - Qa[yb]) * xb)); };
const Ua = [], Va = [], Wa = [];
for (const ub of Na) {
const vb = Ta(ub.p), wb = ub.poli.length;
for (let yb = 1; yb < wb - 1; yb++) { Ua.push(...ub.poli[0], ...ub.poli[yb], ...ub.poli[yb + 1]); Va.push(...vb, ...vb, ...vb); }
const xb = Ta(ub.p).map(yb => yb * 0.75);
for (let yb = 0; yb < wb; yb++) Wa.push({ a: ub.poli[yb], b: ub.poli[(yb + 1) % wb], ca: xb, cb:xb });
}
if (Ua.length) {
const ub = new THREE.BufferGeometry(); ub.setAttribute('position', new THREE.Float32BufferAttribute(Ua, 3)); ub.setAttribute('color', new THREE.Float32BufferAttribute(Va, 3));
const vb = new THREE.Mesh(ub, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }));
vb.renderOrder = 2; za.add(vb);
}
const Xa = this._malhaLinhas(Wa, { largura: 1.3, opacidade: 0.9, semRealce: true, semEscala: true, ordem: 3 }); if (Xa) za.add(Xa);
const Ya = xa.direcao * Math.PI / 180, Za = [Math.sin(Ya), 0, Math.cos(Ya)], _a = [Za[2], 0, -Za[0]];
const $a = [Fa / 2, 0, Ga / 2], ab = Math.abs(Za[0]) * Fa / 2 + Math.abs(Za[2]) * Ga / 2, bb = Math.abs(_a[0]) * Fa / 2 + Math.abs(_a[2]) * Ga / 2;
const cb = Math.max(2.5, 0.09 * ua.dimMax), db = Math.max(0.06, 0.0028 * ua.dimMax), eb = db * 3.2, fb = eb * 2.6, gb = 0.55 * Ha;
const hb = [], ib = [];
for (const ub of [-0.55, 0, 0.55]) {
const vb = c(c($a, d(Za, -(ab + La + 0.6))), d(_a, ub * bb)); vb[1] = gb;
const wb = c(vb, d(Za, -cb)); ib.push(wb, vb);
const xb = new THREE.CylinderGeometry(db, db, cb - fb, 10, 1), yb = new THREE.ConeGeometry(eb, fb, 16, 1);
xb.translate(0, (cb - fb) / 2, 0); yb.translate(0, cb - fb / 2, 0);
const zb = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(Za[0], Za[1], Za[2]));
for (const Ab of [xb, yb]) { Ab.applyQuaternion(zb); Ab.translate(wb[0], wb[1], wb[2]); hb.push(Ab); }
}
const jb = [], kb = [];
for (const ub of hb) { const vb = ub.toNonIndexed(); jb.push(...vb.attributes.position.array); kb.push(...vb.attributes.normal.array); ub.dispose(); vb.dispose(); }
const lb = new THREE.BufferGeometry(); lb.setAttribute('position', new THREE.Float32BufferAttribute(jb, 3)); lb.setAttribute('normal', new THREE.Float32BufferAttribute(kb, 3));
const mb = new THREE.MeshStandardMaterial({ roughness: 0.45, metalness: 0.05 }), nb = v(va.realce);
mb.color.r = nb[0]; mb.color.g = nb[1]; mb.color.b = nb[2];
const ob = new THREE.Mesh(lb, mb); ob.castShadow = true; za.add(ob);
const pb = ib[2];
const qb = [];
for (const ub of Na) {
const vb = ub.poli.length, wb = d(ub.poli.reduce((xb, yb) => c(xb, yb), [0, 0, 0]), 1 / vb);
qb.push({ pos: wb, ancora: 'centro', texto: (ub.p > 0 ? '+' : '') + o(ub.p, 2), sub: ub.nome, prioridade: 100 + Math.abs(ub.p) / Oa * 50, classe: 'valor' });
}
qb.push({ pos: pb, texto: 'vento ' + o(xa.direcao, 0) + '°', classe: 'forte', prioridade: 900, fixo: true });
const rb = Math.min(0, ...Na.map(ub => ub.p)), sb = Math.max(0, ...Na.map(ub => ub.p));
const tb = { tipo: 'vento', titulo: 'Pressão líquida do vento (kN/m²)', pmin:rb, pmax: sb };
return this._guardar(ya, { modo: 'vento', grupo:za, alvos: [], rotulos: qb, legenda:tb, vc:xa, caixaExtra: ib });
}
_construirCena() {
const ua = this.est.modo;
if (ua === 'vento') return this._cenaVento();
if (ua === 'deformada') return this._cenaDeformada();
if (ua === 'flambagem') return this._cenaFlambagem();
if (ua === 'esforcos') return this._cenaEsforcos();
return this._cenaAproveitamento();
}
_trocarModo(ua, va) {
const wa = J(ua) || 'aproveitamento', xa = this.est.modo;
if (!va && wa === xa && this.cena) return;
if (this.cena && this.cena.grupo.parent) this.scene.remove(this.cena.grupo);
if (this.cena && !this.cena._emCache) this._descartar(this.cena);
if (xa !== 'esforcos' && wa === 'esforcos' && this.camera) this._cam3d = { p: this.camera.position.clone(), t: this.controls.target.clone() };
this.est.modo = wa;
let ya;
try { ya = this._construirCena(); }
catch (Aa) { console.error('[MetalCalcVista]', Aa); ya = { modo: wa, grupo: new THREE.Group(), alvos: [], rotulos: [], legenda: null, vazio: 'Não foi possível montar esta vista: ' + (Aa && Aa.message || Aa) }; }
this.cena = ya;
this.scene.add(ya.grupo);
this._ajustarEscalaModo();
const za = wa === 'esforcos';
if (this.grade) this.grade.visible = !za;
if (this.eixosL) this.eixosL.visible = !za;
if (this.contato) this.contato.visible = !za;
if (this.chao) this.chao.visible = !za;
this._definirRotulos();
this._montarUI();
if (this.selChave >= 0) this._mostrarCartao(this.selChave); else this._esconderCartao();
this._realce();
if (this._jaMontou) {
if (za && xa !== 'esforcos') this._cameraPortico(true);
else if (!za && xa === 'esforcos') {
if (this._cam3d) this._voar(this._cam3d.p, this._cam3d.t, false, F); else this.vista('3d');
this._cam3d = null;
}
}
this._jaMontou = true;
this.sujo = true;
}
_ajustarEscalaModo() {
const ua = this.cena, va = this.est.modo;
if (va === 'deformada') { if (this.est.def.fator == null) this.est.def.fator = ua.escalaAuto || 1; this.U.escala.value = this.est.def.fator; }
else if (va === 'flambagem') { if (this.est.fla.amp == null) this.est.fla.amp = ua.escalaAuto || 1; this.U.escala.value = this.est.fla.amp; }
else this.U.escala.value = 0;
const wa = ua.grupo.getObjectByName('fantasma'); if (wa) wa.visible = this.est.def.indeformada;
}
_definirRotulos() {
const ua = [];
if (this.est.modo !== 'esforcos') for (const wa of this.bolhas || []) ua.push({ pos: wa.pos, texto: wa.texto, classe: 'eixo', ancora: 'centro', prioridade: 5, grupo: wa.grupo });
for (const wa of this.cena.rotulos || []) ua.push(wa);
const va = this._alvo(this.selChave);
if (va && va.tipo === 'membro' && this.est.modo === 'aproveitamento' && va.ref.verif && va.ref.verif.pior && this.est.apr.criterio !== 'els') {
const wa = va.ref, xa = i(wa.verif.pior.x, null), ya = xa != null ? O(wa, xa) : null;
if (ya) ua.push({ pos: ya, texto: 'seção crítica', sub: V(wa, xa, this.D) + ' · ' + (wa.verif.pior.comb || ''), classe: 'forte', prioridade: 5000, fixo: true });
}
if (!this.rotulos) this.rotulos = new ja(this.camRot);
this.rotulos.definir(ua);
if (this.cena.vazio) this._mensagem('Nada para mostrar aqui', [this.cena.vazio]); else this.msg.hidden = true;
}
_montarUI() {
const ua = this.ui; ua.textContent = '';
const va = this.D;
if (this.op.barra !== false) {
const za = na('div', { class: 'mcv-topo' });
const Aa = na('div', { class: 'mcv-modos mcv-cx', role: 'toolbar', 'aria-label': 'O que mostrar' });
for (const Ha of I) {
Aa.appendChild(na('button', { class: 'mcv-modo', type: 'button', 'aria-pressed': String(this.est.modo === Ha.id), title: Ha.nome + ' (' + Ha.tecla + ')', onclick: () => this.modo(Ha.id) },
na('span', { class: 'mcv-i', html: ka[Ha.id], 'aria-hidden': 'true', style: 'display:inline-flex' }), na('span', { text: Ha.nome })));
}
za.appendChild(Aa);
za.appendChild(na('div', { class: 'mcv-esp' }));
const Ba = va.falhas || 0, Ca = va.aprovado === true, Da = Ca && va.incompleto;
if (va.aprovado != null) {
za.appendChild(na('div', { class: 'mcv-sit mcv-cx', title: Da ? 'As barras passam, mas há verificação NÃO feita (' + va.nNaoVerif + ') — veja o resultado' : (Ca ? 'Todas as barras e limites de serviço passam' : Ba + ' barra(s)/limite(s) não passam') },
oa(Da ? z[2] : (Ca ? z[0] : z[3])), Da ? 'Incompleto' : (Ca ? 'Aprovado' : 'Não aprovado'), na('small', { text: Da ? 'não verificado: ' + va.nNaoVerif : (Ca ? '' : (Ba + (Ba === 1 ? ' limite excedido' : ' limites excedidos'))) })));
}
const Ea = na('div', { class: 'mcv-acoes mcv-cx' });
Ea.appendChild(na('button', { class: 'mcv-bt', type: 'button', title: 'Enquadrar tudo (F)', 'aria-label': 'Enquadrar tudo', html: ka.enquadrar, onclick: () => this.enquadrar() }));
Ea.appendChild(na('span', { class: 'mcv-sep' }));
const Fa = na('div', { class: 'mcv-vistas', style: 'display:inline-flex;gap:1px' });
[['3d', '3D'], ['frente', 'Frente'], ['lateral', 'Lado'], ['planta', 'Topo']].forEach(([Ha, Ia]) => Fa.appendChild(na('button', { class: 'mcv-bt', type: 'button', text: Ia, title: 'Vista: ' + Ia, onclick: () => this.vista(Ha) })));
Ea.appendChild(Fa);
Ea.appendChild(na('span', { class: 'mcv-sep' }));
Ea.appendChild(na('button', { class: 'mcv-bt', type: 'button', title: 'Salvar imagem (PNG)', 'aria-label': 'Salvar imagem', html: ka.foto, onclick: () => this._baixarFoto() }));
za.appendChild(Ea);
ua.appendChild(za);
const Ga = this._ctxModo(); if (Ga) ua.appendChild(Ga);
}
const wa = na('div', { class: 'mcv-col' });
this.cartao = na('div', { class: 'mcv-cartao mcv-cx', hidden: true, role: 'region', 'aria-label': 'Detalhe da barra', 'aria-live': 'polite' });
wa.appendChild(this.cartao);
const xa = this._infoModo(); if (xa) wa.appendChild(xa);
ua.appendChild(wa);
const ya = this._legenda(); if (ya) ua.appendChild(ya);
this.giz = na('div', { class: 'mcv-giz' }); ua.appendChild(this.giz);
}
_selComb(ua, va, wa, xa) {
const ya = na('select', { 'aria-label': xa || 'Combinação', onchange: Ba => wa(Ba.target.value) });
const za = [['ELU', 'Últimas (ELU)'], ['ELS-rara', 'Serviço — raras'], ['ELS-freq', 'Serviço — frequentes'], ['ELS-qp', 'Serviço — quase permanentes'], ['caso', 'Casos (característicos)'], ['outra', 'Outras']];
const Aa = new Set();
for (const [Ba, Ca] of za) {
const Da = ua.filter(Fa => (Fa.tipo || 'outra') === Ba || (Ba === 'outra' && !za.some(Ga => Ga[0] === Fa.tipo)));
if (!Da.length) continue;
const Ea = na('optgroup', { label: Ca });
for (const Fa of Da) {
if (Aa.has(Fa.id)) continue; Aa.add(Fa.id);
const Ga = Fa.tipo === 'caso' ? Fa.id.replace(/^caso_/, '') + ' — ' + Fa.nome : Fa.id + (Fa.descricao ? ' — ' + Fa.descricao : '');
const Ha = na('option', { value: Fa.id, text: Ga }); if (Fa.id === va) Ha.selected = true;
const Ia = this._ventosDe(Fa); Ha.title = [Fa.nome, Ia].filter(Boolean).join(' · ');
Ea.appendChild(Ha);
}
ya.appendChild(Ea);
}
return ya;
}
_ventosDe(ua) {
const va = this.D; if (!ua || !va.ventoNomes.size) return '';
const wa = new Set();
if (ua.tipo === 'caso') { const xa = ua.id.replace(/^caso_/, ''); if (va.ventoNomes.has(xa)) wa.add(xa); }
for (const xa of String(ua.descricao || '').match(/W[0-9A-Za-z]+/g) || []) if (va.ventoNomes.has(xa)) wa.add(xa);
return Array.from(wa).map(xa => (ua.tipo === 'caso' ? '' : xa + ': ') + va.ventoNomes.get(xa)).join(' · ');
}
_seg(ua, va, wa, xa) {
const ya = na('div', { class: 'mcv-seg', role: 'group', 'aria-label': xa || '' });
for (const [za, Aa, Ba] of ua) ya.appendChild(na('button', { type: 'button', 'aria-pressed': String(za === va), text: Aa, title: Ba || Aa, onclick: () => wa(za) }));
return ya;
}
_ctxModo() {
const ua = this.D, va = this.est.modo, wa = na('div', { class: 'mcv-ctx mcv-cx' });
if (va === 'aproveitamento') {
wa.appendChild(na('span', { class: 'mcv-rotc' }, 'Critério', this._seg([['governante', 'Governante', 'O maior entre ELU e ELS'], ['elu', 'ELU', 'Só os estados-limite últimos'], ['els', 'ELS', 'Só o serviço (deslocamentos)']], this.est.apr.criterio, ya => { this.est.apr.criterio = ya; this._trocarModo(va, true); }, 'Critério')));
const xa = na('input', { type: 'checkbox', onchange: ya => { this.est.apr.secundarias = ya.target.checked; this._trocarModo(va, true); } }); xa.checked = this.est.apr.secundarias;
wa.appendChild(na('label', { title: 'Terças e travessas entram no modelo como escoras; são dimensionadas à parte' }, xa, 'Terças e travessas'));
} else if (va === 'deformada') {
wa.appendChild(na('span', { class: 'mcv-rotc' }, 'Combinação', this._selComb(ua.combs, this.est.def.comb, ya => { this.est.def.comb = ya; this.est.def.fator = null; this._trocarModo(va, true); })));
wa.appendChild(this._faixaEscala('Escala', () => this.est.def.fator, ya => { this.est.def.fator = ya; this.U.escala.value = ya; this.sujo = true; }, () => this.cena.escalaAuto || 1, '×'));
const xa = na('input', { type: 'checkbox', onchange: ya => { this.est.def.indeformada = ya.target.checked; this._ajustarEscalaModo(); this.sujo = true; } }); xa.checked = this.est.def.indeformada;
wa.appendChild(na('label', {}, xa, 'Indeformada'));
} else if (va === 'flambagem') {
if (ua.flamb.length > 1) {
const za = na('select', { 'aria-label': 'Combinação da análise de flambagem', onchange: Aa => { this.est.fla.ent = Number(Aa.target.value); this.est.fla.modo = 0; this.est.fla.amp = null; this._trocarModo(va, true); } });
ua.flamb.forEach((Aa, Ba) => { const Ca = ua.combPorId.get(Aa.combinacao); const Da = na('option', { value: String(Ba), text: Aa.combinacao + (Ca && Ca.descricao ? ' — ' + Ca.descricao : '') + ' · λ ' + o(Aa.lambda, 2) }); if (Ba === this.est.fla.ent) Da.selected = true; za.appendChild(Da); });
wa.appendChild(na('span', { class: 'mcv-rotc' }, 'Combinação', za));
}
const xa = ua.flamb[this.est.fla.ent];
if (xa && xa.modos.length > 1) wa.appendChild(na('span', { class: 'mcv-rotc' }, 'Modo', this._seg(xa.modos.map((za, Aa) => [Aa, String(Aa + 1), 'Modo ' + (Aa + 1) + ' · λ = ' + o(za.lambda, 2)]), this.est.fla.modo, za => { this.est.fla.modo = za; this.est.fla.amp = null; this._trocarModo(va, true); }, 'Modo')));
const ya = na('button', { class: 'mcv-bt', type: 'button', title: this.est.fla.animar ? 'Pausar' : 'Animar', 'aria-label': this.est.fla.animar ? 'Pausar' : 'Animar', html: this.est.fla.animar ? ka.pausa : ka.play, onclick: () => { this.animar(!this.est.fla.animar); } });
ya.style.border = '1px solid var(--mcv-b)';
wa.appendChild(ya);
wa.appendChild(this._faixaEscala('Amplitude', () => this.est.fla.amp, za => { this.est.fla.amp = za; if (!this.est.fla.animar) this.U.escala.value = za; this.sujo = true; }, () => this.cena.escalaAuto || 1, ''));
} else if (va === 'vento') {
if (ua.ventoLista.length) {
const xa = na('select', { 'aria-label': 'Caso de vento', onchange: ya => { this.est.ven.caso = Number(ya.target.value); this._trocarModo(va, true); this.enquadrar(); } });
ua.ventoLista.forEach((ya, za) => { const Aa = na('option', { value: String(za), text: ya.idW + ' — ' + ya.nome }); if (za === this.est.ven.caso) Aa.selected = true; xa.appendChild(Aa); });
wa.appendChild(na('span', { class: 'mcv-rotc' }, 'Caso de vento', xa));
} else wa.appendChild(na('span', { class: 'mcv-rotc', text: 'Sem cálculo de vento neste resultado' }));
} else if (va === 'esforcos') {
const xa = ua.porticos.map(Ba => Ba.k), ya = xa.indexOf(this.est.esf.k);
const za = Ba => { const Ca = (ya + Ba + xa.length) % xa.length; this.portico(xa[Ca]); };
const Aa = na('span', { class: 'mcv-rotc' }, na('button', { class: 'mcv-bt', type: 'button', html: ka.esq, title: 'Pórtico anterior', 'aria-label': 'Pórtico anterior', onclick: () => za(-1), style: 'height:26px;min-width:26px;padding:0' }),
na('span', { class: 'mcv-num', text: 'Pórtico ' + (this.est.esf.k + 1), style: 'min-width:64px;text-align:center' }),
na('button', { class: 'mcv-bt', type: 'button', html: ka.dir, title: 'Próximo pórtico', 'aria-label': 'Próximo pórtico', onclick: () => za(1), style: 'height:26px;min-width:26px;padding:0' }));
wa.appendChild(Aa);
wa.appendChild(this._seg([['N', 'N', 'Força normal'], ['V', 'V', 'Cortante'], ['M', 'M', 'Momento fletor'], ['T', 'T', 'Torção']], this.est.esf.esforco, Ba => this.esforco(Ba), 'Esforço'));
wa.appendChild(na('span', { class: 'mcv-rotc' }, 'Combinação', this._selComb(ua.combs, this.est.esf.comb, Ba => { this.est.esf.comb = Ba; this._trocarModo(va, true); })));
}
return wa;
}
_faixaEscala(ua, va, wa, xa, ya) {
const za = na('span', { class: 'mcv-num' });
const Aa = Ea => { za.textContent = (ya || '') + r(Ea) + (ya ? '' : ' m'); };
const Ba = na('input', { type: 'range', min: '0', max: '100', step: '1', 'aria-label': ua });
const Ca = Ea => Math.round(50 + 50 * Math.log10(Math.max(1e-9, Ea / xa())));
const Da = Ea => xa() * Math.pow(10, (Ea - 50) / 50);
Ba.value = String(l(Ca(va() || xa()), 0, 100));
Aa(va() || xa());
Ba.addEventListener('input', () => { const Ea = Number(Ba.value), Fa = Ea <= 0 ? 0 : Da(Ea); wa(Fa); Aa(Fa); this._atualizarTextoEscala(); });
Ba.addEventListener('dblclick', () => { Ba.value = '50'; wa(xa()); Aa(xa()); });
return na('span', { class: 'mcv-rotc', title: 'Duplo clique volta ao automático' }, ua, Ba, za);
}
_atualizarTextoEscala() { if (this._txtEscala) this._txtEscala.textContent = this._fraseEscala(); }
_fraseEscala() {
if (this.est.modo === 'deformada') return 'Deslocamentos ampliados ' + r(this.est.def.fator) + ' vezes.';
return '';
}
_legenda() {
const ua = this.cena && this.cena.legenda; if (!ua) return null;
const va = D[this.temaNome], wa = na('div', { class: 'mcv-leg mcv-cx' }, na('div', { class: 'mcv-h', text: ua.titulo }));
if (ua.tipo === 'status') {
z.forEach((xa, ya) => wa.appendChild(na('div', { class: 'mcv-leg-l' }, na('i', { style: 'background:' + xa.cor }), xa.faixa + ' · ' + xa.nome, na('span', { text: String(ua.contagens[ya] || 0) }))));
if (ua.secundarias && ua.secComVerif) wa.appendChild(na('div', { class: 'mcv-nota', style: 'margin-top:6px;white-space:normal' }, 'Terças e travessas: cor da verificação do grupo (NBR 14762).'));
else if (ua.secundarias) wa.appendChild(na('div', { class: 'mcv-leg-l' }, na('i', { style: 'background:' + va.secundaria }), 'Terças/travessas (à parte)', na('span', { text: String(ua.secundarias) })));
} else if (ua.tipo === 'rampa') {
wa.appendChild(na('div', { class: 'mcv-rampa', style: 'background:' + y(ua.rampa) }));
const xa = ua.max * ua.fator, ya = za => (ua.relativa ? o(za, 1) : o(za, xa >= 100 ? 0 : 1));
wa.appendChild(na('div', { class: 'mcv-esc' }, na('span', { text: ya(0) }), na('span', { text: ya(xa / 2) }), na('span', { text: ya(xa) + (ua.unidade ? ' ' + ua.unidade : '') })));
} else if (ua.tipo === 'vento') {
wa.appendChild(na('div', { class: 'mcv-rampa', style: 'background:linear-gradient(90deg,' + va.compressao + ',' + va.secundaria + ' 50%,' + va.tracao + ')' }));
wa.appendChild(na('div', { class: 'mcv-esc' }, na('span', { text: 'sucção ' + o(ua.pmin, 2) }), na('span', { text: '0' }), na('span', { text: 'pressão +' + o(ua.pmax, 2) })));
} else if (ua.tipo === 'esforco') {
if (ua.desprezivel) wa.appendChild(na('div', { class: 'mcv-txt', text: 'Desprezível neste pórtico (máx. ' + p(ua.vmax) + ' ' + ua.unid + ').' }));
else if (ua.qual === 'N') {
wa.appendChild(na('div', { class: 'mcv-leg-l' }, na('i', { style: 'background:' + va.tracao }), 'tração (+)'));
wa.appendChild(na('div', { class: 'mcv-leg-l' }, na('i', { style: 'background:' + va.compressao }), 'compressão (' + n + ')'));
} else {
wa.appendChild(na('div', { class: 'mcv-leg-l' }, na('i', { style: 'background:' + va.diagrama }), ua.qual === 'M' ? 'desenhado do lado tracionado' : ua.qual === 'V' ? 'no plano do pórtico' : 'sinal pelos eixos locais'));
}
if (!ua.desprezivel) wa.appendChild(na('div', { class: 'mcv-esc', style: 'margin-top:5px' }, na('span', { text: 'máx. |' + ua.qual + '| = ' + p(ua.vmax) + ' ' + ua.unid })));
}
return wa;
}
_infoModo() {
const ua = this.D, va = this.est.modo, wa = this.cena, xa = na('div', { class: 'mcv-info mcv-cx' });
if (wa.vazio) return null;
for (const ya of ua.avisos) xa.appendChild(na('p', { class: 'mcv-nota', style: 'margin:0 0 8px;color:var(--mcv-t1)' }, oa(z[1]), ' ' + ya));
if (va === 'aproveitamento') {
const ya = this.r, za = this.est.apr.criterio;
xa.appendChild(na('div', { class: 'mcv-h', text: 'Grupos de barras' }));
const Aa = na('div', { class: 'mcv-linhas' });
const Ba = { pilar: 'Pilares', viga: 'Vigas', tapamento: 'Tapamentos', contravento: 'Contraventos' };
for (const Ea of ['pilar', 'viga', 'tapamento', 'contravento']) {
let Fa = null, Ga = null;
if (Ea === 'contravento') { for (const Ka of ua.barras) if (Ka.tipo === 'contravento' && !Ka.frouxa && Ka.razao != null && (!Fa || Ka.razao > Ga)) { Fa = Ka; Ga = Ka.razao; } if (za === 'els') Fa = null; }
else for (const Ka of ua.membros) if ((Ka.grupo || Ka.papel) === Ea) { const La = P(Ka, za); if (La != null && (Ga == null || La > Ga)) { Ga = La; Fa = Ka; } }
if (!Fa) continue;
const Ha = A(Ga), Ia = Ea === 'contravento' ? (ua.cv.perfil || '') : (Fa.secao && Fa.secao.nome) || '';
const Ja = na('span', { class: 'n lk', text: Ba[Ea] + ' · ' + Ia, title: 'Mostrar ' + (Fa.id || ''), onclick: () => this.selecionar(Fa.id, { enquadrar: true }) });
Aa.appendChild(Ja);
Aa.appendChild(na('span', { class: 'br' }, na('i', { style: 'width:' + Math.min(100, Ga / 1.2 * 100).toFixed(1) + '%;background:' + Ha.cor })));
Aa.appendChild(na('span', { class: 'v', text: o(Ga, 2) }));
}
for (const Ea of ['terca', 'travLat', 'travOit']) {
const Fa = ua.SEC[Ea], Ga = R(Fa, za); if (Ga == null) continue;
const Ha = A(Ga), Ia = ua.barras.find(Ja => Ja.grupoSec === Ea);
Aa.appendChild(na('span', { class: 'n' + (Ia ? ' lk' : ''), text: Q[Ea] + ' · ' + Fa.perfil, title: (Fa.governante || '') + (Ia ? ' — mostrar' : ''), onclick: Ia ? () => this.selecionar(Ia.id, { enquadrar: false }) : null }));
Aa.appendChild(na('span', { class: 'br' }, na('i', { style: 'width:' + Math.min(100, Ga / 1.2 * 100).toFixed(1) + '%;background:' + Ha.cor })));
Aa.appendChild(na('span', { class: 'v', text: o(Ga, 2) }));
}
xa.appendChild(Aa);
const Ca = ua.lig ? j(ua.lig.lista).filter(k) : [];
if (Ca.length && za !== 'els') {
const Ea = Ca.slice().sort((Ia, Ja) => i(Ja.razao, 0) - i(Ia.razao, 0))[0], Fa = A(i(Ea.razao, 0));
const Ga = na('details', { class: 'mcv-det' });
Ga.appendChild(na('summary', { title: 'A mais solicitada: ' + (Ea.nome || Ea.id) }, na('span', { text: 'Ligações · ' + Ca.length }), na('span', { class: 'mcv-det-r' }, 'pior ', na('b', { text: o(i(Ea.razao, 0), 2) }), ' ', oa(Fa))));
const Ha = na('div', { class: 'mcv-linhas' });
for (const Ia of Ca) {
const Ja = i(Ia.razao, 0), Ka = A(Ja);
Ha.appendChild(na('span', { class: 'n', text: Ia.nome || Ia.id, title: (Ia.resumo || '') + (Ia.governante ? ' — governa: ' + Ia.governante : '') + (Ia.sugestao ? ' — ' + Ia.sugestao : '') }));
Ha.appendChild(na('span', { class: 'br' }, na('i', { style: 'width:' + Math.min(100, Ja / 1.2 * 100).toFixed(1) + '%;background:' + Ka.cor })));
Ha.appendChild(na('span', { class: 'v', text: o(Ja, 2) }));
}
Ga.appendChild(Ha);
xa.appendChild(Ga);
}
const Da = [];
if (i(ya.pesoTotal, 0) > 0 && i(ya.pesoSecundarias, 0) > 0) Da.push('Aço: ' + o(ya.pesoTotal / 1000, 2) + ' t — principal ' + o(i(ya.peso, 0) / 1000, 2) + ' t' + (i(ya.taxa, 0) > 0 ? ' (' + o(ya.taxa, 1) + ' kg/m²)' : '') + ' + terças e travessas ' + o(ya.pesoSecundarias / 1000, 2) + ' t');
else if (i(ya.peso, 0) > 0) Da.push('Aço: ' + o(ya.peso / 1000, 2) + ' t' + (i(ya.taxa, 0) > 0 ? ' (' + o(ya.taxa, 1) + ' kg/m²)' : ''));
if (k(ya.deslocabilidade) && ya.deslocabilidade.classe) Da.push('Deslocabilidade ' + ya.deslocabilidade.classe + ' (Δ2/Δ1 = ' + o(i(ya.deslocabilidade.razao, 0), 2) + ')');
if (Da.length) xa.appendChild(na('div', { class: 'mcv-nota', style: 'margin-top:9px' }, ...Da.map((Ea, Fa) => na('div', { text: Ea, style: Fa ? 'margin-top:2px' : '' }))));
xa.appendChild(na('p', { class: 'mcv-nota', text: 'Clique numa barra para ver a verificação completa.', style: 'color:var(--mcv-t3)' }));
} else if (va === 'deformada') {
const ya = ua.combPorId.get(wa.comb) || {}, za = wa.leituras;
xa.appendChild(na('div', { class: 'mcv-h', text: 'Deformada · ' + wa.comb }));
xa.appendChild(na('div', { class: 'mcv-txt', text: (ya.tipo === 'caso' ? ya.nome : (ya.descricao || '')) + (ya.tipo ? ' · ' + ra(ya.tipo) : '') }));
const Aa = ya.tipo === 'caso' ? '' : this._ventosDe(ya); if (Aa) xa.appendChild(na('div', { class: 'mcv-nota', style: 'margin-top:2px', text: Aa }));
xa.appendChild(na('div', { class: 'mcv-big' }, na('b', { text: q(za.umax) }), na('span', { class: 'mcv-txt', text: 'deslocamento máximo' })));
const Ba = za.pilares.slice().sort((Ea, Fa) => Fa.dh - Ea.dh)[0], Ca = za.cumeeiras.slice().sort((Ea, Fa) => Math.abs(Fa.dv) - Math.abs(Ea.dv))[0];
const Da = (Ea, Fa, Ga, Ha, Ia) => {
const Ja = Ha != null && wa.rara ? (Ha <= 1 ? z[0] : z[3]) : null;
xa.appendChild(na('div', { class: 'mcv-lei' + (Ia ? ' lk' : ''), title: Ia ? 'Mostrar ' + Ia : '', onclick: Ia ? () => this.selecionar(Ia, { enquadrar: false }) : null },
Ja ? oa(Ja) : na('span', { class: 'mcv-ic', style: 'background:transparent' }), na('span', { class: 'n', text: Ea }), na('span', { class: 'v', text: q(Fa) }), na('small', { text: Ga })));
};
if (Ba) Da('Topo dos pilares', Ba.dh, Ba.M.id + (wa.rara ? ' · limite H/300 = ' + q(Ba.lim) : ' · em relação à base'), Ba.razao, Ba.M.id);
if (Ca) Da('Cumeeira', Math.abs(Ca.dv), 'pórtico ' + (Ca.k + 1) + (wa.rara ? ' · limite L/250 = ' + q(Ca.lim) : ' · em relação aos beirais'), Ca.razao, null);
if (!wa.rara) xa.appendChild(na('p', { class: 'mcv-nota', text: /ELU/.test(ya.tipo || '') ? 'Combinação última (2ª ordem): os limites de serviço valem nas combinações raras.' : 'Os limites de serviço (NBR 8800, Anexo C) valem nas combinações raras.' }));
else xa.appendChild(na('p', { class: 'mcv-nota', text: 'Pilar: topo em relação à base. Cumeeira: em relação aos beirais (NBR 8800, Anexo C).' }));
this._txtEscala = na('p', { class: 'mcv-nota', text: this._fraseEscala() }); xa.appendChild(this._txtEscala);
} else if (va === 'flambagem') {
const ya = wa.ent, za = wa.md.lambda, Aa = ua.combPorId.get(ya.combinacao) || {};
xa.appendChild(na('div', { class: 'mcv-h', text: 'Flambagem global · modo ' + (wa.mi + 1) + ' de ' + ya.modos.length }));
const Ba = za == null ? null : za < 0 ? z[1] : za >= 10 ? z[0] : za >= 3 ? z[1] : z[3];
xa.appendChild(na('div', { class: 'mcv-big' }, na('b', { text: (wa.mi === 0 ? 'λcr = ' : 'λ' + (wa.mi + 1) + ' = ') + o(za, 2) }), Ba ? pa(Ba, za < 0 ? 'cargas invertidas' : za >= 10 ? '2ª ordem pequena' : za >= 3 ? '2ª ordem relevante' : 'muito flexível') : null));
const Ca = Aa.descricao ? ' (' + Aa.descricao + ')' : '';
if (za != null && za > 0) xa.appendChild(na('p', { class: 'mcv-txt' }, 'A combinação ', na('strong', { text: ya.combinacao }), Ca + ' teria de ser multiplicada por ', na('strong', { text: o(za, 2) }), ' para a estrutura flambar neste modo.'));
else if (za != null) xa.appendChild(na('p', { class: 'mcv-txt' }, 'λ negativo: nesta combinação as cargas aliviam a compressão (sucção do vento). A estrutura só flambaria com as cargas no sentido oposto, multiplicadas por ', na('strong', { text: o(Math.abs(za), 2) }), '.'));
xa.appendChild(na('p', { class: 'mcv-txt', text: za != null && za > 0 ? (za >= 10 ? 'λcr ≥ 10: os efeitos globais de 2ª ordem são pequenos.' : za >= 3 ? 'Entre 3 e 10: a 2ª ordem pesa — a análise já a considera (P-Δ e P-δ).' : 'Abaixo de 3: estrutura muito flexível — aumentar a rigidez (perfis, bases engastadas ou contraventamento).') : '' }));
xa.appendChild(na('p', { class: 'mcv-nota' }, 'Deslocamento predominante: ' + wa.direcao + '.', wa.alvoMax ? ' Maior amplitude: ' + (wa.alvoMax.tipo === 'membro' ? T(wa.alvoMax.ref) : M(wa.alvoMax.ref) + ' ' + wa.alvoMax.ref.id) + '.' : ''));
for (const Da of ua.flambSem) xa.appendChild(na('p', { class: 'mcv-nota', text: 'Na ' + Da.combinacao + ' não há λ positivo' + (Da.ate != null ? ' até ' + o(Da.ate, 1) : '') + ': a estrutura não flamba sob ela.' }));
xa.appendChild(na('p', { class: 'mcv-nota', text: 'A forma do modo é relativa (amplitude normalizada); o tamanho na tela é só para ver.' }));
} else if (va === 'vento') {
const ya = wa.vc, za = ua.vento, Aa = ya.direcao === 0 ? 'paralelo à cumeeira (bate no oitão da frente)' : ya.direcao === 90 ? 'perpendicular à cumeeira (bate na parede esquerda)' : 'direção ' + o(ya.direcao, 0) + '°';
xa.appendChild(na('div', { class: 'mcv-h', text: 'Vento · ' + ya.idW }));
xa.appendChild(na('div', { class: 'mcv-txt', text: ya.nome + ' — ' + Aa }));
xa.appendChild(na('div', { class: 'mcv-big' }, na('b', { text: 'q = ' + o(ya.q != null ? ya.q : i(za.q, 0), 2) }), na('span', { class: 'mcv-txt', text: 'kN/m² (pressão dinâmica)' })));
const Ba = na('dl', { class: 'mcv-kv' }), Ca = (Ha, Ia) => { if (Ia) { Ba.appendChild(na('dt', { text: Ha })); Ba.appendChild(na('dd', { text: Ia })); } };
const Da = k(za.s2) ? i(za.s2.valor, null) : i(za.s2, null), Ea = k(za.s1) ? i(za.s1.valor, null) : i(za.s1, null), Fa = k(za.s3) ? i(za.s3.valor, null) : i(za.s3, null);
const Ga = (za.v0Info && za.v0Info.descricao) || (this.r.parametros && this.r.parametros.vento && this.r.parametros.vento.endereco) || '';
Ca('V0', o(i(za.v0, 0), 0) + ' m/s' + (Ga ? ' · ' + Ga : ''));
Ca('Fatores', 'S1 = ' + o(Ea, 2) + ' · S2 = ' + o(Da, 2) + ' · S3 = ' + o(Fa, 2));
if (za.vk != null) Ca('Vk', o(i(za.vk, 0), 1) + ' m/s');
if (ya.cpi != null) Ca('Cpi', o(ya.cpi, 2) + (ya.cpiMotivo ? ' — ' + ya.cpiMotivo : ''));
xa.appendChild(Ba);
xa.appendChild(na('p', { class: 'mcv-nota', text: 'Em cada zona: p = (Cpe − Cpi)·q. Positivo empurra a face para dentro (pressão); negativo puxa para fora (sucção). NBR 6123.' }));
} else if (va === 'esforcos') {
const ya = ua.combPorId.get(this.est.esf.comb) || {};
xa.appendChild(na('div', { class: 'mcv-h', text: 'Pórtico ' + (this.est.esf.k + 1) + ' · ' + this.est.esf.comb }));
xa.appendChild(na('div', { class: 'mcv-txt', text: (ya.tipo === 'caso' ? ya.nome : (ya.descricao || '')) + (ya.tipo ? ' · ' + ra(ya.tipo) : '') }));
const za = ya.tipo === 'caso' ? '' : this._ventosDe(ya); if (za) xa.appendChild(na('div', { class: 'mcv-nota', style: 'margin-top:2px', text: za }));
const Aa = ua.AC[this.est.esf.comb], Ba = na('div', { class: 'mcv-linhas', style: 'grid-template-columns:auto 1fr auto' });
const Ca = wa.P, Da = { N: 'Normal', V: 'Cortante', M: 'Momento', T: 'Torção' }, Ea = { N: 'kN', V: 'kN', M: 'kN·m', T: 'kN·m' };
for (const Fa of ['N', 'V', 'M', 'T']) {
let Ga = null;
if (Aa) for (const Ia of Ca.barras) { const Ja = Aa.barras[Ia.id]; if (!Ja || Ja.inativa) continue; const Ka = this._normalNoPlano(Ia); for (const La of j(Ja.estacoes)) { if (!k(La)) continue; const Ma = this._valorEsforco(La, Ia, Ka, Fa); if (!Ga || Math.abs(Ma) > Math.abs(Ga.v)) Ga = { v:Ma, B:Ia, x: i(La.x, 0) }; } }
if (!Ga) continue;
const Ha = Ga.B.membro ? Ga.B.membro.id : Ga.B.id;
Ba.appendChild(na('span', { class: 'n lk', text: Da[Fa] + ' máx.', title: 'Ver ' + Da[Fa], onclick: () => this.esforco(Fa), style: Fa === this.est.esf.esforco ? 'color:var(--mcv-t1);font-weight:600' : '' }));
Ba.appendChild(na('span', { class: 'n', text: Ha, style: 'text-align:right' }));
Ba.appendChild(na('span', { class: 'v', text: (Fa === 'N' || Fa === 'T' ? p(Ga.v) : p(Math.abs(Ga.v))) + ' ' + Ea[Fa] }));
}
xa.appendChild(Ba);
xa.appendChild(na('p', { class: 'mcv-nota', text: 'Valores de cálculo da combinação (kN, kN·m). Momento do lado tracionado.' }));
}
return xa;
}
_alvo(ua) { return ua >= 0 ? this.D.alvos[ua] : null; }
_esconderCartao() { if (this.cartao) { this.cartao.hidden = true; this.cartao.textContent = ''; } }
_mostrarCartao(ua) {
const va = this._alvo(ua); if (!va || !this.cartao) { this._esconderCartao(); return; }
const wa = this.cartao; wa.textContent = '';
const xa = va.tipo === 'membro' ? T(va.ref) : M(va.ref) + ' ' + va.ref.id;
const ya = va.tipo === 'membro' ? [U(va.ref, this.D), 'L = ' + o(va.ref.Lgeo || va.ref.L, 2) + ' m'].filter(Boolean).join(' · ') : ((va.ref.secao && va.ref.secao.nome) || '') + ' · L = ' + o(va.ref.L, 2) + ' m';
wa.appendChild(na('div', { class: 'mcv-cab' }, na('div', {}, na('h3', { text: xa }), na('p', { text: ya })),
na('button', { class: 'mcv-bt', type: 'button', html: ka.fechar, title: 'Fechar (Esc)', 'aria-label': 'Fechar', onclick: () => this.selecionar(null) })));
const za = this.est.modo;
try {
if (za === 'aproveitamento') this._cartaoAproveitamento(wa, va);
else if (za === 'deformada') this._cartaoDeformada(wa, va);
else if (za === 'flambagem') this._cartaoFlambagem(wa, va);
else this._cartaoEsforcos(wa, va);
} catch (Aa) { wa.appendChild(na('div', { class: 'mcv-sec mcv-txt', text: 'Sem detalhe para esta barra.' })); }
wa.hidden = false;
}
_cartaoAproveitamento(ua, va) {
const wa = this.D;
if (va.tipo === 'membro') {
const xa = va.ref, ya = xa.verif, za = this.est.apr.criterio, Aa = P(xa, za), Ba = A(Aa);
const Ca = na('div', { class: 'mcv-sec' });
if (Aa != null) {
Ca.appendChild(na('div', { class: 'mcv-big' }, na('b', { text: o(Aa, 2) }), pa(Ba)));
const Ja = Math.min(Aa, 1.2) / 1.2 * 100;
Ca.appendChild(na('div', { class: 'mcv-medidor' }, na('i', { style: 'left:' + Ja.toFixed(1) + '%' })));
Ca.appendChild(na('div', { class: 'mcv-esc mcv-regua' }, na('span', { text: '0', style: 'left:0' }), na('span', { text: '0,70', style: 'left:58.3%' }), na('span', { text: '1,00', style: 'left:83.3%' }), na('span', { text: '1,20', style: 'left:100%' })));
} else Ca.appendChild(na('p', { class: 'mcv-txt', text: 'Sem verificação para este critério.' }));
const Da = xa.razaoELS != null && (xa.razaoELU == null || xa.razaoELS > xa.razaoELU) && za !== 'elu';
const Ea = na('dl', { class: 'mcv-kv', style: 'margin-top:10px' });
const Fa = (Ja, Ka) => { if (Ka == null || Ka === '') return; Ea.appendChild(na('dt', { text: Ja })); Ea.appendChild(na('dd', { text: Ka })); };
if (za === 'els' || Da) {
const Ja = xa.servico.slice().sort((Ka, La) => i(La.razao, 0) - i(Ka.razao, 0))[0];
if (Ja) { Fa('Governa', 'Serviço — ' + (Ja.texto || Ja.tipo)); Fa('Valor', q(i(Ja.valor, 0)) + ' (limite ' + q(i(Ja.limite, 0)) + ')'); Fa('Situação', String(Ja.comb || '') + (wa.combPorId.get(String(Ja.comb)) ? ' — ' + wa.combPorId.get(String(Ja.comb)).descricao : '')); if (Ja.ref) Fa('Norma', Ja.ref); }
} else if (ya) {
const Ja = j(ya.verificacoes).find(Ka => Ka && Ka.nome === ya.governante);
Fa('Governa', ya.governante || '—');
if (Ja && Ja.item) Fa('Norma', Ja.item);
if (ya.pior) {
const Ka = wa.combPorId.get(String(ya.pior.comb));
Fa('Situação', String(ya.pior.comb || '') + (Ka && Ka.descricao ? ' — ' + Ka.descricao : '') + ' · ' + V(xa, i(ya.pior.x, 0), wa));
const La = [];
if (ya.pior.N != null) La.push('N = ' + p(i(ya.pior.N, 0)) + ' kN');
if (ya.pior.Mz != null) La.push('Mz = ' + p(i(ya.pior.Mz, 0)) + ' kN·m');
if (ya.pior.My != null && Math.abs(i(ya.pior.My, 0)) > 0.005) La.push('My = ' + p(i(ya.pior.My, 0)) + ' kN·m');
if (ya.pior.Vy != null) La.push('V = ' + p(Math.abs(i(ya.pior.Vy, 0))) + ' kN');
if (La.length) Fa('Esforços', La.join(' · '));
if (ya.pior.formula) Fa('Fórmula', ya.pior.formula);
}
}
Ca.appendChild(Ea);
ua.appendChild(Ca);
if (ya && ya.sugestao && !(ya.ok !== false && Aa != null && Aa <= 1)) ua.appendChild(na('div', { class: 'mcv-sec' }, na('p', { class: 'mcv-sug' }, na('b', { text: 'O que fazer' }), ya.sugestao)));
else if (Aa != null && Aa > 1) {
const Ja = Da || za === 'els' ? 'Deslocamento acima do limite: aumentar a rigidez (perfil com mais inércia, base engastada ou contraventamento) — a resistência já passa.' : 'Não passa: trocar por um perfil maior da família ou travar mais a barra.';
ua.appendChild(na('div', { class: 'mcv-sec' }, na('p', { class: 'mcv-sug' }, na('b', { text: 'O que fazer' }), Ja)));
}
const Ga = na('dl', { class: 'mcv-kv' }), Ha = (Ja, Ka) => { if (Ka) { Ga.appendChild(na('dt', { text: Ja })); Ga.appendChild(na('dd', { text: Ka })); } };
Ha('Perfil', (xa.secao.nome || '—') + (i(xa.secao.massa, 0) > 0 ? ' · ' + o(i(xa.secao.massa, 0), 1) + ' kg/m' : ''));
if (xa.aco) Ha('Aço', (xa.aco.id || '') + (xa.aco.fy ? ' · fy = ' + o(i(xa.aco.fy, 0), 0) + ' MPa' : ''));
if (xa.flambagem) Ha('Flambagem', 'Lx = ' + o(i(xa.flambagem.Lx, 0), 2) + ' m · Ly = ' + o(i(xa.flambagem.Ly, 0), 2) + ' m · Lz = ' + o(i(xa.flambagem.Lz, 0), 2) + ' m');
if (xa.maosFrancesas.length) Ha('Mãos-francesas', xa.maosFrancesas.map(Ja => o(i(Ja, 0), 2)).join('; ') + ' m');
ua.appendChild(na('div', { class: 'mcv-sec' }, Ga));
const Ia = na('div', { class: 'mcv-linhas' });
for (const Ja of j(ya && ya.verificacoes)) {
if (!k(Ja)) continue;
const Ka = i(Ja.razao, 0), La = A(Ka), Ma = ya.governante === Ja.nome;
Ia.appendChild(na('span', { class: 'n', text: Ja.nome, title: (Ja.item || '') + (Ja.solicitante != null ? ' · Sd = ' + p(i(Ja.solicitante, 0)) + ' ' + (Ja.unidade || '') + ' · Rd = ' + p(i(Ja.resistencia, 0)) + ' ' + (Ja.unidade || '') : ''), style: Ma ? 'color:var(--mcv-t1);font-weight:600' : '' }));
Ia.appendChild(na('span', { class: 'br' }, na('i', { style: 'width:' + Math.min(100, Ka / 1.2 * 100).toFixed(1) + '%;background:' + La.cor })));
Ia.appendChild(na('span', { class: 'v', text: o(Ka, 2) }));
}
for (const Ja of xa.servico) {
const Ka = i(Ja.razao, 0), La = A(Ka);
Ia.appendChild(na('span', { class: 'n', text: 'Serviço · ' + (Ja.tipo === 'pilarTopo' ? 'topo (H/300)' : Ja.tipo === 'viga' ? 'flecha (L/250)' : Ja.tipo), title: Ja.texto || '' }));
Ia.appendChild(na('span', { class: 'br' }, na('i', { style: 'width:' + Math.min(100, Ka / 1.2 * 100).toFixed(1) + '%;background:' + La.cor })));
Ia.appendChild(na('span', { class: 'v', text: o(Ka, 2) }));
}
if (Ia.childNodes.length) ua.appendChild(na('div', { class: 'mcv-sec' }, na('div', { class: 'mcv-h', text: 'Verificações', style: 'margin:0' }), Ia));
if (ya && j(ya.avisos).length) ua.appendChild(na('div', { class: 'mcv-sec' }, ...j(ya.avisos).map(Ja => na('p', { class: 'mcv-nota', text: String(Ja) }))));
this._cartaoLigacoes(ua, S[xa.papel]);
} else {
const xa = va.ref, ya = na('div', { class: 'mcv-sec' });
if (xa.tipo === 'contravento') {
const za = A(xa.razao);
if (xa.frouxa) ya.appendChild(na('div', { class: 'mcv-big' }, na('b', { text: 'frouxa' }), na('span', { class: 'mcv-txt', text: 'não tracionada em nenhuma combinação última' })));
else if (xa.razao != null) ya.appendChild(na('div', { class: 'mcv-big' }, na('b', { text: o(xa.razao, 2) }), pa(za)));
const Aa = na('dl', { class: 'mcv-kv' }), Ba = (Da, Ea) => { if (Ea) { Aa.appendChild(na('dt', { text: Da })); Aa.appendChild(na('dd', { text: Ea })); } };
Ba('Perfil', (xa.secao && xa.secao.nome) || wa.cv.perfil || '—');
if (!xa.frouxa) Ba('Tração', 'N = ' + p(xa.cvN || 0) + ' kN' + (xa.cvComb ? ' (' + xa.cvComb + ')' : ''));
if (wa.cv.NRd) Ba('Resistência', 'NRd = ' + p(wa.cv.NRd) + ' kN');
const Ca = wa.cv.verif && j(wa.cv.verif.verificacoes)[0];
if (Ca) Ba('Governa', (Ca.nome || 'Tração') + (Ca.item ? ' — ' + Ca.item : ''));
if (xa.nTracao != null) Ba('Combinações', xa.nTracao + (xa.nTracao === 1 ? ' tracionada' : ' tracionadas') + ' · ' + xa.nFrouxa + (xa.nFrouxa === 1 ? ' frouxa' : ' frouxas'));
ya.appendChild(Aa);
ya.appendChild(na('p', { class: 'mcv-nota', text: 'Barra só de tração: fica frouxa (sai do modelo) quando seria comprimida; no par em X trabalha a diagonal tracionada.' + (wa.cv.barra === xa.id ? ' É a mais solicitada do grupo.' : '') }));
ua.appendChild(ya);
this._cartaoLigacoes(ua, S.contravento);
return;
} else if (xa.sec) {
const za = xa.sec, Aa = this.est.apr.criterio, Ba = R(za, Aa), Ca = A(Ba);
if (Ba != null) {
ya.appendChild(na('div', { class: 'mcv-big' }, na('b', { text: o(Ba, 2) }), pa(Ca)));
ya.appendChild(na('div', { class: 'mcv-medidor' }, na('i', { style: 'left:' + (Math.min(Ba, 1.2) / 1.2 * 100).toFixed(1) + '%' })));
}
const Da = na('dl', { class: 'mcv-kv', style: 'margin-top:10px' }), Ea = (Ha, Ia) => { if (Ia) { Da.appendChild(na('dt', { text: Ha })); Da.appendChild(na('dd', { text: Ia })); } };
const Fa = j(za.verificacoes).find(Ha => k(Ha) && Ha.nome === za.governante);
Ea('Governa', za.governante || '—');
if (Fa && Fa.item) Ea('Norma', Fa.item);
if (za.combinacaoGovernante) Ea('Combinação', za.combinacaoGovernante);
if (k(za.esforcos)) {
const Ha = za.esforcos, Ia = [];
if (Ha.Mx != null) Ia.push('Mx = ' + p(i(Ha.Mx, 0)) + ' kN·m');
if (Ha.My != null) Ia.push('My = ' + p(i(Ha.My, 0)) + ' kN·m');
if (Ha.Vy != null) Ia.push('V = ' + p(i(Ha.Vy, 0)) + ' kN');
if (Ia.length) Ea('Esforços', Ia.join(' · '));
}
Ea('Perfil', za.perfil + (i(za.massa, 0) > 0 ? ' · ' + o(i(za.massa, 0), 2) + ' kg/m' : ''));
if (za.aco) Ea('Aço', (za.aco.id || '') + (za.aco.fy ? ' · fy = ' + o(i(za.aco.fy, 0), 0) + ' MPa' : ''));
if (i(za.vao, 0) > 0) Ea('Vão', o(i(za.vao, 0), 2) + ' m' + (za.linhas != null ? ' · ' + za.linhas + (xa.grupoSec === 'terca' ? ' linha(s) de correntes' : ' tirante(s)') + ' por vão' : ''));
ya.appendChild(Da);
ua.appendChild(ya);
if (Ba != null && Ba > 1) {
const Ha = j(za.alternativas).filter(k);
const Ia = za.sugestao || (Ha.length ? 'Alternativas do catálogo: ' + Ha.map(Ja => Ja.perfil + (Ja.linhas != null ? ' (' + Ja.linhas + (Ja.linhas === 1 ? ' linha)' : ' linhas)') : '')).join('; ') : 'Perfil maior ou mais linhas de correntes/tirantes.');
ua.appendChild(na('div', { class: 'mcv-sec' }, na('p', { class: 'mcv-sug' }, na('b', { text: 'O que fazer' }), Ia)));
}
const Ga = na('div', { class: 'mcv-linhas' });
for (const Ha of j(za.verificacoes)) {
if (!k(Ha)) continue;
const Ia = i(Ha.razao, 0), Ja = A(Ia), Ka = Ha.nome === za.governante;
Ga.appendChild(na('span', { class: 'n', text: Ha.nome, title: Ha.item || '', style: Ka ? 'color:var(--mcv-t1);font-weight:600' : '' }));
Ga.appendChild(na('span', { class: 'br' }, na('i', { style: 'width:' + Math.min(100, Ia / 1.2 * 100).toFixed(1) + '%;background:' + Ja.cor })));
Ga.appendChild(na('span', { class: 'v', text: o(Ia, 2) }));
}
if (Ga.childNodes.length) ua.appendChild(na('div', { class: 'mcv-sec' }, na('div', { class: 'mcv-h', text: 'Verificações do grupo (NBR 14762)', style: 'margin:0' }), Ga));
if (j(za.avisos).length) ua.appendChild(na('div', { class: 'mcv-sec' }, ...j(za.avisos).map(Ha => na('p', { class: 'mcv-nota', text: String(Ha) }))));
this._cartaoLigacoes(ua, xa.grupoSec === 'terca' ? S.terca : null);
return;
} else {
ya.appendChild(na('p', { class: 'mcv-txt', text: xa.tipo === 'escora' ? 'Entra no pórtico espacial só como escora (força axial, rótulas nas pontas). A terça/travessa é dimensionada à parte (NBR 14762).' : 'Barra do modelo sem verificação própria neste resultado.' }));
let za = 0, Aa = null;
for (const Ba of wa.combs) { if (Ba.tipo !== 'ELU') continue; const Ca = wa.AC[Ba.id].barras[xa.id]; if (!Ca || Ca.inativa) continue; for (const Da of j(Ca.estacoes)) if (k(Da) && Math.abs(i(Da.N, 0)) > Math.abs(za)) { za = i(Da.N, 0); Aa = Ba.id; } }
if (Aa) ya.appendChild(na('dl', { class: 'mcv-kv', style: 'margin-top:8px' }, na('dt', { text: 'N máx. (ELU)' }), na('dd', { text: p(za) + ' kN (' + Aa + ')' })));
}
ua.appendChild(ya);
}
}
_cartaoLigacoes(ua, va) {
const wa = this.D;
if (!wa.lig || !va || !va.length || this.est.apr.criterio === 'els') return;
const xa = j(wa.lig.lista).filter(za => k(za) && va.indexOf(za.id) >= 0);
if (!xa.length) return;
const ya = na('div', { class: 'mcv-sec' }, na('div', { class: 'mcv-h', text: 'Ligações', style: 'margin:0 0 4px' }));
for (const za of xa) {
const Aa = i(za.razao, 0), Ba = A(Aa);
ya.appendChild(na('div', { class: 'mcv-lei', style: 'margin-top:6px' }, oa(Ba), na('span', { class: 'n', text: za.nome || za.id }), na('span', { class: 'v', text: o(Aa, 2) }),
na('small', { text: (za.governante ? 'governa: ' + za.governante + '. ' : '') + (za.resumo || '') })));
if (za.sugestao) ya.appendChild(na('p', { class: 'mcv-nota', text: String(za.sugestao) }));
}
ua.appendChild(ya);
}
_cartaoDeformada(ua, va) {
const wa = this.D, xa = this.cena, ya = na('div', { class: 'mcv-sec' }), za = na('dl', { class: 'mcv-kv' });
const Aa = (Ea, Fa) => { if (Fa) { za.appendChild(na('dt', { text: Ea })); za.appendChild(na('dd', { text: Fa })); } };
const Ba = va.tipo === 'membro' ? va.ref.barras : [va.ref];
let Ca = 0, Da = 0;
for (const Ea of Ba) for (const Fa of (xa.amostras && xa.amostras.get(Ea.id)) || []) { const Ga = g(Fa.d); if (Ga > Ca) { Ca = Ga; Da = (Ea.x0 || 0) + Fa.s * Ea.L; } }
ya.appendChild(na('div', { class: 'mcv-big' }, na('b', { text: q(Ca) }), na('span', { class: 'mcv-txt', text: 'deslocamento máx. na barra' })));
if (va.tipo === 'membro') {
const Ea = va.ref; Aa('Onde', V(Ea, Da, wa));
const Fa = xa.leituras.pilares.find(Ga => Ga.M === Ea);
if (Fa) Aa('Topo × base', q(Fa.dh) + (Fa.dh > 1e-6 ? ' (H/' + Math.round((Ea.L || Ea.Lgeo) / Fa.dh) + ')' : '') + (xa.rara ? ' · limite H/300 = ' + q(Fa.lim) : ''));
if (Ea.papel === 'viga' && Ea.barras.length) {
const Ga = Ea.barras[0], Ha = Ea.barras[Ea.barras.length - 1], Ia = xa.amostras.get(Ga.id), Ja = xa.amostras.get(Ha.id);
if (Ia && Ja) {
const La = Ia[0].d, Ma = Ja[Ja.length - 1].d, Na = Ea.Lgeo, Oa = Ga.ey; let Pa = 0;
for (const Qa of Ea.barras) for (const Ra of xa.amostras.get(Qa.id)) { const Sa = (Qa.x0 || 0) + Ra.s * Qa.L, Ta = Sa / Na, Ua = b(Ra.d, c(La, d(b(Ma, La), Ta))); const Va = e(Ua, Oa); if (Math.abs(Va) > Math.abs(Pa)) Pa = Va; }
Aa('Flecha (corda)', q(Math.abs(Pa)) + ' — em relação à reta beiral–cumeeira');
}
const Ka = xa.leituras.cumeeiras.find(La => La.k === Ea.k);
if (Ka) Aa('Cumeeira', q(Math.abs(Ka.dv)) + ' em relação aos beirais' + (xa.rara ? ' · limite L/250 = ' + q(Ka.lim) : ''));
}
for (const Ga of Ea.servico) if (String(Ga.comb) === xa.comb) Aa(Ga.tipo === 'viga' ? 'Flecha no cálculo' : 'Topo no cálculo', q(i(Ga.valor, 0)) + ' · limite ' + q(i(Ga.limite, 0)) + (Ga.tipo === 'viga' ? ' (medida entre os nós do modelo)' : ''));
}
Aa('Combinação', xa.comb + ((wa.combPorId.get(xa.comb) || {}).descricao ? ' — ' + wa.combPorId.get(xa.comb).descricao : ''));
ya.appendChild(za);
ua.appendChild(ya);
}
_cartaoFlambagem(ua, va) {
const wa = this.cena, xa = na('div', { class: 'mcv-sec' }), ya = wa.partic.get(va.ref.chave) || 0;
xa.appendChild(na('div', { class: 'mcv-big' }, na('b', { text: o(ya, 2) }), na('span', { class: 'mcv-txt', text: 'amplitude relativa no modo' })));
xa.appendChild(na('p', { class: 'mcv-txt', text: ya > 0.6 ? 'Esta barra é protagonista do modo: travá-la ou enrijecê-la é o que mais sobe o λcr.' : ya > 0.25 ? 'Participa do modo, acompanhando as barras vizinhas.' : 'Quase parada neste modo.' }));
if (va.tipo === 'membro' && va.ref.flambagem) { const za = va.ref.flambagem; xa.appendChild(na('p', { class: 'mcv-nota', text: 'Comprimentos de flambagem no dimensionamento: Lx = ' + o(i(za.Lx, 0), 2) + ' m, Ly = ' + o(i(za.Ly, 0), 2) + ' m, Lz = ' + o(i(za.Lz, 0), 2) + ' m.' })); }
ua.appendChild(xa);
}
_cartaoEsforcos(ua, va) {
const wa = this.D, xa = wa.AC[this.est.esf.comb], ya = na('div', { class: 'mcv-sec' });
const za = va.tipo === 'membro' ? va.ref.barras : [va.ref];
const Aa = na('div', { class: 'mcv-linhas', style: 'grid-template-columns:auto 1fr auto' }), Ba = { N: 'kN', V: 'kN', M: 'kN·m', T: 'kN·m' }, Ca = { N: 'Normal', V: 'Cortante', M: 'Momento', T: 'Torção' };
for (const Da of ['N', 'V', 'M', 'T']) {
let Ea = null, Fa = null;
for (const Ga of za) { const Ha = xa && xa.barras[Ga.id]; if (!Ha || Ha.inativa) continue; const Ia = this._normalNoPlano(Ga); for (const Ja of j(Ha.estacoes)) { if (!k(Ja)) continue; const Ka = this._valorEsforco(Ja, Ga, Ia, Da), La = (Ga.x0 || 0) + i(Ja.x, 0); if (!Fa || Ka > Fa.v) Fa = { v:Ka, x:La }; if (!Ea || Ka < Ea.v) Ea = { v:Ka, x:La }; } }
if (!Fa) continue;
Aa.appendChild(na('span', { class: 'n', text: Ca[Da], style: Da === this.est.esf.esforco ? 'color:var(--mcv-t1);font-weight:600' : '' }));
Aa.appendChild(na('span', { class: 'n', text: 'mín. ' + p(Ea.v), style: 'text-align:right' }));
Aa.appendChild(na('span', { class: 'v', text: 'máx. ' + p(Fa.v) + ' ' + Ba[Da] }));
}
ya.appendChild(Aa);
ya.appendChild(na('p', { class: 'mcv-nota', text: 'Combinação ' + this.est.esf.comb + '. V e M no plano do pórtico (M positivo = lado de cima/de dentro tracionado).' }));
ua.appendChild(ya);
}
_textoDica(ua) {
const va = this._alvo(ua); if (!va) return null;
const wa = va.tipo === 'membro' ? va.ref.id + ' · ' + (K[va.ref.papel] || '') : va.ref.id + ' · ' + M(va.ref);
const xa = this.est.modo, ya = this.cena;
if (xa === 'aproveitamento') {
const za = va.tipo === 'barra' ? va.ref : null, Aa = this.est.apr.criterio;
if (za && za.tipo === 'contravento' && za.frouxa) return [wa, (za.secao && za.secao.nome) || '', 'frouxa'];
const Ba = va.tipo === 'membro' ? P(va.ref, Aa) : za.sec ? R(za.sec, Aa) : za.razao;
const Ca = va.tipo === 'membro' ? (va.ref.secao.nome || '') : za.sec ? za.sec.perfil : ((za.secao && za.secao.nome) || '');
return [wa, Ca, Ba != null ? o(Ba, 2) : 'à parte'];
}
if (xa === 'deformada' && ya.amostras) {
const za = va.tipo === 'membro' ? va.ref.barras : [va.ref]; let Aa = 0;
for (const Ba of za) for (const Ca of ya.amostras.get(Ba.id) || []) Aa = Math.max(Aa, g(Ca.d));
return [wa, '', q(Aa)];
}
if (xa === 'flambagem' && ya.partic) return [wa, 'amplitude', o(ya.partic.get(ua) || 0, 2)];
if (xa === 'esforcos' && ya.dados) {
let za = null; for (const Aa of ya.dados) if (Aa.B.chave === ua) for (const Ba of Aa.pts) if (!za || Math.abs(Ba.v) > Math.abs(za)) za = Ba.v;
return [wa, ya.qual + ' máx.', za != null ? p(ya.qual === 'N' || ya.qual === 'T' ? za : Math.abs(za)) + ' ' + ya.unid : '—'];
}
return [wa, '', ''];
}
_caixaVisivel() {
const ua = this.cena, va = new THREE.Box3(), wa = new THREE.Vector3();
const xa = this.est.modo === 'flambagem' ? [this.est.fla.amp || 0, -(this.est.fla.amp || 0)] : [this.U.escala.value];
if (ua && ua.alvos && ua.alvos.length) for (const ya of ua.alvos) ya.pts.forEach((za, Aa) => {
const Ba = ya.des && ya.des[Aa] ? ya.des[Aa] : null;
for (const Ca of xa) { wa.set(za[0] + (Ba ? Ba[0] * Ca : 0), za[1] + (Ba ? Ba[1] * Ca : 0), za[2] + (Ba ? Ba[2] * Ca : 0)); va.expandByPoint(wa); }
});
if (va.isEmpty()) { const ya = this.D; va.set(new THREE.Vector3(...ya.mn), new THREE.Vector3(...ya.mx)); }
if (ua && ua.caixaExtra) for (const ya of ua.caixaExtra) va.expandByPoint(new THREE.Vector3(ya[0], ya[1], ya[2]));
return va;
}
_regiaoLivre(ua, va, wa) {
if (wa) return { x0: 0.04 * ua, x1: 0.96 * ua, y0: 0.115 * va, y1: 0.875 * va };
const xa = this.op.barra !== false, ya = ua > 900;
return { x0: 22, x1: ua - (ya ? 348 : 22), y0: xa ? 116 : 22, y1: va - (ya ? 30 : 96) };
}
_aplicarCentro(ua, va, wa) {
const xa = this._regiaoLivre(ua, va, wa), ya = (xa.x0 + xa.x1) / 2, za = (xa.y0 + xa.y1) / 2;
this.camera.setViewOffset(ua, va, ua / 2 - ya, va / 2 - za, ua, va);
this.camera.updateProjectionMatrix();
}
_calcEnquadramento(ua, va, wa, xa, ya, za) {
va = va.clone().normalize();
const Aa = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), va);
if (Aa.lengthSq() < 1e-10) Aa.set(1, 0, 0); Aa.normalize();
const Ba = new THREE.Vector3().crossVectors(va, Aa).normalize(), Ca = ua.getCenter(new THREE.Vector3());
const Da = []; for (let Oa = 0; Oa < 8; Oa++) Da.push(new THREE.Vector3(Oa & 1 ? ua.max.x : ua.min.x, Oa & 2 ? ua.max.y : ua.min.y, Oa & 4 ? ua.max.z : ua.min.z));
const Ea = Math.tan(THREE.MathUtils.degToRad(wa) / 2), Fa = Ea * xa / ya, Ga = this._regiaoLivre(xa, ya, za), Ha = new THREE.Vector3();
const Ia = (Ga.x1 - Ga.x0) / 2, Ja = (Ga.y1 - Ga.y0) / 2;
const Ka = (Oa, Pa) => {
const Qa = Oa.clone().addScaledVector(va, Pa); let Ra = 1e9, Sa = -1e9, Ta = 1e9, Ua = -1e9;
for (const Va of Da) {
Ha.copy(Va).sub(Qa); const Wa = -Ha.dot(va); if (Wa <= 0.05) return null;
const Xa = (Ha.dot(Aa) / Wa) / Fa * xa / 2, Ya = -(Ha.dot(Ba) / Wa) / Ea * ya / 2;
if (Xa < Ra) Ra = Xa; if (Xa > Sa) Sa = Xa; if (Ya < Ta) Ta = Ya; if (Ya > Ua) Ua = Ya;
}
return { x0:Ra, x1:Sa, y0:Ta, y1:Ua };
};
const La = Oa => {
let Pa = 0.05, Qa = Math.max(10, this.D.diag * 60);
for (let Ra = 0; Ra < 48; Ra++) { const Sa = (Pa + Qa) / 2, Ta = Ka(Oa, Sa); if (Ta && Ta.x0 >= -Ia && Ta.x1 <= Ia && Ta.y0 >= -Ja && Ta.y1 <= Ja) Qa = Sa; else Pa = Sa; }
return Qa;
};
const Ma = Ca.clone(); let Na = La(Ma);
for (let Oa = 0; Oa < 6; Oa++) {
const Pa = Ka(Ma, Na); if (!Pa) break;
const Qa = (Pa.x0 + Pa.x1) / 2, Ra = (Pa.y0 + Pa.y1) / 2;
if (Math.abs(Qa) < 1.5 && Math.abs(Ra) < 1.5) break;
const Sa = 2 * Na * Ea / ya;
Ma.addScaledVector(Aa, Qa * Sa * 0.7).addScaledVector(Ba, -Ra * Sa * 0.7);
Na = La(Ma);
}
return { pos: Ma.clone().addScaledVector(va, Na), alvo:Ma };
}
enquadrar(ua) {
if (!this.camera) return;
if (this.est.modo === 'esforcos') { this._cameraPortico(!ua); return; }
const va = this.camera.position.clone().sub(this.controls.target).normalize();
const wa = this._calcEnquadramento(this._caixaVisivel(), va, F, this.W, this.H);
this._voar(wa.pos, wa.alvo, ua, F);
}
vista(ua, va) {
if (!this.camera) return;
const wa = String(ua || '3d').toLowerCase();
if (this.est.modo === 'esforcos' && wa === 'frente') { this._cameraPortico(!va); return; }
const xa = new THREE.Vector3(...(H[wa] || H['3d'])).normalize();
const ya = this._calcEnquadramento(this._caixaVisivel(), xa, F, this.W, this.H);
this._voar(ya.pos, ya.alvo, va, F);
}
_caixaPortico() {
const ua = this.D.porticos.find(xa => xa.k === this.est.esf.k); if (!ua) return null;
const va = new THREE.Box3();
for (const xa of ua.barras) { va.expandByPoint(new THREE.Vector3(...xa.p0)); va.expandByPoint(new THREE.Vector3(...xa.p1)); }
if (this.cena && this.cena.caixaDiag && !this.cena.caixaDiag.isEmpty()) va.union(this.cena.caixaDiag);
const wa = i(this.D.layout.vao, 10);
va.min.x -= 0.06 * wa; va.max.x += 0.06 * wa; va.max.y += 0.05 * wa; va.min.y -= 0.09 * wa;
return va;
}
_cameraPortico(ua) {
const va = this._caixaPortico(); if (!va) return;
const wa = this._calcEnquadramento(va, new THREE.Vector3(0, 0.0, 1), G, this.W, this.H);
this._voar(wa.pos, wa.alvo, !ua, G);
}
_voar(ua, va, wa, xa) {
const ya = xa || this.camera.fov;
this.camera.up.set(0, 1, 0);
if (wa) {
this.camera.position.copy(ua); this.controls.target.copy(va);
if (ya !== this.camera.fov) { this.camera.fov = ya; this.camera.updateProjectionMatrix(); }
this.controls.update(); this.voo = null; this.sujo = true; return;
}
this.voo = { p0: this.camera.position.clone(), t0: this.controls.target.clone(), p1: ua.clone(), t1: va.clone(), f0: this.camera.fov, f1:ya, ini: performance.now(), dur: 600 };
}
_zoomRoda(ua) {
ua.preventDefault();
if (!this.camera) return;
const va = this.canvas.getBoundingClientRect(), wa = ((ua.clientX - va.left) / va.width) * 2 - 1, xa = -((ua.clientY - va.top) / va.height) * 2 + 1;
const ya = new THREE.Raycaster(); ya.setFromCamera(new THREE.Vector2(wa, xa), this.camera);
const za = new THREE.Vector3(); this.camera.getWorldDirection(za);
const Aa = new THREE.Plane().setFromNormalAndCoplanarPoint(za, this.controls.target), Ba = new THREE.Vector3();
if (!ya.ray.intersectPlane(Aa, Ba)) Ba.copy(this.controls.target);
const Ca = ua.deltaMode === 1 ? ua.deltaY * 33 : ua.deltaMode === 2 ? ua.deltaY * 400 : ua.deltaY;
let Da = Math.exp(l(Ca, -300, 300) * 0.0013);
const Ea = this.camera.position.distanceTo(this.controls.target), Fa = 0.4, Ga = this.D.diag * 12;
if (Ea * Da < Fa) Da = Fa / Ea; if (Ea * Da > Ga) Da = Ga / Ea;
this.camera.position.sub(Ba).multiplyScalar(Da).add(Ba);
this.controls.target.sub(Ba).multiplyScalar(Da).add(Ba);
this.voo = null; this.sujo = true;
}
_ligarEventos() {
const ua = this.canvas;
this._ev = [];
const va = (wa, xa, ya, za) => { wa.addEventListener(xa, ya, za); this._ev.push([wa, xa, ya, za]); };
va(ua, 'wheel', wa => { wa.stopImmediatePropagation(); this._zoomRoda(wa); }, { passive: false, capture: true });
va(ua, 'pointerdown', wa => { this._pd = { x: wa.clientX, y: wa.clientY, t: performance.now() }; this.voo = null; });
va(ua, 'pointermove', wa => { this._ultimoMouse = wa; if (wa.buttons) { this._esconderDica(); return; } if (!this._rafHover) this._rafHover = requestAnimationFrame(() => { this._rafHover = 0; this._hover(this._ultimoMouse); }); });
va(ua, 'pointerleave', () => { this._definirHover(-1); this._esconderDica(); });
va(ua, 'pointerup', wa => {
const xa = this._pd; this._pd = null;
if (!xa || Math.hypot(wa.clientX - xa.x, wa.clientY - xa.y) > 5 || performance.now() - xa.t > 600) return;
const ya = this._escolher(wa);
if (ya < 0) { this.selecionar(null); return; }
const za = this._alvo(ya);
this.selecionar(za.ref.id, { toggle: true });
});
va(ua, 'dblclick', wa => { const xa = this._escolher(wa); if (xa >= 0) this.selecionar(this._alvo(xa).ref.id, { enquadrar: true }); });
va(this.raiz, 'keydown', wa => {
if (wa.target && /^(INPUT|SELECT|TEXTAREA)$/.test(wa.target.tagName)) return;
const xa = wa.key;
if (xa === 'Escape') { this.selecionar(null); return; }
if (xa === 'f' || xa === 'F') { this.enquadrar(); wa.preventDefault(); return; }
const ya = I.find(za => za.tecla === xa); if (ya) { this.modo(ya.id); wa.preventDefault(); return; }
if (xa === ' ' && this.est.modo === 'flambagem') { this.animar(!this.est.fla.animar); wa.preventDefault(); }
if (this.est.modo === 'esforcos' && (xa === 'ArrowRight' || xa === 'ArrowLeft')) {
const za = this.D.porticos.map(Ba => Ba.k), Aa = za.indexOf(this.est.esf.k); this.portico(za[(Aa + (xa === 'ArrowRight' ? 1 : -1) + za.length) % za.length]); wa.preventDefault();
}
});
va(this.controls, 'change', () => { this.sujo = true; });
if (typeof MutationObserver !== 'undefined' && (!this.op.tema || this.op.tema === 'auto')) {
this.mo = new MutationObserver(() => { const wa = E(); if (wa !== this.temaNome) this._aplicarTema(wa); });
this.mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });
}
}
_hover(ua) {
if (!ua || !this.cena) return;
const va = this._escolher(ua);
this._definirHover(va);
if (va < 0) { this._esconderDica(); return; }
const wa = this._textoDica(va); if (!wa) { this._esconderDica(); return; }
const xa = this.dica; xa.textContent = '';
xa.appendChild(document.createTextNode(wa[0] + (wa[1] ? ' · ' + wa[1] : '') + (wa[2] ? '  ' : '')));
if (wa[2]) xa.appendChild(na('b', { text: wa[2] }));
xa.hidden = false;
const ya = this.raiz.getBoundingClientRect(), za = ua.clientX - ya.left, Aa = ua.clientY - ya.top;
const Ba = xa.offsetWidth, Ca = xa.offsetHeight;
xa.style.transform = 'translate(' + Math.round(Math.min(za + 14, this.W - Ba - 6)) + 'px,' + Math.round(Aa + 18 + Ca > this.H ? Aa - Ca - 10 : Aa + 18) + 'px)';
}
_esconderDica() { if (this.dica) this.dica.hidden = true; }
_definirHover(ua) {
if (ua === this.hoverChave) return;
this.hoverChave = ua; this.U.hover.value = ua; this.canvas.classList.toggle('mcv-sobre', ua >= 0); this.sujo = true;
}
_planificarAlvos(ua) {
if (ua._plano) return ua._plano;
let va = 0; for (const Aa of ua.alvos) va += Aa.pts.length;
const wa = new Float32Array(va * 3), xa = new Float32Array(va * 3), ya = [];
let za = 0;
for (const Aa of ua.alvos) {
const Ba = za;
Aa.pts.forEach((Ca, Da) => { wa[za * 3] = Ca[0]; wa[za * 3 + 1] = Ca[1]; wa[za * 3 + 2] = Ca[2]; const Ea = Aa.des && Aa.des[Da]; if (Ea) { xa[za * 3] = Ea[0]; xa[za * 3 + 1] = Ea[1]; xa[za * 3 + 2] = Ea[2]; } za++; });
ya.push(Aa.chave, Ba, Aa.pts.length);
}
return (ua._plano = { n:va, xyz:wa, des:xa, seg: Int32Array.from(ya), tela: new Float32Array(va * 3), chaveProj: '' });
}
_escolher(ua) {
if (!this.cena || !this.cena.alvos || !this.cena.alvos.length) return -1;
const va = this.canvas.getBoundingClientRect(), wa = ua.clientX - va.left, xa = ua.clientY - va.top, ya = va.width, za = va.height;
const Aa = this._planificarAlvos(this.cena), Ba = this.camera, Ca = this.U.escala.value;
Ba.updateMatrixWorld();
const Da = new THREE.Matrix4().multiplyMatrices(Ba.projectionMatrix, Ba.matrixWorldInverse).elements;
const Ea = Da.join(',') + '|' + Ca + '|' + ya + 'x' + za;
const Fa = Aa.tela;
if (Aa.chaveProj !== Ea) {
Aa.chaveProj = Ea;
const La = Aa.xyz, Ma = Aa.des;
for (let Na = 0; Na < Aa.n; Na++) {
const Oa = La[Na * 3] + Ma[Na * 3] * Ca, Pa = La[Na * 3 + 1] + Ma[Na * 3 + 1] * Ca, Qa = La[Na * 3 + 2] + Ma[Na * 3 + 2] * Ca;
const Ra = Da[3] * Oa + Da[7] * Pa + Da[11] * Qa + Da[15];
if (Ra <= Ba.near) { Fa[Na * 3 + 2] = -1; continue; }
Fa[Na * 3] = ((Da[0] * Oa + Da[4] * Pa + Da[8] * Qa + Da[12]) / Ra + 1) / 2 * ya;
Fa[Na * 3 + 1] = (1 - (Da[1] * Oa + Da[5] * Pa + Da[9] * Qa + Da[13]) / Ra) / 2 * za;
Fa[Na * 3 + 2] = Ra;
}
}
const Ga = 7, Ha = Aa.seg;
let Ia = -1, Ja = 1e9, Ka = 1e9;
for (let La = 0; La < Ha.length; La += 3) {
const Ma = Ha[La], Na = Ha[La + 1], Oa = Ha[La + 2];
for (let Pa = Na; Pa < Na + Oa - 1; Pa++) {
const Qa = Fa[Pa * 3 + 2], Ra = Fa[Pa * 3 + 5]; if (Qa < 0 || Ra < 0) continue;
const Sa = Fa[Pa * 3], Ta = Fa[Pa * 3 + 1], Ua = Fa[Pa * 3 + 3] - Sa, Va = Fa[Pa * 3 + 4] - Ta;
if ((wa < Math.min(Sa, Sa + Ua) - Ga) || (wa > Math.max(Sa, Sa + Ua) + Ga) || (xa < Math.min(Ta, Ta + Va) - Ga) || (xa > Math.max(Ta, Ta + Va) + Ga)) continue;
const Wa = Ua * Ua + Va * Va;
let Xa = Wa > 0 ? ((wa - Sa) * Ua + (xa - Ta) * Va) / Wa : 0; Xa = Xa < 0 ? 0 : Xa > 1 ? 1 : Xa;
const Ya = Math.hypot(Sa + Ua * Xa - wa, Ta + Va * Xa - xa), Za = Qa + (Ra - Qa) * Xa;
if (Ya <= Ga && (Ya < Ja - 2.5 || (Math.abs(Ya - Ja) <= 2.5 && Za < Ka))) { Ja = Ya; Ka = Za; Ia = Ma; }
}
}
return Ia;
}
_laco(ua) {
if (this.destruida) return;
this.raf = requestAnimationFrame(this._laco);
if (document.hidden) return;
if (this.voo) {
const va = this.voo, wa = l((performance.now() - va.ini) / va.dur, 0, 1), xa = wa < 0.5 ? 4 * wa * wa * wa : 1 - Math.pow(-2 * wa + 2, 3) / 2;
this.camera.position.lerpVectors(va.p0, va.p1, xa); this.controls.target.lerpVectors(va.t0, va.t1, xa);
if (va.f1 !== va.f0) { this.camera.fov = va.f0 + (va.f1 - va.f0) * xa; this.camera.updateProjectionMatrix(); }
if (wa >= 1) this.voo = null;
this.sujo = true;
}
if (this.controls && this.controls.update()) this.sujo = true;
if (this.est.modo === 'flambagem' && this.est.fla.animar && this.cena && !this.cena.vazio) {
const va = ((performance.now() - this.t0) / 1700) * Math.PI * 2;
this.U.escala.value = (this.est.fla.amp || 0) * Math.sin(va);
this.sujo = true;
}
if (!this.sujo) return;
this.sujo = false;
this._render();
}
_render() {
if (!this.renderer || this.W < 2 || this.H < 2) return;
this.renderer.render(this.scene, this.camera);
if (this.rotulos) this.rotulos.atualizar(this.camera, this.W, this.H, this.U.escala.value);
this._gizmo();
}
_gizmo() {
if (!this.giz) return;
const ua = this.camera.quaternion.clone().invert(), va = 32, wa = 20;
const xa = [['X', [1, 0, 0], '#d9534f'], ['Y', [0, 1, 0], '#2e9e5b'], ['Z', [0, 0, 1], '#3b7ddd']].map(([za, Aa, Ba]) => { const Ca = new THREE.Vector3(...Aa).applyQuaternion(ua); return { n:za, x: Ca.x, y: Ca.y, z: Ca.z, cor:Ba }; }).sort((za, Aa) => za.z - Aa.z);
let ya = '<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="' + (this.temaNome === 'claro' ? 'rgba(255,255,255,.55)' : 'rgba(20,36,51,.6)') + '"/>';
for (const za of xa) {
const Aa = va + za.x * wa, Ba = va - za.y * wa, Ca = za.z < -0.2 ? 0.45 : 1;
ya += '<line x1="32" y1="32" x2="' + Aa.toFixed(1) + '" y2="' + Ba.toFixed(1) + '" stroke="' + za.cor + '" stroke-width="2" stroke-linecap="round" opacity="' + Ca + '"/>';
ya += '<text x="' + (va + za.x * (wa + 7)).toFixed(1) + '" y="' + (va - za.y * (wa + 7) + 3.5).toFixed(1) + '" font-size="10" font-weight="600" text-anchor="middle" fill="' + za.cor + '" opacity="' + Ca + '" font-family="system-ui,sans-serif">' + za.n + '</text>';
}
this.giz.innerHTML = ya + '</svg>';
}
_baixarFoto() {
try {
const ua = this.foto(1920, 1200), va = document.createElement('a');
va.href = ua; va.download = 'estrutura-' + this.est.modo + '.png'; document.body.appendChild(va); va.click(); va.remove();
} catch (ua) { console.error('[MetalCalcVista] foto', ua); }
}
foto(ua, va, wa) {
if (!this.renderer) return null;
wa = wa || {};
const xa = Math.max(64, Math.round(ua || 1600)), ya = Math.max(64, Math.round(va || 1000));
const za = this.temaNome, Aa = wa.tema || 'claro';
if (Aa !== za) this._trocarTemaFoto(Aa);
const Ba = D[this.temaNome];
const Ca = this.W, Da = this.H, Ea = this.U.hover.value, Fa = this.U.escala.value, Ga = this.U.sel.value;
if (this.est.modo === 'flambagem') this.U.escala.value = this.est.fla.amp || 0;
this.U.hover.value = -1; this.U.sel.value = -1;
if (this.halo) this.halo.visible = false;
this.renderer.setPixelRatio(1); this.renderer.setSize(xa, ya, false);
this.camera.aspect = xa / ya; this.U.res.value.set(xa, ya); this._aplicarCentro(xa, ya, true);
const Ha = this.camera.position.clone(), Ia = this.controls.target.clone(), Ja = this.camera.fov;
if (wa.enquadrar !== false) {
const Pa = this.est.modo === 'esforcos', Qa = Pa ? G : Ja;
const Ra = Pa ? this._caixaPortico() : this._caixaVisivel();
if (Ra) {
const Sa = this._calcEnquadramento(Ra, Pa ? new THREE.Vector3(0, 0, 1) : Ha.clone().sub(Ia), Qa, xa, ya, true);
this.camera.fov = Qa; this.camera.updateProjectionMatrix();
this.camera.position.copy(Sa.pos); this.camera.lookAt(Sa.alvo);
}
}
this.camera.updateMatrixWorld();
this.renderer.render(this.scene, this.camera);
const Ka = document.createElement('canvas'); Ka.width = xa; Ka.height = ya;
const La = Ka.getContext('2d');
const Ma = La.createLinearGradient(0, 0, 0, ya); Ma.addColorStop(0, Ba.fundo[0]); Ma.addColorStop(1, Ba.fundo[1]);
La.fillStyle = Ma; La.fillRect(0, 0, xa, ya);
La.drawImage(this.renderer.domElement, 0, 0, xa, ya);
const Na = Math.max(1, Math.min(xa, ya) / 820);
this._fotoRotulos(La, xa, ya, Na);
this._fotoMoldura(La, xa, ya, Na);
const Oa = Ka.toDataURL('image/png');
this.camera.position.copy(Ha); this.controls.target.copy(Ia); this.camera.lookAt(Ia); this.camera.fov = Ja;
this.renderer.setPixelRatio(this.dpr); this.renderer.setSize(Ca, Da, false);
this.camera.aspect = Ca / Da; this.U.res.value.set(Ca, Da); this._aplicarCentro(Ca, Da);
this.U.hover.value = Ea; this.U.escala.value = Fa; this.U.sel.value = Ga;
if (this.halo) this.halo.visible = true;
if (Aa !== za) this._trocarTemaFoto(za);
this.sujo = true;
this._render();
return Oa;
}
_trocarTemaFoto(ua) {
this.temaNome = ua;
const va = D[ua], wa = v(va.fundo[1]);
this.U.fundo.value.r = wa[0]; this.U.fundo.value.g = wa[1]; this.U.fundo.value.b = wa[2];
this.hemi.color.copy(w(va.ceu)); this.hemi.groundColor.copy(w(va.chao)); this.hemi.intensity = va.luzHemi;
this.sol.intensity = va.luzSol; this.fill.intensity = va.luzFill; this.chao.material.opacity = va.sombra;
if (this.contato) this.contato.material.opacity = va.contato;
this._montarGrade();
if (this.cena && this.cena.grupo.parent) this.scene.remove(this.cena.grupo);
const xa = this._construirCena(); this.cena = xa; this.scene.add(xa.grupo);
const ya = xa.grupo.getObjectByName('fantasma'); if (ya) ya.visible = this.est.def.indeformada;
this._fotoItens = null;
}
_fonte() { try { return getComputedStyle(this.raiz).fontFamily || 'system-ui, sans-serif'; } catch (ua) { return 'system-ui, sans-serif'; } }
_fotoRotulos(ua, va, wa, xa) {
const ya = D[this.temaNome], za = this._fonte();
const Aa = [];
if (this.est.modo !== 'esforcos') for (const Ha of this.bolhas || []) Aa.push({ pos: Ha.pos, texto: Ha.texto, classe: 'eixo', ancora: 'centro', prioridade: 5, grupo: Ha.grupo });
for (const Ha of this.cena.rotulos || []) Aa.push(Ha);
const Ba = new ja(null);
Ba.itens = Aa.map(Ha => Object.assign({}, Ha)).sort((Ha, Ia) => (Ia.prioridade || 0) - (Ha.prioridade || 0));
const Ca = 11.5 * xa, Da = 10.5 * xa, Ea = 6 * xa;
const Fa = Ha => {
if (Ha._m) return Ha._m;
if (Ha.classe === 'eixo') return (Ha._m = { w: 22 * xa, h: 22 * xa });
ua.font = '600 ' + Ca + 'px ' + za; let Ia = ua.measureText(Ha.texto).width;
if (Ha.sub) { ua.font = '400 ' + Da + 'px ' + za; Ia += 5 * xa + ua.measureText(Ha.sub).width; }
if (Ha.cor) Ia += 13 * xa;
return (Ha._m = { w: Ia + 2 * Ea, h: 19 * xa });
};
const Ga = Ba.layout(this.camera, va, wa, this.U.escala.value, Fa);
for (const Ha of Ga) {
const Ia = Fa(Ha), Ja = Ha.x, Ka = Ha.y;
if (Ha.classe === 'eixo') {
ua.beginPath(); ua.arc(Ja + Ia.w / 2, Ka + Ia.h / 2, Ia.w / 2 - 0.6 * xa, 0, Math.PI * 2);
ua.fillStyle = ya.painel; ua.fill(); ua.lineWidth = 1.2 * xa; ua.strokeStyle = ya.tinta3; ua.stroke();
ua.fillStyle = ya.tinta2; ua.font = '600 ' + (11 * xa) + 'px ' + za; ua.textAlign = 'center'; ua.textBaseline = 'middle';
ua.fillText(Ha.texto, Ja + Ia.w / 2, Ka + Ia.h / 2 + 0.5 * xa); ua.textAlign = 'left';
continue;
}
ua.fillStyle = ya.painel; ua.strokeStyle = Ha.classe === 'forte' ? ya.tinta : 'rgba(15,39,64,.18)'; ua.lineWidth = 1 * xa;
sa(ua, Ja, Ka, Ia.w, Ia.h, 5 * xa); ua.fill(); ua.stroke();
let La = Ja + Ea; const Ma = Ka + Ia.h / 2;
if (Ha.cor) { ua.beginPath(); ua.arc(La + 4 * xa, Ma, 4 * xa, 0, Math.PI * 2); ua.fillStyle = Ha.cor; ua.fill(); La += 13 * xa; }
ua.textBaseline = 'middle'; ua.fillStyle = ya.tinta; ua.font = '600 ' + Ca + 'px ' + za; ua.fillText(Ha.texto, La, Ma + 0.5 * xa);
if (Ha.sub) { La += ua.measureText(Ha.texto).width + 5 * xa; ua.fillStyle = ya.tinta2; ua.font = '400 ' + Da + 'px ' + za; ua.fillText(Ha.sub, La, Ma + 0.5 * xa); }
}
}
_fotoMoldura(ua, va, wa, xa) {
const ya = D[this.temaNome], za = this._fonte(), Aa = this.D, Ba = this.est.modo, Ca = this.cena;
let Da = '', Ea = '';
if (Ba === 'aproveitamento') { Da = 'Aproveitamento das barras'; Ea = this.est.apr.criterio === 'els' ? 'Serviço: deslocamento ÷ limite (NBR 8800, Anexo C)' : this.est.apr.criterio === 'elu' ? 'Estados-limite últimos: solicitante ÷ resistente' : 'Solicitante ÷ resistente — o que governa entre ELU e ELS'; }
else if (Ba === 'deformada') { const Na = Aa.combPorId.get(Ca.comb) || {}; Da = 'Deformada · ' + Ca.comb; Ea = (Na.tipo === 'caso' ? Na.nome : Aa.ventoNomes.has(String(Na.descricao)) ? Na.descricao + ' (' + Aa.ventoNomes.get(String(Na.descricao)) + ')' : (Na.descricao || '')) + ' · deslocamentos ampliados ' + r(this.est.def.fator) + '× · máximo ' + q(Ca.leituras.umax); }
else if (Ba === 'flambagem') { const Na = Aa.combPorId.get(Ca.ent.combinacao) || {}; Da = 'Flambagem global · modo ' + (Ca.mi + 1) + ' · ' + (Ca.mi === 0 ? 'λcr' : 'λ' + (Ca.mi + 1)) + ' = ' + o(Ca.md.lambda, 2); Ea = Ca.md.lambda > 0 ? 'A combinação ' + Ca.ent.combinacao + (Na.descricao ? ' (' + Na.descricao + ')' : '') + ' teria de ser multiplicada por ' + o(Ca.md.lambda, 2) + ' para a estrutura flambar' : 'Modo com λ negativo (cargas invertidas)'; }
else if (Ba === 'vento' && Ca.vc) { Da = 'Vento · ' + Ca.vc.idW + ' — ' + Ca.vc.nome; Ea = 'Pressão líquida por zona, p = (Cpe − Cpi)·q, com q = ' + o(Ca.vc.q != null ? Ca.vc.q : 0, 2) + ' kN/m² · NBR 6123'; }
else if (Ba === 'esforcos') { const Na = Aa.combPorId.get(this.est.esf.comb) || {}; Da = (Ca.legenda ? Ca.legenda.titulo : 'Esforços') + ' · pórtico ' + (this.est.esf.k + 1); Ea = this.est.esf.comb + (Na.descricao ? ' — ' + Na.descricao : '') + ' · valores de cálculo'; }
const Fa = 24 * xa, Ga = 22 * xa;
ua.textBaseline = 'alphabetic'; ua.fillStyle = ya.tinta; ua.font = '600 ' + (19 * xa) + 'px ' + za; ua.fillText(Da, Fa, Ga + 16 * xa);
ua.fillStyle = ya.tinta2; ua.font = '400 ' + (13 * xa) + 'px ' + za; ua.fillText(Ea, Fa, Ga + 36 * xa);
if (Aa.aprovado != null && Ba === 'aproveitamento') {
const Na = Aa.aprovado === true, Oa = Na && Aa.incompleto, Pa = Oa ? 'Incompleto — não verificado: ' + Aa.nNaoVerif : (Na ? 'Aprovado' : 'Não aprovado — ' + Aa.falhas + (Aa.falhas === 1 ? ' limite excedido' : ' limites excedidos'));
ua.font = '600 ' + (13 * xa) + 'px ' + za; const Qa = ua.measureText(Pa).width + 34 * xa, Ra = va - 24 * xa - Qa, Sa = Ga;
ua.fillStyle = ya.painel; ua.strokeStyle = 'rgba(15,39,64,.16)'; ua.lineWidth = xa; sa(ua, Ra, Sa, Qa, 28 * xa, 7 * xa); ua.fill(); ua.stroke();
ua.beginPath(); ua.arc(Ra + 15 * xa, Sa + 14 * xa, 7 * xa, 0, Math.PI * 2); ua.fillStyle = Oa ? z[2].cor : (Na ? z[0].cor : z[3].cor); ua.fill();
ua.fillStyle = '#fff'; ua.font = '700 ' + (9.5 * xa) + 'px ' + za; ua.textAlign = 'center'; ua.textBaseline = 'middle'; ua.fillText(Oa ? '!' : (Na ? '✓' : '✕'), Ra + 15 * xa, Sa + 14.5 * xa);
ua.textAlign = 'left'; ua.fillStyle = ya.tinta; ua.font = '600 ' + (13 * xa) + 'px ' + za; ua.fillText(Pa, Ra + 27 * xa, Sa + 14.5 * xa);
}
const Ha = Ca.legenda; if (!Ha) return;
const Ia = [];
if (Ha.tipo === 'status') { z.forEach((Na, Oa) => Ia.push({ cor: Na.cor, txt: Na.faixa + ' · ' + Na.nome, n: String(Ha.contagens[Oa] || 0) })); if (Ha.secundarias && !Ha.secComVerif) Ia.push({ cor: ya.secundaria, txt: 'Terças/travessas (à parte)', n: String(Ha.secundarias) }); }
else if (Ha.tipo === 'esforco') { if (Ha.desprezivel) Ia.push({ txt: 'Desprezível neste pórtico' }); else if (Ha.qual === 'N') { Ia.push({ cor: ya.tracao, txt: 'tração (+)' }); Ia.push({ cor: ya.compressao, txt: 'compressão (' + n + ')' }); } else Ia.push({ cor: ya.diagrama, txt: Ha.qual === 'M' ? 'desenhado do lado tracionado' : Ha.qual === 'V' ? 'no plano do pórtico' : 'sinal pelos eixos locais' }); }
const Ja = 250 * xa, Ka = (Ha.tipo === 'rampa' || Ha.tipo === 'vento' ? 62 : 30 + Ia.length * 18) * xa, La = 24 * xa, Ma = wa - Ka - 22 * xa;
ua.fillStyle = ya.painel; ua.strokeStyle = 'rgba(15,39,64,.14)'; ua.lineWidth = xa; sa(ua, La, Ma, Ja, Ka, 8 * xa); ua.fill(); ua.stroke();
ua.textBaseline = 'alphabetic'; ua.fillStyle = ya.tinta3; ua.font = '600 ' + (10.5 * xa) + 'px ' + za;
ua.fillText(Ha.titulo.toUpperCase(), La + 12 * xa, Ma + 19 * xa, Ja - 24 * xa);
if (Ha.tipo === 'vento') {
const Na = ua.createLinearGradient(La + 12 * xa, 0, La + Ja - 12 * xa, 0); Na.addColorStop(0, ya.compressao); Na.addColorStop(0.5, ya.secundaria); Na.addColorStop(1, ya.tracao);
ua.fillStyle = Na; sa(ua, La + 12 * xa, Ma + 28 * xa, Ja - 24 * xa, 10 * xa, 3 * xa); ua.fill();
ua.fillStyle = ya.tinta2; ua.font = '400 ' + (10.5 * xa) + 'px ' + za;
ua.textAlign = 'left'; ua.fillText('sucção ' + o(Ha.pmin, 2), La + 12 * xa, Ma + 53 * xa);
ua.textAlign = 'center'; ua.fillText('0', La + Ja / 2, Ma + 53 * xa);
ua.textAlign = 'right'; ua.fillText('pressão +' + o(Ha.pmax, 2), La + Ja - 12 * xa, Ma + 53 * xa); ua.textAlign = 'left';
} else if (Ha.tipo === 'rampa') {
const Na = ua.createLinearGradient(La + 12 * xa, 0, La + Ja - 12 * xa, 0); Ha.rampa.forEach((Qa, Ra) => Na.addColorStop(Ra / (Ha.rampa.length - 1), Qa));
ua.fillStyle = Na; sa(ua, La + 12 * xa, Ma + 28 * xa, Ja - 24 * xa, 10 * xa, 3 * xa); ua.fill();
const Oa = Ha.max * Ha.fator, Pa = Qa => (Ha.relativa ? o(Qa, 1) : o(Qa, Oa >= 100 ? 0 : 1));
ua.fillStyle = ya.tinta2; ua.font = '400 ' + (10.5 * xa) + 'px ' + za;
ua.textAlign = 'left'; ua.fillText(Pa(0), La + 12 * xa, Ma + 53 * xa);
ua.textAlign = 'center'; ua.fillText(Pa(Oa / 2), La + Ja / 2, Ma + 53 * xa);
ua.textAlign = 'right'; ua.fillText(Pa(Oa) + (Ha.unidade ? ' ' + Ha.unidade : ''), La + Ja - 12 * xa, Ma + 53 * xa); ua.textAlign = 'left';
} else {
Ia.forEach((Na, Oa) => {
const Pa = Ma + (36 + Oa * 18) * xa;
if (Na.cor) { ua.fillStyle = Na.cor; sa(ua, La + 12 * xa, Pa - 6 * xa, 12 * xa, 12 * xa, 3 * xa); ua.fill(); }
ua.fillStyle = ya.tinta; ua.font = '400 ' + (12 * xa) + 'px ' + za; ua.textBaseline = 'middle'; ua.fillText(Na.txt, La + (Na.cor ? 31 : 12) * xa, Pa);
if (Na.n) { ua.textAlign = 'right'; ua.fillStyle = ya.tinta2; ua.fillText(Na.n, La + Ja - 12 * xa, Pa); ua.textAlign = 'left'; }
});
ua.textBaseline = 'alphabetic';
}
}
modo(ua) {
if (ua === undefined) return this.est.modo;
if (!this.cena && !this.D.ok) return this.est.modo;
const va = J(ua); if (!va) return this.est.modo;
this._trocarModo(va);
return this.est.modo;
}
combinacao(ua) {
const va = this.est.modo, wa = this.D;
if (ua === undefined) return va === 'deformada' ? this.est.def.comb : va === 'esforcos' ? this.est.esf.comb : va === 'flambagem' ? (wa.flamb[this.est.fla.ent] || {}).combinacao : va === 'vento' ? ((wa.ventoLista[this.est.ven.caso] || {}).idW || null) : null;
ua = String(ua);
if (va === 'vento') { const xa = wa.ventoLista.findIndex(ya => ya.idW === ua || ya.id === ua); if (xa < 0) return null; this.est.ven.caso = xa; this._trocarModo(va, true); this.enquadrar(); return wa.ventoLista[xa].idW; }
if (va === 'flambagem') { const xa = wa.flamb.findIndex(ya => ya.combinacao === ua); if (xa < 0) return null; this.est.fla.ent = xa; this.est.fla.modo = 0; this.est.fla.amp = null; this._trocarModo(va, true); return ua; }
if (!wa.combPorId.has(ua)) return null;
if (va === 'esforcos') this.est.esf.comb = ua;
else if (va === 'deformada') { this.est.def.comb = ua; this.est.def.fator = null; }
else { this.est.def.comb = ua; this.est.def.fator = null; this.est.esf.comb = ua; return ua; }
this._trocarModo(this.est.modo, true);
return ua;
}
escala(ua) {
const va = this.est.modo;
if (ua === undefined) return va === 'deformada' ? this.est.def.fator : va === 'flambagem' ? this.est.fla.amp : 0;
const wa = this.cena ? this.cena.escalaAuto : null;
const xa = ua === 'auto' ? wa : Number(ua);
if (!(xa >= 0)) return this.escala();
if (va === 'deformada') { this.est.def.fator = xa; this.U.escala.value = xa; }
else if (va === 'flambagem') { this.est.fla.amp = xa; if (!this.est.fla.animar) this.U.escala.value = xa; }
else return 0;
this._montarUI(); if (this.selChave >= 0) this._mostrarCartao(this.selChave);
this.sujo = true;
return xa;
}
_chaveDe(ua) {
if (ua == null) return -1;
const va = this.D, wa = String(ua), xa = va.memPorId.get(wa); if (xa) return xa.chave;
const ya = va.barPorId.get(wa); return ya ? ya.chave : -1;
}
_realce() {
if (this.halo) { this.scene.remove(this.halo); this.halo.geometry.dispose(); this.halo.material.dispose(); this.halo = null; }
const ua = this.selChave; if (ua < 0 || !this.cena || !this.cena.alvos) return;
const va = [], wa = v(D[this.temaNome].realce);
for (const xa of this.cena.alvos) if (xa.chave === ua) for (let ya = 0; ya < xa.pts.length - 1; ya++) va.push({ a: xa.pts[ya], b: xa.pts[ya + 1], ca: wa, cb: wa, da: xa.des ? xa.des[ya] : null, db: xa.des ? xa.des[ya + 1] : null });
this.halo = this._malhaLinhas(va, { largura: 9, opacidade: 0.26, semRealce: true, semProfundidade: true, ordem: 20 });
if (this.halo) this.scene.add(this.halo);
}
selecionar(ua, va) {
va = va || {};
if (!this.D.ok) return null;
let wa = this._chaveDe(ua);
if (va.toggle && wa === this.selChave) wa = -1;
this.selChave = wa; this.U.sel.value = wa;
this._realce();
if (this.cena) this._definirRotulos();
if (wa >= 0) { this._mostrarCartao(wa); if (va.enquadrar) this._enquadrarAlvo(wa); }
else this._esconderCartao();
this.sujo = true;
const xa = this._alvo(wa);
if (typeof this.op.aoSelecionar === 'function') { try { this.op.aoSelecionar(xa ? xa.ref.id : null, xa ? { tipo: xa.tipo } : null); } catch (ya) {} }
return xa ? xa.ref.id : null;
}
_enquadrarAlvo(ua) {
const va = new THREE.Box3(), wa = this.U.escala.value;
for (const Aa of this.cena.alvos) if (Aa.chave === ua) Aa.pts.forEach((Ba, Ca) => { const Da = Aa.des && Aa.des[Ca] ? d(Aa.des[Ca], wa) : [0, 0, 0]; va.expandByPoint(new THREE.Vector3(Ba[0] + Da[0], Ba[1] + Da[1], Ba[2] + Da[2])); });
if (va.isEmpty()) return;
const xa = va.getSize(new THREE.Vector3()).length(); va.expandByScalar(Math.max(1.5, xa * 0.6));
const ya = this.camera.position.clone().sub(this.controls.target).normalize();
const za = this._calcEnquadramento(va, ya, this.camera.fov, this.W, this.H);
this._voar(za.pos, za.alvo, false, this.camera.fov);
}
esforco(ua) {
if (ua === undefined) return this.est.esf.esforco;
const va = String(ua).toUpperCase(); if (['N', 'V', 'M', 'T'].indexOf(va) < 0) return this.est.esf.esforco;
this.est.esf.esforco = va;
if (this.est.modo !== 'esforcos') { this._trocarModo('esforcos'); return va; }
this._trocarModo('esforcos', true); return va;
}
portico(ua) {
if (ua === undefined) return this.est.esf.k;
ua = Number(ua); if (!this.D.porticos.some(wa => wa.k === ua)) return this.est.esf.k;
const va = this.est.esf.comb === this._combGovernaPortico(this.est.esf.k);
this.est.esf.k = ua;
if (va) this.est.esf.comb = this._combGovernaPortico(ua);
if (this.est.modo !== 'esforcos') this._trocarModo('esforcos');
else { this._trocarModo('esforcos', true); this._cameraPortico(true); }
return ua;
}
animar(ua) {
if (ua === undefined) return this.est.fla.animar;
this.est.fla.animar = !!ua;
if (!ua && this.est.modo === 'flambagem') this.U.escala.value = this.est.fla.amp || 0;
if (ua) this.t0 = performance.now() - 1700 / 4;
if (this.est.modo === 'flambagem') this._montarUI();
if (this.selChave >= 0) this._mostrarCartao(this.selChave);
this.sujo = true;
return this.est.fla.animar;
}
ponto(ua) {
const va = this._chaveDe(ua); if (va < 0 || !this.cena) return null;
const wa = this.cena.alvos.filter(Da => Da.chave === va); if (!wa.length) return null;
const xa = wa[Math.floor(wa.length / 2)], ya = Math.floor((xa.pts.length - 1) / 2), za = this.U.escala.value;
const Aa = xa.des && xa.des[ya] ? c(xa.pts[ya], d(xa.des[ya], za)) : xa.pts[ya], Ba = xa.des && xa.des[ya + 1] ? c(xa.pts[ya + 1], d(xa.des[ya + 1], za)) : xa.pts[ya + 1] || xa.pts[ya];
const Ca = new THREE.Vector3(...d(c(Aa, Ba), 0.5)).project(this.camera);
return { x: (Ca.x + 1) / 2 * this.W, y: (1 - Ca.y) / 2 * this.H };
}
estado() {
const ua = this.renderer ? this.renderer.info.render : {};
return { versao: a, modo: this.est.modo, combinacao: this.combinacao(), escala: this.escala(), portico: this.est.esf.k, esforco: this.est.esf.esforco,
selecionado: this._alvo(this.selChave) ? this._alvo(this.selChave).ref.id : null, barras: this.D.barras ? this.D.barras.length : 0,
drawCalls: ua.calls, triangulos: ua.triangles, tema: this.temaNome, ok: this.D.ok };
}
destruir() {
if (this.destruida) return;
this.destruida = true;
cancelAnimationFrame(this.raf);
if (this._rafHover) cancelAnimationFrame(this._rafHover);
for (const [ua, va, wa, xa] of this._ev || []) ua.removeEventListener(va, wa, xa);
if (this.ro) this.ro.disconnect();
if (this.mo) this.mo.disconnect();
if (this.rotulos) this.rotulos.limpar();
this._limparCache();
if (this.scene) this.scene.traverse(ua => { if (ua.geometry) ua.geometry.dispose(); if (ua.material && ua.material.dispose) ua.material.dispose(); });
if (this.controls) this.controls.dispose();
if (this.renderer) { this.renderer.dispose(); try { this.renderer.forceContextLoss(); } catch (ua) {} }
if (this.raiz && this.raiz.parentNode) this.raiz.parentNode.removeChild(this.raiz);
}
controle() {
const ua = this;
return {
modo: va => ua.modo(va), combinacao: va => ua.combinacao(va), escala: va => ua.escala(va), selecionar: (va, wa) => ua.selecionar(va, wa),
foto: (va, wa, xa) => ua.foto(va, wa, xa), destruir: () => ua.destruir(),
esforco: va => ua.esforco(va), portico: va => ua.portico(va), vista: va => ua.vista(va), enquadrar: () => ua.enquadrar(), animar: va => ua.animar(va),
ponto: va => ua.ponto(va), estado: () => ua.estado(), versao: a,
get _vista() { return ua; }
};
}
}
function ra(ua) { return ua === 'ELU' ? 'última' : ua === 'ELS-rara' ? 'serviço, rara' : ua === 'ELS-qp' ? 'serviço, quase permanente' : /^ELS/.test(ua) ? 'serviço' : ua === 'caso' ? 'caso característico' : ua; }
function sa(ua, va, wa, xa, ya, za) { ua.beginPath(); ua.moveTo(va + za, wa); ua.arcTo(va + xa, wa, va + xa, wa + ya, za); ua.arcTo(va + xa, wa + ya, va, wa + ya, za); ua.arcTo(va, wa + ya, va, wa, za); ua.arcTo(va, wa, va + xa, wa, za); ua.closePath(); }
function abrir(ua, va, wa) {
if (!ua || !ua.appendChild) throw new Error('MetalCalcVista.abrir: container inválido.');
const xa = new qa(ua, va, wa);
return xa.controle();
}
const ta = { abrir, versao: a, _int: { prepararDados:N, perfilDe:fa, contornoDe:ba, statusDe:A } };
if (typeof window !== 'undefined') window.MetalCalcVista = ta;
export default ta;
export { abrir };
//# sourceMappingURL=metalcalcvista-pacote.js.map
