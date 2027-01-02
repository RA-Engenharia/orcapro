/*RA:f53dcd4acaf62c55e2c4d039c63cff85:1640f58204fc1bac2b915d778ba84dc8*/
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
function S() { return E.modelos.filter(function (Fa) { return Fa.editor; })[0] || null; }
function T() {
var Fa = [], Ga = S(); function Ha(Ia, Ja) { if (!isFinite(Ia)) return; for (var Ka = 0; Ka < Fa.length; Ka++) if (Math.abs(Fa[Ka].y - Ia) < 0.35) return; Fa.push({ y: Ia, nome: Ja }); }
G.niveis().forEach(function (Ia) { Ha(Ia.y, Ia.nome); }); if (Ga) (Ga.partes || []).forEach(function (Ia) { if (Ia.categoria === "porta") Ha(Ia.inst.y || 0, "Nível " + (Ia.inst.y || 0).toFixed(2).replace(".", ",")); });
return Fa.sort(function (Ia, Ja) { return Ia.y - Ja.y; });
}
function U(Fa) {
var Ga = S(), Ha = {}, Ia = {}, Ja = {}, Ka = {}, La = [], Ma = null, Na = [], Oa = new F.Box3(), Pa = new F.Matrix4(), Qa = new F.Matrix4();
if (Ga) (Ga.partes || []).forEach(function ($a) { Ia[$a.id] = $a; });
G.indices().forEach(function ($a) { Object.keys($a.ix.portas).forEach(function (ab) {
var bb = $a.ix.portas[ab], cb = !!$a.ix.edit, db = cb ? Ia[bb.id] && Ia[bb.id].categoria === "porta" : /porta/i.test(bb.categoria || "") || G.ehPorta($a.mo, bb.id); if (!db || !bb.moveis) return;
bb.folhas.forEach(function (fb) { fb.malhas.forEach(function (gb) { Ha[gb.uuid] = 1; if (cb) { var hb = Ra(gb), ib = Ja[bb.id] || (Ja[bb.id] = new F.Box3()); ib.union(hb); if (hb.max.y - hb.min.y < 0.5) Ka[bb.id] = hb; } }); });
if (!cb) { var eb = new F.Box3(); bb.folhas.forEach(function (fb) { fb.malhas.forEach(function (gb) { eb.expandByObject(gb); }); }); if (!eb.isEmpty() && Math.abs(eb.min.y - Fa) < 0.4) La.push({ uid: $a.mo.mid + ":" + bb.id, x: (eb.min.x + eb.max.x) / 2, z: (eb.min.z + eb.max.z) / 2, larg: Math.max(eb.max.x - eb.min.x, eb.max.z - eb.min.z), on: false }); }
}); });
function Ra($a) { $a.geometry.boundingBox || $a.geometry.computeBoundingBox(); Pa.copy($a.userData._matFechada || $a.matrix); if ($a.parent) Pa.premultiply($a.parent.matrixWorld); return $a.geometry.boundingBox.clone().applyMatrix4(Pa); }
G.raiz.updateMatrixWorld(true);
G.raiz.traverse(function ($a) {
if (!$a.isMesh || Ha[$a.uuid] || !$a.geometry || !$a.geometry.attributes.position || !G.visivel($a)) return; var ab = [].concat($a.material)[0]; if (ab && ab.visible === false && !$a.userData._alvOculta) return;
if ($a.isInstancedMesh) { Na.push($a); return; } $a.geometry.boundingBox || $a.geometry.computeBoundingBox(); Oa.copy($a.geometry.boundingBox).applyMatrix4($a.matrixWorld); if (Oa.isEmpty() || Oa.max.y < Fa - 0.1 || Oa.min.y > Fa + 2.3) return; Na.push($a);
if (!/SITE|TERR|GEOGRAPHIC/i.test($a.userData.tipo || "") && Oa.max.x - Oa.min.x < l && Oa.max.z - Oa.min.z < l) { if (!Ma) Ma = Oa.clone(); else Ma.union(Oa); }
});
if (!Ma) return null; var Sa = Ma.getCenter(new F.Vector3()), Ta = G.orbit.target; if (Ma.max.x - Ma.min.x > l) Sa.x = Ta.x; if (Ma.max.z - Ma.min.z > l) Sa.z = Ta.z;
var Ua = Math.min(l, Ma.max.x - Ma.min.x) / 2 + 1, Va = Math.min(l, Ma.max.z - Ma.min.z) / 2 + 1, Wa = { x0: Sa.x - Ua, z0: Sa.z - Va, x1: Sa.x + Ua, z1: Sa.z + Va }, Xa = new d.Grade(Wa, Fa), Ya = new d.Grade(Wa, Fa, 1.35, 2.2);
Na.forEach(function ($a) { var ab = $a.isInstancedMesh ? $a.count : 1; for (var bb = 0; bb < ab; bb++) { Pa.copy($a.matrixWorld); if ($a.isInstancedMesh) { $a.getMatrixAt(bb, Qa); Pa.multiply(Qa); } V($a.geometry, Pa, Fa, Xa, Ya); } });
Xa.fecha(); var Za = []; if (Ga) (Ga.partes || []).forEach(function ($a) { if ($a.categoria !== "porta" || Math.abs(($a.inst.y || 0) - Fa) > 0.3 || !Ja[$a.id] || !$a.partes.length) return; Za.push(d.portaDe($a, _a(Ja[$a.id]), Ka[$a.id] ? _a(Ka[$a.id]) : null, a.PartesMoveis)); });
function _a($a) { return [$a.min.x, $a.min.y, $a.min.z, $a.max.x, $a.max.y, $a.max.z]; }
return { g: Xa, gc: Ya, portas: Za, ifc: La };
}
function V(Fa, Ga, Ha, Ia, Ja) {
var Ka = Fa.attributes.position, La = Fa.index, Ma = La ? La.count : Ka.count, Na = Ga.elements, Oa = [], Pa = Ha - 0.1, Qa = Ha + 2.25, Ra, Sa;
for (Ra = 0; Ra + 2 < Ma; Ra += 3) {
var Ta = 1e9, Ua = -1e9; for (Sa = 0; Sa < 3; Sa++) { var Va = La ? La.getX(Ra + Sa) : Ra + Sa, Wa = Ka.getX(Va), Xa = Ka.getY(Va), Ya = Ka.getZ(Va), Za = Na[1] * Wa + Na[5] * Xa + Na[9] * Ya + Na[13]; Oa[Sa * 3] = Na[0] * Wa + Na[4] * Xa + Na[8] * Ya + Na[12]; Oa[Sa * 3 + 1] = Za; Oa[Sa * 3 + 2] = Na[2] * Wa + Na[6] * Xa + Na[10] * Ya + Na[14]; if (Za < Ta) Ta = Za; if (Za > Ua) Ua = Za; }
if (Ua < Pa || Ta > Qa) continue; Ia.tri(Oa[0], Oa[1], Oa[2], Oa[3], Oa[4], Oa[5], Oa[6], Oa[7], Oa[8]); Ja.tri(Oa[0], Oa[1], Oa[2], Oa[3], Oa[4], Oa[5], Oa[6], Oa[7], Oa[8]);
}
}
function W(Fa) {
var Ga = S(), Ha = [], Ia = {}; if (!Ga) return Ha; var Ja = {}; (Ga.elementos || []).forEach(function (Ka) { Ja[Ka.id] = Ka.nome; }); Ga.grupo.children.forEach(function (Ka) { if (Ka.isMesh && Ka.userData.famSolido && Ka.userData.expressID != null) (Ia[Ka.userData.expressID] = Ia[Ka.userData.expressID] || []).push(Ka); });
G.familias().forEach(function (Ka) {
if (Math.abs((Ka.y || 0) - Fa) > 0.3 || !Ia[Ka.id]) return; var La = Ka.famId + " " + (Ja[Ka.id] || ""); if (!f.test(La) || g.test(La)) return; var Ma = Ia[Ka.id], Na = h.test(La) && !/sof[aá]/i.test(La), Oa = Ja[Ka.id] || Ka.famId;
function Pa(Va) { var Wa = Math.sin(Va), Xa = Math.cos(Va), Ya = [1e9, 1e9, -1e9, -1e9]; Ma.forEach(function (Za) { var _a = Za.geometry.attributes.position, $a = Q[0]; for (var ab = 0; ab < _a.count; ab += _a.count > 4000 ? 3 : 1) { $a.fromBufferAttribute(_a, ab).applyMatrix4(Za.matrixWorld); var bb = $a.x - Ka.x, cb = $a.z - Ka.z, db = bb * Xa - cb * Wa, eb = bb * Wa + cb * Xa; Ya[0] = Math.min(Ya[0], db); Ya[2] = Math.max(Ya[2], db); Ya[1] = Math.min(Ya[1], eb); Ya[3] = Math.max(Ya[3], eb); } }); return Ya; }
function Qa(Va, Wa) { var Xa = Math.sin(Va), Ya = Math.cos(Va); return function (Za, _a) { R.set(Q[1].set(Ka.x + Ya * Za + Xa * _a, Fa + Wa, Ka.z - Xa * Za + Ya * _a), Q[2].set(0, -1, 0)); R.far = Wa - 0.1; var $a = R.intersectObjects(Ma, false)[0]; return $a ? $a.point.y - Fa : null; }; }
var Ra = Ka.rotY || 0, Sa = Pa(Ra); if (Math.max(Sa[2] - Sa[0], Sa[3] - Sa[1]) > 6) return; var Ta = x(Sa, Qa(Ra, 1.9)) || 0;
var Ua = (Na ? [0, Math.PI / 2, -Math.PI / 2] : [0]).map(function (Va) { var Wa = Ra + Ta + Va; return w({ nome: Oa, x: Ka.x, z: Ka.z, rotY: Wa, cama: Na }, Pa(Wa), Qa(Wa, Na ? 1 : 0.66)); }).filter(Boolean); Ua.forEach(function (Va) { Va.cama = Na; }); if (Ua.length) Ha.push(Ua);
}); return Ha;
}
var X = {}, Y = {};
function Z(Fa, Ga, Ha, Ia) {
var Ja = Ga + " " + Ha; if (/cortina|persiana/i.test(Ja)) return /persiana/i.test(Ja) ? "persiana" : "cortina"; if (Fa === "janela") return "janela"; if (/geladeira|refriger/i.test(Ja)) return "geladeira"; if (/torre/i.test(Ja)) return "torre do forno"; if (/guarda.?roupa|closet|roupeiro/i.test(Ja)) return "guarda-roupa"; if (/box/i.test(Ja)) return "box"; if (/banho|lavat/i.test(Ja)) return Ia === "gaveta" ? "gaveta do banheiro" : "gabinete"; return Ia === "gaveta" ? "gaveta" : "armário";
}
function _(Fa) { return function (Ga, Ha, Ia, Ja) { var Ka = m(Ia - Ga, Ja - Ha) - 0.1, La, Ma; for (La = 0.05; La < Ka; La += 0.05) { Ma = Fa.i(Ga + (Ia - Ga) * La / (Ka + 0.1), Ha + (Ja - Ha) * La / (Ka + 0.1)); if (Ma >= 0 && Fa.obs[Ma]) return true; } return false; }; }
function $(Fa, Ga, Ha, Ia) {
var Ja = S(), Ka = [], La = {}, Ma = {}, Na = {}, Oa = {}; if (!Ja) return Ka; (Ja.partes || []).forEach(function (Ua) { La[Ua.id] = Ua; }); (Ja.elementos || []).forEach(function (Ua) { Ma[Ua.id] = Ua.nome; });
function Pa(Ua) { var Va = p(Ia, Ua.x, Ua.z); Ua.nome += Va ? ", " + Va.nome : ""; return Ua; }
G.indices().forEach(function (Ua) { if (!Ua.ix.edit) return; Object.keys(Ua.ix.portas).forEach(function (Va) {
var Wa = Ua.ix.portas[Va], Xa = La[Wa.id], Ya = null; if (!Xa || Xa.categoria === "porta") return;
Wa.folhas.forEach(function (_a, $a) {
if (!_a.folha.poseFn || !_a.malhas.length || _a.folha.movimento === "fixa") return; var ab = new F.Box3(), bb = null; _a.malhas.forEach(function (Bb) { var Cb = ba(Bb); ab.union(Cb); var Db = Cb.getSize(Q[0]); if (Math.max(Db.x, Db.y, Db.z) < 0.9 && Math.min(Db.x, Db.z) < 0.09 && Math.max(Db.x, Db.z) < 0.5 && Db.x * Db.y * Db.z < 0.002) bb = Cb; });
if (ab.isEmpty() || ab.max.y < Fa + 0.6 || ab.min.y > Fa + 1.7) return; var cb = Xa.inst.rotY || 0, db = [Math.cos(cb), -Math.sin(cb)], eb = [Math.sin(cb), Math.cos(cb)], fb = _a.folha.poseFn(1), gb = _a.folha.poseFn(0), hb = ab.getCenter(new F.Vector3()), ib = ab.getSize(new F.Vector3()), jb = Xa.categoria !== "janela" && !/cortina|persiana/i.test((Xa.famId || "") + (Ma[Wa.id] || ""));
function kb(Bb, Cb) { return [Bb[0] * Cb[0] + Bb[4] * Cb[1] + Bb[8] * Cb[2] + Bb[12], Bb[1] * Cb[0] + Bb[5] * Cb[1] + Bb[9] * Cb[2] + Bb[13], Bb[2] * Cb[0] + Bb[6] * Cb[1] + Bb[10] * Cb[2] + Bb[14]]; }
var lb = Math.abs(db[0]) > 0.7, mb = (lb ? ib.x : ib.z) / 2, nb = [[hb.x - db[0] * mb, hb.y, hb.z - db[1] * mb], [hb.x + db[0] * mb, hb.y, hb.z + db[1] * mb]], ob = nb.map(function (Bb) { var Cb = kb(gb, Bb), Db = kb(fb, Bb); return m(Db[0] - Cb[0], Db[2] - Cb[2]); }), pb = kb(fb, [hb.x, hb.y, hb.z]), qb = kb(gb, [hb.x, hb.y, hb.z]) , rb = pb[0] - qb[0], sb = pb[2] - qb[2], tb = Math.abs(rb * db[0] + sb * db[1]) > Math.abs(rb * eb[0] + sb * eb[1]) && Xa.partes, ub = !tb && Math.abs(ob[0] - ob[1]) < 0.02, vb = Math.max(ab.min.y + 0.12, Math.min(ab.max.y - 0.12, Fa + 1.12)), wb;
if (/cortina/i.test((Xa.famId || "") + (Ma[Wa.id] || ""))) bb = null;
if (bb) { var xb = bb.getCenter(new F.Vector3()); wb = [xb.x, Math.max(bb.min.y + 0.03, Math.min(bb.max.y - 0.03, Fa + 1.15)), xb.z]; } else if (ub) wb = [hb.x + eb[0] * 0.02, Math.min(ab.max.y - 0.02, vb), hb.z + eb[1] * 0.02]; else if (Math.abs(ob[0] - ob[1]) > 0.05) wb = ob[0] > ob[1] ? nb[0].slice() : nb[1].slice(); else wb = rb * db[0] + sb * db[1] > 0 ? nb[0].slice() : nb[1].slice(); if (!bb && !ub) { var yb = (wb[0] - hb.x) * db[0] + (wb[2] - hb.z) * db[1] > 0 ? -1 : 1; wb[0] += db[0] * 0.05 * yb; wb[2] += db[1] * 0.05 * yb; wb[1] = vb; }
var zb = function (Bb) { return _a.folha.poseFn(Bb); }; var Ab = c.folha({ id: Va + "#" + $a, nome: Z(Xa.categoria, Xa.famId || "", Ma[Wa.id] || "", ub ? "gaveta" : "giro"), g: Ga.g, al: Ha, piso: Fa, parede: jb ? _(Ga.gc) : null, lateral: tb && !jb, frente: jb ? eb : null, dentro: jb ? null : function (Bb, Cb) { var Db = p(Ia, Bb, Cb); return !Ia.length || !!(Db && !k.test(Db.nome)); },
pega: function (Bb) { return kb(zb(Bb), wb); }, varre: function (Bb) { var Cb = zb(Bb), Db = kb(Cb, nb[0]), Eb = kb(Cb, nb[1]); return [Db[0], Db[2], Eb[0], Eb[2]]; }, caixa: [ab.min.x, ab.min.y, ab.min.z, ab.max.x, ab.max.y, ab.max.z] });
if (Ab && (Wa.t || 0) > Ab.ate + 0.05) Ab = null;
if (Ab && Ab.inc <= 30 && /cortina/i.test((Xa.famId || "") + (Ma[Wa.id] || "")) ) (Oa[Wa.id] = Oa[Wa.id] || []).push({ a: Ab, ini: Wa.t || 0, f: _a, rep: Wa.repouso || 0, pt: Wa.parte });
if (Ab && Ab.inc <= 30 && (!Ya || Ab.inc < Ya.a.inc - 4)) Ya = { a: Ab, f: _a };
});
if (Ya) { if (Wa.t > 0.05 && !Oa[Wa.id]) return; Ya.a.ini = Wa.t || 0; Ya.peca = Wa.id; Ya.pt = Wa.parte; Ya.rep = Wa.repouso || 0; var Za = Na[Wa.id]; if (!Za || Ya.a.inc < Za.a.inc) Na[Wa.id] = Ya; }
}); });
Object.keys(Na).forEach(function (Ua) { var Va = Na[Ua]; X[Va.a.id] = { t: -1, repouso: Va.rep, folhas: [Va.f], id: Ua, parte: Va.pt }; Ka.push(Pa(Va.a)); Va.a.par = (Oa[Ua] || []).filter(function (Wa) { return Wa.a !== Va.a; }).map(function (Wa) { Wa.a.ini = Wa.ini; X[Wa.a.id] = { t: -1, repouso: Wa.rep, folhas: [Wa.f], id: Ua, parte: Wa.pt }; return Wa.a; }); });
aa(Fa, Ga, Ha).forEach(function (Ua) { Ka.push(Pa(Ua)); });
var Qa = {}, Ra = {}; Ka.forEach(function (Ua) { Qa[Ua.nome] = (Qa[Ua.nome] || 0) + 1; }); Ka.forEach(function (Ua) { var Va = Ua.nome; if (Qa[Va] > 1) { Ra[Va] = (Ra[Va] || 0) + 1; Ua.nome = Va + " " + Ra[Va]; } });
var Sa = { janela: 0, cortina: 1, torneira: 2, geladeira: 3 }; function Ta(Ua) { var Va = Sa[Ua.nome.split(",")[0].split(" ")[0]]; return Va === undefined ? 9 : Va; } return Ka.sort(function (Ua, Va) { return Ta(Ua) - Ta(Va); });
}
function aa(Fa, Ga, Ha) {
var Ia = S(), Ja = [], Ka = {}, La = {}; (Ia.elementos || []).forEach(function (Ma) { La[Ma.id] = Ma.nome; }); Ia.grupo.children.forEach(function (Ma) { if (Ma.isMesh && Ma.userData.expressID != null && Ma.geometry.attributes.position) (Ka[Ma.userData.expressID] = Ka[Ma.userData.expressID] || []).push(Ma); });
G.familias().forEach(function (Ma) {
if (!Ka[Ma.id] || Math.abs((Ma.y || 0) - Fa) > 1.3 || !/cuba|pia|lavat|tanque|torneira|misturador/i.test((La[Ma.id] || "") + " " + Ma.famId)) return; var Na = Ma.rotY || 0, Oa = Math.sin(Na), Pa = Math.cos(Na);
Ka[Ma.id].forEach(function (Qa, Ra) {
var Sa = ba(Qa), Ta, Ua, Va, Wa = Q[0], Xa; if (Sa.max.y < Fa + 0.85 || Sa.max.y - Sa.min.y > 0.6 || Sa.max.x - Sa.min.x > 0.36 || Sa.max.z - Sa.min.z > 0.36) return; Ta = Qa.geometry.attributes.position; Ua = []; for (Va = 0; Va < Ta.count; Va++) { Wa.fromBufferAttribute(Ta, Va).applyMatrix4(Qa.matrixWorld); var Ya = Wa.x - Ma.x, Za = Wa.z - Ma.z; Ua.push([Ya * Pa - Za * Oa, Wa.y - Fa, Ya * Oa + Za * Pa]); }
Xa = c.leTorneira(Ua); if (!Xa) return; function _a(cb) { return [Ma.x + Pa * cb[0] + Oa * cb[2], cb[1] + Fa, Ma.z - Oa * cb[0] + Pa * cb[2]]; } var $a = _a(Xa.bica); R.set(Q[1].set($a[0], $a[1] - 0.01, $a[2]), Q[2].set(0, -1, 0)); R.far = 1; var ab = R.intersectObjects(Ka[Ma.id], false).filter(function (cb) { return cb.object !== Qa; })[0];
var bb = c.torneira({ id: Ma.id + "~" + Ra, nome: "torneira", g: Ga.g, al: Ha, piso: Fa, parede: _(Ga.gc), frente: [Oa, Pa], alavanca: _a(Xa.alavanca), bica: $a, cai: ab ? ab.point.y : $a[1] - 0.25, caixa: [Sa.min.x, Sa.min.y, Sa.min.z, Sa.max.x, Sa.max.y, Sa.max.z] }); if (bb) { Ja.push(bb); Y[bb.id] = { a: bb, m: null }; }
});
}); return Ja;
}
function ba(Fa) { var Ga = new F.Matrix4(); Fa.geometry.boundingBox || Fa.geometry.computeBoundingBox(); Ga.copy(Fa.userData._matFechada || Fa.matrix); if (Fa.parent) Ga.premultiply(Fa.parent.matrixWorld); return Fa.geometry.boundingBox.clone().applyMatrix4(Ga); }
function ca(Fa, Ga) { if (!Fa.m) { if (Ga <= 0) return; Fa.m = a.BimPessoa3D.agua(F, Fa.a.bica, Fa.a.cai); E.scene.add(Fa.m.grupo); } Fa.m.abre(Ga); }
function da() { Object.keys(Y).forEach(function (Fa) { if (Y[Fa].m) { E.scene.remove(Y[Fa].m.grupo); Y[Fa].m.solta(); } }); Y = {}; }
function ea(Fa, Ga, Ha) { var Ia = new F.Vector3(), Ja = new F.Box3(); Fa.forEach(function (Ka) { if (Ha && !Ja.setFromObject(Ka).intersectsBox(Ha)) return; var La = Ka.geometry.attributes.position, Ma = Ka.geometry.index, Na = Ma ? Ma.count : La.count, Oa; if (Na > 300000) return; for (Oa = 0; Oa < Na; Oa++) { Ia.fromBufferAttribute(La, Ma ? Ma.getX(Oa) : Oa).applyMatrix4(Ka.matrixWorld); Ga.push(Ia.x, Ia.y, Ia.z); } }); return Ga; }
function fa(Fa, Ga, Ha) { if (!G.corrimaos) return []; var Ia = new F.Box3(), Ja; Ga.forEach(function (Ka) { Ia.expandByPoint(new F.Vector3(Ka.x, Ka.y, Ka.z)); }); Ia.min.x -= 0.8; Ia.min.z -= 0.8; Ia.max.x += 0.8; Ia.max.z += 0.8; Ia.max.y += 1.2; Ja = Fa.malhas && Fa.malhas.length ? ea(Fa.malhas, []) : []; return b.corrimao(ea(G.corrimaos(), Ja, Ia), Ga, Ha); }
function ga(Fa) {
var Ga = []; if (Fa.length < 2 || !G.escadas) return Ga; G.escadas().forEach(function (Ha) {
var Ia = ea(Ha.malhas, []);
for (var Ja = 0; Ja < Fa.length; Ja++) for (var Ka = Ja + 1; Ka < Fa.length; Ka++) { var La = b.acha(Ia, Fa[Ja].y, Fa[Ka].y); if (La) { La.malhas = Ha.malhas; Ga.push(La); return; } }
}); return Ga;
}
var ha = {}, ia = [];
function ja(Fa, Ga) { for (var Ha = 0; Ha < ia.length; Ha++) { var Ia = ia[Ha]; if (Math.abs(Ia.y0 - Fa) < 0.05 && Math.abs(Ia.y1 - Ga) < 0.05) return { s: Ia, sobe: true }; if (Math.abs(Ia.y1 - Fa) < 0.05 && Math.abs(Ia.y0 - Ga) < 0.05) return { s: Ia, sobe: false }; } return null; }
function ka(Fa) {
var Ga = Fa.toFixed(2); if (ha[Ga] !== undefined) return ha[Ga]; var Ha = null, Ia; for (Ia = 0; Ia < ia.length && !Ha; Ia++) Ha = Math.abs(ia[Ia].y1 - Fa) < 0.05 ? ia[Ia].ate : Math.abs(ia[Ia].y0 - Fa) < 0.05 ? ia[Ia].de : null; if (!Ha) return null;
var Ja = oa(Fa, { x: Ha[0], z: Ha[1], g: 0 }); if (Ja) { Ja.casa.ab = I.casa.ab; Ja.piso = Fa; } return (ha[Ga] = Ja);
}
function la(Fa, Ga) {
var Ha = ja(Fa, Ga), Ia = Ha && ka(Ga); if (!Ia) return null; var Ja = Ha.s, Ka = Ja.pontos; if (Ha.sobe) return { de: Ja.de, marcas: Ka, fim: Ja.ate, cor: fa(Ja, Ka, Ja.ate), env: Ia, nome: ma(Ga) };
var La = Ka.slice(0, -1).reverse(), Ma = [Ja.de[0] - Ka[0].x, Ja.de[1] - Ka[0].z]; La.push({ x: Ja.de[0], z: Ja.de[1], y: Ga }); return { de: Ja.ate, marcas: La, fim: [Ja.de[0] + Ma[0] * 0.5, Ja.de[1] + Ma[1] * 0.5], cor: fa(Ja, La, [Ja.de[0] + Ma[0] * 0.5, Ja.de[1] + Ma[1] * 0.5]), env: Ia, nome: ma(Ga) };
}
function ma(Fa) { for (var Ga = 0; Ga < I.pisos.length; Ga++) if (Math.abs(I.pisos[Ga].y - Fa) < 0.05) return I.pisos[Ga].nome; return ""; }
function na(Fa) { I.casa = Fa.casa; I.gradeCam = Fa.gradeCam; I.ifc = Fa.ifc; I.lugares = Fa.lugares; I.assentos = Fa.assentos; I.acoes = Fa.acoes; I.piscina = Fa.piscina; I.al = Fa.al; I.temas = Fa.temas; I.piso = N = Fa.piso; if (H && H.refazListas) H.refazListas(); }
function oa(Fa, Ga) {
var Ha = O = { t0: performance.now() }, Ia = U(Fa); Ha.le = performance.now(); if (!Ia) return null; var Ja = G.comodos(Fa), Ka = Ga || s(Ia.g, Ja, Ia.portas); if (!Ka) return null; var La = r(Ia.g, Ka.x, Ka.z); if (!La) return null; Ka.x = La.de[0]; Ka.z = La.de[1]; Ha.grade = performance.now();
var Ma = A(W(Fa).map(function (Qa) { return Qa.filter(function (Ra) { return y(Ia.g, Ra, La); })[0]; }).filter(Boolean), Ja); Ma.sort(function (Qa, Ra) { return B(Qa) - B(Ra); }); Ha.assentos = performance.now(); var Na = v(Ia.g, Ja, Ka, La); if (!Na.length) Na = u(Ia.g, La); Ha.lugares = performance.now(); var Oa = []; try { Oa = $(Fa, Ia, La, Ja); } catch (Qa) { if (a.console) console.warn("BimPessoaAmb ações", Qa); } var Pa = null; (G.piscinas ? G.piscinas() : []).forEach(function (Qa) { Pa = Pa || c.piscina(Qa, Ia.g, La, Fa); }); Ha.acoes = performance.now();
return { casa: new d.Casa(Ia.g, Ia.portas), gradeCam: Ia.gc, ifc: Ia.ifc, inicio: Ka, lugares: Na, assentos: Ma, acoes: Oa, piscina: Pa, al: La, temas: wa(Fa, Ja, Ma) };
}
function pa(Fa, Ga) { if (Y[Fa]) return ca(Y[Fa], Ga); if (X[Fa]) { var Ha = X[Fa], Ia = n(Ga); if (Ha.t !== Ia && (Ha.t >= 0 || Ia > 0)) { Ha.t = Ia; G.abrAplicar(Ha); } return; } G.indices().forEach(function (Ja) { if (!Ja.ix.edit) return; Object.keys(Ja.ix.portas).forEach(function (Ka) { var La = Ja.ix.portas[Ka]; if (La.id !== Fa) return; if (L[Ka] === undefined) L[Ka] = La.alvo; var Ma = n(Ga); if (La.t === Ma) return; La.t = La.alvo = Ma; G.abrAplicar(La); }); }); }
function qa() { Object.keys(X).forEach(function (Fa) { var Ga = X[Fa]; if (Ga.t > 0) { Ga.t = Ga.repouso; G.abrAplicar(Ga); } }); X = {}; da(); G.indices().forEach(function (Fa) { Object.keys(Fa.ix.portas).forEach(function (Ga) { var Ha = Fa.ix.portas[Ga]; if (Fa.ix.edit && L[Ga] !== undefined && Ha.t !== L[Ga]) { Ha.t = Ha.alvo = L[Ga]; G.abrAplicar(Ha); } }); }); L = {}; if (I) I.ifc.forEach(function (Fa) { if (Fa.on) G.abrirIfc(Fa.uid, false); }); }
function ra() { var Fa = H.ps && H.ps.ult; if (!Fa) return; I.ifc.forEach(function (Ga) { var Ha = m(Ga.x - Fa.raiz[0], Ga.z - Fa.raiz[2]), Ia = Ga.on ? Ha < 1.7 + Ga.larg / 2 : Ha < 1.0 + Ga.larg / 2; if (Ia !== Ga.on) { Ga.on = Ia; G.abrirIfc(Ga.uid, Ia); } }); }
function sa() { var Fa = document.createElement("canvas"), Ga, Ha; Fa.width = Fa.height = 64; Ga = Fa.getContext("2d"); Ha = Ga.createRadialGradient(32, 32, 2, 32, 32, 31); Ha.addColorStop(0, "rgba(0,0,0,.4)"); Ha.addColorStop(1, "rgba(0,0,0,0)"); Ga.fillStyle = Ha; Ga.fillRect(0, 0, 64, 64); var Ia = new F.Mesh(new F.PlaneGeometry(0.95, 0.95), new F.MeshBasicMaterial({ map: new F.CanvasTexture(Fa), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); Ia.rotation.x = -Math.PI / 2; Ia.raycast = function () {}; Ia.name = "pessoa-sombra"; return Ia; }
function ta(Fa, Ga) {
var Ha = a.BimPessoaTwin, Ia = a.BimTwinmotion; return import("three/examples/jsm/exporters/GLTFExporter.js").then(function (Ja) {
var Ka = Ja.GLTFExporter, La = null, Ma; if (Ia && G.folhas) { Ma = Ia.indicePortas(F, G.folhas()); if (Ma.total) La = Ha.portas(F, Ia.montarCena(F, E.scene, null, null, { normal: true, rugosidade: true }, { de: Ma.de, modo: "so" }).cena, Ga); }
return Ha.glb(Ka, Ha.pessoa(F, Fa, Ga)).then(function (Na) { return (La && La.folhas ? Ha.glb(Ka, La) : Promise.resolve(null)).then(function (Oa) { return { pessoa: Na, portas: Oa, folhas: La ? La.folhas : 0, lisas: !!(La && La.folhas && La.lisas), dur: Ga.dur }; }); });
});
}
function ua() { K = document.createElement("div"); K.className = "bpes-tela"; K.style.cssText = "position:absolute;inset:0;z-index:29;touch-action:none;cursor:pointer"; G.caixa().appendChild(K); }
function va() {
var Fa = G.versao(); if (Fa === J) return; J = Fa; da(); X = {}; ha = {}; ia = ga(I.pisos); var Ga = oa(N, { x: I.inicio.x, z: I.inicio.z, g: 0 }) || oa(N); if (!Ga) return; Ga.piso = N; ha[N.toFixed(2)] = Ga; var Ha = I.casa.ab; ["casa", "gradeCam", "ifc", "lugares", "assentos", "acoes", "piscina", "al", "temas"].forEach(function (Ia) { I[Ia] = Ga[Ia]; }); I.casa.ab = Ha; if (H.refazListas) H.refazListas();
}
function wa(Fa, Ga, Ha) {
var Ia = [], Ja = S(), Ka = {}; if (Ja) (Ja.elementos || []).forEach(function (La) { Ka[La.id] = La.nome; }); G.familias().forEach(function (La) { if (Math.abs((La.y || 0) - Fa) > 0.5) return; var Ma = (Ka[La.id] || "") + " " + La.famId, Na = /sof|cama\b|ilha|jantar/i.test(Ma) ? 1.6 : /mesa|poltrona|bancada|guarda.?roupa|rack|arm[aá]rio|geladeira|cozinha|estante|banheira/i.test(Ma) ? 1 : /cadeira|vaso|planta|tapete|lumin|bacia|janela/i.test(Ma) ? 0.5 : 0; if (Na) Ia.push({ x: La.x, z: La.z, p: Na }); });
if (Ja) (Ja.partes || []).forEach(function (La) { if (La.categoria === "janela" || (La.categoria === "porta" && /correr/i.test(La.famId || ""))) Ia.push({ x: La.inst.x, z: La.inst.z, p: 0.5 }); }); void Ga; void Ha; return Ia;
}
function xa() {
var Fa = a.BimRender, Ga = null, Ha = null, Ia = [0, 0, 0], Ja = { rapida: G.fotoRapida, aviso: "preparando o render; cada foto leva uns 5 minutos" };
if (!G.fotoRapida) return null; if (!Fa || !a.RenderMat) return Ja;
var Ka = null;
function La(Na, Oa) {
return a.RenderMat.carregar().then(function () { return Fa._carregarMotor(); }).then(function (Pa) {
var Qa = Pa.suportado(); if (!Qa.ok) { Ja.render = Ja.aquece = null; Ja.semRender = "imagem do 3D (o render não roda neste aparelho)"; throw new Error(Ja.semRender); }
var Ra = H && H.abAgora || {}, Sa = G.versao() + "|" + Object.keys(Ra).filter(function (Xa) { return Ra[Xa] > 0.02; }).sort().join(), Ta, Ua; if (Ga && Ha === Sa) return Ka;
if (!Ga) { Ga = new Pa.MotorRender(Na); Ga.aoPerder = function () { Ha = null; }; } var Va = Ga; Ha = Sa;
function Wa() { if (Ga !== Va) throw new Error("a visita terminou antes da foto"); return Ha === Sa; }
Ka = Fa.extrairAosPoucos().then(function (Xa) {
if (!Wa()) return Ka; Ta = Xa; Ua = Fa.ambiente(); if (!Ta || !Ta.grupos.length) throw new Error("não há o que renderizar"); Fa._amb = Fa._amb || Ua; Ia = Ta.origem;
return Va.preparar(Fa._cenaDe(Ta, Ua), Ma(Oa, 64, 48)).then(function () { return Wa() ? Va.montarAosPoucos(Ma(Oa, 64, 48)) : Ka; }).then(function () { return Wa() ? null : Ka; });
});
Ka["catch"](function () { if (Ha === Sa) Ha = null; }); return Ka;
});
}
function Ma(Na, Oa, Pa) {
var Qa = Fa.plano(), Ra = new F.Quaternion().setFromEuler(new F.Euler(Na.p * e, Math.PI + Na.g * e, 0, "YXZ")), Sa = Fa._aparelho && Fa._aparelho().fraco, Ta = Ja.tam || (Sa ? [800, 600] : [Oa, Pa]);
Qa.camera = { tipo: "perspectiva", fov: Na.fov, near: 0.03, far: 5000, pos: [Na.x - Ia[0], Na.y - Ia[1], Na.z - Ia[2]], quat: [Ra.x, Ra.y, Ra.z, Ra.w] }; Qa.w = Ta[0]; Qa.h = Ta[1]; Qa.ev = null; Qa.comp = Qa.comp || 0; Qa.denoise = true; Qa.amostras = Math.max(Ja.amostras || (Sa ? 160 : 400), 1); return Qa;
}
Ja.aquece = function (Na) { return La(document.createElement("canvas"), Na).then(function () { if (!Ga.ativo) Ga.aquecer(Ma(Na, 64, 48)); }); };
Ja.render = function (Na, Oa, Pa, Qa, Ra) {
return La(Oa, Na).then(function () {
if (Ga.canvas !== Oa) Ra({ amostras: 0, alvo: 1, canvas: Ga.canvas });
var Sa = 0; Ga.iniciar(Ma(Na, Pa, Qa), function (Ta) {
if (Ta.amostras >= (Sa ? Sa * 4 : 4) || (Ta.pronto && Sa < Ta.amostras)) { Sa = Ta.amostras; try { var Ua = Ga.luz(), Va = a.BimPessoaFoto, Wa; if (Ta.pronto) { Va.limpa(Ua.px, Ua.w, Ua.h); try { Ua.px = Ga.suavizar(Ua.px, Ua.w, Ua.h); Ga.denoise = false; } catch (Xa) { if (a.console) console.warn("foto: sem o filtro de granulação", Xa); } Va.arremata(Ua.px, Ua.w, Ua.h); Va.neutraliza(Ua.px, Ua.w, Ua.h); Va.equilibra(Ua.px, Ua.w, Ua.h, 0.68); }
Wa = Va.exposicao(Ua.px, Ua.w, Ua.h); if (Wa !== null) Ga.definirExposicao(Wa - 1.9); if (Ta.pronto) Ga.trocarLuz(Ua.px, Ua.w, Ua.h); } catch (Xa) { if (a.console) console.warn("foto: luz medida pelo motor", Xa); } }
Ra({ amostras: Ta.amostras, alvo: Ta.alvo, pronto: Ta.pronto, parou: Ta.ativo === false && !Ta.pronto, canvas: Ga.canvas, imagem: function () { return Ga.imagem("image/jpeg"); } }); }); return { para: Ja.solta };
});
};
Ja.solta = function () { if (Ga) { Ga.parar(); Ga.descartar(); Ga = null; Ha = null; } }; return Ja;
}
var ya = null; function za(Fa, Ga) { var Ha = H.ps.noBanho(H.t), Ia = I.piscina; if (!Ha || !Ia || Ga.raiz[1] > Ia.agua.y) { if (ya) ya.grupo.visible = false; return; } if (!ya) { ya = a.BimPessoa3D.ondas(F); E.scene.add(ya.grupo); } ya.grupo.visible = true; ya.anda(Fa, Ga.raiz[0], Ia.agua.y + 0.006, Ga.raiz[2], Ga.a); }
var Aa = null;
function Ba() { var Fa = G.camera, Ga = G.orbit; Aa = { p: Fa.position.clone(), q: Fa.quaternion.clone(), t: Ga && Ga.target ? Ga.target.clone() : null, fov: Fa.fov, near: Fa.near, far: Fa.far }; }
function Ca() {
var Fa = Aa, Ga = G.camera, Ha = G.orbit; Aa = null; if (!Fa || !G.vivo() || !G.ativo()) return;
Ga.position.copy(Fa.p); Ga.quaternion.copy(Fa.q); Ga.fov = Fa.fov; Ga.near = Fa.near; Ga.far = Fa.far; Ga.updateProjectionMatrix(); if (Fa.t) { Ha.target.copy(Fa.t); Ha.update(); }
}
function Da(Fa) {
var Ga = G.impede(); if (Ga) { G.hint(Ga); return false; } if (H) Ea(true); G.prepara(); if (!Aa) Ba(); var Ha = T(), Ia = null;
if (Fa === undefined) Ia = q(Ha, G.camera.position.y, Ha.some(function (Ka) { var La = G.camera.position.y - Ka.y; return La > 0.5 && La < 2.6; })); else Ha.forEach(function (Ka) { if (Math.abs(Ka.y - Fa) < 0.05) Ia = Ka; }); if (!Ia) Ia = { y: Fa || 0, nome: "Piso" };
G.hint("Lendo paredes, portas e móveis do pavimento…"); var Ja = ++M; G.aoMudar(true);
setTimeout(function () {
if (Ja !== M || !G.vivo()) return; var Ka = null; ha = {}; X = {}; da(); try { Ka = oa(Ia.y); ia = ga(Ha); } catch (La) { if (a.console) console.warn("BimPessoaAmb", La); }
if (!Ka) { Ca(); G.aoMudar(false); G.hint("Não achei piso livre para a pessoa andar em " + Ia.nome + ". Confira se o piso está no modelo e visível, ou escolha outro pavimento."); return; }
Ka.piso = N = Ia.y; ha[Ia.y.toFixed(2)] = Ka; J = G.versao(); ua(); P = sa(); E.scene.add(P);
I = { THREE: F, cena: E.scene, camera: G.camera, controles: G.orbit, caixa: G.caixa(), tela: K, base: G.base, casa: Ka.casa, gradeCam: Ka.gradeCam, ifc: Ka.ifc, lugares: Ka.lugares, assentos: Ka.assentos, acoes: Ka.acoes, piscina: Ka.piscina, al: Ka.al, temas: Ka.temas, foto: xa(), passeio: G.folhas && a.BimPessoaTwin ? ta : null, inicio: Ka.inicio, piso: Ia.y, teto: 2.4, abre: pa, antes: va, sai: function () { Ea(); },
pisos: Ha, trocaPiso: function (La) { Da(La.y); }, pelaEscada: function (La) { return la(N, La); }, ligado: function (La) { return !!ja(N, La); }, poeEnv: na, outro: ka, aoCamera: function (La) { K.style.pointerEvents = La === "livre" ? "none" : ""; }, aponta: function (La) { var Ma = G.toca(La); return Ma ? Ma.point : null; }, pronto: function () { G.hint(""); } };
G.indices().forEach(function (La) { if (La.ix.edit) Object.keys(La.ix.portas).forEach(function (Ma) { var Na = La.ix.portas[Ma]; if (Na.t > 0.05) Ka.casa.ab[Na.id] = Na.t; }); });
H = a.BimPessoaUI.monta(I);
}, 30);
return true;
}
function Ea(Fa) {
M++; var Ga = !!H; if (H) { qa(); H.fim(); H = null; if (I.foto && I.foto.solta) I.foto.solta(); } if (K && K.parentNode) K.parentNode.removeChild(K); K = null; if (ya) { E.scene.remove(ya.grupo); ya.solta(); ya = null; } if (P) { E.scene.remove(P); P.material.map.dispose(); P.material.dispose(); P.geometry.dispose(); P = null; } I = null; if (!Fa) { Ca(); G.aoMudar(false); } return Ga;
}
return {
ligado: function () { return !!H; }, ligar: function (Fa) { if (Fa === undefined) Fa = !H; if (Fa) return Da(); Ea(); return false; }, diretor: function () { return H; }, ambiente: function () { return I; }, tempos: function () { return O; },
tick: function (Fa) { if (!H) return; if (!G.ativo()) { Ea(); return; } H.passo(Math.min(0.05, Fa)); ra(); Object.keys(Y).forEach(function (Ha) { if (Y[Ha].m) Y[Ha].m.anda(Fa); }); var Ga = H.ps && H.ps.ult; if (Ga) { P.position.set(Ga.raiz[0], Ga.base + 0.012, Ga.raiz[2]); P.visible = !Ga.esc && !H.ps.noBanho(H.t); za(Fa, Ga); } if (H.cam !== "livre" && G.orbit.enabled) G.orbit.enabled = false; E._marcarAtividade(); },
aj: G, mudarTela: function () { if (H) Ea(); }, dispor: function () { Ea(); }
};
}
var D = { instalar: C, tDe: n, dentro: o, pisoInicial: q, alcance: r, inicio: s, lugares: v, soltos: u, ponto: t, assento: w, encosto: x, senta: function (E) { return f.test(E) && !g.test(E); }, chega: y, nomeia: A, curto: z };
a.BimPessoaAmb = D; if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
