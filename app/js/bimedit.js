/*RA:a12a5f0f8618a8a008744c68eada6d06:af01be8afaf78476d7b4306f1f526a5b*/
(function (a) {
"use strict";
function b(x, y) { var z = Number(x); return isFinite(z) ? z : y; }
function c() { if (a.CorAntesFam) return a.CorAntesFam; if (typeof require === "function") { try { return require("./corantesfam.js"); } catch (x) {} } return null; }
function d(x) { return Math.round(x * 10000) / 10000; }
function e() {
if (a.BimInst) return a.BimInst;
if (typeof require === "function") { try { return require("./biminst.js"); } catch (x) {} }
return null;
}
function f() {
if (a.BimVolume) return a.BimVolume;
if (typeof require === "function") { try { return require("./bimvolume.js"); } catch (x) {} }
return null;
}
function g() {
if (a.BimAgua) return a.BimAgua;
if (typeof require === "function") { try { return require("./bimagua.js"); } catch (x) {} }
return null;
}
function h(x) {
var y = {}, z = ["altura", "litros", "pct"].filter(function (A) { return x && x[A] != null && x[A] !== "" && isFinite(Number(x[A])); })[0];
if (z) y[z] = Number(x[z]);
return y;
}
function i() {
if (a.BimParam) return a.BimParam;
if (typeof require === "function") { try { return require("./bimparam.js"); } catch (x) {} }
return null;
}
function j(x) { return a.BimRefaz && a.BimRefaz.clonaJson ? a.BimRefaz.clonaJson(x) : JSON.parse(JSON.stringify(x)); }
function k() {
if (a.BimAmbiente) return a.BimAmbiente;
if (typeof require === "function") { try { return require("./bimambiente.js"); } catch (x) {} }
return null;
}
function l() {
if (a.BimEstrut) return a.BimEstrut;
if (typeof require === "function") { try { return require("./bimestrut.js"); } catch (x) {} }
return null;
}
function m() {
if (a.BimCurva) return a.BimCurva;
if (typeof require === "function") { try { return require("./bimcurva.js"); } catch (x) {} }
return null;
}
function n(x) {
if (!x || !x.opcoes || !Array.isArray(x.opcoes.conjuntos) || !x.opcoes.conjuntos.length) return null;
if (a.BimOpcoes) return a.BimOpcoes;
if (typeof require === "function") { try { return require("./bimopcoes.js"); } catch (y) {} }
return null;
}
function o() {
if (a.BimForro) return a.BimForro;
if (typeof require === "function") { try { return require("./bimforro.js"); } catch (x) {} }
return null;
}
function p(x) {
var y = x === "f" ? "BimFundacao" : "BimTelhado", z = x === "f" ? "./bimfundacao.js" : "./bimtelhado.js";
if (a[y]) return a[y];
if (typeof require === "function") { try { return require(z); } catch (A) {} }
return null;
}
var q = { telhado: "t", borda: "t", fundacao: "f" };
var r = { generico: "IFCBUILDINGELEMENTPROXY", parede: "IFCWALL", laje: "IFCSLAB", pilar: "IFCCOLUMN", viga: "IFCBEAM", cobertura: "IFCROOF" };
var s = { generico: "Genérico", parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", cobertura: "Cobertura" };
var t = {};
function u(x) { return [b(x.comprimento, 0), b(x.altura, 0), b(x.espessura, 0)].join("|"); }
function v(x, y) {
if (!x) return null;
var z = x._nichos;
if (!z && x.id != null) { var A = t[String(x.id)]; if (A && A.geo === u(x)) z = A.z; }
return z && Math.abs(b(y, 0) - z.av) < 1e-9 ? z : null;
}
var w = {
nichoDe: v,
parede: function (x, y, z, A, B) {
var C = y.x - x.x, D = y.z - x.z;
var E = Math.sqrt(C * C + D * D);
if (!(E > 0.01)) return null;
if (!(E <= 1e4) || !isFinite(x.x + x.z + y.x + y.z)) return null;
z = b(z, 0.15); A = b(A, 2.8); B = b(B, 0);
if (!(z > 0) || !(A > 0)) return null;
return {
tipo: "parede", ifc: "IFCWALL",
cx: d((x.x + y.x) / 2), cy: d(B + A / 2), cz: d((x.z + y.z) / 2),
comprimento: d(E), altura: d(A), espessura: d(z),
rotY: d(Math.atan2(-D, C)),
area: d(E * A),
volume: d(E * A * z)
};
},
paredeCurva: function (x, y, z, A, B, C) {
var D = m(); return D ? D.parede(x, y, z, A, B, C) : null;
},
laje: function (x, y, z, A) {
var B = Math.abs(y.x - x.x), C = Math.abs(y.z - x.z);
if (!(B > 0.05) || !(C > 0.05)) return null;
z = b(z, 0.10); A = b(A, 0);
if (!(z > 0)) return null;
return {
tipo: "laje", ifc: "IFCSLAB",
cx: d((x.x + y.x) / 2), cy: d(A - z / 2), cz: d((x.z + y.z) / 2),
comprimento: d(B), altura: d(z), espessura: d(C),
rotY: 0,
area: d(B * C),
volume: d(B * C * z)
};
},
pilar: function (x, y, z, A) {
if (!x || !isFinite(Number(x.x)) || !isFinite(Number(x.z))) return null;
y = b(y, 0.20); z = b(z, 2.8); A = b(A, 0);
if (!(y > 0.02) || !(z > 0)) return null;
return {
tipo: "pilar", ifc: "IFCCOLUMN",
cx: d(x.x), cy: d(A + z / 2), cz: d(x.z),
comprimento: d(y), altura: d(z), espessura: d(y),
rotY: 0,
area: d(y * y),
volume: d(y * y * z),
comprimentoPilar: d(z)
};
},
eixoDaCaixa: function (x) {
var y = Math.cos(x.rotY), z = Math.sin(x.rotY), A = x.comprimento / 2;
return [
{ x: d(x.cx - A * y), z: d(x.cz + A * z) },
{ x: d(x.cx + A * y), z: d(x.cz - A * z) }
];
},
viga: function (x, y, z, A, B) {
var C = y.x - x.x, D = y.z - x.z;
var E = Math.sqrt(C * C + D * D);
if (!(E > 0.05)) return null;
z = b(z, 0.14); A = b(A, 0.40); B = b(B, 2.8);
if (!(z > 0.02) || !(A > 0.02)) return null;
return {
tipo: "viga", ifc: "IFCBEAM",
cx: d((x.x + y.x) / 2), cy: d(B - A / 2), cz: d((x.z + y.z) / 2),
comprimento: d(E), altura: d(A), espessura: d(z),
rotY: d(Math.atan2(-D, C)),
area: d(E * (2 * A + z)),
volume: d(E * A * z),
comprimentoViga: d(E)
};
},
cobertura: function (x, y, z) {
z = z || {};
var A = Math.min(x.x, y.x), B = Math.max(x.x, y.x), C = Math.min(x.z, y.z), D = Math.max(x.z, y.z);
var E = B - A, F = D - C;
if (!(E > 0.3) || !(F > 0.3)) return null;
var G = z.aguas === 1 ? 1 : 2, H = b(z.inclinacao, 30) / 100, I = Math.max(0, b(z.beiral, 0.5)), J = b(z.espessura, 0.08), K = b(z.base, 2.8);
if (!(H > 0) || H > 3 || !(J > 0)) return null;
var L = z.cumeeira === "x" || z.cumeeira === "z" ? z.cumeeira : (E >= F ? "x" : "z");
var M = L === "x" ? E : F, N = L === "x" ? F : E, O = L === "x" ? 0 : Math.PI / 2;
var P = (A + B) / 2, Q = (C + D) / 2, R = Math.atan(H), S = [];
function T(Y, Z, _, $) {
var aa = _ / Math.cos(R);
S.push({ cx: d(P + Y * Math.sin(O)), cy: d(Z), cz: d(Q + Y * Math.cos(O)),
comprimento: d(M + 2 * I), largura: d(aa), espessura: d(J), rotY: d(O), rotX: d($ * R), area: d((M + 2 * I) * aa) });
}
var U;
if (G === 2) {
var V = N / 2 + I; U = K + (N / 2) * H;
T(+V / 2, U - (V / 2) * H, V, +1);
T(-V / 2, U - (V / 2) * H, V, -1);
} else {
var W = N + 2 * I; U = K + N * H;
T(0, K + (N / 2) * H, W, +1);
}
var X = 0; S.forEach(function (Y) { X += Y.area; });
return { tipo: "cobertura", ifc: "IFCROOF", aguas: G, inclinacao: d(H * 100), beiral: d(I), espessura: d(J), base: d(K),
eixo: L, x0: d(A), x1: d(B), z0: d(C), z1: d(D), cumeeira: d(U), planos: S,
area: d(X), areaProjecao: d((E + 2 * I) * (F + 2 * I)), volume: d(X * J), comprimentoCumeeira: d(G === 2 ? M + 2 * I : 0) };
},
posicaoHospedada: function (x, y) {
var z = x && x.arco ? m() : null; if (z) { var A = z.posicaoHospedada(x, y); if (A) return A; }
var B = Math.cos(x.rotY), C = Math.sin(x.rotY);
return { x: d(x.cx + y * B), y: d(x.cy - x.altura / 2), z: d(x.cz - y * C), rotY: x.rotY };
},
tNaParede: function (x, y) {
var z = x && x.arco ? m() : null; if (z) return z.tNaParede(x, y);
var A = Math.cos(x.rotY), B = Math.sin(x.rotY);
return d((y.x - x.cx) * A - (y.z - x.cz) * B);
},
vaosNaParede: function (x, y) {
var z = x && x.arco ? m() : null; if (z) return z.vaosNaParede(x, y);
var A = x.comprimento, B = x.altura, C = A / 2, D = [], E = [];
(y || []).map(function (N) {
var O = { id: N.id, x0: Math.max(-C, N.t - N.largura / 2), x1: Math.min(C, N.t + N.largura / 2),
y0: Math.max(0, b(N.peitoril, 0)), y1: Math.min(B, b(N.peitoril, 0) + N.altura) };
if (N.prof != null) O.prof = N.prof;
return O;
}).filter(function (N) { return N.x1 - N.x0 > 0.01 && N.y1 - N.y0 > 0.01; })
.sort(function (N, O) { return N.x0 - O.x0; })
.forEach(function (N) {
var O = D[D.length - 1];
if (O && N.x0 < O.x1 - 1e-6) { E.push(N.id); return; }
D.push(N);
});
var F = [], G = -C, H = 0, I = [], J = 0, K = 0, L = b(x.espessura, 0);
D.forEach(function (N) {
if (N.x0 - G > 1e-6) F.push({ x0: d(G), x1: d(N.x0), y0: 0, y1: d(B) });
if (N.y0 > 1e-6) F.push({ x0: d(N.x0), x1: d(N.x1), y0: 0, y1: d(N.y0) });
if (B - N.y1 > 1e-6) F.push({ x0: d(N.x0), x1: d(N.x1), y0: d(N.y1), y1: d(B) });
var O = (N.x1 - N.x0) * (N.y1 - N.y0);
if (N.prof != null && L > 0 && N.prof > 0 && L - N.prof >= w.FUNDO_MIN_NICHO - 1e-9) {
var P = N.prof, Q = O * P / L, R = 2 * (N.y1 - N.y0) + (N.y1 < B - 1e-6 ? N.x1 - N.x0 : 0) + (N.y0 > 1e-6 ? N.x1 - N.x0 : 0);
N.nicho = { prof: d(P), fundo: d(L - P), face: x.inverterFaces ? "fora" : "dentro" };
I.push({ id: N.id, x0: N.x0, x1: N.x1, y0: N.y0, y1: N.y1, prof: N.nicho.prof, fundo: N.nicho.fundo, face: N.nicho.face, area: d(O), perimetro: d(R) });
J += Q; K += R * P; H += Q;
} else H += O;
delete N.prof;
G = N.x1;
});
if (C - G > 1e-6) F.push({ x0: d(G), x1: d(C), y0: 0, y1: d(B) });
var M = { pedacos: F, areaVaos: d(H), areaLiquida: d(A * B - H), conflitos: E, aceitos: D };
if (I.length) {
M.nichos = I;
M.nichoEq = d(J);
M.nichoFaces = { eq: J, lat: K, aberta: J + K, fechada: J, faceAberta: I[0].face, av: M.areaVaos, passantes: H - J };
}
return M;
},
FUNDO_MIN_NICHO: 0.005,
_ext: [],
estender: function (x) {
if (!x || !x.nome) return false;
w._ext = w._ext.filter(function (y) { return y.nome !== x.nome; }).concat([x]);
return true;
},
_fonteNiveis: null,
fonteNiveis: function (x) { w._fonteNiveis = typeof x === "function" ? x : null; return true; },
niveisAtuais: function () {
if (!w._fonteNiveis) return null;
try { var x = w._fonteNiveis(); return Array.isArray(x) ? x : null; } catch (y) { return null; }
},
aplicar: function (x, y) {
x = w.achatar(x);
var z = y && Array.isArray(y.niveis) ? y.niveis : w.niveisAtuais();
var A = {}, B = [], C = {}, D = [], E = {}, F = 0;
var G = {}, H = [], I = {}, J = [], K = {}, L = [];
var M = {}, N = [], O = a.BimArq || null;
var P = { caixas: A, ordem: B, fams: G, ordemF: H, cobs: I, ordemC: J, anot: C, ordemA: D, vols: K, ordemV: L, eixos: M, ordemE: N, ext: {}, niveis: z, _ops: x };
var Q = e(), R = Q ? Q.novoEstado() : null;
var S = k();
(x || []).forEach(function (da) {
if (!da || !da.op) { F++; return; }
if ((da.op === "mover" || da.op === "apagar") && da.id != null && [A, G, I, M].some(function (Aa) { return Aa[da.id] && Aa[da.id].fixo; })) { F++; return; }
if (O && O.OPS_UNIAO && O.OPS_UNIAO.indexOf(da.op) >= 0) { if (!O.aplicarOpUniao(da, P)) F++; return; }
if (da.op === "eixo" && da.id != null && da.eixo) {
M[da.id] = { id: da.id, x0: b(da.eixo.x0, 0), z0: b(da.eixo.z0, 0), x1: b(da.eixo.x1, 0), z1: b(da.eixo.z1, 0), nome: String(da.eixo.nome || "?").slice(0, 12) };
if (N.indexOf(da.id) < 0) N.push(da.id);
return;
}
if (da.op === "renomear" && M[da.id]) { M[da.id].nome = String(da.nome || "").trim().slice(0, 12) || M[da.id].nome; return; }
if (da.op === "mover" && M[da.id]) {
var ea = M[da.id], fa = b(da.cx, 0) - (ea.x0 + ea.x1) / 2, ga = b(da.cz, 0) - (ea.z0 + ea.z1) / 2;
var ha = l(); if (ha) ha.eixoMoveu(ea, fa, ga, A, B);
ea.x0 = d(ea.x0 + fa); ea.x1 = d(ea.x1 + fa); ea.z0 = d(ea.z0 + ga); ea.z1 = d(ea.z1 + ga); return;
}
if (da.op === "apagar" && M[da.id]) { delete M[da.id]; N.splice(N.indexOf(da.id), 1); return; }
if (da.op === "furo" && A[da.id] && A[da.id].contorno && Array.isArray(da.furo)) {
(A[da.id].furos = A[da.id].furos || []).push({ pts: j((da.furo)) }); return;
}
if (da.op === "ajustar" && A[da.id] && da.campos) { if (O) O.ajustar(A[da.id], da.campos); return; }
if (da.op === "ajustar" && I[da.id] && da.campos && da.campos.restricoes) { if (O) O.ajustar(I[da.id], { restricoes: da.campos.restricoes }); return; }
if (da.op === "criar" && da.caixa && da.id != null) {
A[da.id] = j((da.caixa));
A[da.id].id = da.id;
if (B.indexOf(da.id) < 0) B.push(da.id);
} else if (da.op === "familia" && da.id != null && da.famId) {
G[da.id] = { id: da.id, famId: String(da.famId), tipoId: da.tipoId != null ? String(da.tipoId) : "",
x: b(da.x, 0), y: b(da.y, 0), z: b(da.z, 0), rotY: b(da.rotY, 0),
inst: j((da.inst || {})), host: da.host && da.host.id != null ? { id: da.host.id, t: b(da.host.t, 0) } : null };
if (c()) c().repor(G[da.id], da);
if (da.nivelId != null && da.nivelId !== "") G[da.id].nivelId = String(da.nivelId).slice(0, 80);
if (da.segue && da.segue.id != null) G[da.id].segue = { id: String(da.segue.id), ponta: da.segue.ponta === "fim" ? "fim" : "ini", u: b(da.segue.u, 0), k: b(da.segue.k, 0) };
if (H.indexOf(da.id) < 0) H.push(da.id);
} else if (da.op === "instancia" && G[da.id]) {
var ia = G[da.id].famId + "|" + G[da.id].tipoId;
if (da.famId != null && String(da.famId) !== G[da.id].famId) {
G[da.id].famId = String(da.famId); G[da.id].inst = {}; delete G[da.id].tipoNomeado;
if (da.x != null) G[da.id].x = b(da.x, G[da.id].x);
if (da.z != null) G[da.id].z = b(da.z, G[da.id].z);
}
if (da.tipoId != null) { if (String(da.tipoId) !== G[da.id].tipoId) delete G[da.id].tipoNomeado; G[da.id].tipoId = String(da.tipoId); }
if (c() && ia !== G[da.id].famId + "|" + G[da.id].tipoId) c().repor(G[da.id], da);
if (da.inst) Object.keys(da.inst).forEach(function (Aa) { G[da.id].inst[Aa] = da.inst[Aa]; });
if (da.inst && g()) g().gravar(G[da.id].inst, da.inst);
if (da.rotY != null) G[da.id].rotY = b(da.rotY, G[da.id].rotY);
if (da.y != null) G[da.id].y = b(da.y, G[da.id].y);
if (da.nivelId !== undefined) { if (da.nivelId === null || da.nivelId === "") delete G[da.id].nivelId; else G[da.id].nivelId = String(da.nivelId).slice(0, 80); }
} else if (da.op === "volume" && da.id != null && da.volume && da.volume.receita) {
var ja = da.volume, ka = r[ja.categoria] ? ja.categoria : "generico";
K[da.id] = { id: da.id, tipo: "volume", categoria: ka, ifc: r[ka], material: String(ja.material || "Concreto").slice(0, 60),
nome: String(ja.nome || "").slice(0, 80), receita: j((ja.receita)) };
if (ja.recortavel === true) K[da.id].recortavel = true;
if (L.indexOf(da.id) < 0) L.push(da.id);
} else if (da.op === "volBool" && K[da.id] && K[da.ferramenta] && da.ferramenta !== da.id && (da.tipo === "uniao" || da.tipo === "subtracao" || da.tipo === "intersecao")) {
K[da.id].receita = { forma: "bool", tipo: da.tipo, a: K[da.id].receita, b: K[da.ferramenta].receita };
delete K[da.ferramenta]; L.splice(L.indexOf(da.ferramenta), 1);
} else if (da.op === "volEmpurrar" && K[da.id]) {
K[da.id].receita = { forma: "empurrar", base: K[da.id].receita, ponto: da.ponto, normal: da.normal, dist: b(da.dist, 0) };
} else if (da.op === "volProps" && K[da.id]) {
if (da.categoria && r[da.categoria]) { K[da.id].categoria = da.categoria; K[da.id].ifc = r[da.categoria]; }
if (da.material != null) K[da.id].material = String(da.material).slice(0, 60);
if (da.nome != null) K[da.id].nome = String(da.nome).slice(0, 80);
if (da.agua !== undefined) { if (da.agua === null) delete K[da.id].agua; else K[da.id].agua = h(da.agua); }
} else if (da.op === "mover" && K[da.id]) {
var la = b(da.dx, 0), ma = b(da.dz, 0);
if (la || ma) K[da.id].receita = { forma: "mover", base: K[da.id].receita, dx: d(la), dy: 0, dz: d(ma) };
} else if (da.op === "apagar" && K[da.id]) {
delete K[da.id]; L.splice(L.indexOf(da.id), 1);
} else if (da.op === "orcar" && da.id != null && (A[da.id] || I[da.id] || G[da.id] || K[da.id])) {
(A[da.id] || I[da.id] || G[da.id] || K[da.id]).servicos = w.limparServicos(da.servicos);
} else if (da.op === "cobertura" && da.id != null && da.cobertura) {
I[da.id] = j((da.cobertura)); I[da.id].id = da.id;
if (J.indexOf(da.id) < 0) J.push(da.id);
} else if (da.op === "mover" && A[da.id]) {
var na = A[da.id], oa = na.cx, pa = na.cz;
if (na.ima) delete na.ima;
A[da.id].cx = d(b(da.cx, A[da.id].cx));
A[da.id].cz = d(b(da.cz, A[da.id].cz));
if (na.b2 && O) O.transladar(na, na.cx - oa, na.cz - pa);
} else if (da.op === "mover" && G[da.id]) {
var qa = G[da.id];
var ra = qa.host && da.host && da.host.id != null && A[da.host.id] && A[da.host.id].tipo === "parede" && isFinite(Number(da.host.t)) ? da.host : null;
if (ra) qa.host = { id: ra.id, t: Math.round(Number(ra.t) * 1e6) / 1e6 };
else if (qa.host && A[qa.host.id]) qa.host.t = w.tNaParede(A[qa.host.id], { x: b(da.cx, 0), z: b(da.cz, 0) });
else { delete qa.segue; qa.x = d(b(da.cx, qa.x)); qa.z = d(b(da.cz, qa.z)); }
} else if (da.op === "mover" && I[da.id]) {
var sa = I[da.id], ta = (sa.x0 + sa.x1) / 2, ua = (sa.z0 + sa.z1) / 2, va = b(da.cx, ta) - ta, wa = b(da.cz, ua) - ua;
sa.x0 = d(sa.x0 + va); sa.x1 = d(sa.x1 + va); sa.z0 = d(sa.z0 + wa); sa.z1 = d(sa.z1 + wa);
(sa.planos || []).forEach(function (Aa) { Aa.cx = d(Aa.cx + va); Aa.cz = d(Aa.cz + wa); });
} else if (da.op === "apagar" && A[da.id]) {
delete A[da.id];
B.splice(B.indexOf(da.id), 1);
} else if (da.op === "apagar" && G[da.id]) {
delete G[da.id]; H.splice(H.indexOf(da.id), 1);
} else if (da.op === "apagar" && I[da.id]) {
delete I[da.id]; J.splice(J.indexOf(da.id), 1);
} else if (da.op === "apagarIfc" && da.uid) {
E[da.uid] = { uid: da.uid, arq: da.arq != null ? da.arq : null, eid: da.eid != null ? da.eid : null };
} else if (da.op === "anotar" && da.id != null && da.texto) {
C[da.id] = { id: da.id, x: b(da.x, 0), y: b(da.y, 0), z: b(da.z, 0),
texto: String(da.texto).slice(0, 200) };
if (D.indexOf(da.id) < 0) D.push(da.id);
} else if (da.op === "desanotar" && C[da.id]) {
delete C[da.id];
D.splice(D.indexOf(da.id), 1);
} else if (da.op === "forro" || (P.forros && P.forros[da.id] && (da.op === "mover" || da.op === "apagar" || da.op === "orcar"))) {
var xa = o(); if (!xa || !xa.aplicarOp(da, P)) F++;
} else if (q[da.op] || (P.p3 && P.p3[da.id] && (da.op === "mover" || da.op === "apagar" || da.op === "orcar"))) {
var ya = p(q[da.op] || (P.p3[da.id] === "fundacao" ? "f" : "t")); if (!ya || !ya.aplicarOp(da, P)) F++;
} else if (S && (S.ehOp(da.op) || da.op === "mover" || da.op === "apagar") && S.aplicarOp(da, P)) {
} else if (w.opAmbiente(da.op)) {
F++;
} else if (da.op === "ajustarTipo" || da.op === "marcar") {
var za = i(); if (za && !za.aplicarOp(da, P)) F++;
} else if (R && Q.aplicarOp(R, da)) {
} else if (!w._ext.some(function (Aa) { try { return !!(Aa.aplicar && Aa.aplicar(da, P)); } catch (Ba) { return false; } })) {
F++;
}
});
w._ext.forEach(function (da) { try { if (da.antesNiveis) da.antesNiveis(P, z); } catch (ea) {} });
var T = (O && O.resolverNiveis) ? O.resolverNiveis({ caixas: B.map(function (da) { return A[da]; }), coberturas: J.map(function (da) { return I[da]; }) }, z) : null;
var U = 0, V = [];
H.forEach(function (da) {
var ea = G[da];
if (ea.host) {
var fa = A[ea.host.id];
if (!fa || fa.tipo !== "parede") { U++; return; }
var ga = w.posicaoHospedada(fa, ea.host.t);
ea.x = ga.x; ea.y = ga.y; ea.z = ga.z; ea.rotY = ga.rotY;
ea.inst.Espessura_parede = fa.espessura;
if (fa.arco) ea.inst.Parede_curva = 1;
}
V.push(ea);
});
var W = {
caixas: B.map(function (da) { return A[da]; }),
familias: V, orfas: U,
coberturas: J.map(function (da) { return I[da]; }),
volumes: L.map(function (da) { return K[da]; }),
eixos: N.map(function (da) { return M[da]; }),
anotacoes: D.map(function (da) { return C[da]; }),
removidosIfc: Object.keys(E),
removidosIfcInfo: Object.keys(E).map(function (da) { return E[da]; }),
instalacoes: R ? Q.fechar(R) : { trechos: [], pecas: [] },
invalidas: F
};
if (T && (T.n || T.avisos)) { W.restricoes = T; W.niveisAssinatura = O.assinaturaNiveis(z); }
var X = P.param ? i() : null; if (X) X.antesDerivar(P, W);
if (P.telhados || P.bordas) { var Y = p("t"); if (Y) Y.fim(P, W, z); }
if (P.forros) { var Z = o(); if (Z && Z.vincular) Z.vincular(P, W); }
var _ = a.BimContorno || null; if (!_ && typeof require === "function") { try { _ = require("./bimcontorno.js"); } catch (da) {} } if (_ && _.lajesAntes) _.lajesAntes(W);
var $ = a.BimIma || null; if (!$ && typeof require === "function") { try { $ = require("./bimima.js"); } catch (da) {} } if ($ && $.antes) $.antes(W);
if (P.fundacoes) { var aa = p("f"); if (aa) aa.fim(P, W, z); }
if (O && O.derivar) O.derivar(W);
if (_ && _.lajesDepois) _.lajesDepois(W);
if ($ && $.depois) $.depois(W);
if (P.forros) { var ba = o(); if (ba) ba.fim(P, W, z); }
if (S && P.amb) S.fim(P, W, z);
if (W.forros && W.ambientes) { var ca = o(); if (ca && ca.ligarAmbientes) ca.ligarAmbientes(W); }
w._ext.forEach(function (da) { try { if (da.fim) da.fim(P, W, z); } catch (ea) {} });
return W;
},
vaosDasParedes: function (x, y) {
var z = {}, A = {};
if (typeof y !== "function") return A;
var B = n(x), C = B && B.escolhaAtual ? B.escolhaAtual(x) : null;
((x && x.familias) || []).forEach(function (D) {
if (!D.host) return;
if (B && D.opcaoProjeto && !B.visivel(D, x, C)) return;
var E = y(D.famId, D.tipoId, D.inst);
if (!E || !E.abertura) return;
(z[D.host.id] = z[D.host.id] || []).push({ id: D.id, t: D.host.t + (Number(E.abertura.deslocX) || 0), largura: E.abertura.largura, altura: E.abertura.altura, peitoril: E.abertura.peitoril, prof: E.abertura.profundidade });
});
((x && x.caixas) || []).forEach(function (D) {
if (D.tipo === "parede" && z[D.id]) A[D.id] = w.vaosNaParede(D, z[D.id]);
if (D.tipo === "parede") {
var E = A[D.id] && A[D.id].nichoFaces ? A[D.id].nichoFaces : null;
if (D.id != null) { if (E) t[String(D.id)] = { z: E, geo: u(D) }; else delete t[String(D.id)]; }
if (D.tipoParede && D.tipoParede.fech) { try { Object.defineProperty(D, "_fechVaos", { value: A[D.id] ? { area: b(A[D.id].areaVaos, 0), aceitos: A[D.id].aceitos || [] } : null, writable: true, configurable: true, enumerable: false }); } catch (F) {} }
if (E || D._nichos) { try { Object.defineProperty(D, "_nichos", { value: E, writable: true, configurable: true, enumerable: false }); } catch (F) {} }
}
});
return A;
},
FAMILIAS_CORTA_PISO: { "hid-ralo": 1, "hid-ralo-linear": 1, "hid-caixa-sifonada": 1 },
FOLGA_RALO: 0.003,
furosDosRalos: function (x, y) {
var z = [], A = w.FOLGA_RALO, B = 1e-6;
if (typeof y !== "function" || !x) return z;
function C(F, G, H) {
var I = false, J, K, L, M;
for (J = 0, K = H.length - 1; J < H.length; K = J++) { L = H[J]; M = H[K]; if (((L.z > G) !== (M.z > G)) && (F < (M.x - L.x) * (G - L.z) / (M.z - L.z) + L.x)) I = !I; }
return I;
}
function D(F) { return typeof F === "number" && isFinite(F) && F > 0 ? F : 0; }
var E = (x.caixas || []).filter(function (F) { return F && F.tipo === "laje" && F.contorno && F.contorno.length >= 3; });
if (!E.length) return z;
(x.familias || []).forEach(function (F) {
var G = y(F.famId, F.tipoId, F.inst);
if (!G || G.ok === false) return;
if (!w.FAMILIAS_CORTA_PISO[F.famId] && !G.cortaPiso) return;
var H = G.valores || {}, I = G.caixa, J, K;
if (D(H.Comprimento)) { J = D(H.Comprimento); K = D(H.Largura) || D(H.Profundidade); }
else { J = D(H.Largura); K = D(H.Profundidade) || J; }
if (!J || !K) { if (I && isFinite(I.x1 - I.x0) && isFinite(I.z1 - I.z0)) { J = I.x1 - I.x0; K = I.z1 - I.z0; } }
if (!(J > 0) || !(K > 0)) return;
var L = I && isFinite(I.y0) && I.y0 < 0 ? -I.y0 : (D(H.Altura) || 0.05);
var M = Number(F.x) || 0, N = Number(F.z) || 0, O = Number(F.y) || 0, P = Number(F.rotY) || 0, Q = Math.cos(P), R = Math.sin(P);
var S = J / 2 + A, T = K / 2 + A;
var U = [[-S, -T], [S, -T], [S, T], [-S, T]].map(function (V) { return { x: M + V[0] * Q + V[1] * R, z: N - V[0] * R + V[1] * Q }; });
E.forEach(function (V) {
var W = Number(V.cy) - Number(V.altura) / 2, X = Number(V.cy) + Number(V.altura) / 2;
if (!(X > O - L + B) || !(W < O + 0.001)) return;
if (!C(M, N, V.contorno)) return;
if (!U.every(function (Z) { return C(Z.x, Z.z, V.contorno); })) return;
var Y = (V.furos || []).some(function (Z) {
var _ = Z && Z.pts ? Z.pts : [];
if (_.length < 3) return false;
return U.some(function ($) { return C($.x, $.z, _); }) || _.some(function ($) { return C($.x, $.z, U); });
});
if (Y) return;
z.push({ lajeId: V.id, ralo: F.id, x: M, z: N, y: O, pts: U.map(function (Z) { return { x: Z.x, z: Z.z }; }) });
});
});
return z;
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
medidaValida: function (x) {
return typeof x === "string" && (Object.prototype.hasOwnProperty.call(w.MEDIDAS_ORC, x) || /^servico:[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*$/.test(x));
},
limparServicos: function (x) {
return (Array.isArray(x) ? x : []).filter(function (y) {
return y && w.medidaValida(y.medida) && (typeof y.codigo === "string" || typeof y.codigo === "number");
}).map(function (y) {
var z = Number(y.fator), A = { codigo: String(y.codigo).trim().slice(0, 24), medida: y.medida, fator: isFinite(z) && z > 0 ? z : 1 };
if (y.rotulo) A.rotulo = String(y.rotulo).slice(0, 80);
return A;
});
},
medidasDe: function (x, y, z) {
var A = {}, B = b(y, 0), C = z ? function (U) { return U; } : d;
if (!x) return A;
var D = z && x._exato ? x._exato : null;
function E(U, V) {
if (D && typeof D[U] === "number" && isFinite(D[U])) return D[U];
var W = x[U];
if (z && V != null && isFinite(V) && (W == null || Math.abs(d(V) - Number(W)) < 1e-9)) return V;
return b(W, V);
}
if (x.tipo === "volume") {
var F = x.medidas; if (!F) return A;
A.un = 1; A.volume = C(b(F.volume, 0)); A.area = C(b(F.area, 0)); A.areaBruta = A.area;
if (F.areaProjecao != null) A.areaProjecao = C(F.areaProjecao);
if (F.comprimento != null) A.comprimento = C(F.comprimento); else if (F.altura != null) A.comprimento = C(F.altura);
if (F.comprimentoEixo != null) A.comprimentoEixo = C(F.comprimentoEixo);
return A;
}
if (x.tipo === "rodape") {
A.un = 1; A.comprimento = d(b(x.comprimento, 0)); A.area = d(b(x.area, 0)); A.areaBruta = A.area; A.volume = d(b(x.volume, 0));
return A;
}
if (x.tipo === "forro") {
A.un = 1; A.area = d(b(x.area, 0)); A.areaBruta = d(b(x.areaBruta, 0)); A.comprimento = d(b(x.perimetro, 0)); A.volume = d(b(x.volume, 0));
return A;
}
if (x.tipo === "telhado" || x.tipo === "borda" || x.tipo === "fundacao") {
var G = p(x.tipo === "fundacao" ? "f" : "t"); return G ? G.medidas(x, z) : A;
}
if (x.planos) {
A.area = C(b(x.area, 0)); A.areaProjecao = C(b(x.areaProjecao, 0)); A.volume = C(b(x.volume, 0));
A.comprimento = C(b(x.comprimentoCumeeira, 0)); A.un = 1;
return A;
}
var H = b(x.comprimento, 0), I = b(x.altura, 0), J = b(x.espessura, 0);
if (x.medidas && (x.tipo === "escada" || x.tipo === "guarda" || x.tipo === "rampa" || x.tipo === "metal")) {
var K = D && D.medidas ? D.medidas : {};
Object.keys(x.medidas).forEach(function (U) { if (typeof x.medidas[U] === "number") A[U] = C(typeof K[U] === "number" && isFinite(K[U]) ? K[U] : x.medidas[U]); });
if (A.area != null) A.areaBruta = A.area;
return A;
}
A.un = 1;
if (x.tipo === "parede") {
A.areaBruta = C(E("area", H * I)); A.area = C(A.areaBruta - B); A.volume = C(A.area * J);
A.comprimento = C(x.comprimentoLiq != null ? E("comprimentoLiq", H) : H); A.areaForma = C(2 * A.area);
var L = v(x, B);
if (L) A.areaForma = C(2 * (E("area", H * I) - L.passantes) + L.lat);
if (x.faces) {
var M = D && D.faces ? D.faces : x.faces;
var N = x.arco && x._vaosCurva && Math.abs(x._vaosCurva.areaVaos - B) < 1e-9 ? x._vaosCurva : null;
var O = v(x, B), P = O ? (O.faceAberta === "fora" ? O.aberta : O.fechada) : 0, Q = O ? (O.faceAberta === "dentro" ? O.aberta : O.fechada) : 0;
A.areaFora = C(Math.max(0, b(M.fora, 0) - (N ? N.fora : B) + P)); A.areaDentro = C(Math.max(0, b(M.dentro, 0) - (N ? N.dentro : B) + Q));
}
var R = a.BimFechamento || null;
if (R && R.eh(x)) {
var S = R.resumo(x, x._fechVaos && Math.abs(x._fechVaos.area - B) < 1e-9 ? x._fechVaos.aceitos : []), T = x._fechVaos && Math.abs(x._fechVaos.area - B) < 1e-9 ? 1 : (A.areaBruta > 0 ? A.area / A.areaBruta : 1);
A.area = C(S.area * T); A.volume = C(S.volume * T); delete A.areaForma; delete A.areaFora; delete A.areaDentro;
A.fechamento = S; if (S.massa != null) A.massa = C(S.massa * T);
}
} else if (x.tipo === "laje") {
A.area = C(E("area", H * J)); A.areaBruta = A.area; A.volume = C(E("volume", H * J * I));
A.comprimento = C(x.perimetro != null ? E("perimetro", 0) : 2 * (H + J));
A.areaForma = A.area;
} else if (x.tipo === "pilar") {
A.volume = C(E("volume", H * J * I)); A.comprimento = C(E("comprimentoPilar", I));
A.areaForma = C((x.perimetroSecao != null ? E("perimetroSecao", 0) : 2 * (H + J)) * A.comprimento); A.area = A.areaForma; A.areaBruta = A.areaForma;
if (x.massa != null) A.massa = C(E("massa", 0));
} else if (x.tipo === "viga") {
A.volume = C(E("volume", H * J * I)); A.comprimento = C(E("comprimentoViga", H));
A.areaForma = C(E("area", A.comprimento * (2 * I + J))); A.area = A.areaForma; A.areaBruta = A.areaForma;
if (x.massa != null) A.massa = C(E("massa", 0));
} else {
A.volume = C(H * J * I); A.comprimento = C(H); A.area = C(H * I); A.areaBruta = A.area;
}
return A;
},
qto: function (x, y) {
var z = { parede: { n: 0, area: 0, volume: 0, comprimento: 0, areaVaos: 0 },
laje: { n: 0, area: 0, volume: 0 },
pilar: { n: 0, volume: 0, comprimento: 0 },
viga: { n: 0, volume: 0, comprimento: 0, areaForma: 0 },
cobertura: { n: 0, area: 0, areaProjecao: 0, volume: 0, cumeeira: 0 },
volume: { n: 0, volume: 0, area: 0, semMedida: 0, porCategoria: {} },
familias: {},
escada: { n: 0, volume: 0, espelhos: 0, pisos: 0, areaPiso: 0 },
guarda: { n: 0, comprimento: 0, montantes: 0 },
perfis: {}, camadas: {} };
function A(E) { E = Number(E); return isFinite(E) ? E : 0; }
var B = w.vaosDasParedes(x, y), C = a.BimArq || null;
function D(E) {
if (!E.perfil || !E.material || E.material === "concreto") return false;
var F = E.material + "|" + (E.perfilRotulo || E.perfil.forma), G = z.perfis[F] || (z.perfis[F] = { material: E.material, perfil: E.perfilRotulo || E.perfil.forma, tipo: E.tipo, n: 0, comprimento: 0, volume: 0, massa: 0 });
G.n++; G.comprimento = d(G.comprimento + A(E.tipo === "pilar" ? E.comprimentoPilar : E.comprimentoViga)); G.volume = d(G.volume + A(E.volume)); G.massa = d(G.massa + A(E.massa));
return true;
}
((x && x.caixas) || []).forEach(function (E) {
if (E.tipo === "parede" && a.BimFechamento && a.BimFechamento.eh(E)) {
var F = a.BimFechamento.resumo(E, B[E.id] ? B[E.id].aceitos : []), G = E.tipoParede.rotulo, H = (z.fechamentos = z.fechamentos || {})[G] || (z.fechamentos[G] = { rotulo: G, n: 0, area: 0, pecas: 0, metros: 0, metrosTravessa: 0, metrosMoldura: 0, blocos: 0, blocosCortados: 0, volume: 0, areaPintura: 0, comp: F.comp, insumo: F.insumo });
H.n++; ["area", "pecas", "metros", "metrosTravessa", "metrosMoldura", "blocos", "blocosCortados", "volume", "areaPintura"].forEach(function (L) { H[L] = d(H[L] + A(F[L])); });
} else if (E.tipo === "parede") {
var I = B[E.id] ? B[E.id].areaVaos : 0;
z.parede.n++; z.parede.area = d(z.parede.area + A(E.area) - I);
z.parede.areaVaos = d(z.parede.areaVaos + I);
z.parede.volume = d(z.parede.volume + A(E.volume) - I * A(E.espessura));
z.parede.comprimento = d(z.parede.comprimento + A(E.comprimentoLiq != null ? E.comprimentoLiq : E.comprimento));
if (E.tipoParede && C) C.camadasDe(E, I, B[E.id] ? B[E.id].aceitos : null).forEach(function (L) {
var M = L.face + "|" + L.rotulo, N = z.camadas[M] || (z.camadas[M] = { rotulo: L.rotulo, face: L.face, servico: L.servico, area: 0, volume: 0 });
N.area = d(N.area + L.area); N.volume = d(N.volume + L.volume);
});
} else if (E.tipo === "escada") {
var J = E.medidas || {};
z.escada.n++; z.escada.volume = d(z.escada.volume + A(J.volume)); z.escada.espelhos += A(J.espelhos);
z.escada.pisos += A(J.pisos); z.escada.areaPiso = d(z.escada.areaPiso + A(J.area));
} else if (E.tipo === "guarda") {
var K = E.medidas || {};
z.guarda.n++; z.guarda.comprimento = d(z.guarda.comprimento + A(K.comprimento)); z.guarda.montantes += A(K.montantes);
} else if (E.tipo === "viga") {
z.viga.n++;
if (D(E)) { z.viga.comprimento = d(z.viga.comprimento + A(E.comprimentoViga)); return; }
z.viga.volume = d(z.viga.volume + A(E.volume));
z.viga.comprimento = d(z.viga.comprimento + A(E.comprimentoViga != null ? E.comprimentoViga : E.comprimento));
z.viga.areaForma = d(z.viga.areaForma + A(E.area));
} else if (E.tipo === "laje") {
z.laje.n++; z.laje.area = d(z.laje.area + A(E.area));
z.laje.volume = d(z.laje.volume + A(E.volume));
} else if (E.tipo === "pilar") {
z.pilar.n++;
if (D(E)) { z.pilar.comprimento = d(z.pilar.comprimento + A(E.comprimentoPilar)); return; }
z.pilar.volume = d(z.pilar.volume + A(E.volume));
z.pilar.comprimento = d(z.pilar.comprimento + A(E.comprimentoPilar != null ? E.comprimentoPilar : E.altura));
}
});
((x && x.coberturas) || []).forEach(function (E) {
z.cobertura.n++; z.cobertura.area = d(z.cobertura.area + A(E.area));
z.cobertura.areaProjecao = d(z.cobertura.areaProjecao + A(E.areaProjecao));
z.cobertura.volume = d(z.cobertura.volume + A(E.volume));
z.cobertura.cumeeira = d(z.cobertura.cumeeira + A(E.comprimentoCumeeira));
});
((x && x.familias) || []).forEach(function (E) {
var F = typeof y === "function" ? y(E.famId, E.tipoId, E.inst) : null;
if (F && F.semQuantitativo) return;
var G = E.famId + "|" + (F && F.tipo ? F.tipo.id : E.tipoId);
var H = z.familias[G] || (z.familias[G] = { famId: E.famId, tipoId: F && F.tipo ? F.tipo.id : E.tipoId, tipoNome: F && F.tipo ? F.tipo.nome : "",
descricao: F && F.quantitativo ? F.quantitativo.descricao : E.famId, unidade: F && F.quantitativo ? F.quantitativo.unidade : "un",
codigo: F && F.quantitativo ? F.quantitativo.codigo : "", n: 0, quantidade: 0, semFamilia: !F });
H.n++; H.quantidade = d(H.quantidade + (F && F.quantitativo ? A(F.quantitativo.quantidade) : 1));
});
((x && x.volumes) || []).forEach(function (E) {
z.volume.n++;
var F = z.volume.porCategoria[E.categoria] || (z.volume.porCategoria[E.categoria] = { n: 0, volume: 0, area: 0 });
F.n++;
if (!E.medidas) { z.volume.semMedida++; return; }
z.volume.volume = d(z.volume.volume + A(E.medidas.volume)); z.volume.area = d(z.volume.area + A(E.medidas.area));
F.volume = d(F.volume + A(E.medidas.volume)); F.area = d(F.area + A(E.medidas.area));
var G = "volume:" + E.categoria + "|" + E.material;
var H = z.familias[G] || (z.familias[G] = { famId: "volume:" + E.categoria, tipoId: E.material, tipoNome: E.material,
descricao: "Volume modelado — " + (s[E.categoria] || E.categoria) + " (" + E.material + ")", unidade: "m3",
codigo: (E.servicos && E.servicos[0] && E.servicos[0].codigo) || "", n: 0, quantidade: 0, semFamilia: false, volumeLivre: true });
H.n++; H.quantidade = d(H.quantidade + A(E.medidas.volume));
});
return z;
},
medirVolumes: function (x, y, z) {
var A = f(), B = { pendentes: 0, erros: [] };
((x && x.volumes) || []).forEach(function (C) {
C.malha = null; C.medidas = null; C.pendente = false; C.erro = null;
if (!A) { C.erro = "motor de volume não carregado"; B.erros.push({ id: C.id, erro: C.erro }); return; }
var D = A.avaliar(C.receita, y, z);
if (D.ok) {
C.malha = D.malha; C.medidas = A.medir(D.malha, C.receita, D.meta);
C.aguaCheia = null;
if (C.agua && g()) {
if (/^[áa]gua(\s+d[aoe]\s|$)/i.test(String(C.material || "").trim())) {
C.aguaCheia = g().cortarCorpo(D.malha, C.agua);
if (C.aguaCheia.vazia) C.malha = { v: [], f: [] };
else if (C.aguaCheia.malha) { C.malha = C.aguaCheia.malha; C.aguaCheia.malha = null; }
if (C.malha !== D.malha) { C.medidas = C.aguaCheia.vazia ? { volume: 0, area: 0 } : A.medir(C.malha, C.receita, D.meta); C.medidas.volume = C.aguaCheia.litros / 1000; }
} else C.aguaCheia = g().encher(D.malha, C.agua);
}
return;
}
if (D.pendente) { C.pendente = true; B.pendentes++; return; }
C.erro = D.erro; B.erros.push({ id: C.id, erro: D.erro });
});
return B;
},
achatar: function (x) {
var y = [];
(Array.isArray(x) ? x : []).forEach(function (z) {
if (z && z.op === "lote") { if (Array.isArray(z.ops)) z.ops.forEach(function (A) { if (!(A && A.op === "lote")) y.push(A); }); }
else y.push(z);
});
return y;
},
opVinculoValida: function (x) {
function y(z) { return (typeof z === "string" && z.length > 0) || (typeof z === "number" && isFinite(z)); }
if (!x) return false;
if (x.op === "vinculoPonta") return y(x.id) && (x.ponta === "a" || x.ponta === "b") && typeof x.solto === "boolean";
if (x.op === "vinculoDesatualizar") return Array.isArray(x.ids) && x.ids.length > 0 && x.ids.length <= 500 && x.ids.every(y) &&
(x.motivo == null || (typeof x.motivo === "string" && x.motivo.length <= 300)) && (x.em == null || (typeof x.em === "string" && x.em.length <= 40));
return false;
},
opElevarValida: function (x) {
function y(z) { return (typeof z === "string" && z.length > 0 && z.length <= 120) || (typeof z === "number" && isFinite(z)); }
if (!x || x.op !== "elevar") return false;
return Array.isArray(x.ids) && x.ids.length > 0 && x.ids.length <= 5000 && x.ids.every(y) &&
typeof x.dy === "number" && isFinite(x.dy) && Math.abs(x.dy) > 1e-9 && Math.abs(x.dy) <= 200 &&
(x.so == null || x.so === "topo") &&
Object.keys(x).every(function (z) { return z === "op" || z === "ids" || z === "dy" || z === "so"; });
},
opParamValida: function (x) {
function y(E) { return E === null || typeof E === "string" || typeof E === "boolean" || (typeof E === "number" && isFinite(E)); }
function z(E) { return !!E && typeof E === "object" && !Array.isArray(E) && Object.keys(E).length > 0 && Object.keys(E).every(function (F) { return y(E[F]); }); }
function A(E) { return (typeof E === "string" && E.length > 0) || (typeof E === "number" && isFinite(E)); }
if (!x) return false;
if (x.op === "ajustarTipo") {
if (typeof x.categoria !== "string" || !x.categoria || !A(x.tipoId)) return false;
if (x.nome != null && typeof x.nome !== "string") return false;
if (x.valores != null && !z(x.valores)) return false;
if (x.ids != null && !(Array.isArray(x.ids) && x.ids.length > 0 && x.ids.every(A))) return false;
if (x.apagar != null) return x.apagar === true && x.nome == null && x.valores == null && x.ids == null;
return x.nome != null || x.valores != null || x.ids != null;
}
if (x.op === "marcar") {
if (x.marcas != null) return x.id == null && z(x.marcas) && Object.keys(x.marcas).every(function (E) { return typeof x.marcas[E] === "string"; });
if (!A(x.id)) return false;
var B = false;
for (var C = 0, D = ["marca", "comentarios", "imagem", "faseCriada", "faseDemolida", "materialProj"]; C < D.length; C++) {
if (x[D[C]] == null) continue;
if (typeof x[D[C]] !== "string") return false;
B = true;
}
if (x.params != null) { if (!z(x.params)) return false; B = true; }
return B;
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
medidaAmbienteValida: function (x) {
return typeof x === "string" && (Object.prototype.hasOwnProperty.call(w.MEDIDAS_AMBIENTE, x) || Object.prototype.hasOwnProperty.call(w.MEDIDAS_AMBIENTE_REG, x));
},
ACABS_AMBIENTE: ["piso", "base", "parede", "forro"],
limparServicosAmbiente: function (x) {
return (Array.isArray(x) ? x : []).filter(function (y) {
return y && typeof y === "object" && !Array.isArray(y) && (typeof y.codigo === "string" || typeof y.codigo === "number") &&
w.medidaAmbienteValida(y.medida);
}).slice(0, 16).map(function (y) {
var z = Number(y.fator), A = { codigo: String(y.codigo).trim().slice(0, 24), medida: y.medida, fator: isFinite(z) && z > 0 ? Math.round(z * 1e6) / 1e6 : 1 };
if (w.ACABS_AMBIENTE.indexOf(y.acab) >= 0) A.acab = y.acab;
if (y.rotulo) A.rotulo = String(y.rotulo).slice(0, 80);
return A;
}).filter(function (y) { return y.codigo.length > 0; });
},
partePisoValida: function (x) {
function y(z, A, B) { return typeof z === "string" && z.length <= A && (B || z.trim().length > 0); }
return !!x && typeof x === "object" && !Array.isArray(x) && y(x.id, 24) && /^[A-Za-z][A-Za-z0-9_-]*$/.test(x.id) && y(x.material, 120) &&
(x.forma == null || (y(x.forma, 6000, true) && /^[-+rcepLAS0-9 .;]*$/.test(x.forma))) && (x.rev == null || y(x.rev, 2000, true)) && (x.codigo == null || y(x.codigo, 24, true)) &&
Object.keys(x).every(function (z) { return z === "id" || z === "material" || z === "forma" || z === "rev" || z === "codigo"; });
},
REGRAS_AMBIENTE: ["face", "centro", "nucleo", "centroNucleo"],
opAmbiente: function (x) { return x === "ambiente" || x === "ajustarAmbiente" || x === "separador" || x === "delimitar" || x === "ambienteRegra"; },
opAmbienteValida: function (x) {
function y(D) { return typeof D === "number" && isFinite(D); }
function z(D) { return D === null || typeof D === "string" || typeof D === "boolean" || y(D); }
function A(D) { return (typeof D === "string" && D.length > 0) || y(D); }
function B(D, E) {
var F = w.CAMPOS_AMBIENTE[D]; if (!F) return false;
if (E === null) return D !== "ponto";
if (F[0] === "texto") return typeof E === "string" && E.length <= 2000;
if (F[0] === "medida") return y(E) && Math.abs(E) <= F[1];
if (F[0] === "nivel") return typeof E === "string" || y(E);
if (F[0] === "ponto") return !!E && typeof E === "object" && !Array.isArray(E) && y(E.x) && y(E.z);
if (F[0] === "mapa") return !!E && typeof E === "object" && !Array.isArray(E) && Object.keys(E).every(function (H) { return z(E[H]); });
if (F[0] === "servicos") return Array.isArray(E) && E.length <= F[1] && E.every(function (H) {
return !!H && typeof H === "object" && !Array.isArray(H) && Object.keys(H).every(function (I) { return z(H[I]); }) &&
(typeof H.codigo === "string" || y(H.codigo)) && String(H.codigo).length <= 24 &&
w.medidaAmbienteValida(H.medida) && (H.fator == null || (y(H.fator) && H.fator > 0)) &&
(H.acab == null || w.ACABS_AMBIENTE.indexOf(H.acab) >= 0);
});
if (F[0] === "partes") { var G = {}; return Array.isArray(E) && E.length <= F[1] && E.every(function (H) { if (!w.partePisoValida(H) || G[H.id]) return false; G[H.id] = 1; return true; }); }
return false;
}
if (!x || !w.opAmbiente(x.op)) return false;
if (x.op === "ambienteRegra") return w.REGRAS_AMBIENTE.indexOf(x.regra) >= 0;
if (!A(x.id)) return false;
if (x.op === "delimitar") return typeof x.delimita === "boolean";
if (x.op === "separador") return y(x.x0) && y(x.z0) && y(x.x1) && y(x.z1) && Math.sqrt(Math.pow(x.x1 - x.x0, 2) + Math.pow(x.z1 - x.z0, 2)) > 0.05 &&
(x.nivelId == null || typeof x.nivelId === "string" || y(x.nivelId)) && (x.acompanhar == null || typeof x.acompanhar === "boolean");
if (x.op === "ambiente") {
if (!B("ponto", x.ponto)) return false;
return Object.keys(x).every(function (D) { return D === "op" || D === "id" || (D !== "params" && B(D, x[D])); });
}
var C = x.campos;
if (!C || typeof C !== "object" || Array.isArray(C) || !Object.keys(C).length) return false;
return Object.keys(C).every(function (D) { return B(D, C[D]); });
},
opTerrenoValida: function (x) {
function y(G) { return typeof G === "number" && isFinite(G); }
function z(G) { return !!G && typeof G === "object" && !Array.isArray(G); }
function A(G) { return z(G) && y(G.x) && y(G.z) && Math.abs(G.x) <= 1e6 && Math.abs(G.z) <= 1e6; }
function B(G) { return A(G) && y(G.y) && Math.abs(G.y) <= 1e4; }
function C(G, H) { return typeof G === "string" && G.length <= (H || 80); }
var D = { topossolido: { pontos: function (G) { return Array.isArray(G) && G.length >= 3 && G.length <= 5000 && G.every(B); }, nome: C, material: C,
espessura: function (G) { return y(G) && G >= 0.05 && G <= 100; }, passoCurvas: function (G) { return y(G) && G >= 0.05 && G <= 50; },
rotularMestras: function (G) { return typeof G === "boolean"; }, origem: function (G) { return G === "pontos" || G === "dxf" || G === "csv"; },
quebras: function (G) { return Array.isArray(G) && G.length <= 200 && G.every(function (H) { return z(H) && Array.isArray(H.pts) && H.pts.length >= 2 && H.pts.length <= 2000 && H.pts.every(B) && (H.tipo == null || C(H.tipo, 20)) && (H.id == null || C(H.id, 80) || y(H.id)); }); },
limite: function (G) { return Array.isArray(G) && G.length >= 3 && G.length <= 2000 && G.every(A); },
ilhas: function (G) { return Array.isArray(G) && G.length <= 100 && G.every(function (H) { return z(H) && Array.isArray(H.pts) && H.pts.length >= 3 && H.pts.length <= 2000 && H.pts.every(A); }); },
papel: function (G) { return G === "existente" || G === "projeto" || G === "final" || G === "camada"; },
geo: function (G) {
if (!z(G)) return false; var H = Object.keys(G); if (H.length > 40) return false;
return H.every(function (I) { var J = G[I]; return /^[A-Za-z0-9_]{1,40}$/.test(I) && (y(J) || typeof J === "boolean" || C(J, 800)); });
} },
subregiao: { topoId: function (G) { return C(G, 120) || y(G); }, contorno: function (G) { return Array.isArray(G) && G.length >= 3 && G.length <= 500 && G.every(A); }, material: C, nome: C },
plataforma: { topoId: function (G) { return C(G, 120) || y(G); }, contorno: function (G) { return Array.isArray(G) && G.length >= 3 && G.length <= 500 && G.every(A); },
nivelId: function (G) { return (typeof G === "string" && G.length > 0 && G.length <= 120) || y(G); }, base: function (G) { return y(G) && Math.abs(G) <= 1e4; },
deslocNivel: function (G) { return y(G) && Math.abs(G) <= 1000; }, nome: C,
talude: function (G) { var H = { ativo: function (J) { return typeof J === "boolean"; }, corteH: function (J) { return y(J) && J >= 0.1 && J <= 20; }, aterroH: function (J) { return y(J) && J >= 0.1 && J <= 20; },
bAlturaH: function (J) { return y(J) && (J === 0 || (J >= 0.5 && J <= 50)); }, bLargura: function (J) { return y(J) && (J === 0 || (J >= 0.1 && J <= 20)); },
passoLeque: function (J) { return y(J) && J >= 1 && J <= 45; }, espacamento: function (J) { return y(J) && J >= 0.1 && J <= 10; } };
if (!z(G)) return false; for (var I in G) { if (!G.hasOwnProperty(I) || !H.hasOwnProperty(I) || !H[I](G[I])) return false; } return true; },
fh: function (G) { return y(G) && G >= 0.3 && G <= 3; }, espessuraVegetal: function (G) { return y(G) && G >= 0 && G <= 2; }, passoSecao: function (G) { return y(G) && G >= 1 && G <= 500; },
dmtBotaFora: function (G) { return y(G) && G >= 0 && G <= 1e6; }, dmtEmprestimo: function (G) { return y(G) && G >= 0 && G <= 1e6; } },
divisa: { contorno: function (G) { return Array.isArray(G) && G.length >= 3 && G.length <= 500 && G.every(A); }, nome: C },
implantacao: { anguloNorte: function (G) { return y(G) && Math.abs(G) <= 3600; }, lat: function (G) { return y(G) && Math.abs(G) <= 90; }, lon: function (G) { return y(G) && Math.abs(G) <= 180; },
elevacao: function (G) { return y(G) && Math.abs(G) <= 1e4; }, local: function (G) { return C(G, 200); } },
compTerreno: { tipoComp: function (G) { return C(G, 40); }, x: function (G) { return y(G) && Math.abs(G) <= 1e6; }, z: function (G) { return y(G) && Math.abs(G) <= 1e6; },
rotY: y, altura: function (G) { return y(G) && G > 0 && G <= 100; } },
rotuloCurvas: { topoId: function (G) { return C(G, 120) || y(G); }, a: A, b: A } };
if (!x || !D[x.op] || x.id == null || (typeof x.id !== "string" && !y(x.id))) return false;
var E = D[x.op];
for (var F in x) {
if (!x.hasOwnProperty(F) || F === "op" || F === "id") continue;
if (!E.hasOwnProperty(F)) return false;
if (x[F] !== null && !E[F](x[F])) return false;
}
return true;
},
opForroValida: function (x) {
function y(J) { return typeof J === "number" && isFinite(J); }
function z(J) { return !!J && typeof J === "object" && !Array.isArray(J); }
function A(J) { return z(J) && y(J.x) && y(J.z); }
function B(J) { return Array.isArray(J) && J.length >= 3 && J.length <= 500 && J.every(A); }
function C(J) { return (J.pr == null || (typeof J.pr === "string" && J.pr.length > 0 && J.pr.length <= 120) || y(J.pr)) && (J.pf == null || J.pf === "externa" || J.pf === "eixo" || J.pf === "interna") && (J.po == null || (y(J.po) && Math.abs(J.po) <= 10)); }
if (!x || x.op !== "forro" || x.id == null || (typeof x.id !== "string" && !y(x.id))) return false;
if (x.contorno != null && x.ponto != null) return false;
var D = false, E = { base: [-10000, 10000], deslocNivel: [-200, 200], inclinacao: [0, 60], dirInclinacao: [-3600, 3600] };
if (x.contorno !== undefined) { if (x.contorno !== null && !(B(x.contorno) && x.contorno.every(C))) return false; D = true; }
if (x.ponto !== undefined) { if (x.ponto !== null && !A(x.ponto)) return false; D = true; }
if (x.furos !== undefined) {
if (x.furos !== null && !(Array.isArray(x.furos) && x.furos.length <= 100 && x.furos.every(function (J) { return z(J) && B(J.pts); }))) return false;
D = true;
}
if (x.nivelId !== undefined) { if (x.nivelId !== null && !(typeof x.nivelId === "string" && x.nivelId.length > 0 && x.nivelId.length <= 120) && !y(x.nivelId)) return false; D = true; }
for (var F in E) {
if (!E.hasOwnProperty(F) || x[F] === undefined) continue;
if (x[F] !== null && !(y(x[F]) && x[F] >= E[F][0] && x[F] <= E[F][1])) return false;
D = true;
}
if (x.tipoId !== undefined) { if (x.tipoId !== null && !(typeof x.tipoId === "string" && x.tipoId.length > 0 && x.tipoId.length <= 60)) return false; D = true; }
if (x.telhado !== undefined) { if (x.telhado !== null && !((typeof x.telhado === "string" && x.telhado.length > 0 && x.telhado.length <= 120) || y(x.telhado))) return false; D = true; }
if (x.delimitaAmbiente !== undefined) { if (x.delimitaAmbiente !== null && typeof x.delimitaAmbiente !== "boolean") return false; D = true; }
if (x.tipoForro !== undefined) {
if (x.tipoForro !== null) {
if (!z(x.tipoForro) || !Array.isArray(x.tipoForro.camadas) || !x.tipoForro.camadas.length || x.tipoForro.camadas.length > 12) return false;
var G = 0;
for (var H = 0; H < x.tipoForro.camadas.length; H++) {
var I = x.tipoForro.camadas[H];
if (!z(I) || !y(I.e) || !(I.e > 0 && I.e <= 0.5)) return false;
if ((I.rotulo != null && typeof I.rotulo !== "string") || (I.material != null && typeof I.material !== "string")) return false;
G += I.e;
}
if (!(G <= 0.6)) return false;
if ((x.tipoForro.id != null && typeof x.tipoForro.id !== "string") || (x.tipoForro.rotulo != null && typeof x.tipoForro.rotulo !== "string")) return false;
}
D = true;
}
return D;
},
opP10Valida: function (x) {
function y(J) { return typeof J === "number" && isFinite(J); }
function z(J) { return (typeof J === "string" && J.length > 0 && J.length <= 120) || y(J); }
function A(J, K) { return typeof J === "string" && J.trim().length > 0 && J.length <= (K || 80); }
function B(J) { return Array.isArray(J) && J.length > 0 && J.length <= 2000 && J.every(z); }
function C(J, K) { return !!J && typeof J === "object" && !Array.isArray(J) && Object.keys(J).every(function (L) { return L.length > 0 && K(J[L]); }); }
if (!x) return false;
if (x.op === "fases") {
if (!Array.isArray(x.lista) || !x.lista.length || x.lista.length > 20) return false;
var D = {};
for (var E = 0; E < x.lista.length; E++) {
var F = x.lista[E];
if (!A(F, 40) || F.trim() === "Nenhum" || D[F.trim()]) return false;
D[F.trim()] = 1;
}
if (x.renomear != null && !C(x.renomear, function (J) { return A(J, 40); })) return false;
if (x.demolicao != null && !C(x.demolicao, function (J) { return J === null || (typeof J === "string" && J.length <= 24); })) return false;
if (x.reforma != null && typeof x.reforma !== "boolean") return false;
if (x.pisoManter != null && !(Array.isArray(x.pisoManter) && x.pisoManter.length <= 2000 && x.pisoManter.every(z))) return false;
return true;
}
if (x.op === "grupo") {
if (!z(x.id)) return false;
var G = x.acao, H = x.inst == null || z(x.inst);
if (["dx", "dz", "dy"].some(function (J) { return x[J] != null && !y(x[J]); })) return false;
if (x.nivelId != null && !z(x.nivelId)) return false;
if (G === "criar") return A(x.nome) && B(x.membros);
if (G === "colar") return z(x.inst);
if (G === "editar") return (x.nome == null || A(x.nome)) && (x.membros == null || B(x.membros)) && (x.nome != null || x.membros != null);
if (G === "moverInst") return z(x.inst) && y(x.dx) && y(x.dz);
if (G === "apagarInst") return z(x.inst);
if (G === "desagrupar" || G === "apagar") return H;
return false;
}
if (x.op === "opcoes") {
var I = x.acao;
if (I === "retirar") return B(x.ids);
if (!z(x.id)) return false;
if (I === "conjunto") return A(x.nome);
if (I === "opcao") return z(x.conjunto) && A(x.nome) && (x.principal == null || typeof x.principal === "boolean");
if (I === "incluir") return B(x.ids);
return I === "principal" || I === "apagar" || I === "aceitar";
}
return false;
},
opP3Valida: function (x) {
if (!x || !q[x.op] || x.id == null || (typeof x.id !== "string" && !(typeof x.id === "number" && isFinite(x.id)))) return false;
var y = p(q[x.op]);
if (y && y.opValida) return y.opValida(x);
function z(A, B) { if (Array.isArray(A)) return B < 1 && A.every(function (C) { return !Array.isArray(C) && z(C, B + 1); }); if (A && typeof A === "object") return Object.keys(A).every(function (C) { return z(A[C], B); }); return true; }
return Object.keys(x).every(function (A) { return z(x[A], 0); });
},
sanear: function (x) {
x = (Array.isArray(x) ? x : []).map(function (C) {
if (!C || C.op !== "lote") return C;
if (C.id == null || !Array.isArray(C.ops)) return null;
var D = w.sanear(C.ops.filter(function (H) { return !(H && H.op === "lote"); }));
if (!D.length) return null;
var E = { op: "lote", id: C.id, ops: D };
if (C.origem) E.origem = String(C.origem).slice(0, 20);
if (C.pedido) E.pedido = String(C.pedido).slice(0, 300);
if (C.nivelMover && typeof C.nivelMover === "object" && C.nivelMover.antes && C.nivelMover.depois) {
var F = { antes: {}, depois: {} };
["antes", "depois"].forEach(function (H) { Object.keys(C.nivelMover[H] || {}).slice(0, 200).forEach(function (I) { var J = Number(C.nivelMover[H][I]); if (isFinite(J) && Math.abs(J) < 1e4) F[H][String(I).slice(0, 120)] = J; }); });
if (Object.keys(F.antes).length) E.nivelMover = F;
}
if (Array.isArray(C.vistaMuda)) {
var G = C.vistaMuda.filter(function (H) { return !!H && H.a === "vistas" && typeof H.k === "string" && /^d2v-/.test(H.k); }).slice(0, 4);
if (G.length) E.vistaMuda = G;
}
return E;
});
function y(C) { return typeof C === "number" && isFinite(C); }
function z(C) {
return !!C && typeof C === "object" && typeof C.tipo === "string" &&
y(C.cx) && y(C.cy) && y(C.cz) &&
y(C.comprimento) && C.comprimento > 0 &&
y(C.altura) && C.altura > 0 &&
y(C.espessura) && C.espessura > 0 &&
y(C.rotY) &&
(C.arco == null || (!!C.arco.m && y(C.arco.m.x) && y(C.arco.m.z) && (!m() || m().validar(C).ok)));
}
var A = e(), B = {};
return (Array.isArray(x) ? x : []).filter(function (C) {
if (!C) return false;
if (C.id == null && C.novos && (C.op === "matriz" || (C.op === "transformar" && C.copia))) {
var D = JSON.stringify(C);
if (B[D]) return false;
B[D] = 1;
}
if (C.op === "lote") return true;
if (A && A.ehOp(C.op)) return A.opValida(C);
if (C.op === "criar") return C.id != null && z(C.caixa);
if (C.op === "mover" || C.op === "apagar" || C.op === "desanotar") return C.id != null;
if (C.op === "apagarIfc") return typeof C.uid === "string" && C.uid.length > 0;
if (C.op === "anotar") return C.id != null && C.texto != null && String(C.texto).length > 0;
if (C.op === "familia") return C.id != null && typeof C.famId === "string" && C.famId.length > 0 &&
(C.host ? (C.host.id != null && y(C.host.t)) : (y(C.x) && y(C.z))) && (C.inst == null || typeof C.inst === "object");
if (C.op === "instancia") return C.id != null && (C.famId == null || (typeof C.famId === "string" && C.famId.length > 0)) && (C.x == null || y(C.x)) && (C.z == null || y(C.z)) &&
(C.tipoId != null || C.famId != null || (C.inst && typeof C.inst === "object") || y(C.rotY) || y(C.y) || C.nivelId !== undefined);
if (C.op === "orcar") return C.id != null && Array.isArray(C.servicos) && C.servicos.every(function (H) {
return !!H && (typeof H.codigo === "string" || typeof H.codigo === "number") && w.medidaValida(H.medida) &&
(H.fator == null || (y(H.fator) && H.fator > 0));
});
if (C.op === "volume") {
if (C.id == null || !C.volume || typeof C.volume !== "object" || !C.volume.receita) return false;
var E = f();
return E ? E.receitaValida(C.volume.receita) : typeof C.volume.receita.forma === "string";
}
if (C.op === "volBool") return C.id != null && C.ferramenta != null && C.ferramenta !== C.id && (C.tipo === "uniao" || C.tipo === "subtracao" || C.tipo === "intersecao");
if (C.op === "volEmpurrar") return C.id != null && Array.isArray(C.ponto) && C.ponto.length === 3 && C.ponto.every(y) &&
Array.isArray(C.normal) && C.normal.length === 3 && C.normal.every(y) && y(C.dist) && C.dist !== 0;
if (C.op === "volProps") return C.id != null && (C.categoria != null || C.material != null || C.nome != null || C.agua !== undefined);
if (C.op === "eixo") return C.id != null && !!C.eixo && y(C.eixo.x0) && y(C.eixo.z0) && y(C.eixo.x1) && y(C.eixo.z1) &&
Math.sqrt(Math.pow(C.eixo.x1 - C.eixo.x0, 2) + Math.pow(C.eixo.z1 - C.eixo.z0, 2)) > 0.05;
if (C.op === "renomear") return C.id != null && typeof C.nome === "string" && C.nome.trim().length > 0;
if (C.op === "furo") return C.id != null && Array.isArray(C.furo) && C.furo.length >= 3 && C.furo.every(function (H) { return !!H && y(H.x) && y(H.z); });
if (C.op === "ajustar") return C.id != null && !!C.campos && typeof C.campos === "object" && !Array.isArray(C.campos) && Object.keys(C.campos).length > 0 &&
Object.keys(C.campos).every(function (H) { return ["anexarTopo", "anexarTelhado", "unir", "inverterFaces", "juntaCanto", "tipoParede", "tipoLaje", "perfil", "material", "escada", "guarda", "restricoes",
"linhaLoc", "virar", "uniao", "estrut", "rampa", "contorno", "tipoPiso", "blocosPlanta", "fechamento"].indexOf(H) >= 0; }) &&
(C.campos.restricoes == null || (typeof C.campos.restricoes === "object" && !Array.isArray(C.campos.restricoes))) &&
(C.campos.contorno == null || (Array.isArray(C.campos.contorno) && C.campos.contorno.length >= 3 && C.campos.contorno.length <= 500 && C.campos.contorno.every(function (H) { return H && y(H.x) && y(H.z) && (H.pr == null || (typeof H.pr === "string" && H.pr.length > 0 && H.pr.length <= 120) || y(H.pr)) && (H.pf == null || H.pf === "externa" || H.pf === "eixo" || H.pf === "interna") && (H.po == null || (y(H.po) && Math.abs(H.po) <= 10)); })));
if (C.op === "ajustarTipo" || C.op === "marcar") return w.opParamValida(C);
if (C.op === "unirGeometria" || C.op === "desunirGeometria" || C.op === "alternarUniao") return ["a", "b"].every(function (H) { return (typeof C[H] === "string" && C[H].length > 0) || y(C[H]); }) && String(C.a) !== String(C.b);
if (w.opAmbiente(C.op)) return w.opAmbienteValida(C);
if (C.op === "vinculoPonta" || C.op === "vinculoDesatualizar") return w.opVinculoValida(C);
if (C.op === "elevar") return w.opElevarValida(C);
if (C.op === "forro") return w.opForroValida(C);
if (C.op === "fases" || C.op === "grupo" || C.op === "opcoes") return w.opP10Valida(C);
if (/^(topossolido|subregiao|plataforma|divisa|implantacao|compTerreno|rotuloCurvas)$/.test(C.op)) return w.opTerrenoValida(C);
if (q[C.op]) return w.opP3Valida(C);
if (C.op === "cobertura") return C.id != null && !!C.cobertura && Array.isArray(C.cobertura.planos) && C.cobertura.planos.length > 0 &&
C.cobertura.planos.every(function (H) { return y(H.cx) && y(H.cy) && y(H.cz) && H.comprimento > 0 && H.largura > 0 && H.espessura > 0 && y(H.rotX) && y(H.rotY); });
for (var F = 0; F < w._ext.length; F++) {
var G; try { G = w._ext[F].valida ? w._ext[F].valida(C) : undefined; } catch (H) { G = false; }
if (G !== undefined) return !!G;
}
return false;
});
}
};
a.BimEdit = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : globalThis);
