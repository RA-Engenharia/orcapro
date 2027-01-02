/*RA:126e8e9aad22edd892a71dd4052650dc:22e0dffcde1896ec0accd960750c77ca*/
(function (a) {
"use strict";
var b = a.BimPessoaEscada || (typeof require !== "undefined" ? require("./bimpessoaescada.js") : null), c = a.BimPessoaAcoes || (typeof require !== "undefined" ? require("./bimpessoaacoes.js") : null), d = a.BimPessoaRota || (typeof require !== "undefined" ? require("./bimpessoarota.js") : null), e = Math.PI / 180;
var f = /sof[aá]|(^|[^a-zà-ú])cama(?![a-zà-ú])/i, g = /mesa|cadeira|banco|banqueta|poltrona|puff?\b|almofada|manta|roupa de|criado|aparador|tapete|lumin|quadro|\bpet\b|cachorro|gato/i, h = /(^|[^a-zà-ú])cama(?![a-zà-ú])/i, i = /escada|shaft|po[cç]o|elevador|duto/i;
var j = /hall|entrada|estar|sala|vest[ií]bulo|recep/i, k = /varanda|garagem|terra[cç]o|sacada|jardim|quintal|piscina|[aá]rea externa|cal[cç]ada/i;
var l = 90;
function m(E, F) { return Math.sqrt(E * E + F * F); }
function n(E) { E = E < 0 ? 0 : E > 1 ? 1 : E; return E === 0 || E === 1 ? E : 0.5 - Math.sin(Math.asin(1 - 2 * E) / 3); }
function o(E, F, G) { var H = false; for (var I = 0, J = E.length - 1; I < E.length; J = I++) if ((E[I].z > G) !== (E[J].z > G) && F < (E[J].x - E[I].x) * (G - E[I].z) / (E[J].z - E[I].z) + E[I].x) H = !H; return H; }
function p(E, F, G) { for (var H = 0; H < E.length; H++) if (o(E[H].pts, F, G)) return E[H]; return null; }
function q(E, F, G) {
if (!E.length) return null; var H = null;
if (G) E.forEach(function (I) { if (I.y <= F && (!H || I.y > H.y)) H = I; });
return H || E.slice().sort(function (I, J) { return Math.abs(I.y) - Math.abs(J.y); })[0];
}
function r(E, F, G) {
var H = E.perto(F, G, 1.5), I = E.nx * E.nz, J = new Uint8Array(I); if (!H) return null;
var K = [E.i(H[0], H[1])], L, M, N, O = d.RAIO; J[K[0]] = 1;
while (K.length) { M = K.pop(); N = M % E.nx; var P = [N > 0 ? M - 1 : -1, N < E.nx - 1 ? M + 1 : -1, M - E.nx, M + E.nx]; for (L = 0; L < 4; L++) { var Q = P[L]; if (Q >= 0 && Q < I && !J[Q] && E.d[Q] >= O) { J[Q] = 1; K.push(Q); } } }
return { de: H, em: function (R, S) { var T = E.i(R, S); return T >= 0 && !!J[T]; } };
}
function s(E, F, G) {
var H = null, I = -1e9; G.forEach(function (O) {
[1, -1].forEach(function (P) {
var Q = [O.c[0] + O.n[0] * 0.7 * P, O.c[1] + O.n[1] * 0.7 * P], R = [O.c[0] - O.n[0] * 0.7 * P, O.c[1] - O.n[1] * 0.7 * P], S = p(F, Q[0], Q[1]), T = p(F, R[0], R[1]);
if ((S && !k.test(S.nome)) || !T || k.test(T.nome)) return; var U = (S ? -2 : 0) + (j.test(T.nome) ? 3 : 0) + (/hall|entrada/i.test(T.nome) ? 1 : 0) + (O.tipo === "giro" ? 2 : 0);
for (var V = 2.6; V >= 0.8; V -= 0.3) { var W = O.c[0] + O.n[0] * V * P, X = O.c[1] + O.n[1] * V * P; if (E.livre(W, X)) { if (U > I) { I = U; H = { x: W, z: X, g: Math.atan2(-O.n[0] * P, -O.n[1] * P) / e, porta: O.id, entra: T.nome }; } return; } }
});
});
if (H) return H;
var J = F.map(function (O) { return t(E, O, null); }).filter(Boolean).sort(function (O, P) { return P.nota - O.nota; }); if (J[0]) return { x: J[0].x, z: J[0].z, g: 0 };
var K = -1, L = d.RAIO; for (var M = 0; M < E.d.length; M += 3) { var N = Math.min(E.d[M], 1.5) - 0.02 * m((M % E.nx) - E.nx / 2, Math.floor(M / E.nx) - E.nz / 2) * d.CEL; if (E.d[M] > d.RAIO && (K < 0 || N > L)) { L = N; K = M; } }
return K < 0 ? null : { x: E.x0 + (K % E.nx) * d.CEL, z: E.z0 + Math.floor(K / E.nx) * d.CEL, g: 0 };
}
function t(E, F, G) {
var H = 1e9, I = 1e9, J = -1e9, K = -1e9, L = null, M = -1e9; F.pts.forEach(function (Y) { H = Math.min(H, Y.x); J = Math.max(J, Y.x); I = Math.min(I, Y.z); K = Math.max(K, Y.z); }); var N = (H + J) / 2, O = (I + K) / 2;
for (var P = H; P <= J; P += 0.15) for (var Q = I; Q <= K; Q += 0.15) { var R = E.folga(P, Q); if (R < 0.3 || (G && !G.em(P, Q)) || !o(F.pts, P, Q)) continue; var S = Math.min(R, 0.9) - 0.16 * m(P - N, Q - O); if (S > M) { M = S; L = [P, Q]; } }
if (!L) return null; var T = null, U = 0; for (var V = 0; V < 24; V++) { var W = V / 24 * 2 * Math.PI, X = 0.2; while (X < 12 && o(F.pts, L[0] + Math.sin(W) * X, L[1] + Math.cos(W) * X)) X += 0.2; if (X > U) { U = X; T = W; } }
return { nome: F.nome, pts: F.pts, x: L[0], z: L[1], olha: [L[0] + Math.sin(T) * U, L[1] + Math.cos(T) * U], nota: M + Math.min((J - H) * (K - I), 60) / 60 };
}
function u(E, F) {
var G = F.de, H = [], I = [], J, K; for (J = G[0] - 15; J <= G[0] + 15; J += 0.5) for (K = G[1] - 15; K <= G[1] + 15; K += 0.5) if (E.folga(J, K) >= 0.45 && F.em(J, K)) H.push({ x: J, z: K, d: m(J - G[0], K - G[1]) });
while (I.length < 5 && H.length) { var L = H[0]; H.forEach(function (U) { if (U.d > L.d) L = U; }); if (L.d < 2.5) break; I.push(L); H.forEach(function (U) { U.d = Math.min(U.d, m(U.x - L.x, U.z - L.z)); }); }
var M = G, N = []; while (I.length) { I.sort(function (U, V) { return m(U.x - M[0], U.z - M[1]) - m(V.x - M[0], V.z - M[1]); }); var O = I.shift(), P = 0, Q = -1; M = [O.x, O.z]; for (var R = 0; R < 24; R++) { var S = R / 24 * 2 * Math.PI, T = 0.3; while (T < 8 && E.folga(O.x + Math.sin(S) * T, O.z + Math.cos(S) * T) > 0.05) T += 0.3; if (T > Q) { Q = T; P = S; } } N.push({ nome: "Ponto " + (N.length + 1), x: O.x, z: O.z, pts: [[-3, -3], [3, -3], [3, 3], [-3, 3]].map(function (U) { return { x: O.x + U[0], z: O.z + U[1] }; }), olha: [O.x + Math.sin(P) * Q, O.z + Math.cos(P) * Q], nota: 0 }); }
return N;
}
function v(E, F, G, H) {
var I = F.filter(function (S) { return !i.test(S.nome || ""); }).map(function (S) { return t(E, S, H); }).filter(Boolean), J = [], K = [G.x, G.z];
if (G.entra) for (var L = 0; L < I.length; L++) if (I[L].nome === G.entra) { J.push(I[L]); K = [I[L].x, I[L].z]; I.splice(L, 1); break; }
while (I.length) {
I.sort(function (S, T) { return m(S.x - K[0], S.z - K[1]) - m(T.x - K[0], T.z - K[1]); }); var M = 0, N = 1e9;
for (var O = 0; O < Math.min(3, I.length) && I.length > 1; O++) { var P = E.caminho(K, [I[O].x, I[O].z]), Q = P ? P.length : 1e8; if (Q < N) { N = Q; M = O; } }
var R = I.splice(M, 1)[0]; J.push(R); K = [R.x, R.z];
}
return J;
}
function w(E, F, G) {
var H = E.cama ? 0.3 : 0.28, I = E.cama ? 0.78 : 0.62; var J = Math.sin(E.rotY), K = Math.cos(E.rotY), L = (F[0] + F[2]) / 2, M, N = null, O = null, P, Q, R, S; function T(aa, ba) { var ca = G(aa, ba); return ca !== null && ca > H && ca < I ? ca : null; }
var U = []; for (P = F[0] + 0.06; P <= F[2] - 0.05; P += 0.06) U.push(P); U.sort(function (aa, ba) { return Math.abs(aa - L) - Math.abs(ba - L); });
for (S = 0; S < U.length && N === null; S++) for (M = F[3] - 0.02; M > F[1] + 0.25; M -= 0.03) { O = T(U[S], M - 0.12); if (O !== null && T(U[S], M) !== null && T(U[S], M - 0.3) !== null) { N = M + 0.02; L = U[S]; break; } }
if (N === null) return null; for (Q = L; Q > F[0] && V(Q - 0.05); Q -= 0.05); for (R = L; R < F[2] && V(R + 0.05); R += 0.05);
function V(aa) { var ba = T(aa, N - 0.14); return ba !== null && Math.abs(ba - O) < 0.05; } if (R - Q < 0.28) return null;
function W(aa, ba) { return [E.x + K * aa + J * ba, E.z - J * aa + K * ba]; } var X = W(Q, N), Y = W(R, N), Z = [W(F[0], F[1]), W(F[2], F[1]), W(F[0], F[3]), W(F[2], F[3])], _ = Z.map(function (aa) { return aa[0]; }), $ = Z.map(function (aa) { return aa[1]; });
return { nome: E.nome, x0: X[0], z0: X[1], x1: Y[0], z1: Y[1], g: E.rotY / e, altura: O, caixa: [Math.min.apply(null, _), Math.min.apply(null, $), Math.max.apply(null, _), Math.max.apply(null, $)] };
}
function x(E, F) {
var G = E[2] - E[0], H = E[3] - E[1];
function I(Q) {
var R = 0, S = 0, T, U; for (T = 1; T < 10; T++) {
var V = 0.15 + 0.7 * T / 10, W = 0; for (U = 0; U < 7; U++) { var X = 0.02 + U * 0.035, Y = Q === 0 ? F(E[0] + G * V, E[1] + X) : Q === 1 ? F(E[0] + G * V, E[3] - X) : Q === 2 ? F(E[0] + X, E[1] + H * V) : F(E[2] - X, E[1] + H * V); if (Y !== null && Y > W) W = Y; }
S += W; R++;
} return S / R;
}
var J = [I(0), I(1), I(2), I(3)], K = Math.max.apply(null, J), L = 0, M = 0, N, O, P; for (N = 3; N < 8; N++) for (O = 3; O < 8; O++) { P = F(E[0] + G * N / 10, E[1] + H * O / 10); if (P !== null) { L += P; M++; } } L = M ? L / M : 0;
if (K < L + 0.08) return null; if (J[0] > K - 0.1) return 0; return [0, Math.PI, Math.PI / 2, -Math.PI / 2][J.indexOf(K)];
}
function y(E, F, G) { var H = [Math.sin(F.g * e), Math.cos(F.g * e)]; for (var I = 1, J; I < 12; I++) { var K = I / 12, L = F.x0 + (F.x1 - F.x0) * K + H[0] * 0.3, M = F.z0 + (F.z1 - F.z0) * K + H[1] * 0.3; J = E.perto(L, M, 0.5); if (J && (!G || G.em(J[0], J[1]))) return true; } return false; }
function z(E) { E = String(E || "").replace(/\s*[\(\[—–|:].*$/, "").replace(/\s+-\s+.*$/, "").trim(); return E.length > 30 ? E.slice(0, 29).replace(/\s+\S*$/, "") : E; }
function A(E, F) {
var G = {}, H = {}; E.forEach(function (I) { var J = (I.x0 + I.x1) / 2 - Math.sin(I.g * e) * 0.3, K = (I.z0 + I.z1) / 2 - Math.cos(I.g * e) * 0.3, L = p(F, J, K); I.nome = z(I.nome) + (L ? ", " + L.nome : ""); G[I.nome] = (G[I.nome] || 0) + 1; });
E.forEach(function (I) { var J = I.nome; if (G[J] > 1) { H[J] = (H[J] || 0) + 1; I.nome = J + " " + H[J]; } }); return E;
}
function B(E) { return E.cama ? 1 : 0; }
function C(E, F, G) {
var H = null, I = null, J = null, K = null, L = {}, M = 0, N = null, O = null, P = null, Q = [new F.Vector3(), new F.Vector3(), new F.Vector3()], R = new F.Raycaster(); R.layers.enableAll();
function S() { return E.modelos.filter(function (Ca) { return Ca.editor; })[0] || null; }
function T() {
var Ca = [], Da = S(); function Ea(Fa, Ga) { if (!isFinite(Fa)) return; for (var Ha = 0; Ha < Ca.length; Ha++) if (Math.abs(Ca[Ha].y - Fa) < 0.35) return; Ca.push({ y: Fa, nome: Ga }); }
G.niveis().forEach(function (Fa) { Ea(Fa.y, Fa.nome); }); if (Da) (Da.partes || []).forEach(function (Fa) { if (Fa.categoria === "porta") Ea(Fa.inst.y || 0, "Nível " + (Fa.inst.y || 0).toFixed(2).replace(".", ",")); });
return Ca.sort(function (Fa, Ga) { return Fa.y - Ga.y; });
}
function U(Ca) {
var Da = S(), Ea = {}, Fa = {}, Ga = {}, Ha = {}, Ia = [], Ja = null, Ka = [], La = new F.Box3(), Ma = new F.Matrix4(), Na = new F.Matrix4();
if (Da) (Da.partes || []).forEach(function (Ya) { Fa[Ya.id] = Ya; });
G.indices().forEach(function (Ya) { Object.keys(Ya.ix.portas).forEach(function (Za) {
var _a = Ya.ix.portas[Za], $a = !!Ya.ix.edit, ab = $a ? Fa[_a.id] && Fa[_a.id].categoria === "porta" : /porta/i.test(_a.categoria || "") || G.ehPorta(Ya.mo, _a.id); if (!ab || !_a.moveis) return;
_a.folhas.forEach(function (cb) { cb.malhas.forEach(function (db) { Ea[db.uuid] = 1; if ($a) { var eb = Oa(db), fb = Ga[_a.id] || (Ga[_a.id] = new F.Box3()); fb.union(eb); if (eb.max.y - eb.min.y < 0.5) Ha[_a.id] = eb; } }); });
if (!$a) { var bb = new F.Box3(); _a.folhas.forEach(function (cb) { cb.malhas.forEach(function (db) { bb.expandByObject(db); }); }); if (!bb.isEmpty() && Math.abs(bb.min.y - Ca) < 0.4) Ia.push({ uid: Ya.mo.mid + ":" + _a.id, x: (bb.min.x + bb.max.x) / 2, z: (bb.min.z + bb.max.z) / 2, larg: Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z), on: false }); }
}); });
function Oa(Ya) { Ya.geometry.boundingBox || Ya.geometry.computeBoundingBox(); Ma.copy(Ya.userData._matFechada || Ya.matrix); if (Ya.parent) Ma.premultiply(Ya.parent.matrixWorld); return Ya.geometry.boundingBox.clone().applyMatrix4(Ma); }
G.raiz.updateMatrixWorld(true);
G.raiz.traverse(function (Ya) {
if (!Ya.isMesh || Ea[Ya.uuid] || !Ya.geometry || !Ya.geometry.attributes.position || !G.visivel(Ya)) return; var Za = [].concat(Ya.material)[0]; if (Za && Za.visible === false && !Ya.userData._alvOculta) return;
if (Ya.isInstancedMesh) { Ka.push(Ya); return; } Ya.geometry.boundingBox || Ya.geometry.computeBoundingBox(); La.copy(Ya.geometry.boundingBox).applyMatrix4(Ya.matrixWorld); if (La.isEmpty() || La.max.y < Ca - 0.1 || La.min.y > Ca + 2.3) return; Ka.push(Ya);
if (!/SITE|TERR|GEOGRAPHIC/i.test(Ya.userData.tipo || "") && La.max.x - La.min.x < l && La.max.z - La.min.z < l) { if (!Ja) Ja = La.clone(); else Ja.union(La); }
});
if (!Ja) return null; var Pa = Ja.getCenter(new F.Vector3()), Qa = G.orbit.target; if (Ja.max.x - Ja.min.x > l) Pa.x = Qa.x; if (Ja.max.z - Ja.min.z > l) Pa.z = Qa.z;
var Ra = Math.min(l, Ja.max.x - Ja.min.x) / 2 + 1, Sa = Math.min(l, Ja.max.z - Ja.min.z) / 2 + 1, Ta = { x0: Pa.x - Ra, z0: Pa.z - Sa, x1: Pa.x + Ra, z1: Pa.z + Sa }, Ua = new d.Grade(Ta, Ca), Va = new d.Grade(Ta, Ca, 1.35, 2.2);
Ka.forEach(function (Ya) { var Za = Ya.isInstancedMesh ? Ya.count : 1; for (var _a = 0; _a < Za; _a++) { Ma.copy(Ya.matrixWorld); if (Ya.isInstancedMesh) { Ya.getMatrixAt(_a, Na); Ma.multiply(Na); } V(Ya.geometry, Ma, Ca, Ua, Va); } });
Ua.fecha(); var Wa = []; if (Da) (Da.partes || []).forEach(function (Ya) { if (Ya.categoria !== "porta" || Math.abs((Ya.inst.y || 0) - Ca) > 0.3 || !Ga[Ya.id] || !Ya.partes.length) return; Wa.push(d.portaDe(Ya, Xa(Ga[Ya.id]), Ha[Ya.id] ? Xa(Ha[Ya.id]) : null, a.PartesMoveis)); });
function Xa(Ya) { return [Ya.min.x, Ya.min.y, Ya.min.z, Ya.max.x, Ya.max.y, Ya.max.z]; }
return { g: Ua, gc: Va, portas: Wa, ifc: Ia };
}
function V(Ca, Da, Ea, Fa, Ga) {
var Ha = Ca.attributes.position, Ia = Ca.index, Ja = Ia ? Ia.count : Ha.count, Ka = Da.elements, La = [], Ma = Ea - 0.1, Na = Ea + 2.25, Oa, Pa;
for (Oa = 0; Oa + 2 < Ja; Oa += 3) {
var Qa = 1e9, Ra = -1e9; for (Pa = 0; Pa < 3; Pa++) { var Sa = Ia ? Ia.getX(Oa + Pa) : Oa + Pa, Ta = Ha.getX(Sa), Ua = Ha.getY(Sa), Va = Ha.getZ(Sa), Wa = Ka[1] * Ta + Ka[5] * Ua + Ka[9] * Va + Ka[13]; La[Pa * 3] = Ka[0] * Ta + Ka[4] * Ua + Ka[8] * Va + Ka[12]; La[Pa * 3 + 1] = Wa; La[Pa * 3 + 2] = Ka[2] * Ta + Ka[6] * Ua + Ka[10] * Va + Ka[14]; if (Wa < Qa) Qa = Wa; if (Wa > Ra) Ra = Wa; }
if (Ra < Ma || Qa > Na) continue; Fa.tri(La[0], La[1], La[2], La[3], La[4], La[5], La[6], La[7], La[8]); Ga.tri(La[0], La[1], La[2], La[3], La[4], La[5], La[6], La[7], La[8]);
}
}
function W(Ca) {
var Da = S(), Ea = [], Fa = {}; if (!Da) return Ea; var Ga = {}; (Da.elementos || []).forEach(function (Ha) { Ga[Ha.id] = Ha.nome; }); Da.grupo.children.forEach(function (Ha) { if (Ha.isMesh && Ha.userData.famSolido && Ha.userData.expressID != null) (Fa[Ha.userData.expressID] = Fa[Ha.userData.expressID] || []).push(Ha); });
G.familias().forEach(function (Ha) {
if (Math.abs((Ha.y || 0) - Ca) > 0.3 || !Fa[Ha.id]) return; var Ia = Ha.famId + " " + (Ga[Ha.id] || ""); if (!f.test(Ia) || g.test(Ia)) return; var Ja = Fa[Ha.id], Ka = h.test(Ia) && !/sof[aá]/i.test(Ia), La = Ga[Ha.id] || Ha.famId;
function Ma(Sa) { var Ta = Math.sin(Sa), Ua = Math.cos(Sa), Va = [1e9, 1e9, -1e9, -1e9]; Ja.forEach(function (Wa) { var Xa = Wa.geometry.attributes.position, Ya = Q[0]; for (var Za = 0; Za < Xa.count; Za += Xa.count > 4000 ? 3 : 1) { Ya.fromBufferAttribute(Xa, Za).applyMatrix4(Wa.matrixWorld); var _a = Ya.x - Ha.x, $a = Ya.z - Ha.z, ab = _a * Ua - $a * Ta, bb = _a * Ta + $a * Ua; Va[0] = Math.min(Va[0], ab); Va[2] = Math.max(Va[2], ab); Va[1] = Math.min(Va[1], bb); Va[3] = Math.max(Va[3], bb); } }); return Va; }
function Na(Sa, Ta) { var Ua = Math.sin(Sa), Va = Math.cos(Sa); return function (Wa, Xa) { R.set(Q[1].set(Ha.x + Va * Wa + Ua * Xa, Ca + Ta, Ha.z - Ua * Wa + Va * Xa), Q[2].set(0, -1, 0)); R.far = Ta - 0.1; var Ya = R.intersectObjects(Ja, false)[0]; return Ya ? Ya.point.y - Ca : null; }; }
var Oa = Ha.rotY || 0, Pa = Ma(Oa); if (Math.max(Pa[2] - Pa[0], Pa[3] - Pa[1]) > 6) return; var Qa = x(Pa, Na(Oa, 1.9)) || 0;
var Ra = (Ka ? [0, Math.PI / 2, -Math.PI / 2] : [0]).map(function (Sa) { var Ta = Oa + Qa + Sa; return w({ nome: La, x: Ha.x, z: Ha.z, rotY: Ta, cama: Ka }, Ma(Ta), Na(Ta, Ka ? 1 : 0.66)); }).filter(Boolean); Ra.forEach(function (Sa) { Sa.cama = Ka; }); if (Ra.length) Ea.push(Ra);
}); return Ea;
}
var X = {}, Y = {};
function Z(Ca, Da, Ea, Fa) {
var Ga = Da + " " + Ea; if (/cortina|persiana/i.test(Ga)) return /persiana/i.test(Ga) ? "persiana" : "cortina"; if (Ca === "janela") return "janela"; if (/geladeira|refriger/i.test(Ga)) return "geladeira"; if (/torre/i.test(Ga)) return "torre do forno"; if (/guarda.?roupa|closet|roupeiro/i.test(Ga)) return "guarda-roupa"; if (/box/i.test(Ga)) return "box"; if (/banho|lavat/i.test(Ga)) return Fa === "gaveta" ? "gaveta do banheiro" : "gabinete"; return Fa === "gaveta" ? "gaveta" : "armário";
}
function _(Ca) { return function (Da, Ea, Fa, Ga) { var Ha = m(Fa - Da, Ga - Ea) - 0.1, Ia, Ja; for (Ia = 0.05; Ia < Ha; Ia += 0.05) { Ja = Ca.i(Da + (Fa - Da) * Ia / (Ha + 0.1), Ea + (Ga - Ea) * Ia / (Ha + 0.1)); if (Ja >= 0 && Ca.obs[Ja]) return true; } return false; }; }
function $(Ca, Da, Ea, Fa) {
var Ga = S(), Ha = [], Ia = {}, Ja = {}, Ka = {}, La = {}; if (!Ga) return Ha; (Ga.partes || []).forEach(function (Ra) { Ia[Ra.id] = Ra; }); (Ga.elementos || []).forEach(function (Ra) { Ja[Ra.id] = Ra.nome; });
function Ma(Ra) { var Sa = p(Fa, Ra.x, Ra.z); Ra.nome += Sa ? ", " + Sa.nome : ""; return Ra; }
G.indices().forEach(function (Ra) { if (!Ra.ix.edit) return; Object.keys(Ra.ix.portas).forEach(function (Sa) {
var Ta = Ra.ix.portas[Sa], Ua = Ia[Ta.id], Va = null; if (!Ua || Ua.categoria === "porta") return;
Ta.folhas.forEach(function (Xa, Ya) {
if (!Xa.folha.poseFn || !Xa.malhas.length || Xa.folha.movimento === "fixa") return; var Za = new F.Box3(), _a = null; Xa.malhas.forEach(function (yb) { var zb = ba(yb); Za.union(zb); var Ab = zb.getSize(Q[0]); if (Math.max(Ab.x, Ab.y, Ab.z) < 0.9 && Math.min(Ab.x, Ab.z) < 0.09 && Math.max(Ab.x, Ab.z) < 0.5 && Ab.x * Ab.y * Ab.z < 0.002) _a = zb; });
if (Za.isEmpty() || Za.max.y < Ca + 0.6 || Za.min.y > Ca + 1.7) return; var $a = Ua.inst.rotY || 0, ab = [Math.cos($a), -Math.sin($a)], bb = [Math.sin($a), Math.cos($a)], cb = Xa.folha.poseFn(1), db = Xa.folha.poseFn(0), eb = Za.getCenter(new F.Vector3()), fb = Za.getSize(new F.Vector3()), gb = Ua.categoria !== "janela" && !/cortina|persiana/i.test((Ua.famId || "") + (Ja[Ta.id] || ""));
function hb(yb, zb) { return [yb[0] * zb[0] + yb[4] * zb[1] + yb[8] * zb[2] + yb[12], yb[1] * zb[0] + yb[5] * zb[1] + yb[9] * zb[2] + yb[13], yb[2] * zb[0] + yb[6] * zb[1] + yb[10] * zb[2] + yb[14]]; }
var ib = Math.abs(ab[0]) > 0.7, jb = (ib ? fb.x : fb.z) / 2, kb = [[eb.x - ab[0] * jb, eb.y, eb.z - ab[1] * jb], [eb.x + ab[0] * jb, eb.y, eb.z + ab[1] * jb]], lb = kb.map(function (yb) { var zb = hb(db, yb), Ab = hb(cb, yb); return m(Ab[0] - zb[0], Ab[2] - zb[2]); }), mb = hb(cb, [eb.x, eb.y, eb.z]), nb = hb(db, [eb.x, eb.y, eb.z]) , ob = mb[0] - nb[0], pb = mb[2] - nb[2], qb = Math.abs(ob * ab[0] + pb * ab[1]) > Math.abs(ob * bb[0] + pb * bb[1]) && Ua.partes, rb = !qb && Math.abs(lb[0] - lb[1]) < 0.02, sb = Math.max(Za.min.y + 0.12, Math.min(Za.max.y - 0.12, Ca + 1.12)), tb;
if (/cortina/i.test((Ua.famId || "") + (Ja[Ta.id] || ""))) _a = null;
if (_a) { var ub = _a.getCenter(new F.Vector3()); tb = [ub.x, Math.max(_a.min.y + 0.03, Math.min(_a.max.y - 0.03, Ca + 1.15)), ub.z]; } else if (rb) tb = [eb.x + bb[0] * 0.02, Math.min(Za.max.y - 0.02, sb), eb.z + bb[1] * 0.02]; else if (Math.abs(lb[0] - lb[1]) > 0.05) tb = lb[0] > lb[1] ? kb[0].slice() : kb[1].slice(); else tb = ob * ab[0] + pb * ab[1] > 0 ? kb[0].slice() : kb[1].slice(); if (!_a && !rb) { var vb = (tb[0] - eb.x) * ab[0] + (tb[2] - eb.z) * ab[1] > 0 ? -1 : 1; tb[0] += ab[0] * 0.05 * vb; tb[2] += ab[1] * 0.05 * vb; tb[1] = sb; }
var wb = function (yb) { return Xa.folha.poseFn(yb); }; var xb = c.folha({ id: Sa + "#" + Ya, nome: Z(Ua.categoria, Ua.famId || "", Ja[Ta.id] || "", rb ? "gaveta" : "giro"), g: Da.g, al: Ea, piso: Ca, parede: gb ? _(Da.gc) : null, lateral: qb && !gb, frente: gb ? bb : null, dentro: gb ? null : function (yb, zb) { var Ab = p(Fa, yb, zb); return !Fa.length || !!(Ab && !k.test(Ab.nome)); },
pega: function (yb) { return hb(wb(yb), tb); }, varre: function (yb) { var zb = wb(yb), Ab = hb(zb, kb[0]), Bb = hb(zb, kb[1]); return [Ab[0], Ab[2], Bb[0], Bb[2]]; }, caixa: [Za.min.x, Za.min.y, Za.min.z, Za.max.x, Za.max.y, Za.max.z] });
if (xb && (Ta.t || 0) > xb.ate + 0.05) xb = null;
if (xb && xb.inc <= 30 && /cortina/i.test((Ua.famId || "") + (Ja[Ta.id] || "")) ) (La[Ta.id] = La[Ta.id] || []).push({ a: xb, ini: Ta.t || 0, f: Xa, rep: Ta.repouso || 0, pt: Ta.parte });
if (xb && xb.inc <= 30 && (!Va || xb.inc < Va.a.inc - 4)) Va = { a: xb, f: Xa };
});
if (Va) { if (Ta.t > 0.05 && !La[Ta.id]) return; Va.a.ini = Ta.t || 0; Va.peca = Ta.id; Va.pt = Ta.parte; Va.rep = Ta.repouso || 0; var Wa = Ka[Ta.id]; if (!Wa || Va.a.inc < Wa.a.inc) Ka[Ta.id] = Va; }
}); });
Object.keys(Ka).forEach(function (Ra) { var Sa = Ka[Ra]; X[Sa.a.id] = { t: -1, repouso: Sa.rep, folhas: [Sa.f], id: Ra, parte: Sa.pt }; Ha.push(Ma(Sa.a)); Sa.a.par = (La[Ra] || []).filter(function (Ta) { return Ta.a !== Sa.a; }).map(function (Ta) { Ta.a.ini = Ta.ini; X[Ta.a.id] = { t: -1, repouso: Ta.rep, folhas: [Ta.f], id: Ra, parte: Ta.pt }; return Ta.a; }); });
aa(Ca, Da, Ea).forEach(function (Ra) { Ha.push(Ma(Ra)); });
var Na = {}, Oa = {}; Ha.forEach(function (Ra) { Na[Ra.nome] = (Na[Ra.nome] || 0) + 1; }); Ha.forEach(function (Ra) { var Sa = Ra.nome; if (Na[Sa] > 1) { Oa[Sa] = (Oa[Sa] || 0) + 1; Ra.nome = Sa + " " + Oa[Sa]; } });
var Pa = { janela: 0, cortina: 1, torneira: 2, geladeira: 3 }; function Qa(Ra) { var Sa = Pa[Ra.nome.split(",")[0].split(" ")[0]]; return Sa === undefined ? 9 : Sa; } return Ha.sort(function (Ra, Sa) { return Qa(Ra) - Qa(Sa); });
}
function aa(Ca, Da, Ea) {
var Fa = S(), Ga = [], Ha = {}, Ia = {}; (Fa.elementos || []).forEach(function (Ja) { Ia[Ja.id] = Ja.nome; }); Fa.grupo.children.forEach(function (Ja) { if (Ja.isMesh && Ja.userData.expressID != null && Ja.geometry.attributes.position) (Ha[Ja.userData.expressID] = Ha[Ja.userData.expressID] || []).push(Ja); });
G.familias().forEach(function (Ja) {
if (!Ha[Ja.id] || Math.abs((Ja.y || 0) - Ca) > 1.3 || !/cuba|pia|lavat|tanque|torneira|misturador/i.test((Ia[Ja.id] || "") + " " + Ja.famId)) return; var Ka = Ja.rotY || 0, La = Math.sin(Ka), Ma = Math.cos(Ka);
Ha[Ja.id].forEach(function (Na, Oa) {
var Pa = ba(Na), Qa, Ra, Sa, Ta = Q[0], Ua; if (Pa.max.y < Ca + 0.85 || Pa.max.y - Pa.min.y > 0.6 || Pa.max.x - Pa.min.x > 0.36 || Pa.max.z - Pa.min.z > 0.36) return; Qa = Na.geometry.attributes.position; Ra = []; for (Sa = 0; Sa < Qa.count; Sa++) { Ta.fromBufferAttribute(Qa, Sa).applyMatrix4(Na.matrixWorld); var Va = Ta.x - Ja.x, Wa = Ta.z - Ja.z; Ra.push([Va * Ma - Wa * La, Ta.y - Ca, Va * La + Wa * Ma]); }
Ua = c.leTorneira(Ra); if (!Ua) return; function Xa($a) { return [Ja.x + Ma * $a[0] + La * $a[2], $a[1] + Ca, Ja.z - La * $a[0] + Ma * $a[2]]; } var Ya = Xa(Ua.bica); R.set(Q[1].set(Ya[0], Ya[1] - 0.01, Ya[2]), Q[2].set(0, -1, 0)); R.far = 1; var Za = R.intersectObjects(Ha[Ja.id], false).filter(function ($a) { return $a.object !== Na; })[0];
var _a = c.torneira({ id: Ja.id + "~" + Oa, nome: "torneira", g: Da.g, al: Ea, piso: Ca, parede: _(Da.gc), frente: [La, Ma], alavanca: Xa(Ua.alavanca), bica: Ya, cai: Za ? Za.point.y : Ya[1] - 0.25, caixa: [Pa.min.x, Pa.min.y, Pa.min.z, Pa.max.x, Pa.max.y, Pa.max.z] }); if (_a) { Ga.push(_a); Y[_a.id] = { a: _a, m: null }; }
});
}); return Ga;
}
function ba(Ca) { var Da = new F.Matrix4(); Ca.geometry.boundingBox || Ca.geometry.computeBoundingBox(); Da.copy(Ca.userData._matFechada || Ca.matrix); if (Ca.parent) Da.premultiply(Ca.parent.matrixWorld); return Ca.geometry.boundingBox.clone().applyMatrix4(Da); }
function ca(Ca, Da) { if (!Ca.m) { if (Da <= 0) return; Ca.m = a.BimPessoa3D.agua(F, Ca.a.bica, Ca.a.cai); E.scene.add(Ca.m.grupo); } Ca.m.abre(Da); }
function da() { Object.keys(Y).forEach(function (Ca) { if (Y[Ca].m) { E.scene.remove(Y[Ca].m.grupo); Y[Ca].m.solta(); } }); Y = {}; }
function ea(Ca, Da, Ea) { var Fa = new F.Vector3(), Ga = new F.Box3(); Ca.forEach(function (Ha) { if (Ea && !Ga.setFromObject(Ha).intersectsBox(Ea)) return; var Ia = Ha.geometry.attributes.position, Ja = Ha.geometry.index, Ka = Ja ? Ja.count : Ia.count, La; if (Ka > 300000) return; for (La = 0; La < Ka; La++) { Fa.fromBufferAttribute(Ia, Ja ? Ja.getX(La) : La).applyMatrix4(Ha.matrixWorld); Da.push(Fa.x, Fa.y, Fa.z); } }); return Da; }
function fa(Ca, Da, Ea) { if (!G.corrimaos) return []; var Fa = new F.Box3(), Ga; Da.forEach(function (Ha) { Fa.expandByPoint(new F.Vector3(Ha.x, Ha.y, Ha.z)); }); Fa.min.x -= 0.8; Fa.min.z -= 0.8; Fa.max.x += 0.8; Fa.max.z += 0.8; Fa.max.y += 1.2; Ga = Ca.malhas && Ca.malhas.length ? ea(Ca.malhas, []) : []; return b.corrimao(ea(G.corrimaos(), Ga, Fa), Da, Ea); }
function ga(Ca) {
var Da = []; if (Ca.length < 2 || !G.escadas) return Da; G.escadas().forEach(function (Ea) {
var Fa = ea(Ea.malhas, []);
for (var Ga = 0; Ga < Ca.length; Ga++) for (var Ha = Ga + 1; Ha < Ca.length; Ha++) { var Ia = b.acha(Fa, Ca[Ga].y, Ca[Ha].y); if (Ia) { Ia.malhas = Ea.malhas; Da.push(Ia); return; } }
}); return Da;
}
var ha = {}, ia = [];
function ja(Ca, Da) { for (var Ea = 0; Ea < ia.length; Ea++) { var Fa = ia[Ea]; if (Math.abs(Fa.y0 - Ca) < 0.05 && Math.abs(Fa.y1 - Da) < 0.05) return { s: Fa, sobe: true }; if (Math.abs(Fa.y1 - Ca) < 0.05 && Math.abs(Fa.y0 - Da) < 0.05) return { s: Fa, sobe: false }; } return null; }
function ka(Ca) {
var Da = Ca.toFixed(2); if (ha[Da] !== undefined) return ha[Da]; var Ea = null, Fa; for (Fa = 0; Fa < ia.length && !Ea; Fa++) Ea = Math.abs(ia[Fa].y1 - Ca) < 0.05 ? ia[Fa].ate : Math.abs(ia[Fa].y0 - Ca) < 0.05 ? ia[Fa].de : null; if (!Ea) return null;
var Ga = oa(Ca, { x: Ea[0], z: Ea[1], g: 0 }); if (Ga) { Ga.casa.ab = I.casa.ab; Ga.piso = Ca; } return (ha[Da] = Ga);
}
function la(Ca, Da) {
var Ea = ja(Ca, Da), Fa = Ea && ka(Da); if (!Fa) return null; var Ga = Ea.s, Ha = Ga.pontos; if (Ea.sobe) return { de: Ga.de, marcas: Ha, fim: Ga.ate, cor: fa(Ga, Ha, Ga.ate), env: Fa, nome: ma(Da) };
var Ia = Ha.slice(0, -1).reverse(), Ja = [Ga.de[0] - Ha[0].x, Ga.de[1] - Ha[0].z]; Ia.push({ x: Ga.de[0], z: Ga.de[1], y: Da }); return { de: Ga.ate, marcas: Ia, fim: [Ga.de[0] + Ja[0] * 0.5, Ga.de[1] + Ja[1] * 0.5], cor: fa(Ga, Ia, [Ga.de[0] + Ja[0] * 0.5, Ga.de[1] + Ja[1] * 0.5]), env: Fa, nome: ma(Da) };
}
function ma(Ca) { for (var Da = 0; Da < I.pisos.length; Da++) if (Math.abs(I.pisos[Da].y - Ca) < 0.05) return I.pisos[Da].nome; return ""; }
function na(Ca) { I.casa = Ca.casa; I.gradeCam = Ca.gradeCam; I.ifc = Ca.ifc; I.lugares = Ca.lugares; I.assentos = Ca.assentos; I.acoes = Ca.acoes; I.piscina = Ca.piscina; I.al = Ca.al; I.temas = Ca.temas; I.piso = N = Ca.piso; if (H && H.refazListas) H.refazListas(); }
function oa(Ca, Da) {
var Ea = O = { t0: performance.now() }, Fa = U(Ca); Ea.le = performance.now(); if (!Fa) return null; var Ga = G.comodos(Ca), Ha = Da || s(Fa.g, Ga, Fa.portas); if (!Ha) return null; var Ia = r(Fa.g, Ha.x, Ha.z); if (!Ia) return null; Ha.x = Ia.de[0]; Ha.z = Ia.de[1]; Ea.grade = performance.now();
var Ja = A(W(Ca).map(function (Na) { return Na.filter(function (Oa) { return y(Fa.g, Oa, Ia); })[0]; }).filter(Boolean), Ga); Ja.sort(function (Na, Oa) { return B(Na) - B(Oa); }); Ea.assentos = performance.now(); var Ka = v(Fa.g, Ga, Ha, Ia); if (!Ka.length) Ka = u(Fa.g, Ia); Ea.lugares = performance.now(); var La = []; try { La = $(Ca, Fa, Ia, Ga); } catch (Na) { if (a.console) console.warn("BimPessoaAmb ações", Na); } var Ma = null; (G.piscinas ? G.piscinas() : []).forEach(function (Na) { Ma = Ma || c.piscina(Na, Fa.g, Ia, Ca); }); Ea.acoes = performance.now();
return { casa: new d.Casa(Fa.g, Fa.portas), gradeCam: Fa.gc, ifc: Fa.ifc, inicio: Ha, lugares: Ka, assentos: Ja, acoes: La, piscina: Ma, al: Ia, temas: wa(Ca, Ga, Ja) };
}
function pa(Ca, Da) { if (Y[Ca]) return ca(Y[Ca], Da); if (X[Ca]) { var Ea = X[Ca], Fa = n(Da); if (Ea.t !== Fa && (Ea.t >= 0 || Fa > 0)) { Ea.t = Fa; G.abrAplicar(Ea); } return; } G.indices().forEach(function (Ga) { if (!Ga.ix.edit) return; Object.keys(Ga.ix.portas).forEach(function (Ha) { var Ia = Ga.ix.portas[Ha]; if (Ia.id !== Ca) return; if (L[Ha] === undefined) L[Ha] = Ia.alvo; var Ja = n(Da); if (Ia.t === Ja) return; Ia.t = Ia.alvo = Ja; G.abrAplicar(Ia); }); }); }
function qa() { Object.keys(X).forEach(function (Ca) { var Da = X[Ca]; if (Da.t > 0) { Da.t = Da.repouso; G.abrAplicar(Da); } }); X = {}; da(); G.indices().forEach(function (Ca) { Object.keys(Ca.ix.portas).forEach(function (Da) { var Ea = Ca.ix.portas[Da]; if (Ca.ix.edit && L[Da] !== undefined && Ea.t !== L[Da]) { Ea.t = Ea.alvo = L[Da]; G.abrAplicar(Ea); } }); }); L = {}; if (I) I.ifc.forEach(function (Ca) { if (Ca.on) G.abrirIfc(Ca.uid, false); }); }
function ra() { var Ca = H.ps && H.ps.ult; if (!Ca) return; I.ifc.forEach(function (Da) { var Ea = m(Da.x - Ca.raiz[0], Da.z - Ca.raiz[2]), Fa = Da.on ? Ea < 1.7 + Da.larg / 2 : Ea < 1.0 + Da.larg / 2; if (Fa !== Da.on) { Da.on = Fa; G.abrirIfc(Da.uid, Fa); } }); }
function sa() { var Ca = document.createElement("canvas"), Da, Ea; Ca.width = Ca.height = 64; Da = Ca.getContext("2d"); Ea = Da.createRadialGradient(32, 32, 2, 32, 32, 31); Ea.addColorStop(0, "rgba(0,0,0,.4)"); Ea.addColorStop(1, "rgba(0,0,0,0)"); Da.fillStyle = Ea; Da.fillRect(0, 0, 64, 64); var Fa = new F.Mesh(new F.PlaneGeometry(0.95, 0.95), new F.MeshBasicMaterial({ map: new F.CanvasTexture(Ca), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); Fa.rotation.x = -Math.PI / 2; Fa.raycast = function () {}; Fa.name = "pessoa-sombra"; return Fa; }
function ta(Ca, Da) {
var Ea = a.BimPessoaTwin, Fa = a.BimTwinmotion; return import("three/examples/jsm/exporters/GLTFExporter.js").then(function (Ga) {
var Ha = Ga.GLTFExporter, Ia = null, Ja; if (Fa && G.folhas) { Ja = Fa.indicePortas(F, G.folhas()); if (Ja.total) Ia = Ea.portas(F, Fa.montarCena(F, E.scene, null, null, { normal: true, rugosidade: true }, { de: Ja.de, modo: "so" }).cena, Da); }
return Ea.glb(Ha, Ea.pessoa(F, Ca, Da)).then(function (Ka) { return (Ia && Ia.folhas ? Ea.glb(Ha, Ia) : Promise.resolve(null)).then(function (La) { return { pessoa: Ka, portas: La, folhas: Ia ? Ia.folhas : 0, lisas: !!(Ia && Ia.folhas && Ia.lisas), dur: Da.dur }; }); });
});
}
function ua() { K = document.createElement("div"); K.className = "bpes-tela"; K.style.cssText = "position:absolute;inset:0;z-index:29;touch-action:none;cursor:pointer"; G.caixa().appendChild(K); }
function va() {
var Ca = G.versao(); if (Ca === J) return; J = Ca; da(); X = {}; ha = {}; ia = ga(I.pisos); var Da = oa(N, { x: I.inicio.x, z: I.inicio.z, g: 0 }) || oa(N); if (!Da) return; Da.piso = N; ha[N.toFixed(2)] = Da; var Ea = I.casa.ab; ["casa", "gradeCam", "ifc", "lugares", "assentos", "acoes", "piscina", "al", "temas"].forEach(function (Fa) { I[Fa] = Da[Fa]; }); I.casa.ab = Ea; if (H.refazListas) H.refazListas();
}
function wa(Ca, Da, Ea) {
var Fa = [], Ga = S(), Ha = {}; if (Ga) (Ga.elementos || []).forEach(function (Ia) { Ha[Ia.id] = Ia.nome; }); G.familias().forEach(function (Ia) { if (Math.abs((Ia.y || 0) - Ca) > 0.5) return; var Ja = (Ha[Ia.id] || "") + " " + Ia.famId, Ka = /sof|cama\b|ilha|jantar/i.test(Ja) ? 1.6 : /mesa|poltrona|bancada|guarda.?roupa|rack|arm[aá]rio|geladeira|cozinha|estante|banheira/i.test(Ja) ? 1 : /cadeira|vaso|planta|tapete|lumin|bacia|janela/i.test(Ja) ? 0.5 : 0; if (Ka) Fa.push({ x: Ia.x, z: Ia.z, p: Ka }); });
if (Ga) (Ga.partes || []).forEach(function (Ia) { if (Ia.categoria === "janela" || (Ia.categoria === "porta" && /correr/i.test(Ia.famId || ""))) Fa.push({ x: Ia.inst.x, z: Ia.inst.z, p: 0.5 }); }); void Da; void Ea; return Fa;
}
function xa() {
var Ca = a.BimRender, Da = null, Ea = null, Fa = [0, 0, 0], Ga = { rapida: G.fotoRapida, aviso: "preparando o render; a primeira foto leva de 1 a 2 minutos" };
if (!G.fotoRapida) return null; if (!Ca || !a.RenderMat) return Ga;
function Ha(Ja) {
return a.RenderMat.carregar().then(function () { return Ca._carregarMotor(); }).then(function (Ka) {
var La = Ka.suportado(); if (!La.ok) { Ga.render = Ga.aquece = null; Ga.semRender = "imagem do 3D (o render não roda neste aparelho)"; throw new Error(Ga.semRender); }
var Ma = H && H.abAgora || {}, Na = G.versao() + "|" + Object.keys(Ma).filter(function (Qa) { return Ma[Qa] > 0.02; }).sort().join(), Oa, Pa; if (Da && Ea === Na) return; Oa = Ca.extrair(); Pa = Ca.ambiente(); if (!Oa || !Oa.grupos.length) throw new Error("não há o que renderizar"); Ca._amb = Ca._amb || Pa;
if (!Da) Da = new Ka.MotorRender(Ja); Fa = Oa.origem; Ea = Na; return Da.preparar(Ca._cenaDe(Oa, Pa));
});
}
function Ia(Ja, Ka, La) {
var Ma = Ca.plano(), Na = new F.Quaternion().setFromEuler(new F.Euler(Ja.p * e, Math.PI + Ja.g * e, 0, "YXZ")), Oa = Ca._aparelho && Ca._aparelho().fraco, Pa = Ga.tam || (Oa ? [800, 600] : [Ka, La]);
Ma.camera = { tipo: "perspectiva", fov: Ja.fov, near: 0.03, far: 5000, pos: [Ja.x - Fa[0], Ja.y - Fa[1], Ja.z - Fa[2]], quat: [Na.x, Na.y, Na.z, Na.w] }; Ma.w = Pa[0]; Ma.h = Pa[1]; Ma.ev = null; Ma.comp = Ma.comp || 0; Ma.denoise = true; Ma.amostras = Math.max(Ga.amostras || (Oa ? 160 : 400), 1); return Ma;
}
Ga.aquece = function (Ja) { return Ha(document.createElement("canvas")).then(function () { if (!Da.ativo) Da.aquecer(Ia(Ja, 64, 48)); }); };
Ga.render = function (Ja, Ka, La, Ma, Na) {
return Ha(Ka).then(function () {
if (Da.canvas !== Ka) Na({ amostras: 0, alvo: 1, canvas: Da.canvas });
var Oa = 0; Da.iniciar(Ia(Ja, La, Ma), function (Pa) {
if (Pa.amostras >= (Oa ? Oa * 4 : 4) || (Pa.pronto && Oa < Pa.amostras)) { Oa = Pa.amostras; try { var Qa = Da.luz(), Ra = a.BimPessoaFoto, Sa; if (Pa.pronto) { Ra.limpa(Qa.px, Qa.w, Qa.h); try { Qa.px = Da.suavizar(Qa.px, Qa.w, Qa.h); Da.denoise = false; } catch (Ta) { if (a.console) console.warn("foto: sem o filtro de granulação", Ta); } Ra.arremata(Qa.px, Qa.w, Qa.h); Ra.neutraliza(Qa.px, Qa.w, Qa.h); Ra.equilibra(Qa.px, Qa.w, Qa.h, 0.68); }
Sa = Ra.exposicao(Qa.px, Qa.w, Qa.h); if (Sa !== null) Da.definirExposicao(Sa - 1.9); if (Pa.pronto) Da.trocarLuz(Qa.px, Qa.w, Qa.h); } catch (Ta) { if (a.console) console.warn("foto: luz medida pelo motor", Ta); } }
Na({ amostras: Pa.amostras, alvo: Pa.alvo, pronto: Pa.pronto, canvas: Da.canvas, imagem: function () { return Da.imagem("image/jpeg"); } }); }); return { para: Ga.solta };
});
};
Ga.solta = function () { if (Da) { Da.parar(); Da.descartar(); Da = null; } }; return Ga;
}
var ya = null; function za(Ca, Da) { var Ea = H.ps.noBanho(H.t), Fa = I.piscina; if (!Ea || !Fa || Da.raiz[1] > Fa.agua.y) { if (ya) ya.grupo.visible = false; return; } if (!ya) { ya = a.BimPessoa3D.ondas(F); E.scene.add(ya.grupo); } ya.grupo.visible = true; ya.anda(Ca, Da.raiz[0], Fa.agua.y + 0.006, Da.raiz[2], Da.a); }
function Aa(Ca) {
var Da = G.impede(); if (Da) { G.hint(Da); return false; } if (H) Ba(true); G.prepara(); var Ea = T(), Fa = null;
if (Ca === undefined) Fa = q(Ea, G.camera.position.y, Ea.some(function (Ha) { var Ia = G.camera.position.y - Ha.y; return Ia > 0.5 && Ia < 2.6; })); else Ea.forEach(function (Ha) { if (Math.abs(Ha.y - Ca) < 0.05) Fa = Ha; }); if (!Fa) Fa = { y: Ca || 0, nome: "Piso" };
G.hint("Lendo paredes, portas e móveis do pavimento…"); var Ga = ++M; G.aoMudar(true);
setTimeout(function () {
if (Ga !== M || !G.vivo()) return; var Ha = null; ha = {}; X = {}; da(); try { Ha = oa(Fa.y); ia = ga(Ea); } catch (Ia) { if (a.console) console.warn("BimPessoaAmb", Ia); }
if (!Ha) { G.aoMudar(false); G.hint("Não achei piso livre para a pessoa andar em " + Fa.nome + ". Confira se o piso está no modelo e visível, ou escolha outro pavimento."); return; }
Ha.piso = N = Fa.y; ha[Fa.y.toFixed(2)] = Ha; J = G.versao(); ua(); P = sa(); E.scene.add(P);
I = { THREE: F, cena: E.scene, camera: G.camera, controles: G.orbit, caixa: G.caixa(), tela: K, base: G.base, casa: Ha.casa, gradeCam: Ha.gradeCam, ifc: Ha.ifc, lugares: Ha.lugares, assentos: Ha.assentos, acoes: Ha.acoes, piscina: Ha.piscina, al: Ha.al, temas: Ha.temas, foto: xa(), passeio: G.folhas && a.BimPessoaTwin ? ta : null, inicio: Ha.inicio, piso: Fa.y, teto: 2.4, abre: pa, antes: va, sai: function () { Ba(); },
pisos: Ea, trocaPiso: function (Ia) { Aa(Ia.y); }, pelaEscada: function (Ia) { return la(N, Ia); }, ligado: function (Ia) { return !!ja(N, Ia); }, poeEnv: na, outro: ka, aoCamera: function (Ia) { K.style.pointerEvents = Ia === "livre" ? "none" : ""; }, aponta: function (Ia) { var Ja = G.toca(Ia); return Ja ? Ja.point : null; }, pronto: function () { G.hint(""); } };
G.indices().forEach(function (Ia) { if (Ia.ix.edit) Object.keys(Ia.ix.portas).forEach(function (Ja) { var Ka = Ia.ix.portas[Ja]; if (Ka.t > 0.05) Ha.casa.ab[Ka.id] = Ka.t; }); });
H = a.BimPessoaUI.monta(I);
}, 30);
return true;
}
function Ba(Ca) {
M++; var Da = !!H; if (H) { qa(); H.fim(); H = null; if (I.foto && I.foto.solta) I.foto.solta(); } if (K && K.parentNode) K.parentNode.removeChild(K); K = null; if (ya) { E.scene.remove(ya.grupo); ya.solta(); ya = null; } if (P) { E.scene.remove(P); P.material.map.dispose(); P.material.dispose(); P.geometry.dispose(); P = null; } I = null; if (!Ca) { G.aoMudar(false); } return Da;
}
return {
ligado: function () { return !!H; }, ligar: function (Ca) { if (Ca === undefined) Ca = !H; if (Ca) return Aa(); Ba(); return false; }, diretor: function () { return H; }, ambiente: function () { return I; }, tempos: function () { return O; },
tick: function (Ca) { if (!H) return; if (!G.ativo()) { Ba(); return; } H.passo(Math.min(0.05, Ca)); ra(); Object.keys(Y).forEach(function (Ea) { if (Y[Ea].m) Y[Ea].m.anda(Ca); }); var Da = H.ps && H.ps.ult; if (Da) { P.position.set(Da.raiz[0], Da.base + 0.012, Da.raiz[2]); P.visible = !Da.esc && !H.ps.noBanho(H.t); za(Ca, Da); } if (H.cam !== "livre" && G.orbit.enabled) G.orbit.enabled = false; E._marcarAtividade(); },
aj: G, mudarTela: function () { if (H) Ba(); }, dispor: function () { Ba(); }
};
}
var D = { instalar: C, tDe: n, dentro: o, pisoInicial: q, alcance: r, inicio: s, lugares: v, soltos: u, ponto: t, assento: w, encosto: x, senta: function (E) { return f.test(E) && !g.test(E); }, chega: y, nomeia: A, curto: z };
a.BimPessoaAmb = D; if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
