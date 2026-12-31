/*RA:e2e9d122a6159f135a0cbf1be0eef65c:4c84b2cf02c178df21dc8ea6479829be*/
(function (a) {
"use strict";
var b = "Resumo", c = "Sintética", d = "Analítica";
var e = "'" + b + "'!$B$6";
var f = "p_BDI";
function g(L) {
var M = L && L.config && L.config.licitacao;
return !!(M && M.licitante && M.licitante.semIdentificacao === true);
}
function h(L, M) {
if (L === "criadoPor" || L === "atualizadoPor" || L === "devolverPara") return "";
if (L === "por" && typeof M === "string" && M.indexOf("@") > 0) return "";
return M;
}
function i(L) {
if (!g(L)) return L;
var M = L.config.licitacao;
var N = function (P) { var Q = {}; Object.keys(P).forEach(function (R) { Q[R] = P[R]; }); return Q; };
var O = N(L); O.config = N(L.config); O.config.licitacao = N(M);
O.config.licitacao.licitante = { semIdentificacao: true };
return O;
}
function j(L, M) { return "'" + L + "'!" + M; }
var k = 'R$ #,##0.00', l = '#,##0.00', m = '0.00"%"';
var n = 'FF0F2740', o = 'FF2E6F9E', p = 'FFEFF3F8', q = 'FFFFFFFF',
r = 'FF16A34A', s = 'FFE2E8F0', t = 'FF64748B', u = 'FFFFF7CC';
function v() { var L = { style: 'thin', color: { argb: 'FFCBD5E1' } }; return { top: L, left: L, bottom: L, right: L }; }
function w(L) { L.font = { bold: true, color: { argb: q }, size: 10 }; L.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: n } }; L.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true }; L.border = v(); }
function x(L) {
if (!L || !Array.isArray(L.insumos) || !L.insumos.length) return null;
var M = 0, N = 0, O = 0, P = [];
L.insumos.forEach(function (Q) {
if (!Q || typeof Q !== 'object') return;
var R = Number(Q.coeficiente) || 0, S = Number(Q.custoUnitario) || 0, T = R * S;
var U = String(Q.tipo || '').toUpperCase() === 'COMPOSICAO';
var V = String(Q.categoria || '').toUpperCase();
if (!U) { if (V === 'MO') M += T; else if (V === 'EQ') O += T; else if (V === 'MAT') N += T; }
P.push({ tipo: U ? 'COMPOSICAO' : 'INSUMO', codigo: Q.codigo, descricao: Q.descricao, unidade: Q.unidade,
coeficiente: R, custoUnitario: S, custoTotal: T, categoria: (V === 'MO' || V === 'MAT' || V === 'EQ') ? V : 'OUTROS' });
});
if (!P.length) return null;
return { codigo: L.codigo, descricao: L.descricao, unidade: L.unidade, custoUnitario: Number(L.custoUnitario) || 0,
custoMO: M, custoMAT: N, custoEQ: O, insumos: P };
}
function y(L, M, N, O) {
var P = (a.Orcamento && Orcamento.repartirCusto) ? Orcamento.repartirCusto(L, M) : null;
if (P) return { mo: O(P.mo), mat: O(P.mat), eq: O(P.eq), fonte: 'item' };
if (N) {
var Q = O(N.custoMO) + O(N.custoMAT) + O(N.custoEQ);
if (Q > 0) return { mo: M * O(N.custoMO) / Q, mat: M * O(N.custoMAT) / Q, eq: M * O(N.custoEQ) / Q, fonte: 'analitico' };
}
return { mo: 0, mat: M, eq: 0, fonte: 'material' };
}
function z(L, M) {
var N = M.num, O = M.insumosMap || null, P = M.catCol || null;
var Q = (a.Orcamento && Orcamento.calcular) ? Orcamento.calcular(L) : null, R = {};
if (Q) Q.linhas.forEach(function (T) { R[T.etapaIdx + "|" + T.itemIdx] = T; });
var S = { mo: 0, mat: 0, eq: 0, total: 0, nItem: 0, nAna: 0, nMat: 0, n: 0 };
(L.etapas || []).forEach(function (T, U) {
(T.itens || []).forEach(function (V, W) {
var X = R[U + "|" + W];
var Y = X ? N(X.custoTotal) : N(V.quantidade) * N(V.custoUnitario);
var Z = (P && P.porLinha && X) ? P.porLinha[X.itemId] : null;
var _ = (Z && Z.tem) ? { mo: N(Z.mo), mat: N(Z.mat), eq: N(Z.eq), fonte: Z.fonte === 'item' ? 'item' : 'analitico' }
: y(V, Y, O && O[String(V.codigo)], N);
S.mo += _.mo; S.mat += _.mat; S.eq += _.eq; S.total += Y; S.n++;
if (_.fonte === 'item') S.nItem++; else if (_.fonte === 'analitico') S.nAna++; else S.nMat++;
});
});
return S;
}
var A = { navy: '#0f2740', aco: '#2e6f9e', verde: '#16a34a', amarelo: '#f59e0b', vermelho: '#dc2626', cinza: '#e2e8f0', muted: '#64748b', texto: '#1e293b' };
function B(L, M) {
var N = document.createElement('canvas');
N.width = L; N.height = M;
var O = N.getContext('2d');
O.fillStyle = '#ffffff'; O.fillRect(0, 0, L, M);
O.textBaseline = 'alphabetic';
return { cv: N, ctx: O };
}
function C(L, M, N) {
L.fillStyle = A.navy; L.font = 'bold 26px Arial, sans-serif';
L.textAlign = 'left'; L.fillText(M, 34, 44);
L.strokeStyle = A.aco; L.lineWidth = 3;
L.beginPath(); L.moveTo(34, 58); L.lineTo(N - 34, 58); L.stroke();
}
function D(L, M, N) {
M = String(M == null ? '' : M);
if (L.measureText(M).width <= N) return M;
while (M.length > 1 && L.measureText(M + '…').width > N) M = M.slice(0, -1);
return M + '…';
}
function E(L, M) { return 'R$ ' + M(L || 0, 0); }
function F(L, M) {
var N = (L && L.linhas) ? L.linhas.slice(0, 20) : [];
var O = 900, P = 460, Q = B(O, P), R = Q.ctx;
C(R, 'Curva ABC — Pareto (custo por item)', O);
var S = 60, T = 56, U = 80, V = 96;
var W = O - S - T, X = P - U - V, Y = S, Z = P - V;
var _ = N.reduce(function (fa, ga) { return Math.max(fa, ga.custoTotal || 0); }, 0) || 1;
var $ = { A: A.verde, B: A.amarelo, C: A.muted };
R.textAlign = 'right'; R.font = '12px Arial, sans-serif';
[0, 0.25, 0.5, 0.75, 1].forEach(function (fa) {
var ga = Z - fa * X;
R.strokeStyle = A.cinza; R.lineWidth = 1;
R.beginPath(); R.moveTo(Y, ga); R.lineTo(Y + W, ga); R.stroke();
R.fillStyle = A.muted; R.fillText(M(_ * fa, 0), Y - 6, ga + 4);
R.textAlign = 'left'; R.fillText((fa * 100).toFixed(0) + '%', Y + W + 6, ga + 4); R.textAlign = 'right';
});
var aa = N.length || 1, ba = W / aa, ca = Math.min(ba * 0.62, 46);
N.forEach(function (fa, ga) {
var ha = Y + ga * ba + (ba - ca) / 2;
var ia = (fa.custoTotal || 0) / _ * X;
R.fillStyle = $[fa.classe] || A.aco;
R.fillRect(ha, Z - ia, ca, ia);
R.save(); R.translate(ha + ca / 2, Z + 6); R.rotate(Math.PI / 4);
R.fillStyle = A.muted; R.font = '10px Arial, sans-serif'; R.textAlign = 'left';
R.fillText(D(R, fa.codigo || fa.descricao || ('#' + (ga + 1)), 74), 0, 0);
R.restore();
});
R.strokeStyle = A.navy; R.lineWidth = 2.5; R.beginPath();
N.forEach(function (fa, ga) {
var ha = Y + ga * ba + ba / 2, ia = Z - (Math.min(100, fa.acumPct || 0) / 100) * X;
if (ga === 0) R.moveTo(ha, ia); else R.lineTo(ha, ia);
});
R.stroke();
N.forEach(function (fa, ga) {
var ha = Y + ga * ba + ba / 2, ia = Z - (Math.min(100, fa.acumPct || 0) / 100) * X;
R.fillStyle = A.navy; R.beginPath(); R.arc(ha, ia, 3.2, 0, 2 * Math.PI); R.fill();
});
R.setLineDash([5, 4]); R.lineWidth = 1.2;
[{ v: 80, c: A.verde }, { v: 95, c: A.amarelo }].forEach(function (fa) {
var ga = Z - (fa.v / 100) * X;
R.strokeStyle = fa.c; R.beginPath(); R.moveTo(Y, ga); R.lineTo(Y + W, ga); R.stroke();
});
R.setLineDash([]);
var da = S, ea = P - 30;
R.font = '13px Arial, sans-serif'; R.textAlign = 'left';
[['A', 'até 80%'], ['B', '80–95%'], ['C', '95–100%']].forEach(function (fa) {
R.fillStyle = $[fa[0]]; R.fillRect(da, ea - 11, 14, 14);
R.fillStyle = A.texto; R.fillText('Classe ' + fa[0] + ' (' + fa[1] + ')', da + 20, ea);
da += 200;
});
R.fillStyle = A.navy; R.fillText('— % acumulado', da, ea);
return Q.cv.toDataURL('image/png');
}
function G(L, M) {
L = (L && L.length) ? L : [0];
var N = 900, O = 420, P = B(N, O), Q = P.ctx;
C(Q, 'Curva S — avanço físico-financeiro acumulado', N);
var R = 54, S = 24, T = 82, U = 56;
var V = N - R - S, W = O - T - U, X = R, Y = T, Z = O - U;
var _ = L.length;
var $ = function (ca) { return X + (_ <= 1 ? V / 2 : (ca / (_ - 1)) * V); };
var aa = function (ca) { return Z - (Math.min(100, Math.max(0, ca)) / 100) * W; };
Q.font = '12px Arial, sans-serif';
[0, 25, 50, 75, 100].forEach(function (ca) {
var da = aa(ca);
Q.strokeStyle = A.cinza; Q.lineWidth = 1; Q.beginPath(); Q.moveTo(X, da); Q.lineTo(X + V, da); Q.stroke();
Q.fillStyle = A.muted; Q.textAlign = 'right'; Q.fillText(ca + '%', X - 8, da + 4);
});
Q.beginPath(); Q.moveTo($(0), Z);
L.forEach(function (ca, da) { Q.lineTo($(da), aa(ca)); });
Q.lineTo($(_ - 1), Z); Q.closePath();
Q.fillStyle = 'rgba(46,111,158,0.12)'; Q.fill();
Q.strokeStyle = A.aco; Q.lineWidth = 3; Q.beginPath();
L.forEach(function (ca, da) { if (da === 0) Q.moveTo($(da), aa(ca)); else Q.lineTo($(da), aa(ca)); });
Q.stroke();
var ba = Math.max(1, Math.ceil(_ / 12));
Q.textAlign = 'center';
L.forEach(function (ca, da) {
Q.fillStyle = A.navy; Q.beginPath(); Q.arc($(da), aa(ca), 3.4, 0, 2 * Math.PI); Q.fill();
if (da % ba === 0 || da === _ - 1) {
Q.fillStyle = A.muted; Q.font = '10px Arial, sans-serif';
Q.fillText('S' + (da + 1), $(da), Z + 18);
}
});
if (M) { Q.fillStyle = A.muted; Q.font = '12px Arial, sans-serif'; Q.textAlign = 'left'; Q.fillText(M, X, O - 12); }
return P.cv.toDataURL('image/png');
}
function H(L, M) {
var N = 900, O = 420, P = B(N, O), Q = P.ctx;
C(Q, 'Composição de custo — MO / MAT / EQ', N);
var R = L.reduce(function (Y, Z) { return Y + (Z.valor || 0); }, 0) || 1;
var S = 250, T = 250, U = 140, V = -Math.PI / 2;
L.forEach(function (Y) {
var Z = (Y.valor || 0) / R, _ = V + Z * 2 * Math.PI;
Q.beginPath(); Q.moveTo(S, T); Q.arc(S, T, U, V, _); Q.closePath();
Q.fillStyle = Y.cor; Q.fill();
Q.strokeStyle = '#ffffff'; Q.lineWidth = 2; Q.stroke();
V = _;
});
var W = 480, X = 150;
Q.textAlign = 'left';
L.forEach(function (Y) {
var Z = (Y.valor || 0) / R * 100;
Q.fillStyle = Y.cor; Q.fillRect(W, X - 16, 20, 20);
Q.fillStyle = A.texto; Q.font = 'bold 18px Arial, sans-serif';
Q.fillText(Y.rotulo + '  ' + M(Z, 1) + '%', W + 30, X);
Q.fillStyle = A.muted; Q.font = '14px Arial, sans-serif';
Q.fillText(E(Y.valor, M), W + 30, X + 22);
X += 64;
});
return P.cv.toDataURL('image/png');
}
function I(L, M) {
if (typeof document === 'undefined' || !document.createElement) return null;
var N = M.num, O = M.fmtNum;
var P = {};
try {
var Q = M.abc || (a.Orcamento && Orcamento.curvaABC ? Orcamento.curvaABC(L) : null);
if (Q && Q.linhas && Q.linhas.length) P.abc = F(Q, O);
var R = null, S = '';
if (typeof a.Cronograma !== 'undefined' && Cronograma.estimar) {
var T = Cronograma.estimar(L), U = T.totalSemanas || 1, V = (T.params && T.params.diasUteisSemana) || 5;
var W = [], X = 0, Y;
for (Y = 0; Y < U; Y++) W[Y] = 0;
(T.etapas || []).forEach(function (aa) {
X += aa.custo;
var ba = aa.inicio / V, ca = aa.fim / V, da = Math.max(0.01, ca - ba);
for (var ea = 0; ea < U; ea++) { var fa = Math.max(0, Math.min(ea + 1, ca) - Math.max(ea, ba)); if (fa > 0) W[ea] += aa.custo * (fa / da); }
});
var Z = 0, _ = X || 1; R = [];
for (Y = 0; Y < U; Y++) { Z += W[Y]; R.push(Z / _ * 100); }
S = 'Custo distribuído em ' + U + ' semanas do cronograma. Total: ' + E(X, O) + '.';
} else if (M.crono && M.crono.acumPct && M.crono.acumPct.length) {
R = M.crono.acumPct.slice();
S = 'Avanço acumulado ao longo de ' + M.crono.meses + ' meses (preço com BDI).';
}
if (R && R.length) P.curvaS = G(R, S);
var $ = z(L, M);
if ($.mo + $.mat + $.eq > 0) {
P.moMatEq = H([
{ rotulo: 'Mão de obra', valor: $.mo, cor: '#2563eb' },
{ rotulo: 'Material', valor: $.mat, cor: A.verde },
{ rotulo: 'Equipamento', valor: $.eq, cor: A.amarelo }
], O);
}
} catch (aa) { if (a.console) console.warn('[excel graficos]', aa); }
return (P.abc || P.curvaS || P.moMatEq) ? P : null;
}
function J(L, M, N) {
var O = N.num, P = N.fmtNum, Q = N.empresa || "";
var R = N.credito || "";
var S = O(M.bdi && M.bdi.percentual) || 0;
var T = Array.isArray(M.etapas) ? M.etapas : [];
var U = T.some(function (Ie) { return Ie && Ie.opcional; });
var V = 'adicional opcional (fora do valor total da proposta)';
var W = a.Arred || (function () {
if (typeof require !== "function") return null;
try { return require("./arredondamento.js"); } catch (Ie) { return null; }
})();
var X = (a.Orcamento && Orcamento.garantirConfig)
? Orcamento.garantirConfig(M)
: { arredondamento: "truncar2", bdiIncidencia: "unitario" };
var Y = X.arredondamento, Z = X.bdiIncidencia;
var _ = function (Ie) { return W ? W.valor(Ie, Y) : O(Ie); };
var $ = function (Ie) { return W ? W.unitario(Ie, Y) : O(Ie); };
var aa = (a.Orcamento && Orcamento.calcular) ? Orcamento.calcular(M) : null;
var ba = function (Ie) {
return (typeof Util !== 'undefined' && Util.unidadeDe) ? (Util.unidadeDe(Ie, M) || 'un') : (Ie || 'un');
};
var ca = {};
if (aa) aa.linhas.forEach(function (Ie) { ca[Ie.etapaIdx + "|" + Ie.itemIdx] = Ie; });
function da(Ie, Je) {
if (Y === "nenhum") return Ie;
var Ke = (Y === "truncar2") || (Je && Y === "arred2truncpu");
return (Ke ? "TRUNC(" : "ROUND(") + Ie + ",2)";
}
var ea = function (Ie) { return da(Ie, false); };
var fa = function (Ie) { return da(Ie, true); };
var ga = (Z !== "final");
var ha = O(M.bdiDiferenciado && M.bdiDiferenciado.percentual) || 0;
var ia = ga && ha > 0 && T.some(function (Ie) { return Ie && Array.isArray(Ie.itens) && Ie.itens.some(function (Je) { return Je && Je.bdiDiferenciado === true; }); });
var ja = "p_BDIDIF";
var ka = null, la = 0;
var ma = new L.Workbook();
ma.creator = N.creator || Q || "Orçamento"; ma.created = M.criadoEm ? new Date(M.criadoEm) : undefined;
ma.calcProperties = { fullCalcOnLoad: true };
ma.definedNames.add(e, f);
if (ia) ma.definedNames.add("'" + b + "'!$D$6", ja);
var na = ma.addWorksheet(b, { properties: { tabColor: { argb: r } } });
var oa = ma.addWorksheet(c, { properties: { tabColor: { argb: o } }, views: [{ state: 'frozen', ySplit: 6 }] });
var pa = ma.addWorksheet(d, { properties: { tabColor: { argb: n } }, views: [{ state: 'frozen', ySplit: 6 }] });
var qa = N.abc, ra = N.crono, sa = N.insumosMap;
var ta = N.secoes || {};
var ua = function (Ie) { return ta[Ie] === false; };
if (ua('curvaAbc')) qa = null;
if (ua('cronograma')) ra = null;
if (ua('quantitativos')) sa = null;
var va = ra ? ma.addWorksheet('Parâmetros', { properties: { tabColor: { argb: 'FFF59E0B' } }, views: [{ state: 'frozen', ySplit: 5 }] }) : null;
var wa = sa ? ma.addWorksheet("Insumos", { properties: { tabColor: { argb: 'FF0EA5E9' } }, views: [{ state: 'frozen', ySplit: 5 }] }) : null;
var xa = qa ? ma.addWorksheet("Curva ABC", { properties: { tabColor: { argb: 'FFF59E0B' } }, views: [{ state: 'frozen', ySplit: 7 }] }) : null;
var ya = ra ? ma.addWorksheet("Cronograma", { properties: { tabColor: { argb: 'FF8B5CF6' } }, views: [{ state: 'frozen', ySplit: 4 }] }) : null;
var za = (M.config && M.config.memorial) || null;
var Aa = !!(za && Number(za.v) >= 2);
var Ba = !Aa || za.excel !== false;
pa.columns = [{ width: 6 }, { width: 12 }, { width: 11 }, { width: 50 }, { width: 7 }, { width: 10 }, { width: 14 }, { width: 15 }, { width: 14 }, { width: 16 }];
pa.mergeCells('A1:J1'); pa.getCell('A1').value = Q; pa.getCell('A1').font = { bold: true, size: 14, color: { argb: n } };
pa.mergeCells('A2:J2'); pa.getCell('A2').value = 'PLANILHA ORÇAMENTÁRIA ANALÍTICA — ' + (M.numero || '') + (M.nome ? ' · ' + M.nome : ''); pa.getCell('A2').font = { bold: true, size: 11 };
pa.mergeCells('A3:J3'); pa.getCell('A3').value = 'Cliente: ' + ((M.cliente && M.cliente.nome) || '-') + '   |   Obra: ' + ((M.obra && M.obra.nome) || '-') + (M.obra && M.obra.local ? ' (' + M.obra.local + ')' : ''); pa.getCell('A3').font = { size: 9, color: { argb: t } };
var Ca = (Orcamento.ressalvaBasesTexto ? Orcamento.ressalvaBasesTexto(M) : '');
pa.mergeCells('A4:J4'); pa.getCell('A4').value = Orcamento.basesUsadasTexto(M) + '   |   BDI ' + P(S, 2) + '%   |   ' + (M.desonerado ? 'Desonerado' : 'Não desonerado'); pa.getCell('A4').font = { italic: true, size: 9, color: { argb: 'FF94A3B8' } };
if (Ca) {
pa.mergeCells('A5:J5'); pa.getCell('A5').value = Ca;
pa.getCell('A5').font = { italic: true, bold: true, size: 9, color: { argb: 'FFB45309' } };
}
var Da = 6, Ea = ['Item', 'Código', 'Fonte', 'Descrição', 'Und', 'Qtd', 'Custo Unit', 'Custo Total',
ga ? 'Preço Unit c/BDI' : 'Preço Unit (BDI no final)', ga ? 'Preço Total c/BDI' : 'Preço Total (BDI no final)'];
Ea.forEach(function (Ie, Je) { w(pa.getRow(Da).getCell(Je + 1)); pa.getRow(Da).getCell(Je + 1).value = Ie; });
pa.getRow(Da).getCell(11).value = 'Etapa';
pa.getColumn(11).width = 14; pa.getColumn(11).hidden = true;
if (Ba) {
pa.getRow(Da).getCell(12).value = 'Memória de cálculo';
w(pa.getRow(Da).getCell(12));
pa.getColumn(12).width = 60;
}
var Fa = Da + 1, Ga = 0, Ha = [], Ia = [], Ja = [], Ka = 0, La = 0;
var Ma = z(M, { num: O, insumosMap: sa, catCol: N.catCol || null });
var Na = Ma.mo, Oa = Ma.mat, Pa = Ma.eq;
var Qa = [];
T.forEach(function (Ie, Je) {
var Ke = (Je + 1) + '|' + (Ie.codigo || Ie.nome || 'Etapa');
pa.mergeCells('A' + Fa + ':J' + Fa);
var Le = pa.getCell('A' + Fa); Le.value = (Je + 1) + '  ' + (Ie.nome || 'Etapa') + (Ie.opcional ? '  —  ' + V : ''); Le.font = { bold: true, color: { argb: q } }; Le.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: o } }; Le.border = v();
Fa++;
var Me = Fa, Ne = 0, Oe = 0, Pe = null;
var Qe = {};
(Array.isArray(Ie.subetapas) ? Ie.subetapas : []).forEach(function (Te) { Qe[Te.id] = Te.nome || 'Sub etapa'; });
(Array.isArray(Ie.itens) ? Ie.itens : []).forEach(function (Te, Ue) {
var Ve = ca[Je + "|" + Ue];
var We = (Te.subEtapaId && Qe[Te.subEtapaId]) ? Te.subEtapaId : "";
if (We !== Pe) {
Pe = We;
if (We) {
var Xe = pa.getRow(Fa);
pa.mergeCells('A' + Fa + ':J' + Fa);
var Ye = pa.getCell('A' + Fa);
Ye.value = '     ' + ((Ve && Ve.subNumero) || '') + '  ' + Qe[We];
Ye.font = { bold: true, italic: true, size: 10, color: { argb: n } };
Ye.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF6D9ABB' } };
Ye.border = v(); Ye.alignment = { indent: 1 };
Fa++;
}
}
Ga++; var Ze = pa.getRow(Fa);
var _e = O(Te.quantidade), $e = O(Te.custoUnitario);
var af = ca[Je + "|" + Ue];
var bf = af ? af.custoTotal : _(_e * $($e));
var cf = ia && Te.bdiDiferenciado === true;
var df = cf ? ja : f;
var ef = af ? af.precoUnit : (ga ? $($e * (1 + (cf ? ha : S) / 100)) : $($e));
var ff = af ? af.precoTotal : _(_e * ef);
Ne += bf; Oe += ff;
Ze.getCell(1).value = (af && af.numero) ? af.numero : ((Je + 1) + '.' + (Ue + 1));
Ze.getCell(2).value = Te.codigo || '';
var gf = Te.baseFonte || Te.origem || '';
Ze.getCell(3).value = (!gf || gf === 'PROPRIO') ? 'Própria' : (gf === 'OUTRA' ? 'Outra'
: ((typeof Bases !== 'undefined' && Bases.rotuloCurto) ? Bases.rotuloCurto(gf) : gf));
Ze.getCell(4).value = Te.descricao || '';
Ze.getCell(5).value = ba(Te.unidade);
Ze.getCell(6).value = _e;
Ze.getCell(7).value = $e;
Ze.getCell(8).value = { formula: ea('F' + Fa + '*' + fa('G' + Fa)), result: bf };
Ze.getCell(9).value = { formula: ga ? fa('G' + Fa + '*(1+' + df + '/100)') : fa('G' + Fa), result: ef };
Ze.getCell(10).value = { formula: (ga && Y === 'arred2puexato') ? ea('F' + Fa + '*G' + Fa + '*(1+' + df + '/100)') : ea('F' + Fa + '*I' + Fa), result: ff };
Ze.getCell(11).value = Ke;
if (Ba && Te.memoriaCalculo) {
Ze.getCell(12).value = String(Te.memoriaCalculo);
Ze.getCell(12).alignment = { wrapText: true, vertical: 'top' };
Ze.getCell(12).font = { size: 9, color: { argb: t } };
Ze.getCell(12).border = v();
}
Qa.push({ r: Fa, etapa: Ke, n: Ga, num: (af && af.numero) || ((Je + 1) + '.' + (Ue + 1)), qt: _e, cu: $e, ct: bf, pu: ef, pt: ff, it: Te });
Ze.getCell(6).numFmt = l;
[7, 8, 9, 10].forEach(function (nf) { Ze.getCell(nf).numFmt = k; });
Ze.getCell(3).alignment = { horizontal: 'center' };
for (var hf = 1; hf <= 10; hf++) { Ze.getCell(hf).border = v(); if (Ga % 2 === 0) Ze.getCell(hf).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: p } }; }
[6, 7].forEach(function (nf) {
Ze.getCell(nf).protection = { locked: false };
Ze.getCell(nf).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF9E0' } };
Ze.getCell(nf).dataValidation = { type: 'decimal', operator: 'greaterThanOrEqual', formulae: [0], showErrorMessage: true, errorTitle: nf === 6 ? 'Quantidade' : 'Custo unitário', error: 'Informe um número maior ou igual a zero (use vírgula como decimal).' };
});
if (typeof Ajustes !== "undefined" && Ajustes.delta) {
var jf = Ajustes.delta(Te, "custoUnitario", $e);
var kf = Ajustes.campos(Te).filter(function (nf) { return nf.indexOf("coef:") === 0; });
if (jf || kf.length) {
var lf = Ze.getCell(7);
lf.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFDE8C8' } };
var mf = [];
if (jf) {
mf.push("Preço alterado por você.");
mf.push("Na base: " + (jf.semBase ? "sem preço coletado" : Ajustes.fmtN(jf.base, 2) +
(jf.fonte ? " (" + jf.fonte + (jf.competencia ? " " + jf.competencia : "") + ")" : "")));
mf.push("Adotado: " + Ajustes.fmtN(jf.atual, 2));
if (!jf.semBase) mf.push("Variação: " + Ajustes.fmtPct(jf.pct));
if (jf.motivo) mf.push("Justificativa: " + jf.motivo);
else if (jf.dif > 0) mf.push("Justificativa: (a registrar)");
}
if (kf.length) mf.push(kf.length + " coeficiente(s) da composição ajustado(s).");
lf.note = mf.join("\n");
}
}
Fa++;
});
var Re = Fa - 1, Se = pa.getRow(Fa);
Se.getCell(4).value = 'Subtotal — ' + (Ie.nome || 'Etapa'); Se.getCell(4).font = { bold: true };
if (Re >= Me) {
Se.getCell(8).value = { formula: 'SUM(H' + Me + ':H' + Re + ')', result: Ne };
Se.getCell(10).value = { formula: 'SUM(J' + Me + ':J' + Re + ')', result: Oe };
} else { Se.getCell(8).value = 0; Se.getCell(10).value = 0; }
[8, 10].forEach(function (Te) { Se.getCell(Te).numFmt = k; Se.getCell(Te).font = { bold: true }; Se.getCell(Te).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: s } }; });
Ha.push('H' + Fa); Ia.push('J' + Fa);
Ja.push({ nome: Ie.nome || 'Etapa', codigo: Ie.codigo || '', key: Ke, subRow: Fa, custo: Ne, venda: Oe });
Ka += Ne; La += Oe;
Fa++;
});
Ka = _(Ka);
La = ga ? _(La) : _(Ka * (1 + S / 100));
Fa++;
var Ra = Fa;
pa.getCell('D' + Fa).value = 'CUSTO DIRETO (sem BDI)'; pa.getCell('D' + Fa).font = { bold: true };
pa.getCell('H' + Fa).value = { formula: Ha.join('+') || '0', result: Ka }; pa.getCell('H' + Fa).numFmt = k; pa.getCell('H' + Fa).font = { bold: true };
Fa++; var Sa = Fa, Ta = Fa + 1;
pa.getCell('D' + Fa).value = 'BDI (' + P(S, 2) + '%)' + (ga ? ' — já embutido nos preços unitários' : ' — sobre o preço final');
pa.getCell('D' + Fa).font = { bold: true };
pa.getCell('H' + Fa).value = { formula: 'H' + Ta + '-H' + Ra, result: Math.round((La - Ka) * 100) / 100 }; pa.getCell('H' + Fa).numFmt = k;
Fa++;
pa.getCell('D' + Fa).value = 'PREÇO DE VENDA (com BDI)'; pa.getCell('D' + Fa).font = { bold: true, size: 12, color: { argb: q } }; pa.getCell('D' + Fa).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: n } };
pa.getCell('H' + Fa).value = {
formula: ga ? (Ia.join('+') || '0') : ea('H' + Ra + '*(1+' + f + '/100)'),
result: La
};
pa.getCell('H' + Fa).numFmt = k; pa.getCell('H' + Fa).font = { bold: true, size: 12, color: { argb: q } }; pa.getCell('H' + Fa).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: n } };
var Ua = Math.max(Fa + 500, 1006);
oa.columns = [{ width: 10 }, { width: 46 }, { width: 16 }, { width: 9 }, { width: 15 }, { width: 17 }, { width: 10 }];
oa.mergeCells('A1:G1'); oa.getCell('A1').value = Q; oa.getCell('A1').font = { bold: true, size: 14, color: { argb: n } };
oa.mergeCells('A2:G2'); oa.getCell('A2').value = 'PLANILHA SINTÉTICA (por etapa) — ' + (M.numero || ''); oa.getCell('A2').font = { bold: true, size: 11 };
oa.mergeCells('A3:G3'); oa.getCell('A3').value = 'Cliente: ' + ((M.cliente && M.cliente.nome) || '-') + '   |   ' + ((M.obra && M.obra.nome) || '-'); oa.getCell('A3').font = { size: 9, color: { argb: t } };
var Va = (a.Licitacao && Licitacao.identificacao) ? Licitacao.identificacao(M) : null;
if (Va) {
oa.mergeCells('A4:G4');
oa.getCell('A4').value = 'LICITAÇÃO — Órgão: ' + (Va.orgao || '-') + (Va.cnpj ? ' (CNPJ ' + Va.cnpj + ')' : '');
oa.getCell('A4').font = { bold: true, size: 9, color: { argb: n } };
oa.mergeCells('A5:G5');
oa.getCell('A5').value = [Va.processo ? 'Processo ' + Va.processo : '', Va.edital ? 'Edital/PNCP ' + Va.edital : '',
Va.sessao ? 'Sessão pública ' + Va.sessao : '', Va.modalidade || ''].filter(Boolean).join('   |   ') || 'Dados do edital não informados';
oa.getCell('A5').font = { size: 9, color: { argb: t } };
}
var Wa = ['Item', 'Etapa', 'Custo Direto', 'BDI %', 'BDI (R$)', 'Preço de Venda', 'Peso %'];
Wa.forEach(function (Ie, Je) { w(oa.getRow(6).getCell(Je + 1)); oa.getRow(6).getCell(Je + 1).value = Ie; });
var Xa = 7, Ya = Xa, Za = La;
var _a = (a.Orcamento && Orcamento.sintetico) ? Orcamento.sintetico(M) : null;
var $a = Xa + Ja.length;
var ab = _a || Ja, bb = 0;
for (var cb = 1; cb < ab.length; cb++) {
var db = _a ? ab[cb].precoVenda : ab[cb].venda;
var eb = _a ? ab[bb].precoVenda : ab[bb].venda;
if (db > eb) bb = cb;
}
function fb(Ie) {
var Je = Xa + Ie, Ke = [];
if (Je > Xa) Ke.push('SUM(F' + Xa + ':F' + (Je - 1) + ')');
if (Je < $a - 1) Ke.push('SUM(F' + (Je + 1) + ':F' + ($a - 1) + ')');
return Ke.length ? '(' + Ke.join('+') + ')' : '0';
}
Ja.forEach(function (Ie, Je) {
if (_a && _a[Je]) { Ie.custo = _a[Je].custoDireto; Ie.venda = _a[Je].precoVenda; }
else if (!ga) { Ie.venda = _(Ie.custo * (1 + S / 100)); }
var Ke = oa.getRow(Ya);
Ke.getCell(1).value = Ie.codigo || ((Je + 1) + '.0');
Ke.getCell(2).value = Ie.nome;
var Le = "'" + d + "'!$K$7:$K$" + Ua, Me = "'" + d + "'!$H$7:$H$" + Ua,
Ne = "'" + d + "'!$J$7:$J$" + Ua, Oe = '"' + String(Ie.key).replace(/"/g, '""') + '"';
Ke.getCell(3).value = { formula: 'SUMIFS(' + Me + ',' + Le + ',' + Oe + ')', result: Ie.custo };
Ke.getCell(4).value = { formula: f, result: S };
var Pe;
if (ga) Pe = 'SUMIFS(' + Ne + ',' + Le + ',' + Oe + ')';
else if (Je === bb && Ja.length > 1) Pe = 'F' + $a + '-' + fb(Je);
else Pe = ea('C' + Ya + '*(1+' + f + '/100)');
Ke.getCell(6).value = { formula: Pe, result: Ie.venda };
Ke.getCell(5).value = { formula: 'F' + Ya + '-C' + Ya, result: Math.round((Ie.venda - Ie.custo) * 100) / 100 };
Ke.getCell(3).numFmt = k; Ke.getCell(4).numFmt = m; Ke.getCell(5).numFmt = k; Ke.getCell(6).numFmt = k;
for (var Qe = 1; Qe <= 7; Qe++) { Ke.getCell(Qe).border = v(); if (Je % 2 === 1) Ke.getCell(Qe).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: p } }; }
Ya++;
});
var gb = Ya, hb = oa.getRow(Ya);
hb.getCell(2).value = 'TOTAL';
hb.getCell(3).value = { formula: 'SUM(C' + Xa + ':C' + (Ya - 1) + ')', result: Ka };
hb.getCell(6).value = {
formula: ga ? ('SUM(F' + Xa + ':F' + (Ya - 1) + ')') : ea('C' + Ya + '*(1+' + f + '/100)'),
result: Za
};
hb.getCell(5).value = { formula: 'F' + Ya + '-C' + Ya, result: Math.round((Za - Ka) * 100) / 100 };
[2, 3, 5, 6].forEach(function (Ie) { hb.getCell(Ie).font = { bold: true, color: { argb: q } }; hb.getCell(Ie).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: n } }; });
[3, 5, 6].forEach(function (Ie) { hb.getCell(Ie).numFmt = k; });
for (var ib = 0; ib < Ja.length; ib++) {
var jb = Xa + ib, kb = oa.getCell('G' + jb);
kb.value = { formula: 'F' + jb + '/$F$' + gb, result: Za ? (Ja[ib].venda / Za) : 0 };
kb.numFmt = '0.0%';
}
if (Ja.length) oa.addConditionalFormatting({ ref: 'G' + Xa + ':G' + (gb - 1), rules: [
{ type: 'dataBar', priority: 1, cfvo: [{ type: 'min' }, { type: 'max' }], color: { argb: o }, gradient: true, showValue: true, minLength: 0, maxLength: 100 }
] });
var lb = 0;
if (U) {
oa.getColumn(8).width = 30;
w(oa.getRow(6).getCell(8)); oa.getRow(6).getCell(8).value = 'Na proposta';
var mb = [], nb = (a.Orcamento && Orcamento.totais) ? Orcamento.totais(M) : null;
T.forEach(function (Ie, Je) {
if (!Ie || !Ie.opcional || !Ja[Je]) return;
mb.push('F' + (Xa + Je));
var Ke = oa.getCell('H' + (Xa + Je)); Ke.value = V; Ke.font = { italic: true, size: 9, color: { argb: 'FFB45309' } };
});
lb = gb + 1;
var ob = oa.getRow(lb), pb = oa.getRow(lb + 1);
ob.getCell(2).value = 'Adicionais opcionais (incluídos no TOTAL acima, fora do valor total da proposta)';
ob.getCell(6).value = { formula: mb.length ? mb.join('+') : '0', result: nb ? O(nb.precoOpcional) : 0 };
pb.getCell(2).value = 'Valor total da proposta (TOTAL sem os adicionais opcionais)';
pb.getCell(6).value = { formula: 'F' + gb + '-F' + lb, result: nb ? O(nb.precoObrigatorio) : 0 };
[ob, pb].forEach(function (Ie) {
Ie.getCell(2).font = { bold: true }; Ie.getCell(6).font = { bold: true }; Ie.getCell(6).numFmt = k;
[2, 6].forEach(function (Je) { Ie.getCell(Je).border = v(); });
});
}
na.columns = [{ width: 30 }, { width: 58 }];
na.mergeCells('A1:B1'); na.getCell('A1').value = Q; na.getCell('A1').font = { bold: true, size: 16, color: { argb: n } };
na.mergeCells('A2:B2'); na.getCell('A2').value = 'RESUMO DO ORÇAMENTO — ' + (M.numero || '') + (M.nome ? ' · ' + M.nome : ''); na.getCell('A2').font = { bold: true, size: 11, color: { argb: t } };
var qb = M.atualizadoEm ? new Date(M.atualizadoEm) : new Date();
na.mergeCells('A3:B3');
na.getCell('A3').value = 'Emissão ' + qb.toLocaleDateString('pt-BR') + (M.competenciaSinapi ? '   ·   Competência SINAPI ' + String(M.competenciaSinapi).replace(/^(\d{4})-(\d{2})$/, '$2/$1') : '') + (M.uf ? ' · ' + M.uf : '') + '   ·   ' + (M.desonerado ? 'Desonerado' : 'Não desonerado');
na.getCell('A3').font = { italic: true, size: 9, color: { argb: 'FF94A3B8' } };
function rb(Ie, Je, Ke, Le, Me) {
Me = Me || {};
var Ne = na.getCell('A' + Ie), Oe = na.getCell('B' + Ie);
Ne.value = Je; Ne.font = { bold: true, color: { argb: Me.head ? q : n } };
Ne.alignment = { vertical: 'top' };
Oe.value = Ke; if (Le) Oe.numFmt = Le;
Oe.font = { bold: !!Me.bold || !!Me.head, size: Me.size || 11, color: { argb: Me.head ? q : 'FF1E293B' } };
Oe.alignment = { wrapText: typeof Ke === 'string', vertical: 'top' };
if (Me.head) { Ne.fill = Oe.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: n } }; }
Ne.border = Oe.border = v();
}
rb(4, 'Cliente', (M.cliente && M.cliente.nome) || '-');
rb(5, 'Obra / Local', ((M.obra && M.obra.nome) || '-') + (M.obra && M.obra.local ? ' — ' + M.obra.local : ''));
rb(6, 'BDI (%)  ⟵ edite aqui', S, '0.00');
na.getCell('B6').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: u } }; na.getCell('B6').font = { bold: true };
na.getCell('B6').protection = { locked: false };
na.getCell('B6').dataValidation = { type: 'decimal', operator: 'between', formulae: [0, 100], showErrorMessage: true, errorTitle: 'BDI (%)', error: 'BDI em porcentagem, entre 0 e 100 (ex.: 24,5).' };
if (ia) {
na.getColumn(3).width = 34; na.getColumn(4).width = 12;
var sb = na.getCell('C6'), tb = na.getCell('D6');
sb.value = 'BDI diferenciado (%)  ⟵ edite aqui'; sb.font = { bold: true, color: { argb: n } };
tb.value = ha; tb.numFmt = '0.00';
tb.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: u } }; tb.font = { bold: true };
tb.protection = { locked: false }; sb.border = tb.border = v();
tb.dataValidation = { type: 'decimal', operator: 'between', formulae: [0, 100], showErrorMessage: true, errorTitle: 'BDI diferenciado (%)', error: 'BDI em porcentagem, entre 0 e 100.' };
}
rb(7, 'Bases de preços', Orcamento.basesUsadasTexto(M));
rb(8, 'Nº de etapas / itens', T.length + ' / ' + Ga);
var ub = X.licitacao || {};
function vb(Ie) {
var Je = String(Ie || "").match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
return Je ? (Je[3] + "/" + Je[2] + "/" + Je[1] + (Je[4] ? " " + Je[4] + ":" + Je[5] : "")) : "";
}
if (ub.ativo) {
rb(9, 'Licitação', [ub.tipo || 'Modalidade não informada',
ub.processo ? 'Processo ' + ub.processo : '',
vb(ub.abertura) ? 'Abertura ' + vb(ub.abertura) : '',
X.categoria ? 'Categoria: ' + X.categoria : ''].filter(Boolean).join('  ·  '));
} else {
var wb = N.cronoAgente, xb = function (Ie) { return (Ie && Ie.toLocaleDateString) ? Ie.toLocaleDateString('pt-BR') : ''; };
var yb = vb(X.prazoEntrega) ? 'entrega ' + vb(X.prazoEntrega)
: ((wb && wb.etapas && wb.etapas.length) ? 'prazo estimado ' + wb.totalDias + ' dias úteis (~' + wb.totalSemanas + ' semanas) · ' + xb(wb.dataInicio) + ' → ' + xb(wb.dataFim) + ' (aba Gantt)' : '');
if (X.categoria || yb) rb(9, 'Categoria / prazo', [X.categoria || '—', yb].filter(Boolean).join('  ·  '));
}
rb(10, 'Custo Direto (sem BDI)', { formula: j(c, 'C' + gb), result: Ka }, k, { bold: true });
rb(11, 'BDI (R$)', { formula: 'B12-B10', result: Math.round((Za - Ka) * 100) / 100 }, k, { bold: true });
var zb = (a.Orcamento && Orcamento.avisoTotalParcial) ? Orcamento.avisoTotalParcial(M) : '';
rb(12, zb ? 'PREÇO DE VENDA — ' + zb : 'PREÇO DE VENDA', { formula: j(c, 'F' + gb), result: Za }, k, { head: true, bold: true, size: 13 });
if (lb) {
var Ab = (a.Orcamento && Orcamento.totais) ? Orcamento.totais(M) : null;
rb(16, 'Adicionais opcionais (no preço acima)', { formula: j(c, 'F' + lb), result: Ab ? O(Ab.precoOpcional) : 0 }, k, { bold: true });
na.getCell('B16').note = 'Etapas marcadas como adicional opcional: estão somadas no PREÇO DE VENDA, mas a proposta as imprime FORA do valor total. Valor total da proposta: Sintética, linha ' + (lb + 1) + '.';
}
rb(13, 'Critério de arredondamento', (W ? W.rotulo(Y) : Y) + (W && W.ehPadraoTcu(Y) ? '  (Padrão do TCU)' : '')
+ ' · BDI ' + (ga ? 'no preço unitário' : 'no preço final'));
na.getCell('A14').value = 'Dica: as células AMARELAS são editáveis (BDI aqui · Qtd e Custo na Analítica · % em Parâmetros · Dias, Início e regime na aba Gantt) — tudo recalcula sozinho. A planilha é protegida só contra edição acidental (senha: raeng). Detalhes na aba Leia-me.';
na.mergeCells('A14:B15'); na.getCell('A14').font = { italic: true, size: 9, color: { argb: 'FF94A3B8' } }; na.getCell('A14').alignment = { wrapText: true, vertical: 'top' };
if (sa) {
var Bb = (Na + Oa + Pa) || 1;
na.mergeCells('A17:B17'); na.getCell('A17').value = 'COMPOSIÇÃO DE CUSTO (MO / MAT / EQ)'; na.getCell('A17').font = { bold: true, color: { argb: n } };
rb(18, 'Mão de obra — ' + P(Na / Bb * 100, 1) + '%', Na, k);
rb(19, 'Material — ' + P(Oa / Bb * 100, 1) + '%', Oa, k);
rb(20, 'Equipamento — ' + P(Pa / Bb * 100, 1) + '%', Pa, k);
var Cb = [];
if (Ma.nItem) Cb.push(Ma.nItem + ' pelas parcelas do item');
if (Ma.nAna) Cb.push(Ma.nAna + ' pela base analítica' + (N.analiticoComp ? ' (' + N.analiticoComp + ')' : ''));
if (Ma.nMat) Cb.push(Ma.nMat + ' sem composição (→ material)');
na.getCell('A21').value = 'Procedência da quebra (' + Ma.n + ' itens): ' + (Cb.join(' · ') || '—') + '. Valores da emissão.';
na.mergeCells('A21:B21'); na.getCell('A21').font = { italic: true, size: 8, color: { argb: 'FF94A3B8' } }; na.getCell('A21').alignment = { wrapText: true, vertical: 'top' };
}
var Db = (M.bdi && M.bdi.params) || {};
var Eb = [
['AC — Administração Central', Db.AC], ['S — Seguros', Db.S], ['R — Riscos', Db.R],
['G — Garantias', Db.G], ['DF — Despesas Financeiras', Db.DF], ['L — Lucro', Db.L],
['I — Impostos (PIS/COFINS/ISS/CPRB)', Db.I]
];
var Fb = Eb.some(function (Ie) { return O(Ie[1]) > 0; });
var Gb = sa ? 23 : 17;
na.mergeCells('A' + Gb + ':B' + Gb);
na.getCell('A' + Gb).value = 'COMPOSIÇÃO DO BDI — Acórdão TCU 2.622/2013';
na.getCell('A' + Gb).font = { bold: true, color: { argb: n } };
var Hb = Gb + 1;
Eb.forEach(function (Ie, Je) {
rb(Hb + Je, Ie[0], Fb ? O(Ie[1]) / 100 : '[PREENCHER]', Fb ? '0.00%' : null);
if (Fb) {
var Ke = na.getCell('B' + (Hb + Je));
Ke.protection = { locked: false };
Ke.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF9E0' } };
}
});
var Ib = Hb + Eb.length;
if (Fb) {
var Jb = 'B' + Hb, Kb = 'B' + (Hb + 1), Lb = 'B' + (Hb + 2), Mb = 'B' + (Hb + 3),
Nb = 'B' + (Hb + 4), Ob = 'B' + (Hb + 5), Pb = 'B' + (Hb + 6);
var Qb = '(1+' + Jb + '+' + Kb + '+' + Lb + '+' + Mb + ')*(1+' + Nb + ')*(1+' + Ob + ')/(1-' + Pb + ')-1';
var Rb = (1 + (O(Db.AC) + O(Db.S) + O(Db.R) + O(Db.G)) / 100) * (1 + O(Db.DF) / 100) * (1 + O(Db.L) / 100) / (1 - O(Db.I) / 100) - 1;
rb(Ib, 'BDI pela fórmula TCU', { formula: Qb, result: Rb }, '0.00%', { bold: true });
rb(Ib + 1, 'BDI aplicado (B6)', { formula: '$B$6/100', result: S / 100 }, '0.00%', { bold: true });
if (Math.abs(Rb * 100 - S) > 0.05) {
na.mergeCells('A' + (Ib + 2) + ':B' + (Ib + 2));
na.getCell('A' + (Ib + 2)).value = '⚠ BDI aplicado difere da fórmula TCU com estas parcelas — revise antes de licitar.';
na.getCell('A' + (Ib + 2)).font = { italic: true, size: 8, color: { argb: 'FFDC2626' } };
}
} else {
na.mergeCells('A' + Ib + ':B' + Ib);
na.getCell('A' + Ib).value = 'Modelo de BDI sem parcelas detalhadas — preencha conforme o Acórdão TCU 2.622/2013.';
na.getCell('A' + Ib).font = { italic: true, size: 8, color: { argb: 'FF94A3B8' } };
}
la = Ib + (Fb ? 4 : 2);
if (xa) {
var Sb = { A: 'FF16A34A', B: 'FFF59E0B', C: 'FF94A3B8' };
xa.columns = [{ width: 8 }, { width: 12 }, { width: 48 }, { width: 7 }, { width: 10 }, { width: 15 }, { width: 9 }, { width: 10 }];
xa.mergeCells('A1:H1'); xa.getCell('A1').value = Q; xa.getCell('A1').font = { bold: true, size: 14, color: { argb: n } };
xa.mergeCells('A2:H2'); xa.getCell('A2').value = 'CURVA ABC — ' + (M.numero || ''); xa.getCell('A2').font = { bold: true, size: 11 };
['Classe', 'Itens', 'Valor', '% do total'].forEach(function (Ie, Je) { var Ke = xa.getRow(4).getCell(Je + 1); Ke.value = Ie; Ke.font = { bold: true, color: { argb: t } }; });
var Tb = (qa.linhas || []).length, Ub = 9, Vb = 8 + Tb;
var Wb = '$A$' + Ub + ':$A$' + Vb, Xb = '$F$' + Ub + ':$F$' + Vb;
['A', 'B', 'C'].forEach(function (Ie, Je) {
var Ke = 5 + Je, Le = (qa.resumo && qa.resumo[Ie]) || { qtd: 0, valor: 0, pct: 0 };
xa.getCell('A' + Ke).value = 'Classe ' + Ie; xa.getCell('A' + Ke).font = { bold: true, color: { argb: Sb[Ie] } };
xa.getCell('B' + Ke).value = { formula: 'COUNTIF(' + Wb + ',"' + Ie + '")', result: Le.qtd };
xa.getCell('C' + Ke).value = { formula: 'SUMIFS(' + Xb + ',' + Wb + ',"' + Ie + '")', result: O(Le.valor) }; xa.getCell('C' + Ke).numFmt = k;
xa.getCell('D' + Ke).value = { formula: 'C' + Ke + '/SUM(' + Xb + ')', result: O(Le.pct) / 100 }; xa.getCell('D' + Ke).numFmt = '0.0%';
});
var Yb = 8, Zb = ['Classe', 'Código', 'Descrição', 'Und', 'Qtd', 'Custo Total', '%', '% Acum.'];
Zb.forEach(function (Ie, Je) { w(xa.getRow(Yb).getCell(Je + 1)); xa.getRow(Yb).getCell(Je + 1).value = Ie; });
var _b = qa.linhas || [], $b = Yb + _b.length;
var ac = {};
_b.forEach(function (Ie) { var Je = String(Ie.codigo || '').toLowerCase(); ac[Je] = (ac[Je] || 0) + 1; });
var bc = 'SUM($F$' + (Yb + 1) + ':$F$' + $b + ')';
var cc = Yb + 1;
_b.forEach(function (Ie, Je) {
var Ke = xa.getRow(cc);
var Le = String(Ie.codigo || '');
var Me = Le && Le !== '—' && Le !== '-' && ac[Le.toLowerCase()] === 1 && !/[*?~]/.test(Le);
var Ne = (cc === Yb + 1) ? 'G' + cc : 'H' + (cc - 1) + '+G' + cc;
Ke.getCell(1).value = { formula: 'IF(H' + cc + '<=0.8,"A",IF(H' + cc + '<=0.95,"B","C"))', result: Ie.classe };
Ke.getCell(1).alignment = { horizontal: 'center' }; Ke.getCell(1).font = { bold: true, color: { argb: Sb[Ie.classe] || n } };
Ke.getCell(2).value = Ie.codigo || ''; Ke.getCell(3).value = Ie.descricao || ''; Ke.getCell(4).value = ba(Ie.unidade) || '';
Ke.getCell(5).value = O(Ie.quantidade); Ke.getCell(5).numFmt = l;
Ke.getCell(6).value = Me
? { formula: "SUMIFS('" + d + "'!$H$7:$H$" + Ua + ",'" + d + "'!$B$7:$B$" + Ua + ",B" + cc + ')', result: O(Ie.custoTotal) }
: O(Ie.custoTotal);
Ke.getCell(6).numFmt = k;
Ke.getCell(7).value = { formula: 'F' + cc + '/' + bc, result: O(Ie.pct) / 100 }; Ke.getCell(7).numFmt = '0.0%';
Ke.getCell(8).value = { formula: Ne, result: O(Ie.acumPct) / 100 }; Ke.getCell(8).numFmt = '0.0%';
for (var Oe = 1; Oe <= 8; Oe++) { Ke.getCell(Oe).border = v(); if (Je % 2 === 1) Ke.getCell(Oe).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: p } }; }
cc++;
});
if (_b.length) {
xa.autoFilter = 'A' + Yb + ':H' + $b;
xa.addConditionalFormatting({ ref: 'G' + (Yb + 1) + ':G' + $b, rules: [
{ type: 'dataBar', priority: 1, cfvo: [{ type: 'min' }, { type: 'max' }], color: { argb: 'FFF59E0B' }, gradient: true, showValue: true, minLength: 0, maxLength: 100 }
] });
}
var dc = xa.getCell('A' + ($b + 2));
dc.value = 'Ordem das linhas = emissão. Valores, %, classes e o resumo acima recalculam ao editar Qtd/Custo na Analítica. Use o filtro do cabeçalho para ver só uma classe.';
xa.mergeCells('A' + ($b + 2) + ':H' + ($b + 2));
dc.font = { italic: true, size: 8, color: { argb: 'FF94A3B8' } };
}
if (va) {
var ec = ra.meses || 0, fc = ra.etapas || [];
var gc = [{ width: 34 }];
for (var hc = 0; hc < ec; hc++) gc.push({ width: 9 });
gc.push({ width: 10 }, { width: 12 });
va.columns = gc;
va.mergeCells(1, 1, 1, ec + 3); va.getCell('A1').value = Q; va.getCell('A1').font = { bold: true, size: 14, color: { argb: n } };
va.mergeCells(2, 1, 2, ec + 3); va.getCell('A2').value = 'PARÂMETROS — MATRIZ DE DESEMBOLSO (' + ec + ' meses) — ' + (M.numero || ''); va.getCell('A2').font = { bold: true, size: 11 };
va.mergeCells(3, 1, 3, ec + 3); va.getCell('A3').value = 'Edite os % (células amarelas): o Cronograma e a Curva S recalculam sozinhos. Cada linha deve somar 100% — a coluna Check avisa.'; va.getCell('A3').font = { italic: true, size: 9, color: { argb: 'FF94A3B8' } };
var ic = ra.rotulos || null;
var jc = ['Etapa']; for (var kc = 0; kc < ec; kc++) jc.push(ic && ic[kc] ? ic[kc] : 'Mês ' + (kc + 1)); jc.push('Soma', 'Check');
jc.forEach(function (Ie, Je) { w(va.getRow(5).getCell(Je + 1)); va.getRow(5).getCell(Je + 1).value = Ie; });
fc.forEach(function (Ie, Je) {
var Ke = 6 + Je, Le = va.getRow(Ke), Me = O(Ie.total);
Le.getCell(1).value = (Ie.codigo ? Ie.codigo + ' ' : '') + (Ie.nome || 'Etapa'); Le.getCell(1).border = v();
var Ne = 0;
for (var Oe = 0; Oe < ec; Oe++) {
var Pe = Me > 0 ? O(Ie.meses[Oe]) / Me : 0;
Ne += Pe;
var Qe = Le.getCell(2 + Oe);
Qe.value = Pe; Qe.numFmt = '0.0%'; Qe.border = v();
Qe.protection = { locked: false };
Qe.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF9E0' } };
Qe.dataValidation = { type: 'decimal', operator: 'between', formulae: [0, 1], showErrorMessage: true, errorTitle: 'Percentual do mês', error: 'Digite a fração do mês em % (ex.: 30%) — entre 0% e 100%.' };
}
var Re = va.getColumn(ec + 2).letter, Se = va.getColumn(2).letter, Te = va.getColumn(ec + 1).letter;
Le.getCell(ec + 2).value = { formula: 'SUM(' + Se + Ke + ':' + Te + Ke + ')', result: Ne };
Le.getCell(ec + 2).numFmt = '0.0%'; Le.getCell(ec + 2).font = { bold: true }; Le.getCell(ec + 2).border = v();
var Ue = Math.abs(Ne - 1) <= 0.001;
Le.getCell(ec + 3).value = { formula: 'IF(ABS(' + Re + Ke + '-1)>0.001,"⚠ ≠100%","OK")', result: Ue ? 'OK' : '⚠ ≠100%' };
Le.getCell(ec + 3).font = { bold: true, color: { argb: Ue ? r : 'FFDC2626' } }; Le.getCell(ec + 3).border = v();
});
}
if (ya) {
var lc = ra.meses || 0, mc = lc + 2;
var nc = [{ width: 34 }]; for (var oc = 0; oc < lc; oc++) nc.push({ width: 13 }); nc.push({ width: 15 });
ya.columns = nc;
var pc = ya.getColumn(2).letter, qc = ya.getColumn(lc + 1).letter;
ya.mergeCells(1, 1, 1, mc); ya.getCell('A1').value = Q; ya.getCell('A1').font = { bold: true, size: 14, color: { argb: n } };
ya.mergeCells(2, 1, 2, mc); ya.getCell('A2').value = 'CRONOGRAMA FÍSICO-FINANCEIRO (' + lc + ' meses, com BDI) — ' + (M.numero || ''); ya.getCell('A2').font = { bold: true, size: 11 };
var rc = ra.rotulos || null;
var sc = 4, tc = ['Etapa']; for (var oc = 0; oc < lc; oc++) tc.push(rc && rc[oc] ? rc[oc] : 'Mês ' + (oc + 1)); tc.push('Total');
tc.forEach(function (Ie, Je) { w(ya.getRow(sc).getCell(Je + 1)); ya.getRow(sc).getCell(Je + 1).value = Ie; });
var uc = sc + 1, vc = uc;
var wc = va && (ra.etapas || []).length === Ja.length &&
(ra.etapas || []).every(function (Ie, Je) { return String(Ie.codigo || '') === String(Ja[Je].codigo || ''); });
(ra.etapas || []).forEach(function (Ie, Je) {
var Ke = ya.getRow(uc);
Ke.getCell(1).value = (Ie.codigo ? Ie.codigo + ' ' : '') + (Ie.nome || 'Etapa');
for (var Le = 0; Le < lc; Le++) {
var Me = Ke.getCell(2 + Le);
Me.value = wc
? { formula: "'" + c + "'!$F$" + (Xa + Je) + "*'Parâmetros'!" + va.getColumn(2 + Le).letter + (6 + Je), result: O(Ie.meses[Le]) }
: O(Ie.meses[Le]);
Me.numFmt = k; Me.border = v();
}
Ke.getCell(mc).value = { formula: 'SUM(' + pc + uc + ':' + qc + uc + ')', result: O(Ie.total) };
Ke.getCell(mc).numFmt = k; Ke.getCell(mc).font = { bold: true };
Ke.getCell(1).border = v(); Ke.getCell(mc).border = v();
if (Je % 2 === 1) for (var Ne = 1; Ne <= mc; Ne++) if (!Ke.getCell(Ne).fill) Ke.getCell(Ne).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: p } };
uc++;
});
var xc = uc - 1, yc = ya.getRow(uc);
yc.getCell(1).value = 'TOTAL / MÊS'; yc.getCell(1).font = { bold: true, color: { argb: q } }; yc.getCell(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: n } };
for (var oc = 0; oc < lc; oc++) {
var zc = ya.getColumn(2 + oc).letter, Ac = yc.getCell(2 + oc);
Ac.value = { formula: 'SUM(' + zc + vc + ':' + zc + xc + ')', result: O(ra.totaisMes[oc]) };
Ac.numFmt = k; Ac.font = { bold: true, color: { argb: q } }; Ac.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: n } };
}
yc.getCell(mc).value = { formula: 'SUM(' + pc + uc + ':' + qc + uc + ')', result: O(ra.total) };
yc.getCell(mc).numFmt = k; yc.getCell(mc).font = { bold: true, color: { argb: q } }; yc.getCell(mc).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: n } };
var Bc = ya.getColumn(mc).letter;
ka = "'Cronograma'!$" + Bc + '$' + uc;
var Cc = ya.getRow(uc + 1);
Cc.getCell(1).value = '% acumulado'; Cc.getCell(1).font = { bold: true, color: { argb: t } };
for (var oc = 0; oc < lc; oc++) {
var Dc = ya.getColumn(2 + oc).letter, Ec = Cc.getCell(2 + oc);
Ec.value = { formula: 'SUM($' + pc + '$' + uc + ':' + Dc + uc + ')/$' + Bc + '$' + uc, result: O(ra.acumPct[oc]) / 100 };
Ec.numFmt = '0.0%'; Ec.font = { color: { argb: t } };
}
}
if (wa) {
var Fc = { MO: 'Mão de obra', MAT: 'Material', EQ: 'Equipamento', OUTROS: 'Serviço (composição auxiliar)' };
wa.columns = [{ width: 10 }, { width: 11 }, { width: 11 }, { width: 46 }, { width: 6 }, { width: 11 }, { width: 13 }, { width: 13 }, { width: 13 }];
wa.mergeCells('A1:I1'); wa.getCell('A1').value = Q; wa.getCell('A1').font = { bold: true, size: 14, color: { argb: n } };
wa.mergeCells('A2:I2'); wa.getCell('A2').value = 'DETALHAMENTO DE COMPOSIÇÕES (INSUMOS) — ' + (M.numero || ''); wa.getCell('A2').font = { bold: true, size: 11 };
wa.mergeCells('A3:I3'); wa.getCell('A3').value = 'Cada composição (SINAPI e próprias) explodida nos seus insumos (referência analítica ' + (N.analiticoComp || '') + '). MO = mão de obra · MAT = material · EQ = equipamento.'; wa.getCell('A3').font = { italic: true, size: 9, color: { argb: 'FF94A3B8' } };
var Gc = ['Composição', 'Cód. Item', 'Tipo', 'Insumo', 'Und', 'Coef.', 'Custo Unit', 'Custo Total', 'Categoria'];
Gc.forEach(function (Ie, Je) { w(wa.getRow(5).getCell(Je + 1)); wa.getRow(5).getCell(Je + 1).value = Ie; });
var Hc = 6, Ic = {};
(T).forEach(function (Ie) {
(Array.isArray(Ie.itens) ? Ie.itens : []).forEach(function (Je) {
if (Je.origem !== 'SINAPI' && Je.origem !== 'PROPRIA' && !x(Je)) return;
var Ke = sa[String(Je.codigo)];
if (!Ke || Ic[Je.codigo]) return;
Ic[Je.codigo] = 1;
wa.mergeCells('A' + Hc + ':I' + Hc);
var Le = wa.getCell('A' + Hc); Le.value = Je.codigo + '  ' + (Ke.descricao || Je.descricao || ''); Le.font = { bold: true, color: { argb: q } }; Le.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: o } }; Le.border = v();
Hc++;
var Me = Hc, Ne = 0;
(Array.isArray(Ke.insumos) ? Ke.insumos : []).forEach(function (Pe, Qe) {
var Re = wa.getRow(Hc);
Re.getCell(1).value = Je.codigo;
Re.getCell(2).value = Pe.codigo;
Re.getCell(3).value = (Pe.tipo === 'COMPOSICAO') ? 'Sub-comp.' : 'Insumo';
Re.getCell(4).value = Pe.descricao;
Re.getCell(5).value = ba(Pe.unidade);
Re.getCell(6).value = O(Pe.coeficiente); Re.getCell(6).numFmt = '#,##0.0000';
Re.getCell(7).value = O(Pe.custoUnitario); Re.getCell(7).numFmt = k;
Re.getCell(8).value = { formula: 'F' + Hc + '*G' + Hc, result: O(Pe.custoTotal) }; Re.getCell(8).numFmt = k;
Ne += O(Pe.custoTotal);
Re.getCell(9).value = Fc[Pe.categoria] || Pe.categoria;
for (var Se = 1; Se <= 9; Se++) { Re.getCell(Se).border = v(); if (Qe % 2 === 1) Re.getCell(Se).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: p } }; }
Hc++;
});
var Oe = wa.getRow(Hc);
Oe.getCell(4).value = 'Σ  MO ' + P(Ke.custoMO, 2) + '  |  MAT ' + P(Ke.custoMAT, 2) + '  |  EQ ' + P(Ke.custoEQ, 2);
Oe.getCell(4).font = { bold: true, italic: true, color: { argb: t } };
Oe.getCell(8).value = (Hc > Me)
? { formula: 'SUM(H' + Me + ':H' + (Hc - 1) + ')', result: Ne }
: O(Ke.custoUnitario);
Oe.getCell(8).numFmt = k; Oe.getCell(8).font = { bold: true }; Oe.getCell(8).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: s } };
Hc++;
});
});
if (Hc > 6) wa.autoFilter = 'A5:I' + (Hc - 1);
}
var Jc = ua('cronograma') ? null : N.cronoAgente, Kc = null, Lc = null, Mc = false;
if (Jc && Jc.etapas && Jc.etapas.length) {
var Nc = function (Ie) { return (Ie && Ie.toLocaleDateString) ? Ie.toLocaleDateString('pt-BR') : ''; };
var Oc = function (Ie) { return new Date(Date.UTC(Ie.getFullYear(), Ie.getMonth(), Ie.getDate())); };
var Pc = Jc.totalSemanas || 1, Qc = (Jc.params && Jc.params.diasUteisSemana) || 5;
var Rc = (Jc.params && Jc.params.paralelismo != null) ? O(Jc.params.paralelismo) : 0.15;
var Sc = { nia: 1, dia: 1 };
var Tc = { dta: 1, nta: 1 };
var Uc = { nia: 'não iniciar antes de', dia: 'deve iniciar em', nid: 'não iniciar depois de',
nta: 'não terminar antes de', dta: 'deve terminar em', tae: 'terminar até', mtp: 'o mais tarde possível' };
var Vc = {}, Wc = {}, Xc = {};
Jc.etapas.forEach(function (Ie, Je) { Vc[Ie.id] = 7 + Je; Wc[Ie.id] = Ie; Xc[Ie.id] = []; });
Jc.etapas.forEach(function (Ie) { (Ie.preds || []).forEach(function (Je) { if (Xc[Je]) Xc[Je].push(Ie.id); }); });
var Yc = function (Ie, Je) {
var Ke = Ie.restricao; if (!Ke || typeof Ke.indice !== 'number') return null;
var Le = String(Ke.tipo || '');
if (Sc[Le]) return { x: String(Ke.indice), v: Ke.indice };
if (Tc[Le]) return { x: Ke.indice + '-C' + Je, v: Ke.indice - O(Ie.duracao) };
return null;
};
var Zc = function (Ie, Je) {
var Ke = [];
(Ie.preds || []).forEach(function (Me) {
var Ne = Wc[Me], Oe = Vc[Me];
if (!Ne || !Oe) return;
var Pe = Ie.predDesloc ? Ie.predDesloc[Me] : 0, Qe = Ie.predLag && Ie.predLag[Me] != null;
var Re = (Ie.predTipoRede && Ie.predTipoRede[Me]) || null;
if (Re) {
var Se = (Ie.predLagTipo && Ie.predLagTipo[Me] != null) ? Ie.predLagTipo[Me] : 0;
var Te = (Re === 'II' || Re === 'IT');
var Ue = Te ? ('E' + Oe) : ('F' + Oe), Ve = Te ? Ne.inicio : Ne.fim;
var We = Se === 0 ? '' : (Se > 0 ? '+' + Se : '-' + Math.abs(Se));
var Xe = (Re === 'TT' || Re === 'IT');
Ke.push({ x: Ue + We + (Xe ? ('-C' + Je) : ''), v: Ve + Se - (Xe ? O(Ie.duracao) : 0) });
return;
}
if (Qe) Ke.push({ x: 'F' + Oe + (Pe >= 0 ? '+' : '-') + Math.abs(Pe), v: Ne.fim + Pe });
else Ke.push({ x: 'F' + Oe + '-INT($F$4*C' + Oe + ')', v: Ne.fim - Math.floor(Rc * O(Ne.duracao)) });
});
var Le = Yc(Ie, Je);
if (Le) Ke.push(Le);
if (Ie.porExtras && Ie.porExtras.length && typeof Ie.redeEtapas === 'number' && typeof Ie.inicio === 'number' && Ie.inicio > Ie.redeEtapas) Ke.push({ x: String(Ie.inicio), v: Ie.inicio });
return Ke;
};
var _c = Jc.etapas.filter(function (Ie, Je) {
var Ke = Zc(Ie, 7 + Je);
if (!Ke.length) return false;
var Le = 0; Ke.forEach(function (Me) { if (Me.v > Le) Le = Me.v; });
return Le !== Ie.inicio;
});
var $c = !Jc.temCiclo && !_c.length;
Mc = $c;
var ad = Pc + 4, bd = 11, cd = 6 + Jc.etapas.length;
var dd = ((Jc.feriados && Jc.feriados.lista) || []);
var ed = dd.length ? ",Feriados!$A$3:$A$" + (2 + Math.max(60, dd.length + 20)) : "";
var fd = dd.length
? function (Ie) {
return 'IF($D$4>=7,_xlfn.WORKDAY.INTL($B$4,' + Ie + ',"0000000"' + ed + '),' +
'IF($D$4=6,_xlfn.WORKDAY.INTL($B$4,' + Ie + ',11' + ed + '),WORKDAY($B$4,' + Ie + ed + ')))';
}
: function (Ie) { return 'IF($D$4>=7,$B$4+' + Ie + ',IF($D$4=6,_xlfn.WORKDAY.INTL($B$4,' + Ie + ',11),WORKDAY($B$4,' + Ie + ')))'; };
var gd = function (Ie) { Ie.protection = { locked: false }; Ie.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: u } }; Ie.font = { bold: true }; Ie.border = v(); };
Kc = ma.addWorksheet("Gantt", { properties: { tabColor: { argb: 'FF0EA5E9' } }, views: [{ state: 'frozen', xSplit: 3, ySplit: 6, showGridLines: false }] });
if (dd.length) {
Lc = ma.addWorksheet("Feriados", { properties: { tabColor: { argb: 'FF94A3B8' } }, views: [{ state: 'frozen', ySplit: 2, showGridLines: false }] });
Lc.columns = [{ width: 14 }, { width: 42 }, { width: 20 }];
Lc.mergeCells('A1:C1');
Lc.getCell('A1').value = 'FERIADOS DESCONTADOS DO PRAZO — acrescente aqui os feriados da sua cidade (o Gantt recalcula sozinho)';
Lc.getCell('A1').font = { bold: true, size: 10, color: { argb: n } };
['Data', 'Feriado', 'Tipo'].forEach(function (Ie, Je) { w(Lc.getRow(2).getCell(Je + 1)); Lc.getRow(2).getCell(Je + 1).value = Ie; });
var hd = 2 + Math.max(60, dd.length + 20);
for (var id = 3; id <= hd; id++) {
var jd = dd[id - 3], kd = Lc.getRow(id);
if (jd) {
kd.getCell(1).value = new Date(Date.UTC(+jd.data.slice(0, 4), +jd.data.slice(5, 7) - 1, +jd.data.slice(8, 10)));
kd.getCell(2).value = jd.nome;
kd.getCell(3).value = jd.tipo === 'facultativo' ? 'ponto facultativo' : (jd.tipo === 'local' ? 'local (informado)' : 'nacional');
}
kd.getCell(1).numFmt = 'dd/mm/yyyy';
[1, 2, 3].forEach(function (Ie) { kd.getCell(Ie).protection = { locked: false }; kd.getCell(Ie).border = v(); });
if (!jd) kd.getCell(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: u } };
}
Lc.getCell('A' + (hd + 2)).value = 'Carnaval e Corpus Christi são ponto facultativo, não feriado nacional — entram porque a obra para. Apague a linha se a sua equipe trabalha nesses dias.';
Lc.getCell('A' + (hd + 2)).font = { italic: true, size: 8, color: { argb: t } };
Lc.mergeCells('A' + (hd + 2) + ':C' + (hd + 2));
}
var ld = [{ width: 34 }, { width: 15 }, { width: 10 }, { width: 14 }, { width: 10 }, { width: 8 }, { width: 8 }, { width: 11 }, { width: 11 }, { width: 8 }];
for (var md = 0; md < ad; md++) ld.push({ width: 3.4 });
Kc.columns = ld;
var nd = bd + ad - 1, od = Kc.getColumn(nd).letter, pd = Kc.getColumn(bd).letter;
Kc.mergeCells(1, 1, 1, nd); Kc.getCell('A1').value = Q; Kc.getCell('A1').font = { bold: true, size: 14, color: { argb: n } };
Kc.mergeCells(2, 1, 2, nd); Kc.getCell('A2').value = 'CRONOGRAMA FÍSICO / GANTT (CPM) — ' + (M.numero || '') + (M.nome ? ' · ' + M.nome : ''); Kc.getCell('A2').font = { bold: true, size: 11 };
Kc.mergeCells(3, 1, 3, nd);
var qd = _c.slice(0, 4).map(function (Ie) {
var Je = 0; Jc.etapas.forEach(function (Le, Me) { if (Le.id === Ie.id) Je = Me + 1; });
var Ke = String((Ie.restricao || {}).tipo || '');
return Je + ' ' + String(Ie.nome || '').slice(0, 40) + ' (' + (Uc[Ke] || 'data fixada numa subetapa') + ')';
}).join(' · ') + (_c.length > 4 ? ' · e mais ' + (_c.length - 4) : '');
Kc.getCell('A3').value = $c
? 'Cronograma VIVO: edite Dias (coluna C, amarela), a data de início (B4), os dias úteis por semana (D4) e o paralelismo (F4) — início, fim, folga, datas, caminho crítico e barras recalculam. "Depende de" (#nº da etapa, +/−dias de defasagem) é a rede de precedência definida no app (informativa aqui). Emissão: ' + Jc.totalDias + ' dias úteis (~' + Pc + ' semanas), ' + Nc(Jc.dataInicio) + ' → ' + Nc(Jc.dataFim) + '.'
: (Jc.temCiclo
? '⚠ A rede de precedência deste orçamento tem dependência CIRCULAR — os valores abaixo são os da emissão (fixos). Corrija a rede no app (aba Cronograma) e exporte de novo para obter o Gantt recalculável.'
: '⚠ ESTA ABA É UMA FOTO, NÃO RECALCULA. ' + _c.length + ' etapa(s) deste cronograma têm data fixada que a planilha não sabe recalcular sozinha: ' + qd + '. ' +
'Os números abaixo são os da EMISSÃO — os mesmos do PDF e da proposta, e conferem. Mexer nas células NÃO muda nada aqui: para simular outro prazo, altere no app (aba Cronograma) e exporte de novo. ' +
'Emissão: ' + Jc.totalDias + ' dias úteis (~' + Pc + ' semanas), ' + Nc(Jc.dataInicio) + ' → ' + Nc(Jc.dataFim) + '.');
Kc.getCell('A3').font = { italic: true, size: 9, color: { argb: $c ? t : 'FFB45309' } }; Kc.getCell('A3').alignment = { wrapText: true, vertical: 'top' };
Kc.getRow(3).height = 30;
var rd = function (Ie, Je) { var Ke = Kc.getCell(Ie); Ke.value = Je; Ke.font = { bold: true, size: 9, color: { argb: n } }; Ke.alignment = { horizontal: 'right', vertical: 'middle', wrapText: true }; };
rd('A4', 'Início da obra'); rd('C4', 'Dias úteis por semana'); rd('E4', 'Paralelismo');
Kc.getRow(4).height = 28;
var sd = Kc.getCell('B4'); sd.value = Oc(Jc.dataInicio); sd.numFmt = 'dd/mm/yyyy'; gd(sd);
sd.dataValidation = { type: 'date', operator: 'greaterThan', formulae: [new Date(Date.UTC(2000, 0, 1))], showErrorMessage: true, errorTitle: 'Data de início', error: 'Informe uma data (dd/mm/aaaa).' };
var td = Kc.getCell('D4'); td.value = Qc; gd(td); td.alignment = { horizontal: 'center' };
td.dataValidation = { type: 'list', allowBlank: false, formulae: ['"5,6,7"'], showErrorMessage: true, errorTitle: 'Dias úteis por semana', error: 'Use 5 (seg–sex), 6 (seg–sáb) ou 7 (corrido).' };
var ud = Kc.getCell('F4'); ud.value = Rc; ud.numFmt = '0%'; gd(ud); ud.alignment = { horizontal: 'center' };
ud.dataValidation = { type: 'decimal', operator: 'between', formulae: [0, 0.9], showErrorMessage: true, errorTitle: 'Paralelismo', error: 'Fração da etapa anterior que a seguinte já começa sobreposta: entre 0% e 90%.' };
Kc.mergeCells('G4:J4'); Kc.getCell('G4').value = 'Amarelo = editável. 5 = seg–sex · 6 = seg–sáb · 7 = corrido.'; Kc.getCell('G4').font = { italic: true, size: 8, color: { argb: 'FF94A3B8' } }; Kc.getCell('G4').alignment = { vertical: 'middle' };
rd('A5', 'Prazo total (dias úteis)'); rd('C5', 'Semanas'); rd('E5', 'Fim previsto'); rd('H5', 'Etapas críticas');
var vd = function (Ie, Je, Ke, Le) { var Me = Kc.getCell(Ie); Me.value = $c ? { formula: Je, result: Ke } : Ke; if (Le) Me.numFmt = Le; Me.font = { bold: true, color: { argb: n } }; Me.alignment = { horizontal: 'center', vertical: 'middle' }; Me.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: p } }; Me.border = v(); };
vd('B5', 'MAX(F7:F' + cd + ')', Jc.totalDias, '0');
vd('D5', 'ROUNDUP(B5/$D$4,0)', Pc, '0');
vd('F5', fd('B5'), Oc(Jc.dataFim), 'dd/mm/yyyy');
Kc.mergeCells('F5:G5');
vd('I5', 'COUNTIF(J7:J' + cd + ',"SIM")', (Jc.caminhoCritico || []).length, '0');
Kc.getRow(5).height = 40;
['Etapa', 'Categoria', 'Dias', 'Depende de', 'Início (d)', 'Fim (d)', 'Folga (d)', 'Data início', 'Data fim', 'Crítico'].forEach(function (Ie, Je) { w(Kc.getRow(6).getCell(Je + 1)); Kc.getRow(6).getCell(Je + 1).value = Ie; });
Kc.getRow(6).height = 30;
for (var wd = 0; wd < ad; wd++) {
var xd = Kc.getRow(6).getCell(bd + wd); w(xd);
xd.value = wd + 1; xd.numFmt = '"S"0'; xd.alignment = { horizontal: 'center', vertical: 'middle' };
xd.font = { bold: true, color: { argb: q }, size: 7 };
var yd = Kc.getRow(5).getCell(bd + wd), zd = Kc.getColumn(bd + wd).letter;
yd.value = $c ? { formula: '$B$4+7*(' + zd + '$6-1)', result: new Date(Oc(Jc.dataInicio).getTime() + wd * 7 * 86400000) } : new Date(Oc(Jc.dataInicio).getTime() + wd * 7 * 86400000);
yd.numFmt = 'dd/mm'; yd.font = { size: 7, color: { argb: t } }; yd.alignment = { textRotation: 90, horizontal: 'center', vertical: 'bottom' };
}
var Ad = [], Bd = {};
Jc.etapas.forEach(function (Ie, Je) {
var Ke = 7 + Je, Le = Kc.getRow(Ke);
var Me = 'FF' + String(Ie.cor || '#0EA5E9').replace('#', '').toUpperCase();
var Ne = Ie.marco ? '◆ Marco' : (Ie.categoriaNome || Ie.categoria || '');
if (!Ie.marco && !Bd[Ne]) { Bd[Ne] = Me; Ad.push(Ne); }
Le.getCell(1).value = (Ie.codigo ? Ie.codigo + ' ' : '') + Ie.nome;
Le.getCell(2).value = Ne;
var Oe = Le.getCell(3); Oe.value = O(Ie.duracao); Oe.numFmt = '0';
gd(Oe); Oe.alignment = { horizontal: 'center' };
Oe.dataValidation = { type: 'whole', operator: 'greaterThanOrEqual', formulae: [0], showErrorMessage: true, errorTitle: 'Duração', error: 'Dias úteis, inteiro ≥ 0 (0 = marco).' };
var Pe = !!(Ie.predTipoRede || Ie.predLagTipo);
Le.getCell(4).value = (Ie.preds || []).map(function ($e) {
var af = (Ie.predTipoRede && Ie.predTipoRede[$e]) || 'TI';
var bf = Pe
? ((Ie.predLagTipo && Ie.predLagTipo[$e] != null) ? Ie.predLagTipo[$e] : null)
: (Ie.predLag && Ie.predLag[$e]);
return '#' + String(Vc[$e] - 6) + (af !== 'TI' ? af : '') + (bf != null ? (bf >= 0 ? '+' : '') + bf + 'd' : '');
}).join(', ') || (Ie.preds && Ie.preds.length === 0 && Ie.predsExplicito ? '— (dia 0)' : '');
Le.getCell(4).font = { size: 9, color: { argb: t } }; Le.getCell(4).alignment = { horizontal: 'center' };
var Qe = null, Re = Zc(Ie, Ke);
if ($c && Re.length) {
Qe = 'MAX(0,' + Re.map(function ($e) { return $e.x; }).join(',') + ')';
}
Le.getCell(5).value = Qe ? { formula: Qe, result: Ie.inicio } : Ie.inicio;
Le.getCell(6).value = $c ? { formula: 'E' + Ke + '+C' + Ke, result: Ie.fim } : Ie.fim;
var Se = null;
if ($c) {
var Te = Xc[Ie.id].map(function ($e) {
var af = Wc[$e], bf = Vc[$e], cf = af.predDesloc ? af.predDesloc[Ie.id] : 0, df = af.predLag && af.predLag[Ie.id] != null;
var ef = (af.predTipoRede && af.predTipoRede[Ie.id]) || null;
if (ef) {
var ff = (af.predLagTipo && af.predLagTipo[Ie.id] != null) ? af.predLagTipo[Ie.id] : 0;
var gf = 'E' + bf + '+G' + bf + ((ef === 'TT' || ef === 'IT') ? ('+C' + bf) : '');
var hf = ff === 0 ? '' : (ff > 0 ? '-' + ff : '+' + Math.abs(ff));
var jf = (ef === 'II' || ef === 'IT') ? ('+C' + Ke) : '';
return gf + hf + jf;
}
return 'E' + bf + '+G' + bf + (df ? ((cf >= 0 ? '-' : '+') + Math.abs(cf)) : ('+INT($F$4*C' + Ke + ')'));
});
Se = 'MAX(0,MIN($B$5' + (Te.length ? ',' + Te.join(',') : '') + ')-F' + Ke + ')';
}
Le.getCell(7).value = Se ? { formula: Se, result: O(Ie.folga) } : O(Ie.folga);
Le.getCell(8).value = $c ? { formula: fd('E' + Ke), result: Oc(Ie.dataInicio) } : Oc(Ie.dataInicio);
Le.getCell(9).value = $c ? { formula: fd('F' + Ke), result: Oc(Ie.dataFim) } : Oc(Ie.dataFim);
Le.getCell(8).numFmt = Le.getCell(9).numFmt = 'dd/mm/yyyy';
Le.getCell(10).value = $c ? { formula: 'IF(G' + Ke + '=0,"SIM","")', result: Ie.critico ? 'SIM' : '' } : (Ie.critico ? 'SIM' : '');
Le.getCell(10).font = { bold: true, color: { argb: 'FFDC2626' } };
[5, 6, 7, 10].forEach(function ($e) { Le.getCell($e).alignment = { horizontal: 'center' }; Le.getCell($e).numFmt = Le.getCell($e).numFmt || '0'; });
for (var Ue = 1; Ue <= 10; Ue++) { Le.getCell(Ue).border = v(); if (Je % 2 === 1 && Ue !== 3) Le.getCell(Ue).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: p } }; }
var Ve = Math.floor(Ie.inicio / Qc), We = Math.max(Ve + 1, Math.ceil(Ie.fim / Qc));
for (var Xe = 0; Xe < ad; Xe++) {
var Ye = Le.getCell(bd + Xe); Ye.border = v();
if (!$c && Xe >= Ve && Xe < We) Ye.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: Me } };
}
if ($c) {
var Ze = pd + Ke + ':' + od + Ke;
var _e = 'AND(' + pd + '$6>INT($E' + Ke + '/$D$4),' + pd + '$6<=MAX(INT($E' + Ke + '/$D$4)+1,ROUNDUP($F' + Ke + '/$D$4,0)))';
Kc.addConditionalFormatting({ ref: Ze, rules: [
{ type: 'expression', priority: 2 * Je + 1, formulae: ['AND(' + _e + ',$J' + Ke + '="SIM")'], style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: 'FFDC2626' } } } },
{ type: 'expression', priority: 2 * Je + 2, formulae: [_e], style: { fill: { type: 'pattern', pattern: 'solid', bgColor: { argb: Me } } } }
] });
}
});
var Cd = cd + 2;
Kc.getCell('A' + Cd).value = 'LEGENDA'; Kc.getCell('A' + Cd).font = { bold: true, color: { argb: n } };
Ad.forEach(function (Ie) {
Cd++; var Je = Kc.getCell('A' + Cd); Je.value = Ie; Je.font = { bold: true, color: { argb: q }, size: 9 };
Je.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: Bd[Ie] } }; Je.alignment = { indent: 1 };
});
Cd++; var Dd = Kc.getCell('A' + Cd); Dd.value = 'Caminho crítico (folga zero)'; Dd.font = { bold: true, color: { argb: q }, size: 9 };
Dd.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFDC2626' } }; Dd.alignment = { indent: 1 };
Cd++; Kc.getCell('A' + Cd).value = '◆ Marco = etapa de duração zero (entrega, vistoria, liberação): ocupa uma célula na semana em que cai.'; Kc.getCell('A' + Cd).font = { italic: true, size: 8, color: { argb: 'FF94A3B8' } };
var Ed = (Jc.extras || []);
if (Ed.length) {
var Fd = { cliente: 'Contratante', construtora: 'Construtora', terceiro: 'Terceiro' };
Cd += 2;
Kc.getCell('A' + Cd).value = 'TAREFAS SEM PREÇO (não entram no valor nem no prazo contratual)';
Kc.getCell('A' + Cd).font = { bold: true, color: { argb: n } };
Cd++;
['Nº', 'Tarefa', 'Responsável', 'Dias', 'Depende de', 'Data início', 'Data fim'].forEach(function (Ie, Je) {
var Ke = Kc.getRow(Cd).getCell(Je + 1); w(Ke); Ke.value = Ie;
});
var Gd = {};
Jc.etapas.forEach(function (Ie, Je) { Gd[Ie.id] = String(Je + 1); });
Ed.forEach(function (Ie) { Gd[Ie.id] = String(Ie.numero || ''); });
Ed.forEach(function (Ie) {
Cd++;
var Je = Kc.getRow(Cd);
Je.getCell(1).value = String(Ie.numero || '');
Je.getCell(2).value = String(Ie.nome || '');
Je.getCell(3).value = Fd[Ie.resp] || String(Ie.resp || '');
Je.getCell(4).value = Ie.marco ? 0 : O(Ie.duracao); Je.getCell(4).numFmt = '0';
Je.getCell(5).value = (Ie.preds || []).map(function (Le) {
var Me = (Ie.predTipo && Ie.predTipo[Le]) || 'TI', Ne = Ie.predLag && Ie.predLag[Le];
return '#' + (Gd[Le] || '?') + (Me !== 'TI' ? Me : '') + (Ne ? (Ne > 0 ? '+' : '') + Ne + 'd' : '');
}).join(', ') || 'início da obra';
Je.getCell(6).value = Ie.dataInicio ? Oc(Ie.dataInicio) : null;
Je.getCell(7).value = Ie.dataFim ? Oc(Ie.dataFim) : null;
Je.getCell(6).numFmt = Je.getCell(7).numFmt = 'dd/mm/yyyy';
[1, 4, 6, 7].forEach(function (Le) { Je.getCell(Le).alignment = { horizontal: 'center' }; });
for (var Ke = 1; Ke <= 7; Ke++) Je.getCell(Ke).border = v();
});
Cd++;
Kc.mergeCells('A' + Cd + ':' + od + Cd);
Kc.getCell('A' + Cd).value = 'Estas linhas ocupam PRAZO e não têm valor no orçamento (liberação de área, aprovação, vistoria, comissionamento). ' +
'Elas não entram no prazo total de B5, no desembolso nem na medição — e não são recalculadas por fórmula: as datas acima são as que o app calculou. ' +
'Quando uma delas SEGURA uma etapa, o início que ela impõe entra na fórmula da etapa como número fixo: mexer nas durações aqui não move a tarefa sem preço — para isso, reexporte do app.' +
(Jc.totalDiasComExtras != null ? ' Com elas, a obra vai até o dia útil ' + Jc.totalDiasComExtras + '.' : '');
Kc.getCell('A' + Cd).font = { italic: true, size: 8, color: { argb: 'FF94A3B8' } };
Kc.getCell('A' + Cd).alignment = { wrapText: true, vertical: 'top' };
}
Cd++; Kc.mergeCells('A' + Cd + ':' + od + Cd);
Kc.getCell('A' + Cd).value = 'Início/Fim/Folga em dias úteis contados a partir de B4 (dia 0). Folga = quanto a etapa pode atrasar sem mudar o fim da obra. As barras têm ' + ad + ' semanas de largura (' + Pc + ' da emissão + 4 de reserva); se o prazo passar disso, aumente a área ou reexporte do app. A curva S da aba Gráficos e a matriz de desembolso (Parâmetros/Cronograma) são da emissão e não seguem esta aba.';
Kc.getCell('A' + Cd).font = { italic: true, size: 8, color: { argb: 'FF94A3B8' } }; Kc.getCell('A' + Cd).alignment = { wrapText: true, vertical: 'top' };
Kc.getRow(Cd).height = 36;
}
var Hd = N.graficos;
if (Hd && (ua('curvaAbc') || ua('cronograma'))) {
Hd = { abc: ua('curvaAbc') ? null : Hd.abc, curvaS: ua('cronograma') ? null : Hd.curvaS, moMatEq: Hd.moMatEq };
}
if (Hd && (Hd.abc || Hd.curvaS || Hd.moMatEq)) {
var Id = ma.addWorksheet("Gráficos", { properties: { tabColor: { argb: 'FFEC4899' } } });
Id.columns = [{ width: 3 }, { width: 130 }];
Id.mergeCells('A1:B1'); Id.getCell('A1').value = Q; Id.getCell('A1').font = { bold: true, size: 16, color: { argb: n } };
Id.mergeCells('A2:B2'); Id.getCell('A2').value = 'GRÁFICOS DO ORÇAMENTO — ' + (M.numero || '') + (M.nome ? ' · ' + M.nome : ''); Id.getCell('A2').font = { bold: true, size: 11, color: { argb: t } };
var Jd = 900, Kd = 4;
function b64(Ie) { return String(Ie).replace(/^data:image\/png;base64,/, ''); }
function embutir(Ie, Je, Ke) {
if (!Je) return;
var Le = Id.getCell('B' + Kd);
Le.value = Ie; Le.font = { bold: true, size: 12, color: { argb: n } };
Kd += 1;
var Me = ma.addImage({ base64: b64(Je), extension: 'png' });
Id.addImage(Me, { tl: { col: 1, row: Kd - 1 }, ext: { width: Jd, height: Ke } });
Kd += Math.ceil(Ke / 15) + 2;
}
embutir('Curva ABC (Pareto)', Hd.abc, 460);
embutir('Curva S — avanço físico-financeiro', Hd.curvaS, 420);
embutir('Composição de custo (MO / MAT / EQ)', Hd.moMatEq, 420);
}
var Ld = M.atualizadoEm ? new Date(M.atualizadoEm) : new Date();
var Md = 'Bases de preços: ' + Orcamento.basesUsadasTexto(M) + ' — ' +
(M.desonerado ? 'desonerado' : 'não desonerado') + '   ·   Emissão: ' + Ld.toLocaleDateString('pt-BR');
function Nd(Ie, Je, Ke) {
if (!Ie) return;
var Le = Ie.getCell('A' + Je);
if (Le.value) return;
try { Ie.mergeCells('A' + Je + ':' + Ke + Je); } catch (Me) {}
Le.value = Md; Le.font = { italic: true, size: 8, color: { argb: 'FF94A3B8' } };
}
Nd(oa, 4, 'G'); Nd(xa, 3, 'H'); Nd(wa, 4, 'I');
if (ya) Nd(ya, 3, ya.getColumn((ra.meses || 0) + 2).letter);
var Od = null, Pd = (Ba && !ua('memoriaCalculo')) ? Qa.filter(function (Ie) { return Ie.it && Ie.it.memoriaCalculo; }) : [];
var Qd = [];
if (Ba && !ua('memoriaCalculo')) {
try {
var Rd = {};
Qa.forEach(function (Ie) {
var Je = Ie.it || {};
if (String(Je.baseFonte || Je.origem || "").toUpperCase().indexOf("PROPRI") !== 0) return;
if (Rd[Je.codigo]) return;
Rd[Je.codigo] = 1;
var Ke = (typeof Bases !== "undefined" && Bases.obter) ? Bases.obter("PROPRIA", Je.codigo) : null;
((Ke && Ke.insumos) || []).forEach(function (Le) {
if (!Le || !Le.memoria) return;
Qd.push({ comp: Je.codigo, compDesc: Je.descricao || "", ins: Le.codigo || "",
insDesc: Le.descricao || "", coef: Number(Le.coeficiente) || 0, memoria: String(Le.memoria) });
});
});
} catch (Ie) { Qd = []; }
}
if (Pd.length || Qd.length) {
Od = ma.addWorksheet('Memória de Cálculo', { properties: { tabColor: { argb: 'FF8B5CF6' } } });
Od.columns = [{ width: 6 }, { width: 12 }, { width: 44 }, { width: 6 }, { width: 10 }, { width: 70 }];
Od.mergeCells('A1:F1'); Od.getCell('A1').value = Q; Od.getCell('A1').font = { bold: true, size: 14, color: { argb: n } };
Od.mergeCells('A2:F2'); Od.getCell('A2').value = 'MEMÓRIA DE CÁLCULO DE QUANTITATIVOS — ' + (M.numero || ''); Od.getCell('A2').font = { bold: true, size: 11 };
Nd(Od, 3, 'F');
['Item', 'Código', 'Descrição', 'Und', 'Qtd', 'Memória de cálculo'].forEach(function (Ie, Je) { w(Od.getRow(5).getCell(Je + 1)); Od.getRow(5).getCell(Je + 1).value = Ie; });
var Sd = 6;
Pd.forEach(function (Ie, Je) {
var Ke = Od.getRow(Sd);
Ke.getCell(1).value = Ie.num || Ie.n; Ke.getCell(2).value = Ie.it.codigo || '';
Ke.getCell(3).value = Ie.it.descricao || ''; Ke.getCell(4).value = ba(Ie.it.unidade);
Ke.getCell(5).value = { formula: "'" + d + "'!F" + Ie.r, result: Ie.qt }; Ke.getCell(5).numFmt = l;
Ke.getCell(6).value = String(Ie.it.memoriaCalculo);
Ke.getCell(6).alignment = { wrapText: true, vertical: 'top' };
for (var Le = 1; Le <= 6; Le++) { Ke.getCell(Le).border = v(); if (Je % 2 === 1) Ke.getCell(Le).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: p } }; }
Sd++;
});
if (Qd.length) {
Sd++;
Od.mergeCells('A' + Sd + ':F' + Sd);
Od.getCell('A' + Sd).value = 'JUSTIFICATIVA DOS COEFICIENTES — composições próprias';
Od.getCell('A' + Sd).font = { bold: true, size: 11, color: { argb: n } };
Sd += 2;
['Composição', 'Serviço', 'Insumo', 'Descrição do insumo', 'Coef.', 'Como se chegou nele'].forEach(function (Ie, Je) {
w(Od.getRow(Sd).getCell(Je + 1)); Od.getRow(Sd).getCell(Je + 1).value = Ie;
});
Sd++;
Qd.forEach(function (Ie, Je) {
var Ke = Od.getRow(Sd);
Ke.getCell(1).value = Ie.comp; Ke.getCell(2).value = String(Ie.compDesc).slice(0, 60);
Ke.getCell(3).value = Ie.ins; Ke.getCell(4).value = String(Ie.insDesc).slice(0, 60);
Ke.getCell(5).value = Ie.coef; Ke.getCell(5).numFmt = '0.0000';
Ke.getCell(6).value = Ie.memoria;
Ke.getCell(6).alignment = { wrapText: true, vertical: 'top' };
for (var Le = 1; Le <= 6; Le++) { Ke.getCell(Le).border = v(); if (Je % 2 === 1) Ke.getCell(Le).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: p } }; }
Sd++;
});
}
}
var Td = null;
var Ud = (typeof Ajustes !== "undefined" && Ajustes.resumo) ? Ajustes.resumo(M) : { n: 0, itens: [] };
if (Ud.n) {
var Vd = {};
Qa.forEach(function (Ie) { if (Ie.it && Ie.it.id) Vd[Ie.it.id] = { num: Ie.num, r: Ie.r }; });
Td = ma.addWorksheet('Justificativa de Preços', { properties: { tabColor: { argb: 'FFF59E0B' } }, views: [{ state: 'frozen', ySplit: 5 }] });
Td.columns = [{ width: 8 }, { width: 12 }, { width: 44 }, { width: 6 }, { width: 11 },
{ width: 14 }, { width: 14 }, { width: 9 }, { width: 15 }, { width: 52 }];
Td.mergeCells('A1:J1'); Td.getCell('A1').value = Q;
Td.getCell('A1').font = { bold: true, size: 14, color: { argb: n } };
Td.mergeCells('A2:J2');
Td.getCell('A2').value = 'QUADRO DE JUSTIFICATIVA DE PREÇOS — ' + (M.numero || '');
Td.getCell('A2').font = { bold: true, size: 11 };
Td.mergeCells('A3:J3');
Td.getCell('A3').value = Ud.n + ' item(ns) com preço diferente do da base de referência' +
(Ud.nCoeficientes ? ' e ' + Ud.nCoeficientes + ' coeficiente(s) de composição ajustado(s)' : '') +
'. Os demais seguem integralmente o preço da base. Ordenado pelo impacto em reais.';
Td.getCell('A3').font = { size: 9, italic: true, color: { argb: 'FF64748B' } };
Td.getRow(3).height = 26; Td.getCell('A3').alignment = { wrapText: true, vertical: 'top' };
['Item', 'Código', 'Descrição', 'Und', 'Qtd', 'Preço da base', 'Preço adotado', 'Var. %', 'Impacto (R$)', 'Justificativa']
.forEach(function (Ie, Je) { w(Td.getRow(5).getCell(Je + 1)); Td.getRow(5).getCell(Je + 1).value = Ie; });
var cc = 6;
Ud.itens.forEach(function (Ie, Je) {
var Ke = Ie.preco, Le = Vd[Ie.itemId] || {}, Me = Td.getRow(cc);
var Ne = Ie.deltas.filter(function (Qe) { return Qe.coeficiente; });
Me.getCell(1).value = Le.num || '';
Me.getCell(2).value = Ie.codigo || '';
Me.getCell(3).value = Ie.descricao + (Ne.length
? '\n(' + Ne.length + ' coef.: ' + Ne.map(function (Qe) {
return String(Qe.campo).slice(5) + ' ' + Ajustes.fmtN(Qe.base, 4) + '→' + Ajustes.fmtN(Qe.atual, 4);
}).join(' · ') + ')' : '');
Me.getCell(3).alignment = { wrapText: true, vertical: 'top' };
Me.getCell(4).value = ba(Ie.unidade);
Me.getCell(5).value = Le.r ? { formula: "'" + d + "'!F" + Le.r, result: Ie.quantidade } : Ie.quantidade;
Me.getCell(5).numFmt = l;
if (Ke) {
Me.getCell(6).value = Ke.semBase ? 'sem preço na base' : Ke.base;
if (!Ke.semBase) Me.getCell(6).numFmt = k;
Me.getCell(7).value = Le.r ? { formula: "'" + d + "'!G" + Le.r, result: Ke.atual } : Ke.atual;
Me.getCell(7).numFmt = k;
Me.getCell(8).value = Ke.semBase ? '—' : Ke.pct / 100;
if (!Ke.semBase) Me.getCell(8).numFmt = '+0.0%;-0.0%';
Me.getCell(9).value = Ie.impacto; Me.getCell(9).numFmt = k;
if (Ke.dif > 0) Me.getCell(9).font = { color: { argb: 'FFB45309' }, bold: true };
} else {
[6, 7, 8, 9].forEach(function (Qe) { Me.getCell(Qe).value = '—'; });
}
var Oe = (Ke && Ke.motivo) || (Ie.deltas[0] && Ie.deltas[0].motivo) || '';
Me.getCell(10).value = Oe || (Ke && Ke.dif > 0 ? '(a justificar)' : '—');
Me.getCell(10).alignment = { wrapText: true, vertical: 'top' };
if (!Oe && Ke && Ke.dif > 0) Me.getCell(10).font = { italic: true, color: { argb: 'FFB45309' } };
for (var Pe = 1; Pe <= 10; Pe++) {
Me.getCell(Pe).border = v();
if (Je % 2 === 1) Me.getCell(Pe).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: p } };
}
cc++;
});
var Wd = Td.getRow(cc);
Wd.getCell(1).value = 'Efeito líquido das alterações sobre o custo direto';
Td.mergeCells('A' + cc + ':H' + cc);
Wd.getCell(1).font = { bold: true };
Wd.getCell(9).value = { formula: 'SUM(I6:I' + (cc - 1) + ')', result: Ud.impacto };
Wd.getCell(9).numFmt = k; Wd.getCell(9).font = { bold: true };
[1, 9, 10].forEach(function (Ie) {
Wd.getCell(Ie).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: s } };
Wd.getCell(Ie).border = v();
});
}
var Xd = (typeof Licitacao !== "undefined" && Licitacao.justificativaBases) ? Licitacao.justificativaBases(M) : [];
if (Xd.length) {
if (!Td) {
Td = ma.addWorksheet('Justificativa de Preços', { properties: { tabColor: { argb: 'FFF59E0B' } } });
Td.columns = [{ width: 8 }, { width: 12 }, { width: 44 }, { width: 6 }, { width: 11 },
{ width: 14 }, { width: 14 }, { width: 9 }, { width: 15 }, { width: 52 }];
Td.mergeCells('A1:J1'); Td.getCell('A1').value = Q;
Td.getCell('A1').font = { bold: true, size: 14, color: { argb: n } };
Td.mergeCells('A2:J2');
Td.getCell('A2').value = 'QUADRO DE JUSTIFICATIVA DE PREÇOS — ' + (M.numero || '');
Td.getCell('A2').font = { bold: true, size: 11 };
Td.mergeCells('A3:J3');
Td.getCell('A3').value = 'Nenhum item com preço diferente do da base de referência. Abaixo, a base de preço usada no lugar da exigida pelo edital.';
Td.getCell('A3').font = { size: 9, italic: true, color: { argb: 'FF64748B' } };
}
var Gb = Td.rowCount + 2;
Td.mergeCells('A' + Gb + ':J' + Gb);
Td.getCell('A' + Gb).value = 'BASE DE PREÇO DIFERENTE DA EXIGIDA PELO EDITAL';
Td.getCell('A' + Gb).font = { bold: true, size: 11, color: { argb: n } };
Gb++;
[['A', 'C', 'Exigida pelo edital'], ['D', 'G', 'Usada nos preços'], ['H', 'J', 'Motivo e registro']].forEach(function (Ie) {
Td.mergeCells(Ie[0] + Gb + ':' + Ie[1] + Gb);
var Je = Td.getCell(Ie[0] + Gb); w(Je); Je.value = Ie[2];
});
Gb++;
Xd.forEach(function (Ie) {
Td.mergeCells('A' + Gb + ':C' + Gb); Td.mergeCells('D' + Gb + ':G' + Gb); Td.mergeCells('H' + Gb + ':J' + Gb);
Td.getCell('A' + Gb).value = Ie.exigida;
Td.getCell('D' + Gb).value = Ie.usada;
Td.getCell('H' + Gb).value = (Ie.motivo ? Ie.motivo + '. ' : '') + 'Escolha registrada' + (Ie.por ? ' por ' + Ie.por : '') + (Ie.em ? ' em ' + Ie.em : '') + '.';
['A', 'D', 'H'].forEach(function (Je) { Td.getCell(Je + Gb).alignment = { wrapText: true, vertical: 'top' }; Td.getCell(Je + Gb).border = v(); });
Td.getRow(Gb).height = 30;
Gb++;
});
}
var Yd = null;
if (Qa.length) {
Yd = ma.addWorksheet('Dados IA', { properties: { tabColor: { argb: 'FF64748B' } } });
Yd.getCell('A1').value = 'BASE DE DADOS DO ORÇAMENTO (para análise e IA/Copilot) — espelho vivo da aba Analítica';
Yd.getCell('A1').font = { bold: true, size: 11, color: { argb: n } };
var Zd = function (Ie, Je, Ke) { return { formula: "'" + d + "'!" + Ie + Je, result: Ke }; };
Yd.addTable({
name: 'tblItens', ref: 'A2', headerRow: true,
style: { theme: 'TableStyleMedium2', showRowStripes: true },
columns: [{ name: 'Etapa' }, { name: 'Item' }, { name: 'Codigo' }, { name: 'Fonte' }, { name: 'Descricao' },
{ name: 'Und' }, { name: 'Qtd' }, { name: 'CustoUnit' }, { name: 'CustoTotal' },
{ name: ga ? 'PrecoUnitBDI' : 'PrecoUnitCusto' },
{ name: ga ? 'PrecoTotalBDI' : 'PrecoTotalCusto' }],
rows: Qa.map(function (Ie) {
return [Ie.etapa, Ie.n,
Zd('B', Ie.r, Ie.it.codigo || ''), Zd('C', Ie.r, ''), Zd('D', Ie.r, Ie.it.descricao || ''),
Zd('E', Ie.r, ba(Ie.it.unidade)), Zd('F', Ie.r, Ie.qt), Zd('G', Ie.r, Ie.cu),
Zd('H', Ie.r, Ie.ct), Zd('I', Ie.r, Ie.pu), Zd('J', Ie.r, Ie.pt)];
})
});
Yd.columns = [{ width: 12 }, { width: 6 }, { width: 11 }, { width: 10 }, { width: 50 }, { width: 6 },
{ width: 10 }, { width: 13 }, { width: 13 }, { width: 13 }, { width: 14 }];
for (var _d = 3; _d <= 2 + Qa.length; _d++) {
Yd.getCell('G' + _d).numFmt = l;
['H', 'I', 'J', 'K'].forEach(function (Ie) { Yd.getCell(Ie + _d).numFmt = k; });
}
}
var $d = ma.addWorksheet('Leia-me', { properties: { tabColor: { argb: 'FF16A34A' } } });
$d.columns = [{ width: 110 }];
var ae = [
[(Q ? Q.toUpperCase() + ' — ' : '') + 'COMO USAR ESTA PLANILHA', { bold: true, size: 14, cor: n }],
[(M.numero || '') + (M.nome ? ' · ' + M.nome : '') + '   |   ' + Orcamento.basesUsadasTexto(M) + '   |   ' + (M.desonerado ? 'Desonerado' : 'Não desonerado'), { size: 9, cor: 'FF64748B' }],
[''],
['✏️  O QUE VOCÊ PODE EDITAR (células AMARELAS):', { bold: true }],
['     • Resumo!B6 — o BDI aplicado (%). Tudo recalcula: preços unitários, totais, curva ABC, cronograma.'],
['     • Analítica, colunas Qtd e Custo Unit — simule quantidades e preços negociados.'],
['     • Resumo, parcelas do quadro BDI — a linha "BDI pela fórmula TCU" confere na hora.'],
['     • Parâmetros — matriz de desembolso (% de cada etapa por mês): o Cronograma e a Curva S seguem.'],
(Kc && Mc) ? ['     • Gantt — Dias de cada etapa (coluna C), data de início (B4), dias úteis/semana (D4) e paralelismo (F4):'] : null,
(Kc && Mc) ? ['       início, fim, folga, datas, caminho crítico e as barras recalculam (CPM por fórmula). "Depende de" é informativo.'] : null,
(Kc && !Mc) ? ['     • Gantt — esta aba saiu como FOTO (não recalcula): a linha 3 dela explica o motivo. Para simular outro prazo, altere no app e exporte de novo.'] : null,
Lc ? ['     • Feriados — a lista que as datas do Gantt consultam. Acrescente o feriado da sua cidade e o cronograma inteiro anda.'] : null,
[''],
['🔒  PROTEÇÃO: as demais células têm fórmula e estão travadas só contra edição acidental.'],
['     Senha para desproteger (Revisão → Desproteger Planilha): raeng'],
['     Filtrar e ordenar continuam liberados (cabeçalhos da Curva ABC, Insumos e Dados IA).'],
[''],
['✅  VERIFICAÇÕES AUTOMÁTICAS: o fim da aba Resumo confere se os totais seguem consistentes'],
['     após suas edições ("OK" verde · "⚠ verificar" vermelho).'],
[''],
['📷  A aba Gráficos contém IMAGENS da emissão (não recalculam). Os dados vivos estão nas abas —'],
['     as barras do Gantt e do Peso % (Sintética, Curva ABC) são formatação condicional e seguem os números.'],
[''],
['🤖  DICA (Excel 365/Copilot): a aba "Dados IA" tem a tabela tblItens pronta para análise.'],
['     Experimente perguntar: "quais os 5 itens de maior impacto no custo?" ou'],
['     "faça um gráfico de custo por etapa usando tblItens".'],
[''],
];
var Wd = N.responsavel || {};
if (Wd.nome || Q) {
ae.push(['📞  ' + (Wd.nome || Q) + (Wd.cnpj ? ' — CNPJ ' + Wd.cnpj : '') + (Wd.cidade ? ' · ' + Wd.cidade : '')]);
if (Wd.responsavel) ae.push(['     ' + (Wd.titulo ? Wd.titulo + ' ' : '') + Wd.responsavel + (Wd.crea ? ' · ' + Wd.crea : '') + (Wd.contato ? ' · ' + Wd.contato : '')]);
}
if (R) ae.push(['     ' + R + ' — orçamento de obras com bases oficiais e IA.']);
ae = ae.filter(function (Ie) { return Ie !== null; });
ae.forEach(function (Ie, Je) {
var Ke = $d.getCell('A' + (Je + 1));
Ke.value = Ie[0];
var Le = Ie[1] || {};
Ke.font = { bold: !!Le.bold, size: Le.size || 10, color: { argb: Le.cor || 'FF1E293B' } };
Ke.alignment = { wrapText: false, vertical: 'top' };
});
na.getCell('B6').note = 'BDI em % aplicado sobre o custo direto. Edite aqui: preços unitários, totais, ABC e cronograma recalculam. Named range: p_BDI. Referência: Acórdão TCU 2.622/2013 (quadro abaixo).';
if (Qa.length) {
pa.getCell('F' + Qa[0].r).note = 'Qtd editável (amarelo). Custo Total, Preço c/ BDI, subtotais, Sintética, Resumo, ABC e cronograma recalculam em cadeia.';
}
var be = ma.addWorksheet('_meta');
be.state = 'veryHidden';
var ce = (a.Orcamento && Orcamento.CAMPOS_IA_LOCAIS) || ['iaEdicao', 'iaHistorico'];
var de = {};
for (var ee in M) {
if (Object.prototype.hasOwnProperty.call(M, ee) && ce.indexOf(ee) < 0) de[ee] = M[ee];
}
de = i(de);
var fe = g(M);
var ge = JSON.stringify(de, fe ? h : undefined);
var he = 30000, ie = Math.max(1, Math.ceil(ge.length / he));
var je = '', ke = 0, le = 0;
try {
if (typeof Bases !== 'undefined' && Bases.obter) {
var Ic = {}, me = [], ne = [];
(M.etapas || []).forEach(function (Ie) {
(Ie.itens || []).forEach(function (Je) {
var Ke = String(Je.baseFonte || Je.origem || '').toUpperCase();
if ((Ke === 'PROPRIA' || Ke === 'PROPRIO') && Je.codigo) me.push(String(Je.codigo));
});
});
while (me.length) {
var oe = me.shift(), pe = String(oe).toLowerCase();
if (Ic[pe]) continue;
Ic[pe] = 1;
var qe = Bases.obter('PROPRIA', oe);
if (!qe) continue;
ne.push(fe ? JSON.parse(JSON.stringify(qe, h)) : qe);
(qe.insumos || []).forEach(function (Ie) {
if (String(Ie.fonte || '').toUpperCase() === 'PROPRIA' && Ie.codigo) me.push(String(Ie.codigo));
});
}
if (ne.length) {
je = JSON.stringify({ v: 1, itens: ne });
ke = Math.max(1, Math.ceil(je.length / he));
le = ne.length;
}
}
} catch (Ie) { je = ''; ke = 0; le = 0; }
var re = {
v: 1, tipo: 'orcapro-meta', partes: ie,
schemaVersao: M.schemaVersao || null, id: M.id || '', numero: M.numero || '',
geradoEm: Ld.toISOString(),
propriasPartes: ke, propriasQtd: le
};
var se = String((N.responsavel && N.responsavel.regimeTributario) || '');
if (se) re.regimeTributario = se;
be.getCell('A1').value = JSON.stringify(re);
var te = function (Ie, Je) {
var Ke = [], Le = 0;
for (var Me = 0; Me < Je; Me++) {
var Ne = Math.min(Le + he, Ie.length);
var Oe = Ie.charCodeAt(Ne - 1);
if (Ne < Ie.length && Oe >= 0xD800 && Oe <= 0xDBFF) Ne--;
Ke.push(Ie.slice(Le, Ne)); Le = Ne;
}
if (Le < Ie.length) Ke[Ke.length - 1] += Ie.slice(Le);
return Ke;
};
var ue = te(ge, ie);
for (var ve = 0; ve < ie; ve++) be.getCell('A' + (ve + 2)).value = ue[ve] || '';
var we = te(je, ke);
for (var xe = 0; xe < ke; xe++) be.getCell('B' + (xe + 2)).value = we[xe] || '';
var ye = la || 23, ze = [];
if (ka) {
ze.push(['Cronograma fecha com o Preço de Venda', 'IF(ABS(' + ka + '-B12)<=0.05,"OK","⚠ verificar")',
Math.abs(O(ra && ra.total) - Za) <= 0.05 ? 'OK' : '⚠ verificar']);
}
if (xa) {
var Ae = Math.abs(O(qa && qa.total) - Ka);
ze.push(['Curva ABC soma = Custo Direto', "IF(ABS(SUM('Curva ABC'!$F$9:$F$" + Vb + ')-B10)<=0.05,"OK","⚠ verificar")',
Ae <= 0.05 ? 'OK' : '⚠ verificar']);
}
if (ze.length) {
na.mergeCells('A' + ye + ':B' + ye);
na.getCell('A' + ye).value = 'VERIFICAÇÕES AUTOMÁTICAS';
na.getCell('A' + ye).font = { bold: true, color: { argb: n } };
ze.forEach(function (Ie, Je) {
var Ke = ye + 1 + Je;
na.getCell('A' + Ke).value = Ie[0]; na.getCell('A' + Ke).font = { size: 9 };
na.getCell('B' + Ke).value = Ie[1] ? { formula: Ie[1], result: Ie[2] } : Ie[2];
na.getCell('B' + Ke).font = { bold: true, color: { argb: Ie[2] === 'OK' ? r : 'FFDC2626' } };
na.getCell('A' + Ke).border = na.getCell('B' + Ke).border = v();
});
}
var Be = N.responsavel || {};
var Ce = ye + ze.length + 2;
if (!Be.semIdentificacao) {
na.mergeCells('A' + Ce + ':B' + Ce);
na.getCell('A' + Ce).value = 'RESPONSÁVEL TÉCNICO PELO ORÇAMENTO';
na.getCell('A' + Ce).font = { bold: true, color: { argb: n } };
var De = !Be.crea ? '[CREA/CAU]' : (Be.certame && !/(^|[^A-Za-z])(CREA|CAU)([^A-Za-z]|$)/i.test(String(Be.crea)) ? 'Registro: ' + Be.crea : String(Be.crea));
rb(Ce + 1, Be.certame ? 'Responsável técnico' : 'Nome', Be.responsavel || '[RESPONSÁVEL TÉCNICO]');
rb(Ce + 2, Be.certame ? 'Registro' : 'Título / Registro', Be.certame ? De : ((Be.titulo || 'Engenheiro Civil') + ' · ' + De));
rb(Ce + 3, 'ART/RRT', M.art || '[nº da ART/RRT — informar]');
rb(Ce + 4, 'Empresa', (Be.nome || Q || '') + (Be.cnpj ? ' · CNPJ ' + Be.cnpj : ''));
na.getCell('A' + (Ce + 6)).value = '___________________________________';
na.getCell('A' + (Ce + 7)).value = (Be.responsavel || '[nome]') + ' — ' + De;
na.getCell('A' + (Ce + 7)).font = { size: 9, color: { argb: t } };
}
if (Va) {
var Ee = Ce + 9;
na.mergeCells('A' + Ee + ':B' + Ee);
na.getCell('A' + Ee).value = 'LICITAÇÃO — IDENTIFICAÇÃO E ASSINATURA DA EMPRESA';
na.getCell('A' + Ee).font = { bold: true, color: { argb: n } };
rb(Ee + 1, 'Órgão', (Va.orgao || '-') + (Va.cnpj ? ' · CNPJ ' + Va.cnpj : ''));
rb(Ee + 2, 'Processo / Edital', [Va.processo ? 'Processo ' + Va.processo : '', Va.edital ? 'Edital/PNCP ' + Va.edital : ''].filter(Boolean).join('  ·  ') || '[informar]');
rb(Ee + 3, 'Data da sessão pública', Va.sessao || '[informar]');
rb(Ee + 4, 'Modalidade / critério', [Va.modalidade, Va.criterio].filter(Boolean).join('  ·  ') || '[informar]');
if (Va.valorEstimado > 0) rb(Ee + 5, 'Valor estimado pelo órgão', Va.valorEstimado, k);
if (Va.dataBase) rb(Ee + 6, 'Data-base do órgão', Va.dataBase);
var Fe = Ee + 8;
if (!Be.semIdentificacao) {
na.getCell('A' + Fe).value = '___________________________________';
na.getCell('A' + (Fe + 1)).value = (Be.nome || Q || '[EMPRESA]') + (Be.cnpj ? ' — CNPJ ' + Be.cnpj : '');
na.getCell('A' + (Fe + 2)).value = 'Representante legal: ' + ((Be.representante != null ? Be.representante : Be.responsavel) || '[nome do representante legal]');
na.getCell('A' + (Fe + 3)).value = (Be.cidade || '[cidade]') + ', ____ de ______________ de ________';
[1, 2, 3].forEach(function (Ie) { na.getCell('A' + (Fe + Ie)).font = { size: 9, color: { argb: t } }; });
}
}
function Ge(Ie, Je, Ke, Le) {
if (!Ie) return;
Ie.pageSetup = {
paperSize: 9, orientation: Je, fitToPage: true, fitToWidth: 1, fitToHeight: 0,
margins: { left: 0.4, right: 0.4, top: 0.55, bottom: 0.55, header: 0.2, footer: 0.25 },
printTitlesRow: Ke
};
if (Le) Ie.pageSetup.printArea = Le;
if (Va && (Ie === na || Ie === oa)) {
Ie.headerFooter.oddHeader = '&L&8' + String('Licitação: ' + (Va.orgao || '') + (Va.processo ? ' · Proc. ' + Va.processo : '') + (Va.sessao ? ' · Sessão ' + Va.sessao : '')).replace(/&/g, '&&');
}
Ie.headerFooter.oddFooter = '&L&8' + (R ? 'OrçaPRO — ' : '') + (M.numero || '') + '&C&8' + (Q || '') + '&R&8Pág. &P de &N';
}
Ge(na, 'portrait'); Ge(oa, 'portrait', '1:6');
Ge(pa, 'landscape', '1:6', Ba ? ('A1:K' + (Fa > 7 ? Fa : 7)) : null);
Ge(wa, 'landscape', '1:5'); Ge(xa, 'portrait', '1:8'); Ge(ya, 'landscape', '1:4');
Ge(Yd, 'landscape', '2:2'); Ge($d, 'portrait'); Ge(Od, 'landscape', '1:5'); Ge(va, 'landscape', '1:5');
Ge(Kc, 'landscape', '1:6'); Ge(Id, 'portrait'); Ge(Td, 'landscape', '1:5');
ma.eachSheet(function (Ie) {
if (Ie.state === 'veryHidden') return;
if (!Ie.views || !Ie.views.length) Ie.views = [{ showGridLines: false }];
else Ie.views.forEach(function (Je) { Je.showGridLines = false; });
});
var He = { selectLockedCells: true, selectUnlockedCells: true, autoFilter: true, sort: true };
return Promise.all([na, oa, pa, wa, xa, ya, $d, Od, va, Kc, Lc].filter(Boolean).map(function (Ie) {
return Ie.protect('raeng', He);
})).then(function () { return ma; });
}
var K = {
construir: J,
insumosDoItem: x,
ensureExcelJS: function (L) {
if (a.ExcelJS) { L(); return; }
var M = function () { if (a.UI) UI.toast("Não foi possível carregar o gerador de Excel (arquivo js/vendor/exceljs.min.js).", "erro"); };
if (document.getElementById("exceljs-cdn")) {
var N = setInterval(function () { if (a.ExcelJS) { clearInterval(N); L(); } }, 120);
setTimeout(function () { clearInterval(N); if (!a.ExcelJS) M(); }, 15000); return;
}
var O = document.createElement("script"); O.id = "exceljs-cdn";
O.src = "js/vendor/exceljs.min.js";
O.onload = function () { L(); };
O.onerror = function () { var P = document.getElementById("exceljs-cdn"); if (P) P.remove(); M(); };
document.head.appendChild(O);
},
ensureSheetJS: function (L) {
if (a.XLSX) { L(); return; }
var M = function () { if (a.UI) UI.toast("Não foi possível carregar o leitor de .xls.", "erro"); };
if (document.getElementById("sheetjs-vendor")) {
var N = setInterval(function () { if (a.XLSX) { clearInterval(N); L(); } }, 120);
setTimeout(function () { clearInterval(N); if (!a.XLSX) M(); }, 15000); return;
}
var O = document.createElement("script"); O.id = "sheetjs-vendor";
O.src = "js/vendor/xlsx.full.min.js";
O.onload = function () { L(); };
O.onerror = function () { var P = document.getElementById("sheetjs-vendor"); if (P) P.remove(); M(); };
document.head.appendChild(O);
},
gerar: function (L, M) {
M = M || {};
this.ensureExcelJS(function () {
var N = function (R) {
try {
var S = L && L.config && L.config.licitacao, T = null;
try { if (S && typeof LicitacaoDocs !== "undefined" && LicitacaoDocs.temLicitante(S)) T = LicitacaoDocs.empresaDoCertame(S, null); } catch (X) { T = null; }
var U = (typeof Empresa !== "undefined" && Empresa.dados) ? Empresa.dados() : null;
var V = !!(T && T._semIdentificacao === true);
if (V) U = { nome: "", cnpj: "", responsavel: "", titulo: "", crea: "", contato: "", cidade: "", representante: "",
regimeTributario: U ? U.regimeTributario : "", certame: true, semIdentificacao: true };
else if (T) U = { nome: T.nome || "[PREENCHER: razão social]", cnpj: T.cnpj, responsavel: T.rtNome, titulo: "", crea: T.rtCrea, contato: T.telefone, cidade: "",
representante: T.socioNome, regimeTributario: U ? U.regimeTributario : "", certame: true };
var W = {
num: Util.num,
fmtNum: Util.fmtNum,
empresa: V ? "" : T ? (T.nome || "[PREENCHER: razão social]")
: ((typeof Empresa !== "undefined" && Empresa.nomeDoc) ? Empresa.nomeDoc() : "") || ((Auth.usuario && Auth.usuario()) ? Auth.usuario().empresa : "") || "",
credito: (typeof Empresa !== "undefined" && Empresa.creditoTexto) ? Empresa.creditoTexto() : "",
creator: V ? " " : T ? (T.nome || " ") : ((typeof Empresa !== "undefined" && Empresa.excelCreator) ? Empresa.excelCreator() : ""),
abc: (typeof Orcamento.curvaABC === "function") ? Orcamento.curvaABC(L) : null,
crono: (typeof Orcamento.cronograma === "function") ? Orcamento.cronograma(L) : null,
cronoAgente: (typeof Cronograma !== "undefined") ? Cronograma.estimar(L) : null,
insumosMap: R,
catCol: (function () { try { return (a.Colunas && a.App && App._colunasCtx) ? Colunas.categorias(L, null, App._colunasCtx(L)) : null; } catch (X) { return null; } })(),
analiticoComp: (typeof Analitico !== "undefined" && Analitico.carregado) ? (Analitico.competencia + "/" + Analitico.uf) : "",
responsavel: U
};
if (M.secoes) W.secoes = M.secoes;
try { W.graficos = I(L, W); } catch (X) { console.warn('[excel graficos]', X); W.graficos = null; }
Promise.resolve(J(a.ExcelJS, L, W)).then(function (X) {
return X.xlsx.writeBuffer();
}).then(function (X) {
var Y = new Blob([X], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
if (typeof M.aoBlob === 'function') { M.aoBlob(Y, (L.numero || 'orcamento') + '_PRO.xlsx'); return; }
var Z = document.createElement('a'); Z.href = URL.createObjectURL(Y);
Z.download = (L.numero || 'orcamento') + '_PRO.xlsx';
document.body.appendChild(Z); Z.click(); document.body.removeChild(Z);
setTimeout(function () { URL.revokeObjectURL(Z.href); }, 5000);
if (a.UI) UI.toast(R ? "Excel gerado (com aba Insumos)!" : "Excel gerado (com fórmulas)!", "ok");
}).catch(function (X) { console.error('[excel write]', X); if (typeof M.aoErro === 'function') { M.aoErro(X); return; } if (a.UI) UI.toast("Falha ao escrever Excel: " + X.message, "erro"); });
} catch (X) { console.error('[excel]', X); if (typeof M.aoErro === 'function') { M.aoErro(X); return; } if (a.UI) UI.toast("Falha ao gerar Excel: " + X.message, "erro"); }
};
var O = function () {
var R = {};
(L.etapas || []).forEach(function (S) {
(S.itens || []).forEach(function (T) {
var U = x(T);
if (U) { R[String(T.codigo)] = U; return; }
if (Orcamento.ehSinapi(T.origem)) { var V = Analitico.obter(T.codigo); if (V) R[String(T.codigo)] = V; }
else if (T.origem === "PROPRIA" && typeof Bases !== "undefined" && Bases.obter) {
var W = Bases.obter("PROPRIA", String(T.codigo));
if (W && W.insumos && W.insumos.length) {
var X = (typeof ComposicaoPropria !== "undefined" && ComposicaoPropria.catDe)
? ComposicaoPropria.catDe
: function (Y) { return String(Y || "MAT").toUpperCase(); };
R[String(T.codigo)] = {
codigo: W.codigo, descricao: W.descricao, unidade: W.unidade,
custoUnitario: Number(W.custoUnitario) || 0,
custoMO: Number(W.custoMO) || 0, custoMAT: Number(W.custoMAT) || 0, custoEQ: Number(W.custoEQ) || 0,
insumos: W.insumos.map(function (Y) {
var Z = Number(Y.coeficiente) || 0, _ = Number(Y.custoUnitario) || 0;
return { tipo: "INSUMO", codigo: Y.codigo, descricao: Y.descricao, unidade: Y.unidade,
coeficiente: Z, custoUnitario: _, custoTotal: Z * _, categoria: X(Y.categoria) };
})
};
}
}
});
});
return R;
};
if (typeof Analitico === "undefined") { N(null); return; }
var P = String(L.uf || "").toUpperCase(), Q = String(Analitico.uf || "").toUpperCase();
if (Analitico.carregado && P && Q && Q !== P) {
if (a.UI) UI.toast("Aba Insumos omitida: a base analítica carregada é de " + Q + " e o orçamento é de " + P + ". Abra o orçamento de novo e exporte outra vez.", "aviso");
N(null); return;
}
N((Analitico.carregado || (L.etapas || []).some(function (R) { return (R.itens || []).some(function (S) { return !!x(S); }); })) ? O() : null);
});
}
};
if (a) a.ExcelOrc = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
