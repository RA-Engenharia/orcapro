/*RA:f2e3808559cb23bb53bc0b9e1943a959:c0bae1af9aa08335e2ce8de8fec0867e*/
(function (a) {
'use strict';
function b(l) { return String(l == null ? '' : l).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }
function c(l, m) { if (l == null || !isFinite(l)) return '—'; return (+l).toFixed(m == null ? 2 : m).replace('.', ','); }
function d(l) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(l || '')); return m ? m[3] + '/' + m[2] + '/' + m[1] : b(l || ''); }
function e(l, m) {
for (var n = 0; n < l.length; n++) if (l[n].de <= m && m < l[n].ate) return n;
return l.length - 1;
}
function f(l, m, n) {
n = n || {};
var o = [], p = {};
(l.spt || []).forEach(function (u) { var v = e(m, u.prof); (p[v] = p[v] || []).push(u); });
var q = {};
(l.spt || []).forEach(function (u) {
var v = e(m, u.prof), w = m[v] || {};
var x = u.golpes || [], y = u.pen || [];
var z = x.length >= 3;
var A = z ? x.map(function (E, F) { return E + '/' + (y[F] || 15); }).join(' · ') : (x[0] != null ? x[0] + '/' + (y[0] || '') : '—');
var B = z ? (x[0] + x[1]) : (x[0] != null ? x[0] : null);
var C = Math.min(100, (u.N || 0) / 50 * 100);
var D = '';
if (!q[v]) {
q[v] = true;
D = '<td class="sd-cam' + (w.critico ? ' sd-crit' : '') + '" rowspan="' + p[v].length + '" style="border-left:4px solid ' + b(w.cor) + '">' +
'<b>' + c(w.de) + ' – ' + c(w.ate) + ' m</b><br>' + b(w.descricao) + (w.critico ? '<br><span class="sd-tag">' + (typeof Icones !== 'undefined' && Icones.get ? Icones.get('alerta', 12) + ' ' : '') + 'SOLO CRÍTICO</span>' : '') + '</td>';
}
o.push('<tr class="' + (w.critico ? 'sd-lcrit' : '') + '" data-prof="' + u.prof + '">' +
'<td class="sd-num">' + c(u.prof) + '</td><td>' + b(A) + '</td><td class="sd-num">' + (B == null ? '—' : B) + '</td>' +
'<td class="sd-num"><b>' + (u.N == null ? '—' : u.N) + '</b>' + (u.bruto && !z ? '<br><small>' + b(u.bruto) + '</small>' : '') + '</td>' +
'<td class="sd-bar"><span style="width:' + C + '%;background:' + (u.N === 0 ? '#b3261e' : '#37474f') + '"></span></td>' + D +
'<td>' + b(w.designacao || '') + '</td></tr>');
});
var r = l.equipe || {};
var s = '<div class="sd-cab">' +
'<div class="sd-tit">SONDAGEM DE SIMPLES RECONHECIMENTO DO SOLO COM SPT — ' + b(n.norma || 'NBR 6484:2020') + '</div>' +
'<div class="sd-grid">' +
'<div><span>Furo</span><b>' + b(l.id) + '</b></div>' +
'<div><span>Empresa / trabalho</span>' + b(n.empresa || '') + (n.trabalho ? ' · ' + b(n.trabalho) : '') + '</div>' +
'<div><span>Início / término</span>' + d(l.inicio) + ' – ' + d(l.termino) + '</div>' +
'<div><span>Nível d\'água</span><b style="color:#1565c0">' + c(l.na) + ' m</b>' + (l.naData ? ' (' + d(l.naData) + ')' : '') + '</div>' +
'<div><span>Profundidade final</span>' + c(l.fim) + ' m</div>' +
'<div><span>Coordenadas</span>' + b(l.coordenadas || '—') + (l.datum ? ' · ' + b(l.datum) : '') + '</div>' +
'</div>' +
'<div class="sd-eq">' + b((n.equipamento && n.equipamento.amostrador) || '') + (n.equipamento && n.equipamento.martelo ? ' · ' + b(n.equipamento.martelo) : '') + '</div></div>';
var t = '<div class="sd-rod">' + (l.criterioParada ? b(l.criterioParada) + '. ' : '') +
(r.sondador ? 'Sondador: ' + b(r.sondador) + '. ' : '') + (r.responsavel ? 'Responsável: ' + b(r.responsavel) + '. ' : '') +
'N = golpes dos 30 cm finais; "1/72" = um golpe e o amostrador afundou 72 cm (N = 0, solo que não resiste).</div>';
return s + '<table class="sd-tab"><thead><tr><th>Prof. (m)</th><th>Golpes / penetração (cm)</th><th>30 cm iniciais</th><th>N (30 cm finais)</th>' +
'<th>N-SPT</th><th>Camada</th><th>Designação (NBR 6484)</th></tr></thead><tbody>' + o.join('') + '</tbody></table>' + t;
}
function g(l, m, n) {
n = n || {};
var o = n.largura || 220, p = n.altura || 520, q = n.zmax || Math.ceil(l.fim || 20);
var r = 34, s = 46, t = (p - 30) / q, u = function (A) { return 16 + A * t; };
var v = ['<svg class="sd-perfil" viewBox="0 0 ' + o + ' ' + p + '" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Arial" font-size="9">'];
v.push('<defs><pattern id="sdcrit" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#b3261e" stroke-width="1.4"/></pattern></defs>');
m.forEach(function (A) {
if (A.de >= q) return;
var B = u(A.de), C = u(Math.min(A.ate, q));
v.push('<rect x="' + r + '" y="' + B + '" width="' + s + '" height="' + Math.max(0.5, C - B) + '" fill="' + A.cor + '" stroke="#555" stroke-width="0.4"/>');
if (A.critico) v.push('<rect x="' + r + '" y="' + B + '" width="' + s + '" height="' + Math.max(0.5, C - B) + '" fill="url(#sdcrit)" stroke="#b3261e" stroke-width="1"/>');
});
for (var w = 0; w <= q; w += (q > 12 ? 2 : 1)) v.push('<line x1="' + (r - 4) + '" y1="' + u(w) + '" x2="' + r + '" y2="' + u(w) + '" stroke="#333"/><text x="' + (r - 6) + '" y="' + (u(w) + 3) + '" text-anchor="end">' + w + '</text>');
var x = r + s + 6;
(l.spt || []).forEach(function (A) {
if (A.prof > q) return;
var B = Math.max(1, (A.N || 0) / 60 * (o - x - 22));
v.push('<rect x="' + x + '" y="' + (u(A.prof) - 4) + '" width="' + B + '" height="8" fill="' + (A.N === 0 ? '#b3261e' : '#455a64') + '"/>');
v.push('<text x="' + (x + B + 3) + '" y="' + (u(A.prof) + 3) + '" fill="' + (A.N === 0 ? '#b3261e' : '#222') + '">' + (A.N == null ? '' : A.N) + '</text>');
});
if (l.na != null && l.na < q) v.push('<line x1="' + (r - 6) + '" y1="' + u(l.na) + '" x2="' + (o - 4) + '" y2="' + u(l.na) + '" stroke="#1565c0" stroke-dasharray="4 2" stroke-width="1.2"/><text x="' + (o - 4) + '" y="' + (u(l.na) - 3) + '" text-anchor="end" fill="#1565c0">NA ' + c(l.na) + '</text>');
if (n.estaca && n.estaca.L) {
var y = r + s / 2, z = u(n.estaca.L);
v.push('<rect x="' + (y - 5) + '" y="' + u(0) + '" width="10" height="' + Math.max(1, z - 6 - u(0)) + '" fill="' + (n.estaca.cor || '#6d7a3f') + '" stroke="#222" stroke-width="0.6"/>' +
'<polygon points="' + (y - 5) + ',' + (z - 6) + ' ' + (y + 5) + ',' + (z - 6) + ' ' + y + ',' + z + '" fill="' + (n.estaca.cor || '#6d7a3f') + '" stroke="#222" stroke-width="0.6"/>');
}
v.push('<g class="sd-cursor" data-k="' + t + '" data-top="16" style="display:' + (n.cursor != null ? 'inline' : 'none') + '" transform="translate(0,' + (n.cursor != null ? u(n.cursor) - 16 : 0) + ')">' +
'<line x1="0" y1="16" x2="' + o + '" y2="16" stroke="#e65100" stroke-width="1.6"/><text class="sd-cursor-txt" x="2" y="13" fill="#e65100" font-weight="bold">' + (n.cursor != null ? c(n.cursor) + ' m' : '') + '</text></g>');
v.push('<text x="' + r + '" y="10" font-weight="bold">' + b(l.id) + '</text></svg>');
return v.join('');
}
function h(l, m) {
m = m || {};
var n = m.largura || 420, o = m.altura || 360, p = m.Lmax || 8, q = m.Qmax || Math.max(100, Math.ceil(((m.carga || 0) * 2.2) / 25) * 25);
var r = 38, s = 18, t = n - r - 12, u = o - s - 40;
var v = function (C) { return r + Math.min(C, q) / q * t; }, w = function (C) { return s + C / p * u; };
var x = ['<svg class="sd-curva" viewBox="0 0 ' + n + ' ' + o + '" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Arial" font-size="9">'];
if (m.janela) x.push('<rect x="' + r + '" y="' + w(m.janela[0]) + '" width="' + t + '" height="' + (w(m.janela[1]) - w(m.janela[0])) + '" fill="#fde3df"/>');
if (m.critico != null && m.critico < p) x.push('<rect x="' + r + '" y="' + w(m.critico) + '" width="' + t + '" height="' + (s + u - w(m.critico)) + '" fill="#b3261e" fill-opacity="0.08"/><text x="' + (r + 4) + '" y="' + (w(m.critico) + 11) + '" fill="#b3261e">solo crítico a partir de ' + c(m.critico) + ' m</text>');
for (var y = 0; y <= q; y += q / 5) x.push('<line x1="' + v(y) + '" y1="' + s + '" x2="' + v(y) + '" y2="' + (s + u) + '" stroke="#ddd"/><text x="' + v(y) + '" y="' + (s - 5) + '" text-anchor="middle">' + Math.round(y) + '</text>');
for (var z = 0; z <= p; z += 1) x.push('<line x1="' + r + '" y1="' + w(z) + '" x2="' + (r + t) + '" y2="' + w(z) + '" stroke="#eee"/><text x="' + (r - 4) + '" y="' + (w(z) + 3) + '" text-anchor="end">' + z + '</text>');
var A = l.filter(function (C) { return C.L <= p; });
function B(C, D, E, F) { x.push('<polyline fill="none" stroke="' + D + '" stroke-width="' + E + '"' + (F ? ' stroke-dasharray="' + F + '"' : '') + ' points="' + A.map(function (G) { return v(G[C]).toFixed(1) + ',' + w(G.L).toFixed(1); }).join(' ') + '"/>'); }
B('aoki', '#1f4e79', 1.2); B('decourt', '#6aa0d8', 1.2, '4 2'); B('Qadm', '#1b5e20', 2.4);
if (m.carga) x.push('<line x1="' + v(m.carga) + '" y1="' + s + '" x2="' + v(m.carga) + '" y2="' + (s + u) + '" stroke="#e65100" stroke-width="1.6" stroke-dasharray="5 2"/><text x="' + (v(m.carga) + 3) + '" y="' + (s + 10) + '" fill="#e65100" font-weight="bold">' + c(m.carga, 1) + ' kN</text>');
if (m.Lnec != null) x.push('<circle cx="' + v(m.carga) + '" cy="' + w(m.Lnec) + '" r="4.5" fill="#e65100"/><text x="' + (v(m.carga) + 7) + '" y="' + (w(m.Lnec) + 3) + '" fill="#e65100" font-weight="bold">L ≥ ' + c(m.Lnec) + ' m</text>');
if (m.Lprojeto != null) x.push('<line x1="' + r + '" y1="' + w(m.Lprojeto) + '" x2="' + (r + t) + '" y2="' + w(m.Lprojeto) + '" stroke="#6d4c1f" stroke-width="1.2" stroke-dasharray="2 2"/><text x="' + (r + t - 2) + '" y="' + (w(m.Lprojeto) - 3) + '" text-anchor="end" fill="#6d4c1f">projeto: ' + c(m.Lprojeto) + ' m</text>');
x.push('<rect x="' + r + '" y="' + s + '" width="' + t + '" height="' + u + '" fill="none" stroke="#555"/>');
x.push('<text x="' + (r + t / 2) + '" y="' + (o - 18) + '" text-anchor="middle">carga (kN)</text><text x="10" y="' + (s + u / 2) + '" transform="rotate(-90 10 ' + (s + u / 2) + ')" text-anchor="middle">comprimento cravado (m)</text>');
x.push('<g font-size="8.5"><line x1="' + r + '" y1="' + (o - 6) + '" x2="' + (r + 14) + '" y2="' + (o - 6) + '" stroke="#1f4e79" stroke-width="1.2"/><text x="' + (r + 17) + '" y="' + (o - 3) + '">Aoki-Velloso</text>' +
'<line x1="' + (r + 90) + '" y1="' + (o - 6) + '" x2="' + (r + 104) + '" y2="' + (o - 6) + '" stroke="#6aa0d8" stroke-width="1.2" stroke-dasharray="4 2"/><text x="' + (r + 107) + '" y="' + (o - 3) + '">Décourt-Quaresma</text>' +
'<line x1="' + (r + 205) + '" y1="' + (o - 6) + '" x2="' + (r + 219) + '" y2="' + (o - 6) + '" stroke="#1b5e20" stroke-width="2.4"/><text x="' + (r + 222) + '" y="' + (o - 3) + '">Qadm (admissível)</text></g></svg>');
return x.join('');
}
function i(l, m, n, o) {
o = o || {};
var p = o.largura || 170, q = o.altura || 420, r = o.Lmax || 8, s = (q - 40) / r, t = function (z) { return 20 + z * s; };
var u = ['<svg class="sd-barra" viewBox="0 0 ' + p + ' ' + q + '" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Arial" font-size="9">'];
m.forEach(function (z) {
if (z.de >= r) return;
u.push('<rect x="20" y="' + t(z.de) + '" width="70" height="' + Math.max(0.5, t(Math.min(z.ate, r)) - t(z.de)) + '" fill="' + z.cor + '"' + (z.critico ? ' stroke="#b3261e" stroke-width="1.5"' : '') + '/>');
if (z.critico) u.push('<text x="55" y="' + (t(Math.max(z.de, 0)) + 13) + '" text-anchor="middle" fill="#fff" font-weight="bold">CRÍTICO</text>');
});
var v = (n && n.curva) || [], w = n ? n.carga : 0;
v.forEach(function (z, A) {
if (z.L > r || A === 0) return;
var B = t(v[A - 1].L), C = t(z.L), D = Math.min(1, z.Qadm / Math.max(w, 1));
u.push('<rect x="100" y="' + B + '" width="' + (D * 50).toFixed(1) + '" height="' + (C - B + 0.3).toFixed(1) + '" fill="' + (D >= 1 ? '#2e7d32' : '#f9a825') + '"/>');
});
u.push('<rect x="100" y="20" width="50" height="' + (q - 40) + '" fill="none" stroke="#555"/>');
u.push('<text x="125" y="14" text-anchor="middle">Qadm ÷ carga</text>');
if (n && n.L != null && n.L <= r) {
var x = t(n.L);
u.push('<rect x="50" y="' + t(0) + '" width="10" height="' + Math.max(1, x - 7 - t(0)) + '" fill="#6d7a3f" stroke="#222" stroke-width="0.6"/><polygon points="50,' + (x - 7) + ' 60,' + (x - 7) + ' 55,' + x + '" fill="#6d7a3f" stroke="#222" stroke-width="0.6"/>');
u.push('<line x1="16" y1="' + x + '" x2="' + (p - 4) + '" y2="' + x + '" stroke="#e65100" stroke-width="1.6"/><text x="' + (p - 4) + '" y="' + (x - 3) + '" text-anchor="end" fill="#e65100" font-weight="bold">' + c(n.L) + ' m</text>');
}
for (var y = 0; y <= r; y++) u.push('<text x="16" y="' + (t(y) + 3) + '" text-anchor="end">' + y + '</text>');
u.push('<text x="55" y="12" text-anchor="middle" font-weight="bold">' + b(l.id) + '</text></svg>');
return u.join('');
}
var j = '.sd-cab{border:1px solid #cfd8dc;border-radius:6px;padding:8px 10px;margin-bottom:8px;background:#f7f9fa}' +
'.sd-tit{font-weight:700;font-size:12px;letter-spacing:.2px;margin-bottom:6px}' +
'.sd-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 12px;font-size:12px}.sd-grid span{display:block;color:#607d8b;font-size:10.5px}' +
'.sd-eq{font-size:11px;color:#546e7a;margin-top:4px}' +
'.sd-tab{width:100%;border-collapse:collapse;font-size:11.5px}.sd-tab th{background:#eceff1;text-align:left;padding:4px;border:1px solid #cfd8dc;position:sticky;top:0}' +
'.sd-tab td{border:1px solid #e0e0e0;padding:3px 4px;vertical-align:top}.sd-num{text-align:center}.sd-bar{width:90px}.sd-bar span{display:block;height:9px;border-radius:2px}' +
'.sd-cam{min-width:170px;background:#fff}.sd-crit{background:#fdecea!important}.sd-lcrit td{background:#fff6f5}.sd-tag{color:#b3261e;font-weight:700;font-size:10.5px}' +
'.sd-tab tr.sd-ativa td{outline:2px solid #e65100;outline-offset:-2px}.sd-rod{font-size:11px;color:#546e7a;margin-top:6px}';
var k = { boletim: f, perfilSVG: g, curvaSVG: h, barraSVG: i, CSS: j };
a.SondagemUI = k;
if (typeof module !== 'undefined' && module.exports) module.exports = k;
})(typeof window !== 'undefined' ? window : this);
