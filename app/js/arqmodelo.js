/*RA:12f4c7a40639516e1e926d6e565e3ae5:6f5a74de44ec296826489e6c2a12323a*/
(function (a) {
"use strict";
function b(I, J) {
if (a[I]) return a[I];
if (typeof require === "function") { try { return require(J); } catch (K) { } }
return null;
}
function c() { return b("ArqGeo", "./arqgeo.js"); }
function d() { return b("BimFases", "./bimfases.js"); }
function e() { return b("BimConstruirDemolir", "./bimconstruirdemolir.js"); }
function f() { return b("FamiliasRA", "./familiasra.js"); }
function g(I) { return Array.isArray(I) ? I : []; }
function h(I) { return I == null ? "" : String(I); }
function i(I, J) { var K = Number(I); return I != null && I !== "" && isFinite(K) ? K : J; }
function j(I) { return Math.round(I * 10000) / 10000; }
var k = ["Existente", "Construção nova"];
var l = 0.3, m = 0.3;
var n = { porta: { largura: 0.8, altura: 2.1, peitoril: 0 }, janela: { largura: 1.2, altura: 1.0, peitoril: 1.1 } };
function o(I) {
var J = f();
try { return J && J.resumo ? J.resumo(I) : (J && J.obter ? J.obter(I) : null); } catch (K) { return null; }
}
function p(I) {
var J = o(I);
var K = J && J.categoria ? h(J.categoria) : "";
if (K) return K;
var L = h(I).toLowerCase();
if (/porta/.test(L)) return "porta";
if (/janela/.test(L)) return "janela";
if (/luminaria|lumin/.test(L)) return "luminaria";
return "generico";
}
var q = {
"hid-chuveiro": "Chuveiro", "hid-bacia-caixa-acoplada": "Bacia com caixa acoplada", "hid-bacia-convencional": "Bacia convencional", "hid-ducha-higienica": "Ducha higiênica",
"hid-lavatorio-suspenso": "Lavatório suspenso", "hid-lavatorio-coluna": "Lavatório com coluna", "hid-cuba-apoio": "Cuba de apoio", "hid-mictorio": "Mictório", "hid-tanque-lavar": "Tanque de lavar",
"hid-caixa-sifonada": "Caixa sifonada", "hid-caixa-inspecao": "Caixa de inspeção", "hid-caixa-gordura": "Caixa de gordura", "hid-ralo-linear": "Ralo linear", "hid-registro-gaveta": "Registro de gaveta",
"hid-registro-esfera": "Registro de esfera", "hid-caixa-dagua": "Caixa d'água", "hid-pia-cozinha": "Pia de cozinha", "hid-torneira": "Torneira", "hid-ralo-seco": "Ralo seco", "hid-ralo-sifonado": "Ralo sifonado"
};
function r(I) { return /^[a-z][a-z0-9]*(-[a-z0-9]+)+$/.test(String(I || "").trim()); }
function s(I) {
var J = h(I).trim().toLowerCase(), K = null, L, M;
if (q[J]) return q[J];
try { K = a.HidFamilias && a.HidFamilias.todas ? a.HidFamilias.todas() : null; } catch (N) { K = null; }
if (K) for (L = 0; L < K.length; L++) if (K[L] && K[L].id === J && K[L].nome && !r(K[L].nome)) return h(K[L].nome);
M = J.replace(/^(hid|ele|ra)-/, "").replace(/-/g, " ");
return M ? M.charAt(0).toUpperCase() + M.slice(1) : h(I);
}
function t(I, J) {
var K = o(I), L;
L = K && K.nome ? h(K.nome) : (J && J.nome ? h(J.nome) : h(I));
return !L || L === h(I) || r(L) ? s(I) : L;
}
function u(I) {
if (I && I.muro === true) return true;
if (/^\s*mur(o|eta)\b/i.test(h(I && I.comentarios))) return true;
return /muro/i.test([I && I.tipoParede, I && I.nome, I && I.marca, I && I.categoria].map(h).join(" "));
}
function v(I, J) {
var K = d(), L = K ? K.lista(I) : k.slice(), M = h(J && J.fase).trim();
if (!M || L.indexOf(M) < 0) M = K ? K.faseNova(L) : L[L.length - 1];
var N = K ? K.faseado(I) : false;
return { lista: L, fase: M, faseado: N, de: function (O) { return K ? K.statusDe(O, M, L) : "novo"; } };
}
function w(I, J) {
var K = c(), L = Infinity, M = -Infinity, N = Infinity, O = -Infinity;
g(I && I.solidos).forEach(function (T) {
var U, V, W, X;
if (T.forma === "caixa") { U = i(T.x, 0) - i(T.dx, 0) / 2; V = i(T.x, 0) + i(T.dx, 0) / 2; W = i(T.z, 0) - i(T.dz, 0) / 2; X = i(T.z, 0) + i(T.dz, 0) / 2; }
else if (T.forma === "cilindro" && T.eixo === "y") { U = i(T.x, 0) - i(T.raio, 0); V = i(T.x, 0) + i(T.raio, 0); W = i(T.z, 0) - i(T.raio, 0); X = i(T.z, 0) + i(T.raio, 0); }
else if (T.forma === "cilindro") { var Y = i(T.altura, 0) / 2, Z = i(T.raio, 0); if (T.eixo === "x") { U = i(T.x, 0) - Y; V = i(T.x, 0) + Y; W = i(T.z, 0) - Z; X = i(T.z, 0) + Z; } else { U = i(T.x, 0) - Z; V = i(T.x, 0) + Z; W = i(T.z, 0) - Y; X = i(T.z, 0) + Y; } }
else return;
if (U < L) L = U; if (V > M) M = V; if (W < N) N = W; if (X > O) O = X;
});
if (L === Infinity && I && I.caixa && isFinite(I.caixa.x0) && isFinite(I.caixa.x1) && isFinite(I.caixa.z0) && isFinite(I.caixa.z1)) { L = I.caixa.x0; M = I.caixa.x1; N = I.caixa.z0; O = I.caixa.z1; }
if (L === Infinity) return null;
var P = Math.cos(i(J.rotY, 0)), Q = Math.sin(i(J.rotY, 0)), R = i(J.x, 0), S = i(J.z, 0);
return [[L, N], [M, N], [M, O], [L, O]].map(function (T) { return [j(R + T[0] * P + T[1] * Q), j(S - T[0] * Q + T[1] * P)]; });
}
function x(I, J, K) {
var L = I.metal || {}, M = L.cria, N = i(I.rotY, 0), O = Math.cos(N), P = Math.sin(N);
function Q(W) { return [j(i(I.cx, 0) + W[0] * O + W[2] * P), j(i(I.cy, 0) + W[1]), j(i(I.cz, 0) - W[0] * P + W[2] * O)]; }
var R = L.perfil || {}, S = 0.05, T = 0.05;
if (R.forma === "I") { S = i(R.d, 0.15); T = i(R.bf, 0.1); }
else if (R.forma === "tubo-ret") { S = i(R.h, 0.1); T = i(R.b, 0.1); }
else if (R.forma === "frio") { S = i(R.bw, 0.1); T = i(R.bf, 0.05); }
else if (R.forma === "L") { S = i(R.a, 0.05); T = i(R.b, 0.05); }
else if (R.forma === "circ") { S = T = i(R.d, 0.025); }
if (L.kind === "chapa" || (L.t != null && !M) || (M && M.ferr === "chapa")) {
return { id: String(I.id), chapa: true, pts: y().retCaixa(i(I.cx, 0), i(I.cz, 0), i(I.comprimento, 0.1), i(I.espessura, 0.1), N), base: j(K), topo: j(K + i(I.altura, 0.006)), status: J };
}
var U = M && M.a ? Q(M.a) : [i(I.cx, 0), K, i(I.cz, 0)], V = M && M.b ? Q(M.b) : [i(I.cx, 0), K + i(I.altura, 0), i(I.cz, 0)];
return { id: String(I.id), chapa: false, a: U, b: V, sa: j(Math.max(S, T)), sb: j(Math.min(S, T)), status: J };
}
function y() { return c(); }
function z(I) {
var J = { x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity };
function K(R, S, T) { if (R < J.x0) J.x0 = R; if (R > J.x1) J.x1 = R; if (S < J.y0) J.y0 = S; if (S > J.y1) J.y1 = S; if (T < J.z0) J.z0 = T; if (T > J.z1) J.z1 = T; }
var L = i(I.x, 0), M = i(I.y, 0), N = i(I.z, 0);
if (I.forma === "caixa") { K(L - i(I.dx, 0) / 2, M, N - i(I.dz, 0) / 2); K(L + i(I.dx, 0) / 2, M + i(I.dy, 0), N + i(I.dz, 0) / 2); }
else if (I.forma === "cilindro") {
var O = i(I.raio, 0), P = i(I.altura, 0);
if (I.eixo === "x") { K(L, M - O, N - O); K(L + P, M + O, N + O); }
else if (I.eixo === "z") { K(L - O, M - O, N); K(L + O, M + O, N + P); }
else { K(L - O, M, N - O); K(L + O, M + P, N + O); }
} else if (I.forma === "malha" && g(I.v).length >= 3) {
for (var Q = 0; Q + 2 < I.v.length; Q += 3) K(L + I.v[Q], M + I.v[Q + 1], N + I.v[Q + 2]);
} else if (g(I.contorno).length) {
g(I.contorno).forEach(function (R) {
if (I.plano === "frente") { K(L + R[0], M + R[1], N); K(L + R[0], M + R[1], N + i(I.altura, 0)); }
else { K(L + R[0], M, N + R[1]); K(L + R[0], M + i(I.altura, 0), N + R[1]); }
});
}
return J.x0 === Infinity ? null : J;
}
function A(I, J) {
var K = I.slice().sort(function (N, O) { return N - O; }), L = [], M = [];
K.forEach(function (N) { if (M.length && N - M[M.length - 1] > J) { L.push(M.reduce(function (O, P) { return O + P; }, 0) / M.length); M = []; } M.push(N); });
if (M.length) L.push(M.reduce(function (N, O) { return N + O; }, 0) / M.length);
return L;
}
function B(I, J) {
var K = 0;
for (var L = 0; L < I.length; L++) if (J >= I[L].cota - l) K = L;
return K;
}
function C(I, J) {
var K = 0;
for (var L = 0; L < I.length; L++) if (J >= I[L].cota - 1e-6) K = L;
return K;
}
function D(I, J, K, L, M, N) {
var O = c(), P = null, Q = null;
g(J).forEach(function (R) { if (R && R.pts && Math.abs(i(R.base, 0) - M) < 0.3 && O.pontoEmPol([K, L], R.pts) && (Q == null || Math.abs(i(R.base, 0) - M) < Math.abs(Q - M))) Q = i(R.base, 0); });
if (Q != null) return B(I, Q + 0.05);
if (N != null && isFinite(N)) return B(I, M - N);
g(J).forEach(function (R) {
if (!R || !R.pts || !O.pontoEmPol([K, L], R.pts)) return;
var S = i(R.base, 0) + i(R.pe, 0);
if (M < i(R.base, 0) - 0.05 || M > S + 0.05) return;
if (!P || Math.abs(S - M) < Math.abs(P.teto - M)) P = { teto: S };
});
return P ? C(I, P.teto - 0.01) : B(I, M);
}
function E(I, J, K, L) {
if (K !== "janela") return null;
var M = null; g(I && I.solidos).forEach(function (P) { if (P && P.id === "pi") M = P; });
var N = (I && I.valores) || {}, O = function (P) { return P === false || P === "false"; };
if (!M || O(N.Com_pingadeira) || O(J && J.Com_pingadeira)) return null;
return { comprimento: j(i(M.dx, L)), material: h(M.material) };
}
function F(I) {
var J = I && I.tipoTelhado, K = null;
g(J && J.camadas).forEach(function (L) { if (!K && L && /telh/i.test(h(L.rotulo)) && h(L.material)) K = L; });
return K ? h(K.material) : h(J && J.rotulo);
}
function G(I, J) {
var K = c(), L = (I && I.estado) || {}, M = I && I.avaliarFam, N = J || {}, O = [];
var P = v(L, N), Q = { lista: P.lista, fase: P.fase, faseado: P.faseado, avisos: O, ambientesIgnorados: [] };
var R = { novo: 1, existente: 1, demolido: 1 };
if (!P.faseado) O.push("O modelo não tem fases (existente / demolir / construir): tudo sai como A CONSTRUIR. Marque a fase das peças para a convenção de reforma.");
Q.paredes = []; Q.pilares = []; Q.lajes = []; Q.vigas = []; Q.metais = [];
g(L.caixas).forEach(function (xa) {
if (!xa || xa.id == null) return;
var ya = P.de(xa); if (!R[ya]) return;
var za = i(xa.cy, 0) - i(xa.altura, 0) / 2;
if (xa.tipo === "parede" && i(xa.comprimento, 0) > 0 && i(xa.espessura, 0) > 0) {
if (xa.arco || xa.curva) O.push("Parede " + xa.id + " é curva: desenhada pela corda.");
Q.paredes.push({ id: String(xa.id), pts: K.retCaixa(i(xa.cx, 0), i(xa.cz, 0), xa.comprimento, xa.espessura, i(xa.rotY, 0)), cx: i(xa.cx, 0), cz: i(xa.cz, 0), comprimento: xa.comprimento, espessura: xa.espessura,
rotY: i(xa.rotY, 0), base: j(za), topo: j(za + i(xa.altura, 0)), altura: i(xa.altura, 0), status: ya, muro: u(xa), marca: h(xa.marca), tipoParede: h(xa.tipoParede),
camadas: xa.tipoParede && typeof xa.tipoParede === "object" && !xa.tipoParede.wf ? g(xa.tipoParede.camadas).map(function (Ba) { return { face: h(Ba && Ba.face), e: i(Ba && Ba.e, 0) }; }) : [], invFaces: !!xa.inverterFaces,
tipoRotulo: xa.tipoParede && typeof xa.tipoParede === "object" ? h(xa.tipoParede.rotulo) : "", seco: !!(xa.tipoParede && typeof xa.tipoParede === "object" && xa.tipoParede.seco), nucleo: xa.tipoParede && typeof xa.tipoParede === "object" ? h((g(xa.tipoParede.camadas).filter(function (Ba) { return Ba && Ba.face === "nucleo"; })[0] || {}).material) : "" });
} else if (xa.tipo === "pilar") {
Q.pilares.push({ id: String(xa.id), pts: K.retCaixa(i(xa.cx, 0), i(xa.cz, 0), i(xa.comprimento, 0.2), i(xa.espessura, 0.2), i(xa.rotY, 0)), base: j(za), topo: j(za + i(xa.altura, 0)), status: ya });
} else if (xa.tipo === "viga") {
Q.vigas.push({ id: String(xa.id), pts: K.retCaixa(i(xa.cx, 0), i(xa.cz, 0), i(xa.comprimento, 0.2), i(xa.espessura, 0.2), i(xa.rotY, 0)), base: j(za), topo: j(za + i(xa.altura, 0)), status: ya,
madeira: h(xa.material) === "madeira" || /^tec-/.test(String(xa.id)) });
} else if (xa.tipo === "metal") {
Q.metais.push(x(xa, ya, za));
} else if (xa.tipo === "laje") {
var Aa = g(xa.contorno).length >= 3 ? xa.contorno.map(function (Ba) { return [i(Ba.x, 0), i(Ba.z, 0)]; }) : K.retCaixa(i(xa.cx, 0), i(xa.cz, 0), i(xa.comprimento, 0), i(xa.espessura, 0), 0);
Q.lajes.push({ id: String(xa.id), pts: Aa, area: K.areaPol(Aa), topo: j(i(xa.cy, 0) + i(xa.altura, 0) / 2), espessura: i(xa.altura, 0), status: ya });
}
});
var S = g(N.pavimentos).filter(function (xa) { return xa && isFinite(+xa.cota); }).map(function (xa) { return { nome: h(xa.nome) || "Pavimento", cota: +xa.cota }; });
if (!S.length) {
var T = [], U = A(Q.paredes.filter(function (xa) { return !xa.muro; }).map(function (xa) { return xa.base; }), l);
if (N.pavimentosPor === "ambientes") {
var V = Q.paredes.filter(function (xa) { return !xa.muro; });
var W = {};
g(L.ambientes).forEach(function (xa) {
var ya = xa && xa.calc; if (!ya || ya.estado !== "delimitado" || g(ya.contorno).length < 3 || P.de(xa) === "demolido") return;
if (h(xa.nome) && !/^ambiente(\s*\d+)?$/i.test(h(xa.nome).trim())) return;
var za = i(ya.base, 0), Aa = ya.contorno.map(function (Ha) { return [i(Ha.x, 0), i(Ha.z, 0)]; }), Ba = false;
for (var Ca = 0; Ca < Aa.length && !Ba; Ca++) {
var Da = Aa[(Ca + 1) % Aa.length], Ea = [(Aa[Ca][0] + Da[0]) / 2, (Aa[Ca][1] + Da[1]) / 2];
Ba = V.some(function (Ha) {
if (i(Ha.base, 0) > za + 2.1 || i(Ha.topo, 0) < za + 0.5) return false;
var Ia = Math.cos(i(Ha.rotY, 0)), Ja = -Math.sin(i(Ha.rotY, 0)), Ka = Ea[0] - i(Ha.cx, 0), La = Ea[1] - i(Ha.cz, 0);
return Math.abs(Ka * Ia + La * Ja) <= i(Ha.comprimento, 0) / 2 + 0.05 && Math.abs(-Ka * Ja + La * Ia) <= i(Ha.espessura, 0) / 2 + 0.06;
});
}
var Fa = K.centroide(Aa), Ga = null;
g(L.ambientes).forEach(function (Ha) {
var Ia = Ha && Ha.calc; if (!Ia || Ha === xa || Ia.estado !== "delimitado" || g(Ia.contorno).length < 3) return;
var Ja = i(Ia.base, 0); if (Ja >= za - 0.3) return;
var Ka = null; g(L.forros).forEach(function (Na) { if (Na && Na.ambienteId === Ha.id && isFinite(+Na.cota)) Ka = +Na.cota; });
var La = (Ha.limiteSuperior != null && Ha.limiteSuperior !== "" && String(Ha.limiteSuperior) !== String(Ha.nivelId == null ? "" : Ha.nivelId)) || (typeof Ha.deslocLimite === "number" && isFinite(Ha.deslocLimite));
var Ma = Ka != null ? Ka : (La && isFinite(+Ia.topo) ? +Ia.topo : null);
if (Ma != null && Ma > za + 0.02 && K.pontoEmPol(Fa, Ia.contorno.map(function (Na) { return [i(Na.x, 0), i(Na.z, 0)]; })) && (!Ga || Ja > Ga.b)) Ga = { nome: h(Ha.nome) || "Ambiente", b: Ja, teto: Ma };
});
if (!Ba || Ga) { W[String(xa.id)] = 1; Q.ambientesIgnorados.push({ id: String(xa.id), nome: h(xa.nome) || "Ambiente", base: j(za), area: j(i(ya.area, K.areaPol(Aa))),
motivo: !Ba ? "sem nome e sem parede em volta" : "sem nome, desenhado dentro do pé-direito do \"" + Ga.nome + "\" (teto a " + Ga.teto.toFixed(2).replace(".", ",") + " m)" }); }
});
var X = g(L.ambientes).filter(function (xa) { return xa && xa.calc && xa.calc.estado === "delimitado" && g(xa.calc.contorno).length >= 3 && P.de(xa) !== "demolido" && !W[String(xa.id)]; }).map(function (xa) { return i(xa.calc.base, 0); });
T = X;
if (X.length) {
var Y = [], Z = g(L.ambientes).filter(function (xa) { return xa && xa.calc && xa.calc.estado === "delimitado" && g(xa.calc.contorno).length >= 3 && P.de(xa) !== "demolido"; });
var _ = function (xa) { return X.some(function (ya) { return Math.abs(ya - xa) <= l; }); };
var $ = function (xa) { return xa.calc.contorno.map(function (ya) { return [i(ya.x, 0), i(ya.z, 0)]; }); };
var aa = function (xa, ya) {
if (K.pontoEmPol(xa, ya)) return true;
for (var za = 0; za < ya.length; za++) { var Aa = ya[za], Ba = ya[(za + 1) % ya.length], Ca = Ba[0] - Aa[0], Da = Ba[1] - Aa[1], Ea = Ca * Ca + Da * Da, Fa = Ea > 0 ? Math.max(0, Math.min(1, ((xa[0] - Aa[0]) * Ca + (xa[1] - Aa[1]) * Da) / Ea)) : 0, Ga = xa[0] - Aa[0] - Ca * Fa, Ha = xa[1] - Aa[1] - Da * Fa; if (Ga * Ga + Ha * Ha <= 0.09) return true; }
return false;
};
g(N.pontosEle).forEach(function (xa) {
var ya = i(xa && xa.y, NaN), za = [i(xa && xa.x, 0), i(xa && xa.z, 0)]; if (!isFinite(ya) || _(ya)) return;
var Aa = Z.some(function (Ba) {
var Ca = i(Ba.calc.base, 0); if (!aa(za, $(Ba))) return false;
if (W[String(Ba.id)]) return Math.abs(Ca - ya) <= l;
return Ca < ya && ya < Ca + i(Ba.calc.altura, 2.8) - 0.3;
});
if (!Aa) Y.push(ya);
});
var ba = function (xa) {
var ya = i(xa.base, 0), za = i(xa.topo, 0), Aa = [i(xa.cx, 0), i(xa.cz, 0)];
return Z.some(function (Ba) { var Ca = i(Ba.calc.base, 0); return !W[String(Ba.id)] && ya < Ca - l && za >= Ca + 2.0 && aa(Aa, $(Ba)); });
};
var ca = V.filter(function (xa) { return i(xa.topo, 0) - i(xa.base, 0) >= 2.2 && !_(i(xa.base, 0)) && !ba(xa); }).map(function (xa) { return i(xa.base, 0); });
A(ca, l).forEach(function (xa) { if (ca.filter(function (ya) { return Math.abs(ya - xa) <= l; }).length >= 3) Y.push(xa); });
U = A(X.concat(Y), l);
}
}
if (!U.length) U = [0];
var da = []; try { da = a.BimEdit && a.BimEdit.niveisAtuais ? g(a.BimEdit.niveisAtuais()) : []; } catch (xa) { da = []; }
S = U.map(function (xa, ya) {
var za = da.filter(function (Ba) { return Ba && h(Ba.nome) && isFinite(+Ba.elevacao) && Math.abs(+Ba.elevacao - xa) <= l; }).sort(function (Ba, Ca) { return Math.abs(+Ba.elevacao - xa) - Math.abs(+Ca.elevacao - xa); })[0];
var Aa = N.pavimentosPor === "ambientes" && ya > 0 && T.length > 0 && !T.some(function (Ba) { return Math.abs(Ba - xa) <= l; });
return { nome: za ? h(za.nome) : (ya === 0 ? "Térreo" : Aa ? "Nível " + (xa >= 0 ? "+" : "-") + Math.abs(xa).toFixed(2).replace(".", ",") : "Pavimento " + (ya + 1)), cota: j(xa) };
});
}
S.sort(function (xa, ya) { return xa.cota - ya.cota; });
Q.pavimentos = S;
Q.paredes.forEach(function (xa) { xa.pav = B(S, xa.base); });
Q.pilares.forEach(function (xa) { xa.pav = B(S, xa.base); });
var ea = S.map(function (xa) { return xa.cota; });
Q.lajes.forEach(function (xa) {
var ya = xa.topo <= m + 1e-9 || ea.some(function (za) { return Math.abs(xa.topo - za) <= l; });
xa.piso = ya; xa.pav = B(S, xa.topo);
});
Q.ambientes = []; Q.ambientesSemContorno = [];
var fa = {}; Q.ambientesIgnorados.forEach(function (xa) { fa[xa.id] = 1; });
g(L.ambientes).forEach(function (xa) {
var ya = xa && xa.calc;
if (ya && (ya.estado === "redundante" || ya.estado === "naoDelimitado") && xa.ponto && isFinite(+xa.ponto.x) && isFinite(+xa.ponto.z) && P.de(xa) !== "demolido" && !fa[String(xa.id)])
Q.ambientesSemContorno.push({ id: String(xa.id), nome: h(xa.nome) || "Ambiente", estado: ya.estado, x: +xa.ponto.x, z: +xa.ponto.z, pav: B(S, i(ya.base, 0)) });
if (!ya || ya.estado !== "delimitado" || g(ya.contorno).length < 3) return;
if (fa[String(xa.id)]) return;
var za = ya.contorno.map(function (Fa) { return [i(Fa.x, 0), i(Fa.z, 0)]; }), Aa = K.centroide(za), Ba = i(ya.base, 0), Ca = null;
if (xa.faseCriada || xa.faseDemolida) Ca = P.de(xa);
if (!Ca) {
Q.lajes.forEach(function (Fa) { if (!Ca && Fa.piso && Math.abs(Fa.topo - Ba) <= 0.35 && K.pontoEmPol(Aa, Fa.pts)) Ca = Fa.status; });
}
if (!Ca) Ca = P.de(xa);
if (!R[Ca]) return;
var Da = null;
g(L.forros).forEach(function (Fa) { if (Fa && Fa.ambienteId === xa.id && isFinite(+Fa.cota)) Da = +Fa.cota; });
var Ea = Da != null ? Da - Ba : i(ya.altura, i(ya.topo, Ba) - Ba);
Q.ambientes.push({ id: String(xa.id), ponto: xa.ponto && isFinite(+xa.ponto.x) && isFinite(+xa.ponto.z) ? [+xa.ponto.x, +xa.ponto.z] : null, nome: h(xa.nome) || "Ambiente", numero: h(xa.numero || ya.numeroAuto), numeroManual: !!h(xa.numero), pts: za, area: i(ya.area, K.areaPol(za)), perimetro: i(ya.perimetro, K.perimetro(za)), cx: Aa[0], cz: Aa[1],
base: Ba, pe: j(Ea), piso: h(xa.acabPiso), parede: h(xa.acabParede), forro: h(xa.acabForro), rodape: h(xa.acabBase), params: xa.params || {}, status: Ca, pav: B(S, Ba), bbox: K.bbox(za) });
});
Q.vaos = []; Q.moveis = []; Q.luminarias = []; Q.eletricos = [];
var ga = {}, ha = []; Q.paredes.forEach(function (xa) { ga[xa.id] = xa; });
g(L.familias).forEach(function (xa) {
if (!xa || xa.id == null) return;
var ya = P.de(xa); if (!R[ya]) return;
var za = p(xa.famId), Aa = null;
try { Aa = typeof M === "function" ? M(xa.famId, xa.tipoId, xa.inst) : null; } catch (Ya) { Aa = null; }
if (!xa.host && (za === "porta" || za === "janela")) ha.push({ id: String(xa.id), nome: t(xa.famId, Aa) });
if (xa.host && (za === "porta" || za === "janela")) {
var Ba = ga[String(xa.host.id)];
if (!Ba) { O.push("Vão " + xa.id + ": a parede " + xa.host.id + " não está na fase de agora."); return; }
var Ca = Aa && Aa.abertura, Da = n[za], Ea = !(Ca && Ca.largura > 0);
var Fa = Ea ? Da.largura : Ca.largura, Ga = Ea ? Da.altura : Ca.altura, Ha = Ea ? Da.peitoril : i(Ca.peitoril, 0);
if (Ea) O.push("Vão " + xa.id + " (" + xa.famId + "): sem dimensão avaliada, usei " + Fa + " x " + Ga + " m (conferir).");
var Ia = xa.inst || {}, Ja = Ia.Abre_para_fora === true || Ia.Abre_para_fora === "true", Ka = null;
try { Ka = !Ea && e() && e().medidaFolha ? e().medidaFolha(za, Aa, Fa, Ga) : null; } catch (Ya) { Ka = null; }
var La = ""; try { La = e() && e().materialDe ? e().materialDe(Aa, Ia) : ""; } catch (Ya) { La = ""; }
Q.vaos.push({ id: String(xa.id), tipo: za, famId: xa.famId, tipoId: h(xa.tipoId), nome: t(xa.famId, Aa), parede: String(xa.host.id), x: i(xa.x, 0), z: i(xa.z, 0), rotY: i(xa.rotY, Ba.rotY),
largura: j(Fa), altura: j(Ga), peitoril: j(Ha), folha: Ka ? { largura: j(Ka.larg), altura: j(Ka.alt) } : null, dimPadrao: Ea, abreFora: Ja, abreForaDef: Ia.Abre_para_fora !== undefined && Ia.Abre_para_fora !== null && Ia.Abre_para_fora !== "", maoDireita: Ia.Mao_direita === true || Ia.Mao_direita === "true", status: ya, pav: Ba.pav, material: La || h(Ia.Material_folha || Ia.Material_marco || (Ia.$tipo && (Ia.$tipo.Material_folha || Ia.$tipo.Material_marco)) || ""), marca: h(xa.marca),
pingadeira: E(Aa, Ia, za, Fa) });
return;
}
var Ma = w(Aa, xa);
if (za === "luminaria") {
var Na = null; try { Na = f() && f().obter ? (f().olhar || f().obter)(xa.famId) : null; } catch (Ya) { Na = null; }
var Oa = (Aa && Aa.valores) || {}, Pa = null; g(Na && Na.tipos).forEach(function (Ya) { if (Ya && Ya.id === xa.tipoId) Pa = Ya; });
Q.luminarias.push({ id: String(xa.id), x: i(xa.x, 0), z: i(xa.z, 0), y: i(xa.y, 0), nome: h(xa.famId), status: ya, pav: D(S, Q.ambientes, i(xa.x, 0), i(xa.z, 0), i(xa.y, 0), isFinite(+Oa.Altura_montagem) ? +Oa.Altura_montagem : null), famId: xa.famId, tipoId: h(xa.tipoId), nomeFam: t(xa.famId, Aa), nomeTipo: Pa ? h(Pa.nome) : "",
kind: h(Na && Na.luz) || (/^ra-ilum-/.test(h(xa.famId)) ? h(xa.famId).replace(/^ra-ilum-/, "").replace(/-/g, "_") : (/spot/.test(h(Oa.Modelo)) ? "spot_embutir" : "plafon")), modelo: h(Oa.Modelo), rotY: i(xa.rotY, 0), alt: isFinite(+Oa.Altura_montagem) ? +Oa.Altura_montagem : null, comando: h(Oa.Comando), circuito: h(Oa.Circuito), circuitoQuadro: h(Oa.Circuito_quadro),
comprimento: isFinite(+Oa.Comprimento) ? +Oa.Comprimento : null, largura: isFinite(+Oa.Largura) ? +Oa.Largura : (isFinite(+Oa.Lado) ? +Oa.Lado : null) });
return;
}
if (za === "dispositivo_eletrico") {
var Qa = (Aa && Aa.valores) || {}, Ra = isFinite(+Qa.Altura_montagem) ? +Qa.Altura_montagem : null;
Q.eletricos.push({ id: String(xa.id), famId: xa.famId, tipoId: h(xa.tipoId), tipo: /interruptor/.test(h(xa.famId)) ? "interruptor" : (/tomada/.test(h(xa.famId)) ? "tomada" : "dispositivo"), nome: t(xa.famId, Aa),
x: i(xa.x, 0), z: i(xa.z, 0), alt: Ra, rotY: i(xa.rotY, 0), modulos: i(Qa.Modulos, 1), sub: h(Qa.Tipo_interruptor || (Qa.Corrente_A ? "2P+T " + Qa.Corrente_A + " A" : "")), comandos: h(Qa.Comandos), status: ya, pav: B(S, i(xa.y, 0)), origem: "familia" });
return;
}
if (za === "pilar" || za === "viga" || za === "dispositivo_eletrico" || za === "equipamento_eletrico") return;
if (!Ma) return;
var Sa = []; g(Aa && Aa.solidos).forEach(function (Ya) { var Za = h(Ya && Ya.material); if (Za && Sa.indexOf(Za) < 0 && Sa.length < 8) Sa.push(Za); });
var Ta = [], Ua = null; try { Ua = f() && f().obter ? (f().olhar || f().obter)(xa.famId) : null; } catch (Ya) { Ua = null; }
g(Aa && Aa.solidos).slice(0, 160).forEach(function (Ya) { var Za = z(Ya); if (Za) Ta.push({ x0: j(Za.x0), x1: j(Za.x1), y0: j(Za.y0), y1: j(Za.y1), z0: j(Za.z0), z1: j(Za.z1), mat: h(Ya.material || Ya.nome) }); });
var Va = {}; Object.keys((Aa && Aa.valores) || {}).forEach(function (Ya) { var Za = Aa.valores[Ya]; if (typeof Za === "string" || typeof Za === "number" || typeof Za === "boolean") Va[Ya] = Za; });
var Wa = g(Ua && Ua.parametros).filter(function (Ya) { return Ya && Ya.tipoDado === "material"; }).map(function (Ya) { return Ya.nome; });
var Xa = g(Ua && Ua.parametros).some(function (Ya) { return Ya && Ya.nome === "Aberto"; });
Q.moveis.push({ id: String(xa.id), famId: xa.famId, tipoId: h(xa.tipoId), nome: t(xa.famId, Aa), categoria: za, pts: Ma, pecas: Ta, valores: Va, parMat: Wa, temEstado: Xa, inst: xa.inst || {}, caixaLocal: (Aa && Aa.caixa) || null, h0: j(i(xa.y, 0) + i(Aa && Aa.caixa && Aa.caixa.y0, 0)), h1: j(i(xa.y, 0) + i(Aa && Aa.caixa && Aa.caixa.y1, 0)), mats: Sa, simbolo: (Aa && Aa.simboloPlanta) || null, x: i(xa.x, 0), z: i(xa.z, 0), y: i(xa.y, 0), rotY: i(xa.rotY, 0), status: ya, pav: B(S, i(xa.y, 0)),
solidos: g(Aa && Aa.solidos).slice(0, 40).map(function (Ya) { return { forma: Ya.forma, x: Ya.x, y: Ya.y, z: Ya.z, dx: Ya.dx, dy: Ya.dy, dz: Ya.dz, raio: Ya.raio, altura: Ya.altura, eixo: Ya.eixo, material: Ya.material, cor: Ya.cor }; }) });
});
var ia = (I && I.codigosEsq) || null, ja = {}, ka = [], la = {}, ma = {}, na = { porta: 0, janela: 0 }, oa = {};
try { if (!ia) ia = e() && e().codigos ? e().codigos(L, { avaliarFam: M, deps: { categoriaFam: I && typeof I.categoriaFam === "function" ? function (xa) { return I.categoriaFam(xa) || p(xa); } : p } }) : null; } catch (xa) { ia = null; }
Q.codigosEsq = ia;
ha.forEach(function (xa) { O.push("A esquadria " + ((ia && ia[xa.id] && ia[xa.id].marca) || xa.id) + " (" + xa.nome + ") não está numa parede: sai na planta, mas não entra no quadro de esquadrias desta prancha."); });
var pa = e() && e().recadoPorPeca ? e().recadoPorPeca(Q.vaos.map(function (xa) { return (ia && ia[xa.id]) || {}; })) : ""; if (pa) O.push(pa);
Q.vaos.forEach(function (xa) { if (ia && ia[xa.id] && ia[xa.id].marca) { xa.cod = ia[xa.id].marca; la[xa.cod.toUpperCase()] = 1; } });
Q.vaos.forEach(function (xa) {
var ya = [xa.tipo, xa.famId, xa.tipoId, xa.largura, xa.altura, xa.peitoril].join("|");
function za() { return (xa.tipo === "porta" ? "P" : "J") + (na[xa.tipo] < 10 ? "0" : "") + na[xa.tipo]; }
if (!xa.cod) { if (!ma[ya]) { do { na[xa.tipo]++; } while (la[za()]); ma[ya] = za(); } xa.cod = ma[ya]; }
var Aa = xa.cod + "|" + (ia && ia[xa.id] ? ia[xa.id].chave : ya), Ba = ja[Aa];
if (!Ba) {
Ba = ja[Aa] = { cod: xa.cod, tipo: xa.tipo, famId: xa.famId, nome: xa.nome, largura: xa.largura, altura: xa.altura, peitoril: xa.peitoril, folha: xa.folha, material: xa.material, dimPadrao: xa.dimPadrao, qtd: { novo: 0, existente: 0, demolido: 0 }, ids: [] }; ka.push(Ba);
if (oa[xa.cod]) { if (oa[xa.cod] !== true) O.push("A marca " + xa.cod + " está em esquadrias de modelo ou medida diferente: confira o campo Marca em Propriedades."); oa[xa.cod] = true; } else oa[xa.cod] = 1;
}
Ba.qtd[xa.status] = (Ba.qtd[xa.status] || 0) + 1; Ba.ids.push(xa.id); if (!Ba.material) Ba.material = xa.material;
});
var qa = e() && e().ordemMarca ? e().ordemMarca : function (xa, ya) { return xa < ya ? -1 : xa > ya ? 1 : 0; };
Q.esquadrias = ka.slice().sort(function (xa, ya) { return xa.tipo === ya.tipo ? qa(xa.cod, ya.cod) || ka.indexOf(xa) - ka.indexOf(ya) : (xa.tipo === "porta" ? -1 : 1); });
Q.telhados = g(L.telhados).filter(function (xa) { return xa && xa.ok !== false && g(xa.contorno).length >= 3; }).map(function (xa) {
var ya = P.de(xa); if (!R[ya]) return null;
return { id: String(xa.id), pts: xa.contorno.map(function (za) { return [i(za.x, 0), i(za.z, 0)]; }), beiral: i(xa.beiral, 0), inclinacao: i(xa.inclinacao, 0), area: i(xa.area, 0), areaProjecao: i(xa.areaProjecao, 0), cumeeira: i(xa.cumeeira, 0),
pBeiral: (function () { var za = g(xa.arestasCalc).map(function (Aa) { return Aa && Aa.beiral && Aa.beiral.a ? [i(Aa.beiral.a.x, 0), i(Aa.beiral.a.z, 0)] : null; }); return za.length >= 3 && za.every(function (Aa) { return !!Aa; }) ? za : null; })(),
espigao: i(xa.espigao, 0), rincao: i(xa.rincao, 0), nAguas: i(xa.nAguas, 0), cotaCumeeira: i(xa.cotaCumeeira, 0), cotaApoio: i(xa.cotaApoio, 0), madeira: (xa.calcMadeira ? { preliminar: !!xa.calcMadeira.preliminar, semSolucao: !!xa.calcMadeira.semSolucao, sistema: h(xa.calcMadeira.sistema), motivo: h(g(xa.calcMadeira.motivos)[0]) } : null), tipo: h(xa.tipoTelhado && xa.tipoTelhado.rotulo), material: F(xa), aguas: g(xa.aguasCalc), arestas: g(xa.arestasCalc), status: ya };
}).filter(function (xa) { return !!xa; });
Q.bordas = g(L.bordas);
Q.cobertura = { platibandas: [], bordas: [], calhasEmbutidas: [], rufosEncontro: [] };
function ra(xa) { return [i(xa && xa.x, 0), i(xa && xa.z, 0)]; }
g(L.platibandas).forEach(function (xa) {
if (!xa || xa.ok === false) return; var ya = P.de(xa); if (!R[ya]) return;
var za = []; g(xa.camadas).forEach(function (Aa) { var Ba = h(Aa && (Aa.material || Aa.rotulo)); if (Ba && za.indexOf(Ba) < 0) za.push(Ba); });
Q.cobertura.platibandas.push({ id: String(xa.id), telhado: String(xa.telhado), status: ya, material: za.join(" / "), faseCriada: h(xa.faseCriada), base: i(xa.base, 0), topo: i(xa.topo, 0), espessura: i(xa.espessuraEf, i(xa.espessura, 0)), comprimento: i(xa.comprimento, 0),
segs: g(xa.segs).map(function (Aa) { return { quad: g(Aa.quad).map(ra), a: ra(Aa.a), b: ra(Aa.b), comprimento: i(Aa.comprimento, 0) }; }),
rufoCapa: xa.rufoCapa ? { comprimento: i(xa.rufoCapa.comprimento, 0), corteM: isFinite(+xa.rufoCapa.corteM) ? +xa.rufoCapa.corteM : null, descricao: h(xa.rufoCapa.sinapi && xa.rufoCapa.sinapi.descricao) } : null,
contraRufo: xa.contraRufo ? { comprimento: i(xa.contraRufo.comprimento, 0), descricao: h(xa.contraRufo.sinapi && xa.contraRufo.sinapi.descricao) } : null });
});
g(L.bordas).forEach(function (xa) {
if (!xa || xa.ok === false) return; var ya = P.de(xa); if (!R[ya]) return;
Q.cobertura.bordas.push({ id: String(xa.id), tipoBorda: h(xa.tipoBorda), telhado: String(xa.telhado), status: ya, comprimento: i(xa.comprimento, 0), area: i(xa.area, 0), largura: i(xa.larguraEf, 0), altura: i(xa.alturaEf, 0),
segs: g(xa.segs).map(function (za) { return { a: [i(za.a && za.a.x, 0), i(za.a && za.a.y, 0), i(za.a && za.a.z, 0)], b: [i(za.b && za.b.x, 0), i(za.b && za.b.y, 0), i(za.b && za.b.z, 0)] }; }) });
});
g(L.calhasEmbutidas).forEach(function (xa) {
if (!xa || xa.ok === false) return; var ya = P.de(xa); if (!R[ya]) return;
Q.cobertura.calhasEmbutidas.push({ id: String(xa.id), telhado: String(xa.telhado), status: ya, comprimento: i(xa.comprimento, 0), largura: i(xa.larguraEf, 0), altura: i(xa.alturaEf, 0), material: h(xa.material) });
});
g(L.rufosEncontro).forEach(function (xa) {
if (!xa || xa.ok === false) return; var ya = P.de(xa); if (!R[ya]) return;
var za = 0; g(xa.pecasRufo).forEach(function (Aa) { za += i(Aa && Aa.comprimento, 0); });
Q.cobertura.rufosEncontro.push({ id: String(xa.id), status: ya, comprimentoRufo: i(xa.comprimentoRufo, 0), comprimentoPecas: za, comprimentoContra: i(xa.comprimentoContra, 0), material: h(xa.chapa) });
});
Q.forros = g(L.forros).filter(function (xa) { return xa && xa.ok !== false && g(xa.contorno).length >= 3; }).map(function (xa) {
var ya = P.de(xa); if (!R[ya]) return null;
return { id: String(xa.id), pts: xa.contorno.map(function (za) { return [i(za.x, 0), i(za.z, 0)]; }), cota: i(xa.cota, 0), tipo: h(xa.tipoForro && xa.tipoForro.rotulo), tipoId: h(xa.tipoId), area: i(xa.area, 0), ambienteId: h(xa.ambienteId), inclinacao: i(xa.inclinacao, 0), sanca: xa.sanca || null, status: ya };
}).filter(function (xa) { return !!xa; });
Q.fundacoes = g(L.fundacoes).filter(function (xa) { return xa && xa.ok !== false && g(xa.planta).length >= 3; }).map(function (xa) {
var ya = P.de(xa); if (!R[ya]) return null;
return { id: String(xa.id), tipo: h(xa.tipoFundacao), pts: xa.planta.map(function (za) { return [i(za.x, 0), i(za.z, 0)]; }), topo: i(xa.cotaTopo, 0), base: i(xa.cotaFundo, i(xa.cotaTopo, 0) - i(xa.altura, 0)),
estacas: g(xa.estacas).map(function (za) { return { x: i(za.x, 0), z: i(za.z, 0) }; }), dEstaca: i(xa.diametroEf, i(xa.diametro, 0)), ponta: isFinite(+xa.cotaPontaEstacas) ? +xa.cotaPontaEstacas : null, status: ya };
}).filter(function (xa) { return !!xa; });
Q.caimentos = g(L.coberturas).filter(function (xa) { return xa && g(xa.planos).length === 1; }).map(function (xa) {
var ya = P.de(xa); if (!R[ya]) return null;
var za = xa.planos[0], Aa = i(za.rotX, 0) > 0 ? 1 : -1, Ba = Math.abs(Math.sin(i(za.rotY, 0))) > 0.5;
return { id: String(xa.id), x0: i(xa.x0, 0), z0: i(xa.z0, 0), x1: i(xa.x1, 0), z1: i(xa.z1, 0), dir: Ba ? [Aa, 0] : [0, Aa], pct: i(xa.inclinacao, 0), status: ya };
}).filter(function (xa) { return !!xa; });
Q.calhas = [];
g(L.calhasEmbutidas).forEach(function (xa) {
g(xa && xa.segs).forEach(function (ya) {
if (g(ya.quad).length >= 3) Q.calhas.push({ id: String(xa.id), pts: ya.quad.map(function (za) { return [i(za.x, 0), i(za.z, 0)]; }), base: i(ya.yFundo, 0), topo: i(ya.yBorda, 0), status: "novo" });
});
});
Q.tubosAparentes = g(L.instalacoes && L.instalacoes.trechos).filter(function (xa) {
return xa && xa.p1 && xa.p2 && /^(tel-calha|AP-AT-|AF-ALIM-|VE-PRIM-|vprim-|bar-caixa1-(extravasor|limpeza))/.test(String(xa.id)) && Math.max(i(xa.p1.y, 0), i(xa.p2.y, 0)) > 0.05;
}).map(function (xa) { return { id: String(xa.id), sistema: h(xa.sistema), dn: i(xa.dn, 50), a: [i(xa.p1.x, 0), i(xa.p1.y, 0), i(xa.p1.z, 0)], b: [i(xa.p2.x, 0), i(xa.p2.y, 0), i(xa.p2.z, 0)] }; });
g(L.instalacoes && L.instalacoes.pecas).forEach(function (xa) {
if (!xa || xa.sistema !== "eletrica" || !/^caixa_4x[24]$/.test(h(xa.peca))) return;
var ya = i(xa.x, NaN), za = i(xa.z, NaN); if (!isFinite(ya) || !isFinite(za)) return;
if (Q.eletricos.some(function (Ba) { return Math.abs(Ba.x - ya) < 0.06 && Math.abs(Ba.z - za) < 0.06; })) return;
var Aa = isFinite(+xa.alturaPiso) && xa.alturaPiso !== null ? +xa.alturaPiso : i(xa.y, NaN);
Q.eletricos.push({ id: String(xa.id), famId: "", tipoId: "", tipo: "caixa", nome: h(xa.peca) === "caixa_4x4" ? "Caixa 4x4" : "Caixa 4x2", x: ya, z: za, alt: isFinite(Aa) ? Aa : null, rotY: i(xa.rotY, 0), modulos: 1, sub: "", comandos: "", status: "novo", pav: B(S, i(xa.y, 0)), origem: "instalacao" });
});
Q.sancas = g(L.sancas).filter(function (xa) { return xa && xa.ok; }).map(function (xa) { return { id: String(xa.id), forro: String(xa.forro), recuo: i(xa.recuoEf, i(xa.recuo, 0)), profundidade: i(xa.profundidade, 0), comprimento: i(xa.comprimento, 0), luz: !!xa.luz }; });
var sa = L.terreno || {}, ta = g(sa.divisas).filter(function (xa) { return xa && xa.ok !== false && g(xa.contorno).length >= 3; })[0] || null;
Q.terreno = {
divisa: ta ? { id: String(ta.id), nome: h(ta.nome), pts: ta.contorno.map(function (xa) { return [i(xa.x, 0), i(xa.z, 0)]; }), area: i(ta.area, 0), perimetro: i(ta.perimetro, 0), segmentos: g(ta.segmentos) } : null,
subregioes: g(sa.subregioes).filter(function (xa) { return xa && g(xa.contorno).length >= 3; }).map(function (xa) { return { id: String(xa.id), nome: h(xa.nome), material: h(xa.material), pts: xa.contorno.map(function (ya) { return [i(ya.x, 0), i(ya.z, 0)]; }) }; }),
topos: g(sa.topos).filter(function (xa) { return xa && g(xa.pontos).length >= 3; }).map(function (xa) { return { id: String(xa.id), nome: h(xa.nome), pontos: xa.pontos.map(function (ya) { return { x: i(ya.x, 0), z: i(ya.z, 0), y: i(ya.y, 0) }; }) }; }),
componentes: g(sa.componentes).map(function (xa) { return { id: String(xa.id), tipo: h(xa.tipoComp), rotulo: h(xa.rotulo), x: i(xa.x, 0), z: i(xa.z, 0), altura: i(xa.alturaEf || xa.altura, 0) }; }),
norte: sa.implantacao && isFinite(+sa.implantacao.anguloNorte) ? +sa.implantacao.anguloNorte : 0
};
var ua = [], va = [];
function wa(xa) { g(xa).forEach(function (ya) { ua.push(ya[0]); va.push(ya[1]); }); }
Q.paredes.forEach(function (xa) { if (!xa.muro) wa(xa.pts); }); Q.lajes.forEach(function (xa) { wa(xa.pts); }); Q.telhados.forEach(function (xa) { wa(xa.pts); });
Q.caixa = ua.length ? [Math.min.apply(null, ua), Math.min.apply(null, va), Math.max.apply(null, ua), Math.max.apply(null, va)] : [0, 0, 1, 1];
return Q;
}
var H = { extrair: G, caixaSolido: z, categoriaFam: p, ehMuro: u, nomeFam: t, nomeLegivelFam: s, pegadaFamilia: w, DIM_PADRAO: n, TOL_PAV: l, TOL_TERREO: m };
a.ArqModelo = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
