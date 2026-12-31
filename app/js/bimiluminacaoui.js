/*RA:20fab86cee3b1d53ce91684a312e5dc2:790e3122b0d772f737da07e211a441e0*/
const a = (f) => String(f == null ? '' : f).replace(/[&<>"']/g, (g) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[g]));
const b = (f, g) => (f == null || !isFinite(f) ? '—' : Number(f).toLocaleString('pt-BR', { maximumFractionDigits: g || 0, minimumFractionDigits: g || 0 }));
const c = 'background:rgba(10,12,16,.85);color:#eef0f4;border:1px solid rgba(255,255,255,.22);border-radius:7px;padding:3px 8px;font-size:12px;cursor:pointer';
function d(f, g) {
try {
const h = f.BimRender, i = f.RenderMat, j = h.cfg(), k = h.local(), l = h.fuso(k);
for (let m = 14 * 60; m <= 23 * 60; m += 5) {
const n = ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2);
const o = i.sol({ lat: k.lat, lon: k.lon, data: j.data, hora: n, fuso: l, norte: k.norte });
if (o && o.elevacao <= g) return n;
}
} catch (h) { }
return g > 0 ? '17:30' : '20:30';
}
function e(f, g) {
try {
const h = f.RenderMat, i = h.casar(g), j = h.parametros(i ? i.id : null, { nome:g });
if (j && j.cor) return Math.max(0.05, Math.min(0.9, 0.2126 * j.cor[0] + 0.7152 * j.cor[1] + 0.0722 * j.cor[2]));
} catch (h) { }
return null;
}
export function abrirLuzes(f) {
const g = f.global, h = f.vivo, i = f.tela, j = f.ui;
const k = h.circuitos;
const l = document.createElement('div');
l.setAttribute('data-rv', 'luzes');
l.style.cssText = 'position:absolute;left:10px;top:54px;z-index:5;width:290px;max-height:calc(100% - 110px);overflow:auto;background:rgba(10,12,16,.82);color:#eef0f4;border-radius:10px;padding:8px 10px;font-size:12px;line-height:1.35;box-shadow:0 4px 18px rgba(0,0,0,.35)';
i.appendChild(l);
let m = f.aberto !== false;
const n = { periodo: null };
function o(y) {
const z = y.luzes.length;
return '<label style="display:flex;align-items:center;gap:8px;padding:3px 0;cursor:pointer"><input type="checkbox" data-luz-cmd="' + a(y.id) + '"' + (y.ligado ? ' checked' : '') + '>' +
'<span style="flex:1">' + a(y.nome) + '</span><span style="opacity:.7">' + z + ' ' + (z === 1 ? 'ponto' : 'pontos') + '</span></label>';
}
function p() {
const y = g.BimRender && g.BimRender._ext, z = (y && y.luzesPendentes) || [];
return z.map((A) => '<div style="margin:6px 0;padding:6px 8px;border-radius:8px;background:rgba(255,170,60,.14);border:1px solid rgba(255,170,60,.35)">' +
'<b>Luminária sem luz</b>: ' + a(A.nome) + '<br><span style="opacity:.85">' + a(A.pendente) + '</span>' +
'<div style="display:flex;gap:6px;margin-top:5px"><button type="button" style="' + c + '" data-luz-corrigir="' + a(A.id) + '">Corrigir</button>' +
'<button type="button" style="' + c + '" data-luz-mostrar="' + a(A.id) + '">Mostrar no 3D</button></div></div>').join('');
}
function q() {
const y = k && k.info ? (k.info.pronto ? 'Luz de ' + k.comandos.length + ' comando(s) gravada' : (k.info.assados ? 'Gravando a luz: ' + k.info.assados + ' de ' + k.comandos.length : 'A luz por comando é gravada depois do céu')) : '';
l.innerHTML =
'<div style="display:flex;align-items:center;gap:6px;margin-bottom:6px"><b style="flex:1">Luzes</b>' +
'<button type="button" style="' + c + '" data-luz-acao="recolher">' + (m ? '–' : '+') + '</button></div>' +
(m ?
'<div style="display:flex;gap:4px;margin-bottom:6px">' + ['dia', 'entardecer', 'noite'].map((z) => '<button type="button" style="' + c + (n.periodo === z ? ';background:#2f6fd6' : '') + '" data-luz-periodo="' + z + '">' + { dia: 'Dia', entardecer: 'Entardecer', noite: 'Noite' }[z] + '</button>').join('') + '</div>' +
(k ? '<div style="display:flex;gap:4px;margin-bottom:6px"><button type="button" style="' + c + '" data-luz-acao="tudo1">Tudo ligado</button><button type="button" style="' + c + '" data-luz-acao="tudo0">Tudo desligado</button></div>' +
'<div style="opacity:.75;margin-bottom:4px" data-luz-prog>' + a(y) + '</div>' + k.comandos.map(o).join('')
: '<div style="opacity:.85;margin:4px 0">Nenhuma luminária no modelo. Use <b>Sugerir iluminação</b> para pôr as do catálogo em cada ambiente.</div>') +
p() +
'<div style="margin-top:8px;display:flex;gap:6px"><button type="button" style="' + c + ';background:#2f6fd6" data-luz-acao="sugerir">Sugerir iluminação…</button></div>' +
'<div style="opacity:.65;margin-top:6px">Clique na luminária ou no interruptor para acender · L: tudo · N: dia/noite</div>'
: '');
l.querySelectorAll('[data-luz-cmd]').forEach((z) => { z.onchange = () => { k.ligar(z.getAttribute('data-luz-cmd'), z.checked); r(); }; });
l.querySelectorAll('[data-luz-periodo]').forEach((z) => { z.onclick = () => s(z.getAttribute('data-luz-periodo')); });
l.querySelectorAll('[data-luz-acao]').forEach((z) => {
z.onclick = () => {
const A = z.getAttribute('data-luz-acao');
if (A === 'recolher') { m = !m; q(); }
else if (A === 'tudo1' || A === 'tudo0') { k.tudo(A === 'tudo1'); r(); q(); }
else if (A === 'sugerir') abrirSugerir({ G:g, V:j, vivo:h, tela:i });
};
});
l.querySelectorAll('[data-luz-mostrar]').forEach((z) => { z.onclick = () => t(z.getAttribute('data-luz-mostrar')); });
l.querySelectorAll('[data-luz-corrigir]').forEach((z) => { z.onclick = () => u(z.getAttribute('data-luz-corrigir')); });
}
function r() { if (j) j._estadoLuzes = k ? k.estado() : null; }
function s(y) {
n.periodo = y;
const z = y === 'noite' ? d(g, -10) : (y === 'entardecer' ? d(g, 4) : (j._horaDia || '12:00'));
if (y !== 'dia' && j._am && !j._horaDia) j._horaDia = j._am.hora;
if (y === 'noite' && k) k.tudo(true);
q();
return j.hora(z);
}
function t(y) {
const z = (h._luzesCena || []).find((B) => B.famInst === y);
try { if (g.BIM && g.BIM.selecionar) g.BIM.selecionar(['edit:' + y]); } catch (B) { }
let A = z && z.posicao;
if (!A) { try { const B = g.BIM.editarEstado().estado, C = (B.familias || []).find((E) => E.id === y), D = (g.BimRender._ext || {}).origem || [0, 0, 0]; if (C) A = [C.x - D[0], C.y - D[1] + 2.4, C.z - D[2]]; } catch (B) { } }
if (A) h.definirCamera({ pos: [A[0] + 1.8, A[1] - 0.9, A[2] + 1.8], alvo: [A[0], A[1] - 0.2, A[2]], fov: 60 });
}
function u(y) {
try {
const z = g.BIM.editarEstado().estado, A = (z.familias || []).find((G) => G.id === y); if (!A) return;
const B = g.FamiliasRA.obter(A.famId, true), C = g.FamiliasLuz, D = g.Familia;
const E = (B.tipos || []).filter((G) => { const H = D.avaliar(B, G.id, A.inst || {}); return H.ok && !C.pendenteDe(H.valores); });
if (!E.length) { v('Esta família não tem tipo com fluxo publicado no catálogo. Troque por outra luminária em Propriedades.'); return; }
const F = E[0];
if (!g.confirm || g.confirm('Trocar o tipo para "' + F.nome + '" (fluxo do catálogo)? Dá para desfazer.')) {
g.BIM.editarLote({ op: 'lote', id: 'ilum-tipo-' + Date.now(), origem: 'luzes-corrigir', ops: [{ op: 'instancia', id: y, tipoId: F.id }] });
w();
}
} catch (z) { v('Não deu para trocar o tipo: ' + (z && z.message || z)); }
}
function v(y) { try { if (g.UI && g.UI.toast) g.UI.toast(y, 'aviso', 7000); else console.warn(y); } catch (z) { } }
function w() { setTimeout(() => { j.abrir({ camera: h.cameraAtual(), modo: h.nav.modo, hora: j._am && j._am.hora, estadoLuzes: k ? k.estado() : j._estadoLuzes }); }, 400); }
const x = (y) => {
if (!i.isConnected || i.offsetParent === null) return;
const z = y.target, A = z && (z.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(z.tagName));
if (A || y.ctrlKey || y.metaKey || y.altKey) return;
if (y.key === 'l' || y.key === 'L') { if (k) { const B = k.comandos.some((C) => C.ligado); k.tudo(!B); r(); q(); } }
else if (y.key === 'n' || y.key === 'N') { s(n.periodo === 'noite' ? 'dia' : 'noite'); }
};
g.addEventListener('keydown', x);
if (k) {
k.aoProgresso = () => { const y = l.querySelector('[data-luz-prog]'); if (y) q(); };
k.aoClique = () => { r(); q(); };
}
q();
return {
box:l, periodo:s, render:q, sugerir: () => abrirSugerir({ G:g, V:j, vivo:h, tela:i }),
descartar: () => { g.removeEventListener('keydown', x); if (l.parentNode) l.parentNode.removeChild(l); const y = i.querySelector('[data-rv="sugerir"]'); if (y) y.remove(); }
};
}
export function calcularSugestoes(f, g) {
g = g || {};
const h = f.IluminacaoSugerir, i = f.FamiliasLuz, j = f.Familia, k = f.FamiliasRA, l = f.RenderMat;
const m = f.BIM && f.BIM.editarEstado && f.BIM.editarEstado(), n = (m && m.estado && m.estado.ambientes) || [];
const o = {};
const p = (t) => o[t] || (o[t] = k.obter(t, true));
const q = (t, u, v) => { const w = j.avaliar(p(t), u, v); return w.valores; };
const r = (t, u, v) => i.luzes(t, u, v, l);
const s = g.porAmbiente || {};
return n.filter((t) => t && t.calc && t.calc.contorno && t.calc.contorno.length > 2).map((t) => {
const u = t.calc, v = s[t.id] || {};
if (/c[eé]u\s*aberto|descoberto|^aberto$/i.test(String(t.acabForro || ''))) return { ambId: t.id, nome: t.nome, pendente: 'Céu aberto: sem forro nem laje para fixar a luminária de teto (use espeto, balizador ou arandela).', motivo: 'ceu' };
const w = { teto: e(f, t.acabForro) || 0.7, paredes: e(f, t.acabParede) || 0.5, piso: e(f, t.acabPiso) || 0.3 };
const x = h.sugerirAmbiente({ id: t.id, nome: t.nome, contorno: u.contorno, furos: u.furos, base: u.base, topo: u.topo, forro: t.acabForro, piso: t.acabPiso },
{ nivel: g.nivel || 'I', fm: g.fm, rho:w, avaliar:q, luzesDe:r, uso: v.uso, lux: v.lux, tipo: v.tipo, familia: v.familia, n: v.n });
x.incluir = v.incluir !== false; x.rho = w; x.cfg = v;
return x;
});
}
function abrirSugerir(f) {
const { G:g, V:h, vivo:i, tela:j } = f;
const k = g.IluminacaoSugerir, l = g.FamiliasLuz;
if (!k || !l || !g.BIM || !g.BIM.editarEstado) { try { g.UI.toast('O Sugerir iluminação precisa do modelo do editor (ambientes).', 'aviso', 7000); } catch (w) { } return null; }
let m = j.querySelector('[data-rv="sugerir"]'); if (m) m.remove();
m = document.createElement('div'); m.setAttribute('data-rv', 'sugerir');
m.style.cssText = 'position:absolute;inset:60px 40px 40px 40px;z-index:8;background:rgba(14,16,21,.96);color:#eef0f4;border-radius:12px;padding:12px 14px;font-size:12.5px;overflow:auto;box-shadow:0 8px 30px rgba(0,0,0,.5)';
j.appendChild(m);
const n = { nivel: 'I', fm: 1, porAmbiente: {} };
const o = l.tipos('ra-ilum-plafon').map((w) => ({ f: 'ra-ilum-plafon', t: w.id, nome: w.nome })).concat(l.tipos('ra-ilum-spot-embutir').map((w) => ({ f: 'ra-ilum-spot-embutir', t: w.id, nome: w.nome })));
let p = [];
const q = (w) => '<option value="">(pelo nome)</option>' + Object.keys(k.USOS).map((x) => '<option value="' + x + '"' + (w === x ? ' selected' : '') + '>' + a(k.USOS[x].nome) + '</option>').join('');
function r() { p = calcularSugestoes(g, n); s(); }
function s() {
const w = p.filter((A) => A.n && !A.pendente), x = w.filter((A) => A.incluir).reduce((A, B) => A + B.W, 0);
m.innerHTML =
'<div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap"><b style="font-size:14px;flex:1">Sugerir iluminação</b>' +
'<label>Nível <select data-sg="nivel" style="' + c + '">' + ['M', 'I', 'S'].map((A) => '<option value="' + A + '"' + (n.nivel === A ? ' selected' : '') + '>' + { M: 'Mínimo (M)', I: 'Intermediário (I)', S: 'Superior (S)' }[A] + '</option>').join('') + '</select></label>' +
'<label title="Fator de manutenção: 1,00 = instalação nova (como a verificação no protótipo da NBR 15575-1)">FM <input data-sg="fm" type="number" step="0.05" min="0.5" max="1" value="' + n.fm + '" style="width:60px;' + c + '"></label>' +
'<button type="button" style="' + c + '" data-sg="fechar">Fechar</button></div>' +
'<div style="opacity:.8;margin-bottom:8px">Iluminância: ' + a(k.FONTE) + '. ' + a(k.AVISO_EDICAO) + ' Método dos lúmens com o fator de utilização calculado (luz direta ponto a ponto + inter-reflexões com as refletâncias dos acabamentos do modelo). Nada muda no projeto antes do <b>Aplicar</b>.</div>' +
'<table style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr style="text-align:left;opacity:.8">' +
'<th></th><th>Ambiente</th><th>Uso</th><th>Alvo (lux)</th><th>Luminária</th><th>Qtd</th><th>E médio</th><th>E centro</th><th>W</th><th>W/m²</th><th></th></tr></thead><tbody>' +
p.map((A, B) => {
if (A.pendente) {
return '<tr style="border-top:1px solid rgba(255,255,255,.08)"><td></td><td>' + a(A.nome) + '</td><td colspan="8"><div style="padding:5px 8px;border-radius:7px;background:rgba(255,170,60,.13);border:1px solid rgba(255,170,60,.35)">' + a(A.pendente) +
(A.motivo !== 'ceu' ? '<div style="display:flex;gap:6px;margin-top:4px;align-items:center;flex-wrap:wrap"><b>Corrigir:</b> usar como <select data-sg-uso="' + B + '" style="' + c + '">' + q('') + '</select> ou <input data-sg-lux="' + B + '" type="number" min="5" step="5" placeholder="lux" style="width:70px;' + c + '"></div>' : '') +
'</div></td><td><button type="button" style="' + c + '" data-sg-ver="' + B + '">Mostrar no 3D</button></td></tr>';
}
const C = A.familia + '|' + A.tipo;
return '<tr style="border-top:1px solid rgba(255,255,255,.08)' + (A.atende ? '' : ';background:rgba(255,80,60,.10)') + '">' +
'<td><input type="checkbox" data-sg-inc="' + B + '"' + (A.incluir ? ' checked' : '') + '></td>' +
'<td>' + a(A.nome) + '<div style="opacity:.6">' + b(A.area, 1) + ' m² · pé-direito ' + b(A.alturaMontagem, 2) + ' m</div></td>' +
'<td><select data-sg-uso="' + B + '" style="' + c + '">' + q(A.cfg.uso || A.uso) + '</select></td>' +
'<td><input data-sg-lux="' + B + '" type="number" min="5" step="5" value="' + A.alvo.lux + '" title="' + a(A.alvo.fonte) + '" style="width:62px;' + c + '"></td>' +
'<td><select data-sg-tipo="' + B + '" style="' + c + ';max-width:230px">' + o.map((D) => '<option value="' + D.f + '|' + D.t + '"' + (C === D.f + '|' + D.t ? ' selected' : '') + '>' + a(D.nome) + '</option>').join('') + '</select></td>' +
'<td><input data-sg-n="' + B + '" type="number" min="1" max="60" value="' + A.n + '" style="width:48px;' + c + '"></td>' +
'<td' + (A.atende ? '' : ' style="color:#ff9b8a"') + '>' + b(A.Emed) + '</td><td>' + b(A.Ecentro) + '</td><td>' + b(A.W) + '</td><td>' + b(A.Wm2, 1) + '</td>' +
'<td><button type="button" style="' + c + '" data-sg-ver="' + B + '">Mostrar no 3D</button></td></tr>' +
(A.avisos && A.avisos.length ? '<tr><td></td><td colspan="10" style="opacity:.8;padding-bottom:4px">' + A.avisos.map(a).join(' ') + '</td></tr>' : '');
}).join('') + '</tbody></table>' +
'<div style="display:flex;gap:8px;margin-top:10px;align-items:center;flex-wrap:wrap">' +
'<button type="button" style="' + c + ';background:#2f6fd6;padding:5px 12px" data-sg="aplicar">Aplicar (' + w.filter((A) => A.incluir).length + ' ambientes, ' + b(x) + ' W)</button>' +
'<button type="button" style="' + c + '" data-sg="apagar">Apagar a sugestão aplicada</button>' +
'<span style="opacity:.7">O comando de cada ambiente fica gravado nas luminárias (a ligação elétrica usa o mesmo).</span></div>';
const y = (A) => m.querySelectorAll(A), z = (A) => (n.porAmbiente[p[A].ambId] = n.porAmbiente[p[A].ambId] || {});
m.querySelector('[data-sg="nivel"]').onchange = function () { n.nivel = this.value; Object.values(n.porAmbiente).forEach((A) => { delete A.lux; delete A.n; }); r(); };
m.querySelector('[data-sg="fm"]').onchange = function () { n.fm = Math.max(0.5, Math.min(1, +this.value || 1)); Object.values(n.porAmbiente).forEach((A) => { delete A.n; }); r(); };
m.querySelector('[data-sg="fechar"]').onclick = () => m.remove();
y('[data-sg-inc]').forEach((A) => { A.onchange = () => { z(+A.getAttribute('data-sg-inc')).incluir = A.checked; p[+A.getAttribute('data-sg-inc')].incluir = A.checked; s(); }; });
y('[data-sg-uso]').forEach((A) => { A.onchange = () => { const B = z(+A.getAttribute('data-sg-uso')); B.uso = A.value || undefined; delete B.lux; delete B.n; r(); }; });
y('[data-sg-lux]').forEach((A) => { A.onchange = () => { const B = z(+A.getAttribute('data-sg-lux')); B.lux = +A.value > 0 ? +A.value : undefined; delete B.n; r(); }; });
y('[data-sg-tipo]').forEach((A) => { A.onchange = () => { const B = z(+A.getAttribute('data-sg-tipo')), C = A.value.split('|'); B.familia = C[0]; B.tipo = C[1]; delete B.n; r(); }; });
y('[data-sg-n]').forEach((A) => { A.onchange = () => { z(+A.getAttribute('data-sg-n')).n = Math.max(1, Math.round(+A.value || 1)); r(); }; });
y('[data-sg-ver]').forEach((A) => { A.onclick = () => t(p[+A.getAttribute('data-sg-ver')].ambId); });
m.querySelector('[data-sg="aplicar"]').onclick = () => u();
m.querySelector('[data-sg="apagar"]').onclick = () => v();
}
function t(w) {
try {
const x = g.BIM.editarEstado().estado, y = (x.ambientes || []).find((D) => D.id === w), z = (g.BimRender._ext || {}).origem || [0, 0, 0];
if (!y || !y.calc) return;
let A = 0, B = 0; y.calc.contorno.forEach((D) => { A += D.x; B += D.z; }); A /= y.calc.contorno.length; B /= y.calc.contorno.length;
const C = y.calc.base - z[1];
m.style.display = 'none'; setTimeout(() => { m.style.display = ''; }, 4000);
i.definirCamera({ pos: [A - z[0], C + 1.6, B - z[2]], alvo: [A - z[0] + 1, C + 1.4, B - z[2] + 0.3], fov: 75 });
} catch (x) { }
}
function u() {
const w = p.filter((A) => A.incluir && A.n && !A.pendente);
if (!w.length) return;
const x = g.BIM.editarEstado().estado, y = k.ops(x, w);
g.BIM.editarLote({ op: 'lote', id: 'ilum-sug-' + Date.now(), origem: 'sugerir-iluminacao', pedido: 'Sugerir iluminação (' + w.length + ' ambientes)', ops:y });
let z = '';
try { const A = g.EletIlum, B = A && (A.ligarAmbientes || A.ligar); if (typeof B === 'function') { B.call(A, w.map((C) => C.ambId)); z = ' A ligação elétrica foi gerada.'; } } catch (A) { z = ' A ligação elétrica não foi gerada: ' + (A && A.message || A); }
try { g.UI.toast(w.reduce((A, B) => A + B.n, 0) + ' luminárias postas em ' + w.length + ' ambientes. Desfazer: Ctrl+Z no editor.' + z, 'ok', 8000); } catch (A) { }
m.remove();
setTimeout(() => { h.abrir({ camera: i.cameraAtual(), modo: i.nav.modo, hora: h._am && h._am.hora, estadoLuzes: h._estadoLuzes }); }, 600);
}
function v() {
const w = g.BIM.editarEstado().estado, x = k.opsApagar(w);
if (!x.length) { try { g.UI.toast('Não há sugestão aplicada nesta obra.', 'info', 5000); } catch (y) { } return; }
if (g.confirm && !g.confirm('Apagar as ' + x.length + ' luminárias que a sugestão pôs? Dá para desfazer.')) return;
g.BIM.editarLote({ op: 'lote', id: 'ilum-sug-apagar-' + Date.now(), origem: 'sugerir-iluminacao', ops:x });
m.remove();
setTimeout(() => { h.abrir({ camera: i.cameraAtual(), modo: i.nav.modo, hora: h._am && h._am.hora }); }, 600);
}
r();
return { caixa:m, lista: () => p, cfg:n, calcular:r, aplicar:u, apagar:v };
}
export { abrirSugerir };
