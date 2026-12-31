/*RA:4e7cff2f0a3e4ec637272fc1f81b4ef6:42fc41fecf9798fb6f0c31d5f3ec572b*/
(function (a) {
"use strict";
function b(O, P) { if (O == null || O === "") return P; var Q = Number(O); return isFinite(Q) ? Q : P; }
function c(O) { return typeof O === "number" && isFinite(O); }
function d(O) { return Array.isArray(O) ? O : []; }
function e(O) { return O == null ? "" : String(O); }
function f(O) { return Math.round(O * 10000) / 10000; }
function g(O) { return (typeof O === "string" && O.length > 0 && O.length <= 80 && O.indexOf(":") < 0) || c(O); }
var h = { altura: 0.07, espessura: 0.015 };
var i = { altura: [0.02, 0.5], espessura: [0.003, 0.1] };
var j = ["dentro", "fora", "ambas"];
var k = ["todas", "paredes"];
var l = 400, m = 800;
var n = 0.05;
var o = 0.03;
var p = 0.006;
var q = 0.03;
function r(O) {
return e(O).toLowerCase().replace(/[áàâãä]/g, "a").replace(/[éêèë]/g, "e").replace(/[íìîï]/g, "i").replace(/[óòôõö]/g, "o").replace(/[úùûü]/g, "u").replace(/ç/g, "c")
.replace(/[_\-\/]+/g, " ").replace(/\s+/g, " ").trim();
}
var s = /ceram|porcelan|azulej|pastilha|pedra|marmor|granit|ardosia|tijolinho|mosaico/;
function t(O) { return s.test(r(O)); }
function u() { if (a.BimDelimita) return a.BimDelimita; if (typeof require === "function") { try { return require("./bimdelimita.js"); } catch (O) { } } return null; }
function v(O, P, Q, R, S) {
var T = O.revests ? u() : null, U = b(O.cy, 0) - b(O.altura, 0) / 2, V = []; if (!T) return V;
Object.keys(O.revests).forEach(function (W) {
var X = O.revests[W]; if (!X || W.split("|")[0] !== P || !(X.rev || t(X.material))) return;
T.faixas(X, Q - U, Q - U + R, S).forEach(function (Y) { V.push([Y[0] - S / 2, Y[1] - S / 2]); });
});
return V;
}
function w(O, P) {
var Q = O[P];
if (Q === undefined) return true;
if (P === "modo") return k.indexOf(Q) >= 0;
if (P === "face") return j.indexOf(Q) >= 0;
if (P === "embutido") return typeof Q === "boolean";
if (P === "altura" || P === "espessura") return c(Q) && Q >= i[P][0] && Q <= i[P][1];
if (P === "material") return typeof Q === "string" && Q.trim().length > 0 && Q.length <= 80;
if (P === "nivelId") return Q === null || (typeof Q === "string" && Q.length > 0 && Q.length <= 120) || c(Q);
if (P === "paredes") return Array.isArray(Q) && Q.length <= l && Q.every(function (R) { return (typeof R === "string" && R.length > 0 && R.length <= 120) || c(R); });
return true;
}
function x(O) {
if (!O || O.op !== "rodape") return undefined;
if (!g(O.id)) return false;
return ["modo", "face", "embutido", "altura", "espessura", "material", "nivelId", "paredes"].every(function (P) { return w(O, P); });
}
function y(O) {
var P = e(O).split(":");
return P.length === 4 && (P[2] === "dentro" || P[2] === "fora") ? { spec: P[0], parede: P[1], face: P[2] } : null;
}
function z(O, P) {
if (!O || !P) return false;
var Q = P.rodapes;
if (O.op === "apagar") {
var R = y(O.id);
if (R && Q && Q[R.spec]) {
var S = Q[R.spec], T = R.parede + ":" + R.face;
if (S.sem.indexOf(T) < 0 && S.sem.length < m) S.sem.push(T);
return true;
}
if (Q && Q[O.id] && !y(O.id)) { delete Q[O.id]; P.rodapeOrdem.splice(P.rodapeOrdem.indexOf(O.id), 1); return true; }
return false;
}
if (O.op !== "rodape" || x(O) !== true) return false;
if (!Q) { Q = P.rodapes = {}; P.rodapeOrdem = []; }
var U = String(O.id), V = Q[U];
if (!V) {
if (O.modo === "paredes" && !d(O.paredes).length) return false;
V = Q[U] = { id: U, modo: O.modo || (O.paredes != null ? "paredes" : "todas"), paredes: [], face: "dentro", embutido: false, altura: h.altura,
espessura: h.espessura, material: "piso", nivelId: null, sem: [] };
P.rodapeOrdem.push(U);
}
if (O.modo != null) V.modo = O.modo;
if (O.paredes != null) V.paredes = O.paredes.map(function (W) { return String(W); });
if (O.face != null) V.face = O.face;
if (O.embutido != null) V.embutido = O.embutido;
if (O.altura != null) V.altura = O.altura;
if (O.espessura != null) V.espessura = O.espessura;
if (O.material != null) V.material = O.material.trim();
if (O.nivelId !== undefined) V.nivelId = O.nivelId == null ? null : String(O.nivelId);
if (O.paredes != null || O.face != null || O.modo != null) V.sem = [];
return true;
}
function A(O, P, Q) {
if (!O.rodapes || !O.rodapeOrdem || !O.rodapeOrdem.length) return;
P.rodapeSpecs = O.rodapeOrdem.map(function (R) { return JSON.parse(JSON.stringify(O.rodapes[R])); });
P.rodapeNiveis = d(Q).filter(function (R) { return R && R.id != null && isFinite(Number(R.elevacao)); }).map(function (R) { return { id: String(R.id), elevacao: Number(R.elevacao) }; })
.sort(function (R, S) { return R.elevacao - S.elevacao; });
}
function B(O) {
if (!O || typeof O.estender !== "function") return false;
O.estender({ nome: "rodape", aplicar: z, valida: x, fim: A });
return true;
}
function C(O, P) {
var Q = { op: "rodape", id: O }, R = P || {};
["modo", "paredes", "face", "embutido", "altura", "espessura", "material", "nivelId"].forEach(function (S) { if (R[S] !== undefined) Q[S] = R[S]; });
return x(Q) === true ? Q : null;
}
function D(O) {
var P = Math.cos(b(O.rotY, 0)), Q = Math.sin(b(O.rotY, 0));
return { cx: b(O.cx, 0), cz: b(O.cz, 0), co: P, si: Q, L: b(O.comprimento, 0), t: b(O.espessura, 0), H: b(O.altura, 0),
y0: b(O.cy, 0) - b(O.altura, 0) / 2, y1: b(O.cy, 0) + b(O.altura, 0) / 2 };
}
function E(O, P, Q) { return [O.cx + P * O.co + Q * O.si, O.cz - P * O.si + Q * O.co]; }
function F(O, P) { return O.c0 + O.c1 * P; }
function G(O, P, Q) {
var R = false;
for (var S = 0, T = O.length - 1; S < O.length; T = S++) {
var U = O[S], V = O[T];
if (((U.z > Q) !== (V.z > Q)) && (P < (V.x - U.x) * (Q - U.z) / (V.z - U.z) + U.x)) R = !R;
}
return R;
}
function H(O, P, Q, R, S, T) {
var U = null, V = 1e9;
O.forEach(function (W) {
var X = W.calc; if (!X || X.estado !== "delimitado" || d(X.contorno).length < 3) return;
var Y = b(X.base, 0);
if (Y < R - 0.35 || Y > S - T + 1e-6) return;
if (!G(X.contorno, P, Q) || d(X.furos).some(function (_) { return d(_).length >= 3 && G(_, P, Q); })) return;
var Z = Math.abs(Y - R); if (Z < V) { V = Z; U = W; }
});
return U;
}
function I(O, P) {
var Q = O.slice();
P.forEach(function (R) {
var S = [];
Q.forEach(function (T) {
if (R[1] <= T[0] || R[0] >= T[1]) { S.push(T); return; }
if (R[0] > T[0]) S.push([T[0], R[0]]);
if (R[1] < T[1]) S.push([R[1], T[1]]);
});
Q = S;
});
return Q.filter(function (R) { return R[1] - R[0] > 1e-6; });
}
function J(O, P, Q, R) {
var S = O.tipoParede, T = false;
d(S && S.camadas).forEach(function (W) { if (W.face === P && t(e(W.material) + " " + e(W.rotulo) + " " + e(W.servico))) T = true; });
if (T) return true;
var U = b(O.cy, 0) - b(O.altura, 0) / 2, V = d(O.divFaces && O.divFaces[P]);
Object.keys(O.pinturas || {}).forEach(function (W) {
var X = W.split("|"); if (X[0] !== P) return;
var Y = Number(X[1]) || 0, Z = Y === 0 ? -1e9 : U + b(V[Y - 1], 0), _ = Y >= V.length ? 1e9 : U + b(V[Y], 0);
if (Math.min(_, Q + R) - Math.max(Z, Q) > 1e-6 && t(e(O.pinturas[W] && O.pinturas[W].material))) T = true;
});
return T;
}
function K(O, P) {
O = O || {};
var Q = d(O.rodapeSpecs), R = [], S = { trechos: 0, comprimento: 0, pulouRevestimento: 0, pulouSemPiso: 0, pulouCurva: 0, porConjunto: {} };
P = P || {};
var T = d(O.caixas), U = T.filter(function (ra) { return ra && ra.tipo === "parede" && ra.id != null; });
var V = d(O.ambientes), W = V.some(function (ra) { return ra && ra.calc && ra.calc.estado === "delimitado"; });
var X = {}; U.forEach(function (ra) { X[String(ra.id)] = ra; });
var Y = d(O.rodapeNiveis);
function Z(ra) {
if (ra.nivelId != null && ra.nivelId !== "") return String(ra.nivelId);
var sa = b(ra.cy, 0) - b(ra.altura, 0) / 2, ta = null;
Y.forEach(function (ua) { if (ua.elevacao <= sa + 0.05) ta = ua.id; });
return ta;
}
Q.forEach(function (ra) {
var sa = { trechos: 0, comprimento: 0, pulouRevestimento: 0, pulouSemPiso: 0, pulouCurva: 0, paredes: 0 }; S.porConjunto[ra.id] = sa;
var ta = ra.modo === "paredes" ? d(ra.paredes).map(function (xa) { return X[String(xa)]; }).filter(Boolean)
: U.filter(function (xa) { return ra.nivelId == null || Z(xa) === String(ra.nivelId); });
var ua = ra.face === "ambas" ? ["dentro", "fora"] : [ra.face], va = ra.espessura, wa = ra.altura;
ta.forEach(function (xa) {
if (xa.arco) { sa.pulouCurva++; return; }
var ya = D(xa); if (!(ya.L > 0.02 && ya.t > 0 && ya.H > wa)) return;
sa.paredes++;
var za = !!xa.inverterFaces, Aa = xa.uniao || {};
ua.forEach(function (Ba) {
if (d(ra.sem).indexOf(String(xa.id) + ":" + Ba) >= 0) return;
var Ca = (Ba === "dentro") !== za ? 1 : -1, Da = Ca * ya.t / 2;
var Ea = Aa.faceIni || Aa.ini || { c0: -ya.L / 2, c1: 0 }, Fa = Aa.faceFim || Aa.fim || { c0: ya.L / 2, c1: 0 };
var Ga = F(Ea, Da), Ha = F(Fa, Da);
if (!(Ha - Ga > q)) return;
var Ia = [[Ga, Ha]];
Ia = I(Ia, d(Aa.cruz).map(function (Oa) { var Pa = F(Oa.a, Da), Qa = F(Oa.b, Da); return [Math.min(Pa, Qa), Math.max(Pa, Qa)]; }));
var Ja = Ca * ya.si, Ka = Ca * ya.co;
var La = 0, Ma = false, Na = false;
Ia.forEach(function (Oa) {
var Pa = Oa[1] - Oa[0], Qa = Math.max(1, Math.ceil(Pa / 0.25)), Ra = [];
function Sa(db) { var eb = E(ya, db, Ca * (ya.t / 2 + 0.06)); return H(V, eb[0], eb[1], ya.y0, ya.y1, wa); }
var Ta = null, Ua = Oa[0], Va = null;
for (var Wa = 0; Wa < Qa; Wa++) {
var Xa = Oa[0] + (Wa + 0.5) * Pa / Qa, Ya = Sa(Xa), Za = Ya ? String(Ya.id) : "";
if (Wa === 0) { Ta = Ya; Va = Xa; continue; }
if ((Ta ? String(Ta.id) : "") !== Za) {
var _a = Va, $a = Xa;
for (var ab = 0; ab < 7; ab++) { var bb = (_a + $a) / 2, cb = Sa(bb); if ((cb ? String(cb.id) : "") === (Ta ? String(Ta.id) : "")) _a = bb; else $a = bb; }
Ra.push({ a: Ta, u0: Ua, u1: (_a + $a) / 2 }); Ua = (_a + $a) / 2; Ta = Ya;
}
Va = Xa;
}
Ra.push({ a: Ta, u0: Ua, u1: Oa[1] });
Ra.forEach(function (db) {
var eb = db.a;
if (!eb && W) { Na = true; return; }
var fb = eb ? b(eb.calc.base, ya.y0) : ya.y0;
if (fb < ya.y0 - 0.01) fb = ya.y0;
if (fb + wa > ya.y1 + 1e-6) return;
if (J(xa, Ba, fb, wa) || (eb && t(eb.acabParede))) { Ma = true; return; }
var gb = I([[db.u0, db.u1]], v(xa, Ba, fb, wa, ya.L)); if (!gb.length) { Ma = true; return; }
gb = I(gb, d(Aa.abut).filter(function (ib) { return (ib.lado > 0 ? 1 : -1) === Ca && b(ib.base, ya.y0) < fb + wa && b(ib.topo, ya.y1) > fb; })
.map(function (ib) { return [Math.min(ib.u0, ib.u1), Math.max(ib.u0, ib.u1)]; }));
var hb = P[xa.id] && d(P[xa.id].aceitos) ? P[xa.id].aceitos : [];
gb = I(gb, hb.filter(function (ib) {
if (ib.nicho && ib.nicho.face !== Ba) return false;
var jb = ya.y0 + b(ib.y0, 0), kb = ya.y0 + b(ib.y1, 0); return jb <= fb + n && kb > fb + n;
})
.map(function (ib) { return [b(ib.x0, 0), b(ib.x1, 0)]; }));
gb.forEach(function (ib) {
if (ib[1] - ib[0] < q) return;
var jb = ra.material === "piso" && eb ? String(eb.id) : null;
var kb = ra.material === "piso" ? (eb ? e(eb.acabPiso) : "") : ra.material;
R.push({ id: ra.id + ":" + xa.id + ":" + Ba + ":" + (La++), tipo: "rodape", ifc: "IFCCOVERING", ifcPre: "SKIRTINGBOARD", conjunto: ra.id, paredeId: String(xa.id), face: Ba,
conjuntoFace: ra.face, conjuntoModo: ra.modo, conjuntoMaterial: ra.material, ambienteId: eb ? String(eb.id) : null, pisoRef: jb, material: kb, materialModo: ra.material === "piso" ? "piso" : "nome",
u0: ib[0], u1: ib[1], y0: f(fb), altura: wa, espessura: va, embutido: !!ra.embutido, nx: Ja, nz: Ka, _f: ya, _s: Ca, _w: Da, _c: xa });
});
});
});
if (Ma) sa.pulouRevestimento++;
if (Na) sa.pulouSemPiso++;
});
});
});
function _(ra, sa) { return E(ra._f, sa, ra._w); }
function $(ra) { var sa = _(ra, ra.u0), ta = _(ra, ra.u1); return { a: sa, b: ta }; }
var aa = function (ra) { return [ra._f.co, -ra._f.si]; };
function ba(ra) { return String(ra.paredeId) + ":" + ra.face + ":" + ra.id; }
var ca = R.filter(function (ra) { return !ra.embutido; });
ca.forEach(function (ra) {
[0, 1].forEach(function (sa) {
var ta = sa ? $(ra).b : $(ra).a, ua = aa(ra), va = sa ? ua : [-ua[0], -ua[1]];
ca.forEach(function (wa) {
if (wa === ra || wa.paredeId === ra.paredeId || ba(wa) < ba(ra)) return;
if (Math.abs(wa.y0 - ra.y0) > 0.02) return;
[0, 1].forEach(function (xa) {
var ya = xa ? $(wa).b : $(wa).a;
if (Math.abs(ya[0] - ta[0]) > 0.006 || Math.abs(ya[1] - ta[1]) > 0.006) return;
var za = aa(wa), Aa = xa ? za : [-za[0], -za[1]], Ba = [-Aa[0], -Aa[1]];
if (!(ra.nx * Ba[0] + ra.nz * Ba[1] < -0.1)) return;
var Ca = ra.espessura * (wa.nx * va[0] + wa.nz * va[1]);
if (Ca > 1e-4 && Ca < 4 * ra.espessura) { if (sa) ra.u1 += Ca; else ra.u0 -= Ca; }
});
});
});
});
R.forEach(function (ra) { ra.comprimento = f(ra.u1 - ra.u0); });
function da(ra) {
var sa = $(ra), ta = ra.embutido ? -ra.espessura + p : 0.0005, ua = ra.embutido ? p : ra.espessura;
return [[sa.a[0] + ra.nx * ta, sa.a[1] + ra.nz * ta], [sa.b[0] + ra.nx * ta, sa.b[1] + ra.nz * ta], [sa.b[0] + ra.nx * ua, sa.b[1] + ra.nz * ua], [sa.a[0] + ra.nx * ua, sa.a[1] + ra.nz * ua]];
}
function ea(ra, sa) {
var ta = 0; for (var ua = 0; ua < sa.length; ua++) { var va = (ua + 1) % sa.length; ta += sa[ua][0] * sa[va][1] - sa[va][0] * sa[ua][1]; }
var wa = ta >= 0 ? 1 : -1, xa = ra;
for (var ya = 0; ya < sa.length && xa.length; ya++) {
var za = sa[ya], Aa = sa[(ya + 1) % sa.length], Ba = xa; xa = [];
var Ca = function (Ja) { return wa * ((Aa[0] - za[0]) * (Ja[1] - za[1]) - (Aa[1] - za[1]) * (Ja[0] - za[0])) >= -1e-12; };
var Da = function (Ja, Ka) {
var La = wa * ((Aa[0] - za[0]) * (Ja[1] - za[1]) - (Aa[1] - za[1]) * (Ja[0] - za[0])), Ma = wa * ((Aa[0] - za[0]) * (Ka[1] - za[1]) - (Aa[1] - za[1]) * (Ka[0] - za[0])), Na = La / (La - Ma);
return [Ja[0] + Na * (Ka[0] - Ja[0]), Ja[1] + Na * (Ka[1] - Ja[1])];
};
for (var Ea = 0; Ea < Ba.length; Ea++) {
var Fa = Ba[Ea], Ga = Ba[(Ea + 1) % Ba.length], Ha = Ca(Fa), Ia = Ca(Ga);
if (Ha && Ia) xa.push(Ga); else if (Ha && !Ia) xa.push(Da(Fa, Ga)); else if (!Ha && Ia) { xa.push(Da(Fa, Ga)); xa.push(Ga); }
}
}
return xa;
}
function fa(ra) { var sa = 0; for (var ta = 0; ta < ra.length; ta++) { var ua = (ta + 1) % ra.length; sa += ra[ta][0] * ra[ua][1] - ra[ua][0] * ra[ta][1]; } return Math.abs(sa) / 2; }
for (var ga = 0; ga < ca.length; ga++) for (var ha = ga + 1; ha < ca.length; ha++) {
var ia = ca[ga], ja = ca[ha];
if (ia.paredeId === ja.paredeId || Math.abs(ia.y0 - ja.y0) > 0.02) continue;
var ka = ea(da(ia), da(ja));
if (ka.length < 3 || fa(ka) < 1e-6) continue;
var la = ba(ia) > ba(ja) ? ia : ja, ma = aa(la), na = ka.map(function (ra) { return ((ra[0] - la._f.cx) * la._f.co - (ra[1] - la._f.cz) * la._f.si); });
var oa = Math.min.apply(null, na), pa = Math.max.apply(null, na);
if (pa >= la.u1 - 1e-3 && oa > la.u0 + q) la.u1 = Math.min(la.u1, oa);
else if (oa <= la.u0 + 1e-3 && pa < la.u1 - q) la.u0 = Math.max(la.u0, pa);
}
var qa = [];
R.forEach(function (ra) {
ra.comprimento = f(ra.u1 - ra.u0);
if (ra.comprimento < q) return;
var sa = $(ra);
ra.ax = f(sa.a[0]); ra.az = f(sa.a[1]); ra.bx = f(sa.b[0]); ra.bz = f(sa.b[1]);
ra.area = f(ra.comprimento * ra.altura); ra.volume = f(ra.comprimento * ra.altura * ra.espessura);
ra.cantos = da(ra).map(function (ua) { return { x: f(ua[0]), z: f(ua[1]) }; });
delete ra._f; delete ra._s; delete ra._w; delete ra._c;
qa.push(ra);
var ta = S.porConjunto[ra.conjunto]; ta.trechos++; ta.comprimento = f(ta.comprimento + ra.comprimento);
S.trechos++; S.comprimento = f(S.comprimento + ra.comprimento);
});
Object.keys(S.porConjunto).forEach(function (ra) {
var sa = S.porConjunto[ra]; S.pulouRevestimento += sa.pulouRevestimento; S.pulouSemPiso += sa.pulouSemPiso; S.pulouCurva += sa.pulouCurva;
});
O.rodapes = qa; O.rodapeResumo = S;
return { pecas: qa, resumo: S };
}
function L(O) {
var P = {};
d(O && O.rodapes).forEach(function (Q) {
if (Q.ambienteId == null) return;
var R = P[Q.ambienteId] || (P[Q.ambienteId] = { comprimento: 0, trechos: 0, ids: [] });
R.comprimento = f(R.comprimento + Q.comprimento); R.trechos++; R.ids.push(Q.id);
});
return P;
}
function M(O) {
if (!O) return "";
function P(R) { return (Math.round(R * 100) / 100).toFixed(2).replace(".", ","); }
var Q = O.trechos + (O.trechos === 1 ? " trecho" : " trechos") + ", " + P(O.comprimento) + " m";
if (O.pulouRevestimento) Q += "; pulou " + O.pulouRevestimento + (O.pulouRevestimento === 1 ? " face com revestimento" : " faces com revestimento");
if (O.pulouSemPiso) Q += "; " + O.pulouSemPiso + (O.pulouSemPiso === 1 ? " face sem piso do lado" : " faces sem piso do lado");
if (O.pulouCurva) Q += "; " + O.pulouCurva + (O.pulouCurva === 1 ? " parede curva ficou de fora" : " paredes curvas ficaram de fora");
return Q;
}
var N = {
PADRAO: h, FAIXA: i, FACES: j, MODOS: k, TOL_PORTA: n,
ehRevestimento: t, validaOp: x, aplicarOp: z, registrar: B, op: C, chavePeca: y,
derivar: K, porAmbiente: L, resumoTexto: M
};
if (a.BimEdit) B(a.BimEdit);
a.BimRodape = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
