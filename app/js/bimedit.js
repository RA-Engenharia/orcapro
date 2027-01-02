/*RA:f689617222b9d5268e7f2ade715897b1:9f7a95f21929902850bef237b826ca1f*/
(function (a) {
"use strict";
function b(v, w) { var x = Number(v); return isFinite(x) ? x : w; }
function c(v) { return Math.round(v * 10000) / 10000; }
function d() {
if (a.BimInst) return a.BimInst;
if (typeof require === "function") { try { return require("./biminst.js"); } catch (v) {} }
return null;
}
function e() {
if (a.BimVolume) return a.BimVolume;
if (typeof require === "function") { try { return require("./bimvolume.js"); } catch (v) {} }
return null;
}
function f() {
if (a.BimAgua) return a.BimAgua;
if (typeof require === "function") { try { return require("./bimagua.js"); } catch (v) {} }
return null;
}
function g(v) {
var w = {}, x = ["altura", "litros", "pct"].filter(function (y) { return v && v[y] != null && v[y] !== "" && isFinite(Number(v[y])); })[0];
if (x) w[x] = Number(v[x]);
return w;
}
function h() {
if (a.BimParam) return a.BimParam;
if (typeof require === "function") { try { return require("./bimparam.js"); } catch (v) {} }
return null;
}
function i() {
if (a.BimAmbiente) return a.BimAmbiente;
if (typeof require === "function") { try { return require("./bimambiente.js"); } catch (v) {} }
return null;
}
function j() {
if (a.BimEstrut) return a.BimEstrut;
if (typeof require === "function") { try { return require("./bimestrut.js"); } catch (v) {} }
return null;
}
function k() {
if (a.BimCurva) return a.BimCurva;
if (typeof require === "function") { try { return require("./bimcurva.js"); } catch (v) {} }
return null;
}
function l(v) {
if (!v || !v.opcoes || !Array.isArray(v.opcoes.conjuntos) || !v.opcoes.conjuntos.length) return null;
if (a.BimOpcoes) return a.BimOpcoes;
if (typeof require === "function") { try { return require("./bimopcoes.js"); } catch (w) {} }
return null;
}
function m() {
if (a.BimForro) return a.BimForro;
if (typeof require === "function") { try { return require("./bimforro.js"); } catch (v) {} }
return null;
}
function n(v) {
var w = v === "f" ? "BimFundacao" : "BimTelhado", x = v === "f" ? "./bimfundacao.js" : "./bimtelhado.js";
if (a[w]) return a[w];
if (typeof require === "function") { try { return require(x); } catch (y) {} }
return null;
}
var o = { telhado: "t", borda: "t", fundacao: "f" };
var p = { generico: "IFCBUILDINGELEMENTPROXY", parede: "IFCWALL", laje: "IFCSLAB", pilar: "IFCCOLUMN", viga: "IFCBEAM", cobertura: "IFCROOF" };
var q = { generico: "Genérico", parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", cobertura: "Cobertura" };
var r = {};
function s(v) { return [b(v.comprimento, 0), b(v.altura, 0), b(v.espessura, 0)].join("|"); }
function t(v, w) {
if (!v) return null;
var x = v._nichos;
if (!x && v.id != null) { var y = r[String(v.id)]; if (y && y.geo === s(v)) x = y.z; }
return x && Math.abs(b(w, 0) - x.av) < 1e-9 ? x : null;
}
var u = {
nichoDe: t,
parede: function (v, w, x, y, z) {
var A = w.x - v.x, B = w.z - v.z;
var C = Math.sqrt(A * A + B * B);
if (!(C > 0.01)) return null;
if (!(C <= 1e4) || !isFinite(v.x + v.z + w.x + w.z)) return null;
x = b(x, 0.15); y = b(y, 2.8); z = b(z, 0);
if (!(x > 0) || !(y > 0)) return null;
return {
tipo: "parede", ifc: "IFCWALL",
cx: c((v.x + w.x) / 2), cy: c(z + y / 2), cz: c((v.z + w.z) / 2),
comprimento: c(C), altura: c(y), espessura: c(x),
rotY: c(Math.atan2(-B, A)),
area: c(C * y),
volume: c(C * y * x)
};
},
paredeCurva: function (v, w, x, y, z, A) {
var B = k(); return B ? B.parede(v, w, x, y, z, A) : null;
},
laje: function (v, w, x, y) {
var z = Math.abs(w.x - v.x), A = Math.abs(w.z - v.z);
if (!(z > 0.05) || !(A > 0.05)) return null;
x = b(x, 0.10); y = b(y, 0);
if (!(x > 0)) return null;
return {
tipo: "laje", ifc: "IFCSLAB",
cx: c((v.x + w.x) / 2), cy: c(y - x / 2), cz: c((v.z + w.z) / 2),
comprimento: c(z), altura: c(x), espessura: c(A),
rotY: 0,
area: c(z * A),
volume: c(z * A * x)
};
},
pilar: function (v, w, x, y) {
if (!v || !isFinite(Number(v.x)) || !isFinite(Number(v.z))) return null;
w = b(w, 0.20); x = b(x, 2.8); y = b(y, 0);
if (!(w > 0.02) || !(x > 0)) return null;
return {
tipo: "pilar", ifc: "IFCCOLUMN",
cx: c(v.x), cy: c(y + x / 2), cz: c(v.z),
comprimento: c(w), altura: c(x), espessura: c(w),
rotY: 0,
area: c(w * w),
volume: c(w * w * x),
comprimentoPilar: c(x)
};
},
eixoDaCaixa: function (v) {
var w = Math.cos(v.rotY), x = Math.sin(v.rotY), y = v.comprimento / 2;
return [
{ x: c(v.cx - y * w), z: c(v.cz + y * x) },
{ x: c(v.cx + y * w), z: c(v.cz - y * x) }
];
},
viga: function (v, w, x, y, z) {
var A = w.x - v.x, B = w.z - v.z;
var C = Math.sqrt(A * A + B * B);
if (!(C > 0.05)) return null;
x = b(x, 0.14); y = b(y, 0.40); z = b(z, 2.8);
if (!(x > 0.02) || !(y > 0.02)) return null;
return {
tipo: "viga", ifc: "IFCBEAM",
cx: c((v.x + w.x) / 2), cy: c(z - y / 2), cz: c((v.z + w.z) / 2),
comprimento: c(C), altura: c(y), espessura: c(x),
rotY: c(Math.atan2(-B, A)),
area: c(C * (2 * y + x)),
volume: c(C * y * x),
comprimentoViga: c(C)
};
},
cobertura: function (v, w, x) {
x = x || {};
var y = Math.min(v.x, w.x), z = Math.max(v.x, w.x), A = Math.min(v.z, w.z), B = Math.max(v.z, w.z);
var C = z - y, D = B - A;
if (!(C > 0.3) || !(D > 0.3)) return null;
var E = x.aguas === 1 ? 1 : 2, F = b(x.inclinacao, 30) / 100, G = Math.max(0, b(x.beiral, 0.5)), H = b(x.espessura, 0.08), I = b(x.base, 2.8);
if (!(F > 0) || F > 3 || !(H > 0)) return null;
var J = x.cumeeira === "x" || x.cumeeira === "z" ? x.cumeeira : (C >= D ? "x" : "z");
var K = J === "x" ? C : D, L = J === "x" ? D : C, M = J === "x" ? 0 : Math.PI / 2;
var N = (y + z) / 2, O = (A + B) / 2, P = Math.atan(F), Q = [];
function R(W, X, Y, Z) {
var _ = Y / Math.cos(P);
Q.push({ cx: c(N + W * Math.sin(M)), cy: c(X), cz: c(O + W * Math.cos(M)),
comprimento: c(K + 2 * G), largura: c(_), espessura: c(H), rotY: c(M), rotX: c(Z * P), area: c((K + 2 * G) * _) });
}
var S;
if (E === 2) {
var T = L / 2 + G; S = I + (L / 2) * F;
R(+T / 2, S - (T / 2) * F, T, +1);
R(-T / 2, S - (T / 2) * F, T, -1);
} else {
var U = L + 2 * G; S = I + L * F;
R(0, I + (L / 2) * F, U, +1);
}
var V = 0; Q.forEach(function (W) { V += W.area; });
return { tipo: "cobertura", ifc: "IFCROOF", aguas: E, inclinacao: c(F * 100), beiral: c(G), espessura: c(H), base: c(I),
eixo: J, x0: c(y), x1: c(z), z0: c(A), z1: c(B), cumeeira: c(S), planos: Q,
area: c(V), areaProjecao: c((C + 2 * G) * (D + 2 * G)), volume: c(V * H), comprimentoCumeeira: c(E === 2 ? K + 2 * G : 0) };
},
posicaoHospedada: function (v, w) {
var x = v && v.arco ? k() : null; if (x) { var y = x.posicaoHospedada(v, w); if (y) return y; }
var z = Math.cos(v.rotY), A = Math.sin(v.rotY);
return { x: c(v.cx + w * z), y: c(v.cy - v.altura / 2), z: c(v.cz - w * A), rotY: v.rotY };
},
tNaParede: function (v, w) {
var x = v && v.arco ? k() : null; if (x) return x.tNaParede(v, w);
var y = Math.cos(v.rotY), z = Math.sin(v.rotY);
return c((w.x - v.cx) * y - (w.z - v.cz) * z);
},
vaosNaParede: function (v, w) {
var x = v && v.arco ? k() : null; if (x) return x.vaosNaParede(v, w);
var y = v.comprimento, z = v.altura, A = y / 2, B = [], C = [];
(w || []).map(function (L) {
var M = { id: L.id, x0: Math.max(-A, L.t - L.largura / 2), x1: Math.min(A, L.t + L.largura / 2),
y0: Math.max(0, b(L.peitoril, 0)), y1: Math.min(z, b(L.peitoril, 0) + L.altura) };
if (L.prof != null) M.prof = L.prof;
return M;
}).filter(function (L) { return L.x1 - L.x0 > 0.01 && L.y1 - L.y0 > 0.01; })
.sort(function (L, M) { return L.x0 - M.x0; })
.forEach(function (L) {
var M = B[B.length - 1];
if (M && L.x0 < M.x1 - 1e-6) { C.push(L.id); return; }
B.push(L);
});
var D = [], E = -A, F = 0, G = [], H = 0, I = 0, J = b(v.espessura, 0);
B.forEach(function (L) {
if (L.x0 - E > 1e-6) D.push({ x0: c(E), x1: c(L.x0), y0: 0, y1: c(z) });
if (L.y0 > 1e-6) D.push({ x0: c(L.x0), x1: c(L.x1), y0: 0, y1: c(L.y0) });
if (z - L.y1 > 1e-6) D.push({ x0: c(L.x0), x1: c(L.x1), y0: c(L.y1), y1: c(z) });
var M = (L.x1 - L.x0) * (L.y1 - L.y0);
if (L.prof != null && J > 0 && L.prof > 0 && J - L.prof >= u.FUNDO_MIN_NICHO - 1e-9) {
var N = L.prof, O = M * N / J, P = 2 * (L.y1 - L.y0) + (L.y1 < z - 1e-6 ? L.x1 - L.x0 : 0) + (L.y0 > 1e-6 ? L.x1 - L.x0 : 0);
L.nicho = { prof: c(N), fundo: c(J - N), face: v.inverterFaces ? "fora" : "dentro" };
G.push({ id: L.id, x0: L.x0, x1: L.x1, y0: L.y0, y1: L.y1, prof: L.nicho.prof, fundo: L.nicho.fundo, face: L.nicho.face, area: c(M), perimetro: c(P) });
H += O; I += P * N; F += O;
} else F += M;
delete L.prof;
E = L.x1;
});
if (A - E > 1e-6) D.push({ x0: c(E), x1: c(A), y0: 0, y1: c(z) });
var K = { pedacos: D, areaVaos: c(F), areaLiquida: c(y * z - F), conflitos: C, aceitos: B };
if (G.length) {
K.nichos = G;
K.nichoEq = c(H);
K.nichoFaces = { eq: H, lat: I, aberta: H + I, fechada: H, faceAberta: G[0].face, av: K.areaVaos, passantes: F - H };
}
return K;
},
FUNDO_MIN_NICHO: 0.005,
_ext: [],
estender: function (v) {
if (!v || !v.nome) return false;
u._ext = u._ext.filter(function (w) { return w.nome !== v.nome; }).concat([v]);
return true;
},
_fonteNiveis: null,
fonteNiveis: function (v) { u._fonteNiveis = typeof v === "function" ? v : null; return true; },
niveisAtuais: function () {
if (!u._fonteNiveis) return null;
try { var v = u._fonteNiveis(); return Array.isArray(v) ? v : null; } catch (w) { return null; }
},
aplicar: function (v, w) {
v = u.achatar(v);
var x = w && Array.isArray(w.niveis) ? w.niveis : u.niveisAtuais();
var y = {}, z = [], A = {}, B = [], C = {}, D = 0;
var E = {}, F = [], G = {}, H = [], I = {}, J = [];
var K = {}, L = [], M = a.BimArq || null;
var N = { caixas: y, ordem: z, fams: E, ordemF: F, cobs: G, ordemC: H, anot: A, ordemA: B, vols: I, ordemV: J, eixos: K, ordemE: L, ext: {}, niveis: x, _ops: v };
var O = d(), P = O ? O.novoEstado() : null;
var Q = i();
(v || []).forEach(function (ba) {
if (!ba || !ba.op) { D++; return; }
if ((ba.op === "mover" || ba.op === "apagar") && ba.id != null && [y, E, G, K].some(function (xa) { return xa[ba.id] && xa[ba.id].fixo; })) { D++; return; }
if (M && M.OPS_UNIAO && M.OPS_UNIAO.indexOf(ba.op) >= 0) { if (!M.aplicarOpUniao(ba, N)) D++; return; }
if (ba.op === "eixo" && ba.id != null && ba.eixo) {
K[ba.id] = { id: ba.id, x0: b(ba.eixo.x0, 0), z0: b(ba.eixo.z0, 0), x1: b(ba.eixo.x1, 0), z1: b(ba.eixo.z1, 0), nome: String(ba.eixo.nome || "?").slice(0, 12) };
if (L.indexOf(ba.id) < 0) L.push(ba.id);
return;
}
if (ba.op === "renomear" && K[ba.id]) { K[ba.id].nome = String(ba.nome || "").trim().slice(0, 12) || K[ba.id].nome; return; }
if (ba.op === "mover" && K[ba.id]) {
var ca = K[ba.id], da = b(ba.cx, 0) - (ca.x0 + ca.x1) / 2, ea = b(ba.cz, 0) - (ca.z0 + ca.z1) / 2;
var fa = j(); if (fa) fa.eixoMoveu(ca, da, ea, y, z);
ca.x0 = c(ca.x0 + da); ca.x1 = c(ca.x1 + da); ca.z0 = c(ca.z0 + ea); ca.z1 = c(ca.z1 + ea); return;
}
if (ba.op === "apagar" && K[ba.id]) { delete K[ba.id]; L.splice(L.indexOf(ba.id), 1); return; }
if (ba.op === "furo" && y[ba.id] && y[ba.id].contorno && Array.isArray(ba.furo)) {
(y[ba.id].furos = y[ba.id].furos || []).push({ pts: JSON.parse(JSON.stringify(ba.furo)) }); return;
}
if (ba.op === "ajustar" && y[ba.id] && ba.campos) { if (M) M.ajustar(y[ba.id], ba.campos); return; }
if (ba.op === "ajustar" && G[ba.id] && ba.campos && ba.campos.restricoes) { if (M) M.ajustar(G[ba.id], { restricoes: ba.campos.restricoes }); return; }
if (ba.op === "criar" && ba.caixa && ba.id != null) {
y[ba.id] = JSON.parse(JSON.stringify(ba.caixa));
y[ba.id].id = ba.id;
if (z.indexOf(ba.id) < 0) z.push(ba.id);
} else if (ba.op === "familia" && ba.id != null && ba.famId) {
E[ba.id] = { id: ba.id, famId: String(ba.famId), tipoId: ba.tipoId != null ? String(ba.tipoId) : "",
x: b(ba.x, 0), y: b(ba.y, 0), z: b(ba.z, 0), rotY: b(ba.rotY, 0),
inst: JSON.parse(JSON.stringify(ba.inst || {})), host: ba.host && ba.host.id != null ? { id: ba.host.id, t: b(ba.host.t, 0) } : null };
if (ba.nivelId != null && ba.nivelId !== "") E[ba.id].nivelId = String(ba.nivelId).slice(0, 80);
if (ba.segue && ba.segue.id != null) E[ba.id].segue = { id: String(ba.segue.id), ponta: ba.segue.ponta === "fim" ? "fim" : "ini", u: b(ba.segue.u, 0), k: b(ba.segue.k, 0) };
if (F.indexOf(ba.id) < 0) F.push(ba.id);
} else if (ba.op === "instancia" && E[ba.id]) {
if (ba.famId != null && String(ba.famId) !== E[ba.id].famId) {
E[ba.id].famId = String(ba.famId); E[ba.id].inst = {}; delete E[ba.id].tipoNomeado;
if (ba.x != null) E[ba.id].x = b(ba.x, E[ba.id].x);
if (ba.z != null) E[ba.id].z = b(ba.z, E[ba.id].z);
}
if (ba.tipoId != null) { if (String(ba.tipoId) !== E[ba.id].tipoId) delete E[ba.id].tipoNomeado; E[ba.id].tipoId = String(ba.tipoId); }
if (ba.inst) Object.keys(ba.inst).forEach(function (xa) { E[ba.id].inst[xa] = ba.inst[xa]; });
if (ba.inst && f()) f().gravar(E[ba.id].inst, ba.inst);
if (ba.rotY != null) E[ba.id].rotY = b(ba.rotY, E[ba.id].rotY);
if (ba.y != null) E[ba.id].y = b(ba.y, E[ba.id].y);
if (ba.nivelId !== undefined) { if (ba.nivelId === null || ba.nivelId === "") delete E[ba.id].nivelId; else E[ba.id].nivelId = String(ba.nivelId).slice(0, 80); }
} else if (ba.op === "volume" && ba.id != null && ba.volume && ba.volume.receita) {
var ga = ba.volume, ha = p[ga.categoria] ? ga.categoria : "generico";
I[ba.id] = { id: ba.id, tipo: "volume", categoria: ha, ifc: p[ha], material: String(ga.material || "Concreto").slice(0, 60),
nome: String(ga.nome || "").slice(0, 80), receita: JSON.parse(JSON.stringify(ga.receita)) };
if (ga.recortavel === true) I[ba.id].recortavel = true;
if (J.indexOf(ba.id) < 0) J.push(ba.id);
} else if (ba.op === "volBool" && I[ba.id] && I[ba.ferramenta] && ba.ferramenta !== ba.id && (ba.tipo === "uniao" || ba.tipo === "subtracao" || ba.tipo === "intersecao")) {
I[ba.id].receita = { forma: "bool", tipo: ba.tipo, a: I[ba.id].receita, b: I[ba.ferramenta].receita };
delete I[ba.ferramenta]; J.splice(J.indexOf(ba.ferramenta), 1);
} else if (ba.op === "volEmpurrar" && I[ba.id]) {
I[ba.id].receita = { forma: "empurrar", base: I[ba.id].receita, ponto: ba.ponto, normal: ba.normal, dist: b(ba.dist, 0) };
} else if (ba.op === "volProps" && I[ba.id]) {
if (ba.categoria && p[ba.categoria]) { I[ba.id].categoria = ba.categoria; I[ba.id].ifc = p[ba.categoria]; }
if (ba.material != null) I[ba.id].material = String(ba.material).slice(0, 60);
if (ba.nome != null) I[ba.id].nome = String(ba.nome).slice(0, 80);
if (ba.agua !== undefined) { if (ba.agua === null) delete I[ba.id].agua; else I[ba.id].agua = g(ba.agua); }
} else if (ba.op === "mover" && I[ba.id]) {
var ia = b(ba.dx, 0), ja = b(ba.dz, 0);
if (ia || ja) I[ba.id].receita = { forma: "mover", base: I[ba.id].receita, dx: c(ia), dy: 0, dz: c(ja) };
} else if (ba.op === "apagar" && I[ba.id]) {
delete I[ba.id]; J.splice(J.indexOf(ba.id), 1);
} else if (ba.op === "orcar" && ba.id != null && (y[ba.id] || G[ba.id] || E[ba.id] || I[ba.id])) {
(y[ba.id] || G[ba.id] || E[ba.id] || I[ba.id]).servicos = u.limparServicos(ba.servicos);
} else if (ba.op === "cobertura" && ba.id != null && ba.cobertura) {
G[ba.id] = JSON.parse(JSON.stringify(ba.cobertura)); G[ba.id].id = ba.id;
if (H.indexOf(ba.id) < 0) H.push(ba.id);
} else if (ba.op === "mover" && y[ba.id]) {
var ka = y[ba.id], la = ka.cx, ma = ka.cz;
if (ka.ima) delete ka.ima;
y[ba.id].cx = c(b(ba.cx, y[ba.id].cx));
y[ba.id].cz = c(b(ba.cz, y[ba.id].cz));
if (ka.b2 && M) M.transladar(ka, ka.cx - la, ka.cz - ma);
} else if (ba.op === "mover" && E[ba.id]) {
var na = E[ba.id];
var oa = na.host && ba.host && ba.host.id != null && y[ba.host.id] && y[ba.host.id].tipo === "parede" && isFinite(Number(ba.host.t)) ? ba.host : null;
if (oa) na.host = { id: oa.id, t: Math.round(Number(oa.t) * 1e6) / 1e6 };
else if (na.host && y[na.host.id]) na.host.t = u.tNaParede(y[na.host.id], { x: b(ba.cx, 0), z: b(ba.cz, 0) });
else { delete na.segue; na.x = c(b(ba.cx, na.x)); na.z = c(b(ba.cz, na.z)); }
} else if (ba.op === "mover" && G[ba.id]) {
var pa = G[ba.id], qa = (pa.x0 + pa.x1) / 2, ra = (pa.z0 + pa.z1) / 2, sa = b(ba.cx, qa) - qa, ta = b(ba.cz, ra) - ra;
pa.x0 = c(pa.x0 + sa); pa.x1 = c(pa.x1 + sa); pa.z0 = c(pa.z0 + ta); pa.z1 = c(pa.z1 + ta);
(pa.planos || []).forEach(function (xa) { xa.cx = c(xa.cx + sa); xa.cz = c(xa.cz + ta); });
} else if (ba.op === "apagar" && y[ba.id]) {
delete y[ba.id];
z.splice(z.indexOf(ba.id), 1);
} else if (ba.op === "apagar" && E[ba.id]) {
delete E[ba.id]; F.splice(F.indexOf(ba.id), 1);
} else if (ba.op === "apagar" && G[ba.id]) {
delete G[ba.id]; H.splice(H.indexOf(ba.id), 1);
} else if (ba.op === "apagarIfc" && ba.uid) {
C[ba.uid] = { uid: ba.uid, arq: ba.arq != null ? ba.arq : null, eid: ba.eid != null ? ba.eid : null };
} else if (ba.op === "anotar" && ba.id != null && ba.texto) {
A[ba.id] = { id: ba.id, x: b(ba.x, 0), y: b(ba.y, 0), z: b(ba.z, 0),
texto: String(ba.texto).slice(0, 200) };
if (B.indexOf(ba.id) < 0) B.push(ba.id);
} else if (ba.op === "desanotar" && A[ba.id]) {
delete A[ba.id];
B.splice(B.indexOf(ba.id), 1);
} else if (ba.op === "forro" || (N.forros && N.forros[ba.id] && (ba.op === "mover" || ba.op === "apagar" || ba.op === "orcar"))) {
var ua = m(); if (!ua || !ua.aplicarOp(ba, N)) D++;
} else if (o[ba.op] || (N.p3 && N.p3[ba.id] && (ba.op === "mover" || ba.op === "apagar" || ba.op === "orcar"))) {
var va = n(o[ba.op] || (N.p3[ba.id] === "fundacao" ? "f" : "t")); if (!va || !va.aplicarOp(ba, N)) D++;
} else if (Q && (Q.ehOp(ba.op) || ba.op === "mover" || ba.op === "apagar") && Q.aplicarOp(ba, N)) {
} else if (u.opAmbiente(ba.op)) {
D++;
} else if (ba.op === "ajustarTipo" || ba.op === "marcar") {
var wa = h(); if (wa && !wa.aplicarOp(ba, N)) D++;
} else if (P && O.aplicarOp(P, ba)) {
} else if (!u._ext.some(function (xa) { try { return !!(xa.aplicar && xa.aplicar(ba, N)); } catch (ya) { return false; } })) {
D++;
}
});
u._ext.forEach(function (ba) { try { if (ba.antesNiveis) ba.antesNiveis(N, x); } catch (ca) {} });
var R = (M && M.resolverNiveis) ? M.resolverNiveis({ caixas: z.map(function (ba) { return y[ba]; }), coberturas: H.map(function (ba) { return G[ba]; }) }, x) : null;
var S = 0, T = [];
F.forEach(function (ba) {
var ca = E[ba];
if (ca.host) {
var da = y[ca.host.id];
if (!da || da.tipo !== "parede") { S++; return; }
var ea = u.posicaoHospedada(da, ca.host.t);
ca.x = ea.x; ca.y = ea.y; ca.z = ea.z; ca.rotY = ea.rotY;
ca.inst.Espessura_parede = da.espessura;
if (da.arco) ca.inst.Parede_curva = 1;
}
T.push(ca);
});
var U = {
caixas: z.map(function (ba) { return y[ba]; }),
familias: T, orfas: S,
coberturas: H.map(function (ba) { return G[ba]; }),
volumes: J.map(function (ba) { return I[ba]; }),
eixos: L.map(function (ba) { return K[ba]; }),
anotacoes: B.map(function (ba) { return A[ba]; }),
removidosIfc: Object.keys(C),
removidosIfcInfo: Object.keys(C).map(function (ba) { return C[ba]; }),
instalacoes: P ? O.fechar(P) : { trechos: [], pecas: [] },
invalidas: D
};
if (R && (R.n || R.avisos)) { U.restricoes = R; U.niveisAssinatura = M.assinaturaNiveis(x); }
var V = N.param ? h() : null; if (V) V.antesDerivar(N, U);
if (N.telhados || N.bordas) { var W = n("t"); if (W) W.fim(N, U, x); }
if (N.forros) { var X = m(); if (X && X.vincular) X.vincular(N, U); }
var Y = a.BimContorno || null; if (!Y && typeof require === "function") { try { Y = require("./bimcontorno.js"); } catch (ba) {} } if (Y && Y.lajesAntes) Y.lajesAntes(U);
var Z = a.BimIma || null; if (!Z && typeof require === "function") { try { Z = require("./bimima.js"); } catch (ba) {} } if (Z && Z.antes) Z.antes(U);
if (N.fundacoes) { var _ = n("f"); if (_) _.fim(N, U, x); }
if (M && M.derivar) M.derivar(U);
if (Y && Y.lajesDepois) Y.lajesDepois(U);
if (Z && Z.depois) Z.depois(U);
if (N.forros) { var $ = m(); if ($) $.fim(N, U, x); }
if (Q && N.amb) Q.fim(N, U, x);
if (U.forros && U.ambientes) { var aa = m(); if (aa && aa.ligarAmbientes) aa.ligarAmbientes(U); }
u._ext.forEach(function (ba) { try { if (ba.fim) ba.fim(N, U, x); } catch (ca) {} });
return U;
},
vaosDasParedes: function (v, w) {
var x = {}, y = {};
if (typeof w !== "function") return y;
var z = l(v), A = z && z.escolhaAtual ? z.escolhaAtual(v) : null;
((v && v.familias) || []).forEach(function (B) {
if (!B.host) return;
if (z && B.opcaoProjeto && !z.visivel(B, v, A)) return;
var C = w(B.famId, B.tipoId, B.inst);
if (!C || !C.abertura) return;
(x[B.host.id] = x[B.host.id] || []).push({ id: B.id, t: B.host.t + (Number(C.abertura.deslocX) || 0), largura: C.abertura.largura, altura: C.abertura.altura, peitoril: C.abertura.peitoril, prof: C.abertura.profundidade });
});
((v && v.caixas) || []).forEach(function (B) {
if (B.tipo === "parede" && x[B.id]) y[B.id] = u.vaosNaParede(B, x[B.id]);
if (B.tipo === "parede") {
var C = y[B.id] && y[B.id].nichoFaces ? y[B.id].nichoFaces : null;
if (B.id != null) { if (C) r[String(B.id)] = { z: C, geo: s(B) }; else delete r[String(B.id)]; }
if (B.tipoParede && B.tipoParede.fech) { try { Object.defineProperty(B, "_fechVaos", { value: y[B.id] ? { area: b(y[B.id].areaVaos, 0), aceitos: y[B.id].aceitos || [] } : null, writable: true, configurable: true, enumerable: false }); } catch (D) {} }
if (C || B._nichos) { try { Object.defineProperty(B, "_nichos", { value: C, writable: true, configurable: true, enumerable: false }); } catch (D) {} }
}
});
return y;
},
FAMILIAS_CORTA_PISO: { "hid-ralo": 1, "hid-ralo-linear": 1, "hid-caixa-sifonada": 1 },
FOLGA_RALO: 0.003,
furosDosRalos: function (v, w) {
var x = [], y = u.FOLGA_RALO, z = 1e-6;
if (typeof w !== "function" || !v) return x;
function A(D, E, F) {
var G = false, H, I, J, K;
for (H = 0, I = F.length - 1; H < F.length; I = H++) { J = F[H]; K = F[I]; if (((J.z > E) !== (K.z > E)) && (D < (K.x - J.x) * (E - J.z) / (K.z - J.z) + J.x)) G = !G; }
return G;
}
function B(D) { return typeof D === "number" && isFinite(D) && D > 0 ? D : 0; }
var C = (v.caixas || []).filter(function (D) { return D && D.tipo === "laje" && D.contorno && D.contorno.length >= 3; });
if (!C.length) return x;
(v.familias || []).forEach(function (D) {
var E = w(D.famId, D.tipoId, D.inst);
if (!E || E.ok === false) return;
if (!u.FAMILIAS_CORTA_PISO[D.famId] && !E.cortaPiso) return;
var F = E.valores || {}, G = E.caixa, H, I;
if (B(F.Comprimento)) { H = B(F.Comprimento); I = B(F.Largura) || B(F.Profundidade); }
else { H = B(F.Largura); I = B(F.Profundidade) || H; }
if (!H || !I) { if (G && isFinite(G.x1 - G.x0) && isFinite(G.z1 - G.z0)) { H = G.x1 - G.x0; I = G.z1 - G.z0; } }
if (!(H > 0) || !(I > 0)) return;
var J = G && isFinite(G.y0) && G.y0 < 0 ? -G.y0 : (B(F.Altura) || 0.05);
var K = Number(D.x) || 0, L = Number(D.z) || 0, M = Number(D.y) || 0, N = Number(D.rotY) || 0, O = Math.cos(N), P = Math.sin(N);
var Q = H / 2 + y, R = I / 2 + y;
var S = [[-Q, -R], [Q, -R], [Q, R], [-Q, R]].map(function (T) { return { x: K + T[0] * O + T[1] * P, z: L - T[0] * P + T[1] * O }; });
C.forEach(function (T) {
var U = Number(T.cy) - Number(T.altura) / 2, V = Number(T.cy) + Number(T.altura) / 2;
if (!(V > M - J + z) || !(U < M + 0.001)) return;
if (!A(K, L, T.contorno)) return;
if (!S.every(function (X) { return A(X.x, X.z, T.contorno); })) return;
var W = (T.furos || []).some(function (X) {
var Y = X && X.pts ? X.pts : [];
if (Y.length < 3) return false;
return S.some(function (Z) { return A(Z.x, Z.z, Y); }) || Y.some(function (Z) { return A(Z.x, Z.z, S); });
});
if (W) return;
x.push({ lajeId: T.id, ralo: D.id, x: K, z: L, y: M, pts: S.map(function (X) { return { x: X.x, z: X.z }; }) });
});
});
return x;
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
medidaValida: function (v) {
return typeof v === "string" && (Object.prototype.hasOwnProperty.call(u.MEDIDAS_ORC, v) || /^servico:[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]*$/.test(v));
},
limparServicos: function (v) {
return (Array.isArray(v) ? v : []).filter(function (w) {
return w && u.medidaValida(w.medida) && (typeof w.codigo === "string" || typeof w.codigo === "number");
}).map(function (w) {
var x = Number(w.fator), y = { codigo: String(w.codigo).trim().slice(0, 24), medida: w.medida, fator: isFinite(x) && x > 0 ? x : 1 };
if (w.rotulo) y.rotulo = String(w.rotulo).slice(0, 80);
return y;
});
},
medidasDe: function (v, w, x) {
var y = {}, z = b(w, 0), A = x ? function (S) { return S; } : c;
if (!v) return y;
var B = x && v._exato ? v._exato : null;
function C(S, T) {
if (B && typeof B[S] === "number" && isFinite(B[S])) return B[S];
var U = v[S];
if (x && T != null && isFinite(T) && (U == null || Math.abs(c(T) - Number(U)) < 1e-9)) return T;
return b(U, T);
}
if (v.tipo === "volume") {
var D = v.medidas; if (!D) return y;
y.un = 1; y.volume = A(b(D.volume, 0)); y.area = A(b(D.area, 0)); y.areaBruta = y.area;
if (D.areaProjecao != null) y.areaProjecao = A(D.areaProjecao);
if (D.comprimento != null) y.comprimento = A(D.comprimento); else if (D.altura != null) y.comprimento = A(D.altura);
if (D.comprimentoEixo != null) y.comprimentoEixo = A(D.comprimentoEixo);
return y;
}
if (v.tipo === "rodape") {
y.un = 1; y.comprimento = c(b(v.comprimento, 0)); y.area = c(b(v.area, 0)); y.areaBruta = y.area; y.volume = c(b(v.volume, 0));
return y;
}
if (v.tipo === "forro") {
y.un = 1; y.area = c(b(v.area, 0)); y.areaBruta = c(b(v.areaBruta, 0)); y.comprimento = c(b(v.perimetro, 0)); y.volume = c(b(v.volume, 0));
return y;
}
if (v.tipo === "telhado" || v.tipo === "borda" || v.tipo === "fundacao") {
var E = n(v.tipo === "fundacao" ? "f" : "t"); return E ? E.medidas(v, x) : y;
}
if (v.planos) {
y.area = A(b(v.area, 0)); y.areaProjecao = A(b(v.areaProjecao, 0)); y.volume = A(b(v.volume, 0));
y.comprimento = A(b(v.comprimentoCumeeira, 0)); y.un = 1;
return y;
}
var F = b(v.comprimento, 0), G = b(v.altura, 0), H = b(v.espessura, 0);
if (v.medidas && (v.tipo === "escada" || v.tipo === "guarda" || v.tipo === "rampa" || v.tipo === "metal")) {
var I = B && B.medidas ? B.medidas : {};
Object.keys(v.medidas).forEach(function (S) { if (typeof v.medidas[S] === "number") y[S] = A(typeof I[S] === "number" && isFinite(I[S]) ? I[S] : v.medidas[S]); });
if (y.area != null) y.areaBruta = y.area;
return y;
}
y.un = 1;
if (v.tipo === "parede") {
y.areaBruta = A(C("area", F * G)); y.area = A(y.areaBruta - z); y.volume = A(y.area * H);
y.comprimento = A(v.comprimentoLiq != null ? C("comprimentoLiq", F) : F); y.areaForma = A(2 * y.area);
var J = t(v, z);
if (J) y.areaForma = A(2 * (C("area", F * G) - J.passantes) + J.lat);
if (v.faces) {
var K = B && B.faces ? B.faces : v.faces;
var L = v.arco && v._vaosCurva && Math.abs(v._vaosCurva.areaVaos - z) < 1e-9 ? v._vaosCurva : null;
var M = t(v, z), N = M ? (M.faceAberta === "fora" ? M.aberta : M.fechada) : 0, O = M ? (M.faceAberta === "dentro" ? M.aberta : M.fechada) : 0;
y.areaFora = A(Math.max(0, b(K.fora, 0) - (L ? L.fora : z) + N)); y.areaDentro = A(Math.max(0, b(K.dentro, 0) - (L ? L.dentro : z) + O));
}
var P = a.BimFechamento || null;
if (P && P.eh(v)) {
var Q = P.resumo(v, v._fechVaos && Math.abs(v._fechVaos.area - z) < 1e-9 ? v._fechVaos.aceitos : []), R = v._fechVaos && Math.abs(v._fechVaos.area - z) < 1e-9 ? 1 : (y.areaBruta > 0 ? y.area / y.areaBruta : 1);
y.area = A(Q.area * R); y.volume = A(Q.volume * R); delete y.areaForma; delete y.areaFora; delete y.areaDentro;
y.fechamento = Q; if (Q.massa != null) y.massa = A(Q.massa * R);
}
} else if (v.tipo === "laje") {
y.area = A(C("area", F * H)); y.areaBruta = y.area; y.volume = A(C("volume", F * H * G));
y.comprimento = A(v.perimetro != null ? C("perimetro", 0) : 2 * (F + H));
y.areaForma = y.area;
} else if (v.tipo === "pilar") {
y.volume = A(C("volume", F * H * G)); y.comprimento = A(C("comprimentoPilar", G));
y.areaForma = A((v.perimetroSecao != null ? C("perimetroSecao", 0) : 2 * (F + H)) * y.comprimento); y.area = y.areaForma; y.areaBruta = y.areaForma;
if (v.massa != null) y.massa = A(C("massa", 0));
} else if (v.tipo === "viga") {
y.volume = A(C("volume", F * H * G)); y.comprimento = A(C("comprimentoViga", F));
y.areaForma = A(C("area", y.comprimento * (2 * G + H))); y.area = y.areaForma; y.areaBruta = y.areaForma;
if (v.massa != null) y.massa = A(C("massa", 0));
} else {
y.volume = A(F * H * G); y.comprimento = A(F); y.area = A(F * G); y.areaBruta = y.area;
}
return y;
},
qto: function (v, w) {
var x = { parede: { n: 0, area: 0, volume: 0, comprimento: 0, areaVaos: 0 },
laje: { n: 0, area: 0, volume: 0 },
pilar: { n: 0, volume: 0, comprimento: 0 },
viga: { n: 0, volume: 0, comprimento: 0, areaForma: 0 },
cobertura: { n: 0, area: 0, areaProjecao: 0, volume: 0, cumeeira: 0 },
volume: { n: 0, volume: 0, area: 0, semMedida: 0, porCategoria: {} },
familias: {},
escada: { n: 0, volume: 0, espelhos: 0, pisos: 0, areaPiso: 0 },
guarda: { n: 0, comprimento: 0, montantes: 0 },
perfis: {}, camadas: {} };
function y(C) { C = Number(C); return isFinite(C) ? C : 0; }
var z = u.vaosDasParedes(v, w), A = a.BimArq || null;
function B(C) {
if (!C.perfil || !C.material || C.material === "concreto") return false;
var D = C.material + "|" + (C.perfilRotulo || C.perfil.forma), E = x.perfis[D] || (x.perfis[D] = { material: C.material, perfil: C.perfilRotulo || C.perfil.forma, tipo: C.tipo, n: 0, comprimento: 0, volume: 0, massa: 0 });
E.n++; E.comprimento = c(E.comprimento + y(C.tipo === "pilar" ? C.comprimentoPilar : C.comprimentoViga)); E.volume = c(E.volume + y(C.volume)); E.massa = c(E.massa + y(C.massa));
return true;
}
((v && v.caixas) || []).forEach(function (C) {
if (C.tipo === "parede" && a.BimFechamento && a.BimFechamento.eh(C)) {
var D = a.BimFechamento.resumo(C, z[C.id] ? z[C.id].aceitos : []), E = C.tipoParede.rotulo, F = (x.fechamentos = x.fechamentos || {})[E] || (x.fechamentos[E] = { rotulo: E, n: 0, area: 0, pecas: 0, metros: 0, metrosTravessa: 0, metrosMoldura: 0, blocos: 0, blocosCortados: 0, volume: 0, areaPintura: 0, comp: D.comp, insumo: D.insumo });
F.n++; ["area", "pecas", "metros", "metrosTravessa", "metrosMoldura", "blocos", "blocosCortados", "volume", "areaPintura"].forEach(function (J) { F[J] = c(F[J] + y(D[J])); });
} else if (C.tipo === "parede") {
var G = z[C.id] ? z[C.id].areaVaos : 0;
x.parede.n++; x.parede.area = c(x.parede.area + y(C.area) - G);
x.parede.areaVaos = c(x.parede.areaVaos + G);
x.parede.volume = c(x.parede.volume + y(C.volume) - G * y(C.espessura));
x.parede.comprimento = c(x.parede.comprimento + y(C.comprimentoLiq != null ? C.comprimentoLiq : C.comprimento));
if (C.tipoParede && A) A.camadasDe(C, G, z[C.id] ? z[C.id].aceitos : null).forEach(function (J) {
var K = J.face + "|" + J.rotulo, L = x.camadas[K] || (x.camadas[K] = { rotulo: J.rotulo, face: J.face, servico: J.servico, area: 0, volume: 0 });
L.area = c(L.area + J.area); L.volume = c(L.volume + J.volume);
});
} else if (C.tipo === "escada") {
var H = C.medidas || {};
x.escada.n++; x.escada.volume = c(x.escada.volume + y(H.volume)); x.escada.espelhos += y(H.espelhos);
x.escada.pisos += y(H.pisos); x.escada.areaPiso = c(x.escada.areaPiso + y(H.area));
} else if (C.tipo === "guarda") {
var I = C.medidas || {};
x.guarda.n++; x.guarda.comprimento = c(x.guarda.comprimento + y(I.comprimento)); x.guarda.montantes += y(I.montantes);
} else if (C.tipo === "viga") {
x.viga.n++;
if (B(C)) { x.viga.comprimento = c(x.viga.comprimento + y(C.comprimentoViga)); return; }
x.viga.volume = c(x.viga.volume + y(C.volume));
x.viga.comprimento = c(x.viga.comprimento + y(C.comprimentoViga != null ? C.comprimentoViga : C.comprimento));
x.viga.areaForma = c(x.viga.areaForma + y(C.area));
} else if (C.tipo === "laje") {
x.laje.n++; x.laje.area = c(x.laje.area + y(C.area));
x.laje.volume = c(x.laje.volume + y(C.volume));
} else if (C.tipo === "pilar") {
x.pilar.n++;
if (B(C)) { x.pilar.comprimento = c(x.pilar.comprimento + y(C.comprimentoPilar)); return; }
x.pilar.volume = c(x.pilar.volume + y(C.volume));
x.pilar.comprimento = c(x.pilar.comprimento + y(C.comprimentoPilar != null ? C.comprimentoPilar : C.altura));
}
});
((v && v.coberturas) || []).forEach(function (C) {
x.cobertura.n++; x.cobertura.area = c(x.cobertura.area + y(C.area));
x.cobertura.areaProjecao = c(x.cobertura.areaProjecao + y(C.areaProjecao));
x.cobertura.volume = c(x.cobertura.volume + y(C.volume));
x.cobertura.cumeeira = c(x.cobertura.cumeeira + y(C.comprimentoCumeeira));
});
((v && v.familias) || []).forEach(function (C) {
var D = typeof w === "function" ? w(C.famId, C.tipoId, C.inst) : null;
if (D && D.semQuantitativo) return;
var E = C.famId + "|" + (D && D.tipo ? D.tipo.id : C.tipoId);
var F = x.familias[E] || (x.familias[E] = { famId: C.famId, tipoId: D && D.tipo ? D.tipo.id : C.tipoId, tipoNome: D && D.tipo ? D.tipo.nome : "",
descricao: D && D.quantitativo ? D.quantitativo.descricao : C.famId, unidade: D && D.quantitativo ? D.quantitativo.unidade : "un",
codigo: D && D.quantitativo ? D.quantitativo.codigo : "", n: 0, quantidade: 0, semFamilia: !D });
F.n++; F.quantidade = c(F.quantidade + (D && D.quantitativo ? y(D.quantitativo.quantidade) : 1));
});
((v && v.volumes) || []).forEach(function (C) {
x.volume.n++;
var D = x.volume.porCategoria[C.categoria] || (x.volume.porCategoria[C.categoria] = { n: 0, volume: 0, area: 0 });
D.n++;
if (!C.medidas) { x.volume.semMedida++; return; }
x.volume.volume = c(x.volume.volume + y(C.medidas.volume)); x.volume.area = c(x.volume.area + y(C.medidas.area));
D.volume = c(D.volume + y(C.medidas.volume)); D.area = c(D.area + y(C.medidas.area));
var E = "volume:" + C.categoria + "|" + C.material;
var F = x.familias[E] || (x.familias[E] = { famId: "volume:" + C.categoria, tipoId: C.material, tipoNome: C.material,
descricao: "Volume modelado — " + (q[C.categoria] || C.categoria) + " (" + C.material + ")", unidade: "m3",
codigo: (C.servicos && C.servicos[0] && C.servicos[0].codigo) || "", n: 0, quantidade: 0, semFamilia: false, volumeLivre: true });
F.n++; F.quantidade = c(F.quantidade + y(C.medidas.volume));
});
return x;
},
medirVolumes: function (v, w, x) {
var y = e(), z = { pendentes: 0, erros: [] };
((v && v.volumes) || []).forEach(function (A) {
A.malha = null; A.medidas = null; A.pendente = false; A.erro = null;
if (!y) { A.erro = "motor de volume não carregado"; z.erros.push({ id: A.id, erro: A.erro }); return; }
var B = y.avaliar(A.receita, w, x);
if (B.ok) {
A.malha = B.malha; A.medidas = y.medir(B.malha, A.receita, B.meta);
A.aguaCheia = null;
if (A.agua && f()) {
if (/^[áa]gua(\s+d[aoe]\s|$)/i.test(String(A.material || "").trim())) {
A.aguaCheia = f().cortarCorpo(B.malha, A.agua);
if (A.aguaCheia.vazia) A.malha = { v: [], f: [] };
else if (A.aguaCheia.malha) { A.malha = A.aguaCheia.malha; A.aguaCheia.malha = null; }
if (A.malha !== B.malha) { A.medidas = A.aguaCheia.vazia ? { volume: 0, area: 0 } : y.medir(A.malha, A.receita, B.meta); A.medidas.volume = A.aguaCheia.litros / 1000; }
} else A.aguaCheia = f().encher(B.malha, A.agua);
}
return;
}
if (B.pendente) { A.pendente = true; z.pendentes++; return; }
A.erro = B.erro; z.erros.push({ id: A.id, erro: B.erro });
});
return z;
},
achatar: function (v) {
var w = [];
(Array.isArray(v) ? v : []).forEach(function (x) {
if (x && x.op === "lote") { if (Array.isArray(x.ops)) x.ops.forEach(function (y) { if (!(y && y.op === "lote")) w.push(y); }); }
else w.push(x);
});
return w;
},
opVinculoValida: function (v) {
function w(x) { return (typeof x === "string" && x.length > 0) || (typeof x === "number" && isFinite(x)); }
if (!v) return false;
if (v.op === "vinculoPonta") return w(v.id) && (v.ponta === "a" || v.ponta === "b") && typeof v.solto === "boolean";
if (v.op === "vinculoDesatualizar") return Array.isArray(v.ids) && v.ids.length > 0 && v.ids.length <= 500 && v.ids.every(w) &&
(v.motivo == null || (typeof v.motivo === "string" && v.motivo.length <= 300)) && (v.em == null || (typeof v.em === "string" && v.em.length <= 40));
return false;
},
opElevarValida: function (v) {
function w(x) { return (typeof x === "string" && x.length > 0 && x.length <= 120) || (typeof x === "number" && isFinite(x)); }
if (!v || v.op !== "elevar") return false;
return Array.isArray(v.ids) && v.ids.length > 0 && v.ids.length <= 5000 && v.ids.every(w) &&
typeof v.dy === "number" && isFinite(v.dy) && Math.abs(v.dy) > 1e-9 && Math.abs(v.dy) <= 200 &&
(v.so == null || v.so === "topo") &&
Object.keys(v).every(function (x) { return x === "op" || x === "ids" || x === "dy" || x === "so"; });
},
opParamValida: function (v) {
function w(C) { return C === null || typeof C === "string" || typeof C === "boolean" || (typeof C === "number" && isFinite(C)); }
function x(C) { return !!C && typeof C === "object" && !Array.isArray(C) && Object.keys(C).length > 0 && Object.keys(C).every(function (D) { return w(C[D]); }); }
function y(C) { return (typeof C === "string" && C.length > 0) || (typeof C === "number" && isFinite(C)); }
if (!v) return false;
if (v.op === "ajustarTipo") {
if (typeof v.categoria !== "string" || !v.categoria || !y(v.tipoId)) return false;
if (v.nome != null && typeof v.nome !== "string") return false;
if (v.valores != null && !x(v.valores)) return false;
if (v.ids != null && !(Array.isArray(v.ids) && v.ids.length > 0 && v.ids.every(y))) return false;
if (v.apagar != null) return v.apagar === true && v.nome == null && v.valores == null && v.ids == null;
return v.nome != null || v.valores != null || v.ids != null;
}
if (v.op === "marcar") {
if (v.marcas != null) return v.id == null && x(v.marcas) && Object.keys(v.marcas).every(function (C) { return typeof v.marcas[C] === "string"; });
if (!y(v.id)) return false;
var z = false;
for (var A = 0, B = ["marca", "comentarios", "imagem", "faseCriada", "faseDemolida", "materialProj"]; A < B.length; A++) {
if (v[B[A]] == null) continue;
if (typeof v[B[A]] !== "string") return false;
z = true;
}
if (v.params != null) { if (!x(v.params)) return false; z = true; }
return z;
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
medidaAmbienteValida: function (v) {
return typeof v === "string" && (Object.prototype.hasOwnProperty.call(u.MEDIDAS_AMBIENTE, v) || Object.prototype.hasOwnProperty.call(u.MEDIDAS_AMBIENTE_REG, v));
},
ACABS_AMBIENTE: ["piso", "base", "parede", "forro"],
limparServicosAmbiente: function (v) {
return (Array.isArray(v) ? v : []).filter(function (w) {
return w && typeof w === "object" && !Array.isArray(w) && (typeof w.codigo === "string" || typeof w.codigo === "number") &&
u.medidaAmbienteValida(w.medida);
}).slice(0, 16).map(function (w) {
var x = Number(w.fator), y = { codigo: String(w.codigo).trim().slice(0, 24), medida: w.medida, fator: isFinite(x) && x > 0 ? Math.round(x * 1e6) / 1e6 : 1 };
if (u.ACABS_AMBIENTE.indexOf(w.acab) >= 0) y.acab = w.acab;
if (w.rotulo) y.rotulo = String(w.rotulo).slice(0, 80);
return y;
}).filter(function (w) { return w.codigo.length > 0; });
},
partePisoValida: function (v) {
function w(x, y, z) { return typeof x === "string" && x.length <= y && (z || x.trim().length > 0); }
return !!v && typeof v === "object" && !Array.isArray(v) && w(v.id, 24) && /^[A-Za-z][A-Za-z0-9_-]*$/.test(v.id) && w(v.material, 120) &&
(v.forma == null || (w(v.forma, 6000, true) && /^[-+rcepLAS0-9 .;]*$/.test(v.forma))) && (v.rev == null || w(v.rev, 2000, true)) && (v.codigo == null || w(v.codigo, 24, true)) &&
Object.keys(v).every(function (x) { return x === "id" || x === "material" || x === "forma" || x === "rev" || x === "codigo"; });
},
REGRAS_AMBIENTE: ["face", "centro", "nucleo", "centroNucleo"],
opAmbiente: function (v) { return v === "ambiente" || v === "ajustarAmbiente" || v === "separador" || v === "delimitar" || v === "ambienteRegra"; },
opAmbienteValida: function (v) {
function w(B) { return typeof B === "number" && isFinite(B); }
function x(B) { return B === null || typeof B === "string" || typeof B === "boolean" || w(B); }
function y(B) { return (typeof B === "string" && B.length > 0) || w(B); }
function z(B, C) {
var D = u.CAMPOS_AMBIENTE[B]; if (!D) return false;
if (C === null) return B !== "ponto";
if (D[0] === "texto") return typeof C === "string" && C.length <= 2000;
if (D[0] === "medida") return w(C) && Math.abs(C) <= D[1];
if (D[0] === "nivel") return typeof C === "string" || w(C);
if (D[0] === "ponto") return !!C && typeof C === "object" && !Array.isArray(C) && w(C.x) && w(C.z);
if (D[0] === "mapa") return !!C && typeof C === "object" && !Array.isArray(C) && Object.keys(C).every(function (F) { return x(C[F]); });
if (D[0] === "servicos") return Array.isArray(C) && C.length <= D[1] && C.every(function (F) {
return !!F && typeof F === "object" && !Array.isArray(F) && Object.keys(F).every(function (G) { return x(F[G]); }) &&
(typeof F.codigo === "string" || w(F.codigo)) && String(F.codigo).length <= 24 &&
u.medidaAmbienteValida(F.medida) && (F.fator == null || (w(F.fator) && F.fator > 0)) &&
(F.acab == null || u.ACABS_AMBIENTE.indexOf(F.acab) >= 0);
});
if (D[0] === "partes") { var E = {}; return Array.isArray(C) && C.length <= D[1] && C.every(function (F) { if (!u.partePisoValida(F) || E[F.id]) return false; E[F.id] = 1; return true; }); }
return false;
}
if (!v || !u.opAmbiente(v.op)) return false;
if (v.op === "ambienteRegra") return u.REGRAS_AMBIENTE.indexOf(v.regra) >= 0;
if (!y(v.id)) return false;
if (v.op === "delimitar") return typeof v.delimita === "boolean";
if (v.op === "separador") return w(v.x0) && w(v.z0) && w(v.x1) && w(v.z1) && Math.sqrt(Math.pow(v.x1 - v.x0, 2) + Math.pow(v.z1 - v.z0, 2)) > 0.05 &&
(v.nivelId == null || typeof v.nivelId === "string" || w(v.nivelId)) && (v.acompanhar == null || typeof v.acompanhar === "boolean");
if (v.op === "ambiente") {
if (!z("ponto", v.ponto)) return false;
return Object.keys(v).every(function (B) { return B === "op" || B === "id" || (B !== "params" && z(B, v[B])); });
}
var A = v.campos;
if (!A || typeof A !== "object" || Array.isArray(A) || !Object.keys(A).length) return false;
return Object.keys(A).every(function (B) { return z(B, A[B]); });
},
opTerrenoValida: function (v) {
function w(E) { return typeof E === "number" && isFinite(E); }
function x(E) { return !!E && typeof E === "object" && !Array.isArray(E); }
function y(E) { return x(E) && w(E.x) && w(E.z) && Math.abs(E.x) <= 1e6 && Math.abs(E.z) <= 1e6; }
function z(E) { return y(E) && w(E.y) && Math.abs(E.y) <= 1e4; }
function A(E, F) { return typeof E === "string" && E.length <= (F || 80); }
var B = { topossolido: { pontos: function (E) { return Array.isArray(E) && E.length >= 3 && E.length <= 5000 && E.every(z); }, nome: A, material: A,
espessura: function (E) { return w(E) && E >= 0.05 && E <= 100; }, passoCurvas: function (E) { return w(E) && E >= 0.05 && E <= 50; },
rotularMestras: function (E) { return typeof E === "boolean"; }, origem: function (E) { return E === "pontos" || E === "dxf" || E === "csv"; },
quebras: function (E) { return Array.isArray(E) && E.length <= 200 && E.every(function (F) { return x(F) && Array.isArray(F.pts) && F.pts.length >= 2 && F.pts.length <= 2000 && F.pts.every(z) && (F.tipo == null || A(F.tipo, 20)) && (F.id == null || A(F.id, 80) || w(F.id)); }); },
limite: function (E) { return Array.isArray(E) && E.length >= 3 && E.length <= 2000 && E.every(y); },
ilhas: function (E) { return Array.isArray(E) && E.length <= 100 && E.every(function (F) { return x(F) && Array.isArray(F.pts) && F.pts.length >= 3 && F.pts.length <= 2000 && F.pts.every(y); }); },
papel: function (E) { return E === "existente" || E === "projeto" || E === "final" || E === "camada"; },
geo: function (E) {
if (!x(E)) return false; var F = Object.keys(E); if (F.length > 40) return false;
return F.every(function (G) { var H = E[G]; return /^[A-Za-z0-9_]{1,40}$/.test(G) && (w(H) || typeof H === "boolean" || A(H, 800)); });
} },
subregiao: { topoId: function (E) { return A(E, 120) || w(E); }, contorno: function (E) { return Array.isArray(E) && E.length >= 3 && E.length <= 500 && E.every(y); }, material: A, nome: A },
plataforma: { topoId: function (E) { return A(E, 120) || w(E); }, contorno: function (E) { return Array.isArray(E) && E.length >= 3 && E.length <= 500 && E.every(y); },
nivelId: function (E) { return (typeof E === "string" && E.length > 0 && E.length <= 120) || w(E); }, base: function (E) { return w(E) && Math.abs(E) <= 1e4; },
deslocNivel: function (E) { return w(E) && Math.abs(E) <= 1000; }, nome: A,
talude: function (E) { var F = { ativo: function (H) { return typeof H === "boolean"; }, corteH: function (H) { return w(H) && H >= 0.1 && H <= 20; }, aterroH: function (H) { return w(H) && H >= 0.1 && H <= 20; },
bAlturaH: function (H) { return w(H) && (H === 0 || (H >= 0.5 && H <= 50)); }, bLargura: function (H) { return w(H) && (H === 0 || (H >= 0.1 && H <= 20)); },
passoLeque: function (H) { return w(H) && H >= 1 && H <= 45; }, espacamento: function (H) { return w(H) && H >= 0.1 && H <= 10; } };
if (!x(E)) return false; for (var G in E) { if (!E.hasOwnProperty(G) || !F.hasOwnProperty(G) || !F[G](E[G])) return false; } return true; },
fh: function (E) { return w(E) && E >= 0.3 && E <= 3; }, espessuraVegetal: function (E) { return w(E) && E >= 0 && E <= 2; }, passoSecao: function (E) { return w(E) && E >= 1 && E <= 500; },
dmtBotaFora: function (E) { return w(E) && E >= 0 && E <= 1e6; }, dmtEmprestimo: function (E) { return w(E) && E >= 0 && E <= 1e6; } },
divisa: { contorno: function (E) { return Array.isArray(E) && E.length >= 3 && E.length <= 500 && E.every(y); }, nome: A },
implantacao: { anguloNorte: function (E) { return w(E) && Math.abs(E) <= 3600; }, lat: function (E) { return w(E) && Math.abs(E) <= 90; }, lon: function (E) { return w(E) && Math.abs(E) <= 180; },
elevacao: function (E) { return w(E) && Math.abs(E) <= 1e4; }, local: function (E) { return A(E, 200); } },
compTerreno: { tipoComp: function (E) { return A(E, 40); }, x: function (E) { return w(E) && Math.abs(E) <= 1e6; }, z: function (E) { return w(E) && Math.abs(E) <= 1e6; },
rotY: w, altura: function (E) { return w(E) && E > 0 && E <= 100; } },
rotuloCurvas: { topoId: function (E) { return A(E, 120) || w(E); }, a: y, b: y } };
if (!v || !B[v.op] || v.id == null || (typeof v.id !== "string" && !w(v.id))) return false;
var C = B[v.op];
for (var D in v) {
if (!v.hasOwnProperty(D) || D === "op" || D === "id") continue;
if (!C.hasOwnProperty(D)) return false;
if (v[D] !== null && !C[D](v[D])) return false;
}
return true;
},
opForroValida: function (v) {
function w(H) { return typeof H === "number" && isFinite(H); }
function x(H) { return !!H && typeof H === "object" && !Array.isArray(H); }
function y(H) { return x(H) && w(H.x) && w(H.z); }
function z(H) { return Array.isArray(H) && H.length >= 3 && H.length <= 500 && H.every(y); }
function A(H) { return (H.pr == null || (typeof H.pr === "string" && H.pr.length > 0 && H.pr.length <= 120) || w(H.pr)) && (H.pf == null || H.pf === "externa" || H.pf === "eixo" || H.pf === "interna") && (H.po == null || (w(H.po) && Math.abs(H.po) <= 10)); }
if (!v || v.op !== "forro" || v.id == null || (typeof v.id !== "string" && !w(v.id))) return false;
if (v.contorno != null && v.ponto != null) return false;
var B = false, C = { base: [-10000, 10000], deslocNivel: [-200, 200], inclinacao: [0, 60], dirInclinacao: [-3600, 3600] };
if (v.contorno !== undefined) { if (v.contorno !== null && !(z(v.contorno) && v.contorno.every(A))) return false; B = true; }
if (v.ponto !== undefined) { if (v.ponto !== null && !y(v.ponto)) return false; B = true; }
if (v.furos !== undefined) {
if (v.furos !== null && !(Array.isArray(v.furos) && v.furos.length <= 100 && v.furos.every(function (H) { return x(H) && z(H.pts); }))) return false;
B = true;
}
if (v.nivelId !== undefined) { if (v.nivelId !== null && !(typeof v.nivelId === "string" && v.nivelId.length > 0 && v.nivelId.length <= 120) && !w(v.nivelId)) return false; B = true; }
for (var D in C) {
if (!C.hasOwnProperty(D) || v[D] === undefined) continue;
if (v[D] !== null && !(w(v[D]) && v[D] >= C[D][0] && v[D] <= C[D][1])) return false;
B = true;
}
if (v.tipoId !== undefined) { if (v.tipoId !== null && !(typeof v.tipoId === "string" && v.tipoId.length > 0 && v.tipoId.length <= 60)) return false; B = true; }
if (v.telhado !== undefined) { if (v.telhado !== null && !((typeof v.telhado === "string" && v.telhado.length > 0 && v.telhado.length <= 120) || w(v.telhado))) return false; B = true; }
if (v.delimitaAmbiente !== undefined) { if (v.delimitaAmbiente !== null && typeof v.delimitaAmbiente !== "boolean") return false; B = true; }
if (v.tipoForro !== undefined) {
if (v.tipoForro !== null) {
if (!x(v.tipoForro) || !Array.isArray(v.tipoForro.camadas) || !v.tipoForro.camadas.length || v.tipoForro.camadas.length > 12) return false;
var E = 0;
for (var F = 0; F < v.tipoForro.camadas.length; F++) {
var G = v.tipoForro.camadas[F];
if (!x(G) || !w(G.e) || !(G.e > 0 && G.e <= 0.5)) return false;
if ((G.rotulo != null && typeof G.rotulo !== "string") || (G.material != null && typeof G.material !== "string")) return false;
E += G.e;
}
if (!(E <= 0.6)) return false;
if ((v.tipoForro.id != null && typeof v.tipoForro.id !== "string") || (v.tipoForro.rotulo != null && typeof v.tipoForro.rotulo !== "string")) return false;
}
B = true;
}
return B;
},
opP10Valida: function (v) {
function w(H) { return typeof H === "number" && isFinite(H); }
function x(H) { return (typeof H === "string" && H.length > 0 && H.length <= 120) || w(H); }
function y(H, I) { return typeof H === "string" && H.trim().length > 0 && H.length <= (I || 80); }
function z(H) { return Array.isArray(H) && H.length > 0 && H.length <= 2000 && H.every(x); }
function A(H, I) { return !!H && typeof H === "object" && !Array.isArray(H) && Object.keys(H).every(function (J) { return J.length > 0 && I(H[J]); }); }
if (!v) return false;
if (v.op === "fases") {
if (!Array.isArray(v.lista) || !v.lista.length || v.lista.length > 20) return false;
var B = {};
for (var C = 0; C < v.lista.length; C++) {
var D = v.lista[C];
if (!y(D, 40) || D.trim() === "Nenhum" || B[D.trim()]) return false;
B[D.trim()] = 1;
}
if (v.renomear != null && !A(v.renomear, function (H) { return y(H, 40); })) return false;
if (v.demolicao != null && !A(v.demolicao, function (H) { return H === null || (typeof H === "string" && H.length <= 24); })) return false;
if (v.reforma != null && typeof v.reforma !== "boolean") return false;
if (v.pisoManter != null && !(Array.isArray(v.pisoManter) && v.pisoManter.length <= 2000 && v.pisoManter.every(x))) return false;
return true;
}
if (v.op === "grupo") {
if (!x(v.id)) return false;
var E = v.acao, F = v.inst == null || x(v.inst);
if (["dx", "dz", "dy"].some(function (H) { return v[H] != null && !w(v[H]); })) return false;
if (v.nivelId != null && !x(v.nivelId)) return false;
if (E === "criar") return y(v.nome) && z(v.membros);
if (E === "colar") return x(v.inst);
if (E === "editar") return (v.nome == null || y(v.nome)) && (v.membros == null || z(v.membros)) && (v.nome != null || v.membros != null);
if (E === "moverInst") return x(v.inst) && w(v.dx) && w(v.dz);
if (E === "apagarInst") return x(v.inst);
if (E === "desagrupar" || E === "apagar") return F;
return false;
}
if (v.op === "opcoes") {
var G = v.acao;
if (G === "retirar") return z(v.ids);
if (!x(v.id)) return false;
if (G === "conjunto") return y(v.nome);
if (G === "opcao") return x(v.conjunto) && y(v.nome) && (v.principal == null || typeof v.principal === "boolean");
if (G === "incluir") return z(v.ids);
return G === "principal" || G === "apagar" || G === "aceitar";
}
return false;
},
opP3Valida: function (v) {
if (!v || !o[v.op] || v.id == null || (typeof v.id !== "string" && !(typeof v.id === "number" && isFinite(v.id)))) return false;
var w = n(o[v.op]);
if (w && w.opValida) return w.opValida(v);
function x(y, z) { if (Array.isArray(y)) return z < 1 && y.every(function (A) { return !Array.isArray(A) && x(A, z + 1); }); if (y && typeof y === "object") return Object.keys(y).every(function (A) { return x(y[A], z); }); return true; }
return Object.keys(v).every(function (y) { return x(v[y], 0); });
},
sanear: function (v) {
v = (Array.isArray(v) ? v : []).map(function (A) {
if (!A || A.op !== "lote") return A;
if (A.id == null || !Array.isArray(A.ops)) return null;
var B = u.sanear(A.ops.filter(function (F) { return !(F && F.op === "lote"); }));
if (!B.length) return null;
var C = { op: "lote", id: A.id, ops: B };
if (A.origem) C.origem = String(A.origem).slice(0, 20);
if (A.pedido) C.pedido = String(A.pedido).slice(0, 300);
if (A.nivelMover && typeof A.nivelMover === "object" && A.nivelMover.antes && A.nivelMover.depois) {
var D = { antes: {}, depois: {} };
["antes", "depois"].forEach(function (F) { Object.keys(A.nivelMover[F] || {}).slice(0, 200).forEach(function (G) { var H = Number(A.nivelMover[F][G]); if (isFinite(H) && Math.abs(H) < 1e4) D[F][String(G).slice(0, 120)] = H; }); });
if (Object.keys(D.antes).length) C.nivelMover = D;
}
if (Array.isArray(A.vistaMuda)) {
var E = A.vistaMuda.filter(function (F) { return !!F && F.a === "vistas" && typeof F.k === "string" && /^d2v-/.test(F.k); }).slice(0, 4);
if (E.length) C.vistaMuda = E;
}
return C;
});
function w(A) { return typeof A === "number" && isFinite(A); }
function x(A) {
return !!A && typeof A === "object" && typeof A.tipo === "string" &&
w(A.cx) && w(A.cy) && w(A.cz) &&
w(A.comprimento) && A.comprimento > 0 &&
w(A.altura) && A.altura > 0 &&
w(A.espessura) && A.espessura > 0 &&
w(A.rotY) &&
(A.arco == null || (!!A.arco.m && w(A.arco.m.x) && w(A.arco.m.z) && (!k() || k().validar(A).ok)));
}
var y = d(), z = {};
return (Array.isArray(v) ? v : []).filter(function (A) {
if (!A) return false;
if (A.id == null && A.novos && (A.op === "matriz" || (A.op === "transformar" && A.copia))) {
var B = JSON.stringify(A);
if (z[B]) return false;
z[B] = 1;
}
if (A.op === "lote") return true;
if (y && y.ehOp(A.op)) return y.opValida(A);
if (A.op === "criar") return A.id != null && x(A.caixa);
if (A.op === "mover" || A.op === "apagar" || A.op === "desanotar") return A.id != null;
if (A.op === "apagarIfc") return typeof A.uid === "string" && A.uid.length > 0;
if (A.op === "anotar") return A.id != null && A.texto != null && String(A.texto).length > 0;
if (A.op === "familia") return A.id != null && typeof A.famId === "string" && A.famId.length > 0 &&
(A.host ? (A.host.id != null && w(A.host.t)) : (w(A.x) && w(A.z))) && (A.inst == null || typeof A.inst === "object");
if (A.op === "instancia") return A.id != null && (A.famId == null || (typeof A.famId === "string" && A.famId.length > 0)) && (A.x == null || w(A.x)) && (A.z == null || w(A.z)) &&
(A.tipoId != null || A.famId != null || (A.inst && typeof A.inst === "object") || w(A.rotY) || w(A.y) || A.nivelId !== undefined);
if (A.op === "orcar") return A.id != null && Array.isArray(A.servicos) && A.servicos.every(function (F) {
return !!F && (typeof F.codigo === "string" || typeof F.codigo === "number") && u.medidaValida(F.medida) &&
(F.fator == null || (w(F.fator) && F.fator > 0));
});
if (A.op === "volume") {
if (A.id == null || !A.volume || typeof A.volume !== "object" || !A.volume.receita) return false;
var C = e();
return C ? C.receitaValida(A.volume.receita) : typeof A.volume.receita.forma === "string";
}
if (A.op === "volBool") return A.id != null && A.ferramenta != null && A.ferramenta !== A.id && (A.tipo === "uniao" || A.tipo === "subtracao" || A.tipo === "intersecao");
if (A.op === "volEmpurrar") return A.id != null && Array.isArray(A.ponto) && A.ponto.length === 3 && A.ponto.every(w) &&
Array.isArray(A.normal) && A.normal.length === 3 && A.normal.every(w) && w(A.dist) && A.dist !== 0;
if (A.op === "volProps") return A.id != null && (A.categoria != null || A.material != null || A.nome != null || A.agua !== undefined);
if (A.op === "eixo") return A.id != null && !!A.eixo && w(A.eixo.x0) && w(A.eixo.z0) && w(A.eixo.x1) && w(A.eixo.z1) &&
Math.sqrt(Math.pow(A.eixo.x1 - A.eixo.x0, 2) + Math.pow(A.eixo.z1 - A.eixo.z0, 2)) > 0.05;
if (A.op === "renomear") return A.id != null && typeof A.nome === "string" && A.nome.trim().length > 0;
if (A.op === "furo") return A.id != null && Array.isArray(A.furo) && A.furo.length >= 3 && A.furo.every(function (F) { return !!F && w(F.x) && w(F.z); });
if (A.op === "ajustar") return A.id != null && !!A.campos && typeof A.campos === "object" && !Array.isArray(A.campos) && Object.keys(A.campos).length > 0 &&
Object.keys(A.campos).every(function (F) { return ["anexarTopo", "anexarTelhado", "unir", "inverterFaces", "juntaCanto", "tipoParede", "tipoLaje", "perfil", "material", "escada", "guarda", "restricoes",
"linhaLoc", "virar", "uniao", "estrut", "rampa", "contorno", "tipoPiso", "blocosPlanta", "fechamento"].indexOf(F) >= 0; }) &&
(A.campos.restricoes == null || (typeof A.campos.restricoes === "object" && !Array.isArray(A.campos.restricoes))) &&
(A.campos.contorno == null || (Array.isArray(A.campos.contorno) && A.campos.contorno.length >= 3 && A.campos.contorno.length <= 500 && A.campos.contorno.every(function (F) { return F && w(F.x) && w(F.z) && (F.pr == null || (typeof F.pr === "string" && F.pr.length > 0 && F.pr.length <= 120) || w(F.pr)) && (F.pf == null || F.pf === "externa" || F.pf === "eixo" || F.pf === "interna") && (F.po == null || (w(F.po) && Math.abs(F.po) <= 10)); })));
if (A.op === "ajustarTipo" || A.op === "marcar") return u.opParamValida(A);
if (A.op === "unirGeometria" || A.op === "desunirGeometria" || A.op === "alternarUniao") return ["a", "b"].every(function (F) { return (typeof A[F] === "string" && A[F].length > 0) || w(A[F]); }) && String(A.a) !== String(A.b);
if (u.opAmbiente(A.op)) return u.opAmbienteValida(A);
if (A.op === "vinculoPonta" || A.op === "vinculoDesatualizar") return u.opVinculoValida(A);
if (A.op === "elevar") return u.opElevarValida(A);
if (A.op === "forro") return u.opForroValida(A);
if (A.op === "fases" || A.op === "grupo" || A.op === "opcoes") return u.opP10Valida(A);
if (/^(topossolido|subregiao|plataforma|divisa|implantacao|compTerreno|rotuloCurvas)$/.test(A.op)) return u.opTerrenoValida(A);
if (o[A.op]) return u.opP3Valida(A);
if (A.op === "cobertura") return A.id != null && !!A.cobertura && Array.isArray(A.cobertura.planos) && A.cobertura.planos.length > 0 &&
A.cobertura.planos.every(function (F) { return w(F.cx) && w(F.cy) && w(F.cz) && F.comprimento > 0 && F.largura > 0 && F.espessura > 0 && w(F.rotX) && w(F.rotY); });
for (var D = 0; D < u._ext.length; D++) {
var E; try { E = u._ext[D].valida ? u._ext[D].valida(A) : undefined; } catch (F) { E = false; }
if (E !== undefined) return !!E;
}
return false;
});
}
};
a.BimEdit = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : globalThis);
