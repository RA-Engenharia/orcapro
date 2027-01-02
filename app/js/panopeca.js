/*RA:573fc7e9341ca0a4233fc14da661b520:453fdefaef269f7f2f9877730a956753*/
(function (a) {
"use strict";
var b = function () { return a.TecidoVivo || (typeof require === "function" ? require("./tecidovivo.js") : null); };
var c = function () { return a.PanoTecidos || (typeof require === "function" ? require("./panotecidos.js") : null); };
var d = { edredom: ["Edredom", "c", "linho"], lencol: ["Lençol", "c", "percal"], travesseiro: ["Travesseiros", "c", "percal"], colchao: ["Colchão", "c", "malha"], cabeceira: ["Cabeceira", "e", "linhao"], box: ["Base da cama", "e", "linhao"], almofada: ["Almofadas soltas", "e", "linho"], cortina: ["Cortina", "v", "linho"], voil: ["Voil de trás", "v", "voil"], capa: ["Estofado", "e", "linhao"],
tapete: ["Tapete", "e", "boucle"], tapete2: ["Desenho do tapete", "e", "boucle"], cupula: ["Cúpula", "v", "linho"], persiana: ["Persiana", "v", "linhao"], cobertura: ["Cobertura", "e", "sarja"], faixa: ["Faixa do colchão", "e", "linhao"] };
var e = /tecido|couro|cour[íi]n|(?:^|\s)linho|veludo|camur|suede|boucl|chenile|sarja|voil|roupa de cama|manta|^colch[aã]o$|len[çc]ol/i;
function f(H) {
var I = String((H && H.id) || "").toLowerCase(), J = String((H && H.material) || ""); if (!H || H.forma !== "malha" || !H.suave || !e.test(J)) return null;
if (/:\D/.test(I) || /estante-livros|quadro-painel/.test(I)) return null;
if (/tapete:/.test(I)) return /:0$/.test(I) ? "tapete" : "tapete2"; if (/abajur|luminaria/.test(I)) return "cupula"; if (/persiana/.test(I)) return "persiana"; if (/guarda-sol/.test(I)) return "cobertura"; if (I === "faixa") return "faixa";
if (/^(corpo|pillow|matelasse|alca)$/.test(I) && /colch/i.test(J) || /^aux_colch/.test(I)) return "colchao"; if (/cabeceira:/.test(I) || /cabeceira-painel/.test(I)) return "cabeceira";
if (/^edredom|^colcha(?![oõ])|^manta|^peseira/.test(I)) return "edredom"; if (/^len[cç]ol/.test(I)) return "lencol"; if (/^travesseiro/.test(I)) return "travesseiro"; if (/^colchao|^colchonete/.test(I)) return "colchao";
if (/^cabeceira/.test(I)) return "cabeceira"; if (/^box|^estrado|^bau_(caixa|tampo)$/.test(I)) return "box"; if (/^decora|^almofada_solta/.test(I)) return "almofada"; if (/^voil/.test(I)) return "voil"; if (/^folha_[ed]|^cortina|^pano/.test(I)) return "cortina"; return "capa";
}
function g(H) { var I = {}, J = []; (H || []).forEach(function (K) { var L = f(K); if (L && !I[L]) { I[L] = { papel: L, nome: d[L][0], uso: d[L][1], material: K.material, cor: K.cor || null }; J.push(I[L]); } }); return J; }
function h(H, I, J) {
var K = String((H && H["Pano_" + I.papel]) || "").split("|"), L = c().obter(K[0]) ? K[0] : null, M = c().hex(K[1]);
return { t: L || (/roupa de cama|len[çc]ol/i.test(I.material) ? "percal" : /^colch/i.test(I.material) ? "malha" : I.papel === "edredom" && /manta/i.test(I.material) ? "linho" : c().doMaterial(I.material)) || d[I.papel][2], cor: M || c().hex(I.cor) || c().hex(J && J(I.material)) || "#b09b7e", mudou: !!(L || M) };
}
function i(H) { var I = null, J; for (J in H || {}) if (J.indexOf("Pano_") === 0) { I = {}; break; } if (!I) return H; for (J in H) if (J.indexOf("Pano_") !== 0) I[J] = H[J]; return I; }
function j(H) { var I = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], J; for (J = 0; J < H.length; J++) { var K = J % 3; if (H[J] < I[K]) I[K] = H[J]; if (H[J] > I[K + 3]) I[K + 3] = H[J]; } return I; }
function k(H, I) {
var J = H.tri, K = new Float64Array(H.n * 3), L, M; for (L = 0; L < J.length; L += 3) { var N = J[L] * 3, O = J[L + 1] * 3, P = J[L + 2] * 3, Q = I[O] - I[N], R = I[O + 1] - I[N + 1], S = I[O + 2] - I[N + 2], T = I[P] - I[N], U = I[P + 1] - I[N + 1], V = I[P + 2] - I[N + 2], W = R * V - S * U, X = S * T - Q * V, Y = Q * U - R * T; K[N] += W; K[N + 1] += X; K[N + 2] += Y; K[O] += W; K[O + 1] += X; K[O + 2] += Y; K[P] += W; K[P + 1] += X; K[P + 2] += Y; }
for (M = 0; M < H.n; M++) { var Z = Math.sqrt(K[M * 3] * K[M * 3] + K[M * 3 + 1] * K[M * 3 + 1] + K[M * 3 + 2] * K[M * 3 + 2]) || 1; K[M * 3] /= Z; K[M * 3 + 1] /= Z; K[M * 3 + 2] /= Z; } return K;
}
function l(H, I, J) { return Math.sin(H * 1.7 + 1.3 * Math.sin(I * 1.1 + J) + J) * Math.sin(I * 1.9 + 1.2 * Math.sin(H * 1.3 - J) + 2 * J); }
function m(H, I, J) {
var K = H.nu + 1, L = H.nv + 1, M = Float64Array.from(I), N, O, P, Q, R; while (J-- > 0) { N = Float64Array.from(M); for (P = 0; P < L; P++) for (O = 0; O < K; O++) { var S = O > 0 && O < K - 1, T = P > 0 && P < L - 1, U = (P * K + O) * 3; if (!S && !T) continue; for (R = 0; R < 3; R++) { Q = U + R; var V = 0, W = 0; if (S) { V += M[Q - 3] + M[Q + 3]; W += 2; } if (T) { V += M[Q - K * 3] + M[Q + K * 3]; W += 2; } N[Q] = M[Q] * 0.5 + V / W * 0.5; } } M = N; } return M;
}
function n(H, I, J) {
I = m(H, I, 1);
var K = H.nu + 1, L = H.n, M = k(H, I), N = new Array(L * 3), O = J.grossura, P, Q; for (P = 0; P < M.length; P++) M[P] = -M[P];
for (P = 0; P < L; P++) {
var R = P % K, S = (P - R) / K, T = H.uv[P * 2], U = H.uv[P * 2 + 1], V = Math.min(T, H.L - T, U, H.C - U), W = Math.min(1, V / (J.bainha || 0.1)), X = O * Math.sqrt(W * (2 - W));
X *= 1 + 0.22 * l(T * 5.2, U * 4.6, 0.7) + 0.16 * l(T * 11, U * 9.5, 2.1); var Y = Math.max(0, 1 - Math.abs(V - 0.05) / 0.09), Z = (V === T || V === H.L - T) ? U : T; X += Y * O * 0.1 * Math.sin(Z * 62 + 5 * Math.sin(Z * 7.3)) * (0.5 + 0.5 * Math.sin(Z * 3.1));
for (Q = 0; Q < 3; Q++) N[P * 3 + Q] = I[P * 3 + Q] + M[P * 3 + Q] * (X + 0.004);
}
var _ = H.tri.slice(), $ = H.uv.slice(), aa = [], ba; for (P = 0; P <= H.nu; P++) aa.push(P); for (ba = 1; ba <= H.nv; ba++) aa.push(ba * K + H.nu); for (P = H.nu - 1; P >= 0; P--) aa.push(H.nv * K + P); for (ba = H.nv - 1; ba > 0; ba--) aa.push(ba * K);
var ca = N.length / 3; aa.forEach(function (ha) { var ia = ha % K, ja = (ha - ia) / K, ka = ia === 0 ? 1 : ia === H.nu ? -1 : 0, la = ja === 0 ? 1 : ja === H.nv ? -1 : 0, ma = (ja + la) * K + ia + ka; for (Q = 0; Q < 3; Q++) N.push(I[ha * 3 + Q] * 0.5 + I[ma * 3 + Q] * 0.5 - M[ma * 3 + Q] * 0.004); $.push(H.uv[ha * 2] + ka * 0.02, H.uv[ha * 2 + 1] + la * 0.02); });
for (P = 0; P < aa.length; P++) { var da = aa[P], ea = aa[(P + 1) % aa.length], fa = ca + P, ga = ca + (P + 1) % aa.length; _.push(da, fa, ea, ea, fa, ga); }
for (P = 0; P < _.length; P += 3) { Q = _[P + 1]; _[P + 1] = _[P + 2]; _[P + 2] = Q; }
return { v: N, f: _, uvm: $ };
}
var o = {};
function p(H) { if (o[H] !== undefined) return o[H]; var I = (a.PanoFormas || (typeof require === "function" ? require("./panoformas.js") : {}))[H], J = null; if (I) { var K = /^2:(\d+):(\d+)/.exec(I.s), L = H === "travesseiro" || H === "almofada"; J = b().abre(I.s, L ? (+K[1] + 1) * (+K[2] + 1) * 6 : 0); if (J) J.F = I; } return (o[H] = J); }
function q(H, I, J, K, L, M) {
var N = p(H); if (!N) return null; var O = N.nu + 1, P = N.nv + 1, Q = L & 1 ? -1 : 1, R = L & 2 ? -1 : 1, S = [], T = [], U = [], V = [], W, X, Y, Z = [], _ = [], $, aa;
function ba(fa, ga) { var ha = Math.max(3, Math.round(fa / M)), ia; for (ia = 0; ia <= ha; ia++) ga.push(Math.round(ia * fa / ha)); } ba(N.nu, Z); ba(N.nv, _);
for (W = 0; W < 2; W++) for (Y = 0; Y < _.length; Y++) for (X = 0; X < Z.length; X++) {
var ca = !X || !Y || X === Z.length - 1 || Y === _.length - 1; if (W && ca) { V.push(V[Y * Z.length + X]); continue; }
var da = (W * O * P + _[Y] * O + Z[X]) * 3; V.push(S.length / 3); S.push(N.x[da] * Q * I / 2, (N.x[da + 1] * R + 1) * J / 2, N.x[da + 2] * K / 2); U.push(Z[X] / N.nu * N.F.L * I / 0.7 * Q, _[Y] / N.nv * N.F.C * J / 0.5 * R);
}
for (W = 0; W < 2; W++) for (Y = 0; Y < _.length - 1; Y++) for (X = 0; X < Z.length - 1; X++) { var ea = W * Z.length * _.length + Y * Z.length + X; $ = [V[ea], V[ea + 1], V[ea + Z.length + 1], V[ea + Z.length]]; aa = (X + Y) % 2 ? [0, 1, 2, 0, 2, 3] : [0, 1, 3, 1, 2, 3]; if (Q * R * (W ? -1 : 1) < 0) aa = [aa[0], aa[2], aa[1], aa[3], aa[5], aa[4]]; aa.forEach(function (fa) { T.push($[fa]); }); }
return { v: S, f: T, uvm: U };
}
function r(H) {
var I = p(H.queda > 0.27 ? "livre" : "curta"); if (!I) return null; var J = I.F, K = J.W / 2, L = new Float64Array(I.x.length), M = b().grade(J.L, J.C, I.nu, I.nv), N, O = 0, P = 0, Q = H.queda / J.queda, R, S, T;
for (N = 0; N < I.x.length; N += 3) { O = Math.max(O, Math.abs(I.x[N]) - K); P = Math.max(P, I.x[N + 2] - J.zf); } R = Math.min(1, (H.saiX == null ? 9 : H.saiX) / O); S = Math.min(1, (H.saiZ == null ? 9 : H.saiZ) / P);
for (N = 0; N < I.x.length; N += 3) {
var U = I.x[N], V = Math.abs(U), W = I.x[N + 2], X = I.x[N + 1] - J.topo; L[N] = (U < 0 ? -1 : 1) * (V <= K ? V * H.hw / K : H.hw + (V - K) * R);
var Y = Math.max(0, Math.min(1, -X / 0.12)), Z = (H.aba || 0) * Y * Y * (3 - 2 * Y); if (V > K - 0.05) L[N] += (U < 0 ? -1 : 1) * Z; L[N + 1] = H.topo + (X < 0 ? X * Q : X); L[N + 2] = W <= J.zf ? H.z0 + (W - J.z0) * (H.zf - H.z0) / (J.zf - J.z0) : H.zf + (W - J.zf) * S; if (W > J.zf - 0.05) L[N + 2] += (H.abaZ || 0) * Y * Y * (3 - 2 * Y);
}
var _ = (J.L - J.W) / 2, $ = J.C - (J.zf - J.z0), aa = 2 * H.hw + 2 * _ * Q, ba = H.zf - H.z0 + $ * Q;
for (N = 0; N < M.n; N++) { T = M.uv[N * 2] - J.L / 2; var ca = T < 0 ? -1 : 1; T = Math.abs(T); M.uv[N * 2] = aa / 2 + ca * (T <= K ? T * H.hw / K : H.hw + (T - K) * Q); T = M.uv[N * 2 + 1]; var da = J.zf - J.z0; M.uv[N * 2 + 1] = T <= da ? T * (H.zf - H.z0) / da : H.zf - H.z0 + (T - da) * Q; }
M.L = aa; M.C = ba; return { g: M, x: L };
}
function s(H, I, J) {
var K = H.nu + 1, L = k(H, I), M = J.faixa, N = [], O, P, Q, R = [], S = [], T = [], U = [], V = J.grossura * 1.02 + 0.006;
for (P = 0; P <= H.nv && H.uv[P * K * 2 + 1] < M; P++) R.push(P);
var W = J.x0, X = 0; for (O = 0; W && W !== I && O < K * 2; O++) X = Math.max(X, Math.pow(I[O * 3] - W[O * 3], 2) + Math.pow(I[O * 3 + 1] - W[O * 3 + 1], 2) + Math.pow(I[O * 3 + 2] - W[O * 3 + 2], 2));
if (X > 0.0009) {
var Y = R.length + 3, Z = k(H, W), _ = Math.min(H.nv, Math.round(R.length * 1.7)); I = W;
for (O = 0; O <= H.nu; O++) for (P = 0; P < Y; P++) { var $ = P / (Y - 1) * _, aa = Math.min(H.nv - 1, Math.floor($)), ba = $ - aa, ca = (aa * K + O) * 3, da = ca + K * 3, ea = H.uv[O * 2], fa = $ / H.nv * H.C, ga = 0.003 - 0.0045 * (0.5 + 0.5 * l(ea * 7, fa * 9, 3.3)) + (P ? 0 : 0.002); S.push(0, 0, 0); for (Q = 0; Q < 3; Q++) S[S.length - 3 + Q] = I[ca + Q] * (1 - ba) + I[da + Q] * ba + (Z[ca + Q] * (1 - ba) + Z[da + Q] * ba) * ga; U.push(ea, fa); }
var ha = -9; for (O = 1; O < S.length; O += 3) ha = Math.max(ha, S[O]); function cai(sa) { for (var ta = 0, ua = 9; ta < Y; ta++) ua = Math.min(ua, S[(sa * Y + ta) * 3 + 1]); return ua < ha - 0.02; }
for (O = 0; O < H.nu; O++) if (!cai(O) && !cai(O + 1)) for (P = 0; P < Y - 1; P++) { Q = O * Y + P; T.push(Q, Q + 1, Q + Y, Q + Y, Q + 1, Q + Y + 1); }
return { v: S, f: T, uvm: U };
}
var ia = [[-0.5, 0], [-0.9, 0.35], [-0.7, 0.85]];
for (O = 0; O <= H.nu; O++) {
var ja = O * 3, ka = (K + O) * 3, la = [I[ja] - I[ka], I[ja + 1] - I[ka + 1], I[ja + 2] - I[ka + 2]], ma = Math.sqrt(la[0] * la[0] + la[1] * la[1] + la[2] * la[2]) || 1, na = [], oa = 0; la = la.map(function (sa) { return sa / ma; }); var pa = [-L[ka], -L[ka + 1], -L[ka + 2]];
na.push([0, 1, 2].map(function (sa) { return I[ja + sa] - la[sa] * 0.05 - pa[sa] * 0.0005; })); ia.forEach(function (sa) { na.push([0, 1, 2].map(function (ta) { return I[ja + ta] - la[ta] * sa[0] * V * 0.9 + pa[ta] * V * sa[1]; })); });
R.slice(1).forEach(function (sa, ta) { var ua = (sa * K + O) * 3, va = H.uv[(sa * K + O) * 2], wa = H.uv[(sa * K + O) * 2 + 1], xa = Math.min(1, wa / 0.1), ya = V * (0.9 + 0.1 * xa) * (1 + 0.34 * l(va * 5.2, wa * 4.6, 0.7) + 0.2 * l(va * 11, wa * 9.5, 2.1)) + 0.004 + 0.0025 * Math.sin(va * 31 + 3 * Math.sin(va * 7)) * ta / R.length; na.push([0, 1, 2].map(function (za) { return I[ua + za] - L[ua + za] * ya; })); });
N.push(na);
}
var qa = N[0].length; for (O = 0; O < N.length; O++) { var ra = 0; for (P = 0; P < qa; P++) { if (P) ra += Math.sqrt([0, 1, 2].reduce(function (sa, ta) { var ua = N[O][P][ta] - N[O][P - 1][ta]; return sa + ua * ua; }, 0)); S.push(N[O][P][0], N[O][P][1], N[O][P][2]); U.push(H.uv[O * 2], ra); } }
for (O = 0; O < N.length - 1; O++) for (P = 0; P < qa - 1; P++) { Q = O * qa + P; T.push(Q, Q + 1, Q + qa, Q + qa, Q + 1, Q + qa + 1); }
return { v: S, f: T, uvm: U };
}
function t(H, I) {
var J = j(H), K = J[3] - J[0], L = J[4] - J[1], M = (J[2] + J[5]) / 2, N = (J[5] - J[2]) / 2, O = H.slice(), P, Q = Math.min(0.12, K / 4);
for (P = 0; P < H.length; P += 3) {
var R = H[P] - J[0], S = H[P + 1] - J[1], T = Math.pow(Math.max(0, 1 - S / L), 0.75), U = Math.min(1, R / 0.08, (K - R) / 0.08); U = U > 0 ? U : 0;
var V = Q * T * U * (0.38 * Math.sin(R * 4.3 + 1.5 * Math.sin(S * 1.15 + I) + I) + 0.16 * Math.sin(R * 13 - S * 2.3 + I * 2)), W = 0.5 + 0.5 * Math.sin(R * 9.7 + 1.3 * Math.sin(S * 1.7 + I * 3) + I * 1.7), X = 0.5 + 0.5 * Math.sin(R * 3.9 - S * 0.8 + I);
O[P] = H[P] + V; O[P + 2] = M + (H[P + 2] - M) * (1 - T * 0.62 * W * W) + N * T * 0.28 * (X - 0.5) + N * 0.05 * T * Math.sin(R * 31 + S * 3.1 + I);
if (S < 0.3) O[P + 1] = H[P + 1] + 0.004 * Math.sin(R * 12 + I) * (1 - S / 0.3);
}
return O;
}
function u(H, I) {
var J = H.slice(), K; for (K = 0; K < H.length; K += 3) {
var L = H[K], M = H[K + 1], N = H[K + 2]; J[K] = L + I * Math.sin(M * 9.1 + N * 6.3 + 1.1) * Math.sin(L * 3.7 + 0.4); J[K + 1] = M + I * (0.9 * Math.sin(L * 8.3 + 1.2 * Math.sin(N * 5.1)) * Math.sin(N * 9.7 + 0.8) - 0.3); J[K + 2] = N + I * Math.sin(L * 7.9 + M * 5.7 + 0.6) * Math.sin(M * 6.1 + 1.9);
} return J;
}
function v(H, I, J) { var K = /_([ed])$/.exec(String(H.id)), L = /^(voil|vdesliza)_/.test(H.id), M = /^(folha|desliza|ilhos|argola)_/.test(H.id); return K && (L || M) ? { lado: K[1], camada: L ? "voil" : "folha", s: K[1] === "e" ? 1 : -1, pano: /^(voil|folha)_/.test(H.id), por: /^ilhos/.test(H.id) ? 2 : /^argola/.test(H.id) ? 3 : 1 } : null; }
function w(H, I) {
if (!I || !(I.Pano_trilho || I.Pano_trilho_voil)) return null; var J = a.CortinaViva || (typeof require === "function" ? require("./cortinaviva.js") : null), K = {}; if (!J) return null;
(H || []).forEach(function (O) { var P = v(O); if (P && P.pano && O.v) K[P.camada + P.lado] = j(O.v); });
var L = { folha: N(I.Abertura), voil: N(I.Abertura_voil) }, M = { folha: I.Aberto ? null : J.le(I.Pano_trilho, L.folha), voil: J.le(I.Pano_trilho_voil, L.voil) }; function N(O) { return Math.max(0, Math.min(1, +O || 0)); }
return function (O) { var P = v(O), Q = P && M[P.camada], R = P && K[P.camada + P.lado], S = Q && Q[P.lado]; if (!S || !R) return null; return { p: S, pano: Q.pano, H: R[4] - R[1], L: { x0: P.s > 0 ? R[0] : R[3], s: P.s, larg: R[3] - R[0], zc: (R[2] + R[5]) / 2, topo: R[4], pano: P.pano, por: P.por } }; };
}
function x(H, I) {
var J = null, K = null, L = null, M = false, N = [], O = null;
(H || []).forEach(function (Y) { var Z = f(Y); if (Z === "colchao" && !J) J = Y; else if (Z === "edredom" && !K) K = Y; else if (Z === "lencol" && !L) L = Y; });
if (K && J) {
var P = (H || []).filter(function (Y) { return f(Y) === "box"; })[0], Q = P ? j(P.v) : null, R = j(J.v), S = j(K.v), T = (R[3] - R[0]) / 2; M = !P;
var U = { hw: T, z0: S[2], zf: R[5], topo: R[4], queda: M ? R[4] - S[1] : 0.33, saiX: M ? S[3] - R[3] : null, saiZ: M ? S[5] - R[5] : null, aba: Q ? Math.max(0, Q[3] - R[3]) : 0, abaZ: Q ? Math.max(0, Q[5] - R[5]) : 0 };
if (R[4] - U.queda < 0.08) U.queda = Math.max(0.1, R[4] - 0.08);
O = r(U); if (O) { O.c = U; O.x0 = O.x; var V = b().abre(I && I.Pano_forma_edredom), W = String((I && I.Pano_medida_edredom) || ""); if (V && V.nu === O.g.nu && V.nv === O.g.nv && W === D(U)) O.x = V.x; }
}
var X = w(H, I);
(H || []).forEach(function (Y) {
var Z = Y, _, $ = null; if (O && Y === K) $ = n(O.g, O.x, { grossura: C }); else if (O && Y === L) $ = s(O.g, O.x, { grossura: C, faixa: 0.27, x0: O.x0 });
if (f(Y) === "cortina" || f(Y) === "voil") $ = { v: t(Y.v, /_d$/.test(Y.id) ? 2.3 : 0.9), f: Y.f, uvm: Y.uvm };
if (f(Y) === "capa" || f(Y) === "cabeceira") $ = { v: u(Y.v, /^(assento|encosto)/.test(Y.id) ? 0.0045 : 0.0012), f: Y.f, uvm: Y.uvm };
if (!$ && !Y.esc && (f(Y) === "travesseiro" || f(Y) === "almofada")) { Z = {}; for (_ in Y) Z[_] = Y[_]; Z.esc = z(Y.v, Y.f, "travesseiro"); }
if (X && Y.v) { var aa = X(Y); if (aa) { var ba = ($ || Y).v, ca = a.CortinaViva || require("./cortinaviva.js"); $ = { v: ca.parada(aa.p, aa.pano, aa.H, ba, aa.L), f: Y.f, uvm: Y.uvm }; } }
if ($) { Z = {}; for (_ in Y) if (_ !== "lod" && (_ !== "esc" || $.f === Y.f) && _ !== "uv") Z[_] = Y[_]; Z.v = $.v; Z.f = $.f; Z.uvm = $.uvm; Z.lod = null; if (!Z.esc) Z.esc = z($.v, $.f, f(Y)); } N.push(Z);
});
return { solidos: N, cama: O };
}
var y = { edredom: [24, 0.03], lencol: [14, 0.015], travesseiro: [8, 0.012], cortina: [26, 0.03], voil: [26, 0.05] };
function z(H, I, J) {
var K = y[J] || y.edredom, L = H.length / 3, M = Float64Array.from(H), N = new Float64Array(L * 3), O = new Float64Array(L), P = new Float64Array(L * 3), Q = new Array(L), R, S, T, U, V, W;
for (R = 0; R < I.length; R += 3) {
T = I[R] * 3; U = I[R + 1] * 3; V = I[R + 2] * 3; var X = H[U] - H[T], Y = H[U + 1] - H[T + 1], Z = H[U + 2] - H[T + 2], _ = H[V] - H[T], $ = H[V + 1] - H[T + 1], aa = H[V + 2] - H[T + 2], ba = Y * aa - Z * $, ca = Z * _ - X * aa, da = X * $ - Y * _;
P[T] += ba; P[T + 1] += ca; P[T + 2] += da; P[U] += ba; P[U + 1] += ca; P[U + 2] += da; P[V] += ba; P[V + 1] += ca; P[V + 2] += da; O[I[R]] += 2; O[I[R + 1]] += 2; O[I[R + 2]] += 2;
}
for (S = 0; S < K[0]; S++) {
N.fill(0); for (R = 0; R < I.length; R += 3) { T = I[R] * 3; U = I[R + 1] * 3; V = I[R + 2] * 3; for (W = 0; W < 3; W++) { var ea = M[T + W], fa = M[U + W], ga = M[V + W]; N[T + W] += fa + ga; N[U + W] += ea + ga; N[V + W] += ea + fa; } }
for (R = 0; R < L; R++) if (O[R]) for (W = 0; W < 3; W++) M[R * 3 + W] = N[R * 3 + W] / O[R];
}
for (R = 0; R < L; R++) { T = R * 3; var ha = Math.sqrt(P[T] * P[T] + P[T + 1] * P[T + 1] + P[T + 2] * P[T + 2]) || 1, ia = ((M[T] - H[T]) * P[T] + (M[T + 1] - H[T + 1]) * P[T + 1] + (M[T + 2] - H[T + 2]) * P[T + 2]) / ha / K[1]; Q[R] = ia <= 0 ? 0 : 0.6 * ia / (ia + 0.6); }
return Q;
}
var A = [22262, 112, 109, 103, 104, 120, 108, 123];
function B(H, I, J) {
var K = J, L = 0, M = 7, N = 0, O = null, P = H.nu + 1; function Q() { K = K * 16807 % 2147483647; return K / 2147483647; } Q();
var R = 0.5 * (Q() - 0.5), S = Math.round(H.nv * (0.3 + 0.25 * Q())) * P + Math.round(H.nu / 2), T = I.x[S * 3 + 2];
return function () {
if (!O) {
if (L >= M) return false; I.pega(Math.round(H.nv * (0.04 + 0.6 * Q())) * P + Math.round(H.nu * (0.2 + 0.6 * Q())), 0.12 + 0.12 * Q());
var U = Math.atan2(T + 0.3 * (Q() - 0.5) - I.mao.c[2], R + 0.3 * (Q() - 0.5) - I.mao.c[0]) + 1.1 * (Q() - 0.5), V = 0.26 + 0.24 * Q();
O = { c: I.mao.c.slice(), d: [Math.cos(U) * V, 0.07 + 0.08 * Q(), Math.sin(U) * V] }; N = 0;
}
N++; var W = Math.min(1, N / 16); I.leva(O.c[0] + O.d[0] * W, O.c[1] + O.d[1] * Math.sin(W * 3.14), O.c[2] + O.d[2] * W); if (N >= 18) { I.solta(); O = null; L++; } return true;
};
}
var C = 0.022;
function D(H) { return [H.hw, H.z0, H.zf, H.topo, H.queda, H.aba || 0].map(function (I) { return Math.round(I * 1000); }).join(","); }
function E(H, I, J) { var K = (c().obter(H) || {}).amas || 0; return Math.round(K * (I === "edredom" ? 1.7 : I === "lencol" || I === "travesseiro" ? 1.2 : I === "cortina" || I === "voil" ? 0.5 : I === "almofada" ? 0.7 : /^(assento|encosto$)/.test(J || "") ? 0.6 : 0.08) * 100) / 100; }
function F(H, I, J) {
var K = H.v.length / 6, L = H.uvm, M = 1, N, O, P; if (!L || K % 1 || L.length !== K * 4) return null; while (M < K && L[M * 2] > L[M * 2 - 2]) M++; var Q = K / M; if (M < 3 || Q < 2 || Q % 1) return null;
J = J || {}; var R = Math.max(1, Math.round(I)) * (J.porPrega || (I > 12 ? 4 : 6)), S = J.linhas || 16, T = [], U = [], V = [], W = L[(Q - 1) * M * 2 + 1];
function X(ka, la, ma) { var na = Math.min(M - 2, Math.floor(ka)), oa = Math.min(Q - 2, Math.floor(la)), pa = ka - na, qa = la - oa, ra = oa * M + na, sa = (oa + 1) * M + na; function ta(ua) { return ma < 3 ? (H.v[ua * 3 + ma] + H.v[(ua + K) * 3 + ma]) / 2 : L[ua * 2 + ma - 3]; } return (ta(ra) * (1 - pa) + ta(ra + 1) * pa) * (1 - qa) + (ta(sa) * (1 - pa) + ta(sa + 1) * pa) * qa; }
for (O = 0; O <= S; O++) { var Y = W * O / S, Z = 0; while (Z < Q - 2 && L[(Z + 1) * M * 2 + 1] < Y) Z++; var _ = L[Z * M * 2 + 1], $ = L[(Z + 1) * M * 2 + 1]; Z += Math.max(0, Math.min(1, (Y - _) / ($ - _)));
for (N = 0; N <= R; N++) { var aa = (M - 1) * N / R; for (P = 0; P < 3; P++) T.push(X(aa, Z, P)); V.push(X(aa, Z, 3), X(aa, Z, 4)); } }
var ba = H.f, ca = 0; if (ba && ba.length) { var da = ba[0], ea = ba[1], fa = ba[2]; ca = (L[ea * 2] - L[da * 2]) * (L[fa * 2 + 1] - L[da * 2 + 1]) - (L[fa * 2] - L[da * 2]) * (L[ea * 2 + 1] - L[da * 2 + 1]) < 0; if (da >= K) ca = !ca; }
for (O = 0; O < S; O++) for (N = 0; N < R; N++) { var ga = O * (R + 1) + N, ha = ga + 1, ia = ga + R + 1, ja = ia + 1; if (ca) U.push(ga, ia, ha, ha, ia, ja); else U.push(ga, ha, ia, ha, ja, ia); }
return { v: T, f: U, uvm: V, colunas: R, linhas: S };
}
var G = { malhaVento: F, ladoDe: v, amassa: E, PAPEIS: d, papelDe: f, papeis: g, escolha: h, limpaInst: i, caixaDe: j, normais: k, enche: n, forma: p, cheio: q, edredomEm: r, dobraLencol: s, monta: x, sulco: z, roteiroBagunca: B, SEMENTES: A, medida: D, GROSSO: C };
a.PanoPeca = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : this);
