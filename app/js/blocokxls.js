/*RA:07ed37a02f8441d4abc228c219ad6c0d:38084795e5eecb2c1c5c2bcf30464e7c*/
(function (a) {
"use strict";
var b = 'FF0F2740', c = 'FF1858A8', d = 'FFFFFFFF', e = 'FFF1F6FB',
f = 'FFE7EEF6', g = 'FF12314F', h = 'FFB26A00', i = 'FFDCE9F6';
var j = '#,##0.00', k = '#,##0', l = '#,##0.000', m = 'R$ #,##0.00';
function n() { var u = { style: 'thin', color: { argb: 'FFCBD5E1' } }; return { top: u, left: u, bottom: u, right: u }; }
function o(u) { return (Math.round((+u || 0) * 100) / 100); }
function p(u) { return (String(u == null ? '' : u).replace(/[:\\\/?*\[\]]/g, '-').trim().substring(0, 31)) || 'Aba'; }
function q(u, v, w, x, y) {
y = y || {};
var z = u.addWorksheet(p(v), { views: [{ state: 'frozen', ySplit: (y.titulo ? 3 : 1) + (y.subtitulo ? 1 : 0) }] });
z.columns = w.map(function (G) { return { key: G.k, width: G.w || 14 }; });
var A = 1;
if (y.titulo) {
z.mergeCells(1, 1, 1, w.length);
var B = z.getCell(1, 1); B.value = y.titulo; B.font = { bold: true, size: 13, color: { argb: g } }; B.alignment = { vertical: 'middle' };
z.getRow(1).height = 20; A = 2;
if (y.subtitulo) { z.mergeCells(2, 1, 2, w.length); var C = z.getCell(2, 1); C.value = y.subtitulo; C.font = { size: 10, color: { argb: 'FF5A6A78' } }; A = 3; }
A++;
}
var D = z.getRow(A);
w.forEach(function (G, H) {
var I = D.getCell(H + 1); I.value = G.h;
I.font = { bold: true, color: { argb: d }, size: 10 };
I.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: b } };
I.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
I.border = n();
});
D.height = 26;
var E = A;
(x || []).forEach(function (G, H) {
A++; var I = z.getRow(A);
w.forEach(function (J, K) {
var L = I.getCell(K + 1); var M = G[J.k];
L.value = (M == null) ? '' : M;
if (J.fmt && typeof M === 'number') L.numFmt = J.fmt;
L.alignment = { vertical: 'middle', horizontal: J.al || (typeof M === 'number' ? 'right' : 'left') };
L.border = n();
if (H % 2 === 1) L.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: e } };
});
});
if (y.totais) {
A++; var F = z.getRow(A);
w.forEach(function (G, H) {
var I = F.getCell(H + 1);
var J = (H === 0 && y.totais[G.k] == null) ? 'TOTAL' : y.totais[G.k];
I.value = (J == null) ? '' : J;
if (G.fmt && typeof J === 'number') I.numFmt = G.fmt;
I.font = { bold: true, color: { argb: g } };
I.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: i } };
I.alignment = { vertical: 'middle', horizontal: G.al || (typeof J === 'number' ? 'right' : 'left') };
I.border = n();
});
}
if (y.filtro && x && x.length) {
z.autoFilter = { from: { row: E, column: 1 }, to: { row: E, column: w.length } };
}
return z;
}
function r(u, v, w, x) {
var y = u.addWorksheet(p(v));
y.columns = [{ width: 42 }, { width: 20 }, { width: 14 }];
y.mergeCells(1, 1, 1, 3); var z = y.getCell(1, 1); z.value = w; z.font = { bold: true, size: 13, color: { argb: g } };
y.getRow(1).height = 20; var A = 2;
x.forEach(function (B) {
A++; y.mergeCells(A, 1, A, 3); var C = y.getCell(A, 1); C.value = B.titulo;
C.font = { bold: true, color: { argb: d } }; C.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: c } };
C.alignment = { vertical: 'middle' }; y.getRow(A).height = 18;
(B.itens || []).forEach(function (D) {
A++; var E = y.getRow(A);
var F = E.getCell(1); F.value = D[0]; F.font = { color: { argb: 'FF334155' } }; F.border = n();
var G = E.getCell(2); G.value = D[1]; G.alignment = { horizontal: 'right' }; G.font = { bold: true }; G.border = n();
if (D[3]) G.numFmt = D[3];
var H = E.getCell(3); H.value = D[2] || ''; H.font = { color: { argb: 'FF64748B' }, size: 10 }; H.border = n();
if (D[4] === 'conf') H.font = { color: { argb: h }, italic: true, size: 10 };
});
});
return y;
}
function s(u, v, w) {
var x = new u.Workbook();
x.creator = (typeof Empresa!=='undefined'&&Empresa.excelCreator)?Empresa.excelCreator():'Plantas Executivas'; x.created = v.dataObj || undefined;
var y = v.paredes || [], z = v.material || {}, A = v.insumos || {},
B = v.carga || {}, C = v.maoObra || {}, D = v.logistica || {};
var E = v.obra || 'Obra', F = v.data || '';
var G = {}, H = [];
y.forEach(function (R) { var S = R.pavimento || 'Pavimento único'; if (!G[S]) { G[S] = []; H.push(S); } G[S].push(R); });
var I = H.map(function (R) {
var S = G[R], T = w.material(S, v.pesoCfg), U = w.maoDeObra(T, v.moCfg);
return { pav: R, paredes: S.length, placas: T.totalPlacas, area: o(T.areaPlacas), peso: o(T.pesoTotalKg), dias: U.dias };
});
q(x, 'Resumo', [
{ h: 'Pavimento', k: 'pav', w: 26, al: 'left' },
{ h: 'Paredes', k: 'paredes', w: 10, fmt: k },
{ h: 'Placas', k: 'placas', w: 10, fmt: k },
{ h: 'Área (m²)', k: 'area', w: 12, fmt: j },
{ h: 'Peso compra (kg)', k: 'peso', w: 16, fmt: j },
{ h: 'Dias montagem', k: 'dias', w: 14, fmt: k }
], I, {
titulo: '🧱 Plantas Executivas Blocok — ' + E,
subtitulo: F + ((typeof Empresa!=='undefined'&&Empresa.nomeDoc&&Empresa.nomeDoc())?' · '+Empresa.nomeDoc():'') + ((typeof Empresa!=='undefined'&&Empresa.creditoTexto&&Empresa.creditoTexto())?' · NativBIM':'') + ' · Placa 90×90 cm · ' + y.length + ' paredes · ' + z.totalPlacas + ' placas · ' + o(z.pesoTotalT) + ' t (compra)',
totais: { pav: 'TOTAL', paredes: y.length, placas: z.totalPlacas, area: o(z.areaPlacas), peso: o(z.pesoTotalKg), dias: C.dias }
});
var J = [
{ h: 'Parede', k: 'id', w: 9, al: 'left' },
{ h: 'Descrição', k: 'nome', w: 26, al: 'left' },
{ h: 'Comp. (m)', k: 'comp', w: 11, fmt: j },
{ h: 'Altura (m)', k: 'alt', w: 11, fmt: j },
{ h: 'Esp. (cm)', k: 'esp', w: 10, fmt: k },
{ h: 'Inteiras', k: 'int', w: 10, fmt: k },
{ h: 'Recortes', k: 'rec', w: 10, fmt: k },
{ h: 'Placas', k: 'placas', w: 10, fmt: k },
{ h: 'Área (m²)', k: 'area', w: 12, fmt: j },
{ h: 'Peso (kg)', k: 'peso', w: 12, fmt: j },
{ h: 'Carga (kN/m)', k: 'kNm', w: 13, fmt: j }
];
function K(R) {
var S = w.cargaFundacao(R, v.pesoCfg), T = {};
S.linhas.forEach(function (U, V) { T[R[V].id] = U; });
return R.map(function (U) {
var V = U.pag, W = w.pesoPlaca(U.espessura, v.pesoCfg && v.pesoCfg.pesoPorEsp);
return { id: U.id, nome: U.nome, comp: o(U.comprimento), alt: o(U.altura), esp: U.espessura,
int: V.inteiras, rec: V.recortes, placas: V.total, area: o(V.areaPlacas),
peso: o(V.total * W), kNm: (T[U.id] ? o(T[U.id].cargaKNm) : 0) };
});
}
H.forEach(function (R, S) {
var T = G[R], U = w.material(T, v.pesoCfg), V = w.cargaFundacao(T, v.pesoCfg);
q(x, 'Pav ' + (S + 1) + ' — ' + R, J, K(T), {
titulo: '🏢 ' + R + ' — ' + E,
subtitulo: T.length + ' paredes · ' + U.totalPlacas + ' placas · ' + o(U.areaPlacas) + ' m² · ' + o(U.pesoTotalKg) + ' kg',
totais: { id: 'TOTAL', placas: U.totalPlacas, int: U.totalInteiras, rec: U.totalRecortes, area: o(U.areaPlacas), peso: o(U.pesoTotalKg) },
filtro: true
});
});
var L = [];
H.forEach(function (R) { K(G[R]).forEach(function (S, T) { S.pav = R; L.push(S); }); });
q(x, 'Paredes', [{ h: 'Pavimento', k: 'pav', w: 20, al: 'left' }].concat(J), L, {
titulo: '📋 Todas as paredes — ' + E, subtitulo: y.length + ' paredes',
totais: { pav: 'TOTAL', placas: z.totalPlacas, int: z.totalInteiras, rec: z.totalRecortes, area: o(z.areaPlacas), peso: o(z.pesoTotalKg) }, filtro: true
});
var M = [];
H.forEach(function (R) {
G[R].forEach(function (S) {
(S.pag.placas || []).forEach(function (T) {
M.push({ pav: R, parede: S.id, esp: S.espessura, n: T.n, col: T.col + 1, lin: T.lin + 1,
tipo: T.tipo === 'recorte' ? 'RECORTE' : 'inteira',
larg: Math.round(T.w * 100), altp: Math.round(T.h * 100), area: o(T.w * T.h) });
});
});
});
q(x, 'Placas (romaneio)', [
{ h: 'Pavimento', k: 'pav', w: 18, al: 'left' },
{ h: 'Parede', k: 'parede', w: 9, al: 'left' },
{ h: 'Esp. (cm)', k: 'esp', w: 9, fmt: k },
{ h: 'Placa nº', k: 'n', w: 9, fmt: k },
{ h: 'Coluna', k: 'col', w: 8, fmt: k },
{ h: 'Fiada', k: 'lin', w: 8, fmt: k },
{ h: 'Tipo', k: 'tipo', w: 10, al: 'center' },
{ h: 'Largura (cm)', k: 'larg', w: 12, fmt: k },
{ h: 'Altura (cm)', k: 'altp', w: 12, fmt: k },
{ h: 'Área (m²)', k: 'area', w: 11, fmt: l }
], M, {
titulo: '🧩 Romaneio de placas (lista de corte) — ' + E,
subtitulo: M.length + ' placas · inteiras 90×90; recortes com a dimensão real p/ cortar na obra', filtro: true
});
q(x, 'Material', [
{ h: 'Espessura (cm)', k: 'esp', w: 14, fmt: k, al: 'left' },
{ h: 'Placas', k: 'placas', w: 10, fmt: k },
{ h: 'Inteiras', k: 'int', w: 10, fmt: k },
{ h: 'Recortes', k: 'rec', w: 10, fmt: k },
{ h: 'Área (m²)', k: 'area', w: 12, fmt: j },
{ h: 'Peso (kg)', k: 'peso', w: 12, fmt: j }
], (z.porEspessura || []).map(function (R) { return { esp: R.espessura, placas: R.placas, int: R.inteiras, rec: R.recortes, area: o(R.area), peso: o(R.peso) }; }), {
titulo: '📦 Material — placas por espessura — ' + E,
subtitulo: 'Peso = placa CHEIA (compra/transporte).',
totais: { esp: 'TOTAL', placas: z.totalPlacas, int: z.totalInteiras, rec: z.totalRecortes, area: o(z.areaPlacas), peso: o(z.pesoTotalKg) }
});
var N = (A.producao || []).map(function (R) { return { grupo: 'Produção das placas', nome: R.nome, q: o(R.total), unid: R.unid }; })
.concat((A.montagem || []).map(function (R) { return { grupo: 'Montagem / assentamento', nome: R.nome, q: o(R.total), unid: R.unid }; }));
q(x, 'Insumos', [
{ h: 'Grupo', k: 'grupo', w: 24, al: 'left' },
{ h: 'Insumo', k: 'nome', w: 40, al: 'left' },
{ h: 'Quantidade', k: 'q', w: 14, fmt: j },
{ h: 'Unid.', k: 'unid', w: 8, al: 'center' }
], N, {
titulo: '🏭 Insumos — ' + E,
subtitulo: 'Produção por placa CHEIA (' + o(A.areaCheia) + ' m²) · Montagem por m² INSTALADO (' + o(A.areaInstalada) + ' m²) · junta: ' + (v.juntaNome || '') + ' · estimativa de referência editável'
});
var O = H.map(function (R) { var S = w.material(G[R]); var T = w.maoDeObra(S, v.moCfg); return [R, T.dias + ' dia(s)', S.totalPlacas + ' placas']; });
r(x, 'Mão de obra', '👷 Mão de obra (estimativa por rendimento) — ' + E, [
{ titulo: 'Parâmetros (editáveis)', itens: [
['Rendimento por equipe', C.placasDiaEquipe, 'placas/dia'],
['Equipes simultâneas', C.nEquipes, 'equipe(s)'],
['Pessoas por equipe', C.pessoasEquipe, 'pessoa(s)'],
['Jornada', C.jornadaH, 'h/dia'],
['Custo de mão de obra', C.custoHh, 'R$/Hh', m]
] },
{ titulo: 'Resultado (montagem)', itens: [
['Produção total', C.producaoDia, 'placas/dia'],
['Prazo de montagem', C.dias, 'dia(s)'],
['Pessoas na frente', C.pessoasTotal, 'pessoa(s)'],
['Homem-hora (Hh)', C.Hh, 'Hh'],
['Ritmo', C.m2PorDia, 'm²/dia', j],
['Custo estimado da montagem', C.custoTotal, '', m]
] },
{ titulo: 'Prazo por pavimento', itens: O }
]);
var P = [];
H.forEach(function (R) {
var S = G[R], T = w.cargaFundacao(S, v.pesoCfg);
T.linhas.forEach(function (U, V) { P.push({ id: S[V].id, pav: R, comp: o(U.comprimento), esp: U.espessura, placas: U.placas, peso: o(U.pesoKg), kgm: o(U.cargaKgM), kNm: o(U.cargaKNm) }); });
});
q(x, 'Cargas', [
{ h: 'Parede', k: 'id', w: 9, al: 'left' },
{ h: 'Pavimento', k: 'pav', w: 20, al: 'left' },
{ h: 'Comp. (m)', k: 'comp', w: 11, fmt: j },
{ h: 'Esp. (cm)', k: 'esp', w: 10, fmt: k },
{ h: 'Placas', k: 'placas', w: 10, fmt: k },
{ h: 'Peso próprio (kg)', k: 'peso', w: 16, fmt: j },
{ h: 'Carga (kg/m)', k: 'kgm', w: 13, fmt: j },
{ h: 'Carga (kN/m)', k: 'kNm', w: 13, fmt: j }
], P, {
titulo: '🏗️ Carga própria das paredes na fundação — ' + E,
subtitulo: 'Peso próprio LÍQUIDO (área instalada). Não inclui laje/cobertura/uso — somar no dimensionamento.',
totais: { id: 'TOTAL', peso: o(B.pesoTotalKg) }, filtro: true
});
r(x, 'Logística', '🚚 Logística de transporte — ' + E, [
{ titulo: 'Carga a transportar', itens: [
['Placas', z.totalPlacas, 'un'],
['Peso total (compra)', o(z.pesoTotalKg), 'kg', j],
['Peso total', o(z.pesoTotalT), 't', j]
] },
{ titulo: 'Parâmetros (editáveis)', itens: [
['Capacidade por viagem', D.pesoViagemKg, 'kg'],
['Placas por pallet', D.placasPallet, 'un']
] },
{ titulo: 'Resultado', itens: [
['Viagens estimadas', D.viagens, 'viagem(ns)'],
['Placas por viagem (média)', D.placasPorViagemMedia, 'un'],
['Pallets', D.pallets, 'un']
] }
]);
var Q = v.premissas || {};
r(x, 'Parâmetros', '⚙️ Parâmetros e premissas — ' + E, [
{ titulo: 'Painel Blocok', itens: [
['Placa (face)', '90 × 90', 'cm'],
['Face de micro concreto', Q.faceCm, 'cm cada (×2)'],
['Junta de assentamento', v.juntaNome, ''],
['Peso de referência', 46, 'kg/placa (editável)']
] },
{ titulo: 'Traço do micro concreto (por m³ — referência editável)', itens: [
['Cimento CP-V', Q.cimento, 'kg', null, 'conf'],
['Areia industrial', Q.areia, 'm³', null, 'conf'],
['Pedrisco', Q.pedrisco, 'm³', null, 'conf'],
['Aditivo polimérico', Q.aditivo, 'kg', null, 'conf']
] },
{ titulo: 'Observações', itens: [
['Comprimento/altura/espessura', 'extraídos do IFC (OBB 2D)', ''],
['Insumos', 'estimativa técnica — ajuste com a fábrica', '', null, 'conf'],
['Carga na fundação', 'peso próprio líquido das paredes', ''],
['Vãos', 'descontados quando 100% dentro do vão', '']
] }
]);
return x;
}
function t(u, v) {
v = v || {};
var w = (a.Blocok) || null;
if (!w) { if (v.erro) v.erro('motor Blocok ausente'); return; }
var x = a.ExcelOrc || a.Excel;
if (!x || !x.ensureExcelJS) { if (v.erro) v.erro('Excel indisponível'); return; }
x.ensureExcelJS(function () {
try {
Promise.resolve(s(a.ExcelJS, u, w)).then(function (y) {
return y.xlsx.writeBuffer();
}).then(function (y) {
var z = new Blob([y], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
var A = URL.createObjectURL(z), B = document.createElement('a');
B.href = A; B.download = (v.nome || 'Blocok') + '.xlsx'; B.click();
setTimeout(function () { URL.revokeObjectURL(A); }, 4000);
if (v.ok) v.ok();
}).catch(function (y) { if (v.erro) v.erro(y); });
} catch (y) { if (v.erro) v.erro(y); }
});
}
a.BlocokXLS = { construir: s, gerar: t };
if (typeof module !== 'undefined' && module.exports) module.exports = a.BlocokXLS;
})(typeof self !== 'undefined' ? self : this);
