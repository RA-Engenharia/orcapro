/*RA:a5aec5897740cb38e37e010d92791d2b:21d2a965a456a70266971baf29612cb9*/
(function (a) {
"use strict";
function b(h) { return typeof h === "number" && isFinite(h) ? h : 0; }
function c(h) { return Math.round(b(h) * 1000) / 1000; }
function d(h, i) {
return [
h[0] * i[0] + h[2] * i[1], h[1] * i[0] + h[3] * i[1],
h[0] * i[2] + h[2] * i[3], h[1] * i[2] + h[3] * i[3],
h[0] * i[4] + h[2] * i[5] + h[4], h[1] * i[4] + h[3] * i[5] + h[5]
];
}
function e(h, i, j) { return [h[0] * i + h[2] * j + h[4], h[1] * i + h[3] * j + h[5]]; }
function f(h) {
var i = Math.sqrt(h[0] * h[0] + h[1] * h[1]);
var j = Math.sqrt(h[2] * h[2] + h[3] * h[3]);
return (i + j) / 2;
}
var g = {
PEDACOS_CURVA: 8,
segmentos: function (h, i, j) {
j = j || {};
if (!h || !h.fnArray || !h.argsArray) {
return { ok: false, motivo: "Lista de operadores inválida." };
}
if (!i || i.constructPath == null) {
return { ok: false, motivo: "Mapa de operadores do pdf.js não recebido." };
}
var k = h.fnArray, l = h.argsArray;
var m = j.compMin != null ? b(j.compMin) : 3;
var n = j.maxSeg != null ? b(j.maxSeg) : 120000;
var o = j.base ? j.base.slice() : [1, 0, 0, 1, 0, 0];
var p = [], q = [], r = 1;
var s = 0, t = 0, u = 0, v = 0, w = false;
function x(ga, ha, ia, ja, ka, la) {
if (q.length >= n) { w = true; return; }
var ma = ia - ga, na = ja - ha;
if (ma * ma + na * na < m * m) return;
var oa = { x1: c(ga), y1: c(ha), x2: c(ia), y2: c(ja),
layer: "pdf", largura: c(r * ka) };
if (la) oa.curva = true;
q.push(oa);
}
for (var y = 0; y < k.length && !w; y++) {
var z = k[y], A = l[y];
if (z === i.save) { p.push(o.slice()); continue; }
if (z === i.restore) { if (p.length) o = p.pop(); continue; }
if (z === i.transform) { o = d(o, A); continue; }
if (z === i.setLineWidth) { r = b(A[0]); continue; }
if (i.paintFormXObjectBegin != null && z === i.paintFormXObjectBegin) {
p.push(o.slice());
if (A && A[0] && A[0].length === 6) o = d(o, A[0]);
v++; continue;
}
if (i.paintFormXObjectEnd != null && z === i.paintFormXObjectEnd) {
if (p.length) o = p.pop();
continue;
}
if (i.beginGroup != null && z === i.beginGroup) {
p.push(o.slice());
if (A && A[0] && A[0].matrix && A[0].matrix.length === 6) o = d(o, A[0].matrix);
continue;
}
if (i.endGroup != null && z === i.endGroup) {
if (p.length) o = p.pop();
continue;
}
if (z !== i.constructPath) continue;
s++;
var B = A[0], C = A[1] || [], D = 0;
var E = f(o);
var F = 0, G = 0, H = 0, I = 0, J = false;
for (var K = 0; K < B.length; K++) {
var L = B[K];
if (L === i.moveTo) {
var M = e(o, b(C[D]), b(C[D + 1])); D += 2;
F = M[0]; G = M[1]; H = F; I = G; J = true;
} else if (L === i.lineTo) {
var N = e(o, b(C[D]), b(C[D + 1])); D += 2;
if (J) x(F, G, N[0], N[1], E);
F = N[0]; G = N[1]; J = true;
} else if (L === i.curveTo || L === i.curveTo2 || L === i.curveTo3) {
var O = F, P = G, Q, R, S;
if (L === i.curveTo) {
Q = e(o, b(C[D]), b(C[D + 1]));
R = e(o, b(C[D + 2]), b(C[D + 3]));
S = e(o, b(C[D + 4]), b(C[D + 5])); D += 6;
} else if (L === i.curveTo2) {
Q = [O, P];
R = e(o, b(C[D]), b(C[D + 1]));
S = e(o, b(C[D + 2]), b(C[D + 3])); D += 4;
} else {
Q = e(o, b(C[D]), b(C[D + 1]));
S = e(o, b(C[D + 2]), b(C[D + 3])); D += 4;
R = [S[0], S[1]];
}
t++;
var T = O, U = P;
for (var V = 1; V <= this.PEDACOS_CURVA; V++) {
var W = V / this.PEDACOS_CURVA, X = 1 - W;
var Y = X * X * X * O + 3 * X * X * W * Q[0] + 3 * X * W * W * R[0] + W * W * W * S[0];
var Z = X * X * X * P + 3 * X * X * W * Q[1] + 3 * X * W * W * R[1] + W * W * W * S[1];
x(T, U, Y, Z, E, true);
T = Y; U = Z;
}
F = S[0]; G = S[1]; J = true;
} else if (L === i.closePath) {
if (J) x(F, G, H, I, E);
F = H; G = I;
} else if (L === i.rectangle) {
var _ = b(C[D]), $ = b(C[D + 1]), aa = b(C[D + 2]), ba = b(C[D + 3]); D += 4;
var ca = e(o, _, $), da = e(o, _ + aa, $),
ea = e(o, _ + aa, $ + ba), fa = e(o, _, $ + ba);
x(ca[0], ca[1], da[0], da[1], E); x(da[0], da[1], ea[0], ea[1], E);
x(ea[0], ea[1], fa[0], fa[1], E); x(fa[0], fa[1], ca[0], ca[1], E);
F = ca[0]; G = ca[1]; H = F; I = G; J = true;
u++;
} else {
break;
}
}
}
if (!q.length) {
return { ok: false, semVetor: true,
motivo: "Esta página não tem traço vetorial — é imagem (PDF escaneado ou foto colada). " +
"Use o caminho de imagem: rasterize a página e processe como foto." };
}
return {
ok: true, segmentos: q,
unidade: "ponto de PDF (1/72 pol)",
stats: { caminhos: s, segmentos: q.length, curvas: t, retangulos: u,
formsXObject: v, estourou: w },
escopo: "a ESCALA do desenho (1:50, 1:100) não está no arquivo — sem calibrar dois pontos " +
"com uma medida real, não há metro."
};
},
tirarMoldura: function (h, i) {
i = i || {};
if (!h || !h.length) return { segmentos: [], removidos: 0 };
var j = 1e18, k = -1e18, l = 1e18, m = -1e18;
h.forEach(function (C) {
j = Math.min(j, C.x1, C.x2); k = Math.max(k, C.x1, C.x2);
l = Math.min(l, C.y1, C.y2); m = Math.max(m, C.y1, C.y2);
});
var n = k - j, o = m - l;
var p = i.margem != null ? b(i.margem) : 0.02;
var q = n * p, r = o * p;
var s = i.fracaoLonga != null ? b(i.fracaoLonga) : 0.85;
var t = 0;
var u = h.filter(function (C) {
var D = Math.sqrt((C.x2 - C.x1) * (C.x2 - C.x1) + (C.y2 - C.y1) * (C.y2 - C.y1));
var E =
(C.x1 < j + q && C.x2 < j + q) || (C.x1 > k - q && C.x2 > k - q) ||
(C.y1 < l + r && C.y2 < l + r) || (C.y1 > m - r && C.y2 > m - r);
var F = Math.abs(C.x2 - C.x1) >= Math.abs(C.y2 - C.y1);
var G = D > s * (F ? n : o);
if (E && G) { t++; return false; }
return true;
});
var v = true;
if (u.length) {
var w = 1e18, x = -1e18, y = 1e18, z = -1e18;
u.forEach(function (C) {
w = Math.min(w, C.x1, C.x2); x = Math.max(x, C.x1, C.x2);
y = Math.min(y, C.y1, C.y2); z = Math.max(z, C.y1, C.y2);
});
var A = n > 0 ? (x - w) / n : 1, B = o > 0 ? (z - y) / o : 1;
v = (A > 0.7 && B > 0.7);
}
return {
segmentos: v ? h : u,
removidos: v ? 0 : t,
candidatos: t, suspeito: v,
folha: { x0: c(j), y0: c(l), largura: c(n), altura: c(o) },
nota: v
? "Não tirei nada: " + t + " de " + h.length + " traços pareceram moldura, o que quer dizer " +
"que o desenho ocupa a folha toda. Geometria não distingue quadro de prancha da parede " +
"externa da planta — recorte a região da planta em vez de confiar num palpite."
: (t ? t + " traço(s) descartado(s) como moldura ou carimbo da prancha." : "")
};
},
paraMetros: function (h, i, j) {
j = j || {};
var k = b(i);
if (!(k > 0)) return { ok: false, motivo: "Calibre a escala antes." };
var l = b(j.alturaPagina);
function m(n) { return l > 0 ? (l - n) / k : n / k; }
return {
ok: true, ptPorMetro: c(k), invertido: l > 0,
segmentos: h.map(function (n) {
var o = {}; for (var p in n) o[p] = n[p];
o.x1 = c(n.x1 / k); o.y1 = c(m(n.y1));
o.x2 = c(n.x2 / k); o.y2 = c(m(n.y2));
return o;
})
};
},
calibrar: function (h, i, j, k) {
var l = b(i.x) - b(h.x), m = b(i.y) - b(h.y);
var n = Math.sqrt(l * l + m * m), o = b(j);
if (!(o > 0)) return { ok: false, motivo: "Informe a medida real, em metros." };
var p = k && k.distMin != null ? b(k.distMin) : 60;
if (n < p) {
return { ok: false, motivo: "Os dois pontos estão a " + Math.round(n) + " pontos do desenho — " +
"praticamente juntos. Use uma medida maior." };
}
var q = k && k.distTelaPx != null ? b(k.distTelaPx) : 0;
if (q > 0 && q < 300) {
return { ok: false, motivo: "Os dois cliques ficaram a " + Math.round(q) + " pixels de tela. " +
"Use uma medida MAIOR (pelo menos 300 px na tela): assim perto, 2 px de erro no clique já mudam " +
"a escala em " + (Math.round(2 * Math.SQRT2 / q * 1000) / 10) + " %." };
}
var r = n / o;
var s = [{ e: 20, r: "1:20" }, { e: 25, r: "1:25" }, { e: 50, r: "1:50" },
{ e: 75, r: "1:75" }, { e: 100, r: "1:100" }, { e: 125, r: "1:125" },
{ e: 200, r: "1:200" }, { e: 250, r: "1:250" }];
var t = null;
s.forEach(function (u) {
var v = (1000 / u.e) / 25.4 * 72;
if (Math.abs(r - v) / v < 0.02) t = u.r;
});
return { ok: true, ptPorMetro: c(r), distanciaPt: c(n), metros: o,
escalaProvavel: t,
erroEstimadoPct: q > 0 ? Math.round(2 * Math.SQRT2 / q * 1000) / 10 : null,
nota: t ? "Bate com a escala " + t + " — o desenho está em escala padrão."
: "Escala fora dos valores padrão. Confira a medida que você usou." };
},
_int: { mult: d, apl: e, escalaDe: f }
};
a.PdfVetor = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
