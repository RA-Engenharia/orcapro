/*RA:e3528dab46a1e515ceb9ac31e2bfe2e7:32a9121a442162ed8ccf4a6801b6a1d7*/
(function (a) {
"use strict";
var b = 'FF0F2740', c = 'FFFFFFFF', d = 'FFF1F6FB', e = 'FF0F2740';
var f = '#,##0.000', g = '#,##0';
var h = 'Comprimento lido do IFC — nenhum calculado pelo sistema: é a medida do trecho como foi modelado. '
+ 'A convenção de bolsa depende de quem modelou; confira UMA peça na obra antes de cortar o lote.';
function i() { var p = { style: 'thin', color: { argb: 'FFCBD5E1' } }; return { top: p, left: p, bottom: p, right: p }; }
function j(p) { return (String(p == null ? '' : p).replace(/[:\\\/?*\[\]]/g, '-').trim().substring(0, 31)) || 'Aba'; }
function k(p) {
if (typeof p !== 'string') return p;
return /^[=+\-@]/.test(p) ? "'" + p : p;
}
function l(p) {
return String(p == null ? '' : p).replace(/[\\\/:*?"<>|]/g, '-').replace(/\s+/g, ' ').trim().substring(0, 90) || 'Tubos por ramal';
}
function m(p, q, r, s, t) {
t = t || {};
var u = p.addWorksheet(j(q), { views: [{ state: 'frozen', ySplit: t.titulo ? 3 : 1 }] });
var v = 1;
if (t.titulo) {
u.mergeCells(1, 1, 1, r.length);
var w = u.getCell(1, 1); w.value = t.titulo;
w.font = { bold: true, size: 13, color: { argb: e } };
u.mergeCells(2, 1, 2, r.length);
var x = u.getCell(2, 1); x.value = t.subtitulo || '';
x.font = { size: 10, color: { argb: 'FF64748B' } };
v = 3;
}
var y = u.getRow(v);
r.forEach(function (C, D) {
var E = y.getCell(D + 1); E.value = C.h;
E.font = { bold: true, color: { argb: c } };
E.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: b } };
E.alignment = { vertical: 'middle', wrapText: true };
E.border = i();
u.getColumn(D + 1).width = C.w || 16;
});
y.height = 26;
var z = v;
s.forEach(function (C, D) {
z++;
var E = u.getRow(z);
r.forEach(function (F, G) {
var H = E.getCell(G + 1), I = C[F.k];
H.value = k(I == null ? '' : I);
if (F.fmt && typeof I === 'number') H.numFmt = F.fmt;
H.border = i();
if (D % 2) H.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: d } };
if (F.centro) H.alignment = { horizontal: 'center' };
});
});
if (t.totais) {
z++;
var A = u.getRow(z);
r.forEach(function (C, D) {
var E = A.getCell(D + 1);
var F = (D === 0 && t.totais[C.k] == null) ? 'TOTAL' : t.totais[C.k];
E.value = F == null ? '' : F;
if (C.fmt && typeof F === 'number') E.numFmt = C.fmt;
E.font = { bold: true }; E.border = i();
E.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE2E8F0' } };
});
}
z += 2;
u.mergeCells(z, 1, z, r.length);
var B = u.getCell(z, 1); B.value = h;
B.font = { italic: true, size: 9.5, color: { argb: 'FFB45309' } };
B.alignment = { wrapText: true };
if (s.length) u.autoFilter = { from: { row: v, column: 1 }, to: { row: v + s.length, column: r.length } };
return u;
}
function n(p, q, r) {
r = r || {};
var s = new p.Workbook();
s.creator = 'OrçaPRO IA'; s.created = new Date();
var t = q.resumo || {};
var u = 'Gerado em ' + new Date().toLocaleString('pt-BR') +
(r.arquivo ? ' · modelo: ' + r.arquivo : '') +
' · ' + t.numerados + ' de ' + t.tubosComComprimento + ' tubos encadeados';
m(s, 'Tubos por ramal', [
{ h: 'Nº', k: 'n', w: 13, centro: true },
{ h: 'Ramal', k: 'ramal', w: 8, centro: true },
{ h: 'Ordem', k: 'ordem', w: 7, centro: true, fmt: g },
{ h: 'Sistema', k: 'sistema', w: 16 },
{ h: 'Família / tipo', k: 'familia', w: 34 },
{ h: 'Bitola Ø ext. (mm)', k: 'dn', w: 12, centro: true, fmt: g },
{ h: 'Comprimento no modelo (m)', k: 'L', w: 15, fmt: f },
{ h: 'Fonte do comprimento', k: 'compFonte', w: 13, centro: true },
{ h: 'Conexão na ponta A', k: 'pontaA', w: 32 },
{ h: 'Conexão na ponta B', k: 'pontaB', w: 32 },
{ h: 'Anterior na sequência', k: 'antes', w: 14, centro: true },
{ h: 'Seguinte na sequência', k: 'depois', w: 14, centro: true },
{ h: 'Pavimento', k: 'pavimento', w: 14 },
{ h: 'Observação', k: 'obs', w: 20 }
], q.linhas, {
titulo: 'Relação de tubos por ramal — medidas do modelo',
subtitulo: u,
totais: { L: t.metrosNumerados }
});
m(s, 'Resumo por ramal', [
{ h: 'Ramal', k: 'ramal', w: 10, centro: true },
{ h: 'Tubos', k: 'tubos', w: 10, centro: true, fmt: g },
{ h: 'Metros', k: 'metros', w: 14, fmt: f },
{ h: 'Peças no ramal', k: 'pecas', w: 14, centro: true, fmt: g },
{ h: 'Onde o percurso começou', k: 'origem', w: 52 }
], q.ramais, {
titulo: 'Resumo por ramal',
subtitulo: 'A ordem dos ramais é: mais tubos primeiro, depois mais metros. O percurso segue o encadeamento da rede.',
totais: { tubos: t.numerados, metros: t.metrosNumerados }
});
m(s, 'Fora da lista', [
{ h: 'Nº', k: 'n', w: 14, centro: true },
{ h: 'Sistema', k: 'sistema', w: 16 },
{ h: 'Família / tipo', k: 'familia', w: 34 },
{ h: 'Bitola Ø ext. (mm)', k: 'dn', w: 12, centro: true, fmt: g },
{ h: 'Comprimento no modelo (m)', k: 'L', w: 15, fmt: f },
{ h: 'Pavimento', k: 'pavimento', w: 14 },
{ h: 'Por que ficou fora', k: 'motivo', w: 40 }
], q.avulsos, {
titulo: 'Tubos fora do encadeamento',
subtitulo: q.avulsos.length
? 'Têm comprimento publicado, mas o IFC não declara ligação — não dá para dizer em que ordem entram.'
: 'Nenhum: todos os tubos com comprimento entraram no encadeamento.',
totais: q.avulsos.length ? { L: t.metrosAvulsos } : null
});
var v = (q.compra || []).map(function (C) {
return {
descricao: String(C.descricao || C.familia || C.rotulo || '(sem nome no modelo)'),
dn: C.bitolaMm > 0 ? C.bitolaMm : (C.bitolaPar ? C.bitolaPar.join(' x ') : ''),
pecas: C.n,
quantidade: C.quantidade,
unidade: C.unidade || '',
barras: C.barras || '',
procedencia: C.fonteQtd === 'contagem' ? 'contagem (sem medida no IFC)'
: C.fonteQtd === 'parcial' ? 'INCOMPLETO — ' + C.faltamMedida + ' peça(s) sem medida'
: 'medido no IFC',
familias: (C.familiasReunidas > 1 ? C.familiasReunidas + ': ' : '') +
(C.familiasOutras ? C.familiasOutras.join(' · ') : String(C.familia || '')),
sistemas: C.sistemasOutros ? C.sistemasOutros.join(' · ') : String(C.sistemaIfc || '')
};
});
var w = (q.compraResumo && q.compraResumo.barraM) || 6;
m(s, 'Compra (agrupado)', [
{ h: 'Descrição (nome de mercado)', k: 'descricao', w: 52 },
{ h: 'Ø (mm)', k: 'dn', w: 10, centro: true },
{ h: 'Peças', k: 'pecas', w: 8, centro: true, fmt: g },
{ h: 'Quantidade', k: 'quantidade', w: 13, fmt: f },
{ h: 'Un', k: 'unidade', w: 6, centro: true },
{ h: 'Barras de ' + w + ' m', k: 'barras', w: 13, centro: true, fmt: g },
{ h: 'Procedência do número', k: 'procedencia', w: 30 },
{ h: 'Famílias do modelo reunidas', k: 'familias', w: 42 },
{ h: 'Sistemas', k: 'sistemas', w: 28 }
], v, {
titulo: 'Compra — uma linha por descrição e bitola',
subtitulo: v.length
? ('Mesma descrição e mesma bitola somam numa linha só. Tubo vira barra de ' + w +
' m, sempre arredondada PARA CIMA (não existe comprar meia barra); conexão fica em unidade. ' +
'Linha marcada INCOMPLETO tem peça sem medida no IFC e sai sem barra — confira antes de pedir.')
: 'Sem peças agrupadas: carregue o modelo e abra "Requisitar pelo modelo" antes de gerar a planilha.',
totais: v.length ? {
pecas: v.reduce(function (C, D) { return C + (Number(D.pecas) || 0); }, 0),
barras: v.reduce(function (C, D) { return C + (Number(D.barras) || 0); }, 0)
} : null
});
var x = s.addWorksheet('Conferência');
x.getColumn(1).width = 44; x.getColumn(2).width = 26;
var y = [
['Modelo', r.arquivo || '—'],
['Gerado em', new Date().toLocaleString('pt-BR')],
['Versão do OrçaPRO', r.versao || '—'],
['', ''],
['Tubos com comprimento no IFC', t.tubosComComprimento],
['  numerados (encadeados)', t.numerados],
['  fora da lista (sem ligação)', t.avulsos],
['Fecha a conta?', t.fecha ? 'SIM' : 'NÃO — avise o suporte'],
['', ''],
['Metros totais', t.metrosTotais],
['  nos numerados', t.metrosNumerados],
['  nos fora da lista', t.metrosAvulsos],
['', ''],
['Ramais', t.ramais],
['Portas lidas do IFC', (q.topo && q.topo.portas) || 0],
['Ligações entre portas', (q.topo && q.topo.ligacoes) || 0]
];
var z = 1;
var A = x.getCell(1, 1); A.value = 'Conferência'; A.font = { bold: true, size: 13, color: { argb: e } };
z = 3;
y.forEach(function (C) {
var D = x.getRow(z++);
var E = D.getCell(1); E.value = C[0];
var F = D.getCell(2); F.value = C[1];
if (typeof C[1] === 'number') F.numFmt = (String(C[0]).indexOf('etros') > -1 ? f : g);
F.alignment = { horizontal: 'right' }; F.font = { bold: true };
if (C[0]) { E.border = i(); F.border = i(); }
});
z += 1;
x.mergeCells(z, 1, z, 2);
var B = x.getCell(z, 1); B.value = h;
B.font = { italic: true, size: 9.5, color: { argb: 'FFB45309' } };
B.alignment = { wrapText: true };
return s;
}
function o(p, q) {
q = q || {};
var r = a.ExcelOrc || a.Excel;
if (!r || !r.ensureExcelJS) { if (q.erro) q.erro(new Error('Excel indisponível')); return; }
r.ensureExcelJS(function () {
try {
Promise.resolve(n(a.ExcelJS, p, q.meta || {})).then(function (s) {
return s.xlsx.writeBuffer();
}).then(function (s) {
var t = new Blob([s], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
var u = URL.createObjectURL(t), v = document.createElement('a');
v.href = u; v.download = l(q.nome || 'Tubos por ramal') + '.xlsx'; v.click();
setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
if (q.ok) q.ok();
}).catch(function (s) { if (q.erro) q.erro(s); });
} catch (s) { if (q.erro) q.erro(s); }
});
}
a.BimTuboXLS = { construir: n, gerar: o, _seguro: k, _nomeArquivo: l };
if (typeof module !== 'undefined' && module.exports) module.exports = a.BimTuboXLS;
})(typeof window !== 'undefined' ? window : globalThis);
