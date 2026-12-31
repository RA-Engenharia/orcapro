/*RA:5ce82441d6888d2376683a836cc07873:2c05fe8dff785bee91c45d74a1f3b68d*/
(function (a) {
"use strict";
function b(J, K) { if (a[J]) return a[J]; if (typeof require === "function") { try { return require(K); } catch (L) { return null; } } return null; }
var c = b("Planta3D", "./planta3d.js"), d = b("ProjClass", "./projclass.js"), e = b("MorIfcLer", "./mor/ifcler.js");
function f(J) { var K = String(J == null ? "" : J); try { K = K.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (L) { } return K.toLowerCase(); }
function g(J) { return Math.round(J * 100) / 100; }
function h(J) { return Math.round(J * 1000) / 1000; }
function i(J) { var K = J.x2 - J.x1, L = J.y2 - J.y1; return Math.sqrt(K * K + L * L); }
function j(J) { return String(g(J)).replace(".", ","); }
function k(J) { var K = /([+-]?\d+(?:[.,]\d+)?)/.exec(String(J || "")); return K ? parseFloat(K[1].replace(",", ".")) : NaN; }
function l(J) { if (!J.length) return NaN; var K = J.slice().sort(function (M, N) { return M - N; }); var L = K.length >> 1; return K.length % 2 ? K[L] : (K[L - 1] + K[L]) / 2; }
var m = 2.80, n = 2.10, o = 1.20, p = 0.50, q = 2.60, r = 0.05;
var s = /\b(sala|quarto|dormit|suite|banh|wc|bwc|lavabo|sanit|vestiar|cozinha|copa|refeit|lavand|servico|area|varanda|sacada|terraco|garagem|abrigo|hall|circula|corredor|recep|espera|escrit|consult|atend|deposito|dep\.|dml|almox|despensa|closet|estar|jantar|living|gourmet|churras|piscina|academia|brinquedo|auditor|biblio|laborat|enfermar|fisio|hidrot|terapia|administr|diretor|secretar|arquivo|reuni|lixo|gas|casa de|guarita|portaria|escada|elevador|shaft|loja|salao|oficina|galpao|vaga|estacion|jardim|quintal|plataforma|ginasio|multiuso|ludoteca|triagem|cpd|rack|sala\b)/;
var t = /^(i ?=|calha|telha|laje|projecao|borda|piso|passeio|calcada|banco|antiderrap|e nao|cobertura|platibanda|rufo|beiral|caixa d|reservat|muro|grade|portao|rampa|nivel|n\.?a\.?|n\.?o\.?)\b/;
var u = /planta|pavimento|\bpav\b|terreo|superior|inferior|subsolo|mezanino/;
var v = /cobertura|telhado|locacao|situacao|implanta|forro|layout|paginac|corte|fachada|detalhe|elevacao|vista|isometric|esquema/;
function w(J) {
var K = [];
(J.cotas || []).forEach(function (N) {
var O = Math.sqrt(Math.pow(N.x2 - N.x1, 2) + Math.pow(N.y2 - N.y1, 2)); if (!(O > 0.05)) return;
var P = String(N.texto || "").replace(/<>/g, "").trim(); if (!/^\d+(?:[.,]\d+)?$/.test(P)) return;
var Q = parseFloat(P.replace(",", ".")), R = /[.,]/.test(P) ? 1 : 100;
if (Q > 0) K.push((Q / R) / O);
});
if (K.length < 3) return { ok: true, n: K.length, nota: K.length ? "poucas cotas com texto numérico (" + K.length + "): unidade do arquivo mantida" : "", corrige: 1 };
var L = l(K);
var M = K.filter(function (N) { return Math.abs(N / L - 1) < 0.03; }).length;
if (Math.abs(Math.log(L)) < Math.log(1.03)) return { ok: true, n: K.length, concordam: M, mediana: L, nota: M + " de " + K.length + " cotas conferem a medida do desenho", corrige: 1 };
if (M < Math.max(3, K.length / 2) || Math.abs(Math.log(L)) > Math.log(200)) return { ok: false, n: K.length, mediana: L, nota: "as cotas não concordam entre si (mediana " + h(L) + "): unidade do arquivo mantida", corrige: 1 };
return { ok: true, n: K.length, concordam: M, mediana: L, corrige: L, nota: "a unidade do arquivo NÃO confere com as cotas (" + M + " de " + K.length + " concordam): usado o fator das cotas (×" + h(L) + ")" };
}
function x(J, K) {
if (K === 1) return;
(J.segmentos || []).forEach(function (L) { L.x1 *= K; L.y1 *= K; L.x2 *= K; L.y2 *= K; });
(J.textos || []).forEach(function (L) { L.x *= K; L.y *= K; });
(J.inserts || []).forEach(function (L) { L.x *= K; L.y *= K; if (L.cx != null) { L.cx *= K; L.cy *= K; L.w *= K; L.h *= K; } });
(J.hachuras || []).forEach(function (L) { L.contornos.forEach(function (M) { M.forEach(function (N) { N[0] *= K; N[1] *= K; }); }); L.area *= K * K; });
}
function y(J, K) {
var L = {}, M = [], N = [];
function O(T, U) { return Math.floor(T / K) + "," + Math.floor(U / K); }
function P(T) { while (M[T] !== T) { M[T] = M[M[T]]; T = M[T]; } return T; }
function Q(T, U) { T = P(T); U = P(U); if (T !== U) M[U] = T; }
function R(T, U) { var V = O(T, U); if (!(V in L)) { L[V] = M.length; M.push(M.length); N.push(V); } return L[V]; }
J.forEach(function (T) {
var U = i(T), V = Math.max(1, Math.ceil(U / K)), W = -1;
for (var X = 0; X <= V; X++) { var Y = R(T.x1 + (T.x2 - T.x1) * X / V, T.y1 + (T.y2 - T.y1) * X / V); if (W >= 0) Q(W, Y); W = Y; }
});
N.forEach(function (T, U) { var V = T.split(","), W = +V[0], X = +V[1]; for (var Y = -1; Y <= 1; Y++) for (var Z = -1; Z <= 1; Z++) { var _ = (W + Y) + "," + (X + Z); if (_ in L) Q(U, L[_]); } });
var S = {};
J.forEach(function (T) { var U = P(L[O(T.x1, T.y1)]); (S[U] = S[U] || []).push(T); });
return Object.keys(S).map(function (T) {
var U = S[T], V = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
U.forEach(function (W) { V.x0 = Math.min(V.x0, W.x1, W.x2); V.y0 = Math.min(V.y0, W.y1, W.y2); V.x1 = Math.max(V.x1, W.x1, W.x2); V.y1 = Math.max(V.y1, W.y1, W.y2); });
return { segs: U, bbox: V };
}).sort(function (T, U) { return T.bbox.x0 - U.bbox.x0 || T.bbox.y0 - U.bbox.y0; });
}
function z(J, K) {
var L = [];
(J.inserts || []).forEach(function (M) {
var N = d.deInsert(K, M); if (N.classe !== "titulo") return;
var O = "", P = "";
Object.keys(M.atribs || {}).forEach(function (Q) { var R = f(Q); if (/^titulo$|^title$/.test(R)) O = M.atribs[Q]; else if (/^esc$|^escala$/.test(R) && /\d/.test(M.atribs[Q])) P = M.atribs[Q]; });
if (O) L.push({ titulo: O, escala: P, x: M.x, y: M.y, fonte: "bloco «" + M.nome + "»" });
});
return L;
}
function A(J, K, L, M) { M = M || 0; return K >= J.x0 - M && K <= J.x1 + M && L >= J.y0 - M && L <= J.y1 + M; }
function B(J, K) {
var L = [], M, N, O = {};
function P(ha) { var ia = Math.atan2(ha.y2 - ha.y1, ha.x2 - ha.x1); return { ux: Math.cos(ia), uy: Math.sin(ia) }; }
var Q = true;
while (Q) {
Q = false;
for (M = 0; M < J.length && !Q; M++) {
var R = J[M], S = P(R), T = -S.uy, U = S.ux;
for (N = 0; N < J.length && !Q; N++) {
if (M === N) continue;
var V = J[N];
if (Math.abs(R.espessura - V.espessura) > 0.03) continue;
var W = P(V), X = Math.abs(Math.atan2(S.ux * W.uy - S.uy * W.ux, S.ux * W.ux + S.uy * W.uy)); if (X > Math.PI / 2) X = Math.PI - X;
if (X > 0.05) continue;
if (Math.abs((V.x1 - R.x1) * T + (V.y1 - R.y1) * U) > 0.04) continue;
var Y = [R.x1 * S.ux + R.y1 * S.uy, R.x2 * S.ux + R.y2 * S.uy], Z = [V.x1 * S.ux + V.y1 * S.uy, V.x2 * S.ux + V.y2 * S.uy];
var _ = Math.min(Y[0], Y[1]), $ = Math.max(Y[0], Y[1]), aa = Math.min(Z[0], Z[1]), ba = Math.max(Z[0], Z[1]);
if (aa < $) continue;
var ca = aa - $; if (ca < p || ca > q) continue;
var da = R.x1 * T + R.y1 * U;
var ea = { x: S.ux * $ + T * da, y: S.uy * $ + U * da }, fa = { x: S.ux * aa + T * da, y: S.uy * aa + U * da };
var ga = { x1: ea.x, y1: ea.y, x2: fa.x, y2: fa.y, largura: ca, espessura: R.espessura, ux: S.ux, uy: S.uy, nx: T, ny: U };
R.x1 = S.ux * _ + T * da; R.y1 = S.uy * _ + U * da; R.x2 = S.ux * ba + T * da; R.y2 = S.uy * ba + U * da;
R.comprimento = ba - _; R.vaos = (R.vaos || []).concat(V.vaos || [], [ga]); R.trechos = (R.trechos || 1) + (V.trechos || 1);
J.splice(N, 1); L.push(ga); Q = true;
}
}
}
L.forEach(function (ha) {
var ia = (ha.x1 + ha.x2) / 2, ja = (ha.y1 + ha.y2) / 2, ka = ha.largura / 2 + 0.05;
var la = 0, ma = 0, na = "", oa = null, pa = null, qa = [];
K.segs.forEach(function (ra) {
var sa = (ra.x1 + ra.x2) / 2, ta = (ra.y1 + ra.y2) / 2;
var ua = (sa - ia) * ha.ux + (ta - ja) * ha.uy, va = (sa - ia) * ha.nx + (ta - ja) * ha.ny;
if (Math.abs(ua) > ka + ha.largura * 0.5) return;
var wa = i(ra);
if ((ra.curva || wa < 0.35) && Math.abs(va) <= ha.largura + 0.1) {
var xa = false;
var ya = ha.espessura / 2;
[[ha.x1 + ha.nx * ya, ha.y1 + ha.ny * ya], [ha.x1 - ha.nx * ya, ha.y1 - ha.ny * ya], [ha.x2 + ha.nx * ya, ha.y2 + ha.ny * ya], [ha.x2 - ha.nx * ya, ha.y2 - ha.ny * ya], [ha.x1, ha.y1], [ha.x2, ha.y2]].forEach(function (Da, Ea) {
var Fa = Math.sqrt(Math.pow(ra.x1 - Da[0], 2) + Math.pow(ra.y1 - Da[1], 2)), Ga = Math.sqrt(Math.pow(ra.x2 - Da[0], 2) + Math.pow(ra.y2 - Da[1], 2));
if (Math.abs(Fa - ha.largura) <= 0.08 * ha.largura && Math.abs(Ga - ha.largura) <= 0.08 * ha.largura) {
xa = true;
(qa[Ea] = qa[Ea] || []).push(Math.atan2(ra.y1 - Da[1], ra.x1 - Da[0]), Math.atan2(ra.y2 - Da[1], ra.x2 - Da[0]));
}
});
if (xa) return;
if (ra.curva) return;
}
if (Math.abs(va) > ha.espessura / 2 + 0.02) return;
var za = (ra.x2 - ra.x1), Aa = (ra.y2 - ra.y1), Ba = Math.sqrt(za * za + Aa * Aa); if (Ba < 0.2) return;
var Ca = Math.abs((za * ha.ux + Aa * ha.uy) / Ba) > 0.98;
if (ra.classe === "porta") na = na || ra.layer;
if (Ca && ra.classe !== "parede") ma++;
});
qa.forEach(function (ra) {
if (!ra || ra.length < 6) return;
var sa = ra[0], ta = ra.map(function (wa) { var xa = wa - sa; while (xa > Math.PI) xa -= 2 * Math.PI; while (xa < -Math.PI) xa += 2 * Math.PI; return xa; }).sort(function (wa, xa) { return wa - xa; });
var ua = 0; for (var va = 1; va < ta.length; va++) ua = Math.max(ua, ta[va] - ta[va - 1]);
if (ta[ta.length - 1] - ta[0] >= Math.PI / 3 && ua <= Math.PI / 9) la = Math.max(la, ta.length / 2);
});
K.insercoes.forEach(function (ra) {
var sa = ra.ins.cx != null ? ra.ins.cx : ra.ins.x, ta = ra.ins.cy != null ? ra.ins.cy : ra.ins.y;
var ua = (sa - ia) * ha.ux + (ta - ja) * ha.uy, va = (sa - ia) * ha.nx + (ta - ja) * ha.ny;
if (Math.abs(ua) > ka + 0.3 || Math.abs(va) > ha.largura + 0.3) return;
if (ra.c.classe === "porta" && ra.c.sub !== "etiqueta") oa = oa || ra;
if (ra.c.classe === "janela") pa = pa || ra;
});
if (oa || la >= 2 || na) { ha.tipo = "porta"; ha.porque = oa ? "bloco de porta «" + oa.ins.nome + "» no vão" : (la >= 2 ? "arco de abertura no vão" : "traço da camada de porta «" + na + "» no vão"); if (oa) oa.usado = true; }
else if (pa || ma >= 2) { ha.tipo = "janela"; ha.porque = pa ? "bloco de janela «" + pa.ins.nome + "» no vão" : ma + " traços finos paralelos à parede dentro do vão (caixilho)"; if (pa) pa.usado = true; }
else { ha.tipo = "passagem"; ha.porque = "vão sem arco, bloco nem caixilho: passagem livre"; }
});
return L;
}
function C(J, K) {
var L = Math.cos(-K), M = Math.sin(-K);
this.co = L; this.si = M;
var N = [[J.x0, J.y0], [J.x1, J.y0], [J.x0, J.y1], [J.x1, J.y1]].map(function (Q) { return [Q[0] * L - Q[1] * M, Q[0] * M + Q[1] * L]; });
this.x0 = Math.min.apply(null, N.map(function (Q) { return Q[0]; })) - 1; this.y0 = Math.min.apply(null, N.map(function (Q) { return Q[1]; })) - 1;
var O = Math.max.apply(null, N.map(function (Q) { return Q[0]; })) + 1, P = Math.max.apply(null, N.map(function (Q) { return Q[1]; })) + 1;
this.nx = Math.ceil((O - this.x0) / r); this.ny = Math.ceil((P - this.y0) / r);
this.g = new Int32Array(this.nx * this.ny);
}
C.prototype.rot = function (J, K) { return [J * this.co - K * this.si, J * this.si + K * this.co]; };
C.prototype.cel = function (J, K) { var L = this.rot(J, K), M = Math.floor((L[0] - this.x0) / r), N = Math.floor((L[1] - this.y0) / r); return (M < 0 || N < 0 || M >= this.nx || N >= this.ny) ? -1 : N * this.nx + M; };
C.prototype.parede = function (J) {
var K = this.rot(J.x1, J.y1), L = this.rot(J.x2, J.y2), M = L[0] - K[0], N = L[1] - K[1], O = Math.sqrt(M * M + N * N); if (!(O > 0)) return;
var P = M / O, Q = N / O, R = J.espessura / 2 + r * 0.25, S = J.espessura / 2 + r * 0.25;
var T = [K[0] - P * S, L[0] + P * S], U = [K[1] - Q * S, L[1] + Q * S];
var V = Math.max(0, Math.floor((Math.min(T[0], T[1]) - R - this.x0) / r)), W = Math.min(this.nx - 1, Math.ceil((Math.max(T[0], T[1]) + R - this.x0) / r));
var X = Math.max(0, Math.floor((Math.min(U[0], U[1]) - R - this.y0) / r)), Y = Math.min(this.ny - 1, Math.ceil((Math.max(U[0], U[1]) + R - this.y0) / r));
for (var Z = X; Z <= Y; Z++) for (var _ = V; _ <= W; _++) {
var $ = this.x0 + (_ + 0.5) * r - K[0], aa = this.y0 + (Z + 0.5) * r - K[1];
var ba = $ * P + aa * Q, ca = Math.abs(-$ * Q + aa * P);
if (ba >= -S && ba <= O + S && ca <= R) this.g[Z * this.nx + _] = -1;
}
};
C.prototype.encher = function (J, K, L) {
var M = this.g, N = this.nx, O = this.ny, P = [J], Q = 0, R = false;
if (M[J] !== 0) return { n: 0 };
M[J] = K;
while (P.length) {
var S = P.pop(); Q++;
var T = S % N, U = (S - T) / N;
if (T === 0 || U === 0 || T === N - 1 || U === O - 1) R = true;
if (L && Q > L) { R = true; }
if (T > 0 && M[S - 1] === 0) { M[S - 1] = K; P.push(S - 1); }
if (T < N - 1 && M[S + 1] === 0) { M[S + 1] = K; P.push(S + 1); }
if (U > 0 && M[S - N] === 0) { M[S - N] = K; P.push(S - N); }
if (U < O - 1 && M[S + N] === 0) { M[S + N] = K; P.push(S + N); }
}
return { n: Q, borda: R };
};
C.prototype.perimetro = function (J) {
var K = this.g, L = this.nx, M = 0;
for (var N = 0; N < K.length; N++) if (K[N] === J) { var O = N % L; if (O === 0 || K[N - 1] !== J) M++; if (O === L - 1 || K[N + 1] !== J) M++; if (N < L || K[N - L] !== J) M++; if (N + L >= K.length || K[N + L] !== J) M++; }
return M * r;
};
C.prototype.livreProximo = function (J, K) {
var L = this.cel(J, K); if (L < 0) return -1;
if (this.g[L] !== -1) return L;
var M = this.nx, N = L % M, O = (L - N) / M;
for (var P = 1; P <= 10; P++) for (var Q = -P; Q <= P; Q++) for (var R = -P; R <= P; R++) {
var S = N + R, T = O + Q; if (S < 0 || T < 0 || S >= M || T >= this.ny) continue;
if (this.g[T * M + S] !== -1) return T * M + S;
}
return -1;
};
function D(J) {
var K = {}, L = 0, M = 0;
J.forEach(function (N) { var O = Math.atan2(N.y2 - N.y1, N.x2 - N.x1); O = ((O % (Math.PI / 2)) + Math.PI / 2) % (Math.PI / 2); var P = Math.round(O * 180 / Math.PI) % 90; K[P] = (K[P] || 0) + N.comprimento; if (K[P] > L) { L = K[P]; M = P; } });
return M * Math.PI / 180;
}
function E(J, K, L) {
var M = [];
(J.inserts || []).forEach(function (N) {
var O = d.deInsert(K, N); if (O.classe !== "ambiente-rotulo") return;
var P = "", Q = "";
Object.keys(N.atribs || {}).forEach(function (R) { var S = f(R); if (/ambiente|room|^nome/.test(S)) P = P || String(N.atribs[R]).trim(); else if (/elevacao|nivel/.test(S)) Q = N.atribs[R]; });
if (P && A(L, N.x, N.y)) M.push({ nome: P, x: N.x, y: N.y, fonte: "atributo AMBIENTE do bloco «" + N.nome + "»", nivel: Q });
});
(J.textos || []).forEach(function (N) {
var O = K.camadas[N.layer]; if (!O || O.classe !== "ambiente-rotulo" || !A(L, N.x, N.y)) return;
var P = f(N.txt).trim(); if (!P || t.test(P) || !s.test(P) || /^\d/.test(P)) return;
M.push({ nome: String(N.txt).trim(), x: N.x, y: N.y, fonte: "texto da camada «" + N.layer + "»" });
});
return M;
}
function F(J, K, L) {
var M = [];
(J.inserts || []).forEach(function (P) {
if (!A(L, P.x, P.y)) return;
var Q = d.deInsert(K, P); if (Q.classe !== "nivel" && Q.classe !== "ambiente-rotulo") return;
Object.keys(P.atribs || {}).forEach(function (R) { if (/^elevacao$|^nivel$/.test(f(R))) { var S = k(P.atribs[R]); if (isFinite(S)) M.push(Math.round(S * 100) / 100); } });
});
if (!M.length) return null;
var N = {}, O = null; M.forEach(function (P) { N[P] = (N[P] || 0) + 1; if (O === null || N[P] > N[O]) O = P; });
return { cota: O, n: M.length };
}
function G(J, K) {
var L = null;
(J.textos || []).forEach(function (M) {
if (L || !A(K, M.x, M.y, 2)) return;
var N = /(?:p[eé][ .-]?direito|\bp\.?d\.?)\s*[:=]?\s*(\d+[.,]\d+)/i.exec(M.txt);
if (N) { var O = parseFloat(N[1].replace(",", ".")); if (O >= 2.2 && O <= 6) L = { v: O, txt: M.txt }; }
});
return L;
}
function H(J, K, L) {
L = L || {};
if (!J || !J.segmentos) return { ok: false, erro: "DXF não lido." };
c = c || b("Planta3D", "./planta3d.js"); d = d || b("ProjClass", "./projclass.js"); e = e || b("MorIfcLer", "./mor/ifcler.js");
if (!c || !d) return { ok: false, erro: "Motores de planta/classificação não carregaram." };
K = K || d.classificar(J, { mem: L.mem });
var M = [], N = w(J);
if (N.corrige !== 1) { x(J, N.corrige); }
if (N.nota) M.push(N.nota);
var O = [], P = [];
J.segmentos.forEach(function (ea) {
var fa = K.camadas[ea.layer]; ea.classe = fa ? fa.classe : "";
if (ea.classe !== "mobiliario" && ea.classe !== "carimbo" && ea.classe !== "vegetacao" && ea.classe !== "cota") P.push(ea);
if ((ea.classe === "parede" || ea.classe === "") && i(ea) < 40) O.push(ea);
});
var Q = y(O, L.celVista || 1.5).filter(function (ea) { return ea.segs.length >= 8; });
var R = z(J, K);
Q.forEach(function (ea) {
var fa = null, ga = Infinity;
R.forEach(function (ha) {
if (ha.x < ea.bbox.x0 - 3 || ha.x > ea.bbox.x1 + 3) return;
var ia = ha.y <= ea.bbox.y0 ? ea.bbox.y0 - ha.y : (ha.y <= ea.bbox.y1 ? 0 : Infinity);
if (ia <= 12 && ia < ga) { ga = ia; fa = ha; }
});
ea.titulo = fa;
});
var S = Q.some(function (ea) { return !!ea.titulo; });
var T = Q.map(function (ea, fa) {
var ga = ea.titulo ? f(ea.titulo.titulo) : "";
var ha = ea.titulo ? (u.test(ga) && !v.test(ga)) : (!S);
return { id: "v" + (fa + 1), titulo: ea.titulo ? ea.titulo.titulo : "", escala: ea.titulo ? ea.titulo.escala : "", bbox: ea.bbox, nSegs: ea.segs.length, planta: ha, segs: ea.segs, porque: ea.titulo ? "título «" + ea.titulo.titulo + "» (" + ea.titulo.fonte + ")" + (ha ? ": planta de pavimento" : ": não é planta de pavimento") : (S ? "grupo de traços sem título por perto: fora" : "arquivo sem títulos: o grupo é uma planta") };
});
var U = T.filter(function (ea) { return ea.planta; });
if (!U.length) M.push("nenhuma PLANTA de pavimento reconhecida no arquivo (" + T.length + " grupo(s) de paredes; títulos: " + T.map(function (ea) { return ea.titulo || "—"; }).join(", ") + ")");
U.forEach(function (ea, fa) { ea.nivel = F(J, K, ea.bbox); ea.nome = ea.titulo || ("Pavimento " + (fa + 1)); });
var V = U.slice().sort(function (ea, fa) { return (ea.nivel ? ea.nivel.cota : 0) - (fa.nivel ? fa.nivel.cota : 0); });
U.forEach(function (ea) {
var fa = L.alturas && L.alturas[ea.nome];
if (fa > 0) { ea.altura = fa; ea.alturaFonte = "projeto"; ea.alturaPorque = "altura informada: " + j(fa) + " m"; return; }
var ga = G(J, ea.bbox);
if (ga) { ea.altura = ga.v; ea.alturaFonte = "projeto"; ea.alturaPorque = "texto do projeto «" + ga.txt + "»"; return; }
var ha = V.indexOf(ea), ia = V[ha + 1];
if (ea.nivel && ia && ia.nivel && ia.nivel.cota - ea.nivel.cota >= 2.2 && ia.nivel.cota - ea.nivel.cota <= 6) {
ea.altura = g(ia.nivel.cota - ea.nivel.cota); ea.alturaFonte = "deduzido";
ea.alturaPorque = "diferença de níveis entre «" + ea.nome + "» (" + j(ea.nivel.cota) + ") e «" + ia.nome + "» (" + j(ia.nivel.cota) + "): altura PISO A PISO — desconte a laje se a alvenaria parar nela"; return;
}
ea.altura = L.peDireitoPadrao > 0 ? L.peDireitoPadrao : m; ea.alturaFonte = "deduzido";
ea.alturaPorque = "o projeto não diz o pé-direito: padrão " + j(ea.altura) + " m (DEDUZIDO — corrija se for outro)";
});
function W(ea) { var fa = K.camadas[ea]; return !!(fa && fa.classe === "parede"); }
var X = [], Y = [], Z = { portaSemVao: 0, insercoesForaDePlanta: 0 }, _ = [], $ = 0;
var aa = (J.inserts || []).map(function (ea) { return { ins: ea, c: d.deInsert(K, ea) }; });
U.forEach(function (ea) {
var fa = ea.bbox, ga = 0.5;
var ha = P.filter(function (Ca) { return A(fa, Ca.x1, Ca.y1, ga) && A(fa, Ca.x2, Ca.y2, ga); });
var ia = ea.segs.filter(function (Ca) { return !Ca.curva; });
var ja = c.filtrarFamilias(ia, {});
var ka = c.detectarParedes(ja.segmentos, { espMin: 0.06, espMax: 0.40 });
var la = ka.paredes.filter(function (Ca) { return Ca.ligada !== false; }).map(function (Ca) { return { x1: Ca.x1, y1: Ca.y1, x2: Ca.x2, y2: Ca.y2, comprimento: Ca.comprimento, espessura: Ca.espessura, layer: Ca.layer, confianca: Ca.confianca }; });
var ma = ka.paredes.length - la.length;
var na = aa.filter(function (Ca) { var Da = Ca.ins.cx != null ? Ca.ins.cx : Ca.ins.x, Ea = Ca.ins.cy != null ? Ca.ins.cy : Ca.ins.y; return A(fa, Da, Ea, ga); });
var oa = B(la, { segs: ha, insercoes: na });
var pa = D(la), qa = new C(fa, pa);
la.forEach(function (Ca) { qa.parede(Ca); });
for (var ra = 0; ra < qa.nx; ra++) { qa.encher(ra, -2); qa.encher((qa.ny - 1) * qa.nx + ra, -2); }
for (var sa = 0; sa < qa.ny; sa++) { qa.encher(sa * qa.nx, -2); qa.encher(sa * qa.nx + qa.nx - 1, -2); }
var ta = E(J, K, fa), ua = [];
ta.forEach(function (Ca) {
var Da = qa.livreProximo(Ca.x, Ca.y), Ea = "amb" + (++$);
var Fa = { id: Ea, nome: Ca.nome, pavimento: ea.nome, x: Ca.x, y: Ca.y, categoria: e && e.ambienteCat ? e.ambienteCat(Ca.nome) || "seco" : "seco", fonteRotulo: Ca.fonte, altura: ea.altura };
if (Da < 0) { Fa.pendente = "o rótulo caiu fora da grade da planta"; ua.push(Fa); return; }
var Ga = qa.g[Da];
if (Ga === -2) { Fa.pendente = "o contorno das paredes não fecha em volta do rótulo (vazou para fora): falta parede reconhecida ou há vão maior que " + j(q) + " m"; ua.push(Fa); return; }
if (Ga > 0) { var Ha = ua.filter(function (Ja) { return Ja.val === Ga; })[0]; if (Ha) { Ha.nome = Ha.nome + " / " + Ca.nome; Ha.porqueNome = "dois rótulos no mesmo recinto"; } return; }
Fa.val = ua.length + 1;
var Ia = qa.encher(Da, Fa.val);
Fa.areaPiso = h(Ia.n * r * r); Fa.perimetroPiso = g(qa.perimetro(Fa.val));
Fa.porque = "recinto reconstruído pelo contorno das paredes (grade de " + Math.round(r * 100) + " cm): " + j(Fa.areaPiso) + " m², perímetro " + j(Fa.perimetroPiso) + " m; rótulo: " + Ca.fonte;
ua.push(Fa);
});
if (L.recintosSemNome !== false) {
var va = 0;
for (var wa = 0; wa < qa.g.length; wa++) {
if (qa.g[wa] !== 0) continue;
var xa = ua.length + 1, ya = qa.encher(wa, xa), za = ya.n * r * r;
if (ya.borda || za < 2) { continue; }
va++;
ua.push({ id: "amb" + (++$), nome: "Ambiente sem nome " + va, pavimento: ea.nome, x: null, y: null, categoria: "seco", altura: ea.altura, val: xa, semNome: true,
areaPiso: h(za), perimetroPiso: g(qa.perimetro(xa)),
porque: "recinto fechado pelas paredes SEM rótulo de ambiente no desenho: " + j(za) + " m² (nome e uso DEDUZIDOS como seco — confira)" });
}
}
ua.forEach(function (Ca) {
var Da = { id: Ca.id, nome: Ca.nome, categoria: Ca.categoria, pavimento: Ca.pavimento, altura: Ca.altura, fonte: Ca.pendente ? "pendente" : "estimado", semNome: !!Ca.semNome, porque: Ca.pendente || Ca.porque, x: Ca.x, y: Ca.y };
if (!Ca.pendente) { Da.areaPiso = Ca.areaPiso; Da.perimetroPiso = Ca.perimetroPiso; }
else Da.pendente = Ca.pendente;
if (Ca.val) Da._val = Ca.val;
Y.push(Da);
});
function Aa(Ca, Da) {
var Ea = qa.cel(Ca, Da); if (Ea < 0) return null; var Fa = qa.g[Ea];
if (Fa === -2) return "ext"; if (Fa <= 0) return null;
for (var Ga = 0; Ga < ua.length; Ga++) if (ua[Ga].val === Fa) return ua[Ga]; return null;
}
la.forEach(function (Ca) {
var Da = "par" + (++$), Ea = Ca.x2 - Ca.x1, Fa = Ca.y2 - Ca.y1, Ga = Math.sqrt(Ea * Ea + Fa * Fa), Ha = -Fa / Ga, Ia = Ea / Ga, Ja = Ca.espessura / 2 + 0.12;
var Ka = [], La = false, Ma = [];
[0.25, 0.5, 0.75].forEach(function (Qa) {
var Ra = Ca.x1 + Ea * Qa, Sa = Ca.y1 + Fa * Qa;
[1, -1].forEach(function (Ta) { var Ua = Aa(Ra + Ha * Ja * Ta, Sa + Ia * Ja * Ta); if (Ua === "ext") La = true; else if (Ua && Ma.indexOf(Ua) < 0) Ma.push(Ua); });
});
var Na = (Ca.vaos || []).filter(function (Qa) { return Qa.tipo !== "passagem"; }).map(function (Qa) { var Ra = Qa.tipo === "porta" ? n : o; return { area: h(Qa.largura * Ra), largura: h(Qa.largura), classe: Qa.tipo === "porta" ? "IFCDOOR" : "IFCWINDOW", altura: Ra }; });
var Oa = (Ca.vaos || []).filter(function (Qa) { return Qa.tipo === "passagem"; });
var Pa = Ca.comprimento - Oa.reduce(function (Qa, Ra) { return Qa + Ra.largura; }, 0);
X.push({
id: Da, classe: "DXF-PAREDE", nome: "Parede " + Math.round(Ca.espessura * 100) + " cm", tipoNome: "", papel: "parede-alvenaria", disciplina: "arquitetura", sub: "", regra: "pares paralelos na camada «" + Ca.layer + "»",
qto: { comprimento: h(Pa), largura: h(Ca.espessura), altura: ea.altura }, qtoFonte: { comprimento: W(Ca.layer) ? "dxf" : "estimado", largura: W(Ca.layer) ? "dxf" : "estimado", altura: ea.alturaFonte === "projeto" ? "dxf" : "estimado" },
vaos: Na, ambientes: Ma.map(function (Qa) { return Qa.id; }), ambientesCat: Ma.map(function (Qa) { return Qa.categoria; }), externo: La ? true : (Ma.length >= 2 ? false : null),
camadas: [], materiais: [], psets: {}, pavimento: ea.nome, geo: { x1: Ca.x1, y1: Ca.y1, x2: Ca.x2, y2: Ca.y2 },
porque: (W(Ca.layer) ? "" : "DEDUZIDA (a camada «" + Ca.layer + "» não é de alvenaria pelo nome; pode ser mobiliário/escada — confira) · ") + "parede: duas faces paralelas a " + Math.round(Ca.espessura * 100) + " cm na camada «" + Ca.layer + "», " + j(Pa) + " m" + (Oa.length ? " (descontadas " + Oa.length + " passagem(ns) livre(s))" : "") + "; altura " + j(ea.altura) + " m — " + ea.alturaPorque + (Na.length ? "; " + Na.length + " vão(s) dentro" : "")
});
(Ca.vaos || []).forEach(function (Qa) {
if (Qa.tipo === "passagem") return;
var Ra = (Qa.x1 + Qa.x2) / 2, Sa = (Qa.y1 + Qa.y2) / 2, Ta = [];
[1, -1].forEach(function (Ya) { var Za = Aa(Ra + Qa.nx * Ja * Ya, Sa + Qa.ny * Ja * Ya); if (Za && Za !== "ext" && Ta.indexOf(Za) < 0) Ta.push(Za); });
var Ua = [1, -1].some(function (Ya) { return Aa(Ra + Qa.nx * Ja * Ya, Sa + Qa.ny * Ja * Ya) === "ext"; });
var Va = null, Wa = 2;
na.forEach(function (Ya) { if (Ya.c.classe === Qa.tipo && Ya.c.sub === "etiqueta") { var Za = Math.sqrt(Math.pow(Ya.ins.x - Ra, 2) + Math.pow(Ya.ins.y - Sa, 2)); if (Za < Wa) { Wa = Za; Va = Ya; } } });
var Xa = Va ? (Va.ins.atribs[Object.keys(Va.ins.atribs)[0]] || "") : "";
X.push({
id: (Qa.tipo === "porta" ? "por" : "jan") + (++$), classe: Qa.tipo === "porta" ? "IFCDOOR" : "IFCWINDOW", nome: (Qa.tipo === "porta" ? "Porta " : "Janela ") + Math.round(Qa.largura * 100) + (Xa ? " (" + Xa + ")" : ""), tipoNome: Xa, papel: Qa.tipo, disciplina: "arquitetura", sub: "",
qto: { largura: h(Qa.largura), altura: Qa.tipo === "porta" ? n : o }, qtoFonte: { largura: "dxf", altura: "estimado" },
ambientes: Ta.map(function (Ya) { return Ya.id; }), ambientesCat: Ta.map(function (Ya) { return Ya.categoria; }).concat(Ua ? ["externo"] : []), externo: Ua,
camadas: [], materiais: [], psets: {}, pavimento: ea.nome, hospedeiro: Da, geo: { x1: Qa.x1, y1: Qa.y1, x2: Qa.x2, y2: Qa.y2 },
porque: Qa.tipo + ": vão de " + j(Qa.largura) + " m entre dois trechos de parede (" + Qa.porque + "); altura " + j(Qa.tipo === "porta" ? n : o) + " m PADRÃO (deduzida)" + (Xa ? "; etiqueta «" + Xa + "»" : "")
});
});
});
var Ba = {};
na.forEach(function (Ca) {
var Da = Ca.c, Ea = Da.sub || "", Fa = "";
if (Da.classe === "louca" || Da.classe === "metal") Fa = Ea ? "louca" : "";
else if (Da.classe === "eletrica" && /^(tomada|interruptor|luminaria|quadro)$/.test(Ea)) Fa = Ea === "quadro" ? "quadro-eletrico" : Ea;
else if (Da.classe === "porta" && Ea !== "etiqueta" && !Ca.usado) { Z.portaSemVao++; return; }
if (!Fa) return;
var Ga = Ca.ins.cx != null ? Ca.ins.cx : Ca.ins.x, Ha = Ca.ins.cy != null ? Ca.ins.cy : Ca.ins.y;
var Ia = Fa + Ea + "|" + Math.round(Ga * 20) + "|" + Math.round(Ha * 20); if (Ba[Ia]) return; Ba[Ia] = 1;
var Ja = Aa(Ga, Ha), Ka = Ja && Ja !== "ext" ? Ja : null;
X.push({
id: "ins" + (++$), classe: "DXF-BLOCO", nome: Ca.ins.nome, tipoNome: Ca.ins.nome, papel: Fa, disciplina: Fa === "louca" ? "hidro" : "eletrica", sub: Fa === "tomada" ? "10A" : Ea,
qto: {}, qtoFonte: {}, ambientes: Ka ? [Ka.id] : [], ambientesCat: Ka ? [Ka.categoria] : [], externo: Ja === "ext" ? true : null,
camadas: [], materiais: [], psets: {}, pavimento: ea.nome, geo: { x: Ga, y: Ha, rot: Ca.ins.rot, w: Ca.ins.w, h: Ca.ins.h, bloco: Ca.ins.nome, layer: Ca.ins.layer },
porque: (Fa === "louca" ? (Da.classe === "metal" ? "metal" : "louça") + " (" + Ea + ")" : Fa) + ": " + Da.regra + (Ka ? "; no ambiente «" + Ka.nome + "»" : "")
});
});
_.push({ vista: ea.id, nome: ea.nome, titulo: ea.titulo, escala: ea.escala, altura: ea.altura, alturaFonte: ea.alturaFonte, alturaPorque: ea.alturaPorque, bbox: fa, nivel: ea.nivel, paredes: la.map(function (Ca) { return { x1: Ca.x1, y1: Ca.y1, x2: Ca.x2, y2: Ca.y2, espessura: Ca.espessura }; }), vaos: oa, pilaresProvaveis: ma, escadaDescartada: ja.removidos || 0, stats: ka.stats });
});
Z.insercoesForaDePlanta = aa.filter(function (ea) { return (ea.c.classe === "louca" || ea.c.classe === "metal") && !U.some(function (fa) { return A(fa.bbox, ea.ins.x, ea.ins.y, 0.5); }); }).length;
if (Z.insercoesForaDePlanta) M.push(Z.insercoesForaDePlanta + " louça(s)/metal(is) fora das plantas de pavimento (cortes, detalhes, fachadas): não contados");
if (Z.portaSemVao) M.push(Z.portaSemVao + " bloco(s) de porta sem vão de parede reconhecido: não contados como porta (confira)");
var ba = 0, ca = 0; X.forEach(function (ea) { if (ea.papel === "parede-alvenaria") { ba += ea.qto.comprimento; if (ea.qtoFonte.comprimento === "dxf") ca += ea.qto.comprimento; } });
if (ba > 0 && ca < 0.2 * ba) M.push("só " + Math.round(ca) + " de " + Math.round(ba) + " m de parede vieram de camada de ALVENARIA; o resto saiu de pares paralelos em camadas sem nome (mobiliário, escada, bancada podem ter entrado): paredes DEDUZIDAS, confira — o arquivo pode não ter as paredes desenhadas");
if (U.length && !ba) M.push("nenhuma parede reconhecida nas plantas: o arquivo não traz as paredes como linhas (referência externa não vinculada?)");
var da = Y.filter(function (ea) { return ea.pendente; }).length;
if (da) M.push(da + " ambiente(s) com recinto pendente (contorno não fecha)");
Y.forEach(function (ea) { delete ea._val; });
return {
ok: true, fonte: "dxf", elementos: X, espacos: Y,
modelo: { pavimentos: U.map(function (ea) { return { nome: ea.nome, cota: ea.nivel ? ea.nivel.cota : null, altura: ea.altura, alturaFonte: ea.alturaFonte }; }) },
vistas: T.map(function (ea) { return { id: ea.id, titulo: ea.titulo, escala: ea.escala, planta: ea.planta, nSegs: ea.nSegs, bbox: ea.bbox, porque: ea.porque }; }),
plantas: _, escala: N, avisos: M, naoUsados: Z,
naoReconhecidos: K.naoReconhecidos, classificacao: K.resumo,
cobertura: { fonte: "dxf", elementos: X.length, ambientes: Y.length }
};
}
var I = { ler: H, conferirEscala: w, _agrupar: y, _vaos: B, PE_DIREITO_PADRAO: m };
a.ProjLer = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : globalThis);
