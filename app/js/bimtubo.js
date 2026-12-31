/*RA:754a4989912013c671b267b78b5c4fa6:a38a57976d19dbe8ba397441133ccdeb*/
(function (a) {
"use strict";
var b = { IFCFLOWSEGMENT: 1, IFCPIPESEGMENT: 1, IFCDUCTSEGMENT: 1 };
function c(l) { return !!(l && b[String(l.tipo || '').toUpperCase()]); }
function d(l, m) { return (l.id || 0) - (m.id || 0) || (l.uid < m.uid ? -1 : l.uid > m.uid ? 1 : 0); }
function e(l) {
var m = {};
function n(o, p) {
if (!o || !p || o === p) return;
(m[o] = m[o] || {})[p] = 1;
(m[p] = m[p] || {})[o] = 1;
}
Object.keys(l.ligacao || {}).forEach(function (o) {
var p = l.ligacao[o];
n(l.portaDe[o], l.portaDe[p]);
});
return m;
}
function f(l, m) {
var n = {}, o = [];
Object.keys(l).sort(function (p, q) {
return d(m[p] || { uid: p }, m[q] || { uid: q });
}).forEach(function (p) {
if (n[p]) return;
var q = [p], r = [];
n[p] = 1;
while (q.length) {
var s = q.pop(); r.push(s);
Object.keys(l[s] || {}).forEach(function (t) {
if (!n[t]) { n[t] = 1; q.push(t); }
});
}
o.push(r);
});
return o;
}
function g(l, m, n, o) {
var p = l.filter(function (s) { return Object.keys(m[s] || {}).length === 1; });
var q = function (s) {
return s.slice().sort(function (t, u) { return d(n[t] || { uid: t }, n[u] || { uid: u }); });
};
var r = q(p).filter(function (s) {
return (o.portasDe[s] || []).some(function (t) { return o.dirPorta[t] === 'SOURCE'; });
});
if (r.length) return { uid: r[0], regra: 'origem declarada pelo IFC (porta de saída)' };
if (p.length) return { uid: q(p)[0], regra: 'arbitrária — ponta do ramal, sem sentido declarado' };
return { uid: q(l)[0], regra: 'arbitrária — ramal em anel, sem ponta' };
}
function h(l, m, n, o) {
var p = {}, q = {}, r = [], s = [m];
l.forEach(function (w) { p[w] = 1; });
q[m] = 1;
while (s.length) {
var t = s.pop(); r.push(t);
var u = Object.keys(n[t] || {}).filter(function (w) { return p[w] && !q[w]; })
.sort(function (w, x) { return d(o[w] || { uid: w }, o[x] || { uid: x }); });
for (var v = u.length - 1; v >= 0; v--) { q[u[v]] = 1; s.push(u[v]); }
}
return r;
}
function i(l, m, n) {
var o = (m.portasDe[l] || []).slice().sort();
return o.map(function (p) {
var q = m.ligacao[p];
var r = q != null ? m.portaDe[q] : null;
var s = r ? n[r] : null;
return {
porta: p,
dir: m.dirPorta[p] || '',
vizinhoUid: r || null,
texto: !r ? 'sem ligação publicada no IFC'
: (s && (s.familia || s.nome)) ? String(s.familia || s.nome)
: 'extremidade não declarada'
};
});
}
function j(l, m) { var n = String(l); while (n.length < m) n = '0' + n; return n; }
function k(l, m) {
m = m || {};
m.portaDe = m.portaDe || {}; m.ligacao = m.ligacao || {};
m.portasDe = m.portasDe || {}; m.dirPorta = m.dirPorta || {};
var n = e(m);
var o = f(n, l);
var p = o.map(function (y) {
var z = 0, A = 0, B = Infinity;
y.forEach(function (C) {
var D = l[C]; if (!D) return;
if (D.id != null && D.id < B) B = D.id;
if (c(D) && D.L > 0) { z++; A += D.L; }
});
return { comp: y, tubos: z, metros: A, menor: B };
}).filter(function (y) { return y.tubos > 0; });
p.sort(function (y, z) { return (z.tubos - y.tubos) || (z.metros - y.metros) || (y.menor - z.menor); });
var q = [], r = [], s = {};
p.forEach(function (y, z) {
var A = 'R' + j(z + 1, 2);
var B = g(y.comp, n, l, m);
var C = h(y.comp, B.uid, n, l);
var D = 0, E = [];
C.forEach(function (F) {
var G = l[F];
if (!c(G) || !(G.L > 0)) return;
D++;
var H = A + '-T' + j(D, 3);
s[F] = H;
E.push({ n: H, uid: F, ordem: D, peca: G });
});
E.forEach(function (F, G) {
var H = i(F.uid, m, l);
q.push({
n: F.n, ramal: A, ordem: F.ordem, uid: F.uid, id: F.peca.id,
sistema: F.peca.sistema || '', familia: F.peca.familia || F.peca.nome || '',
dn: F.peca.dnMm > 0 ? F.peca.dnMm : '',
L: F.peca.L, compFonte: F.peca.compFonte || '',
pavimento: F.peca.pavimento || '',
antes: G > 0 ? E[G - 1].n : '—',
depois: G < E.length - 1 ? E[G + 1].n : '—',
pontaA: H[0] ? H[0].texto : 'sem ligação publicada no IFC',
pontaB: H[1] ? H[1].texto : 'sem ligação publicada no IFC',
obs: H.length > 2 ? (H.length + ' portas neste trecho') : ''
});
});
r.push({ ramal: A, tubos: y.tubos, metros: y.metros, pecas: y.comp.length, origem: B.regra });
});
var t = [];
Object.keys(l).sort(function (y, z) { return d(l[y], l[z]); }).forEach(function (y) {
var z = l[y];
if (!c(z) || !(z.L > 0) || s[y]) return;
t.push({
n: 'AVULSO-' + j(t.length + 1, 3), uid: y, id: z.id,
sistema: z.sistema || '', familia: z.familia || z.nome || '',
dn: z.dnMm > 0 ? z.dnMm : '',
L: z.L, compFonte: z.compFonte || '', pavimento: z.pavimento || '',
motivo: 'sem ligação publicada no IFC'
});
});
var u = 0; q.forEach(function (y) { u += y.L; });
var v = 0; t.forEach(function (y) { v += y.L; });
var w = 0, x = 0;
Object.keys(l).forEach(function (y) {
var z = l[y]; if (c(z) && z.L > 0) { w++; x += z.L; }
});
return {
linhas: q, ramais: r, avulsos: t,
resumo: {
tubosComComprimento: w, metrosTotais: x,
numerados: q.length, metrosNumerados: u,
avulsos: t.length, metrosAvulsos: v,
ramais: r.length,
fecha: (q.length + t.length) === w
}
};
}
a.BimTubo = { numerar: k, ehTubo: c, _adjacencia: e, _percorrer: h, _origemDe: g };
if (typeof module !== 'undefined' && module.exports) module.exports = a.BimTubo;
})(typeof window !== 'undefined' ? window : globalThis);
