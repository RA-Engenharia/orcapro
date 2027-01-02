/*RA:9fb19e469925bdf9292e36efff5d87b5:6082933380002af5418fdc13c9028994*/
(function (a) {
'use strict';
function b(G) { return String(G == null ? '' : G).replace(/[&<>"]/g, function (H) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[H]; }); }
function c(G) { return (+G).toFixed(2) + 'mm'; }
function d(G, H, I, J, K) { return 'position:absolute;left:' + c(G) + ';top:' + c(H) + ';width:' + c(I) + ';height:' + c(J) + ';' + (K || ''); }
var e = '#00406A';
var f = { 'RA-CARIMBO-ROTULO': '#444', 'RA-CARIMBO-DESTAQUE': e };
function g(G, H, I, J) {
var K = a.Prancha, L = G.carimbo || {}, M = I.carimbo;
var N = (L.logos || []).map(function (V) { return J.imagens && J.imagens[V]; }).filter(function (V) { return !!V; });
var O = N.length ? N : (J.logo ? [J.logo] : []);
var P = K.carimboRA(G, H, J.projeto, J.empresa, I, { logos: O.length }), Q = K.CAMADAS_CARIMBO_RA, R = K.ALT_MAIUSCULA, S = [];
function T(V) { return Math.round(V * 1000) / 1000; }
function U(V) { return T((Q[V] || [0, 0.18])[1]); }
S.push('<rect x="0" y="0" width="' + T(P.w) + '" height="' + T(P.h) + '" fill="#fff"/>');
P.logos.forEach(function (V, W) { S.push('<image href="' + b(O[W]) + '" x="' + T(V.x) + '" y="' + T(V.y) + '" width="' + T(V.w) + '" height="' + T(V.h) + '" preserveAspectRatio="xMidYMid meet"/>'); });
P.retangulos.forEach(function (V) { S.push('<rect x="' + T(V.x) + '" y="' + T(V.y) + '" width="' + T(V.w) + '" height="' + T(V.h) + '" fill="none" stroke="#111" stroke-width="' + U(V.camada) + '"/>'); });
P.linhas.forEach(function (V) { S.push('<line x1="' + T(V.x1) + '" y1="' + T(V.y1) + '" x2="' + T(V.x2) + '" y2="' + T(V.y2) + '" stroke="' + (V.camada === 'RA-CARIMBO-DESTAQUE' ? e : '#111') + '" stroke-width="' + U(V.camada) + '"/>'); });
P.textos.forEach(function (V) {
S.push('<text x="' + T(V.x) + '" y="' + T(V.y) + '" font-size="' + T(V.h / R) + '" text-anchor="' + (V.al === 'C' ? 'middle' : 'start') + '" fill="' + (f[V.camada] || '#111') + '"' +
(V.negrito ? ' font-weight="bold"' : '') + (V.param ? ' data-pr-param="' + V.param + '"' : '') + (V.campo ? ' data-cr="' + V.campo + '"' : '') + '>' + b(V.s) + '</text>');
});
if (J.editor) (P.zonas || []).forEach(function (V) { S.push('<rect data-pv-cr="' + V.campo + '" x="' + T(V.x) + '" y="' + T(V.y) + '" width="' + T(V.w) + '" height="' + T(V.h) + '" fill="#1a6cb5" fill-opacity="0" style="cursor:text"><title>' + (/^(obra|proprietario|local|contratante)$/.test(V.campo) ? 'Clique para editar — vale para todas as folhas deste conjunto' : 'Clique para editar — só esta folha') + '</title></rect>'); });
return '<div data-pr-carimbo="RA" style="' + d(M.x, M.y, M.w, M.h, 'background:#fff') + '"><svg xmlns="http://www.w3.org/2000/svg" width="' + c(P.w) + '" height="' + c(P.h) + '" viewBox="0 0 ' + T(P.w) + ' ' + T(P.h) + '" style="display:block;overflow:visible;white-space:pre;font-family:Arial,Helvetica,sans-serif">' + S.join('') + '</svg></div>';
}
function h(G, H, I, J) {
if (a.Prancha && a.Prancha.modeloCarimbo && a.Prancha.modeloCarimbo(G) === 'RA' && a.Prancha.carimboRA) return g(G, H, I, J || {});
var K = (a.Prancha && a.Prancha.carimboResolvido ? a.Prancha.carimboResolvido(G) : G.carimbo) || {}, L = I.carimbo, M = (G.folhas || []).length;
var N = (J && J.empresa) || {}, O = K.responsavel || N.responsavel || '';
var P = K.registro || (a.Prancha && a.Prancha.fmtRegistro ? a.Prancha.fmtRegistro(N.crea, K.titulo || N.titulo) : '');
var Q = a.Prancha, R = (Q && Q.mapaParametros) ? Q.mapaParametros(G, H, J.projeto) : null;
var S = (Q && Q.revisoesNaFolha && J.projeto) ? Q.revisoesNaFolha(H, J.projeto).map(function (X) { return [X.numero, X.descricao, X.data]; }) : [];
var T = (S.length ? S : (K.revisoes || [])).slice(-3).map(function (X) {
return '<tr><td>' + b(X[0]) + '</td><td>' + b(X[1]) + '</td><td>' + b(X[2]) + '</td></tr>';
}).join('');
var U = Math.max(5.2, Math.min(7.4, L.w / 30));
var V = (K.logos || []).map(function (X) { return J.imagens && J.imagens[X]; }).filter(function (X) { return !!X; });
if (!V.length && J.logo) V = [J.logo];
var W = V.length ? V.map(function (X) { return '<img src="' + b(X) + '" style="max-height:' + c(L.h * 0.15) + ';max-width:' + c(L.w * 0.9 / V.length) + '">'; }).join('')
: '<b>' + b(K.empresa || N.nome || '') + '</b>';
return '<div style="' + d(L.x, L.y, L.w, L.h, 'border-top:0.35mm solid #111;font-size:' + U + 'pt;display:flex;flex-direction:column;background:#fff') + '">' +
(T ? '<table style="border-collapse:collapse;width:100%"><tr><th style="border:0.2mm solid #111;width:10%">REV</th><th style="border:0.2mm solid #111">DESCRIÇÃO</th><th style="border:0.2mm solid #111;width:18%">DATA</th></tr>' +
T.replace(/<td>/g, '<td style="border:0.2mm solid #111;padding:0.4mm 1mm">') + '</table>' : '') +
'<div style="display:flex;align-items:center;justify-content:center;gap:4mm;flex:0 0 ' + c(L.h * 0.18) + ';border-bottom:0.2mm solid #111">' +
W + '</div>' +
'<div style="padding:0.8mm 1mm;border-bottom:0.2mm solid #111;text-align:center;font-weight:bold;color:#00406A">' + b(K.obra || G.nome) + '</div>' +
'<div style="padding:0.6mm 1mm;border-bottom:0.2mm solid #111"><span style="font-size:0.8em;color:#444">CONTEÚDO DA PRANCHA</span><div style="text-align:center;font-weight:bold" data-pr-param="SHEET_NAME">' + b(H.conteudo || G.nome) + '</div></div>' +
'<div style="padding:0.6mm 1mm;border-bottom:0.2mm solid #111;flex:1"><span style="font-size:0.8em;color:#444">RESPONSÁVEL TÉCNICO</span><div>' + b(O) + (P ? ' — ' + b(P) : '') + '</div>' +
(K.contratante ? '<span style="font-size:0.8em;color:#444">CONTRATANTE</span><div>' + b(K.contratante) + '</div>' : '') +
(K.proprietario ? '<span style="font-size:0.8em;color:#444">PROPRIETÁRIO</span><div>' + b(K.proprietario) + '</div>' : '') +
(K.local ? '<span style="font-size:0.8em;color:#444">LOCAL</span><div>' + b(K.local) + '</div>' : '') + '</div>' +
i(H, R) +
'<div style="display:flex;border-top:0"><div style="flex:1;padding:0.5mm 1mm;border-right:0.2mm solid #111"><span style="font-size:0.8em;color:#444">DATA</span><div data-pr-param="SHEET_ISSUE_DATE">' + b(R ? R.SHEET_ISSUE_DATE : K.data) + '</div></div>' +
'<div style="flex:1;padding:0.5mm 1mm;border-right:0.2mm solid #111"><span style="font-size:0.8em;color:#444">ESCALA</span><div data-pr-param="SHEET_SCALE">' + b(R ? R.SHEET_SCALE : H.escala) + '</div></div>' +
'<div style="flex:2;padding:0.5mm 1mm;border-right:0.2mm solid #111"><span style="font-size:0.8em;color:#444">COD.</span><div data-pr-param="SHEET_NUMBER">' + b(H.numero || ((K.codigo || '') + (K.codigo ? '-' + ('0' + H.n).slice(-2) : ''))) + '</div></div>' +
'<div style="flex:1.2;padding:0.5mm 1mm;text-align:center"><span style="font-size:0.8em;color:#444">FOLHA</span><div style="font-size:1.9em">' + ('0' + H.n).slice(-2) + '<span style="font-size:0.55em">/' + ('0' + M).slice(-2) + '</span></div></div></div>' +
'</div>';
}
function i(G, H) {
if (!H || !(G.projetadoPor || G.desenhadoPor || G.verificadoPor || G.aprovadoPor)) return '';
return '<div style="display:flex;border-bottom:0.2mm solid #111">' + [["PROJETO", "SHEET_DESIGNED_BY"], ["DESENHO", "SHEET_DRAWN_BY"], ["VERIFICAÇÃO", "SHEET_CHECKED_BY"], ["APROVAÇÃO", "SHEET_APPROVED_BY"]].map(function (I, J) {
return '<div style="flex:1;padding:0.4mm 1mm;' + (J < 3 ? 'border-right:0.2mm solid #111' : '') + '"><span style="font-size:0.8em;color:#444">' + I[0] + '</span><div data-pr-param="' + I[1] + '">' + b(H[I[1]]) + '</div></div>';
}).join('') + '</div>';
}
var j = '.pv-vp .d2-papel{fill:#fff}.pv-vp .d2-corte{stroke:#111;stroke-linejoin:miter}.pv-vp .d2-vista{stroke:#2b2b2b;fill:none;stroke-linecap:round}' +
'.pv-vp .d2-cota line,.pv-vp .d2-eixo,.pv-vp .d2-nivel-l,.pv-vp .d2-tit-l,.pv-vp .d2-chao-l,.pv-vp .d2-chao-t{stroke:#111}' +
'.pv-vp .d2-esc-seta,.pv-vp .d2-amb-cheio{fill:#111;stroke:none}.pv-vp .d2-esc-fundo{fill:#fff;stroke:none}' +
'.pv-vp .d2-cota-tx,.pv-vp .d2-nivel-tx,.pv-vp .d2-esc-tx,.pv-vp .d2-tit-tx,.pv-vp .d2-tit-esc,.pv-vp .d2-marca-tx,.pv-vp .d2-amb-tx,.pv-vp .d2-amb-leg-tit,.pv-vp .d2-amb-leg-tx{fill:#111;font-family:Arial,Helvetica,sans-serif}' +
'.pv-vp .d2-tit-tx,.pv-vp .d2-marca-tx,.pv-vp .d2-amb-nome{font-weight:bold}.pv-vp .d2-cota-pt,.pv-vp .d2-marca-seta,.pv-vp .d2-nivel-tri{fill:#111}' +
'.pv-vp .d2-norte-c{fill:#fff;stroke:#111}.pv-vp .d2-norte-p{fill:#111;stroke:#111}.pv-vp .d2-norte-tx{fill:#111;font-family:Arial,Helvetica,sans-serif;font-weight:bold}.pv-vp .d2-marca-circ{fill:#fff;stroke:#111}.pv-vp pattern line{stroke:#111}.pv-vp .d2-cad-l{stroke:#9aa3ad;fill:none}.pv-vp .d2-cad-tx{fill:#9aa3ad}' +
'.pv-vp .d2-amb-alvo{fill:none;stroke:none}.pv-vp .d2-amb-sep{stroke:#2b2b2b}.pv-vp .d2-amb-cor{stroke:none}.pv-vp .d2-amb-leg-cor{stroke:#111}.pv-vp .d2-amb-sel-l{display:none}' +
'.pv-vp .d2-acima-l{stroke:#111;fill:none}.pv-vp .d2-acima-tx{fill:#111;font-family:Arial,Helvetica,sans-serif}.pv-vp .d2-acima-cz .d2-acima-tx{fill:#6b7178}' +
'.pv-vp .d2-pag-rec{fill:none;stroke:none}.pv-vp .d2-pag-bol{fill:none;stroke:none}.pv-vp .d2-pag-pc{stroke:#6b7682;stroke-linejoin:miter;fill:none}.pv-vp .d2-pag-rev{stroke:#1a6cb5;fill:none}' +
'.pv-vp .d2-pag-velha .d2-pag-pc,.pv-vp .d2-pag-velha .d2-pag-rev{stroke:#b42318}.pv-vp .d2-pag-aviso{fill:#b42318;font-family:Arial,Helvetica,sans-serif;font-weight:600}' +
':where(.pv-vp [class*="d2-pag-"]:not([fill])){fill:none}' +
'.pv-vp .a7-l,.pv-vp .a7-marca,.pv-vp .a7-hach{stroke:#111;fill:none}.pv-vp .a7-l{stroke-linecap:butt}' +
'.pv-vp .a7-tx{fill:#111;font-family:Arial,Helvetica,sans-serif}.pv-vp .a7-cheio,.pv-vp .a7-hach-p,.pv-vp .a7-solido{fill:#111}.pv-vp .a7-solido{stroke:none}' +
'.pv-vp .a7-cinza{fill:#cfd3d8;stroke:none}.pv-vp .a7-fundo{fill:#fff}.pv-vp .a7-borda,.pv-vp .a7-trava{stroke:#111}.pv-vp .a7-trava{fill:none}' +
'.pv-vp .a7-nuvem-l{stroke:#111;fill:none;stroke-linejoin:round}.pv-vp .a7-nuvem-tag{stroke:#111}.pv-vp .a7-mascara{fill:#fff;stroke:none}.pv-vp .a7-semtraco,.pv-vp .a7-invisivel{stroke:none}' +
'.pv-vp .d2-ident-tx{fill:#111;font-family:Arial,Helvetica,sans-serif;font-weight:bold}.pv-vp .d2-ident-moldura{fill:#fff;stroke:#111}.pv-vp .d2-ident-alvo{fill:none;stroke:none}.pv-vp .d2-ident-ch{stroke:#111;fill:none}.pv-vp .d2-ident-pt{fill:#111;stroke:none}' +
'.pv-vp .d2-p6-chamada-l,.pv-vp .d2-p6-recorte{stroke:#111;fill:none}.pv-vp .d2-p6-l{fill:none;stroke-linecap:round}';
function k(G, H) {
var I = H.penasPx || {}, J = a.Prancha, K = H.penasMm || (J && J.PENAS_PAPEL && J.PENAS_PAPEL[H.pena]) || {};
for (var L in I) if (I.hasOwnProperty(L) && Math.abs(+I[L] - G) < 1e-6 && K[L] != null) return K[L];
return G * 0.2;
}
function l(G, H) {
var I = +H.escala || 50, J = H.recorte ? { x: H.recorte.x0, y: H.recorte.y0, w: H.recorte.x1 - H.recorte.x0, h: H.recorte.y1 - H.recorte.y0 } : G.vb;
var K = 'd2-hach-' + String(H.vistaId).replace(/[^\w-]/g, '_');
return m(String(G.svg || ''), K + (H.escalaPropria ? '-' + H.escala : ''))
.replace(/^<svg[^>]*>/, '<svg xmlns="http://www.w3.org/2000/svg" class="pv-vp" width="100%" height="100%" viewBox="' + J.x + ' ' + J.y + ' ' + J.w + ' ' + J.h + '" preserveAspectRatio="xMidYMid meet" style="display:block;overflow:hidden"><style>' + j + '</style>')
.replace(/(data-mm="([\d.]+)"[^>]*?)?stroke-width="([\d.]+)"( data-mm="([\d.]+)")? vector-effect="non-scaling-stroke"/g, function (L, M, N, O, P, Q) {
var R = +N > 0 ? +N : +Q, S = isFinite(R) && R > 0 ? R : k(+O, G);
return (M || '') + 'stroke-width="' + (Math.round(S * I / 1000 * 1e6) / 1e6) + '"' + (P || '');
})
.replace(/stroke-dasharray="[^"]*" data-traco="([^"]*)"/g, 'stroke-dasharray="$1"');
}
function m(G, H) {
var I = {}, J = /<(?:pattern|clipPath|marker|mask|linearGradient|radialGradient)\b[^>]*?\sid="([^"]+)"/g, K;
while ((K = J.exec(G))) I[K[1]] = K[1].indexOf('d2-hach') === 0 ? K[1].replace('d2-hach', H) : H + '-' + K[1];
return G.replace(/(\sid="|url\(#|href="#)([^")]+)(?=[")])/g, function (L, M, N) { return I.hasOwnProperty(N) ? M + I[N] : L; })
.replace(/d2-hach/g, function (L, M, N) { return N.substr(M, H.length) === H ? L : H; });
}
function n(G, H, I, J, K, L) {
var M = a.BimVisual, N = H && H.papel; if (!M || !N || !N.visual || !M.existe(N.visual)) return null;
var O = M.ler(N.visual, N.tipo), P = a.SvgPdf, Q = 3.53;
var R = M.tituloFolha(O, { num: G.numeroDetalhe, nome: G.tituloVista, esc: H.tipo === '3d' ? 'SEM ESCALA (VISTA 3D)' : 'ESCALA 1:' + G.escala, hNome: Q, hEsc: I ? 3.58 : 2.47,
papelBranco: String(L || '#fff').toLowerCase() !== String(O.papel).toLowerCase(), larg: P && P.largura ? function (S, T) { return P.largura(S, T, true); } : null });
return { svg: M.svgMm(R.pecas, function (S, T) { return [J + S, K + T]; }), w: R.w, h: R.h };
}
function o(G, H, I, J) {
if (G.mostrarTitulo === false) return '';
var K = n(G, H, I, 0, 0, J);
if (K) return '<div data-pv-titulo="1" style="position:absolute;left:0;top:' + c(G.h + 1.5) + ';white-space:nowrap"><svg xmlns="http://www.w3.org/2000/svg" width="' + c(K.w) + '" height="' + c(K.h) + '" viewBox="0 0 ' + Math.round(K.w * 100) / 100 + ' ' + K.h + '" style="display:block;overflow:visible;font-family:Arial,Helvetica,sans-serif">' + K.svg + '</svg></div>';
return '<div data-pv-titulo="1" style="position:absolute;left:0;top:' + c(G.h + 1.5) + ';display:flex;align-items:center;gap:2mm;white-space:nowrap">' +
'<svg width="8mm" height="8mm" viewBox="0 0 8 8" style="flex:0 0 8mm"><circle cx="4" cy="4" r="3.8" fill="none" stroke="#111" stroke-width="0.25"/>' +
'<text x="4" y="' + (I ? '5.28" font-size="3.58' : '5.1" font-size="3.1') + '" text-anchor="middle" font-weight="bold" font-family="Arial" fill="#111" data-pv-num="1">' + b(G.numeroDetalhe) + '</text></svg>' +
'<div><div data-pv-nome="1" style="font-weight:bold;font-size:10pt;border-bottom:0.5mm solid #111;padding-right:8mm">' + b(String(G.tituloVista || '').toUpperCase()) + '</div>' +
'<div data-pv-escala="1" style="font-size:' + (I ? '10pt;line-height:1' : '7pt') + ';margin-top:0.4mm">' + (H && H.tipo === '3d' ? 'SEM ESCALA (VISTA 3D)' : 'ESC 1:' + b(G.escala)) + '</div></div></div>';
}
function p(G, H, I, J) {
var K = a.FolhaNorma; if (!K || !I.norma) return '';
var L = I.papel, M = K.elementos(G, H, I, { empresa: J.empresa }), N = J.modeloEscuro, O = M.qr, P; if (N) M.qr = null;
P = K.svg(M, { editor: !!J.editor }); if (N) P = a.BimVisual.vestirFolha(P, N) + (O && !O.noCarimbo ? K.svgQr(O, true) : '');
return '<svg data-pv-norma="1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + L.w + ' ' + L.h + '" style="' + d(0, 0, L.w, L.h, 'display:block;pointer-events:none;font-family:Arial,Helvetica,sans-serif') + '">' +
P + '</svg>';
}
function q(G) {
var H = G.moldura, I = G.linhaQuadro;
return '<div data-pv-quadro="1" style="' + d(H.x - I / 2, H.y - I / 2, H.w + I, H.h + I, 'box-sizing:border-box;border:' + I + 'mm solid #111;pointer-events:none') + '"></div>';
}
function r(G, H) {
var I = a.FolhaNorma, J = I && G.qr && G.qr.noCarimbo ? I.qrDaFolha(G, H.empresa) : null; if (!J) return '';
return '<svg data-pv-qr="1" xmlns="http://www.w3.org/2000/svg" viewBox="' + [J.x, J.y, J.tam, J.tam].join(' ') + '" style="' + d(J.x, J.y, J.tam, J.tam, 'display:block;pointer-events:none') + '">' + I.svgQr(J) + '</svg>';
}
function s(G, H) {
if (H.semColuna && H.notas && (G.coluna || []).length) H = { coluna: H.notas, carimbo: { h: -2 }, letraNotas: H.letraNotas };
var I = H.coluna, J = I.h - H.carimbo.h - 2;
if (H.semColuna || J < 6) return '';
var K = H.letraNotas || Math.max(5.6, Math.min(7.6, I.w / 28));
var L = (G.coluna || []).map(function (M) {
return '<div style="padding:1.6mm 2.5mm 0.6mm"><div style="font-weight:bold;text-decoration:underline;margin-bottom:0.8mm">' + b(M.titulo) + '</div><ul style="margin:0;padding-left:3mm">' +
M.itens.map(function (N) { return '<li style="margin:0 0 0.5mm">' + b(N) + '</li>'; }).join('') + '</ul></div>';
}).join('');
return '<div style="' + d(I.x, I.y, I.w, J, 'border-left:0.35mm solid #111;font-size:' + K + 'pt;line-height:1.28;overflow:hidden') + '">' + L + '</div>';
}
function t(G) {
if (!G) return '';
var H = b(G.cor || '#000000'), I = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 4" width="' + c(9) + '" height="' + c(4) + '" style="display:block">' +
'<rect x="0.2" y="0.2" width="8.6" height="3.6" fill="' + b(G.fill || 'none') + '" stroke="' + H + '" stroke-width="0.3"' + (G.tracejado ? ' stroke-dasharray="1.2 0.8"' : '') + '/>';
if (G.hachura) {
var J, K = '';
for (J = -4; J <= 9; J += 1.4) K += 'M' + J + ' 4L' + (J + 4) + ' 0';
if (G.hachura === 'drywall') for (J = -4; J <= 9; J += 1.4) K += 'M' + J + ' 0L' + (J + 4) + ' 4';
I += '<path d="' + K + '" stroke="' + H + '" stroke-width="0.18" fill="none"/>';
}
return I + '</svg>';
}
function u(G, H) {
var I = a.Prancha, J = a.SvgPdf, K = G && G.amostras ? Math.min(11, G.w * 0.4) : 0;
var L = J && J.largura ? function (O, P, Q) { return J.largura(String(O), P, !!Q); } : null, M = H && a.FolhaLetra;
if (M && I && I.colunasTabela) { var N = M.tabela(G, G.w - K, I.colunasTabela, L); return { wa: K, medir: L, cws: N.cws, tab: N }; }
return { wa: K, medir: L, cws: I && I.colunasTabela ? I.colunasTabela(G, G.w - K, L) : null };
}
function v(G, H) {
var I = G.tab, J = -1;
return '<table data-pv-tabela="1" style="border-collapse:collapse;font-size:' + c(I.corpo) + ';line-height:' + c(I.passo) + ';width:100%;table-layout:fixed"><colgroup>' +
(H ? '<col style="width:' + c(G.wa) + '">' : '') + I.cws.map(function (K) { return '<col style="width:' + c(K) + '">'; }).join('') + '</colgroup>' + I.linhas.map(function (K) {
var L = K.cab ? 'th' : 'td', M = 'border:0.2mm solid ' + (K.cab ? '#333;background:#eef2f5' : '#999') + ';padding:0 0.8mm;height:' + c(K.h) + ';box-sizing:border-box;overflow:hidden;white-space:nowrap;'; if (!K.cab) J++;
return '<tr>' + (H ? '<' + L + ' style="' + M + '">' + (K.cab ? '' : t(H[J])) + '</' + L + '>' : '') + K.cels.map(function (N) { return '<' + L + ' style="' + M + 'text-align:' + (H && !K.cab ? 'left' : 'center') + '">' + N.map(b).join('<br>') + '</' + L + '>'; }).join('') + '</tr>';
}).join('') + '</table>';
}
function w(G, H) { return G && H && H.modeloEscuro ? a.BimVisual.vestirHtml(G, H.modeloEscuro) : G; }
function x(G, H, I) { var J = y(G, H, I); return G.tipo === 'viewport' ? J : w(J, H); }
function y(G, H, I) {
var J = '', K = H && H.modeloEscuro ? ';background:white' : '';
if (G.tipo === 'desenho') {
var L = a.FolhaDesenho; if (!L) return '';
var M = L.svg(G, { x: G.x, y: G.y, editor: !!H.editor, numeroRev: L.numeroRev(G, H.projeto), imagem: function (ca, da, ea, fa, ga) {
var ha = H.imagens && H.imagens[ca.chave];
return ha ? (K ? '<rect x="' + da + '" y="' + ea + '" width="' + fa + '" height="' + ga + '" fill="white"/>' : '') + '<image href="' + b(ha) + '" x="' + da + '" y="' + ea + '" width="' + fa + '" height="' + ga + '" preserveAspectRatio="xMidYMid meet"/>'
: '<rect x="' + da + '" y="' + ea + '" width="' + fa + '" height="' + ga + '" fill="none" stroke="#b3261e" stroke-width="0.3" stroke-dasharray="2 1"/><text x="' + (da + fa / 2) + '" y="' + (ea + ga / 2) + '" font-size="2.6" text-anchor="middle" fill="#b3261e">imagem não está neste computador</text>';
} });
if (H.letraNorma && a.FolhaLetra) M = a.FolhaLetra.piso(M, 1).svg;
return '<div data-pv-bloco="' + I + '" data-pv-tipo="desenho" data-pv-forma="' + b(G.forma) + '"' + (G.pts || G.forma === 'elipse' || G.forma === 'poligono' ? ' data-pv-pontos="1"' : '') + ' style="' + d(G.x, G.y, G.w, G.h) + '"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (G.w || 0.01) + ' ' + (G.h || 0.01) + '" width="' + c(G.w || 0.01) + '" height="' + c(G.h || 0.01) + '" style="position:absolute;left:0;top:0;overflow:visible">' + M + '</svg></div>';
}
if (G.tipo === 'viewport') {
var N = H.viewports && ((G.escalaPropria && H.viewports[G.vistaId + '@' + G.escala]) || H.viewports[G.vistaId]);
J = N ? l(N, G)
: w('<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;border:0.3mm dashed #b3261e;color:#b3261e;font-size:9pt;text-align:center">vista "' + b(G.tituloVista) + '" sem desenho (abra o modelo da obra)</div>', H);
if (G.rot) { var O = G.rot === 90 || G.rot === 270; J = '<div style="position:absolute;left:50%;top:50%;width:' + c(O ? G.h : G.w) + ';height:' + c(O ? G.w : G.h) + ';transform:translate(-50%,-50%) rotate(' + G.rot + 'deg)">' + J + '</div>'; }
return '<div data-pv-bloco="' + I + '" data-pv-vp="' + b(G.vistaId) + '"' + (G.fixa ? ' data-pv-fixa="1"' : '') + ' style="' + d(G.x, G.y, G.w, G.h) + '">' + J + w(o(G, N, H.letraNorma, H.papelFolha), H) + (G.fixa && H.editor ? '<div data-pv-pino="1" title="Vista fixada (alfinete): não arrasta. Solte para mover." style="position:absolute;right:-1mm;top:-1mm;width:5mm;height:5mm;border-radius:50%;background:#1a6cb5;color:#fff;font-size:3.4mm;line-height:5mm;text-align:center;pointer-events:none">&#128204;</div>' : '') + '</div>';
}
if (G.tipo === 'vista') {
var P = H.vistas && H.vistas[G.vistaId || G.origemVista];
J = P ? '<img src="' + b(P) + '" style="width:100%;height:100%;object-fit:contain' + K + '">'
: '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;border:0.3mm dashed #b3261e;color:#b3261e;font-size:9pt;text-align:center">vista "' + b(G.titulo) + '" não encontrada nesta obra</div>';
} else if (G.tipo === 'imagem') {
var Q = H.imagens && H.imagens[G.chave];
J = Q ? '<img src="' + b(Q) + '" style="width:100%;height:100%;object-fit:contain' + K + '">'
: '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;border:0.3mm dashed #b3261e;color:#b3261e;font-size:9pt">imagem não está neste computador</div>';
} else if (G.tipo === 'texto') {
var R = H.letraNorma ? c(Math.max(2.5, +G.alt || 0) / 0.716) : G.alt > 0 ? c(G.alt / 0.716) : '8pt';
var S = (G.cor ? ';color:' + G.cor : '') + (G.italico ? ';font-style:italic' : '') + (G.fonte === 'mono' ? ';font-family:\'Courier New\',Courier,monospace' : '');
var T = G.alinh ? ' style="width:max-content;margin-left:' + (G.alinh === 'centro' ? '50%;transform:translateX(-50%)' : '100%;transform:translateX(-100%)') + '"' : '';
var U = a.Prancha;
J = '<div data-pv-texto="1" style="font-size:' + R + ';line-height:1.3;white-space:pre' + (G.negrito ? ';font-weight:bold' : '') + S + '">' + (G.linhas || []).map(function (ca) { if (ca && H.campos && U && U.autotexto) ca = U.autotexto(ca, H.campos); return '<div' + T + '>' + (ca ? b(ca) : '&#160;') + '</div>'; }).join('') + '</div>';
} else if (G.tipo === 'tabela') {
var V = G.amostras || null;
var W = a.Prancha, X = u(G, H.letraNorma), Y = X.wa, Z = X.medir, _ = X.cws;
var $ = function (ca, da, ea) { var fa = _ && W.fonteQueCabe ? W.fonteQueCabe(ca, _[da], 2.4, Z, ea) : 2.4; return 'font-size:' + (Math.round(fa / 0.3528 * 100) / 100) + 'pt;'; };
var aa = 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
if (X.tab) J = v(X, V); else
J = '<table data-pv-tabela="1" style="border-collapse:collapse;font-size:6.8pt;width:100%;table-layout:fixed">' +
(_ ? '<colgroup>' + (V ? '<col style="width:' + c(Y) + '">' : '') + _.map(function (ca) { return '<col style="width:' + c(ca) + '">'; }).join('') + '</colgroup>' : '') + '<tr>' +
(V ? '<th style="border:0.2mm solid #333;background:#eef2f5;padding:0.3mm 0.8mm"></th>' : '') + (G.cabecalho || []).map(function (ca, da) { return '<th style="border:0.2mm solid #333;background:#eef2f5;padding:0.3mm 0.8mm;' + aa + $(ca, da, true) + '">' + b(ca) + '</th>'; }).join('') + '</tr>' +
(G.linhas || []).map(function (ca, da) { return '<tr>' + (V ? '<td style="border:0.2mm solid #999;padding:0.3mm 0.8mm;width:11mm">' + t(V[da]) + '</td>' : '') + ca.map(function (ea, fa) { return '<td style="border:0.2mm solid #999;padding:0.3mm 0.8mm;' + aa + $(ea, fa, false) + (V ? 'text-align:left' : 'text-align:center') + '">' + b(ea) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
}
var ba = G.titulo ? '<div style="position:absolute;left:0;top:' + c((X && X.tab ? Math.max(G.h, X.tab.linhas.reduce(function (ca, da) { return ca + da.h; }, 0)) : G.h) + 1) + ';font-size:10pt;white-space:nowrap">' + b(G.titulo) +
(G.subtitulo ? '<div style="font-size:' + (H.letraNorma ? '10pt' : '7pt') + '">' + b(G.subtitulo) + '</div>' : '') + '</div>' : '';
return '<div data-pv-bloco="' + I + '" data-pv-tipo="' + G.tipo + '" style="' + d(G.x, G.y, G.w, G.h) + '">' + J + ba + '</div>';
}
function z(G, H, I) {
var J = a.Prancha; if (!I.editor || !G.eixoGuia || !J || !J.eixoGuiaLinhas) return '';
var K = J.eixoGuiaLinhas(G, H), L = H.area;
return '<div data-pv-eixo="1" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none">' +
K.xs.map(function (M) { return '<div style="' + d(M, L.y, 0.0001, L.h, 'border-left:0.25mm dashed rgba(26,108,181,.45)') + '"></div>'; }).join('') +
K.ys.map(function (M) { return '<div style="' + d(L.x, M, L.w, 0.0001, 'border-top:0.25mm dashed rgba(26,108,181,.45)') + '"></div>'; }).join('') + '</div>';
}
function A(G, H) {
var I = null, J = null, K = true, L = (H && H.viewports) || {}, M = a.BimVisual;
(G.blocos || []).forEach(function (Q) {
if (Q.tipo !== 'viewport') return; var R = (Q.escalaPropria && L[Q.vistaId + '@' + Q.escala]) || L[Q.vistaId]; if (!R || R.tipo === '3d') return;
var S = R.papel && R.papel.cor; if (!S || (I && I !== S)) { K = false; return; } I = S; J = R.papel;
});
if (!K || !I || !/^#[0-9a-f]{6}$/i.test(I)) return '#fff';
var N = parseInt(I.substr(1, 2), 16), O = parseInt(I.substr(3, 2), 16), P = parseInt(I.substr(5, 2), 16);
if (0.3 * N + 0.59 * O + 0.11 * P > 200) return I;
return J && J.visual && M && M.vestirHtml && M.existe(J.visual) && M.ler(J.visual, J.tipo).inverte ? I : '#fff';
}
function B(G, H) {
var I = a.BimVisual, J = A(G, H), K = (H && H.viewports) || {}, L = null; if (J === '#fff' || !I || !I.vestirHtml) return null;
(G.blocos || []).some(function (M) {
var N = M.tipo === 'viewport' && ((M.escalaPropria && K[M.vistaId + '@' + M.escala]) || K[M.vistaId]), O = N && N.tipo !== '3d' && N.papel;
if (O && I.existe(O.visual)) L = I.ler(O.visual, O.tipo); return !!L;
});
return L && L.inverte ? L : null;
}
function C(G, H, I, J) {
I = I || {};
if (a.Prancha && a.Prancha.camposDoTexto) I.campos = a.Prancha.camposDoTexto(G, H, I.projeto, I.empresa);
var K = J, L = K.papel, M = K.moldura, N;
I.papelFolha = A(H, I);
var O = I.modeloEscuro = H.imagemInteira ? null : B(H, I), P = function (Q) { return O ? a.BimVisual.vestirHtml(Q, O) : Q; };
I.letraNorma = !!K.norma;
if (H.imagemInteira && I.imagens && I.imagens[H.imagemInteira]) {
N = '<img src="' + b(I.imagens[H.imagemInteira]) + '" style="position:absolute;left:0;top:0;width:' + c(L.w) + ';height:' + c(L.h) + '">';
N += (H.blocos || []).map(function (Q, R) { return x(Q, I, R).replace(/^<div /, '<div data-pv-mao="1" '); }).join('');
} else {
N = (K.norma ? p(G, H, K, I) : P('<div style="' + d(M.x, M.y, M.w, M.h, 'border:0.5mm solid #111') + '"></div>')) +
(H.blocos || []).map(function (Q, R) { return x(Q, I, R); }).join('') + P(s(G, K)) + h(G, H, K, I) + (K.norma ? r(K, I) + P(q(K)) : '') +
(O ? z(H, K, I).replace(/rgba\(26,108,181,/g, 'rgba(255,255,255,') : z(H, K, I));
}
return '<div class="folha" style="position:relative;width:' + c(L.w) + ';height:' + c(L.h) + ';overflow:hidden;page-break-after:always;break-after:page;background:' + I.papelFolha + ';font-family:Arial,Helvetica,sans-serif;color:#111">' + N + '</div>';
}
function D(G, H, I) {
var J = I.papel, K = typeof window !== 'undefined' ? window.Prancha : (typeof a !== 'undefined' ? a.Prancha : null), L = {};
var M = (G.folhas || []).map(function (N) {
var O = (K && K.geometriaDe && (N.formato || N.orientacao)) ? K.geometriaDe(G, N) : I, P = O.papel, Q = 'p' + P.w + 'x' + P.h;
if (P.w !== J.w || P.h !== J.h) L[Q] = '@page ' + Q + '{size:' + P.w + 'mm ' + P.h + 'mm;margin:0}';
var R = C(G, N, H, O);
return (P.w !== J.w || P.h !== J.h) ? R.replace('<div class="folha" style="', '<div class="folha" style="page:' + Q + ';') : R;
}).join('');
return '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + b(G.nome) + '</title><style>@page{size:' + J.w + 'mm ' + J.h + 'mm;margin:0}' + Object.keys(L).map(function (N) { return L[N]; }).join('') +
'html,body{margin:0;padding:0;background:#fff}.folha:last-child{page-break-after:auto;break-after:auto}' +
'@media screen{body{background:#666}.folha{margin:10px auto;box-shadow:0 2px 12px rgba(0,0,0,.4)}}</style></head><body>' + M + '</body></html>';
}
function E(G, H, I) {
var J = D(G, H, I);
if (H && H.titulo) J = J.replace('<title>' + b(G.nome) + '</title>', '<title>' + b(H.titulo) + '</title>');
return J;
}
var F = { colunasDe: u, blocoHtml: x, folha: C, documento: E, viewportSvg: l, papelDaFolha: A, modeloEscuro: B, tituloVista: o, tituloDoModelo: n, ESTILO_PAPEL: j, carimboRA: g, COR_DESTAQUE: e };
a.PranchaUI = F;
if (typeof module !== 'undefined' && module.exports) module.exports = F;
})(typeof window !== 'undefined' ? window : this);
