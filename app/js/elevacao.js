/*RA:3cc0da3e02a06e47235aefca77c079b3:5e5d3fb820b25c16ce4944292436db1d*/
(function (a) {
"use strict";
var b = (typeof require !== "undefined" && typeof module !== "undefined" && module.exports)
? require("./blocos.js")
: a.Blocos;
function c(j) {
if (j == null) return 0;
if (typeof j === "number") return isFinite(j) ? j : 0;
var k = String(j).trim();
if (k.indexOf(",") >= 0) k = k.replace(/\./g, "").replace(",", ".");
return parseFloat(k) || 0;
}
function d(j) { return Math.round(c(j) * 1000) / 1000; }
function e(j) { return Math.round(c(j) * 10000) / 10000; }
var f = 0.002;
function g(j, k, l) {
var m = [];
j.forEach(function (n) {
if (l <= n[0] + 1e-9 || k >= n[1] - 1e-9) { m.push(n); return; }
if (k > n[0] + 1e-9) m.push([n[0], k]);
if (l < n[1] - 1e-9) m.push([l, n[1]]);
});
return m.filter(function (n) { return n[1] - n[0] > 0.02; });
}
function h(j, k, l) {
var m = b.pecas(j), n = null, o = Infinity;
var p = l || "canaleta-u";
for (var q = 0; q < m.length; q++) {
if (m[q].papel !== p) continue;
var r = Math.abs(m[q].c - k);
if (r < o) { o = r; n = m[q]; }
}
return o <= 0.03 ? n : null;
}
var i = {
APOIO_VERGA: 0.20,
parede: function (j) {
j = j || {};
if (!b) return { ok: false, motivo: "Catálogo de blocos não carregado." };
var k = j.familia || "39-14";
var l = b.familia(k);
if (!l) return { ok: false, motivo: "Família de bloco desconhecida." };
var m = c(j.comprimento), n = c(j.altura);
if (!(m > 0)) return { ok: false, motivo: "O comprimento da parede tem que ser maior que zero." };
if (!(n > 0)) return { ok: false, motivo: "A altura da parede tem que ser maior que zero." };
var o = j.junta != null ? c(j.junta) : b.JUNTA_PADRAO;
var p = j.bordas != null ? Math.max(0, Math.min(2, Math.round(c(j.bordas)))) : 1;
var q = j.cinta !== false;
var r = j.verga !== false;
var s = j.contraverga !== false;
var t = j.apoioVerga != null ? c(j.apoioVerga) : this.APOIO_VERGA;
var u = 0.19 + o;
var v = b.fiadas(n, o);
if (!(v > 0)) return { ok: false, motivo: "Altura insuficiente para uma fiada." };
var w = [], x = [];
(j.vaos || []).forEach(function (ha, ia) {
var ja = { i: ia, nome: ha.nome || (ha.tipo === "porta" ? "Porta" : "Janela") + " " + (ia + 1),
tipo: ha.tipo === "porta" ? "porta" : "janela",
x: c(ha.x), y: ha.tipo === "porta" ? 0 : c(ha.y), l: c(ha.l), a: c(ha.a) };
if (!(ja.l > 0) || !(ja.a > 0)) { w.push("Vão " + ja.nome + " ignorado: largura ou altura zerada."); return; }
if (ja.x < -1e-9 || ja.x + ja.l > m + 1e-9) { w.push("Vão " + ja.nome + " cai fora da parede — ignorado."); return; }
if (ja.y < -1e-9 || ja.y + ja.a > n + 1e-9) {
w.push("Vão " + ja.nome + " passa do topo da parede (" + d(ja.y + ja.a) + " m contra " +
d(n) + " m) — ignorado. Confira o peitoril e a altura.");
return;
}
var ka = Math.round(ja.y / u) * u;
var la = Math.round((ja.y + ja.a) / u) * u;
if (la <= ka + 1e-9) la = ka + u;
if (la > n + 1e-9) { la = Math.floor(n / u) * u; }
var ma = Math.abs(ka - ja.y), na = Math.abs((la - ka) - ja.a);
if (ma > 0.001 || na > 0.001) {
w.push("Vão " + ja.nome + " ajustado para a fiada: peitoril " + d(ja.y) + " → " + d(ka) +
" m e altura " + d(ja.a) + " → " + d(la - ka) + " m. Em alvenaria de bloco o vão é modular — " +
"a fiada não se corta pela metade.");
}
ja.yPedido = ja.y; ja.aPedido = ja.a;
ja.y = e(ka); ja.a = e(la - ka);
if (!(ja.a > 0)) { w.push("Vão " + ja.nome + " não cabe em nenhuma fiada — ignorado."); return; }
x.push(ja);
});
for (var y = 0; y < x.length; y++) {
for (var z = y + 1; z < x.length; z++) {
var A = x[y], B = x[z];
if (A.x < B.x + B.l - 1e-6 && B.x < A.x + A.l - 1e-6 &&
A.y < B.y + B.a - 1e-6 && B.y < A.y + A.a - 1e-6) {
w.push("Os vãos " + A.nome + " e " + B.nome + " se sobrepõem — junte os dois num vão só.");
}
}
}
var C = {}, D = {};
x.forEach(function (ha) {
if (r) {
var ia = Math.ceil((ha.y + ha.a) / u - 1e-6);
if (ia >= 0 && ia < v) { (C[ia] = C[ia] || []).push(ha); }
else w.push("A verga de " + ha.nome + " cairia acima da última fiada — confira a altura do vão.");
}
if (s && ha.tipo === "janela" && ha.y > 0.01) {
var ja = Math.floor(ha.y / u + 1e-6) - 1;
if (ja >= 0) (D[ja] = D[ja] || []).push(ha);
else w.push("A contraverga de " + ha.nome + " cairia abaixo da primeira fiada — o peitoril está muito baixo.");
}
});
var E = [], F = [], G = [];
for (var H = 0; H < v; H++) {
var I = e(H * u);
var J = q && H === v - 1;
var K = [[0, m]];
x.forEach(function (ha) {
if (ha.y < I + 0.19 - f && ha.y + ha.a > I + f) K = g(K, ha.x, ha.x + ha.l);
});
var L = [], M = 0, N = [];
for (var O = 0; O < K.length; O++) {
var P = K[O];
var Q = P[0] <= 1e-6, R = P[1] >= m - 1e-6;
var S = (Q && p >= 1 ? 1 : 0) + (R && p >= 2 ? 1 : 0);
var T = this._trecho(P[0], P[1], k, o, S, H % 2 === 1, I);
if (T.aviso) w.push("Fiada " + (H + 1) + ": " + T.aviso);
if (T.junta != null && T.junta > M) M = T.junta;
if (T.nota) N.push(T.nota);
L = L.concat(T.itens);
}
var U = [];
if (J) U.push({ a: 0, b: m, motivo: "cinta", nome: "Cinta de amarração" });
(C[H] || []).forEach(function (ha) { U.push({ a: ha.x - t, b: ha.x + ha.l + t, motivo: "verga", nome: "Verga de " + ha.nome, vao: ha }); });
(D[H] || []).forEach(function (ha) { U.push({ a: ha.x - t, b: ha.x + ha.l + t, motivo: "contraverga", nome: "Contraverga de " + ha.nome, vao: ha }); });
var V = this;
U.forEach(function (ha) {
var ia = [];
L.forEach(function (pa, qa) {
if (pa.x < ha.b - 1e-6 && pa.x + pa.l > ha.a + 1e-6) ia.push(qa);
});
if (!ia.length) {
if (ha.motivo !== "cinta") w.push(ha.nome + ": não sobrou alvenaria nesta fiada para apoiar — confira o vão.");
return;
}
var ja = ia[0], ka = ia[ia.length - 1];
function la(pa, qa) { return qa.x - (pa.x + pa.l) <= o * 1.6 + 1e-6; }
while (ja > 0 && L[ja].x > ha.a + 1e-6 && la(L[ja - 1], L[ja])) ja--;
while (ka < L.length - 1 && L[ka].x + L[ka].l < ha.b - 1e-6 && la(L[ka], L[ka + 1])) ka++;
var ma = L.slice(ja, ka + 1);
var na = ma[0].x, oa = ma[ma.length - 1].x + ma[ma.length - 1].l;
ma.forEach(function (pa) {
if (pa.corte) { pa.grupo = ha.motivo; pa.grupoNome = ha.nome; return; }
var qa = h(k, pa.l, "canaleta-u");
if (!qa) {
if (G.indexOf(k + ":" + d(pa.l)) < 0) G.push(k + ":" + d(pa.l));
pa.grupo = ha.motivo; pa.grupoNome = ha.nome; pa.semCanaleta = true;
return;
}
pa.id = qa.id; pa.nome = qa.nome; pa.papel = qa.papel;
pa.peso = b.pesoDe(qa.id);
pa.material = "canaleta";
pa.grupo = ha.motivo; pa.grupoNome = ha.nome;
});
if (ha.vao) {
ha.apoioEsq = d(ha.vao.x - na);
ha.apoioDir = d(oa - (ha.vao.x + ha.vao.l));
if (ha.apoioEsq < t - 0.005 || ha.apoioDir < t - 0.005) {
w.push(ha.nome + ": o apoio ficou em " + Math.round(Math.min(ha.apoioEsq, ha.apoioDir) * 100) +
" cm, abaixo dos " + Math.round(t * 100) + " cm pedidos — o vão está muito perto da ponta da parede.");
}
}
});
L.forEach(function (ha) { if (ha.peso == null && ha.id && F.indexOf(ha.id) < 0) F.push(ha.id); });
E.push({ n: H + 1, y: I, altura: 0.19, cinta: J, itens: L, grupos: U,
junta: e(M || o), juntaAjustada: Math.abs((M || o) - o) > 1e-6,
notas: N });
}
if (G.length) {
w.push("Nesta família não existe canaleta do comprimento de alguma peça da verga/cinta — essas peças ficaram como bloco comum no desenho e no peso. Confira com o fornecedor.");
}
var W = {}, X = 0, Y = 0, Z = 0, _ = 0, $ = 0;
E.forEach(function (ha) {
ha.itens.forEach(function (ia) {
if (ia.corte) {
_++; $ += ia.l;
if (ia.peso != null) { X += ia.peso; Y += ia.peso; }
return;
}
if (!W[ia.id]) {
var ja = b.origemDoPeso(ia.id);
W[ia.id] = { id: ia.id, nome: ia.nome, papel: ia.papel, comprimento: d(ia.l), qtd: 0,
peso: ia.peso, origem: ja.fonte, selo: ja.rotulo, fabricante: ja.fabricante,
confianca: ja.confianca, faixa: ja.faixa, formula: ja.formula };
}
W[ia.id].qtd++;
if (ia.peso == null) Z++; else X += ia.peso;
});
});
var aa = [];
for (var ba in W) if (Object.prototype.hasOwnProperty.call(W, ba)) aa.push(W[ba]);
aa.sort(function (ha, ia) { return ia.qtd - ha.qtd; });
var ca = e(v * u);
if (Math.abs(ca - n) > 0.005) {
w.push("A parede fecha em " + ca.toFixed(2).replace(".", ",") + " m com " + v +
" fiadas — você pediu " + c(n).toFixed(2).replace(".", ",") + " m. A fiada não se corta pela metade; " +
"os números abaixo são da altura construída.");
}
var da = m * ca, ea = 0;
x.forEach(function (ha) { ea += ha.l * ha.a; });
var fa = Math.max(0, da - ea);
var ga = { bloco: 0, canaleta: 0, corte: 0 };
E.forEach(function (ha) {
ha.itens.forEach(function (ia) {
if (ia.corte) ga.corte++;
else if (ia.material === "canaleta") ga.canaleta++;
else ga.bloco++;
});
});
return {
ok: true,
familia: k, familiaRotulo: l.rotulo,
comprimento: e(m), altura: e(n), junta: e(o), bordas: p,
nFiadas: v, alturaFiada: e(u), alturaReal: ca, alturaPedida: e(n),
fiadas: E, vaos: x,
resumo: aa,
contagem: ga,
cortes: _, comprimentoCortado: d($),
blocosAComprar: ga.bloco + ga.canaleta + _,
area: { bruta: e(da), vaos: e(ea), liquida: e(fa),
vaosPct: da > 0 ? Math.round(ea / da * 1000) / 10 : 0 },
peso: d(X), pesoDeCortes: d(Y),
pecasSemPeso: Z, pecasSemPesoIds: F,
pesosVersao: b.PESOS_REF_VERSAO,
parcial: Z > 0,
escopoDoPeso: "blocos, canaletas, verga, contraverga e cinta. NÃO inclui a argamassa de assentamento, o graute dos furos cheios nem a armadura.",
avisos: w
};
},
_trecho: function (j, k, l, m, n, o, p) {
var q = k - j;
var r = [], s = "";
var t = b.peca(l, "meio");
var u = [], v = 0;
if (o && t && q > t.c + 2 * m + 0.05) {
u.push(t);
v = t.c + m;
}
var w = b.modularFiada(q - v, l, { junta: m, bordas: n });
if (!w.ok) return { itens: [], aviso: w.motivo };
var x = w.junta > 0 ? w.junta : m;
if (u.length && Math.abs(x - m) > 1e-9) {
var y = b.modularFiada(q - (t.c + x), l, { junta: m, bordas: n });
if (y.ok) { w = y; x = y.junta > 0 ? y.junta : x; }
}
var z = n >= 1 ? x : 0;
var A = n >= 2 ? x : 0;
var B = j + z;
var C = [], D = [], E = [];
w.pecas.forEach(function (R) {
var S = b.pecaPorId(R.id) || R;
for (var T = 0; T < R.qtd; T++) {
if (R.papel === "inteiro") C.push(S);
else if (R.papel === "meio") D.push(S);
else E.push(S);
}
});
var F = Math.floor(C.length / 2);
var G = u.concat(
C.slice(0, F), E, C.slice(F), D
);
G.forEach(function (R) {
r.push({
x: e(B), y: p, l: e(R.c), altura: R.a != null ? R.a : 0.19,
id: R.id, nome: R.nome, papel: R.papel,
peso: b.pesoDe(R.id), material: "bloco", corte: false
});
B = e(B + R.c + x);
});
var H = r.length ? (r[r.length - 1].x + r[r.length - 1].l) : (j + z);
var I = k - A;
var J = e(I - H - (r.length ? x : 0));
var K = 0.04;
if (J > f && J < K && r.length > 1) {
var L = r.length - 1 + (n >= 1 ? 1 : 0) + (n >= 2 ? 1 : 0);
var M = 0;
r.forEach(function (R) { M += R.l; });
var N = L > 0 ? (q - M) / L : x;
var O = j + (n >= 1 ? N : 0);
r.forEach(function (R) { R.x = e(O); O = e(O + R.l + N); });
if (N > b.JUNTA_MAX + 1e-9) {
s = "a fiada só fecha com junta de " + Math.round(N * 1000) + " mm, acima dos " +
Math.round(b.JUNTA_MAX * 1000) + " mm aceitáveis. Ajuste o comprimento da parede " +
"para um múltiplo do módulo.";
}
return { itens: r, aviso: s, fiada: w, junta: e(N),
nota: "folga de " + Math.round(J * 1000) + " mm distribuída nas juntas (" +
Math.round(N * 1000) + " mm)" };
}
if (J >= K) {
B = e(H + x);
var P = b.peca(l, "inteiro");
var Q = P && b.pesoDe(P.id) != null ? b.pesoDe(P.id) * (J / P.c) : null;
r.push({
x: e(B), y: p, l: J, altura: 0.19,
id: null, nome: "Corte na obra (" + Math.round(J * 1000) + " mm)", papel: "recorte",
peso: Q != null ? d(Q) : null, material: "bloco", corte: true,
notaPeso: "peso proporcional ao comprimento; na compra gasta um bloco inteiro"
});
} else if (I - H < -f) {
s = "o trecho de " + d(q) + " m estourou " + Math.round((H - I) * 1000) +
" mm — a peça passa da parede. Confira a junta e o comprimento.";
}
return { itens: r, aviso: s, fiada: w };
},
HACHURAS: [
{ papel: "inteiro", rotulo: "Bloco inteiro", fill: "#eef2f7", pat: null },
{ papel: "meio", rotulo: "Meio bloco", fill: "#dbeafe", pat: "diag" },
{ papel: "amarracao-l", rotulo: "Amarração L (canto)", fill: "#e0e7ff", pat: "cruz" },
{ papel: "amarracao-t", rotulo: "Amarração T", fill: "#e0e7ff", pat: "cruz" },
{ papel: "compensador", rotulo: "Compensador", fill: "#fef3c7", pat: "ponto" },
{ papel: "canaleta-u", rotulo: "Canaleta U", fill: "#dcfce7", pat: "canal" },
{ papel: "canaleta-j", rotulo: "Canaleta J", fill: "#d1fae5", pat: "canal" },
{ papel: "meia-altura", rotulo: "Meia altura", fill: "#ede9fe", pat: "diag2" },
{ papel: "recorte", rotulo: "Corte na obra", fill: "#fee2e2", pat: "corte" }
],
_hach: function (j) {
for (var k = 0; k < this.HACHURAS.length; k++) if (this.HACHURAS[k].papel === j) return this.HACHURAS[k];
return this.HACHURAS[0];
},
_defs: function () {
return '<defs>' +
'<pattern id="evDiag" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
'<line x1="0" y1="0" x2="0" y2="7" stroke="#1d4ed8" stroke-width="1.2"/></pattern>' +
'<pattern id="evDiag2" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(135)">' +
'<line x1="0" y1="0" x2="0" y2="7" stroke="#6d28d9" stroke-width="1.2"/></pattern>' +
'<pattern id="evCruz" width="8" height="8" patternUnits="userSpaceOnUse">' +
'<path d="M0 0 L8 8 M8 0 L0 8" stroke="#4338ca" stroke-width="1"/></pattern>' +
'<pattern id="evPonto" width="5" height="5" patternUnits="userSpaceOnUse">' +
'<circle cx="2.5" cy="2.5" r="1.15" fill="#b45309"/></pattern>' +
'<pattern id="evCanal" width="10" height="9" patternUnits="userSpaceOnUse">' +
'<line x1="0" y1="2.2" x2="10" y2="2.2" stroke="#15803d" stroke-width="1.5"/>' +
'<line x1="0" y1="6.6" x2="10" y2="6.6" stroke="#15803d" stroke-width="1.5"/></pattern>' +
'<pattern id="evCorte" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
'<line x1="0" y1="0" x2="0" y2="6" stroke="#dc2626" stroke-width="1.6"/></pattern>' +
'</defs>';
},
_url: function (j) {
return { diag: "url(#evDiag)", diag2: "url(#evDiag2)", cruz: "url(#evCruz)",
ponto: "url(#evPonto)", canal: "url(#evCanal)", corte: "url(#evCorte)" }[j] || null;
},
svg: function (j, k) {
k = k || {};
if (!j || !j.ok) return "";
var l = this;
var m = k.largura || 940;
var n = 62, o = 30, p = 54, q = 92;
var r = (m - n - o) / Math.max(j.comprimento, 0.001);
var s = j.alturaReal * r;
var t = s + p + q;
function u(E) { return n + E * r; }
function v(E) { return p + s - E * r; }
var w = '<svg data-desenho="elevacao" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + m + " " + Math.round(t) +
'" width="100%" style="max-width:' + m + 'px;background:#fff">' + this._defs();
j.fiadas.forEach(function (E) {
E.itens.forEach(function (F) {
var G = l._hach(F.papel);
var H = u(F.x), I = v(F.y + F.altura), J = F.l * r, K = F.altura * r;
w += '<rect x="' + d(H) + '" y="' + d(I) + '" width="' + d(J) + '" height="' + d(K) +
'" fill="' + G.fill + '" stroke="#1f2937" stroke-width="0.8"/>';
var L = l._url(G.pat);
if (L) w += '<rect x="' + d(H) + '" y="' + d(I) + '" width="' + d(J) + '" height="' + d(K) + '" fill="' + L + '" opacity="0.5"/>';
if (J > 26 && K > 11) {
w += '<text x="' + d(H + J / 2) + '" y="' + d(I + K / 2 + 3.6) + '" text-anchor="middle" font-family="Arial" font-size="' +
(J > 40 ? 9.5 : 8) + '" fill="#334155">' + Math.round(F.l * 100) + "</text>";
}
});
w += '<text x="' + (n - 8) + '" y="' + d(v(E.y) - 3) + '" text-anchor="end" font-family="Arial" font-size="10" fill="#64748b">' + E.n + "</text>";
});
j.vaos.forEach(function (E) {
var F = u(E.x), G = v(E.y + E.a), H = E.l * r, I = E.a * r;
w += '<rect x="' + d(F) + '" y="' + d(G) + '" width="' + d(H) + '" height="' + d(I) +
'" fill="#ffffff" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="6 4"/>';
w += '<text x="' + d(F + H / 2) + '" y="' + d(G + I / 2) + '" text-anchor="middle" font-family="Arial" font-size="11.5" fill="#0f172a">' +
D(E.nome) + "</text>";
w += '<text x="' + d(F + H / 2) + '" y="' + d(G + I / 2 + 15) + '" text-anchor="middle" font-family="Arial" font-size="10.5" fill="#475569">' +
C(E.l) + " × " + C(E.a) + (E.tipo === "janela" ? " · peitoril " + C(E.y) : "") + "</text>";
});
w += '<rect x="' + u(0) + '" y="' + v(j.alturaReal) + '" width="' + d(j.comprimento * r) +
'" height="' + d(s) + '" fill="none" stroke="#0f172a" stroke-width="2.2"/>';
var x = p + s + 26;
w += '<line x1="' + u(0) + '" y1="' + x + '" x2="' + u(j.comprimento) + '" y2="' + x + '" stroke="#0f172a" stroke-width="1"/>';
w += '<text x="' + ((u(0) + u(j.comprimento)) / 2) + '" y="' + (x - 5) + '" text-anchor="middle" font-family="Arial" font-size="12" fill="#0f172a">' +
C(j.comprimento) + " m</text>";
var y = n - 34;
w += '<line x1="' + y + '" y1="' + v(0) + '" x2="' + y + '" y2="' + v(j.alturaReal) + '" stroke="#0f172a" stroke-width="1"/>';
w += '<text x="' + (y - 4) + '" y="' + ((v(0) + v(j.alturaReal)) / 2) + '" text-anchor="middle" font-family="Arial" font-size="12" fill="#0f172a" transform="rotate(-90 ' +
(y - 4) + " " + ((v(0) + v(j.alturaReal)) / 2) + ')">' + C(j.alturaReal) + " m · " + j.nFiadas + " fiadas</text>";
var z = {};
j.fiadas.forEach(function (E) { E.itens.forEach(function (F) { z[F.papel] = (z[F.papel] || 0) + 1; }); });
var A = n, B = p + s + 48;
this.HACHURAS.forEach(function (E) {
if (!z[E.papel]) return;
w += '<rect x="' + A + '" y="' + B + '" width="20" height="13" fill="' + E.fill + '" stroke="#1f2937" stroke-width="0.8"/>';
var F = l._url(E.pat);
if (F) w += '<rect x="' + A + '" y="' + B + '" width="20" height="13" fill="' + F + '" opacity="0.5"/>';
w += '<text x="' + (A + 25) + '" y="' + (B + 10.5) + '" font-family="Arial" font-size="10.5" fill="#334155">' +
D(E.rotulo) + " (" + z[E.papel] + ")</text>";
A += 42 + E.rotulo.length * 5.6 + 22;
if (A > m - 150) { A = n; B += 19; }
});
w += '<text x="' + n + '" y="' + (p - 30) + '" font-family="Arial" font-size="13.5" fill="#0f172a" font-weight="bold">' +
D(k.titulo || "Elevação de parede") + "</text>";
w += '<text x="' + n + '" y="' + (p - 14) + '" font-family="Arial" font-size="11" fill="#475569">' +
D(j.familiaRotulo) + " · junta " + Math.round(j.junta * 1000) + " mm · " +
j.blocosAComprar + " peças a comprar · área líquida " + C(j.area.liquida) + " m²" +
(j.area.vaos > 0 ? " (vãos descontam " + j.area.vaosPct + " %)" : "") + "</text>";
w += "</svg>";
return w;
function C(E) { return c(E).toFixed(2).replace(".", ","); }
function D(E) { return String(E == null ? "" : E).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
}
};
a.Elevacao = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
