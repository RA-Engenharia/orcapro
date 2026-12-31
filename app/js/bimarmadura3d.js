/*RA:b3b065ef8440741d1d10983920523584:7106cb63fd1f9f5faf5b0510d7621106*/
(function (a) {
"use strict";
function b(S) { return Array.isArray(S) ? S : []; }
function c(S, T) { var U = Number(S); return S != null && S !== "" && isFinite(U) ? U : T; }
function d(S, T) {
if (a[S]) return a[S];
if (typeof require === "function") { try { return require(T); } catch (U) {} }
return null;
}
var e = 150000;
var f = 0.25;
var g = 2;
function h(S) {
if (!S) return null;
var T, U, V, W;
if (S.tipo === "fundacao") {
var X = c(S.cotaFundo, null); if (X == null) return null;
if (S.tipoFundacao === "baldrame" || S.tipoFundacao === "corrida") {
U = c(S.x1, 0) - c(S.x, 0); V = c(S.z1, 0) - c(S.z, 0); W = Math.sqrt(U * U + V * V); if (!(W > 0)) return null;
return { o: [c(S.x, 0) + U / 2, X, c(S.z, 0) + V / 2], X: [U / W, 0, V / W], Z: [-V / W, 0, U / W] };
}
if (S.tipoFundacao === "radier") {
var Y = b(S.planta).length ? S.planta : b(S.contorno), Z = null;
b(Y).forEach(function (_) {
var $ = Number(Array.isArray(_) ? _[0] : _.x), aa = Number(Array.isArray(_) ? _[1] : _.z);
if (!Z) Z = [$, $, aa, aa]; else { Z[0] = Math.min(Z[0], $); Z[1] = Math.max(Z[1], $); Z[2] = Math.min(Z[2], aa); Z[3] = Math.max(Z[3], aa); }
});
return Z ? { o: [(Z[0] + Z[1]) / 2, X, (Z[2] + Z[3]) / 2], X: [1, 0, 0], Z: [0, 0, 1] } : null;
}
T = c(S.giro, 0) * Math.PI / 180;
return { o: [c(S.x, 0), X, c(S.z, 0)], X: [Math.cos(T), 0, Math.sin(T)], Z: [-Math.sin(T), 0, Math.cos(T)] };
}
T = c(S.rotY, 0);
return { o: [c(S.cx, 0), c(S.cy, 0) - c(S.altura, 0) / 2, c(S.cz, 0)], X: [Math.cos(T), 0, -Math.sin(T)], Z: [Math.sin(T), 0, Math.cos(T)] };
}
function i(S, T) {
var U = { pecas: [], antigas: 0 };
var V = S && S.graute && S.graute.vergas; if (!V) return U;
var W = null;
try { W = typeof V === "string" ? JSON.parse(V) : V; } catch (_) { return U; }
if (!W || typeof W !== "object") return U;
var X = d("BimArq", "./bimarq.js"); if (!X || !X.frameDe) return U;
var Y = X.frameDe(S), Z = b(T && T.aceitos);
Object.keys(W).forEach(function (_) {
var $ = W[_]; if (!$ || !$.arm) return;
var aa = Z.filter(function (ca) { return String(ca.id) === String(_); })[0];
if (!aa || Math.abs((c(aa.x1, 0) - c(aa.x0, 0)) - c($.w, -1)) >= 0.005) { U.antigas++; return; }
var ba = X.aMundo(Y, (c(aa.x0, 0) + c(aa.x1, 0)) / 2, 0);
U.pecas.push({ id: String(S.id), verga: String(_), arm: String($.arm), q: { o: [ba[0], Y.y0 + c(aa.y1, 0), ba[1]], X: [Y.co, 0, -Y.si], Z: [Y.si, 0, Y.co] } });
});
return U;
}
function j(S, T) {
var U = d("BimArmadura", "./bimarmadura.js"), V = [], W = 0;
if (!U || !S) return { pecas: V, antigas: W };
function X(Y) {
if (!Y || !Y.armadura || !Y.armadura.arm) return;
if (!U.vale(Y)) { W++; return; }
var Z = h(Y); if (Z) V.push({ id: String(Y.id), arm: Y.armadura.arm, q: Z });
}
b(S.fundacoes).forEach(function (Y) { if (Y && Y.ok !== false) X(Y); });
b(S.caixas).forEach(function (Y) {
X(Y);
if (Y && Y.tipo === "parede" && Y.graute && Y.graute.vergas && !Y.arco) {
var Z = i(Y, T && T[Y.id]);
V.push.apply(V, Z.pecas); W += Z.antigas;
}
});
return { pecas: V, antigas: W };
}
function k(S, T) {
var U = [];
b(S && S.children).forEach(function (V) {
var W = V.userData && V.userData.alvParede; if (W == null || !T || !T[String(W)]) return;
b(V.children).forEach(function (X) { if (X.isInstancedMesh) U.push(X); });
});
return U;
}
function l(S) {
var T = d("BimArmadura", "./bimarmadura.js"), U = 0, V = 0, W = 0, X = {};
b(S).forEach(function (Y) {
X[Y.id] = 1;
T.ler(Y.arm).forEach(function (Z) {
U += Z.n; V += T.comprimento(Z) * Z.n * 0.006165 * Z.phi * Z.phi; W += Z.n * (Z.pts.length - 1);
});
});
return { pecas: Object.keys(X).length, barras: U, kg: V, segmentos: W };
}
function m(S) {
if (!S) return false;
if (S.op === "lote") return b(S.ops).some(m);
if (S.op === "armadura") return !!S.arm;
return !!(S.vergas && /arm/.test(typeof S.vergas === "string" ? S.vergas : JSON.stringify(S.vergas)));
}
function n(S, T) {
var U, V = b(S).length;
if (!V || b(T).length <= V) return false;
for (U = 0; U < V; U++) if (T[U] !== S[U]) return false;
for (U = V; U < T.length; U++) if (m(T[U])) return true;
return false;
}
function o() {
return { api: null, ult: null, ligado: false, escolheu: false, opsAntes: [], grupo: null, malhas: [], faixas: [], alvos: {}, blocos: {}, tocadas: [], cache: {},
quadros: 0, avisouAntigas: 0, ocultas: {}, bitolas: [], leg: null, legFechada: false, resumo: { pecas: 0, barras: 0, kg: 0, antigas: 0, chamadas: 0 } };
}
var p = o();
function q() {
if (p.grupo) {
if (p.grupo.parent) p.grupo.parent.remove(p.grupo);
p.malhas.forEach(function (S) { try { S.im.dispose(); S.im.geometry.dispose(); S.im.material.dispose(); } catch (T) {} });
}
p.grupo = null; p.malhas = []; p.faixas = [];
}
function r(S) {
var T = new S.IcosahedronGeometry(1, 0), U = T.attributes.position, V = T.attributes.normal, W, X;
for (W = 0; W < U.count; W++) { X = Math.sqrt(U.getX(W) * U.getX(W) + U.getY(W) * U.getY(W) + U.getZ(W) * U.getZ(W)) || 1; V.setXYZ(W, U.getX(W) / X, U.getY(W) / X, U.getZ(W) / X); }
return T;
}
function s(S) {
try { if (p.api.S._hint) p.api.S._hint(S); } catch (T) {}
try { if (a.UI && a.UI.toast) a.UI.toast(S, "alerta", 7000); } catch (T) {}
}
function t() {
var S = p.api; if (!S) return;
var T = S.THREE, U = S.S, V = d("BimArmadura", "./bimarmadura.js");
q(); E(); p.alvos = {}; p.blocos = {};
var W = {};
try { W = S.vaos && p.ult ? S.vaos(p.ult) : {}; } catch (ra) { W = {}; }
var X = j(p.ult, W), Y = l(X.pecas);
p.resumo = { pecas: Y.pecas, barras: Y.barras, kg: Math.round(Y.kg * 10) / 10, antigas: X.antigas, chamadas: 0 };
if (X.antigas && X.antigas !== p.avisouAntigas) s("A armadura de " + X.antigas + " peça(s) é da medida antiga. Dimensione de novo.");
p.avisouAntigas = X.antigas;
X.pecas.forEach(function (ra) { p.alvos[ra.id] = 1; if (ra.verga == null) p.blocos[ra.id] = 1; });
if (!X.pecas.length || !V) return;
var Z = [], _ = [], $ = {}, aa = 0, ba = false, ca = d("FerroCores", "./ferrocores.js");
p.bitolas = [];
X.pecas.forEach(function (ra) {
var sa = [];
V.ler(ra.arm).forEach(function (ta) {
var ua = ta.n * (ta.pts.length - 1);
if (aa + ua > e) { ba = true; return; }
aa += ua;
var va = $[ta.phi];
if (va == null) { va = $[ta.phi] = _.length; _.push(0, 0); p.bitolas.push({ phi: ta.phi, i: va, barras: 0, kg: 0 }); }
_[va] += ua; _[va + 1] += ta.n * (ta.pts.length - 2);
p.bitolas[va / 2].barras += ta.n; p.bitolas[va / 2].kg += V.comprimento(ta) * ta.n * 0.006165 * ta.phi * ta.phi;
sa.push(ta);
});
Z.push({ p: ra, itens: sa });
});
var da = new T.Group(); da.name = "arm3d";
var ea = new T.CylinderGeometry(1, 1, 1, 7, 1, false);
var fa = p.bitolas.map(function (ra) { return new T.MeshStandardMaterial({ color: new T.Color(ca.cor(ra.phi)), metalness: 0.1, roughness: 0.55 }); });
p.malhas = _.map(function (ra, sa) {
if (!ra) return null;
var ta = new T.InstancedMesh(sa % 2 ? r(T) : ea.clone(), fa[(sa - sa % 2) / 2].clone(), ra);
ta.visible = !p.ocultas[p.bitolas[(sa - sa % 2) / 2].phi];
ta.frustumCulled = false; ta.raycast = function () {}; ta.layers.set(g); ta.userData.armadura3d = true;
da.add(ta);
return { im: ta, n: 0 };
});
ea.dispose(); fa.forEach(function (ra) { ra.dispose(); });
var ga = new T.Matrix4(), ha = new T.Matrix4(), ia = new T.Matrix4(), ja = new T.Quaternion(), ka = new T.Vector3(0, 1, 0);
var la = new T.Vector3(), ma = new T.Vector3(), na = new T.Vector3(), oa = new T.Vector3(), pa = new T.Vector3(), qa = new T.Quaternion();
Z.forEach(function (ra) {
var sa = ra.p.q, ta = sa.X, ua = sa.Z;
ga.set(ta[0], 0, ua[0], sa.o[0],
ta[1], 1, ua[1], sa.o[1],
ta[2], 0, ua[2], sa.o[2],
0, 0, 0, 1);
var va = { id: ra.p.id, partes: [], visivel: true };
var wa = p.malhas.map(function (xa) { return xa ? xa.n : 0; });
ra.itens.forEach(function (xa) {
var ya = $[xa.phi], za = xa.phi / 2000, Aa = V.copias(xa), Ba, Ca, Da;
function Ea(Ga) {
var Ha = Ga.im.instanceMatrix.array, Ia = ia.elements, Ja, Ka, La, Ma, Na;
for (Ca = 0; Ca < Aa.length; Ca++) {
Da = Aa[Ca]; Ka = Da[0] / 1000; La = Da[1] / 1000; Ma = Da[2] / 1000; Na = Ga.n * 16;
for (Ja = 0; Ja < 16; Ja++) Ha[Na + Ja] = Ia[Ja];
Ha[Na + 12] += ta[0] * Ka + ua[0] * Ma; Ha[Na + 13] += La; Ha[Na + 14] += ta[2] * Ka + ua[2] * Ma;
Ga.n++;
}
}
for (Ba = 1; Ba < xa.pts.length; Ba++) {
la.set(xa.pts[Ba - 1][0] / 1000, xa.pts[Ba - 1][1] / 1000, xa.pts[Ba - 1][2] / 1000);
ma.set(xa.pts[Ba][0] / 1000, xa.pts[Ba][1] / 1000, xa.pts[Ba][2] / 1000);
na.subVectors(ma, la);
var Fa = na.length();
if (Fa > 1e-6) ja.setFromUnitVectors(ka, na.multiplyScalar(1 / Fa)); else ja.identity();
oa.addVectors(la, ma).multiplyScalar(0.5); pa.set(za, Fa, za);
ha.compose(oa, ja, pa); ia.multiplyMatrices(ga, ha);
Ea(p.malhas[ya]);
if (Ba < xa.pts.length - 1) {
pa.set(za, za, za); ha.compose(ma, qa, pa); ia.multiplyMatrices(ga, ha);
Ea(p.malhas[ya + 1]);
}
}
});
p.malhas.forEach(function (xa, ya) { if (xa && xa.n > wa[ya]) va.partes.push({ i: ya, ini: wa[ya], fim: xa.n, guarda: null }); });
p.faixas.push(va);
});
p.malhas.forEach(function (ra) { if (ra) { ra.im.instanceMatrix.needsUpdate = true; p.resumo.chamadas++; } });
if (ba) s("Armadura demais para desenhar de uma vez: o 3D mostra os primeiros " + e + " trechos de barra.");
U.scene.add(da);
p.grupo = da;
}
function u(S, T) { return Number(S).toFixed(T).replace(".", ","); }
function v(S, T, U) {
var V = d("FerroCores", "./ferrocores.js"), W = b(S).slice().sort(function (Z, _) { return Z.phi - _.phi; }), X = W.reduce(function (Z, _) { return Z + _.kg; }, 0);
var Y = '<div class="ar-cab"><b>Bitolas da armadura</b><button type="button" class="ar-bt" data-ar="recolher" aria-expanded="' + (U ? "false" : "true") + '" title="' + (U ? "Abrir a legenda" : "Recolher a legenda") + '">' + (U ? "+" : "\u2212") + "</button></div>";
if (U) return Y;
W.forEach(function (Z) {
var _ = !!(T && T[Z.phi]);
Y += '<button type="button" class="ar-it" data-ar-phi="' + Z.phi + '" aria-pressed="' + (_ ? "false" : "true") + '" title="' + (_ ? "Mostrar" : "Esconder") + " o ferro de " + V.nome(Z.phi).replace("Ø ", "") + ' mm"><i style="background:' + V.cor(Z.phi) + '"></i><span>' + V.nome(Z.phi) + "</span><em>" + V.aco(Z.phi) + "</em><b>" + u(Z.kg, Z.kg < 100 ? 1 : 0) + " kg</b></button>";
});
return Y + '<div class="ar-tot"><span>Total</span><b>' + u(X, X < 100 ? 1 : 0) + " kg</b></div>";
}
function w() { var S = p.api && p.api.S, T = S && S._emb; return T && T.ferro ? T : null; }
function x(S, T) {
var U = {}, V = [];
function W(X) { return U[X] || (V.push(U[X] = { phi: X, barras: 0, kg: 0 }), U[X]); }
b(S).forEach(function (X) { var Y = W(X.phi); Y.barras += X.barras; Y.kg += X.kg; });
Object.keys(T || {}).forEach(function (X) { if (!(T[X].barras > 0)) return; var Y = W(Number(X)); Y.barras += T[X].barras; Y.kg += T[X].kg; });
return V;
}
function y() { var S = w(); return x(p.bitolas, S ? S.ferro() : null); }
function z() { var S = w(); if (S) Object.keys(S.ferro()).forEach(function (T) { S.verBitola(T, !p.ligado || !p.ocultas[T]); }); }
function A() { if (p.leg && p.leg.parentNode) p.leg.parentNode.removeChild(p.leg); p.leg = null; }
function B() {
if (typeof document === "undefined") return;
var S = p.api && p.api.S, T = S && S.renderer && S.renderer.domElement, U = T && T.parentNode;
var V = p.ligado ? y() : [];
z();
if (!V.length || !U || G()) { A(); return; }
if (!p.leg) {
var W = document.createElement("div"); W.className = "ar-leg"; W.setAttribute("role", "group"); W.setAttribute("aria-label", "Legenda das bitolas da armadura");
["pointerdown", "mousedown", "wheel", "dblclick"].forEach(function (X) { W.addEventListener(X, function (Y) { Y.stopPropagation(); }); });
W.addEventListener("click", function (X) {
X.stopPropagation(); var Y = X.target.closest ? X.target.closest("button") : null; if (!Y) return;
if (Y.getAttribute("data-ar") === "recolher") p.legFechada = !p.legFechada;
else { var Z = Number(Y.getAttribute("data-ar-phi")); if (p.ocultas[Z]) delete p.ocultas[Z]; else p.ocultas[Z] = 1; p.bitolas.forEach(function (_) { [0, 1].forEach(function ($) { var aa = p.malhas[_.i + $]; if (aa) aa.im.visible = !p.ocultas[_.phi]; }); }); z(); S._cenaMudouEm = a.performance ? a.performance.now() : 0; }
p.leg.innerHTML = v(y(), p.ocultas, p.legFechada);
});
p.leg = W;
}
p.leg.innerHTML = v(V, p.ocultas, p.legFechada);
if (p.leg.parentNode !== U) U.appendChild(p.leg);
}
function C() {
var S = p.api && p.api.S, T = {};
if (!S || !S.modelRoot) return T;
b(S.modelRoot.children).forEach(function (U) {
b(U.children).forEach(function (V) {
var W = V.userData || {};
if (!V.isMesh || W.mid !== "edit" || !p.alvos[String(W.expressID)]) return;
(T[String(W.expressID)] || (T[String(W.expressID)] = [])).push(V);
});
});
return T;
}
function D(S) {
var T = p.api.S, U = S.material;
if (!U || Array.isArray(U) || U._arm3dBase) return;
if (U === T.matAndamento || U === T.clashMat) return;
var V = p.cache[U.uuid];
if (!V) {
V = U.clone(); V.opacity = (U.transparent ? U.opacity : 1) * f; V.transparent = true; V.depthWrite = false; V._arm3dBase = U;
p.cache[U.uuid] = V;
}
S.material = V; S.userData._arm3d = true;
if (p.tocadas.indexOf(S) < 0) p.tocadas.push(S);
}
function E() {
var S = p.api && p.api.S;
p.tocadas.forEach(function (T) {
if (T.material && T.material._arm3dBase) T.material = T.material._arm3dBase;
if (T.userData) delete T.userData._arm3d;
});
p.tocadas = [];
if (S && S.prevMat && S.prevMat._arm3dBase) S.prevMat = S.prevMat._arm3dBase;
}
function F() {
Object.keys(p.cache).forEach(function (S) { try { p.cache[S].dispose(); } catch (T) {} });
p.cache = {};
}
function G() { var S = p.api && p.api.S; return !!(S && ((S.planta && S.planta.on) || (S.corteL && S.corteL.on))); }
var H = null;
function I(S, T) {
if (S.visivel === T) return;
S.visivel = T;
S.partes.forEach(function (U) {
var V = p.malhas[U.i].im, W = V.instanceMatrix.array, X;
if (!T) {
U.guarda = W.slice(U.ini * 16, U.fim * 16);
if (!H) { H = new Float32Array(16); H[15] = 1; }
for (X = U.ini; X < U.fim; X++) W.set(H, X * 16);
} else if (U.guarda) { W.set(U.guarda, U.ini * 16); U.guarda = null; }
V.instanceMatrix.needsUpdate = true;
});
}
function J(S) { return !!(S.userData && S.userData._focoOc === 2); }
function K() {
var S = p.api.S, T = C(), U = G();
p.faixas.forEach(function (V) {
var W = T[V.id], X = !!W && W.some(function (Y) {
return (Y.visible || (Y.userData && Y.userData._alvOculta) || J(Y)) && (!Y.parent || Y.parent.visible !== false);
});
I(V, X);
});
if (!p.ligado || U) { if (p.tocadas.length) E(); return; }
Object.keys(T).forEach(function (V) { T[V].forEach(function (W) { if (!J(W)) D(W); }); });
k(S.modelRoot, p.blocos).forEach(D);
}
function L() {
var S = p.api.S, T = p.grupo, U = S.modelRoot; if (!T || !U) return;
T.position.copy(U.position); T.quaternion.copy(U.quaternion); T.scale.copy(U.scale);
T.visible = p.ligado && !G() && U.visible !== false;
}
function M() {
if (!p.ligado) return;
L();
if (++p.quadros % 6 === 0) { K(); if (!!p.leg === G()) B(); }
}
function N() {
try {
var S = a.BimRibbon; if (!S || !S.setAtivo) return;
S.setAtivo("ver-armadura", p.ligado);
if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita();
} catch (T) {}
}
function O(S, T) {
p.ligado = !!S;
if (!T) p.escolheu = true;
var U = w(); if (U && U.atualizar) U.atualizar();
if (p.api) {
if (p.ligado) { p.api.S.camera.layers.enable(g); t(); L(); K(); B(); }
else { q(); E(); F(); A(); z(); p.avisouAntigas = 0; }
p.api.S._cenaMudouEm = a.performance ? a.performance.now() : 0;
}
if (a.AlvAssentamento3D && a.AlvAssentamento3D.verFerro) a.AlvAssentamento3D.verFerro(p.ligado ? f : null);
N();
return p.ligado;
}
function P(S) {
p.ult = S || null;
var T = b(p.api && p.api.edit && p.api.edit.ops), U = n(p.opsAntes, T);
p.opsAntes = T.slice();
if (!p.ligado) { if (U && !p.escolheu) O(true, true); return; }
t(); L(); K(); B();
}
function Q(S) {
if (!p.tocadas.length) return S();
var T = p.tocadas.slice();
E();
try { return S(); } finally { if (p.ligado && !G()) T.forEach(D); }
}
var R = {
quadro: h, vergasDe: i, malhasDosBlocos: k, dados: j, contar: l, ferroNovo: n, htmlLegenda: v, somar: x, TETO_SEGMENTOS: e, OPACIDADE: f,
montar3d: function (S) {
if (!S || !S.THREE || !S.S) return null;
var T = p; A();
p = o(); p.api = S;
if (T.api && T.api !== S) { T.tocadas = []; T.malhas = []; }
S.S._tickExtra.push(M);
N();
return { aposRebuild: P, paraDesenho: Q };
},
registrar: function (S) {
var T = a.BimRibbon; if (!T || !S) return false;
T.acrescentar("estrutura", "Estrutura", "Ver no 3D", [
{ id: "ver-armadura", rotulo: "Armadura", icone: "armadura", grande: true, tipo: "alterna", persistente: true, requer: "modelo",
dica: "Mostra no 3D as barras e os estribos dimensionados dentro do concreto, na posição do cálculo, com uma cor para cada bitola e a legenda. A peça armada fica translúcida; a planta e os cortes não mudam." }
]);
S["ver-armadura"] = function (U) { O(U && U.ligado != null ? U.ligado : !p.ligado); return true; };
return true;
},
ligar: O, ligado: function () { return p.ligado; }, aMao: function () { return !!(p.ligado && p.escolheu); }, legenda: function () { if (p.ligado) B(); }, paraDesenho: Q,
paraArquivo: function () {
if (!p.ligado || !p.grupo || G()) return [];
K();
return p.malhas.filter(function (S) { return S && S.im.visible; }).map(function (S) { return S.im; });
},
_faixas: function () { return p.faixas.map(function (S) { return { id: S.id, visivel: S.visivel, segmentos: S.partes.reduce(function (T, U) { return T + U.fim - U.ini; }, 0) }; }); },
bitolas: function () { return y().map(function (S) { return { phi: S.phi, barras: S.barras, kg: Math.round(S.kg * 10) / 10, oculta: !!p.ocultas[S.phi] }; }); },
resumo: function () {
if (p.ligado) return { pecas: p.resumo.pecas, barras: p.resumo.barras, kg: p.resumo.kg, antigas: p.resumo.antigas, chamadas: p.resumo.chamadas };
var S = {}; try { S = p.api && p.api.vaos && p.ult ? p.api.vaos(p.ult) : {}; } catch (V) {}
var T = j(p.ult, S), U = l(T.pecas);
return { pecas: U.pecas, barras: U.barras, kg: Math.round(U.kg * 10) / 10, antigas: T.antigas, chamadas: 0 };
}
};
a.BimArmadura3D = R;
if (typeof module !== "undefined" && module.exports) module.exports = R;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
