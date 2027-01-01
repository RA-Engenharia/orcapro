/*RA:786b783cffd5df5da166815c4241d2e9:cffb1379c6b8fd702d4b0dd45d0c2eae*/
(function (a) {
"use strict";
function b(t, u) { var v = Number(t); return isFinite(v) ? v : u; }
function c(t) { return Math.round(t * 10000) / 10000; }
function d() {
if (a.BimInst) return a.BimInst;
if (typeof require === "function") { try { return require("./biminst.js"); } catch (t) {} }
return null;
}
function e() {
if (a.BimVolume) return a.BimVolume;
if (typeof require === "function") { try { return require("./bimvolume.js"); } catch (t) {} }
return null;
}
function f() {
if (a.BimParam) return a.BimParam;
if (typeof require === "function") { try { return require("./bimparam.js"); } catch (t) {} }
return null;
}
function g() {
if (a.BimAmbiente) return a.BimAmbiente;
if (typeof require === "function") { try { return require("./bimambiente.js"); } catch (t) {} }
return null;
}
function h() {
if (a.BimEstrut) return a.BimEstrut;
if (typeof require === "function") { try { return require("./bimestrut.js"); } catch (t) {} }
return null;
}
function i() {
if (a.BimCurva) return a.BimCurva;
if (typeof require === "function") { try { return require("./bimcurva.js"); } catch (t) {} }
return null;
}
function j(t) {
if (!t || !t.opcoes || !Array.isArray(t.opcoes.conjuntos) || !t.opcoes.conjuntos.length) return null;
if (a.BimOpcoes) return a.BimOpcoes;
if (typeof require === "function") { try { return require("./bimopcoes.js"); } catch (u) {} }
return null;
}
function k() {
if (a.BimForro) return a.BimForro;
if (typeof require === "function") { try { return require("./bimforro.js"); } catch (t) {} }
return null;
}
function l(t) {
var u = t === "f" ? "BimFundacao" : "BimTelhado", v = t === "f" ? "./bimfundacao.js" : "./bimtelhado.js";
if (a[u]) return a[u];
if (typeof require === "function") { try { return require(v); } catch (w) {} }
return null;
}
var m = { telhado: "t", borda: "t", fundacao: "f" };
var n = { generico: "IFCBUILDINGELEMENTPROXY", parede: "IFCWALL", laje: "IFCSLAB", pilar: "IFCCOLUMN", viga: "IFCBEAM", cobertura: "IFCROOF" };
var o = { generico: "Genérico", parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", cobertura: "Cobertura" };
var p = {};
function q(t) { return [b(t.comprimento, 0), b(t.altura, 0), b(t.espessura, 0)].join("|"); }
function r(t, u) {
if (!t) return null;
var v = t._nichos;
if (!v && t.id != null) { var w = p[String(t.id)]; if (w && w.geo === q(t)) v = w.z; }
return v && Math.abs(b(u, 0) - v.av) < 1e-9 ? v : null;
}
var s = {
nichoDe: r,
parede: function (t, u, v, w, x) {
var y = u.x - t.x, z = u.z - t.z;
var A = Math.sqrt(y * y + z * z);
if (!(A > 0.01)) return null;
if (!(A <= 1e4) || !isFinite(t.x + t.z + u.x + u.z)) return null;
v = b(v, 0.15); w = b(w, 2.8); x = b(x, 0);
if (!(v > 0) || !(w > 0)) return null;
return {
tipo: "parede", ifc: "IFCWALL",
cx: c((t.x + u.x) / 2), cy: c(x + w / 2), cz: c((t.z + u.z) / 2),
comprimento: c(A), altura: c(w), espessura: c(v),
rotY: c(Math.atan2(-z, y)),
area: c(A * w),
volume: c(A * w * v)
};
},
paredeCurva: function (t, u, v, w, x, y) {
var z = i(); return z ? z.parede(t, u, v, w, x, y) : null;
},
laje: function (t, u, v, w) {
var x = Math.abs(u.x - t.x), y = Math.abs(u.z - t.z);
if (!(x > 0.05) || !(y > 0.05)) return null;
v = b(v, 0.10); w = b(w, 0);
if (!(v > 0)) return null;
return {
tipo: "laje", ifc: "IFCSLAB",
cx: c((t.x + u.x) / 2), cy: c(w - v / 2), cz: c((t.z + u.z) / 2),
comprimento: c(x), altura: c(v), espessura: c(y),
rotY: 0,
area: c(x * y),
volume: c(x * y * v)
};
},
pilar: function (t, u, v, w) {
if (!t || !isFinite(Number(t.x)) || !isFinite(Number(t.z))) return null;
u = b(u, 0.20); v = b(v, 2.8); w = b(w, 0);
if (!(u > 0.02) || !(v > 0)) return null;
return {
tipo: "pilar", ifc: "IFCCOLUMN",
cx: c(t.x), cy: c(w + v / 2), cz: c(t.z),
comprimento: c(u), altura: c(v), espessura: c(u),
rotY: 0,
area: c(u * u),
volume: c(u * u * v),
comprimentoPilar: c(v)
};
},
eixoDaCaixa: function (t) {
var u = Math.cos(t.rotY), v = Math.sin(t.rotY), w = t.comprimento / 2;
return [
{ x: c(t.cx - w * u), z: c(t.cz + w * v) },
{ x: c(t.cx + w * u), z: c(t.cz - w * v) }
];
},
viga: function (t, u, v, w, x) {
var y = u.x - t.x, z = u.z - t.z;
var A = Math.sqrt(y * y + z * z);
if (!(A > 0.05)) return null;
v = b(v, 0.14); w = b(w, 0.40); x = b(x, 2.8);
if (!(v > 0.02) || !(w > 0.02)) return null;
return {
tipo: "viga", ifc: "IFCBEAM",
cx: c((t.x + u.x) / 2), cy: c(x - w / 2), cz: c((t.z + u.z) / 2),
comprimento: c(A), altura: c(w), espessura: c(v),
rotY: c(Math.atan2(-z, y)),
area: c(A * (2 * w + v)),
volume: c(A * w * v),
comprimentoViga: c(A)
};
},
cobertura: function (t, u, v) {
v = v || {};
var w = Math.min(t.x, u.x), x = Math.max(t.x, u.x), y = Math.min(t.z, u.z), z = Math.max(t.z, u.z);
var A = x - w, B = z - y;
if (!(A > 0.3) || !(B > 0.3)) return null;
var C = v.aguas === 1 ? 1 : 2, D = b(v.inclinacao, 30) / 100, E = Math.max(0, b(v.beiral, 0.5)), F = b(v.espessura, 0.08), G = b(v.base, 2.8);
if (!(D > 0) || D > 3 || !(F > 0)) return null;
var H = v.cumeeira === "x" || v.cumeeira === "z" ? v.cumeeira : (A >= B ? "x" : "z");
var I = H === "x" ? A : B, J = H === "x" ? B : A, K = H === "x" ? 0 : Math.PI / 2;
var L = (w + x) / 2, M = (y + z) / 2, N = Math.atan(D), O = [];
function P(U, V, W, X) {
var Y = W / Math.cos(N);
O.push({ cx: c(L + U * Math.sin(K)), cy: c(V), cz: c(M + U * Math.cos(K)),
comprimento: c(I + 2 * E), largura: c(Y), espessura: c(F), rotY: c(K), rotX: c(X * N), area: c((I + 2 * E) * Y) });
}
var Q;
if (C === 2) {
var R = J / 2 + E; Q = G + (J / 2) * D;
P(+R / 2, Q - (R / 2) * D, R, +1);
P(-R / 2, Q - (R / 2) * D, R, -1);
} else {
var S = J + 2 * E; Q = G + J * D;
P(0, G + (J / 2) * D, S, +1);
}
var T = 0; O.forEach(function (U) { T += U.area; });
return { tipo: "cobertura", ifc: "IFCROOF", aguas: C, inclinacao: c(D * 100), beiral: c(E), espessura: c(F), base: c(G),
eixo: H, x0: c(w), x1: c(x), z0: c(y), z1: c(z), cumeeira: c(Q), planos: O,
area: c(T), areaProjecao: c((A + 2 * E) * (B + 2 * E)), volume: c(T * F), comprimentoCumeeira: c(C === 2 ? I + 2 * E : 0) };
},
posicaoHospedada: function (t, u) {
var v = t && t.arco ? i() : null; if (v) { var w = v.posicaoHospedada(t, u); if (w) return w; }
var x = Math.cos(t.rotY), y = Math.sin(t.rotY);
return { x: c(t.cx + u * x), y: c(t.cy - t.altura / 2), z: c(t.cz - u * y), rotY: t.rotY };
},
tNaParede: function (t, u) {
var v = t && t.arco ? i() : null; if (v) return v.tNaParede(t, u);
var w = Math.cos(t.rotY), x = Math.sin(t.rotY);
return c((u.x - t.cx) * w - (u.z - t.cz) * x);
},
vaosNaParede: function (t, u) {
var v = t && t.arco ? i() : null; if (v) return v.vaosNaParede(t, u);
var w = t.comprimento, x = t.altura, y = w / 2, z = [], A = [];
(u || []).map(function (J) {
var K = { id: J.id, x0: Math.max(-y, J.t - J.largura / 2), x1: Math.min(y, J.t + J.largura / 2),
y0: Math.max(0, b(J.peitoril, 0)), y1: Math.min(x, b(J.peitoril, 0) + J.altura) };
if (J.prof != null) K.prof = J.prof;
return K;
}).filter(function (J) { return J.x1 - J.x0 > 0.01 && J.y1 - J.y0 > 0.01; })
.sort(function (J, K) { return J.x0 - K.x0; })
.forEach(function (J) {
var K = z[z.length - 1];
if (K && J.x0 < K.x1 - 1e-6) { A.push(J.id); return; }
z.push(J);
});
var B = [], C = -y, D = 0, E = [], F = 0, G = 0, H = b(t.espessura, 0);
z.forEach(function (J) {
if (J.x0 - C > 1e-6) B.push({ x0: c(C), x1: c(J.x0), y0: 0, y1: c(x) });
if (J.y0 > 1e-6) B.push({ x0: c(J.x0), x1: c(J.x1), y0: 0, y1: c(J.y0) });
if (x - J.y1 > 1e-6) B.push({ x0: c(J.x0), x1: c(J.x1), y0: c(J.y1), y1: c(x) });
var K = (J.x1 - J.x0) * (J.y1 - J.y0);
if (J.prof != null && H > 0 && J.prof > 0 && H - J.prof >= s.FUNDO_MIN_NICHO - 1e-9) {
var L = J.prof, M = K * L / H, N = 2 * (J.y1 - J.y0) + (J.y1 < x - 1e-6 ? J.x1 - J.x0 : 0) + (J.y0 > 1e-6 ? J.x1 - J.x0 : 0);
J.nicho = { prof: c(L), fundo: c(H - L), face: t.inverterFaces ? "fora" : "dentro" };
E.push({ id: J.id, x0: J.x0, x1: J.x1, y0: J.y0, y1: J.y1, prof: J.nicho.prof, fundo: J.nicho.fundo, face: J.nicho.face, area: c(K), perimetro: c(N) });
F += M; G += N * L; D += M;
} else D += K;
delete J.prof;
C = J.x1;
});
if (y - C > 1e-6) B.push({ x0: c(C), x1: c(y), y0: 0, y1: c(x) });
var I = { pedacos: B, areaVaos: c(D), areaLiquida: c(w * x - D), conflitos: A, aceitos: z };
if (E.length) {
I.nichos = E;
I.nichoEq = c(F);
I.nichoFaces = { eq: F, lat: G, aberta: F + G, fechada: F, faceAberta: E[0].face, av: I.areaVaos, passantes: D - F };
}
return I;
},
FUNDO_MIN_NICHO: 0.005,
_ext: [],
estender: function (t) {
if (!t || !t.nome) return false;
s._ext = s._ext.filter(function (u) { return u.nome !== t.nome; }).concat([t]);
return true;
},
_fonteNiveis: null,
fonteNiveis: function (t) { s._fonteNiveis = typeof t === "function" ? t : null; return true; },
niveisAtuais: function () {
if (!s._fonteNiveis) return null;
try { var t = s._fonteNiveis(); return Array.isArray(t) ? t : null; } catch (u) { return null; }
},
aplicar: function (t, u) {
t = s.achatar(t);
var v = u && Array.isArray(u.niveis) ? u.niveis : s.niveisAtuais();
var w = {}, x = [], y = {}, z = [], A = {}, B = 0;
var C = {}, D = [], E = {}, F = [], G = {}, H = [];
var I = {}, J = [], K = a.BimArq || null;
var L = { caixas: w, ordem: x, fams: C, ordemF: D, cobs: E, ordemC: F, anot: y, ordemA: z, vols: G, ordemV: H, eixos: I, ordemE: J, ext: {}, niveis: v, _ops: t };
var M = d(), N = M ? M.novoEstado() : null;
var O = g();
(t || []).forEach(function ($) {
if (!$ || !$.op) { B++; return; }
if (($.op === "mover" || $.op === "apagar") && $.id != null && [w, C, E, I].some(function (va) { return va[$.id] && va[$.id].fixo; })) { B++; return; }
if (K && K.OPS_UNIAO && K.OPS_UNIAO.indexOf($.op) >= 0) { if (!K.aplicarOpUniao($, L)) B++; return; }
if ($.op === "eixo" && $.id != null && $.eixo) {
I[$.id] = { id: $.id, x0: b($.eixo.x0, 0), z0: b($.eixo.z0, 0), x1: b($.eixo.x1, 0), z1: b($.eixo.z1, 0), nome: String($.eixo.nome || "?").slice(0, 12) };
if (J.indexOf($.id) < 0) J.push($.id);
return;
}
if ($.op === "renomear" && I[$.id]) { I[$.id].nome = String($.nome || "").trim().slice(0, 12) || I[$.id].nome; return; }
if ($.op === "mover" && I[$.id]) {
var aa = I[$.id], ba = b($.cx, 0) - (aa.x0 + aa.x1) / 2, ca = b($.cz, 0) - (aa.z0 + aa.z1) / 2;
var da = h(); if (da) da.eixoMoveu(aa, ba, ca, w, x);
aa.x0 = c(aa.x0 + ba); aa.x1 = c(aa.x1 + ba); aa.z0 = c(aa.z0 + ca); aa.z1 = c(aa.z1 + ca); return;
}
if ($.op === "apagar" && I[$.id]) { delete I[$.id]; J.splice(J.indexOf($.id), 1); return; }
if ($.op === "furo" && w[$.id] && w[$.id].contorno && Array.isArray($.furo)) {
(w[$.id].furos = w[$.id].furos || []).push({ pts: JSON.parse(JSON.stringify($.furo)) }); return;
}
if ($.op === "ajustar" && w[$.id] && $.campos) { if (K) K.ajustar(w[$.id], $.campos); return; }
if ($.op === "ajustar" && E[$.id] && $.campos && $.campos.restricoes) { if (K) K.ajustar(E[$.id], { restricoes: $.campos.restricoes }); return; }
if ($.op === "criar" && $.caixa && $.id != null) {
w[$.id] = JSON.parse(JSON.stringify($.caixa));
w[$.id].id = $.id;
if (x.indexOf($.id) < 0) x.push($.id);
} else if ($.op === "familia" && $.id != null && $.famId) {
C[$.id] = { id: $.id, famId: String($.famId), tipoId: $.tipoId != null ? String($.tipoId) : "",
x: b($.x, 0), y: b($.y, 0), z: b($.z, 0), rotY: b($.rotY, 0),
inst: JSON.parse(JSON.stringify($.inst || {})), host: $.host && $.host.id != null ? { id: $.host.id, t: b($.host.t, 0) } : null };
if ($.nivelId != null && $.nivelId !== "") C[$.id].nivelId = String($.nivelId).slice(0, 80);
if ($.segue && $.segue.id != null) C[$.id].segue = { id: String($.segue.id), ponta: $.segue.ponta === "fim" ? "fim" : "ini", u: b($.segue.u, 0), k: b($.segue.k, 0) };
if (D.indexOf($.id) < 0) D.push($.id);
} else if ($.op === "instancia" && C[$.id]) {
if ($.famId != null && String($.famId) !== C[$.id].famId) {
C[$.id].famId = String($.famId); C[$.id].inst = {}; delete C[$.id].tipoNomeado;
if ($.x != null) C[$.id].x = b($.x, C[$.id].x);
if ($.z != null) C[$.id].z = b($.z, C[$.id].z);
}
if ($.tipoId != null) { if (String($.tipoId) !== C[$.id].tipoId) delete C[$.id].tipoNomeado; C[$.id].tipoId = String($.tipoId); }
if ($.inst) Object.keys($.inst).forEach(function (va) { C[$.id].inst[va] = $.inst[va]; });
if ($.rotY != null) C[$.id].rotY = b($.rotY, C[$.id].rotY);
if ($.y != null) C[$.id].y = b($.y, C[$.id].y);
if ($.nivelId !== undefined) { if ($.nivelId === null || $.nivelId === "") delete C[$.id].nivelId; else C[$.id].nivelId = String($.nivelId).slice(0, 80); }
} else if ($.op === "volume" && $.id != null && $.volume && $.volume.receita) {
var ea = $.volume, fa = n[ea.categoria] ? ea.categoria : "generico";
G[$.id] = { id: $.id, tipo: "volume", categoria: fa, ifc: n[fa], material: String(ea.material || "Concreto").slice(0, 60),
nome: String(ea.nome || "").slice(0, 80), receita: JSON.parse(JSON.stringify(ea.receita)) };
if (ea.recortavel === true) G[$.id].recortavel = true;
if (H.indexOf($.id) < 0) H.push($.id);
} else if ($.op === "volBool" && G[$.id] && G[$.ferramenta] && $.ferramenta !== $.id && ($.tipo === "uniao" || $.tipo === "subtracao" || $.tipo === "intersecao")) {
G[$.id].receita = { forma: "bool", tipo: $.tipo, a: G[$.id].receita, b: G[$.ferramenta].receita };
delete G[$.ferramenta]; H.splice(H.indexOf($.ferramenta), 1);
} else if ($.op === "volEmpurrar" && G[$.id]) {
G[$.id].receita = { forma: "empurrar", base: G[$.id].receita, ponto: $.ponto, normal: $.normal, dist: b($.dist, 0) };
} else if ($.op === "volProps" && G[$.id]) {
if ($.categoria && n[$.categoria]) { G[$.id].categoria = $.categoria; G[$.id].ifc = n[$.categoria]; }
if ($.material != null) G[$.id].material = String($.material).slice(0, 60);
if ($.nome != null) G[$.id].nome = String($.nome).slice(0, 80);
} else if ($.op === "mover" && G[$.id]) {
var ga = b($.dx, 0), ha = b($.dz, 0);
if (ga || ha) G[$.id].receita = { forma: "mover", base: G[$.id].receita, dx: c(ga), dy: 0, dz: c(ha) };
} else if ($.op === "apagar" && G[$.id]) {
delete G[$.id]; H.splice(H.indexOf($.id), 1);
} else if ($.op === "orcar" && $.id != null && (w[$.id] || E[$.id] || C[$.id] || G[$.id])) {
(w[$.id] || E[$.id] || C[$.id] || G[$.id]).servicos = s.limparServicos($.servicos);
} else if ($.op === "cobertura" && $.id != null && $.cobertura) {
E[$.id] = JSON.parse(JSON.stringify($.cobertura)); E[$.id].id = $.id;
if (F.indexOf($.id) < 0) F.push($.id);
} else if ($.op === "mover" && w[$.id]) {
var ia = w[$.id], ja = ia.cx, ka = ia.cz;
if (ia.ima) delete ia.ima;
w[$.id].cx = c(b($.cx, w[$.id].cx));
w[$.id].cz = c(b($.cz, w[$.id].cz));
if (ia.b2 && K) K.transladar(ia, ia.cx - ja, ia.cz - ka);
} else if ($.op === "mover" && C[$.id]) {
var la = C[$.id];
var ma = la.host && $.host && $.host.id != null && w[$.host.id] && w[$.host.id].tipo === "parede" && isFinite(Number($.host.t)) ? $.host : null;
if (ma) la.host = { id: ma.id, t: Math.round(Number(ma.t) * 1e6) / 1e6 };
else if (la.host && w[la.host.id]) la.host.t = s.tNaParede(w[la.host.id], { x: b($.cx, 0), z: b($.cz, 0) });
else { delete la.segue; la.x = c(b($.cx, la.x)); la.z = c(b($.cz, la.z)); }
} else if ($.op === "mover" && E[$.id]) {
var na = E[$.id], oa = (na.x0 + na.x1) / 2, pa = (na.z0 + na.z1) / 2, qa = b($.cx, oa) - oa, ra = b($.cz, pa) - pa;
na.x0 = c(na.x0 + qa); na.x1 = c(na.x1 + qa); na.z0 = c(na.z0 + ra); na.z1 = c(na.z1 + ra);
(na.planos || []).forEach(function (va) { va.cx = c(va.cx + qa); va.cz = c(va.cz + ra); });
} else if ($.op === "apagar" && w[$.id]) {
delete w[$.id];
x.splice(x.indexOf($.id), 1);
} else if ($.op === "apagar" && C[$.id]) {
delete C[$.id]; D.splice(D.indexOf($.id), 1);
} else if ($.op === "apagar" && E[$.id]) {
delete E[$.id]; F.splice(F.indexOf($.id), 1);
} else if ($.op === "apagarIfc" && $.uid) {
A[$.uid] = { uid: $.uid, arq: $.arq != null ? $.arq : null, eid: $.eid != null ? $.eid : null };
} else if ($.op === "anotar" && $.id != null && $.texto) {
y[$.id] = { id: $.id, x: b($.x, 0), y: b($.y, 0), z: b($.z, 0),
texto: String($.texto).slice(0, 200) };
if (z.indexOf($.id) < 0) z.push($.id);
} else if ($.op === "desanotar" && y[$.id]) {
delete y[$.id];
z.splice(z.indexOf($.id), 1);
} else if ($.op === "forro" || (L.forros && L.forros[$.id] && ($.op === "mover" || $.op === "apagar" || $.op === "orcar"))) {
var sa = k(); if (!sa || !sa.aplicarOp($, L)) B++;
} else if (m[$.op] || (L.p3 && L.p3[$.id] && ($.op === "mover" || $.op === "apagar" || $.op === "orcar"))) {
var ta = l(m[$.op] || (L.p3[$.id] === "fundacao" ? "f" : "t")); if (!ta || !ta.aplicarOp($, L)) B++;
} else if (O && (O.ehOp($.op) || $.op === "mover" || $.op === "apagar") && O.aplicarOp($, L)) {
} else if (s.opAmbiente($.op)) {
B++;
} else if ($.op === "ajustarTipo" || $.op === "marcar") {
var ua = f(); if (ua && !ua.aplicarOp($, L)) B++;
} else if (N && M.aplicarOp(N, $)) {
} else if (!s._ext.some(function (va) { try { return !!(va.aplicar && va.aplicar($, L)); } catch (wa) { return false; } })) {
B++;
}
});
s._ext.forEach(function ($) { try { if ($.antesNiveis) $.antesNiveis(L, v); } catch (aa) {} });
var P = (K && K.resolverNiveis) ? K.resolverNiveis({ caixas: x.map(function ($) { return w[$]; }), coberturas: F.map(function ($) { return E[$]; }) }, v) : null;
var Q = 0, R = [];
D.forEach(function ($) {
var aa = C[$];
if (aa.host) {
var ba = w[aa.host.id];
if (!ba || ba.tipo !== "parede") { Q++; return; }
var ca = s.posicaoHospedada(ba, aa.host.t);
aa.x = ca.x; aa.y = ca.y; aa.z = ca.z; aa.rotY = ca.rotY;
aa.inst.Espessura_parede = ba.espessura;
if (ba.arco) aa.inst.Parede_curva = 1;
}
R.push(aa);
});
var S = {
caixas: x.map(function ($) { return w[$]; }),
familias: R, orfas: Q,
coberturas: F.map(function ($) { return E[$]; }),
volumes: H.map(function ($) { return G[$]; }),
eixos: J.map(function ($) { return I[$]; }),
anotacoes: z.map(function ($) { return y[$]; }),
removidosIfc: Object.keys(A),
removidosIfcInfo: Object.keys(A).map(function ($) { return A[$]; }),
instalacoes: N ? M.fechar(N) : { trechos: [], pecas: [] },
invalidas: B
};
if (P && (P.n || P.avisos)) { S.restricoes = P; S.niveisAssinatura = K.assinaturaNiveis(v); }
var T = L.param ? f() : null; if (T) T.antesDerivar(L, S);
if (L.telhados || L.bordas) { var U = l("t"); if (U) U.fim(L, S, v); }
if (L.forros) { var V = k(); if (V && V.vincular) V.vincular(L, S); }
var W = a.BimContorno || null; if (!W && typeof require === "function") { try { W = require("./bimcontorno.js"); } catch ($) {} } if (W && W.lajesAntes) W.lajesAntes(S);
var X = a.BimIma || null; if (!X && typeof require === "function") { try { X = require("./bimima.js"); } catch ($) {} } if (X && X.antes) X.antes(S);
if (L.fundacoes) { var Y = l("f"); if (Y) Y.fim(L, S, v); }
if (K && K.derivar) K.derivar(S);
if (W && W.lajesDepois) W.lajesDepois(S);
if (X && X.depois) X.depois(S);
if (L.forros) { var Z = k(); if (Z) Z.fim(L, S, v); }
if (O && L.amb) O.fim(L, S, v);
if (S.forros && S.ambientes) { var _ = k(); if (_ && _.ligarAmbientes) _.ligarAmbientes(S); }
s._ext.forEach(function ($) { try { if ($.fim) $.fim(L, S, v); } catch (aa) {} });
return S;
},
vaosDasParedes: function (t, u) {
var v = {}, w = {};
if (typeof u !== "function") return w;
var x = j(t), y = x && x.escolhaAtual ? x.escolhaAtual(t) : null;
((t && t.familias) || []).forEach(function (z) {
if (!z.host) return;
if (x && z.opcaoProjeto && !x.visivel(z, t, y)) return;
var A = u(z.famId, z.tipoId, z.inst);
if (!A || !A.abertura) return;
(v[z.host.id] = v[z.host.id] || []).push({ id: z.id, t: z.host.t + (Number(A.abertura.deslocX) || 0), largura: A.abertura.largura, altura: A.abertura.altura, peitoril: A.abertura.peitoril, prof: A.abertura.profundidade });
});
((t && t.caixas) || []).forEach(function (z) {
if (z.tipo === "parede" && v[z.id]) w[z.id] = s.vaosNaParede(z, v[z.id]);
if (z.tipo === "parede") {
var A = w[z.id] && w[z.id].nichoFaces ? w[z.id].nichoFaces : null;
if (z.id != null) { if (A) p[String(z.id)] = { z: A, geo: q(z) }; else delete p[String(z.id)]; }
if (z.tipoParede && z.tipoParede.fech) { try { Object.defineProperty(z, "_fechVaos", { value: w[z.id] ? { area: b(w[z.id].areaVaos, 0), aceitos: w[z.id].aceitos || [] } : null, writable: true, configurable: true, enumerable: false }); } catch (B) {} }
if (A || z._nichos) { try { Object.defineProperty(z, "_nichos", { value: A, writable: true, configurable: true, enumerable: false }); } catch (B) {} }
}
});
return w;
},
FAMILIAS_CORTA_PISO: { "hid-ralo": 1, "hid-ralo-linear": 1, "hid-caixa-sifonada": 1 },
FOLGA_RALO: 0.003,
furosDosRalos: function (t, u) {
var v = [], w = s.FOLGA_RALO, x = 1e-6;
if (typeof u !== "function" || !t) return v;
function y(B, C, D) {
var E = false, F, G, H, I;
for (F = 0, G = D.length - 1; F < D.length; G = F++) { H = D[F]; I = D[G]; if (((H.z > C) !== (I.z > C)) && (B < (I.x - H.x) * (C - H.z) / (I.z - H.z) + H.x)) E = !E; }
return E;
}
function z(B) { return typeof B === "number" && isFinite(B) && B > 0 ? B : 0; }
var A = (t.caixas || []).filter(function (B) { return B && B.tipo === "laje" && B.contorno && B.contorno.length >= 3; });
if (!A.length) return v;
(t.familias || []).forEach(function (B) {
var C = u(B.famId, B.tipoId, B.inst);
if (!C || C.ok === false) return;
if (!s.FAMILIAS_CORTA_PISO[B.famId] && !C.cortaPiso) return;
var D = C.valores || {}, E = C.caixa, F, G;
if (z(D.Comprimento)) { F = z(D.Comprimento); G = z(D.Largura) || z(D.Profundidade); }
else { F = z(D.Largura); G = z(D.Profundidade) || F; }
if (!F || !G) { if (E && isFinite(E.x1 - E.x0) && isFinite(E.z1 - E.z0)) { F = E.x1 - E.x0; G = E.z1 - E.z0; } }
if (!(F > 0) || !(G > 0)) return;
var H = E && isFinite(E.y0) && E.y0 < 0 ? -E.y0 : (z(D.Altura) || 0.05);
var I = Number(B.x) || 0, J = Number(B.z) || 0, K = Number(B.y) || 0, L = Number(B.rotY) || 0, M = Math.cos(L), N = Math.sin(L);
var O = F / 2 + w, P = G / 2 + w;
var Q = [[-O, -P], [O, -P], [O, P], [-O, P]].map(function (R) { return { x: I + R[0] * M + R[1] * N, z: J - R[0] * N + R[1] * M }; });
A.forEach(function (R) {
var S = Number(R.cy) - Number(R.altura) / 2, T = Number(R.cy) + Number(R.altura) / 2;
if (!(T > K - H + x) || !(S < K + 0.001)) return;
if (!y(I, J, R.contorno)) return;
if (!Q.every(function (V) { return y(V.x, V.z, R.contorno); })) return;
var U = (R.furos || []).some(function (V) {
var W = V && V.pts ? V.pts : [];
if (W.length < 3) return false;
return Q.some(function (X) { return y(X.x, X.z, W); }) || W.some(function (X) { return y(X.x, X.z, Q); });
});
if (U) return;
v.push({ lajeId: R.id, ralo: B.id, x: I, z: J, y: K, pts: Q.map(function (V) { return { x: V.x, z: V.z }; }) });
});
});
return v;
},
MEDIDAS_ORC: { area: "m2", areaBruta: "m2", areaForma: "m2", areaProjecao: "m2", volume: "m3", comprimento: "m", un: "un", kgPorM3: "kg", quantidade: null,
comprimentoEixo: "m",
areaFora: "m2", areaDentro: "m2", massa: "kg",
corte: "m3", aterro: "m3",
areaTalude: "m2", areaLimpeza: "m2", vegetal: "m3", transporteVol: "m3", transporteMomento: "m3xkm",
areaEspelho: "m2", comprimentoCorrimao: "m",
espigao: "m", rincao: "m", beiral: "m", empena: "m",
escavacao: "m3", reaterro: "m3", lastro: "m3", lastroArea: "m2", aco: "kg", estacas: "m", volumeEstacas: "m3", acoEstacas: "kg" },
MEDIDAS_ROTULO: { area: "área (líquida de vãos)", areaBruta: "área bruta", areaForma: "área de fôrma", areaProjecao: "área em projeção", volume: "volume",
comprimento: "comprimento", un: "unidade", kgPorM3: "volume × taxa (kg/m³)", quantidade: "quantidade da família",
comprimentoEixo: "comprimento pelo eixo da faixa",
areaFora: "área da face de fora", areaDentro: "área da face de dentro", massa: "massa do perfil",
corte: "corte (escavação)", aterro: "aterro (preenchimento)", areaTalude: "área de talude (proteção)", areaLimpeza: "área de limpeza (dentro do pé)", vegetal: "camada vegetal (volume)", transporteVol: "transporte do corte (m³, DMT até 200 m)", transporteMomento: "transporte do corte (m³·km)",
areaEspelho: "área de espelho", comprimentoCorrimao: "comprimento dos corrimãos",
espigao: "espigões", rincao: "rincões", beiral: "beiral (bordas que definem inclinação)", empena: "empenas (bordas sem inclinação)",
escavacao: "escavação", reaterro: "reaterro", lastro: "lastro (volume)", lastroArea: "lastro (área)", aco: "aço pela taxa (kg/m³)",
estacas: "estacas (comprimento)", volumeEstacas: "estacas (volume)", acoEstacas: "aço das estacas pela taxa" },
medidaValida: function (t) {
return typeof t === "string" && (Object.prototype.hasOwnProperty.call(s.MEDIDAS_ORC, t) || /^servico:[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*$/.test(t));
},
limparServicos: function (t) {
return (Array.isArray(t) ? t : []).filter(function (u) {
return u && s.medidaValida(u.medida) && (typeof u.codigo === "string" || typeof u.codigo === "number");
}).map(function (u) {
var v = Number(u.fator), w = { codigo: String(u.codigo).trim().slice(0, 24), medida: u.medida, fator: isFinite(v) && v > 0 ? v : 1 };
if (u.rotulo) w.rotulo = String(u.rotulo).slice(0, 80);
return w;
});
},
medidasDe: function (t, u, v) {
var w = {}, x = b(u, 0), y = v ? function (Q) { return Q; } : c;
if (!t) return w;
var z = v && t._exato ? t._exato : null;
function A(Q, R) {
if (z && typeof z[Q] === "number" && isFinite(z[Q])) return z[Q];
var S = t[Q];
if (v && R != null && isFinite(R) && (S == null || Math.abs(c(R) - Number(S)) < 1e-9)) return R;
return b(S, R);
}
if (t.tipo === "volume") {
var B = t.medidas; if (!B) return w;
w.un = 1; w.volume = y(b(B.volume, 0)); w.area = y(b(B.area, 0)); w.areaBruta = w.area;
if (B.areaProjecao != null) w.areaProjecao = y(B.areaProjecao);
if (B.comprimento != null) w.comprimento = y(B.comprimento); else if (B.altura != null) w.comprimento = y(B.altura);
if (B.comprimentoEixo != null) w.comprimentoEixo = y(B.comprimentoEixo);
return w;
}
if (t.tipo === "rodape") {
w.un = 1; w.comprimento = c(b(t.comprimento, 0)); w.area = c(b(t.area, 0)); w.areaBruta = w.area; w.volume = c(b(t.volume, 0));
return w;
}
if (t.tipo === "forro") {
w.un = 1; w.area = c(b(t.area, 0)); w.areaBruta = c(b(t.areaBruta, 0)); w.comprimento = c(b(t.perimetro, 0)); w.volume = c(b(t.volume, 0));
return w;
}
if (t.tipo === "telhado" || t.tipo === "borda" || t.tipo === "fundacao") {
var C = l(t.tipo === "fundacao" ? "f" : "t"); return C ? C.medidas(t, v) : w;
}
if (t.planos) {
w.area = y(b(t.area, 0)); w.areaProjecao = y(b(t.areaProjecao, 0)); w.volume = y(b(t.volume, 0));
w.comprimento = y(b(t.comprimentoCumeeira, 0)); w.un = 1;
return w;
}
var D = b(t.comprimento, 0), E = b(t.altura, 0), F = b(t.espessura, 0);
if (t.medidas && (t.tipo === "escada" || t.tipo === "guarda" || t.tipo === "rampa" || t.tipo === "metal")) {
var G = z && z.medidas ? z.medidas : {};
Object.keys(t.medidas).forEach(function (Q) { if (typeof t.medidas[Q] === "number") w[Q] = y(typeof G[Q] === "number" && isFinite(G[Q]) ? G[Q] : t.medidas[Q]); });
if (w.area != null) w.areaBruta = w.area;
return w;
}
w.un = 1;
if (t.tipo === "parede") {
w.areaBruta = y(A("area", D * E)); w.area = y(w.areaBruta - x); w.volume = y(w.area * F);
w.comprimento = y(t.comprimentoLiq != null ? A("comprimentoLiq", D) : D); w.areaForma = y(2 * w.area);
var H = r(t, x);
if (H) w.areaForma = y(2 * (A("area", D * E) - H.passantes) + H.lat);
if (t.faces) {
var I = z && z.faces ? z.faces : t.faces;
var J = t.arco && t._vaosCurva && Math.abs(t._vaosCurva.areaVaos - x) < 1e-9 ? t._vaosCurva : null;
var K = r(t, x), L = K ? (K.faceAberta === "fora" ? K.aberta : K.fechada) : 0, M = K ? (K.faceAberta === "dentro" ? K.aberta : K.fechada) : 0;
w.areaFora = y(Math.max(0, b(I.fora, 0) - (J ? J.fora : x) + L)); w.areaDentro = y(Math.max(0, b(I.dentro, 0) - (J ? J.dentro : x) + M));
}
var N = a.BimFechamento || null;
if (N && N.eh(t)) {
var O = N.resumo(t, t._fechVaos && Math.abs(t._fechVaos.area - x) < 1e-9 ? t._fechVaos.aceitos : []), P = t._fechVaos && Math.abs(t._fechVaos.area - x) < 1e-9 ? 1 : (w.areaBruta > 0 ? w.area / w.areaBruta : 1);
w.area = y(O.area * P); w.volume = y(O.volume * P); delete w.areaForma; delete w.areaFora; delete w.areaDentro;
w.fechamento = O; if (O.massa != null) w.massa = y(O.massa * P);
}
} else if (t.tipo === "laje") {
w.area = y(A("area", D * F)); w.areaBruta = w.area; w.volume = y(A("volume", D * F * E));
w.comprimento = y(t.perimetro != null ? A("perimetro", 0) : 2 * (D + F));
w.areaForma = w.area;
} else if (t.tipo === "pilar") {
w.volume = y(A("volume", D * F * E)); w.comprimento = y(A("comprimentoPilar", E));
w.areaForma = y((t.perimetroSecao != null ? A("perimetroSecao", 0) : 2 * (D + F)) * w.comprimento); w.area = w.areaForma; w.areaBruta = w.areaForma;
if (t.massa != null) w.massa = y(A("massa", 0));
} else if (t.tipo === "viga") {
w.volume = y(A("volume", D * F * E)); w.comprimento = y(A("comprimentoViga", D));
w.areaForma = y(A("area", w.comprimento * (2 * E + F))); w.area = w.areaForma; w.areaBruta = w.areaForma;
if (t.massa != null) w.massa = y(A("massa", 0));
} else {
w.volume = y(D * F * E); w.comprimento = y(D); w.area = y(D * E); w.areaBruta = w.area;
}
return w;
},
qto: function (t, u) {
var v = { parede: { n: 0, area: 0, volume: 0, comprimento: 0, areaVaos: 0 },
laje: { n: 0, area: 0, volume: 0 },
pilar: { n: 0, volume: 0, comprimento: 0 },
viga: { n: 0, volume: 0, comprimento: 0, areaForma: 0 },
cobertura: { n: 0, area: 0, areaProjecao: 0, volume: 0, cumeeira: 0 },
volume: { n: 0, volume: 0, area: 0, semMedida: 0, porCategoria: {} },
familias: {},
escada: { n: 0, volume: 0, espelhos: 0, pisos: 0, areaPiso: 0 },
guarda: { n: 0, comprimento: 0, montantes: 0 },
perfis: {}, camadas: {} };
function w(A) { A = Number(A); return isFinite(A) ? A : 0; }
var x = s.vaosDasParedes(t, u), y = a.BimArq || null;
function z(A) {
if (!A.perfil || !A.material || A.material === "concreto") return false;
var B = A.material + "|" + (A.perfilRotulo || A.perfil.forma), C = v.perfis[B] || (v.perfis[B] = { material: A.material, perfil: A.perfilRotulo || A.perfil.forma, tipo: A.tipo, n: 0, comprimento: 0, volume: 0, massa: 0 });
C.n++; C.comprimento = c(C.comprimento + w(A.tipo === "pilar" ? A.comprimentoPilar : A.comprimentoViga)); C.volume = c(C.volume + w(A.volume)); C.massa = c(C.massa + w(A.massa));
return true;
}
((t && t.caixas) || []).forEach(function (A) {
if (A.tipo === "parede" && a.BimFechamento && a.BimFechamento.eh(A)) {
var B = a.BimFechamento.resumo(A, x[A.id] ? x[A.id].aceitos : []), C = A.tipoParede.rotulo, D = (v.fechamentos = v.fechamentos || {})[C] || (v.fechamentos[C] = { rotulo: C, n: 0, area: 0, pecas: 0, metros: 0, metrosTravessa: 0, metrosMoldura: 0, blocos: 0, blocosCortados: 0, volume: 0, areaPintura: 0, comp: B.comp, insumo: B.insumo });
D.n++; ["area", "pecas", "metros", "metrosTravessa", "metrosMoldura", "blocos", "blocosCortados", "volume", "areaPintura"].forEach(function (H) { D[H] = c(D[H] + w(B[H])); });
} else if (A.tipo === "parede") {
var E = x[A.id] ? x[A.id].areaVaos : 0;
v.parede.n++; v.parede.area = c(v.parede.area + w(A.area) - E);
v.parede.areaVaos = c(v.parede.areaVaos + E);
v.parede.volume = c(v.parede.volume + w(A.volume) - E * w(A.espessura));
v.parede.comprimento = c(v.parede.comprimento + w(A.comprimentoLiq != null ? A.comprimentoLiq : A.comprimento));
if (A.tipoParede && y) y.camadasDe(A, E, x[A.id] ? x[A.id].aceitos : null).forEach(function (H) {
var I = H.face + "|" + H.rotulo, J = v.camadas[I] || (v.camadas[I] = { rotulo: H.rotulo, face: H.face, servico: H.servico, area: 0, volume: 0 });
J.area = c(J.area + H.area); J.volume = c(J.volume + H.volume);
});
} else if (A.tipo === "escada") {
var F = A.medidas || {};
v.escada.n++; v.escada.volume = c(v.escada.volume + w(F.volume)); v.escada.espelhos += w(F.espelhos);
v.escada.pisos += w(F.pisos); v.escada.areaPiso = c(v.escada.areaPiso + w(F.area));
} else if (A.tipo === "guarda") {
var G = A.medidas || {};
v.guarda.n++; v.guarda.comprimento = c(v.guarda.comprimento + w(G.comprimento)); v.guarda.montantes += w(G.montantes);
} else if (A.tipo === "viga") {
v.viga.n++;
if (z(A)) { v.viga.comprimento = c(v.viga.comprimento + w(A.comprimentoViga)); return; }
v.viga.volume = c(v.viga.volume + w(A.volume));
v.viga.comprimento = c(v.viga.comprimento + w(A.comprimentoViga != null ? A.comprimentoViga : A.comprimento));
v.viga.areaForma = c(v.viga.areaForma + w(A.area));
} else if (A.tipo === "laje") {
v.laje.n++; v.laje.area = c(v.laje.area + w(A.area));
v.laje.volume = c(v.laje.volume + w(A.volume));
} else if (A.tipo === "pilar") {
v.pilar.n++;
if (z(A)) { v.pilar.comprimento = c(v.pilar.comprimento + w(A.comprimentoPilar)); return; }
v.pilar.volume = c(v.pilar.volume + w(A.volume));
v.pilar.comprimento = c(v.pilar.comprimento + w(A.comprimentoPilar != null ? A.comprimentoPilar : A.altura));
}
});
((t && t.coberturas) || []).forEach(function (A) {
v.cobertura.n++; v.cobertura.area = c(v.cobertura.area + w(A.area));
v.cobertura.areaProjecao = c(v.cobertura.areaProjecao + w(A.areaProjecao));
v.cobertura.volume = c(v.cobertura.volume + w(A.volume));
v.cobertura.cumeeira = c(v.cobertura.cumeeira + w(A.comprimentoCumeeira));
});
((t && t.familias) || []).forEach(function (A) {
var B = typeof u === "function" ? u(A.famId, A.tipoId, A.inst) : null;
if (B && B.semQuantitativo) return;
var C = A.famId + "|" + (B && B.tipo ? B.tipo.id : A.tipoId);
var D = v.familias[C] || (v.familias[C] = { famId: A.famId, tipoId: B && B.tipo ? B.tipo.id : A.tipoId, tipoNome: B && B.tipo ? B.tipo.nome : "",
descricao: B && B.quantitativo ? B.quantitativo.descricao : A.famId, unidade: B && B.quantitativo ? B.quantitativo.unidade : "un",
codigo: B && B.quantitativo ? B.quantitativo.codigo : "", n: 0, quantidade: 0, semFamilia: !B });
D.n++; D.quantidade = c(D.quantidade + (B && B.quantitativo ? w(B.quantitativo.quantidade) : 1));
});
((t && t.volumes) || []).forEach(function (A) {
v.volume.n++;
var B = v.volume.porCategoria[A.categoria] || (v.volume.porCategoria[A.categoria] = { n: 0, volume: 0, area: 0 });
B.n++;
if (!A.medidas) { v.volume.semMedida++; return; }
v.volume.volume = c(v.volume.volume + w(A.medidas.volume)); v.volume.area = c(v.volume.area + w(A.medidas.area));
B.volume = c(B.volume + w(A.medidas.volume)); B.area = c(B.area + w(A.medidas.area));
var C = "volume:" + A.categoria + "|" + A.material;
var D = v.familias[C] || (v.familias[C] = { famId: "volume:" + A.categoria, tipoId: A.material, tipoNome: A.material,
descricao: "Volume modelado — " + (o[A.categoria] || A.categoria) + " (" + A.material + ")", unidade: "m3",
codigo: (A.servicos && A.servicos[0] && A.servicos[0].codigo) || "", n: 0, quantidade: 0, semFamilia: false, volumeLivre: true });
D.n++; D.quantidade = c(D.quantidade + w(A.medidas.volume));
});
return v;
},
medirVolumes: function (t, u, v) {
var w = e(), x = { pendentes: 0, erros: [] };
((t && t.volumes) || []).forEach(function (y) {
y.malha = null; y.medidas = null; y.pendente = false; y.erro = null;
if (!w) { y.erro = "motor de volume não carregado"; x.erros.push({ id: y.id, erro: y.erro }); return; }
var z = w.avaliar(y.receita, u, v);
if (z.ok) { y.malha = z.malha; y.medidas = w.medir(z.malha, y.receita, z.meta); return; }
if (z.pendente) { y.pendente = true; x.pendentes++; return; }
y.erro = z.erro; x.erros.push({ id: y.id, erro: z.erro });
});
return x;
},
achatar: function (t) {
var u = [];
(Array.isArray(t) ? t : []).forEach(function (v) {
if (v && v.op === "lote") { if (Array.isArray(v.ops)) v.ops.forEach(function (w) { if (!(w && w.op === "lote")) u.push(w); }); }
else u.push(v);
});
return u;
},
opVinculoValida: function (t) {
function u(v) { return (typeof v === "string" && v.length > 0) || (typeof v === "number" && isFinite(v)); }
if (!t) return false;
if (t.op === "vinculoPonta") return u(t.id) && (t.ponta === "a" || t.ponta === "b") && typeof t.solto === "boolean";
if (t.op === "vinculoDesatualizar") return Array.isArray(t.ids) && t.ids.length > 0 && t.ids.length <= 500 && t.ids.every(u) &&
(t.motivo == null || (typeof t.motivo === "string" && t.motivo.length <= 300)) && (t.em == null || (typeof t.em === "string" && t.em.length <= 40));
return false;
},
opElevarValida: function (t) {
function u(v) { return (typeof v === "string" && v.length > 0 && v.length <= 120) || (typeof v === "number" && isFinite(v)); }
if (!t || t.op !== "elevar") return false;
return Array.isArray(t.ids) && t.ids.length > 0 && t.ids.length <= 5000 && t.ids.every(u) &&
typeof t.dy === "number" && isFinite(t.dy) && Math.abs(t.dy) > 1e-9 && Math.abs(t.dy) <= 200 &&
(t.so == null || t.so === "topo") &&
Object.keys(t).every(function (v) { return v === "op" || v === "ids" || v === "dy" || v === "so"; });
},
opParamValida: function (t) {
function u(A) { return A === null || typeof A === "string" || typeof A === "boolean" || (typeof A === "number" && isFinite(A)); }
function v(A) { return !!A && typeof A === "object" && !Array.isArray(A) && Object.keys(A).length > 0 && Object.keys(A).every(function (B) { return u(A[B]); }); }
function w(A) { return (typeof A === "string" && A.length > 0) || (typeof A === "number" && isFinite(A)); }
if (!t) return false;
if (t.op === "ajustarTipo") {
if (typeof t.categoria !== "string" || !t.categoria || !w(t.tipoId)) return false;
if (t.nome != null && typeof t.nome !== "string") return false;
if (t.valores != null && !v(t.valores)) return false;
if (t.ids != null && !(Array.isArray(t.ids) && t.ids.length > 0 && t.ids.every(w))) return false;
if (t.apagar != null) return t.apagar === true && t.nome == null && t.valores == null && t.ids == null;
return t.nome != null || t.valores != null || t.ids != null;
}
if (t.op === "marcar") {
if (t.marcas != null) return t.id == null && v(t.marcas) && Object.keys(t.marcas).every(function (A) { return typeof t.marcas[A] === "string"; });
if (!w(t.id)) return false;
var x = false;
for (var y = 0, z = ["marca", "comentarios", "imagem", "faseCriada", "faseDemolida", "materialProj"]; y < z.length; y++) {
if (t[z[y]] == null) continue;
if (typeof t[z[y]] !== "string") return false;
x = true;
}
if (t.params != null) { if (!v(t.params)) return false; x = true; }
return x;
}
return false;
},
CAMPOS_AMBIENTE: {
nome: ["texto", 80], numero: ["texto", 24], acabPiso: ["texto", 120], acabBase: ["texto", 120], acabParede: ["texto", 120],
acabForro: ["texto", 120], ocupacao: ["texto", 80], ocupante: ["texto", 80], departamento: ["texto", 80], comentarios: ["texto", 300],
imagem: ["texto", 300], nivelId: ["nivel"], limiteSuperior: ["nivel"], deslocLimite: ["medida", 100], deslocBase: ["medida", 100],
ponto: ["ponto"], params: ["mapa"],
servicos: ["servicos", 16],
partesPiso: ["partes", 12]
},
MEDIDAS_AMBIENTE: { areaPiso: "m2", rodape: "m", areaParede: "m2", areaTeto: "m2", pecasPiso: "un", pecasParede: "un" },
MEDIDAS_AMBIENTE_REG: { area: "m2", comprimento: "m", volume: "m3" },
medidaAmbienteValida: function (t) {
return typeof t === "string" && (Object.prototype.hasOwnProperty.call(s.MEDIDAS_AMBIENTE, t) || Object.prototype.hasOwnProperty.call(s.MEDIDAS_AMBIENTE_REG, t));
},
ACABS_AMBIENTE: ["piso", "base", "parede", "forro"],
limparServicosAmbiente: function (t) {
return (Array.isArray(t) ? t : []).filter(function (u) {
return u && typeof u === "object" && !Array.isArray(u) && (typeof u.codigo === "string" || typeof u.codigo === "number") &&
s.medidaAmbienteValida(u.medida);
}).slice(0, 16).map(function (u) {
var v = Number(u.fator), w = { codigo: String(u.codigo).trim().slice(0, 24), medida: u.medida, fator: isFinite(v) && v > 0 ? Math.round(v * 1e6) / 1e6 : 1 };
if (s.ACABS_AMBIENTE.indexOf(u.acab) >= 0) w.acab = u.acab;
if (u.rotulo) w.rotulo = String(u.rotulo).slice(0, 80);
return w;
}).filter(function (u) { return u.codigo.length > 0; });
},
partePisoValida: function (t) {
function u(v, w, x) { return typeof v === "string" && v.length <= w && (x || v.trim().length > 0); }
return !!t && typeof t === "object" && !Array.isArray(t) && u(t.id, 24) && /^[A-Za-z][A-Za-z0-9_-]*$/.test(t.id) && u(t.material, 120) &&
(t.forma == null || (u(t.forma, 6000, true) && /^[-+rcepLAS0-9 .;]*$/.test(t.forma))) && (t.rev == null || u(t.rev, 2000, true)) && (t.codigo == null || u(t.codigo, 24, true)) &&
Object.keys(t).every(function (v) { return v === "id" || v === "material" || v === "forma" || v === "rev" || v === "codigo"; });
},
REGRAS_AMBIENTE: ["face", "centro", "nucleo", "centroNucleo"],
opAmbiente: function (t) { return t === "ambiente" || t === "ajustarAmbiente" || t === "separador" || t === "delimitar" || t === "ambienteRegra"; },
opAmbienteValida: function (t) {
function u(z) { return typeof z === "number" && isFinite(z); }
function v(z) { return z === null || typeof z === "string" || typeof z === "boolean" || u(z); }
function w(z) { return (typeof z === "string" && z.length > 0) || u(z); }
function x(z, A) {
var B = s.CAMPOS_AMBIENTE[z]; if (!B) return false;
if (A === null) return z !== "ponto";
if (B[0] === "texto") return typeof A === "string" && A.length <= 2000;
if (B[0] === "medida") return u(A) && Math.abs(A) <= B[1];
if (B[0] === "nivel") return typeof A === "string" || u(A);
if (B[0] === "ponto") return !!A && typeof A === "object" && !Array.isArray(A) && u(A.x) && u(A.z);
if (B[0] === "mapa") return !!A && typeof A === "object" && !Array.isArray(A) && Object.keys(A).every(function (D) { return v(A[D]); });
if (B[0] === "servicos") return Array.isArray(A) && A.length <= B[1] && A.every(function (D) {
return !!D && typeof D === "object" && !Array.isArray(D) && Object.keys(D).every(function (E) { return v(D[E]); }) &&
(typeof D.codigo === "string" || u(D.codigo)) && String(D.codigo).length <= 24 &&
s.medidaAmbienteValida(D.medida) && (D.fator == null || (u(D.fator) && D.fator > 0)) &&
(D.acab == null || s.ACABS_AMBIENTE.indexOf(D.acab) >= 0);
});
if (B[0] === "partes") { var C = {}; return Array.isArray(A) && A.length <= B[1] && A.every(function (D) { if (!s.partePisoValida(D) || C[D.id]) return false; C[D.id] = 1; return true; }); }
return false;
}
if (!t || !s.opAmbiente(t.op)) return false;
if (t.op === "ambienteRegra") return s.REGRAS_AMBIENTE.indexOf(t.regra) >= 0;
if (!w(t.id)) return false;
if (t.op === "delimitar") return typeof t.delimita === "boolean";
if (t.op === "separador") return u(t.x0) && u(t.z0) && u(t.x1) && u(t.z1) && Math.sqrt(Math.pow(t.x1 - t.x0, 2) + Math.pow(t.z1 - t.z0, 2)) > 0.05 &&
(t.nivelId == null || typeof t.nivelId === "string" || u(t.nivelId)) && (t.acompanhar == null || typeof t.acompanhar === "boolean");
if (t.op === "ambiente") {
if (!x("ponto", t.ponto)) return false;
return Object.keys(t).every(function (z) { return z === "op" || z === "id" || (z !== "params" && x(z, t[z])); });
}
var y = t.campos;
if (!y || typeof y !== "object" || Array.isArray(y) || !Object.keys(y).length) return false;
return Object.keys(y).every(function (z) { return x(z, y[z]); });
},
opTerrenoValida: function (t) {
function u(C) { return typeof C === "number" && isFinite(C); }
function v(C) { return !!C && typeof C === "object" && !Array.isArray(C); }
function w(C) { return v(C) && u(C.x) && u(C.z) && Math.abs(C.x) <= 1e6 && Math.abs(C.z) <= 1e6; }
function x(C) { return w(C) && u(C.y) && Math.abs(C.y) <= 1e4; }
function y(C, D) { return typeof C === "string" && C.length <= (D || 80); }
var z = { topossolido: { pontos: function (C) { return Array.isArray(C) && C.length >= 3 && C.length <= 5000 && C.every(x); }, nome: y, material: y,
espessura: function (C) { return u(C) && C >= 0.05 && C <= 100; }, passoCurvas: function (C) { return u(C) && C >= 0.05 && C <= 50; },
rotularMestras: function (C) { return typeof C === "boolean"; }, origem: function (C) { return C === "pontos" || C === "dxf" || C === "csv"; },
quebras: function (C) { return Array.isArray(C) && C.length <= 200 && C.every(function (D) { return v(D) && Array.isArray(D.pts) && D.pts.length >= 2 && D.pts.length <= 2000 && D.pts.every(x) && (D.tipo == null || y(D.tipo, 20)) && (D.id == null || y(D.id, 80) || u(D.id)); }); },
limite: function (C) { return Array.isArray(C) && C.length >= 3 && C.length <= 2000 && C.every(w); },
ilhas: function (C) { return Array.isArray(C) && C.length <= 100 && C.every(function (D) { return v(D) && Array.isArray(D.pts) && D.pts.length >= 3 && D.pts.length <= 2000 && D.pts.every(w); }); },
papel: function (C) { return C === "existente" || C === "projeto" || C === "final" || C === "camada"; },
geo: function (C) {
if (!v(C)) return false; var D = Object.keys(C); if (D.length > 40) return false;
return D.every(function (E) { var F = C[E]; return /^[A-Za-z0-9_]{1,40}$/.test(E) && (u(F) || typeof F === "boolean" || y(F, 800)); });
} },
subregiao: { topoId: function (C) { return y(C, 120) || u(C); }, contorno: function (C) { return Array.isArray(C) && C.length >= 3 && C.length <= 500 && C.every(w); }, material: y, nome: y },
plataforma: { topoId: function (C) { return y(C, 120) || u(C); }, contorno: function (C) { return Array.isArray(C) && C.length >= 3 && C.length <= 500 && C.every(w); },
nivelId: function (C) { return (typeof C === "string" && C.length > 0 && C.length <= 120) || u(C); }, base: function (C) { return u(C) && Math.abs(C) <= 1e4; },
deslocNivel: function (C) { return u(C) && Math.abs(C) <= 1000; }, nome: y,
talude: function (C) { var D = { ativo: function (F) { return typeof F === "boolean"; }, corteH: function (F) { return u(F) && F >= 0.1 && F <= 20; }, aterroH: function (F) { return u(F) && F >= 0.1 && F <= 20; },
bAlturaH: function (F) { return u(F) && (F === 0 || (F >= 0.5 && F <= 50)); }, bLargura: function (F) { return u(F) && (F === 0 || (F >= 0.1 && F <= 20)); },
passoLeque: function (F) { return u(F) && F >= 1 && F <= 45; }, espacamento: function (F) { return u(F) && F >= 0.1 && F <= 10; } };
if (!v(C)) return false; for (var E in C) { if (!C.hasOwnProperty(E) || !D.hasOwnProperty(E) || !D[E](C[E])) return false; } return true; },
fh: function (C) { return u(C) && C >= 0.3 && C <= 3; }, espessuraVegetal: function (C) { return u(C) && C >= 0 && C <= 2; }, passoSecao: function (C) { return u(C) && C >= 1 && C <= 500; },
dmtBotaFora: function (C) { return u(C) && C >= 0 && C <= 1e6; }, dmtEmprestimo: function (C) { return u(C) && C >= 0 && C <= 1e6; } },
divisa: { contorno: function (C) { return Array.isArray(C) && C.length >= 3 && C.length <= 500 && C.every(w); }, nome: y },
implantacao: { anguloNorte: function (C) { return u(C) && Math.abs(C) <= 3600; }, lat: function (C) { return u(C) && Math.abs(C) <= 90; }, lon: function (C) { return u(C) && Math.abs(C) <= 180; },
elevacao: function (C) { return u(C) && Math.abs(C) <= 1e4; }, local: function (C) { return y(C, 200); } },
compTerreno: { tipoComp: function (C) { return y(C, 40); }, x: function (C) { return u(C) && Math.abs(C) <= 1e6; }, z: function (C) { return u(C) && Math.abs(C) <= 1e6; },
rotY: u, altura: function (C) { return u(C) && C > 0 && C <= 100; } },
rotuloCurvas: { topoId: function (C) { return y(C, 120) || u(C); }, a: w, b: w } };
if (!t || !z[t.op] || t.id == null || (typeof t.id !== "string" && !u(t.id))) return false;
var A = z[t.op];
for (var B in t) {
if (!t.hasOwnProperty(B) || B === "op" || B === "id") continue;
if (!A.hasOwnProperty(B)) return false;
if (t[B] !== null && !A[B](t[B])) return false;
}
return true;
},
opForroValida: function (t) {
function u(F) { return typeof F === "number" && isFinite(F); }
function v(F) { return !!F && typeof F === "object" && !Array.isArray(F); }
function w(F) { return v(F) && u(F.x) && u(F.z); }
function x(F) { return Array.isArray(F) && F.length >= 3 && F.length <= 500 && F.every(w); }
function y(F) { return (F.pr == null || (typeof F.pr === "string" && F.pr.length > 0 && F.pr.length <= 120) || u(F.pr)) && (F.pf == null || F.pf === "externa" || F.pf === "eixo" || F.pf === "interna") && (F.po == null || (u(F.po) && Math.abs(F.po) <= 10)); }
if (!t || t.op !== "forro" || t.id == null || (typeof t.id !== "string" && !u(t.id))) return false;
if (t.contorno != null && t.ponto != null) return false;
var z = false, A = { base: [-10000, 10000], deslocNivel: [-200, 200], inclinacao: [0, 60], dirInclinacao: [-3600, 3600] };
if (t.contorno !== undefined) { if (t.contorno !== null && !(x(t.contorno) && t.contorno.every(y))) return false; z = true; }
if (t.ponto !== undefined) { if (t.ponto !== null && !w(t.ponto)) return false; z = true; }
if (t.furos !== undefined) {
if (t.furos !== null && !(Array.isArray(t.furos) && t.furos.length <= 100 && t.furos.every(function (F) { return v(F) && x(F.pts); }))) return false;
z = true;
}
if (t.nivelId !== undefined) { if (t.nivelId !== null && !(typeof t.nivelId === "string" && t.nivelId.length > 0 && t.nivelId.length <= 120) && !u(t.nivelId)) return false; z = true; }
for (var B in A) {
if (!A.hasOwnProperty(B) || t[B] === undefined) continue;
if (t[B] !== null && !(u(t[B]) && t[B] >= A[B][0] && t[B] <= A[B][1])) return false;
z = true;
}
if (t.tipoId !== undefined) { if (t.tipoId !== null && !(typeof t.tipoId === "string" && t.tipoId.length > 0 && t.tipoId.length <= 60)) return false; z = true; }
if (t.telhado !== undefined) { if (t.telhado !== null && !((typeof t.telhado === "string" && t.telhado.length > 0 && t.telhado.length <= 120) || u(t.telhado))) return false; z = true; }
if (t.delimitaAmbiente !== undefined) { if (t.delimitaAmbiente !== null && typeof t.delimitaAmbiente !== "boolean") return false; z = true; }
if (t.tipoForro !== undefined) {
if (t.tipoForro !== null) {
if (!v(t.tipoForro) || !Array.isArray(t.tipoForro.camadas) || !t.tipoForro.camadas.length || t.tipoForro.camadas.length > 12) return false;
var C = 0;
for (var D = 0; D < t.tipoForro.camadas.length; D++) {
var E = t.tipoForro.camadas[D];
if (!v(E) || !u(E.e) || !(E.e > 0 && E.e <= 0.5)) return false;
if ((E.rotulo != null && typeof E.rotulo !== "string") || (E.material != null && typeof E.material !== "string")) return false;
C += E.e;
}
if (!(C <= 0.6)) return false;
if ((t.tipoForro.id != null && typeof t.tipoForro.id !== "string") || (t.tipoForro.rotulo != null && typeof t.tipoForro.rotulo !== "string")) return false;
}
z = true;
}
return z;
},
opP10Valida: function (t) {
function u(F) { return typeof F === "number" && isFinite(F); }
function v(F) { return (typeof F === "string" && F.length > 0 && F.length <= 120) || u(F); }
function w(F, G) { return typeof F === "string" && F.trim().length > 0 && F.length <= (G || 80); }
function x(F) { return Array.isArray(F) && F.length > 0 && F.length <= 2000 && F.every(v); }
function y(F, G) { return !!F && typeof F === "object" && !Array.isArray(F) && Object.keys(F).every(function (H) { return H.length > 0 && G(F[H]); }); }
if (!t) return false;
if (t.op === "fases") {
if (!Array.isArray(t.lista) || !t.lista.length || t.lista.length > 20) return false;
var z = {};
for (var A = 0; A < t.lista.length; A++) {
var B = t.lista[A];
if (!w(B, 40) || B.trim() === "Nenhum" || z[B.trim()]) return false;
z[B.trim()] = 1;
}
if (t.renomear != null && !y(t.renomear, function (F) { return w(F, 40); })) return false;
if (t.demolicao != null && !y(t.demolicao, function (F) { return F === null || (typeof F === "string" && F.length <= 24); })) return false;
if (t.reforma != null && typeof t.reforma !== "boolean") return false;
if (t.pisoManter != null && !(Array.isArray(t.pisoManter) && t.pisoManter.length <= 2000 && t.pisoManter.every(v))) return false;
return true;
}
if (t.op === "grupo") {
if (!v(t.id)) return false;
var C = t.acao, D = t.inst == null || v(t.inst);
if (["dx", "dz", "dy"].some(function (F) { return t[F] != null && !u(t[F]); })) return false;
if (t.nivelId != null && !v(t.nivelId)) return false;
if (C === "criar") return w(t.nome) && x(t.membros);
if (C === "colar") return v(t.inst);
if (C === "editar") return (t.nome == null || w(t.nome)) && (t.membros == null || x(t.membros)) && (t.nome != null || t.membros != null);
if (C === "moverInst") return v(t.inst) && u(t.dx) && u(t.dz);
if (C === "apagarInst") return v(t.inst);
if (C === "desagrupar" || C === "apagar") return D;
return false;
}
if (t.op === "opcoes") {
var E = t.acao;
if (E === "retirar") return x(t.ids);
if (!v(t.id)) return false;
if (E === "conjunto") return w(t.nome);
if (E === "opcao") return v(t.conjunto) && w(t.nome) && (t.principal == null || typeof t.principal === "boolean");
if (E === "incluir") return x(t.ids);
return E === "principal" || E === "apagar" || E === "aceitar";
}
return false;
},
opP3Valida: function (t) {
if (!t || !m[t.op] || t.id == null || (typeof t.id !== "string" && !(typeof t.id === "number" && isFinite(t.id)))) return false;
var u = l(m[t.op]);
if (u && u.opValida) return u.opValida(t);
function v(w, x) { if (Array.isArray(w)) return x < 1 && w.every(function (y) { return !Array.isArray(y) && v(y, x + 1); }); if (w && typeof w === "object") return Object.keys(w).every(function (y) { return v(w[y], x); }); return true; }
return Object.keys(t).every(function (w) { return v(t[w], 0); });
},
sanear: function (t) {
t = (Array.isArray(t) ? t : []).map(function (y) {
if (!y || y.op !== "lote") return y;
if (y.id == null || !Array.isArray(y.ops)) return null;
var z = s.sanear(y.ops.filter(function (D) { return !(D && D.op === "lote"); }));
if (!z.length) return null;
var A = { op: "lote", id: y.id, ops: z };
if (y.origem) A.origem = String(y.origem).slice(0, 20);
if (y.pedido) A.pedido = String(y.pedido).slice(0, 300);
if (y.nivelMover && typeof y.nivelMover === "object" && y.nivelMover.antes && y.nivelMover.depois) {
var B = { antes: {}, depois: {} };
["antes", "depois"].forEach(function (D) { Object.keys(y.nivelMover[D] || {}).slice(0, 200).forEach(function (E) { var F = Number(y.nivelMover[D][E]); if (isFinite(F) && Math.abs(F) < 1e4) B[D][String(E).slice(0, 120)] = F; }); });
if (Object.keys(B.antes).length) A.nivelMover = B;
}
if (Array.isArray(y.vistaMuda)) {
var C = y.vistaMuda.filter(function (D) { return !!D && D.a === "vistas" && typeof D.k === "string" && /^d2v-/.test(D.k); }).slice(0, 4);
if (C.length) A.vistaMuda = C;
}
return A;
});
function u(y) { return typeof y === "number" && isFinite(y); }
function v(y) {
return !!y && typeof y === "object" && typeof y.tipo === "string" &&
u(y.cx) && u(y.cy) && u(y.cz) &&
u(y.comprimento) && y.comprimento > 0 &&
u(y.altura) && y.altura > 0 &&
u(y.espessura) && y.espessura > 0 &&
u(y.rotY) &&
(y.arco == null || (!!y.arco.m && u(y.arco.m.x) && u(y.arco.m.z) && (!i() || i().validar(y).ok)));
}
var w = d(), x = {};
return (Array.isArray(t) ? t : []).filter(function (y) {
if (!y) return false;
if (y.id == null && y.novos && (y.op === "matriz" || (y.op === "transformar" && y.copia))) {
var z = JSON.stringify(y);
if (x[z]) return false;
x[z] = 1;
}
if (y.op === "lote") return true;
if (w && w.ehOp(y.op)) return w.opValida(y);
if (y.op === "criar") return y.id != null && v(y.caixa);
if (y.op === "mover" || y.op === "apagar" || y.op === "desanotar") return y.id != null;
if (y.op === "apagarIfc") return typeof y.uid === "string" && y.uid.length > 0;
if (y.op === "anotar") return y.id != null && y.texto != null && String(y.texto).length > 0;
if (y.op === "familia") return y.id != null && typeof y.famId === "string" && y.famId.length > 0 &&
(y.host ? (y.host.id != null && u(y.host.t)) : (u(y.x) && u(y.z))) && (y.inst == null || typeof y.inst === "object");
if (y.op === "instancia") return y.id != null && (y.famId == null || (typeof y.famId === "string" && y.famId.length > 0)) && (y.x == null || u(y.x)) && (y.z == null || u(y.z)) &&
(y.tipoId != null || y.famId != null || (y.inst && typeof y.inst === "object") || u(y.rotY) || u(y.y) || y.nivelId !== undefined);
if (y.op === "orcar") return y.id != null && Array.isArray(y.servicos) && y.servicos.every(function (D) {
return !!D && (typeof D.codigo === "string" || typeof D.codigo === "number") && s.medidaValida(D.medida) &&
(D.fator == null || (u(D.fator) && D.fator > 0));
});
if (y.op === "volume") {
if (y.id == null || !y.volume || typeof y.volume !== "object" || !y.volume.receita) return false;
var A = e();
return A ? A.receitaValida(y.volume.receita) : typeof y.volume.receita.forma === "string";
}
if (y.op === "volBool") return y.id != null && y.ferramenta != null && y.ferramenta !== y.id && (y.tipo === "uniao" || y.tipo === "subtracao" || y.tipo === "intersecao");
if (y.op === "volEmpurrar") return y.id != null && Array.isArray(y.ponto) && y.ponto.length === 3 && y.ponto.every(u) &&
Array.isArray(y.normal) && y.normal.length === 3 && y.normal.every(u) && u(y.dist) && y.dist !== 0;
if (y.op === "volProps") return y.id != null && (y.categoria != null || y.material != null || y.nome != null);
if (y.op === "eixo") return y.id != null && !!y.eixo && u(y.eixo.x0) && u(y.eixo.z0) && u(y.eixo.x1) && u(y.eixo.z1) &&
Math.sqrt(Math.pow(y.eixo.x1 - y.eixo.x0, 2) + Math.pow(y.eixo.z1 - y.eixo.z0, 2)) > 0.05;
if (y.op === "renomear") return y.id != null && typeof y.nome === "string" && y.nome.trim().length > 0;
if (y.op === "furo") return y.id != null && Array.isArray(y.furo) && y.furo.length >= 3 && y.furo.every(function (D) { return !!D && u(D.x) && u(D.z); });
if (y.op === "ajustar") return y.id != null && !!y.campos && typeof y.campos === "object" && !Array.isArray(y.campos) && Object.keys(y.campos).length > 0 &&
Object.keys(y.campos).every(function (D) { return ["anexarTopo", "anexarTelhado", "unir", "inverterFaces", "juntaCanto", "tipoParede", "tipoLaje", "perfil", "material", "escada", "guarda", "restricoes",
"linhaLoc", "virar", "uniao", "estrut", "rampa", "contorno", "tipoPiso", "blocosPlanta", "fechamento"].indexOf(D) >= 0; }) &&
(y.campos.restricoes == null || (typeof y.campos.restricoes === "object" && !Array.isArray(y.campos.restricoes))) &&
(y.campos.contorno == null || (Array.isArray(y.campos.contorno) && y.campos.contorno.length >= 3 && y.campos.contorno.length <= 500 && y.campos.contorno.every(function (D) { return D && u(D.x) && u(D.z) && (D.pr == null || (typeof D.pr === "string" && D.pr.length > 0 && D.pr.length <= 120) || u(D.pr)) && (D.pf == null || D.pf === "externa" || D.pf === "eixo" || D.pf === "interna") && (D.po == null || (u(D.po) && Math.abs(D.po) <= 10)); })));
if (y.op === "ajustarTipo" || y.op === "marcar") return s.opParamValida(y);
if (y.op === "unirGeometria" || y.op === "desunirGeometria" || y.op === "alternarUniao") return ["a", "b"].every(function (D) { return (typeof y[D] === "string" && y[D].length > 0) || u(y[D]); }) && String(y.a) !== String(y.b);
if (s.opAmbiente(y.op)) return s.opAmbienteValida(y);
if (y.op === "vinculoPonta" || y.op === "vinculoDesatualizar") return s.opVinculoValida(y);
if (y.op === "elevar") return s.opElevarValida(y);
if (y.op === "forro") return s.opForroValida(y);
if (y.op === "fases" || y.op === "grupo" || y.op === "opcoes") return s.opP10Valida(y);
if (/^(topossolido|subregiao|plataforma|divisa|implantacao|compTerreno|rotuloCurvas)$/.test(y.op)) return s.opTerrenoValida(y);
if (m[y.op]) return s.opP3Valida(y);
if (y.op === "cobertura") return y.id != null && !!y.cobertura && Array.isArray(y.cobertura.planos) && y.cobertura.planos.length > 0 &&
y.cobertura.planos.every(function (D) { return u(D.cx) && u(D.cy) && u(D.cz) && D.comprimento > 0 && D.largura > 0 && D.espessura > 0 && u(D.rotX) && u(D.rotY); });
for (var B = 0; B < s._ext.length; B++) {
var C; try { C = s._ext[B].valida ? s._ext[B].valida(y) : undefined; } catch (D) { C = false; }
if (C !== undefined) return !!C;
}
return false;
});
}
};
a.BimEdit = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : globalThis);
