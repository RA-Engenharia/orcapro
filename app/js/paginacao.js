/*RA:88c64dbc91bf1c1ecedb2e2c826e171b:30f8e0222e182fb2d7b3caa4a6304e54*/
(function (a) {
"use strict";
function b(v) {
if (v == null) return 0;
if (typeof v === "number") return isFinite(v) ? v : 0;
var w = String(v).trim();
if (w.indexOf(",") >= 0) w = w.replace(/\./g, "").replace(",", ".");
return parseFloat(w) || 0;
}
function c(v) { return Math.round(b(v) * 1000) / 1000; }
function d(v) { return Math.round(b(v) * 10000) / 10000; }
var e = 1e-9;
var f = 0.92;
function g(v) {
var w = 0;
for (var x = 0; x < v.length; x++) {
var y = v[x], z = v[(x + 1) % v.length];
w += y[0] * z[1] - z[0] * y[1];
}
return w / 2;
}
function h(v) { return Math.abs(g(v)); }
function i(v, w, x) { return (w[0] - v[0]) * (x[1] - v[1]) - (w[1] - v[1]) * (x[0] - v[0]); }
function j(v, w, x, y) {
var z = w[0] - v[0], A = w[1] - v[1];
var B = y[0] - x[0], C = y[1] - x[1];
var D = z * C - A * B;
if (Math.abs(D) < 1e-15) return [w[0], w[1]];
var E = ((x[0] - v[0]) * C - (x[1] - v[1]) * B) / D;
return [v[0] + E * z, v[1] + E * A];
}
function k(v, w) {
var x = v.slice();
for (var y = 0; y < w.length; y++) {
if (!x.length) return [];
var z = w[y], A = w[(y + 1) % w.length];
var B = x; x = [];
var C = B[B.length - 1];
for (var D = 0; D < B.length; D++) {
var E = B[D];
var F = i(z, A, E) >= -1e-12;
var G = i(z, A, C) >= -1e-12;
if (F) {
if (!G) x.push(j(C, E, z, A));
x.push(E);
} else if (G) {
x.push(j(C, E, z, A));
}
C = E;
}
}
return x;
}
function l(v, w, x, y) { return [[v, w], [v + x, w], [v + x, w + y], [v, w + y]]; }
function m(v) {
if (!v || !v.length) return null;
var w = v[0][0], x = w, y = v[0][1], z = y;
for (var A = 1; A < v.length; A++) {
if (v[A][0] < w) w = v[A][0];
if (v[A][0] > x) x = v[A][0];
if (v[A][1] < y) y = v[A][1];
if (v[A][1] > z) z = v[A][1];
}
return { x0: w, y0: y, x1: x, y1: z, l: x - w, c: z - y };
}
function n(v, w, x, y) {
var z = Math.cos(w), A = Math.sin(w);
return v.map(function (B) {
var C = B[0] - x, D = B[1] - y;
return [x + C * z - D * A, y + C * A + D * z];
});
}
function o(v) { return g(v) < 0 ? v.slice().reverse() : v; }
function p(v, w) {
if (!w || !w.length) return 0;
var x = [], y = [], z, A;
for (z = 0; z < w.length; z++) {
x.push(w[z][0][0]); x.push(w[z][1][0]);
y.push(w[z][0][1]); y.push(w[z][2][1]);
}
function B(L, M) { return L - M; }
x.sort(B); y.sort(B);
var C = 0;
for (z = 0; z < x.length - 1; z++) {
var D = x[z + 1] - x[z];
if (D <= 1e-9) continue;
for (A = 0; A < y.length - 1; A++) {
var E = y[A + 1] - y[A];
if (E <= 1e-9) continue;
var F = x[z] + D / 2, G = y[A] + E / 2, H = false;
for (var I = 0; I < w.length; I++) {
var J = w[I];
if (F > J[0][0] && F < J[1][0] && G > J[0][1] && G < J[2][1]) { H = true; break; }
}
if (!H) continue;
var K = k(v, l(x[z], y[A], D, E));
if (K.length >= 3) C += h(K);
}
}
return C;
}
var q = [
{ id: "60x60", rotulo: "60 × 60 cm", l: 0.60, c: 0.60, esp: 0.009, junta: 0.002, uso: "porcelanato — o mais vendido" },
{ id: "80x80", rotulo: "80 × 80 cm", l: 0.80, c: 0.80, esp: 0.010, junta: 0.002, uso: "porcelanato grande formato" },
{ id: "120x120", rotulo: "120 × 120 cm", l: 1.20, c: 1.20, esp: 0.011, junta: 0.002, uso: "grande formato — exige dupla colagem" },
{ id: "20x120", rotulo: "20 × 120 cm", l: 0.20, c: 1.20, esp: 0.009, junta: 0.002, uso: "réguas amadeiradas" },
{ id: "15x90", rotulo: "15 × 90 cm", l: 0.15, c: 0.90, esp: 0.009, junta: 0.002, uso: "réguas amadeiradas estreitas" },
{ id: "45x45", rotulo: "45 × 45 cm", l: 0.45, c: 0.45, esp: 0.008, junta: 0.003, uso: "cerâmica de piso popular" },
{ id: "32x57", rotulo: "32 × 57 cm", l: 0.32, c: 0.57, esp: 0.007, junta: 0.003, uso: "azulejo de parede" },
{ id: "30x60", rotulo: "30 × 60 cm", l: 0.30, c: 0.60, esp: 0.008, junta: 0.002, uso: "revestimento de parede" },
{ id: "10x10", rotulo: "10 × 10 cm", l: 0.10, c: 0.10, esp: 0.006, junta: 0.003, uso: "pastilha / azulejo pequeno" }
];
var r = [
{ id: "reto", rotulo: "Reto (junta alinhada)", defasagem: 0, angulo: 0, nota: "Junta corrida nas duas direções. É o mais usado e o que mais denuncia parede fora de esquadro." },
{ id: "amarr-1-2", rotulo: "Amarração 1/2", defasagem: 0.5, angulo: 0, nota: "Cada fiada desloca meia peça. Some o desalinho e é o padrão de régua amadeirada — mas em peça grande pode empenar a junta (efeito de arqueamento)." },
{ id: "amarr-1-3", rotulo: "Amarração 1/3", defasagem: 1 / 3, angulo: 0, nota: "Deslocamento de um terço. É o recomendado para peça acima de 60 cm, justamente por causa do arqueamento." },
{ id: "diagonal", rotulo: "Diagonal 45°", defasagem: 0, angulo: 45, nota: "Grade girada 45°. Aumenta o recorte de borda (todo o perímetro vira triângulo) e o consumo — conte com perda maior." }
];
var s = [
{ id: "6mm", rotulo: "Desempenadeira 6 mm", min: 3.5, max: 5.0, uso: "peça até 30 × 30 cm, colagem simples" },
{ id: "8mm", rotulo: "Desempenadeira 8 mm", min: 4.5, max: 6.0, uso: "peça até 60 × 60 cm, colagem simples" },
{ id: "dupla", rotulo: "Dupla colagem", min: 7.0, max: 9.0, uso: "peça com lado >= 60 cm, fachada e área externa" }
];
var t = 1600;
var u = {
FORMATOS: q,
ASSENTAMENTOS: r,
COLANTE: s,
DENS_REJUNTE: t,
RECORTE_MIN: 0.10,
recorteMinDe: function (v, w) {
var x = Math.min(b(v), b(w));
if (!(x > 0)) return this.RECORTE_MIN;
return Math.min(this.RECORTE_MIN, Math.round(x / 3 * 1000) / 1000);
},
SERRA: 0.003,
formato: function (v) {
for (var w = 0; w < q.length; w++) if (q[w].id === v) return q[w];
return null;
},
assentamento: function (v) {
for (var w = 0; w < r.length; w++) if (r[w].id === v) return r[w];
return null;
},
paginar: function (v) {
v = v || {};
var w = v.ambiente;
if (!w || !w.length) {
var x = b(v.largura), y = b(v.comprimento);
if (!(x > 0) || !(y > 0)) return { ok: false, motivo: "Informe largura e comprimento do ambiente." };
w = l(0, 0, x, y);
}
w = o(w.map(function (Ka) { return [b(Ka[0]), b(Ka[1])]; }));
var z = h(w);
if (!(z > 0)) return { ok: false, motivo: "O contorno do ambiente não fecha uma área." };
var A = v.peca || {};
var B = b(A.l), C = b(A.c);
if (!(B > 0) || !(C > 0)) return { ok: false, motivo: "Informe as duas dimensões da peça." };
var D = v.junta != null ? b(v.junta) : 0.003;
if (D < 0) D = 0;
var E = v.recorteMin != null ? b(v.recorteMin) : this.recorteMinDe(B, C);
var F = v.assentamento || "reto";
var G = this.assentamento(F) || r[0];
var H = v.defasagem != null ? b(v.defasagem) : G.defasagem;
var I = v.angulo != null ? b(v.angulo) : G.angulo;
var J = I * Math.PI / 180;
var K = (v.vaos || []).map(function (Ka) {
return l(b(Ka.x), b(Ka.y), b(Ka.l), b(Ka.c));
});
var L = (v.furos || []).filter(function (Ka) { return Ka && Ka.length >= 3; }).map(function (Ka) {
return Ka.map(function (La) { return [b(La[0]), b(La[1])]; });
});
var M = m(w);
var N = (M.x0 + M.x1) / 2, O = (M.y0 + M.y1) / 2;
var P = J ? n(w, -J, N, O) : w;
var Q = m(P);
var R = B + D, S = C + D;
var T = b(v.offX), U = b(v.offY);
var V = Math.floor((Q.y0 - U) / S) - 1;
var W = Math.ceil((Q.y1 - U) / S) + 1;
var X = Math.ceil((Q.x1 - Q.x0) / R) + 3;
var Y = (W - V + 1) * (X + 2);
if (Y > 60000) {
return { ok: false, motivo: "São " + Math.round(Y / 1000) + " mil peças nesse ambiente — confira a dimensão da peça (está em metros)." };
}
var Z = [], _ = 0, $ = 0, aa = 0, ba = 0;
var ca = 0, da = Infinity, ea = B * C;
var fa = ea * 1e-4;
for (var ga = V; ga <= W; ga++) {
var ha = H ? (((ga * H) % 1) + 1) % 1 : 0;
var ia = T + ha * R;
var ja = Math.floor((Q.x0 - ia) / R) - 1;
for (var ka = ja; ka <= ja + X; ka++) {
var la = ia + ka * R, ma = U + ga * S;
var na = l(la, ma, B, C);
var oa = k(P, na);
if (oa.length < 3) continue;
var pa = h(oa);
if (pa <= fa) continue;
var qa = J ? n(oa, J, N, O) : oa;
var ra = K.length ? p(qa, K) : 0;
if (L.length) {
var sa = J ? n(na, J, N, O) : na;
for (var ta = 0; ta < L.length; ta++) {
var ua = k(L[ta], sa);
if (ua.length >= 3) ra += h(ua);
}
}
if (ra > pa) ra = pa;
var va = pa - ra;
if (va <= fa) continue;
var wa = m(oa);
var xa = Math.abs(pa - ea) > fa || ra > fa;
var ya = Math.min(wa.l, wa.c);
var za = false, Aa = false;
if (xa) {
$++;
if (ra <= fa && ya < E - 1e-6) { za = true; aa++; }
if (ra <= fa && !za &&
((wa.l > B * f && wa.l < B - 1e-6) || (wa.c > C * f && wa.c < C - 1e-6))) {
Aa = true; ba++;
}
if (ra <= fa && ya < da) da = ya;
} else {
_++;
}
ca += va;
Z.push({
i: Z.length, linha: ga, coluna: ka,
poli: qa.map(function (Ka) { return [d(Ka[0]), d(Ka[1])]; }),
x: d(la), y: d(ma),
inteira: !xa, bolacha: za, rente: Aa, comVao: ra > fa,
corteL: d(wa.l), corteC: d(wa.c),
area: d(va)
});
}
}
if (da === Infinity) da = null;
var Ba = this._bordas(Q, T, U, R, S, B, C);
var Ca = p(w, K);
var Da = 0;
for (var Ea = 0; Ea < L.length; Ea++) Da += h(L[Ea]);
Ca += Da;
var Fa = Da;
for (var Ga = 0; Ga < K.length; Ga++) {
var Ha = k(w, K[Ga]);
if (Ha.length >= 3) Fa += h(Ha);
}
var Ia = [];
if (Fa - Ca > 1e-4) {
Ia.push("Há vãos sobrepostos: " + (Math.round((Fa - Ca) * 100) / 100) +
" m² aparecem em mais de um. A área comum foi contada UMA vez — junte os vãos num só para o desenho ficar claro.");
}
var Ja = Math.max(0, z - Ca);
return {
ok: true,
ambiente: w, areaAmbiente: d(z),
areaVaos: d(Ca), areaCoberta: d(Ja),
areaCeramica: d(ca),
areaAssentada: d(ca),
peca: { l: c(B), c: c(C) }, junta: d(D),
assentamento: G.id, assentamentoRotulo: G.rotulo, notaAssentamento: G.nota,
defasagem: H, angulo: I,
offX: d(T), offY: d(U),
pecas: Z, total: Z.length,
inteiras: _, recortes: $, bolachas: aa, rentes: ba,
menorRecorte: da != null ? c(da) : null,
recorteMin: c(E), fracaoRente: f,
bordas: Ba,
vaos: (v.vaos || []).slice(),
furos: L, areaFuros: d(Da),
avisos: Ia
};
},
_nota: function (v, w, x) {
if (!v || !v.ok) return -1e9;
var y = v.menorRecorte == null ? Math.min(w, x) : v.menorRecorte;
var z = v.bordas || { x: { inicio: 0, fim: 0 }, y: { inicio: 0, fim: 0 } };
var A = Math.abs(z.x.inicio - z.x.fim) + Math.abs(z.y.inicio - z.y.fim);
return y * 1000 - v.bolachas * 10000 - (v.rentes || 0) * 10000 + v.inteiras * 0.5 - A * 60;
},
notaDe: function (v, w) {
if (!v || !v.ok) return -1e9;
var x = w || v.peca || {};
return this._nota(v, b(x.l), b(x.c));
},
_notaRapida: function (v, w, x, y, z, A, B, C) {
var D = this._bordas(v, w, x, y, z, A, B);
var E = [
{ v: D.x.inicio, p: A }, { v: D.x.fim, p: A },
{ v: D.y.inicio, p: B }, { v: D.y.fim, p: B }
];
var F = Math.min(A, B), G = 0, H = 0, I;
for (I = 0; I < E.length; I++) {
var J = E[I].v, K = E[I].p;
if (J <= 1e-6) continue;
if (J < C - 1e-6) G++;
else if (J > K * f && J < K - 1e-6) H++;
if (J < F) F = J;
}
var L = Math.abs(D.x.inicio - D.x.fim) + Math.abs(D.y.inicio - D.y.fim);
var M = Math.max(0, D.x.cheias) * Math.max(0, D.y.cheias);
return F * 1000 - G * 10000 - H * 10000 + M * 0.5 - L * 60;
},
_bordas: function (v, w, x, y, z, A, B) {
function C(D, E, F, G, H) {
var I = G - H;
var J = Math.ceil((D - F) / G - 1e-9);
var K = Math.floor((E - F - H) / G + 1e-9);
if (K < J) return { inicio: c(E - D), fim: 0, cheias: 0, folgaInicio: c(E - D), folgaFim: 0 };
var L = F + J * G - D, M = E - (F + K * G + H);
return {
inicio: c(Math.max(0, L - (L > 1e-9 ? I : 0))),
fim: c(Math.max(0, M - (M > 1e-9 ? I : 0))),
folgaInicio: c(L), folgaFim: c(M),
cheias: K - J + 1
};
}
return {
x: C(v.x0, v.x1, w, y, A),
y: C(v.y0, v.y1, x, z, B)
};
},
melhorPartida: function (v) {
v = v || {};
var w = this;
var x = v.peca || {};
var y = b(x.l), z = b(x.c);
if (!(y > 0) || !(z > 0)) return { ok: false, motivo: "Informe as duas dimensões da peça." };
var A = v.junta != null ? b(v.junta) : 0.003;
var B = y + A, C = z + A;
var D = v.recorteMin != null ? b(v.recorteMin) : this.recorteMinDe(y, z);
var E = v.fixoX != null && isFinite(b(v.fixoX)) ? b(v.fixoX) : null;
var F = v.fixoY != null && isFinite(b(v.fixoY)) ? b(v.fixoY) : null;
function G(ba, ca) {
var da = {}; for (var ea in v) if (Object.prototype.hasOwnProperty.call(v, ea)) da[ea] = v[ea];
da.offX = E != null ? E : ba; da.offY = F != null ? F : ca;
return w.paginar(da);
}
function H(ba) { return w._nota(ba, y, z); }
var I = G(0, 0);
if (!I.ok) return I;
var J = m(I.ambiente);
var K = I.angulo * Math.PI / 180;
var L = K ? m(n(I.ambiente, -K, (J.x0 + J.x1) / 2, (J.y0 + J.y1) / 2)) : J;
var M = G(L.x0, L.y0);
function N(ba, ca, da, ea) {
var fa = ca - ba;
function ga(ja) { return (fa - (ja * ea + (ja - 1) * (da - ea))) / 2; }
function ha(ja) { return ja > ea * f ? (ea - ja) : ja; }
var ia = Math.floor((fa + (da - ea)) / da);
if (ia < 1) ia = 1;
if (ia > 1 && ha(ga(ia - 1)) > ha(ga(ia))) ia--;
return ba + ga(ia);
}
var O = G(N(L.x0, L.x1, B, y), N(L.y0, L.y1, C, z));
var P = E != null ? 1 : Math.max(12, Math.min(60, Math.round(B / 0.005)));
var Q = F != null ? 1 : Math.max(12, Math.min(60, Math.round(C / 0.005)));
var R = [];
for (var S = 0; S < P; S++) {
for (var T = 0; T < Q; T++) {
var U = E != null ? E : L.x0 + (S / P) * B, V = F != null ? F : L.y0 + (T / Q) * C;
R.push({ x: U, y: V, n: w._notaRapida(L, U, V, B, C, y, z, D) });
}
}
R.sort(function (ba, ca) { return ca.n - ba.n; });
var W = null, X = -Infinity;
var Y = 5;
for (var Z = 0; Z < Math.min(Y, R.length); Z++) {
var _ = G(R[Z].x, R[Z].y), $ = H(_);
if ($ > X) { X = $; W = _; }
}
var aa = [
{ id: "canto", rotulo: "Peça inteira no canto", res: M, nota: H(M),
quando: "Mais rápido de assentar e é o que o pedreiro faz sozinho. Só serve quando a sobra já cai grande." },
{ id: "central", rotulo: "Centralizada", res: O, nota: H(O),
quando: "Recorte igual dos dois lados. É a escolha de projeto quando o ambiente é visto de frente — banheiro, hall." },
{ id: "otimizada", rotulo: "Otimizada (menor recorte máximo)", res: W, nota: X,
quando: "A varredura: empurra a grade até o menor recorte ficar o maior possível." }
].filter(function (ba) { return ba.res && ba.res.ok; });
aa.sort(function (ba, ca) { return ca.nota - ba.nota; });
return { ok: true, escolhida: aa[0], opcoes: aa };
},
quantitativo: function (v, w) {
w = w || {};
if (!v || !v.ok) return { ok: false, motivo: "Pagine antes de contar." };
var x = v.peca.l, y = v.peca.c, z = x * y;
var A = w.serra != null ? b(w.serra) : this.SERRA;
var B = !!w.girarRecorte;
var C = w.reserva != null ? b(w.reserva) : 0;
var D = {}, E = 0;
v.pecas.forEach(function (U) {
if (U.inteira) return;
E++;
var V = Math.round(U.corteL * 100) / 100, W = Math.round(U.corteC * 100) / 100;
var X = V + "x" + W;
if (!D[X]) D[X] = { l: V, c: W, qtd: 0 };
D[X].qtd++;
});
var F = [], G = 0;
for (var H in D) {
if (!Object.prototype.hasOwnProperty.call(D, H)) continue;
var I = D[H];
function cabem(U, V) {
var W = Math.floor((x + A) / (U + A) + 1e-9);
var X = Math.floor((y + A) / (V + A) + 1e-9);
return Math.max(0, W) * Math.max(0, X);
}
var J = cabem(I.l, I.c);
if (B) J = Math.max(J, cabem(I.c, I.l));
if (J < 1) J = 1;
var K = Math.ceil(I.qtd / J);
G += K;
F.push({
l: c(I.l), c: c(I.c), qtd: I.qtd, porPeca: J, pecas: K,
rotulo: Math.round(I.l * 100) + " × " + Math.round(I.c * 100) + " cm"
});
}
F.sort(function (U, V) { return V.qtd - U.qtd; });
var L = v.inteiras + G;
var M = v.inteiras + E;
function N(U) { return Math.ceil(U * (1 + C / 100)); }
var O = v.areaCoberta != null ? v.areaCoberta : v.areaAssentada;
var P = v.areaCeramica != null ? v.areaCeramica : v.areaAssentada;
function Q(U) {
if (!(P > 0)) return 0;
return Math.round((U * z - P) / P * 1000) / 10;
}
var R = w.rodape && w.rodape.ok ? w.rodape : null;
var S = 0;
if (R && R.metros > 0 && R.tirasPorPeca > 0) {
var T = Math.ceil(R.metros / Math.max(x, y));
S = Math.ceil(T / R.tirasPorPeca);
}
return {
ok: true,
areaPeca: d(z),
areaCoberta: d(O), areaCeramica: d(P),
areaLiquida: d(O),
inteiras: v.inteiras, recortes: E,
rodapePecas: S,
comAproveitamento: { pecas: N(L) + S, piso: N(L),
m2: c((N(L) + S) * z), perdaPct: Q(N(L)),
rotulo: "com aproveitamento de recorte", nota: "assume que o assentador tira o outro lado do mesmo pedaço — é estimativa de bancada, não garantia" },
semAproveitamento: { pecas: N(M) + S, piso: N(M),
m2: c((N(M) + S) * z), perdaPct: Q(N(M)),
rotulo: "cada recorte gasta uma peça", nota: "é o número seguro para comprar; sobra material, não falta" },
reservaPct: C,
grupos: F,
serra: c(A),
notaPerda: "a perda é medida contra a cerâmica assentada (" + c(P) +
" m² de face), não contra o piso (" + c(O) + " m²): a junta não é cerâmica"
};
},
rejunte: function (v, w) {
w = w || {};
if (!v || !v.ok) return { ok: false, motivo: "Pagine antes de contar." };
var x = v.peca.l, y = v.peca.c, z = v.junta;
var A = w.espessura != null ? b(w.espessura) : 0.009;
var B = w.densidade != null ? b(w.densidade) : t;
if (!(z > 0)) return { ok: true, kgM2: 0, kg: 0, nota: "Junta zero: assentamento sem rejunte (junta seca)." };
var C = (x + y) * z * A / (x * y);
var D = C * B;
var E = v.areaCoberta != null ? v.areaCoberta : v.areaAssentada;
return {
ok: true,
kgM2: Math.round(D * 1000) / 1000,
kg: Math.round(D * E * 100) / 100,
volumeM3: d(C * E),
espessura: c(A), junta: d(z), densidade: B,
formula: "(a + b) × junta × espessura ÷ (a × b) × massa específica",
nota: "Volume geométrico da junta. Fabricante costuma publicar de 10 a 20 % a mais, por causa da perda de aplicação e do enchimento acima do topo do rebaixo."
};
},
colante: function (v, w) {
w = w || {};
if (!v || !v.ok) return { ok: false, motivo: "Pagine antes de contar." };
var x = Math.max(v.peca.l, v.peca.c);
var y = !!w.externo;
var z = w.porcelanato != null ? !!w.porcelanato : (x >= 0.45 && v.junta <= 0.0035);
var A = x >= 0.60 ? "dupla" : (x > 0.30 ? "8mm" : "6mm");
var B = w.tipo || A;
var C = null;
for (var D = 0; D < s.length; D++) if (s[D].id === B) C = s[D];
if (!C) C = s[1];
var E = v.areaCoberta != null ? v.areaCoberta : v.areaAssentada;
var F = "AC-I", G = "cerâmica de absorção normal, em área interna seca";
if (y) { F = "AC-III"; G = "área externa, fachada ou piso sobre piso — exposição a sol, chuva e movimentação"; }
else if (x >= 0.60) { F = "AC-III"; G = "peça de grande formato (" + Math.round(x * 100) + " cm): o peso próprio exige aderência de AC-III"; }
else if (z) { F = "AC-II"; G = "porcelanato (absorção <= 0,5 %) não absorve a água da argamassa — AC-I não adere"; }
else if (w.areaUmida) { F = "AC-II"; G = "área molhada (box, cozinha, área de serviço)"; }
return {
ok: true, tipo: C.id, rotulo: C.rotulo, uso: C.uso,
classe: F, porqueClasse: G,
classeFonte: "NBR 14081 classifica AC-I, AC-II e AC-III pela aderência. O enquadramento da PEÇA " +
"(absorção, grupo da NBR ISO 13006) vem da caixa — confira antes de fechar o preço.",
kgM2Min: C.min, kgM2Max: C.max,
kgMin: Math.round(C.min * E * 10) / 10, kgMax: Math.round(C.max * E * 10) / 10,
sacosMin: Math.ceil(C.min * E / 20), sacosMax: Math.ceil(C.max * E / 20),
sugerido: A, sugeridoAplicado: B === A,
aviso: x >= 0.60
? "Peça com lado de " + Math.round(x * 100) + " cm: a recomendação de fabricante e das NBR 13753/13754 é DUPLA COLAGEM — argamassa também no verso da peça. Sem isso o índice de contato não fecha e a peça descola."
: "",
fonte: "faixas de ficha técnica de fabricante. A NBR 14081 classifica o produto (AC-I, AC-II, AC-III); o consumo em kg/m² é de cada fábrica — confira o saco que você comprou."
};
},
LIMITE_PANO: { interno: { area: 32, lado: 8 }, externo: { area: 20, lado: 4.5 } },
juntasMovimentacao: function (v, w) {
w = w || {};
if (!v || !v.ok) return { ok: false, motivo: "Pagine antes de conferir." };
var x = !!w.externo;
var y = w.limite || (x ? this.LIMITE_PANO.externo : this.LIMITE_PANO.interno);
var z = m(v.ambiente);
var A = v.areaCoberta != null ? v.areaCoberta : v.areaAssentada;
var B = Math.max(1, Math.ceil(z.l / y.lado));
var C = Math.max(1, Math.ceil(z.c / y.lado));
while ((A / (B * C)) > y.area + 1e-9) { if (z.l / B >= z.c / C) B++; else C++; }
var D = [];
var E;
for (E = 1; E < B; E++) D.push({ eixo: "x", pos: c(z.x0 + z.l * E / B), comprimento: c(z.c) });
for (E = 1; E < C; E++) D.push({ eixo: "y", pos: c(z.y0 + z.c * E / C), comprimento: c(z.l) });
var F = 0;
D.forEach(function (K) { F += K.comprimento; });
var G = 0;
var H = v.ambiente;
for (E = 0; E < H.length; E++) {
var I = H[E], J = H[(E + 1) % H.length];
G += Math.sqrt((J[0] - I[0]) * (J[0] - I[0]) + (J[1] - I[1]) * (J[1] - I[1]));
}
return {
ok: true, externo: x, limite: y,
panos: B * C, nx: B, ny: C,
areaPorPano: c(A / (B * C)),
linhas: D, metros: c(F),
dessolidarizacao: c(G),
precisa: D.length > 0,
nota: D.length
? "Este piso pede " + D.length + " junta(s) de movimentação (" + c(F) +
" m), dividindo em " + (B * C) + " panos de até " + c(A / (B * C)) + " m². " +
"O motor NÃO desenha a paginação já dividida — escolha onde passar cada junta e pagine cada pano."
: "O pano cabe dentro do limite: não precisa de junta de movimentação no meio.",
sempre: "Junta de DESSOLIDARIZAÇÃO no perímetro (" + c(G) + " m) é sempre necessária, " +
"no encontro com parede, pilar e soleira — o rodapé costuma escondê-la.",
fonte: "limites de referência da NBR 13753 (interno) e da prática de área externa. " +
"Confira a ficha do produto e o projeto: quem manda são eles."
};
},
rodape: function (v, w) {
w = w || {};
if (!v || !v.ok) return { ok: false, motivo: "Pagine antes de contar." };
var x = v.ambiente, y = 0;
for (var z = 0; z < x.length; z++) {
var A = x[z], B = x[(z + 1) % x.length];
y += Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1]));
}
var C = b(w.portas);
var D = w.larguraPorta != null ? b(w.larguraPorta) : 0.80;
var E = C * D;
var F = Math.max(0, y - E);
var G = w.altura != null ? b(w.altura) : 0.07;
var H = w.barra != null ? b(w.barra) : v.peca.c;
return {
ok: true, perimetro: c(y), portas: C, desconto: c(E),
metros: c(F), altura: c(G), barra: c(H),
barras: H > 0 ? Math.ceil(F / H) : 0,
tirasPorPeca: G > 0 ? Math.floor((v.peca.l + this.SERRA) / (G + this.SERRA)) : 0,
nota: "Rodapé cortado da própria peça de piso: cada peça rende as tiras acima. Metragem já descontada das portas."
};
},
svg: function (v, w) {
w = w || {};
if (!v || !v.ok) return "";
var x = w.largura || 900;
var y = 46;
var z = m(v.ambiente);
var A = (x - y * 2) / Math.max(z.l, 0.001);
var B = z.c * A + y * 2;
function C(Q) { return y + (Q - z.x0) * A; }
var D = !!w.yBaixo;
function E(Q) { return D ? y + (Q - z.y0) * A : B - y - (Q - z.y0) * A; }
var F = w.corInteira || "#e8eef4";
var G = w.corRecorte || "#f6d9b0";
var H = w.corBolacha || "#f2b8b8";
var I = w.traco || "#334155";
var J = '<svg data-desenho="paginacao" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + x + " " + Math.round(B) + '" width="100%" style="max-width:' + x + 'px;background:#fff">';
J += '<defs><pattern id="pgHachB" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
'<line x1="0" y1="0" x2="0" y2="6" stroke="#c23a3a" stroke-width="1.4"/></pattern></defs>';
v.pecas.forEach(function (Q) {
var R = Q.poli.map(function (T, U) { return (U ? "L" : "M") + c(C(T[0])) + " " + c(E(T[1])); }).join(" ") + " Z";
var S = Q.inteira ? F : (Q.bolacha ? H : G);
J += '<path d="' + R + '" fill="' + S + '" stroke="' + I + '" stroke-width="0.7"/>';
if (Q.bolacha) J += '<path d="' + R + '" fill="url(#pgHachB)" opacity="0.55"/>';
});
(v.vaos || []).forEach(function (Q) {
J += '<rect x="' + c(C(b(Q.x))) + '" y="' + c(E(b(Q.y) + b(Q.c))) + '" width="' + c(b(Q.l) * A) +
'" height="' + c(b(Q.c) * A) + '" fill="#fff" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>';
});
(v.furos || []).forEach(function (Q) {
var R = Q.map(function (S, T) { return (T ? "L" : "M") + c(C(S[0])) + " " + c(E(S[1])); }).join(" ") + " Z";
J += '<path d="' + R + '" fill="#fff" stroke="#0f172a" stroke-width="1.4"/>';
});
if (w.partida && w.partida.length === 2) {
var K = c(C(b(w.partida[0]))), L = c(E(b(w.partida[1])));
J += '<g data-pag-partida="1"><circle cx="' + K + '" cy="' + L + '" r="6" fill="none" stroke="#1a6cb5" stroke-width="2"/>' +
'<line x1="' + (K - 10) + '" y1="' + L + '" x2="' + (K + 10) + '" y2="' + L + '" stroke="#1a6cb5" stroke-width="1.4"/>' +
'<line x1="' + K + '" y1="' + (L - 10) + '" x2="' + K + '" y2="' + (L + 10) + '" stroke="#1a6cb5" stroke-width="1.4"/></g>';
}
var M = v.ambiente.map(function (Q, R) { return (R ? "L" : "M") + c(C(Q[0])) + " " + c(E(Q[1])); }).join(" ") + " Z";
J += '<path d="' + M + '" fill="none" stroke="#0f172a" stroke-width="2.2"/>';
if (w.marcasBase && w.marcasBase.length) {
var N = E(z.y0);
J += '<g data-pag-marcas="' + w.marcasBase.length + '">';
w.marcasBase.forEach(function (Q) { var R = c(C(b(Q))); J += '<path d="M' + R + " " + c(N + 2) + ' l-4 9 h8 z" fill="#0f766e"/>'; });
J += '<text x="' + (x - y) + '" y="' + (y - 22) + '" text-anchor="end" font-family="Arial" font-size="11.5" fill="#0f766e">▲ junta do piso na base da parede</text></g>';
}
var O = B - y + 22, P = y - 26;
J += '<line x1="' + C(z.x0) + '" y1="' + O + '" x2="' + C(z.x1) + '" y2="' + O + '" stroke="#0f172a" stroke-width="1"/>';
J += '<text x="' + ((C(z.x0) + C(z.x1)) / 2) + '" y="' + (O - 5) + '" text-anchor="middle" font-family="Arial" font-size="12" fill="#0f172a">' +
z.l.toFixed(2).replace(".", ",") + " m</text>";
J += '<line x1="' + P + '" y1="' + E(z.y0) + '" x2="' + P + '" y2="' + E(z.y1) + '" stroke="#0f172a" stroke-width="1"/>';
J += '<text x="' + (P - 4) + '" y="' + ((E(z.y0) + E(z.y1)) / 2) + '" text-anchor="middle" font-family="Arial" font-size="12" fill="#0f172a" transform="rotate(-90 ' +
(P - 4) + " " + ((E(z.y0) + E(z.y1)) / 2) + ')">' + z.c.toFixed(2).replace(".", ",") + " m</text>";
if (v.bordas) {
J += '<text x="' + y + '" y="' + (y - 22) + '" font-family="Arial" font-size="11.5" fill="#475569">' +
"faixa de borda — X: " + Math.round(v.bordas.x.inicio * 1000) + " / " + Math.round(v.bordas.x.fim * 1000) +
" mm · Y: " + Math.round(v.bordas.y.inicio * 1000) + " / " + Math.round(v.bordas.y.fim * 1000) + " mm</text>";
}
J += '<text x="' + y + '" y="' + (y - 8) + '" font-family="Arial" font-size="12.5" fill="#0f172a">' +
v.inteiras + " inteiras · " + v.recortes + " recortes" +
(v.bolachas ? " · " + v.bolachas + " abaixo de " + Math.round(v.recorteMin * 100) + " cm" : " · nenhum recorte fino") +
(v.rentes ? " · " + v.rentes + " corte(s) rente(s)" : "") +
" · " + v.assentamentoRotulo + "</text>";
J += "</svg>";
return J;
},
_geo: { area: h, recortar: k, ret: l, caixa: m, girar: n, ccw: o }
};
a.Paginacao = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
