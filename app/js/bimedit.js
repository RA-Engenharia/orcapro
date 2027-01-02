/*RA:1c31a13e9a283dcd9ef856069d0e7aed:a047508b4cec1bdf20d11768f43f3756*/
(function (a) {
"use strict";
function b(w, x) { var y = Number(w); return isFinite(y) ? y : x; }
function c() { if (a.CorAntesFam) return a.CorAntesFam; if (typeof require === "function") { try { return require("./corantesfam.js"); } catch (w) {} } return null; }
function d(w) { return Math.round(w * 10000) / 10000; }
function e() {
if (a.BimInst) return a.BimInst;
if (typeof require === "function") { try { return require("./biminst.js"); } catch (w) {} }
return null;
}
function f() {
if (a.BimVolume) return a.BimVolume;
if (typeof require === "function") { try { return require("./bimvolume.js"); } catch (w) {} }
return null;
}
function g() {
if (a.BimAgua) return a.BimAgua;
if (typeof require === "function") { try { return require("./bimagua.js"); } catch (w) {} }
return null;
}
function h(w) {
var x = {}, y = ["altura", "litros", "pct"].filter(function (z) { return w && w[z] != null && w[z] !== "" && isFinite(Number(w[z])); })[0];
if (y) x[y] = Number(w[y]);
return x;
}
function i() {
if (a.BimParam) return a.BimParam;
if (typeof require === "function") { try { return require("./bimparam.js"); } catch (w) {} }
return null;
}
function j() {
if (a.BimAmbiente) return a.BimAmbiente;
if (typeof require === "function") { try { return require("./bimambiente.js"); } catch (w) {} }
return null;
}
function k() {
if (a.BimEstrut) return a.BimEstrut;
if (typeof require === "function") { try { return require("./bimestrut.js"); } catch (w) {} }
return null;
}
function l() {
if (a.BimCurva) return a.BimCurva;
if (typeof require === "function") { try { return require("./bimcurva.js"); } catch (w) {} }
return null;
}
function m(w) {
if (!w || !w.opcoes || !Array.isArray(w.opcoes.conjuntos) || !w.opcoes.conjuntos.length) return null;
if (a.BimOpcoes) return a.BimOpcoes;
if (typeof require === "function") { try { return require("./bimopcoes.js"); } catch (x) {} }
return null;
}
function n() {
if (a.BimForro) return a.BimForro;
if (typeof require === "function") { try { return require("./bimforro.js"); } catch (w) {} }
return null;
}
function o(w) {
var x = w === "f" ? "BimFundacao" : "BimTelhado", y = w === "f" ? "./bimfundacao.js" : "./bimtelhado.js";
if (a[x]) return a[x];
if (typeof require === "function") { try { return require(y); } catch (z) {} }
return null;
}
var p = { telhado: "t", borda: "t", fundacao: "f" };
var q = { generico: "IFCBUILDINGELEMENTPROXY", parede: "IFCWALL", laje: "IFCSLAB", pilar: "IFCCOLUMN", viga: "IFCBEAM", cobertura: "IFCROOF" };
var r = { generico: "Genérico", parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", cobertura: "Cobertura" };
var s = {};
function t(w) { return [b(w.comprimento, 0), b(w.altura, 0), b(w.espessura, 0)].join("|"); }
function u(w, x) {
if (!w) return null;
var y = w._nichos;
if (!y && w.id != null) { var z = s[String(w.id)]; if (z && z.geo === t(w)) y = z.z; }
return y && Math.abs(b(x, 0) - y.av) < 1e-9 ? y : null;
}
var v = {
nichoDe: u,
parede: function (w, x, y, z, A) {
var B = x.x - w.x, C = x.z - w.z;
var D = Math.sqrt(B * B + C * C);
if (!(D > 0.01)) return null;
if (!(D <= 1e4) || !isFinite(w.x + w.z + x.x + x.z)) return null;
y = b(y, 0.15); z = b(z, 2.8); A = b(A, 0);
if (!(y > 0) || !(z > 0)) return null;
return {
tipo: "parede", ifc: "IFCWALL",
cx: d((w.x + x.x) / 2), cy: d(A + z / 2), cz: d((w.z + x.z) / 2),
comprimento: d(D), altura: d(z), espessura: d(y),
rotY: d(Math.atan2(-C, B)),
area: d(D * z),
volume: d(D * z * y)
};
},
paredeCurva: function (w, x, y, z, A, B) {
var C = l(); return C ? C.parede(w, x, y, z, A, B) : null;
},
laje: function (w, x, y, z) {
var A = Math.abs(x.x - w.x), B = Math.abs(x.z - w.z);
if (!(A > 0.05) || !(B > 0.05)) return null;
y = b(y, 0.10); z = b(z, 0);
if (!(y > 0)) return null;
return {
tipo: "laje", ifc: "IFCSLAB",
cx: d((w.x + x.x) / 2), cy: d(z - y / 2), cz: d((w.z + x.z) / 2),
comprimento: d(A), altura: d(y), espessura: d(B),
rotY: 0,
area: d(A * B),
volume: d(A * B * y)
};
},
pilar: function (w, x, y, z) {
if (!w || !isFinite(Number(w.x)) || !isFinite(Number(w.z))) return null;
x = b(x, 0.20); y = b(y, 2.8); z = b(z, 0);
if (!(x > 0.02) || !(y > 0)) return null;
return {
tipo: "pilar", ifc: "IFCCOLUMN",
cx: d(w.x), cy: d(z + y / 2), cz: d(w.z),
comprimento: d(x), altura: d(y), espessura: d(x),
rotY: 0,
area: d(x * x),
volume: d(x * x * y),
comprimentoPilar: d(y)
};
},
eixoDaCaixa: function (w) {
var x = Math.cos(w.rotY), y = Math.sin(w.rotY), z = w.comprimento / 2;
return [
{ x: d(w.cx - z * x), z: d(w.cz + z * y) },
{ x: d(w.cx + z * x), z: d(w.cz - z * y) }
];
},
viga: function (w, x, y, z, A) {
var B = x.x - w.x, C = x.z - w.z;
var D = Math.sqrt(B * B + C * C);
if (!(D > 0.05)) return null;
y = b(y, 0.14); z = b(z, 0.40); A = b(A, 2.8);
if (!(y > 0.02) || !(z > 0.02)) return null;
return {
tipo: "viga", ifc: "IFCBEAM",
cx: d((w.x + x.x) / 2), cy: d(A - z / 2), cz: d((w.z + x.z) / 2),
comprimento: d(D), altura: d(z), espessura: d(y),
rotY: d(Math.atan2(-C, B)),
area: d(D * (2 * z + y)),
volume: d(D * z * y),
comprimentoViga: d(D)
};
},
cobertura: function (w, x, y) {
y = y || {};
var z = Math.min(w.x, x.x), A = Math.max(w.x, x.x), B = Math.min(w.z, x.z), C = Math.max(w.z, x.z);
var D = A - z, E = C - B;
if (!(D > 0.3) || !(E > 0.3)) return null;
var F = y.aguas === 1 ? 1 : 2, G = b(y.inclinacao, 30) / 100, H = Math.max(0, b(y.beiral, 0.5)), I = b(y.espessura, 0.08), J = b(y.base, 2.8);
if (!(G > 0) || G > 3 || !(I > 0)) return null;
var K = y.cumeeira === "x" || y.cumeeira === "z" ? y.cumeeira : (D >= E ? "x" : "z");
var L = K === "x" ? D : E, M = K === "x" ? E : D, N = K === "x" ? 0 : Math.PI / 2;
var O = (z + A) / 2, P = (B + C) / 2, Q = Math.atan(G), R = [];
function S(X, Y, Z, _) {
var $ = Z / Math.cos(Q);
R.push({ cx: d(O + X * Math.sin(N)), cy: d(Y), cz: d(P + X * Math.cos(N)),
comprimento: d(L + 2 * H), largura: d($), espessura: d(I), rotY: d(N), rotX: d(_ * Q), area: d((L + 2 * H) * $) });
}
var T;
if (F === 2) {
var U = M / 2 + H; T = J + (M / 2) * G;
S(+U / 2, T - (U / 2) * G, U, +1);
S(-U / 2, T - (U / 2) * G, U, -1);
} else {
var V = M + 2 * H; T = J + M * G;
S(0, J + (M / 2) * G, V, +1);
}
var W = 0; R.forEach(function (X) { W += X.area; });
return { tipo: "cobertura", ifc: "IFCROOF", aguas: F, inclinacao: d(G * 100), beiral: d(H), espessura: d(I), base: d(J),
eixo: K, x0: d(z), x1: d(A), z0: d(B), z1: d(C), cumeeira: d(T), planos: R,
area: d(W), areaProjecao: d((D + 2 * H) * (E + 2 * H)), volume: d(W * I), comprimentoCumeeira: d(F === 2 ? L + 2 * H : 0) };
},
posicaoHospedada: function (w, x) {
var y = w && w.arco ? l() : null; if (y) { var z = y.posicaoHospedada(w, x); if (z) return z; }
var A = Math.cos(w.rotY), B = Math.sin(w.rotY);
return { x: d(w.cx + x * A), y: d(w.cy - w.altura / 2), z: d(w.cz - x * B), rotY: w.rotY };
},
tNaParede: function (w, x) {
var y = w && w.arco ? l() : null; if (y) return y.tNaParede(w, x);
var z = Math.cos(w.rotY), A = Math.sin(w.rotY);
return d((x.x - w.cx) * z - (x.z - w.cz) * A);
},
vaosNaParede: function (w, x) {
var y = w && w.arco ? l() : null; if (y) return y.vaosNaParede(w, x);
var z = w.comprimento, A = w.altura, B = z / 2, C = [], D = [];
(x || []).map(function (M) {
var N = { id: M.id, x0: Math.max(-B, M.t - M.largura / 2), x1: Math.min(B, M.t + M.largura / 2),
y0: Math.max(0, b(M.peitoril, 0)), y1: Math.min(A, b(M.peitoril, 0) + M.altura) };
if (M.prof != null) N.prof = M.prof;
return N;
}).filter(function (M) { return M.x1 - M.x0 > 0.01 && M.y1 - M.y0 > 0.01; })
.sort(function (M, N) { return M.x0 - N.x0; })
.forEach(function (M) {
var N = C[C.length - 1];
if (N && M.x0 < N.x1 - 1e-6) { D.push(M.id); return; }
C.push(M);
});
var E = [], F = -B, G = 0, H = [], I = 0, J = 0, K = b(w.espessura, 0);
C.forEach(function (M) {
if (M.x0 - F > 1e-6) E.push({ x0: d(F), x1: d(M.x0), y0: 0, y1: d(A) });
if (M.y0 > 1e-6) E.push({ x0: d(M.x0), x1: d(M.x1), y0: 0, y1: d(M.y0) });
if (A - M.y1 > 1e-6) E.push({ x0: d(M.x0), x1: d(M.x1), y0: d(M.y1), y1: d(A) });
var N = (M.x1 - M.x0) * (M.y1 - M.y0);
if (M.prof != null && K > 0 && M.prof > 0 && K - M.prof >= v.FUNDO_MIN_NICHO - 1e-9) {
var O = M.prof, P = N * O / K, Q = 2 * (M.y1 - M.y0) + (M.y1 < A - 1e-6 ? M.x1 - M.x0 : 0) + (M.y0 > 1e-6 ? M.x1 - M.x0 : 0);
M.nicho = { prof: d(O), fundo: d(K - O), face: w.inverterFaces ? "fora" : "dentro" };
H.push({ id: M.id, x0: M.x0, x1: M.x1, y0: M.y0, y1: M.y1, prof: M.nicho.prof, fundo: M.nicho.fundo, face: M.nicho.face, area: d(N), perimetro: d(Q) });
I += P; J += Q * O; G += P;
} else G += N;
delete M.prof;
F = M.x1;
});
if (B - F > 1e-6) E.push({ x0: d(F), x1: d(B), y0: 0, y1: d(A) });
var L = { pedacos: E, areaVaos: d(G), areaLiquida: d(z * A - G), conflitos: D, aceitos: C };
if (H.length) {
L.nichos = H;
L.nichoEq = d(I);
L.nichoFaces = { eq: I, lat: J, aberta: I + J, fechada: I, faceAberta: H[0].face, av: L.areaVaos, passantes: G - I };
}
return L;
},
FUNDO_MIN_NICHO: 0.005,
_ext: [],
estender: function (w) {
if (!w || !w.nome) return false;
v._ext = v._ext.filter(function (x) { return x.nome !== w.nome; }).concat([w]);
return true;
},
_fonteNiveis: null,
fonteNiveis: function (w) { v._fonteNiveis = typeof w === "function" ? w : null; return true; },
niveisAtuais: function () {
if (!v._fonteNiveis) return null;
try { var w = v._fonteNiveis(); return Array.isArray(w) ? w : null; } catch (x) { return null; }
},
aplicar: function (w, x) {
w = v.achatar(w);
var y = x && Array.isArray(x.niveis) ? x.niveis : v.niveisAtuais();
var z = {}, A = [], B = {}, C = [], D = {}, E = 0;
var F = {}, G = [], H = {}, I = [], J = {}, K = [];
var L = {}, M = [], N = a.BimArq || null;
var O = { caixas: z, ordem: A, fams: F, ordemF: G, cobs: H, ordemC: I, anot: B, ordemA: C, vols: J, ordemV: K, eixos: L, ordemE: M, ext: {}, niveis: y, _ops: w };
var P = e(), Q = P ? P.novoEstado() : null;
var R = j();
(w || []).forEach(function (ca) {
if (!ca || !ca.op) { E++; return; }
if ((ca.op === "mover" || ca.op === "apagar") && ca.id != null && [z, F, H, L].some(function (za) { return za[ca.id] && za[ca.id].fixo; })) { E++; return; }
if (N && N.OPS_UNIAO && N.OPS_UNIAO.indexOf(ca.op) >= 0) { if (!N.aplicarOpUniao(ca, O)) E++; return; }
if (ca.op === "eixo" && ca.id != null && ca.eixo) {
L[ca.id] = { id: ca.id, x0: b(ca.eixo.x0, 0), z0: b(ca.eixo.z0, 0), x1: b(ca.eixo.x1, 0), z1: b(ca.eixo.z1, 0), nome: String(ca.eixo.nome || "?").slice(0, 12) };
if (M.indexOf(ca.id) < 0) M.push(ca.id);
return;
}
if (ca.op === "renomear" && L[ca.id]) { L[ca.id].nome = String(ca.nome || "").trim().slice(0, 12) || L[ca.id].nome; return; }
if (ca.op === "mover" && L[ca.id]) {
var da = L[ca.id], ea = b(ca.cx, 0) - (da.x0 + da.x1) / 2, fa = b(ca.cz, 0) - (da.z0 + da.z1) / 2;
var ga = k(); if (ga) ga.eixoMoveu(da, ea, fa, z, A);
da.x0 = d(da.x0 + ea); da.x1 = d(da.x1 + ea); da.z0 = d(da.z0 + fa); da.z1 = d(da.z1 + fa); return;
}
if (ca.op === "apagar" && L[ca.id]) { delete L[ca.id]; M.splice(M.indexOf(ca.id), 1); return; }
if (ca.op === "furo" && z[ca.id] && z[ca.id].contorno && Array.isArray(ca.furo)) {
(z[ca.id].furos = z[ca.id].furos || []).push({ pts: JSON.parse(JSON.stringify(ca.furo)) }); return;
}
if (ca.op === "ajustar" && z[ca.id] && ca.campos) { if (N) N.ajustar(z[ca.id], ca.campos); return; }
if (ca.op === "ajustar" && H[ca.id] && ca.campos && ca.campos.restricoes) { if (N) N.ajustar(H[ca.id], { restricoes: ca.campos.restricoes }); return; }
if (ca.op === "criar" && ca.caixa && ca.id != null) {
z[ca.id] = JSON.parse(JSON.stringify(ca.caixa));
z[ca.id].id = ca.id;
if (A.indexOf(ca.id) < 0) A.push(ca.id);
} else if (ca.op === "familia" && ca.id != null && ca.famId) {
F[ca.id] = { id: ca.id, famId: String(ca.famId), tipoId: ca.tipoId != null ? String(ca.tipoId) : "",
x: b(ca.x, 0), y: b(ca.y, 0), z: b(ca.z, 0), rotY: b(ca.rotY, 0),
inst: JSON.parse(JSON.stringify(ca.inst || {})), host: ca.host && ca.host.id != null ? { id: ca.host.id, t: b(ca.host.t, 0) } : null };
if (c()) c().repor(F[ca.id], ca);
if (ca.nivelId != null && ca.nivelId !== "") F[ca.id].nivelId = String(ca.nivelId).slice(0, 80);
if (ca.segue && ca.segue.id != null) F[ca.id].segue = { id: String(ca.segue.id), ponta: ca.segue.ponta === "fim" ? "fim" : "ini", u: b(ca.segue.u, 0), k: b(ca.segue.k, 0) };
if (G.indexOf(ca.id) < 0) G.push(ca.id);
} else if (ca.op === "instancia" && F[ca.id]) {
var ha = F[ca.id].famId + "|" + F[ca.id].tipoId;
if (ca.famId != null && String(ca.famId) !== F[ca.id].famId) {
F[ca.id].famId = String(ca.famId); F[ca.id].inst = {}; delete F[ca.id].tipoNomeado;
if (ca.x != null) F[ca.id].x = b(ca.x, F[ca.id].x);
if (ca.z != null) F[ca.id].z = b(ca.z, F[ca.id].z);
}
if (ca.tipoId != null) { if (String(ca.tipoId) !== F[ca.id].tipoId) delete F[ca.id].tipoNomeado; F[ca.id].tipoId = String(ca.tipoId); }
if (c() && ha !== F[ca.id].famId + "|" + F[ca.id].tipoId) c().repor(F[ca.id], ca);
if (ca.inst) Object.keys(ca.inst).forEach(function (za) { F[ca.id].inst[za] = ca.inst[za]; });
if (ca.inst && g()) g().gravar(F[ca.id].inst, ca.inst);
if (ca.rotY != null) F[ca.id].rotY = b(ca.rotY, F[ca.id].rotY);
if (ca.y != null) F[ca.id].y = b(ca.y, F[ca.id].y);
if (ca.nivelId !== undefined) { if (ca.nivelId === null || ca.nivelId === "") delete F[ca.id].nivelId; else F[ca.id].nivelId = String(ca.nivelId).slice(0, 80); }
} else if (ca.op === "volume" && ca.id != null && ca.volume && ca.volume.receita) {
var ia = ca.volume, ja = q[ia.categoria] ? ia.categoria : "generico";
J[ca.id] = { id: ca.id, tipo: "volume", categoria: ja, ifc: q[ja], material: String(ia.material || "Concreto").slice(0, 60),
nome: String(ia.nome || "").slice(0, 80), receita: JSON.parse(JSON.stringify(ia.receita)) };
if (ia.recortavel === true) J[ca.id].recortavel = true;
if (K.indexOf(ca.id) < 0) K.push(ca.id);
} else if (ca.op === "volBool" && J[ca.id] && J[ca.ferramenta] && ca.ferramenta !== ca.id && (ca.tipo === "uniao" || ca.tipo === "subtracao" || ca.tipo === "intersecao")) {
J[ca.id].receita = { forma: "bool", tipo: ca.tipo, a: J[ca.id].receita, b: J[ca.ferramenta].receita };
delete J[ca.ferramenta]; K.splice(K.indexOf(ca.ferramenta), 1);
} else if (ca.op === "volEmpurrar" && J[ca.id]) {
J[ca.id].receita = { forma: "empurrar", base: J[ca.id].receita, ponto: ca.ponto, normal: ca.normal, dist: b(ca.dist, 0) };
} else if (ca.op === "volProps" && J[ca.id]) {
if (ca.categoria && q[ca.categoria]) { J[ca.id].categoria = ca.categoria; J[ca.id].ifc = q[ca.categoria]; }
if (ca.material != null) J[ca.id].material = String(ca.material).slice(0, 60);
if (ca.nome != null) J[ca.id].nome = String(ca.nome).slice(0, 80);
if (ca.agua !== undefined) { if (ca.agua === null) delete J[ca.id].agua; else J[ca.id].agua = h(ca.agua); }
} else if (ca.op === "mover" && J[ca.id]) {
var ka = b(ca.dx, 0), la = b(ca.dz, 0);
if (ka || la) J[ca.id].receita = { forma: "mover", base: J[ca.id].receita, dx: d(ka), dy: 0, dz: d(la) };
} else if (ca.op === "apagar" && J[ca.id]) {
delete J[ca.id]; K.splice(K.indexOf(ca.id), 1);
} else if (ca.op === "orcar" && ca.id != null && (z[ca.id] || H[ca.id] || F[ca.id] || J[ca.id])) {
(z[ca.id] || H[ca.id] || F[ca.id] || J[ca.id]).servicos = v.limparServicos(ca.servicos);
} else if (ca.op === "cobertura" && ca.id != null && ca.cobertura) {
H[ca.id] = JSON.parse(JSON.stringify(ca.cobertura)); H[ca.id].id = ca.id;
if (I.indexOf(ca.id) < 0) I.push(ca.id);
} else if (ca.op === "mover" && z[ca.id]) {
var ma = z[ca.id], na = ma.cx, oa = ma.cz;
if (ma.ima) delete ma.ima;
z[ca.id].cx = d(b(ca.cx, z[ca.id].cx));
z[ca.id].cz = d(b(ca.cz, z[ca.id].cz));
if (ma.b2 && N) N.transladar(ma, ma.cx - na, ma.cz - oa);
} else if (ca.op === "mover" && F[ca.id]) {
var pa = F[ca.id];
var qa = pa.host && ca.host && ca.host.id != null && z[ca.host.id] && z[ca.host.id].tipo === "parede" && isFinite(Number(ca.host.t)) ? ca.host : null;
if (qa) pa.host = { id: qa.id, t: Math.round(Number(qa.t) * 1e6) / 1e6 };
else if (pa.host && z[pa.host.id]) pa.host.t = v.tNaParede(z[pa.host.id], { x: b(ca.cx, 0), z: b(ca.cz, 0) });
else { delete pa.segue; pa.x = d(b(ca.cx, pa.x)); pa.z = d(b(ca.cz, pa.z)); }
} else if (ca.op === "mover" && H[ca.id]) {
var ra = H[ca.id], sa = (ra.x0 + ra.x1) / 2, ta = (ra.z0 + ra.z1) / 2, ua = b(ca.cx, sa) - sa, va = b(ca.cz, ta) - ta;
ra.x0 = d(ra.x0 + ua); ra.x1 = d(ra.x1 + ua); ra.z0 = d(ra.z0 + va); ra.z1 = d(ra.z1 + va);
(ra.planos || []).forEach(function (za) { za.cx = d(za.cx + ua); za.cz = d(za.cz + va); });
} else if (ca.op === "apagar" && z[ca.id]) {
delete z[ca.id];
A.splice(A.indexOf(ca.id), 1);
} else if (ca.op === "apagar" && F[ca.id]) {
delete F[ca.id]; G.splice(G.indexOf(ca.id), 1);
} else if (ca.op === "apagar" && H[ca.id]) {
delete H[ca.id]; I.splice(I.indexOf(ca.id), 1);
} else if (ca.op === "apagarIfc" && ca.uid) {
D[ca.uid] = { uid: ca.uid, arq: ca.arq != null ? ca.arq : null, eid: ca.eid != null ? ca.eid : null };
} else if (ca.op === "anotar" && ca.id != null && ca.texto) {
B[ca.id] = { id: ca.id, x: b(ca.x, 0), y: b(ca.y, 0), z: b(ca.z, 0),
texto: String(ca.texto).slice(0, 200) };
if (C.indexOf(ca.id) < 0) C.push(ca.id);
} else if (ca.op === "desanotar" && B[ca.id]) {
delete B[ca.id];
C.splice(C.indexOf(ca.id), 1);
} else if (ca.op === "forro" || (O.forros && O.forros[ca.id] && (ca.op === "mover" || ca.op === "apagar" || ca.op === "orcar"))) {
var wa = n(); if (!wa || !wa.aplicarOp(ca, O)) E++;
} else if (p[ca.op] || (O.p3 && O.p3[ca.id] && (ca.op === "mover" || ca.op === "apagar" || ca.op === "orcar"))) {
var xa = o(p[ca.op] || (O.p3[ca.id] === "fundacao" ? "f" : "t")); if (!xa || !xa.aplicarOp(ca, O)) E++;
} else if (R && (R.ehOp(ca.op) || ca.op === "mover" || ca.op === "apagar") && R.aplicarOp(ca, O)) {
} else if (v.opAmbiente(ca.op)) {
E++;
} else if (ca.op === "ajustarTipo" || ca.op === "marcar") {
var ya = i(); if (ya && !ya.aplicarOp(ca, O)) E++;
} else if (Q && P.aplicarOp(Q, ca)) {
} else if (!v._ext.some(function (za) { try { return !!(za.aplicar && za.aplicar(ca, O)); } catch (Aa) { return false; } })) {
E++;
}
});
v._ext.forEach(function (ca) { try { if (ca.antesNiveis) ca.antesNiveis(O, y); } catch (da) {} });
var S = (N && N.resolverNiveis) ? N.resolverNiveis({ caixas: A.map(function (ca) { return z[ca]; }), coberturas: I.map(function (ca) { return H[ca]; }) }, y) : null;
var T = 0, U = [];
G.forEach(function (ca) {
var da = F[ca];
if (da.host) {
var ea = z[da.host.id];
if (!ea || ea.tipo !== "parede") { T++; return; }
var fa = v.posicaoHospedada(ea, da.host.t);
da.x = fa.x; da.y = fa.y; da.z = fa.z; da.rotY = fa.rotY;
da.inst.Espessura_parede = ea.espessura;
if (ea.arco) da.inst.Parede_curva = 1;
}
U.push(da);
});
var V = {
caixas: A.map(function (ca) { return z[ca]; }),
familias: U, orfas: T,
coberturas: I.map(function (ca) { return H[ca]; }),
volumes: K.map(function (ca) { return J[ca]; }),
eixos: M.map(function (ca) { return L[ca]; }),
anotacoes: C.map(function (ca) { return B[ca]; }),
removidosIfc: Object.keys(D),
removidosIfcInfo: Object.keys(D).map(function (ca) { return D[ca]; }),
instalacoes: Q ? P.fechar(Q) : { trechos: [], pecas: [] },
invalidas: E
};
if (S && (S.n || S.avisos)) { V.restricoes = S; V.niveisAssinatura = N.assinaturaNiveis(y); }
var W = O.param ? i() : null; if (W) W.antesDerivar(O, V);
if (O.telhados || O.bordas) { var X = o("t"); if (X) X.fim(O, V, y); }
if (O.forros) { var Y = n(); if (Y && Y.vincular) Y.vincular(O, V); }
var Z = a.BimContorno || null; if (!Z && typeof require === "function") { try { Z = require("./bimcontorno.js"); } catch (ca) {} } if (Z && Z.lajesAntes) Z.lajesAntes(V);
var _ = a.BimIma || null; if (!_ && typeof require === "function") { try { _ = require("./bimima.js"); } catch (ca) {} } if (_ && _.antes) _.antes(V);
if (O.fundacoes) { var $ = o("f"); if ($) $.fim(O, V, y); }
if (N && N.derivar) N.derivar(V);
if (Z && Z.lajesDepois) Z.lajesDepois(V);
if (_ && _.depois) _.depois(V);
if (O.forros) { var aa = n(); if (aa) aa.fim(O, V, y); }
if (R && O.amb) R.fim(O, V, y);
if (V.forros && V.ambientes) { var ba = n(); if (ba && ba.ligarAmbientes) ba.ligarAmbientes(V); }
v._ext.forEach(function (ca) { try { if (ca.fim) ca.fim(O, V, y); } catch (da) {} });
return V;
},
vaosDasParedes: function (w, x) {
var y = {}, z = {};
if (typeof x !== "function") return z;
var A = m(w), B = A && A.escolhaAtual ? A.escolhaAtual(w) : null;
((w && w.familias) || []).forEach(function (C) {
if (!C.host) return;
if (A && C.opcaoProjeto && !A.visivel(C, w, B)) return;
var D = x(C.famId, C.tipoId, C.inst);
if (!D || !D.abertura) return;
(y[C.host.id] = y[C.host.id] || []).push({ id: C.id, t: C.host.t + (Number(D.abertura.deslocX) || 0), largura: D.abertura.largura, altura: D.abertura.altura, peitoril: D.abertura.peitoril, prof: D.abertura.profundidade });
});
((w && w.caixas) || []).forEach(function (C) {
if (C.tipo === "parede" && y[C.id]) z[C.id] = v.vaosNaParede(C, y[C.id]);
if (C.tipo === "parede") {
var D = z[C.id] && z[C.id].nichoFaces ? z[C.id].nichoFaces : null;
if (C.id != null) { if (D) s[String(C.id)] = { z: D, geo: t(C) }; else delete s[String(C.id)]; }
if (C.tipoParede && C.tipoParede.fech) { try { Object.defineProperty(C, "_fechVaos", { value: z[C.id] ? { area: b(z[C.id].areaVaos, 0), aceitos: z[C.id].aceitos || [] } : null, writable: true, configurable: true, enumerable: false }); } catch (E) {} }
if (D || C._nichos) { try { Object.defineProperty(C, "_nichos", { value: D, writable: true, configurable: true, enumerable: false }); } catch (E) {} }
}
});
return z;
},
FAMILIAS_CORTA_PISO: { "hid-ralo": 1, "hid-ralo-linear": 1, "hid-caixa-sifonada": 1 },
FOLGA_RALO: 0.003,
furosDosRalos: function (w, x) {
var y = [], z = v.FOLGA_RALO, A = 1e-6;
if (typeof x !== "function" || !w) return y;
function B(E, F, G) {
var H = false, I, J, K, L;
for (I = 0, J = G.length - 1; I < G.length; J = I++) { K = G[I]; L = G[J]; if (((K.z > F) !== (L.z > F)) && (E < (L.x - K.x) * (F - K.z) / (L.z - K.z) + K.x)) H = !H; }
return H;
}
function C(E) { return typeof E === "number" && isFinite(E) && E > 0 ? E : 0; }
var D = (w.caixas || []).filter(function (E) { return E && E.tipo === "laje" && E.contorno && E.contorno.length >= 3; });
if (!D.length) return y;
(w.familias || []).forEach(function (E) {
var F = x(E.famId, E.tipoId, E.inst);
if (!F || F.ok === false) return;
if (!v.FAMILIAS_CORTA_PISO[E.famId] && !F.cortaPiso) return;
var G = F.valores || {}, H = F.caixa, I, J;
if (C(G.Comprimento)) { I = C(G.Comprimento); J = C(G.Largura) || C(G.Profundidade); }
else { I = C(G.Largura); J = C(G.Profundidade) || I; }
if (!I || !J) { if (H && isFinite(H.x1 - H.x0) && isFinite(H.z1 - H.z0)) { I = H.x1 - H.x0; J = H.z1 - H.z0; } }
if (!(I > 0) || !(J > 0)) return;
var K = H && isFinite(H.y0) && H.y0 < 0 ? -H.y0 : (C(G.Altura) || 0.05);
var L = Number(E.x) || 0, M = Number(E.z) || 0, N = Number(E.y) || 0, O = Number(E.rotY) || 0, P = Math.cos(O), Q = Math.sin(O);
var R = I / 2 + z, S = J / 2 + z;
var T = [[-R, -S], [R, -S], [R, S], [-R, S]].map(function (U) { return { x: L + U[0] * P + U[1] * Q, z: M - U[0] * Q + U[1] * P }; });
D.forEach(function (U) {
var V = Number(U.cy) - Number(U.altura) / 2, W = Number(U.cy) + Number(U.altura) / 2;
if (!(W > N - K + A) || !(V < N + 0.001)) return;
if (!B(L, M, U.contorno)) return;
if (!T.every(function (Y) { return B(Y.x, Y.z, U.contorno); })) return;
var X = (U.furos || []).some(function (Y) {
var Z = Y && Y.pts ? Y.pts : [];
if (Z.length < 3) return false;
return T.some(function (_) { return B(_.x, _.z, Z); }) || Z.some(function (_) { return B(_.x, _.z, T); });
});
if (X) return;
y.push({ lajeId: U.id, ralo: E.id, x: L, z: M, y: N, pts: T.map(function (Y) { return { x: Y.x, z: Y.z }; }) });
});
});
return y;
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
medidaValida: function (w) {
return typeof w === "string" && (Object.prototype.hasOwnProperty.call(v.MEDIDAS_ORC, w) || /^servico:[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*$/.test(w));
},
limparServicos: function (w) {
return (Array.isArray(w) ? w : []).filter(function (x) {
return x && v.medidaValida(x.medida) && (typeof x.codigo === "string" || typeof x.codigo === "number");
}).map(function (x) {
var y = Number(x.fator), z = { codigo: String(x.codigo).trim().slice(0, 24), medida: x.medida, fator: isFinite(y) && y > 0 ? y : 1 };
if (x.rotulo) z.rotulo = String(x.rotulo).slice(0, 80);
return z;
});
},
medidasDe: function (w, x, y) {
var z = {}, A = b(x, 0), B = y ? function (T) { return T; } : d;
if (!w) return z;
var C = y && w._exato ? w._exato : null;
function D(T, U) {
if (C && typeof C[T] === "number" && isFinite(C[T])) return C[T];
var V = w[T];
if (y && U != null && isFinite(U) && (V == null || Math.abs(d(U) - Number(V)) < 1e-9)) return U;
return b(V, U);
}
if (w.tipo === "volume") {
var E = w.medidas; if (!E) return z;
z.un = 1; z.volume = B(b(E.volume, 0)); z.area = B(b(E.area, 0)); z.areaBruta = z.area;
if (E.areaProjecao != null) z.areaProjecao = B(E.areaProjecao);
if (E.comprimento != null) z.comprimento = B(E.comprimento); else if (E.altura != null) z.comprimento = B(E.altura);
if (E.comprimentoEixo != null) z.comprimentoEixo = B(E.comprimentoEixo);
return z;
}
if (w.tipo === "rodape") {
z.un = 1; z.comprimento = d(b(w.comprimento, 0)); z.area = d(b(w.area, 0)); z.areaBruta = z.area; z.volume = d(b(w.volume, 0));
return z;
}
if (w.tipo === "forro") {
z.un = 1; z.area = d(b(w.area, 0)); z.areaBruta = d(b(w.areaBruta, 0)); z.comprimento = d(b(w.perimetro, 0)); z.volume = d(b(w.volume, 0));
return z;
}
if (w.tipo === "telhado" || w.tipo === "borda" || w.tipo === "fundacao") {
var F = o(w.tipo === "fundacao" ? "f" : "t"); return F ? F.medidas(w, y) : z;
}
if (w.planos) {
z.area = B(b(w.area, 0)); z.areaProjecao = B(b(w.areaProjecao, 0)); z.volume = B(b(w.volume, 0));
z.comprimento = B(b(w.comprimentoCumeeira, 0)); z.un = 1;
return z;
}
var G = b(w.comprimento, 0), H = b(w.altura, 0), I = b(w.espessura, 0);
if (w.medidas && (w.tipo === "escada" || w.tipo === "guarda" || w.tipo === "rampa" || w.tipo === "metal")) {
var J = C && C.medidas ? C.medidas : {};
Object.keys(w.medidas).forEach(function (T) { if (typeof w.medidas[T] === "number") z[T] = B(typeof J[T] === "number" && isFinite(J[T]) ? J[T] : w.medidas[T]); });
if (z.area != null) z.areaBruta = z.area;
return z;
}
z.un = 1;
if (w.tipo === "parede") {
z.areaBruta = B(D("area", G * H)); z.area = B(z.areaBruta - A); z.volume = B(z.area * I);
z.comprimento = B(w.comprimentoLiq != null ? D("comprimentoLiq", G) : G); z.areaForma = B(2 * z.area);
var K = u(w, A);
if (K) z.areaForma = B(2 * (D("area", G * H) - K.passantes) + K.lat);
if (w.faces) {
var L = C && C.faces ? C.faces : w.faces;
var M = w.arco && w._vaosCurva && Math.abs(w._vaosCurva.areaVaos - A) < 1e-9 ? w._vaosCurva : null;
var N = u(w, A), O = N ? (N.faceAberta === "fora" ? N.aberta : N.fechada) : 0, P = N ? (N.faceAberta === "dentro" ? N.aberta : N.fechada) : 0;
z.areaFora = B(Math.max(0, b(L.fora, 0) - (M ? M.fora : A) + O)); z.areaDentro = B(Math.max(0, b(L.dentro, 0) - (M ? M.dentro : A) + P));
}
var Q = a.BimFechamento || null;
if (Q && Q.eh(w)) {
var R = Q.resumo(w, w._fechVaos && Math.abs(w._fechVaos.area - A) < 1e-9 ? w._fechVaos.aceitos : []), S = w._fechVaos && Math.abs(w._fechVaos.area - A) < 1e-9 ? 1 : (z.areaBruta > 0 ? z.area / z.areaBruta : 1);
z.area = B(R.area * S); z.volume = B(R.volume * S); delete z.areaForma; delete z.areaFora; delete z.areaDentro;
z.fechamento = R; if (R.massa != null) z.massa = B(R.massa * S);
}
} else if (w.tipo === "laje") {
z.area = B(D("area", G * I)); z.areaBruta = z.area; z.volume = B(D("volume", G * I * H));
z.comprimento = B(w.perimetro != null ? D("perimetro", 0) : 2 * (G + I));
z.areaForma = z.area;
} else if (w.tipo === "pilar") {
z.volume = B(D("volume", G * I * H)); z.comprimento = B(D("comprimentoPilar", H));
z.areaForma = B((w.perimetroSecao != null ? D("perimetroSecao", 0) : 2 * (G + I)) * z.comprimento); z.area = z.areaForma; z.areaBruta = z.areaForma;
if (w.massa != null) z.massa = B(D("massa", 0));
} else if (w.tipo === "viga") {
z.volume = B(D("volume", G * I * H)); z.comprimento = B(D("comprimentoViga", G));
z.areaForma = B(D("area", z.comprimento * (2 * H + I))); z.area = z.areaForma; z.areaBruta = z.areaForma;
if (w.massa != null) z.massa = B(D("massa", 0));
} else {
z.volume = B(G * I * H); z.comprimento = B(G); z.area = B(G * H); z.areaBruta = z.area;
}
return z;
},
qto: function (w, x) {
var y = { parede: { n: 0, area: 0, volume: 0, comprimento: 0, areaVaos: 0 },
laje: { n: 0, area: 0, volume: 0 },
pilar: { n: 0, volume: 0, comprimento: 0 },
viga: { n: 0, volume: 0, comprimento: 0, areaForma: 0 },
cobertura: { n: 0, area: 0, areaProjecao: 0, volume: 0, cumeeira: 0 },
volume: { n: 0, volume: 0, area: 0, semMedida: 0, porCategoria: {} },
familias: {},
escada: { n: 0, volume: 0, espelhos: 0, pisos: 0, areaPiso: 0 },
guarda: { n: 0, comprimento: 0, montantes: 0 },
perfis: {}, camadas: {} };
function z(D) { D = Number(D); return isFinite(D) ? D : 0; }
var A = v.vaosDasParedes(w, x), B = a.BimArq || null;
function C(D) {
if (!D.perfil || !D.material || D.material === "concreto") return false;
var E = D.material + "|" + (D.perfilRotulo || D.perfil.forma), F = y.perfis[E] || (y.perfis[E] = { material: D.material, perfil: D.perfilRotulo || D.perfil.forma, tipo: D.tipo, n: 0, comprimento: 0, volume: 0, massa: 0 });
F.n++; F.comprimento = d(F.comprimento + z(D.tipo === "pilar" ? D.comprimentoPilar : D.comprimentoViga)); F.volume = d(F.volume + z(D.volume)); F.massa = d(F.massa + z(D.massa));
return true;
}
((w && w.caixas) || []).forEach(function (D) {
if (D.tipo === "parede" && a.BimFechamento && a.BimFechamento.eh(D)) {
var E = a.BimFechamento.resumo(D, A[D.id] ? A[D.id].aceitos : []), F = D.tipoParede.rotulo, G = (y.fechamentos = y.fechamentos || {})[F] || (y.fechamentos[F] = { rotulo: F, n: 0, area: 0, pecas: 0, metros: 0, metrosTravessa: 0, metrosMoldura: 0, blocos: 0, blocosCortados: 0, volume: 0, areaPintura: 0, comp: E.comp, insumo: E.insumo });
G.n++; ["area", "pecas", "metros", "metrosTravessa", "metrosMoldura", "blocos", "blocosCortados", "volume", "areaPintura"].forEach(function (K) { G[K] = d(G[K] + z(E[K])); });
} else if (D.tipo === "parede") {
var H = A[D.id] ? A[D.id].areaVaos : 0;
y.parede.n++; y.parede.area = d(y.parede.area + z(D.area) - H);
y.parede.areaVaos = d(y.parede.areaVaos + H);
y.parede.volume = d(y.parede.volume + z(D.volume) - H * z(D.espessura));
y.parede.comprimento = d(y.parede.comprimento + z(D.comprimentoLiq != null ? D.comprimentoLiq : D.comprimento));
if (D.tipoParede && B) B.camadasDe(D, H, A[D.id] ? A[D.id].aceitos : null).forEach(function (K) {
var L = K.face + "|" + K.rotulo, M = y.camadas[L] || (y.camadas[L] = { rotulo: K.rotulo, face: K.face, servico: K.servico, area: 0, volume: 0 });
M.area = d(M.area + K.area); M.volume = d(M.volume + K.volume);
});
} else if (D.tipo === "escada") {
var I = D.medidas || {};
y.escada.n++; y.escada.volume = d(y.escada.volume + z(I.volume)); y.escada.espelhos += z(I.espelhos);
y.escada.pisos += z(I.pisos); y.escada.areaPiso = d(y.escada.areaPiso + z(I.area));
} else if (D.tipo === "guarda") {
var J = D.medidas || {};
y.guarda.n++; y.guarda.comprimento = d(y.guarda.comprimento + z(J.comprimento)); y.guarda.montantes += z(J.montantes);
} else if (D.tipo === "viga") {
y.viga.n++;
if (C(D)) { y.viga.comprimento = d(y.viga.comprimento + z(D.comprimentoViga)); return; }
y.viga.volume = d(y.viga.volume + z(D.volume));
y.viga.comprimento = d(y.viga.comprimento + z(D.comprimentoViga != null ? D.comprimentoViga : D.comprimento));
y.viga.areaForma = d(y.viga.areaForma + z(D.area));
} else if (D.tipo === "laje") {
y.laje.n++; y.laje.area = d(y.laje.area + z(D.area));
y.laje.volume = d(y.laje.volume + z(D.volume));
} else if (D.tipo === "pilar") {
y.pilar.n++;
if (C(D)) { y.pilar.comprimento = d(y.pilar.comprimento + z(D.comprimentoPilar)); return; }
y.pilar.volume = d(y.pilar.volume + z(D.volume));
y.pilar.comprimento = d(y.pilar.comprimento + z(D.comprimentoPilar != null ? D.comprimentoPilar : D.altura));
}
});
((w && w.coberturas) || []).forEach(function (D) {
y.cobertura.n++; y.cobertura.area = d(y.cobertura.area + z(D.area));
y.cobertura.areaProjecao = d(y.cobertura.areaProjecao + z(D.areaProjecao));
y.cobertura.volume = d(y.cobertura.volume + z(D.volume));
y.cobertura.cumeeira = d(y.cobertura.cumeeira + z(D.comprimentoCumeeira));
});
((w && w.familias) || []).forEach(function (D) {
var E = typeof x === "function" ? x(D.famId, D.tipoId, D.inst) : null;
if (E && E.semQuantitativo) return;
var F = D.famId + "|" + (E && E.tipo ? E.tipo.id : D.tipoId);
var G = y.familias[F] || (y.familias[F] = { famId: D.famId, tipoId: E && E.tipo ? E.tipo.id : D.tipoId, tipoNome: E && E.tipo ? E.tipo.nome : "",
descricao: E && E.quantitativo ? E.quantitativo.descricao : D.famId, unidade: E && E.quantitativo ? E.quantitativo.unidade : "un",
codigo: E && E.quantitativo ? E.quantitativo.codigo : "", n: 0, quantidade: 0, semFamilia: !E });
G.n++; G.quantidade = d(G.quantidade + (E && E.quantitativo ? z(E.quantitativo.quantidade) : 1));
});
((w && w.volumes) || []).forEach(function (D) {
y.volume.n++;
var E = y.volume.porCategoria[D.categoria] || (y.volume.porCategoria[D.categoria] = { n: 0, volume: 0, area: 0 });
E.n++;
if (!D.medidas) { y.volume.semMedida++; return; }
y.volume.volume = d(y.volume.volume + z(D.medidas.volume)); y.volume.area = d(y.volume.area + z(D.medidas.area));
E.volume = d(E.volume + z(D.medidas.volume)); E.area = d(E.area + z(D.medidas.area));
var F = "volume:" + D.categoria + "|" + D.material;
var G = y.familias[F] || (y.familias[F] = { famId: "volume:" + D.categoria, tipoId: D.material, tipoNome: D.material,
descricao: "Volume modelado — " + (r[D.categoria] || D.categoria) + " (" + D.material + ")", unidade: "m3",
codigo: (D.servicos && D.servicos[0] && D.servicos[0].codigo) || "", n: 0, quantidade: 0, semFamilia: false, volumeLivre: true });
G.n++; G.quantidade = d(G.quantidade + z(D.medidas.volume));
});
return y;
},
medirVolumes: function (w, x, y) {
var z = f(), A = { pendentes: 0, erros: [] };
((w && w.volumes) || []).forEach(function (B) {
B.malha = null; B.medidas = null; B.pendente = false; B.erro = null;
if (!z) { B.erro = "motor de volume não carregado"; A.erros.push({ id: B.id, erro: B.erro }); return; }
var C = z.avaliar(B.receita, x, y);
if (C.ok) {
B.malha = C.malha; B.medidas = z.medir(C.malha, B.receita, C.meta);
B.aguaCheia = null;
if (B.agua && g()) {
if (/^[áa]gua(\s+d[aoe]\s|$)/i.test(String(B.material || "").trim())) {
B.aguaCheia = g().cortarCorpo(C.malha, B.agua);
if (B.aguaCheia.vazia) B.malha = { v: [], f: [] };
else if (B.aguaCheia.malha) { B.malha = B.aguaCheia.malha; B.aguaCheia.malha = null; }
if (B.malha !== C.malha) { B.medidas = B.aguaCheia.vazia ? { volume: 0, area: 0 } : z.medir(B.malha, B.receita, C.meta); B.medidas.volume = B.aguaCheia.litros / 1000; }
} else B.aguaCheia = g().encher(C.malha, B.agua);
}
return;
}
if (C.pendente) { B.pendente = true; A.pendentes++; return; }
B.erro = C.erro; A.erros.push({ id: B.id, erro: C.erro });
});
return A;
},
achatar: function (w) {
var x = [];
(Array.isArray(w) ? w : []).forEach(function (y) {
if (y && y.op === "lote") { if (Array.isArray(y.ops)) y.ops.forEach(function (z) { if (!(z && z.op === "lote")) x.push(z); }); }
else x.push(y);
});
return x;
},
opVinculoValida: function (w) {
function x(y) { return (typeof y === "string" && y.length > 0) || (typeof y === "number" && isFinite(y)); }
if (!w) return false;
if (w.op === "vinculoPonta") return x(w.id) && (w.ponta === "a" || w.ponta === "b") && typeof w.solto === "boolean";
if (w.op === "vinculoDesatualizar") return Array.isArray(w.ids) && w.ids.length > 0 && w.ids.length <= 500 && w.ids.every(x) &&
(w.motivo == null || (typeof w.motivo === "string" && w.motivo.length <= 300)) && (w.em == null || (typeof w.em === "string" && w.em.length <= 40));
return false;
},
opElevarValida: function (w) {
function x(y) { return (typeof y === "string" && y.length > 0 && y.length <= 120) || (typeof y === "number" && isFinite(y)); }
if (!w || w.op !== "elevar") return false;
return Array.isArray(w.ids) && w.ids.length > 0 && w.ids.length <= 5000 && w.ids.every(x) &&
typeof w.dy === "number" && isFinite(w.dy) && Math.abs(w.dy) > 1e-9 && Math.abs(w.dy) <= 200 &&
(w.so == null || w.so === "topo") &&
Object.keys(w).every(function (y) { return y === "op" || y === "ids" || y === "dy" || y === "so"; });
},
opParamValida: function (w) {
function x(D) { return D === null || typeof D === "string" || typeof D === "boolean" || (typeof D === "number" && isFinite(D)); }
function y(D) { return !!D && typeof D === "object" && !Array.isArray(D) && Object.keys(D).length > 0 && Object.keys(D).every(function (E) { return x(D[E]); }); }
function z(D) { return (typeof D === "string" && D.length > 0) || (typeof D === "number" && isFinite(D)); }
if (!w) return false;
if (w.op === "ajustarTipo") {
if (typeof w.categoria !== "string" || !w.categoria || !z(w.tipoId)) return false;
if (w.nome != null && typeof w.nome !== "string") return false;
if (w.valores != null && !y(w.valores)) return false;
if (w.ids != null && !(Array.isArray(w.ids) && w.ids.length > 0 && w.ids.every(z))) return false;
if (w.apagar != null) return w.apagar === true && w.nome == null && w.valores == null && w.ids == null;
return w.nome != null || w.valores != null || w.ids != null;
}
if (w.op === "marcar") {
if (w.marcas != null) return w.id == null && y(w.marcas) && Object.keys(w.marcas).every(function (D) { return typeof w.marcas[D] === "string"; });
if (!z(w.id)) return false;
var A = false;
for (var B = 0, C = ["marca", "comentarios", "imagem", "faseCriada", "faseDemolida", "materialProj"]; B < C.length; B++) {
if (w[C[B]] == null) continue;
if (typeof w[C[B]] !== "string") return false;
A = true;
}
if (w.params != null) { if (!y(w.params)) return false; A = true; }
return A;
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
medidaAmbienteValida: function (w) {
return typeof w === "string" && (Object.prototype.hasOwnProperty.call(v.MEDIDAS_AMBIENTE, w) || Object.prototype.hasOwnProperty.call(v.MEDIDAS_AMBIENTE_REG, w));
},
ACABS_AMBIENTE: ["piso", "base", "parede", "forro"],
limparServicosAmbiente: function (w) {
return (Array.isArray(w) ? w : []).filter(function (x) {
return x && typeof x === "object" && !Array.isArray(x) && (typeof x.codigo === "string" || typeof x.codigo === "number") &&
v.medidaAmbienteValida(x.medida);
}).slice(0, 16).map(function (x) {
var y = Number(x.fator), z = { codigo: String(x.codigo).trim().slice(0, 24), medida: x.medida, fator: isFinite(y) && y > 0 ? Math.round(y * 1e6) / 1e6 : 1 };
if (v.ACABS_AMBIENTE.indexOf(x.acab) >= 0) z.acab = x.acab;
if (x.rotulo) z.rotulo = String(x.rotulo).slice(0, 80);
return z;
}).filter(function (x) { return x.codigo.length > 0; });
},
partePisoValida: function (w) {
function x(y, z, A) { return typeof y === "string" && y.length <= z && (A || y.trim().length > 0); }
return !!w && typeof w === "object" && !Array.isArray(w) && x(w.id, 24) && /^[A-Za-z][A-Za-z0-9_-]*$/.test(w.id) && x(w.material, 120) &&
(w.forma == null || (x(w.forma, 6000, true) && /^[-+rcepLAS0-9 .;]*$/.test(w.forma))) && (w.rev == null || x(w.rev, 2000, true)) && (w.codigo == null || x(w.codigo, 24, true)) &&
Object.keys(w).every(function (y) { return y === "id" || y === "material" || y === "forma" || y === "rev" || y === "codigo"; });
},
REGRAS_AMBIENTE: ["face", "centro", "nucleo", "centroNucleo"],
opAmbiente: function (w) { return w === "ambiente" || w === "ajustarAmbiente" || w === "separador" || w === "delimitar" || w === "ambienteRegra"; },
opAmbienteValida: function (w) {
function x(C) { return typeof C === "number" && isFinite(C); }
function y(C) { return C === null || typeof C === "string" || typeof C === "boolean" || x(C); }
function z(C) { return (typeof C === "string" && C.length > 0) || x(C); }
function A(C, D) {
var E = v.CAMPOS_AMBIENTE[C]; if (!E) return false;
if (D === null) return C !== "ponto";
if (E[0] === "texto") return typeof D === "string" && D.length <= 2000;
if (E[0] === "medida") return x(D) && Math.abs(D) <= E[1];
if (E[0] === "nivel") return typeof D === "string" || x(D);
if (E[0] === "ponto") return !!D && typeof D === "object" && !Array.isArray(D) && x(D.x) && x(D.z);
if (E[0] === "mapa") return !!D && typeof D === "object" && !Array.isArray(D) && Object.keys(D).every(function (G) { return y(D[G]); });
if (E[0] === "servicos") return Array.isArray(D) && D.length <= E[1] && D.every(function (G) {
return !!G && typeof G === "object" && !Array.isArray(G) && Object.keys(G).every(function (H) { return y(G[H]); }) &&
(typeof G.codigo === "string" || x(G.codigo)) && String(G.codigo).length <= 24 &&
v.medidaAmbienteValida(G.medida) && (G.fator == null || (x(G.fator) && G.fator > 0)) &&
(G.acab == null || v.ACABS_AMBIENTE.indexOf(G.acab) >= 0);
});
if (E[0] === "partes") { var F = {}; return Array.isArray(D) && D.length <= E[1] && D.every(function (G) { if (!v.partePisoValida(G) || F[G.id]) return false; F[G.id] = 1; return true; }); }
return false;
}
if (!w || !v.opAmbiente(w.op)) return false;
if (w.op === "ambienteRegra") return v.REGRAS_AMBIENTE.indexOf(w.regra) >= 0;
if (!z(w.id)) return false;
if (w.op === "delimitar") return typeof w.delimita === "boolean";
if (w.op === "separador") return x(w.x0) && x(w.z0) && x(w.x1) && x(w.z1) && Math.sqrt(Math.pow(w.x1 - w.x0, 2) + Math.pow(w.z1 - w.z0, 2)) > 0.05 &&
(w.nivelId == null || typeof w.nivelId === "string" || x(w.nivelId)) && (w.acompanhar == null || typeof w.acompanhar === "boolean");
if (w.op === "ambiente") {
if (!A("ponto", w.ponto)) return false;
return Object.keys(w).every(function (C) { return C === "op" || C === "id" || (C !== "params" && A(C, w[C])); });
}
var B = w.campos;
if (!B || typeof B !== "object" || Array.isArray(B) || !Object.keys(B).length) return false;
return Object.keys(B).every(function (C) { return A(C, B[C]); });
},
opTerrenoValida: function (w) {
function x(F) { return typeof F === "number" && isFinite(F); }
function y(F) { return !!F && typeof F === "object" && !Array.isArray(F); }
function z(F) { return y(F) && x(F.x) && x(F.z) && Math.abs(F.x) <= 1e6 && Math.abs(F.z) <= 1e6; }
function A(F) { return z(F) && x(F.y) && Math.abs(F.y) <= 1e4; }
function B(F, G) { return typeof F === "string" && F.length <= (G || 80); }
var C = { topossolido: { pontos: function (F) { return Array.isArray(F) && F.length >= 3 && F.length <= 5000 && F.every(A); }, nome: B, material: B,
espessura: function (F) { return x(F) && F >= 0.05 && F <= 100; }, passoCurvas: function (F) { return x(F) && F >= 0.05 && F <= 50; },
rotularMestras: function (F) { return typeof F === "boolean"; }, origem: function (F) { return F === "pontos" || F === "dxf" || F === "csv"; },
quebras: function (F) { return Array.isArray(F) && F.length <= 200 && F.every(function (G) { return y(G) && Array.isArray(G.pts) && G.pts.length >= 2 && G.pts.length <= 2000 && G.pts.every(A) && (G.tipo == null || B(G.tipo, 20)) && (G.id == null || B(G.id, 80) || x(G.id)); }); },
limite: function (F) { return Array.isArray(F) && F.length >= 3 && F.length <= 2000 && F.every(z); },
ilhas: function (F) { return Array.isArray(F) && F.length <= 100 && F.every(function (G) { return y(G) && Array.isArray(G.pts) && G.pts.length >= 3 && G.pts.length <= 2000 && G.pts.every(z); }); },
papel: function (F) { return F === "existente" || F === "projeto" || F === "final" || F === "camada"; },
geo: function (F) {
if (!y(F)) return false; var G = Object.keys(F); if (G.length > 40) return false;
return G.every(function (H) { var I = F[H]; return /^[A-Za-z0-9_]{1,40}$/.test(H) && (x(I) || typeof I === "boolean" || B(I, 800)); });
} },
subregiao: { topoId: function (F) { return B(F, 120) || x(F); }, contorno: function (F) { return Array.isArray(F) && F.length >= 3 && F.length <= 500 && F.every(z); }, material: B, nome: B },
plataforma: { topoId: function (F) { return B(F, 120) || x(F); }, contorno: function (F) { return Array.isArray(F) && F.length >= 3 && F.length <= 500 && F.every(z); },
nivelId: function (F) { return (typeof F === "string" && F.length > 0 && F.length <= 120) || x(F); }, base: function (F) { return x(F) && Math.abs(F) <= 1e4; },
deslocNivel: function (F) { return x(F) && Math.abs(F) <= 1000; }, nome: B,
talude: function (F) { var G = { ativo: function (I) { return typeof I === "boolean"; }, corteH: function (I) { return x(I) && I >= 0.1 && I <= 20; }, aterroH: function (I) { return x(I) && I >= 0.1 && I <= 20; },
bAlturaH: function (I) { return x(I) && (I === 0 || (I >= 0.5 && I <= 50)); }, bLargura: function (I) { return x(I) && (I === 0 || (I >= 0.1 && I <= 20)); },
passoLeque: function (I) { return x(I) && I >= 1 && I <= 45; }, espacamento: function (I) { return x(I) && I >= 0.1 && I <= 10; } };
if (!y(F)) return false; for (var H in F) { if (!F.hasOwnProperty(H) || !G.hasOwnProperty(H) || !G[H](F[H])) return false; } return true; },
fh: function (F) { return x(F) && F >= 0.3 && F <= 3; }, espessuraVegetal: function (F) { return x(F) && F >= 0 && F <= 2; }, passoSecao: function (F) { return x(F) && F >= 1 && F <= 500; },
dmtBotaFora: function (F) { return x(F) && F >= 0 && F <= 1e6; }, dmtEmprestimo: function (F) { return x(F) && F >= 0 && F <= 1e6; } },
divisa: { contorno: function (F) { return Array.isArray(F) && F.length >= 3 && F.length <= 500 && F.every(z); }, nome: B },
implantacao: { anguloNorte: function (F) { return x(F) && Math.abs(F) <= 3600; }, lat: function (F) { return x(F) && Math.abs(F) <= 90; }, lon: function (F) { return x(F) && Math.abs(F) <= 180; },
elevacao: function (F) { return x(F) && Math.abs(F) <= 1e4; }, local: function (F) { return B(F, 200); } },
compTerreno: { tipoComp: function (F) { return B(F, 40); }, x: function (F) { return x(F) && Math.abs(F) <= 1e6; }, z: function (F) { return x(F) && Math.abs(F) <= 1e6; },
rotY: x, altura: function (F) { return x(F) && F > 0 && F <= 100; } },
rotuloCurvas: { topoId: function (F) { return B(F, 120) || x(F); }, a: z, b: z } };
if (!w || !C[w.op] || w.id == null || (typeof w.id !== "string" && !x(w.id))) return false;
var D = C[w.op];
for (var E in w) {
if (!w.hasOwnProperty(E) || E === "op" || E === "id") continue;
if (!D.hasOwnProperty(E)) return false;
if (w[E] !== null && !D[E](w[E])) return false;
}
return true;
},
opForroValida: function (w) {
function x(I) { return typeof I === "number" && isFinite(I); }
function y(I) { return !!I && typeof I === "object" && !Array.isArray(I); }
function z(I) { return y(I) && x(I.x) && x(I.z); }
function A(I) { return Array.isArray(I) && I.length >= 3 && I.length <= 500 && I.every(z); }
function B(I) { return (I.pr == null || (typeof I.pr === "string" && I.pr.length > 0 && I.pr.length <= 120) || x(I.pr)) && (I.pf == null || I.pf === "externa" || I.pf === "eixo" || I.pf === "interna") && (I.po == null || (x(I.po) && Math.abs(I.po) <= 10)); }
if (!w || w.op !== "forro" || w.id == null || (typeof w.id !== "string" && !x(w.id))) return false;
if (w.contorno != null && w.ponto != null) return false;
var C = false, D = { base: [-10000, 10000], deslocNivel: [-200, 200], inclinacao: [0, 60], dirInclinacao: [-3600, 3600] };
if (w.contorno !== undefined) { if (w.contorno !== null && !(A(w.contorno) && w.contorno.every(B))) return false; C = true; }
if (w.ponto !== undefined) { if (w.ponto !== null && !z(w.ponto)) return false; C = true; }
if (w.furos !== undefined) {
if (w.furos !== null && !(Array.isArray(w.furos) && w.furos.length <= 100 && w.furos.every(function (I) { return y(I) && A(I.pts); }))) return false;
C = true;
}
if (w.nivelId !== undefined) { if (w.nivelId !== null && !(typeof w.nivelId === "string" && w.nivelId.length > 0 && w.nivelId.length <= 120) && !x(w.nivelId)) return false; C = true; }
for (var E in D) {
if (!D.hasOwnProperty(E) || w[E] === undefined) continue;
if (w[E] !== null && !(x(w[E]) && w[E] >= D[E][0] && w[E] <= D[E][1])) return false;
C = true;
}
if (w.tipoId !== undefined) { if (w.tipoId !== null && !(typeof w.tipoId === "string" && w.tipoId.length > 0 && w.tipoId.length <= 60)) return false; C = true; }
if (w.telhado !== undefined) { if (w.telhado !== null && !((typeof w.telhado === "string" && w.telhado.length > 0 && w.telhado.length <= 120) || x(w.telhado))) return false; C = true; }
if (w.delimitaAmbiente !== undefined) { if (w.delimitaAmbiente !== null && typeof w.delimitaAmbiente !== "boolean") return false; C = true; }
if (w.tipoForro !== undefined) {
if (w.tipoForro !== null) {
if (!y(w.tipoForro) || !Array.isArray(w.tipoForro.camadas) || !w.tipoForro.camadas.length || w.tipoForro.camadas.length > 12) return false;
var F = 0;
for (var G = 0; G < w.tipoForro.camadas.length; G++) {
var H = w.tipoForro.camadas[G];
if (!y(H) || !x(H.e) || !(H.e > 0 && H.e <= 0.5)) return false;
if ((H.rotulo != null && typeof H.rotulo !== "string") || (H.material != null && typeof H.material !== "string")) return false;
F += H.e;
}
if (!(F <= 0.6)) return false;
if ((w.tipoForro.id != null && typeof w.tipoForro.id !== "string") || (w.tipoForro.rotulo != null && typeof w.tipoForro.rotulo !== "string")) return false;
}
C = true;
}
return C;
},
opP10Valida: function (w) {
function x(I) { return typeof I === "number" && isFinite(I); }
function y(I) { return (typeof I === "string" && I.length > 0 && I.length <= 120) || x(I); }
function z(I, J) { return typeof I === "string" && I.trim().length > 0 && I.length <= (J || 80); }
function A(I) { return Array.isArray(I) && I.length > 0 && I.length <= 2000 && I.every(y); }
function B(I, J) { return !!I && typeof I === "object" && !Array.isArray(I) && Object.keys(I).every(function (K) { return K.length > 0 && J(I[K]); }); }
if (!w) return false;
if (w.op === "fases") {
if (!Array.isArray(w.lista) || !w.lista.length || w.lista.length > 20) return false;
var C = {};
for (var D = 0; D < w.lista.length; D++) {
var E = w.lista[D];
if (!z(E, 40) || E.trim() === "Nenhum" || C[E.trim()]) return false;
C[E.trim()] = 1;
}
if (w.renomear != null && !B(w.renomear, function (I) { return z(I, 40); })) return false;
if (w.demolicao != null && !B(w.demolicao, function (I) { return I === null || (typeof I === "string" && I.length <= 24); })) return false;
if (w.reforma != null && typeof w.reforma !== "boolean") return false;
if (w.pisoManter != null && !(Array.isArray(w.pisoManter) && w.pisoManter.length <= 2000 && w.pisoManter.every(y))) return false;
return true;
}
if (w.op === "grupo") {
if (!y(w.id)) return false;
var F = w.acao, G = w.inst == null || y(w.inst);
if (["dx", "dz", "dy"].some(function (I) { return w[I] != null && !x(w[I]); })) return false;
if (w.nivelId != null && !y(w.nivelId)) return false;
if (F === "criar") return z(w.nome) && A(w.membros);
if (F === "colar") return y(w.inst);
if (F === "editar") return (w.nome == null || z(w.nome)) && (w.membros == null || A(w.membros)) && (w.nome != null || w.membros != null);
if (F === "moverInst") return y(w.inst) && x(w.dx) && x(w.dz);
if (F === "apagarInst") return y(w.inst);
if (F === "desagrupar" || F === "apagar") return G;
return false;
}
if (w.op === "opcoes") {
var H = w.acao;
if (H === "retirar") return A(w.ids);
if (!y(w.id)) return false;
if (H === "conjunto") return z(w.nome);
if (H === "opcao") return y(w.conjunto) && z(w.nome) && (w.principal == null || typeof w.principal === "boolean");
if (H === "incluir") return A(w.ids);
return H === "principal" || H === "apagar" || H === "aceitar";
}
return false;
},
opP3Valida: function (w) {
if (!w || !p[w.op] || w.id == null || (typeof w.id !== "string" && !(typeof w.id === "number" && isFinite(w.id)))) return false;
var x = o(p[w.op]);
if (x && x.opValida) return x.opValida(w);
function y(z, A) { if (Array.isArray(z)) return A < 1 && z.every(function (B) { return !Array.isArray(B) && y(B, A + 1); }); if (z && typeof z === "object") return Object.keys(z).every(function (B) { return y(z[B], A); }); return true; }
return Object.keys(w).every(function (z) { return y(w[z], 0); });
},
sanear: function (w) {
w = (Array.isArray(w) ? w : []).map(function (B) {
if (!B || B.op !== "lote") return B;
if (B.id == null || !Array.isArray(B.ops)) return null;
var C = v.sanear(B.ops.filter(function (G) { return !(G && G.op === "lote"); }));
if (!C.length) return null;
var D = { op: "lote", id: B.id, ops: C };
if (B.origem) D.origem = String(B.origem).slice(0, 20);
if (B.pedido) D.pedido = String(B.pedido).slice(0, 300);
if (B.nivelMover && typeof B.nivelMover === "object" && B.nivelMover.antes && B.nivelMover.depois) {
var E = { antes: {}, depois: {} };
["antes", "depois"].forEach(function (G) { Object.keys(B.nivelMover[G] || {}).slice(0, 200).forEach(function (H) { var I = Number(B.nivelMover[G][H]); if (isFinite(I) && Math.abs(I) < 1e4) E[G][String(H).slice(0, 120)] = I; }); });
if (Object.keys(E.antes).length) D.nivelMover = E;
}
if (Array.isArray(B.vistaMuda)) {
var F = B.vistaMuda.filter(function (G) { return !!G && G.a === "vistas" && typeof G.k === "string" && /^d2v-/.test(G.k); }).slice(0, 4);
if (F.length) D.vistaMuda = F;
}
return D;
});
function x(B) { return typeof B === "number" && isFinite(B); }
function y(B) {
return !!B && typeof B === "object" && typeof B.tipo === "string" &&
x(B.cx) && x(B.cy) && x(B.cz) &&
x(B.comprimento) && B.comprimento > 0 &&
x(B.altura) && B.altura > 0 &&
x(B.espessura) && B.espessura > 0 &&
x(B.rotY) &&
(B.arco == null || (!!B.arco.m && x(B.arco.m.x) && x(B.arco.m.z) && (!l() || l().validar(B).ok)));
}
var z = e(), A = {};
return (Array.isArray(w) ? w : []).filter(function (B) {
if (!B) return false;
if (B.id == null && B.novos && (B.op === "matriz" || (B.op === "transformar" && B.copia))) {
var C = JSON.stringify(B);
if (A[C]) return false;
A[C] = 1;
}
if (B.op === "lote") return true;
if (z && z.ehOp(B.op)) return z.opValida(B);
if (B.op === "criar") return B.id != null && y(B.caixa);
if (B.op === "mover" || B.op === "apagar" || B.op === "desanotar") return B.id != null;
if (B.op === "apagarIfc") return typeof B.uid === "string" && B.uid.length > 0;
if (B.op === "anotar") return B.id != null && B.texto != null && String(B.texto).length > 0;
if (B.op === "familia") return B.id != null && typeof B.famId === "string" && B.famId.length > 0 &&
(B.host ? (B.host.id != null && x(B.host.t)) : (x(B.x) && x(B.z))) && (B.inst == null || typeof B.inst === "object");
if (B.op === "instancia") return B.id != null && (B.famId == null || (typeof B.famId === "string" && B.famId.length > 0)) && (B.x == null || x(B.x)) && (B.z == null || x(B.z)) &&
(B.tipoId != null || B.famId != null || (B.inst && typeof B.inst === "object") || x(B.rotY) || x(B.y) || B.nivelId !== undefined);
if (B.op === "orcar") return B.id != null && Array.isArray(B.servicos) && B.servicos.every(function (G) {
return !!G && (typeof G.codigo === "string" || typeof G.codigo === "number") && v.medidaValida(G.medida) &&
(G.fator == null || (x(G.fator) && G.fator > 0));
});
if (B.op === "volume") {
if (B.id == null || !B.volume || typeof B.volume !== "object" || !B.volume.receita) return false;
var D = f();
return D ? D.receitaValida(B.volume.receita) : typeof B.volume.receita.forma === "string";
}
if (B.op === "volBool") return B.id != null && B.ferramenta != null && B.ferramenta !== B.id && (B.tipo === "uniao" || B.tipo === "subtracao" || B.tipo === "intersecao");
if (B.op === "volEmpurrar") return B.id != null && Array.isArray(B.ponto) && B.ponto.length === 3 && B.ponto.every(x) &&
Array.isArray(B.normal) && B.normal.length === 3 && B.normal.every(x) && x(B.dist) && B.dist !== 0;
if (B.op === "volProps") return B.id != null && (B.categoria != null || B.material != null || B.nome != null || B.agua !== undefined);
if (B.op === "eixo") return B.id != null && !!B.eixo && x(B.eixo.x0) && x(B.eixo.z0) && x(B.eixo.x1) && x(B.eixo.z1) &&
Math.sqrt(Math.pow(B.eixo.x1 - B.eixo.x0, 2) + Math.pow(B.eixo.z1 - B.eixo.z0, 2)) > 0.05;
if (B.op === "renomear") return B.id != null && typeof B.nome === "string" && B.nome.trim().length > 0;
if (B.op === "furo") return B.id != null && Array.isArray(B.furo) && B.furo.length >= 3 && B.furo.every(function (G) { return !!G && x(G.x) && x(G.z); });
if (B.op === "ajustar") return B.id != null && !!B.campos && typeof B.campos === "object" && !Array.isArray(B.campos) && Object.keys(B.campos).length > 0 &&
Object.keys(B.campos).every(function (G) { return ["anexarTopo", "anexarTelhado", "unir", "inverterFaces", "juntaCanto", "tipoParede", "tipoLaje", "perfil", "material", "escada", "guarda", "restricoes",
"linhaLoc", "virar", "uniao", "estrut", "rampa", "contorno", "tipoPiso", "blocosPlanta", "fechamento"].indexOf(G) >= 0; }) &&
(B.campos.restricoes == null || (typeof B.campos.restricoes === "object" && !Array.isArray(B.campos.restricoes))) &&
(B.campos.contorno == null || (Array.isArray(B.campos.contorno) && B.campos.contorno.length >= 3 && B.campos.contorno.length <= 500 && B.campos.contorno.every(function (G) { return G && x(G.x) && x(G.z) && (G.pr == null || (typeof G.pr === "string" && G.pr.length > 0 && G.pr.length <= 120) || x(G.pr)) && (G.pf == null || G.pf === "externa" || G.pf === "eixo" || G.pf === "interna") && (G.po == null || (x(G.po) && Math.abs(G.po) <= 10)); })));
if (B.op === "ajustarTipo" || B.op === "marcar") return v.opParamValida(B);
if (B.op === "unirGeometria" || B.op === "desunirGeometria" || B.op === "alternarUniao") return ["a", "b"].every(function (G) { return (typeof B[G] === "string" && B[G].length > 0) || x(B[G]); }) && String(B.a) !== String(B.b);
if (v.opAmbiente(B.op)) return v.opAmbienteValida(B);
if (B.op === "vinculoPonta" || B.op === "vinculoDesatualizar") return v.opVinculoValida(B);
if (B.op === "elevar") return v.opElevarValida(B);
if (B.op === "forro") return v.opForroValida(B);
if (B.op === "fases" || B.op === "grupo" || B.op === "opcoes") return v.opP10Valida(B);
if (/^(topossolido|subregiao|plataforma|divisa|implantacao|compTerreno|rotuloCurvas)$/.test(B.op)) return v.opTerrenoValida(B);
if (p[B.op]) return v.opP3Valida(B);
if (B.op === "cobertura") return B.id != null && !!B.cobertura && Array.isArray(B.cobertura.planos) && B.cobertura.planos.length > 0 &&
B.cobertura.planos.every(function (G) { return x(G.cx) && x(G.cy) && x(G.cz) && G.comprimento > 0 && G.largura > 0 && G.espessura > 0 && x(G.rotX) && x(G.rotY); });
for (var E = 0; E < v._ext.length; E++) {
var F; try { F = v._ext[E].valida ? v._ext[E].valida(B) : undefined; } catch (G) { F = false; }
if (F !== undefined) return !!F;
}
return false;
});
}
};
a.BimEdit = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : globalThis);
