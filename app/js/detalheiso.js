/*RA:3c1ba4c968ad17d0ba3f703bbd8e8732:7182060b5a81cf8a0b8e3083ee68c7d1*/
(function (a) {
"use strict";
function b(y, z) {
if (a[y]) return a[y];
if (typeof require === "function") { try { return require(z); } catch (A) { return null; } }
return null;
}
function c() { return b("DetalheCorte", "./detalhecorte.js"); }
var d = 1e-6, e = 2.5, f = 0.12;
var g = 35.2644;
var h = [{ giro: 45, rotulo: "Sudeste" }, { giro: 135, rotulo: "Nordeste" }, { giro: 225, rotulo: "Noroeste" }, { giro: 315, rotulo: "Sudoeste" }];
var i = ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial"];
var j = { agua_fria: "água fria", agua_quente: "água quente", esgoto: "esgoto", ventilacao: "ventilação", pluvial: "pluvial" };
var k = [{ id: "", rotulo: "Tudo junto" }, { id: "agua_fria", rotulo: "Água fria" }, { id: "agua_quente", rotulo: "Água quente" }, { id: "esgoto", rotulo: "Esgoto" },
{ id: "ventilacao", rotulo: "Ventilação" }, { id: "esgoto+ventilacao", rotulo: "Esgoto e ventilação" }, { id: "pluvial", rotulo: "Pluvial" }];
var l = [{ id: "nomes", rotulo: "Nomes e diâmetros" }, { id: "comprimentos", rotulo: "Comprimentos" }, { id: "alturas", rotulo: "Alturas do piso" },
{ id: "caimento", rotulo: "Caimento (esgoto e pluvial)" }, { id: "pressao", rotulo: "Pressão (água fria e quente)" }];
function m(y) { return Array.isArray(y) ? y : []; }
function n(y, z) { y = Number(y); return isFinite(y) ? y : z; }
function o(y) { return Math.round(y * 1e4) / 1e4; }
function p(y) { return y == null ? "" : String(y); }
function q(y, z, A) { return y < z ? z : (y > A ? A : y); }
function r(y, z) { return Number(y).toFixed(z).replace(".", ","); }
function s(y) { return { x0: Math.min(+y.x0, +y.x1), x1: Math.max(+y.x0, +y.x1), z0: Math.min(+y.z0, +y.z1), z1: Math.max(+y.z0, +y.z1) }; }
function t(y) { return y && typeof y === "object" && !Array.isArray(y) ? y : {}; }
var u = {
INCL_ISO: g, CANTOS: h, SIS: i, OPCOES: k, GRUPOS: l,
listaDe: function (y) {
var z = Array.isArray(y) ? y : p(y).split("+"), A = [];
i.forEach(function (B) { if (z.indexOf(B) >= 0) A.push(B); });
return A.length === i.length ? [] : A;
},
idDe: function (y) { return this.listaDe(y).join("+"); },
nomeSistemas: function (y) {
var z = this.listaDe(y).map(function (A) { return j[A]; });
return z.length > 1 ? z.slice(0, -1).join(", ") + " e " + z[z.length - 1] : (z[0] || "");
},
nomeVista: function (y, z) { var A = this.nomeSistemas(z); return "Detalhe " + y + " - Isométrico" + (A ? " " + A : ""); },
normAjustes: function (y) {
y = t(y);
var z = { giro: o(((n(y.giro, 45) % 360) + 360) % 360), incl: o(q(n(y.incl, g), 0, 90)), sis: this.listaDe(y.sis), par: {}, corte: null, grupos: {}, aj: {} };
var A = t(y.par);
Object.keys(A).slice(0, 80).forEach(function (G) { z.par[G] = A[G] ? 1 : 0; });
if (y.corte) {
var B = {}, C = t(y.corte), D = false;
["h", "o", "l", "n", "s"].forEach(function (G) { if (C[G] != null && C[G] !== "" && isFinite(+C[G])) { B[G] = o(G === "h" ? q(+C[G], 0.05, 30) : q(+C[G], -20, 20)); D = true; } });
if (D) z.corte = B;
}
var E = t(y.grupos);
l.forEach(function (G) { z.grupos[G.id] = E[G.id] === false || E[G.id] === 0 ? 0 : 1; });
var F = t(y.aj);
Object.keys(F).slice(0, 400).forEach(function (G) {
var H = t(F[G]), I = {}, J = false;
if (H.dx != null && isFinite(+H.dx) && H.dy != null && isFinite(+H.dy) && (+H.dx || +H.dy)) { I.dx = o(+H.dx); I.dy = o(+H.dy); J = true; }
if (H.texto != null && H.texto !== "") { I.texto = p(H.texto).slice(0, 200); J = true; }
if (H.apagada) { I.apagada = 1; J = true; }
if (J) z.aj[G] = I;
});
return z;
},
camara: function (y, z) {
var A = n(y, 45) * Math.PI / 180, B = q(n(z, g), 0, 90) * Math.PI / 180;
var C = [Math.cos(B) * Math.sin(A), Math.sin(B), Math.cos(B) * Math.cos(A)], D = [Math.cos(A), 0, -Math.sin(A)];
var E = [C[1] * D[2] - C[2] * D[1], C[2] * D[0] - C[0] * D[2], C[0] * D[1] - C[1] * D[0]];
return { giro: y, incl: z, sx: C[0] >= 0 ? 1 : -1, sz: C[2] >= 0 ? 1 : -1, V: C, R: D, U: E, Vh: [Math.sin(A), Math.cos(A)],
x: function (F) { return F.x * D[0] + F.y * D[1] + F.z * D[2]; },
y: function (F) { return -(F.x * E[0] + F.y * E[1] + F.z * E[2]); },
prof: function (F) { return -(F.x * C[0] + F.y * C[1] + F.z * C[2]); } };
},
giroInicial: function (y, z, A) {
var B = c().camaraIso(y, s(z), A);
return o(((Math.atan2(B.sx, B.sz) * 180 / Math.PI) + 360) % 360);
},
filtrarRede: function (y, z) {
var A = this.listaDe(z);
if (!A.length || !y) return y;
function B(D) { return D && A.indexOf(D.sistema) >= 0; }
var C = {}; m(y.trechos).forEach(function (D) { C[D.id] = D.sistema; });
return { trechos: m(y.trechos).filter(B), conexoes: m(y.conexoes).filter(B), pecas: m(y.pecas).filter(B), acessorios: m(y.acessorios).filter(B),
ligacoes: m(y.ligacoes).filter(function (D) { return A.indexOf(C[D.trecho]) >= 0; }) };
},
sistemasNaRegiao: function (y, z) {
var A = c().pecasNoRet(y, z), B = {};
A.trechos.forEach(function (C) { B[C.t.sistema] = 1; });
A.pecas.forEach(function (C) { B[C.o.sistema] = 1; });
return i.filter(function (C) { return B[C]; });
},
paredesPerto: function (y, z, A) {
z = s(z);
var B = A ? s(A) : z, C = (z.x0 + z.x1) / 2, D = (z.z0 + z.z1) / 2, E = [];
m(y && y.caixas).forEach(function (F) {
if (!F || F.tipo !== "parede" || F.arco) return;
var G = Math.abs(Math.cos(n(F.rotY, 0))) > 0.7, H = n(F.comprimento, 0) / 2, I = n(F.espessura, 0) / 2;
var J = F.cx - (G ? H : I), K = F.cx + (G ? H : I), L = F.cz - (G ? I : H), M = F.cz + (G ? I : H);
var N = Math.min(K, B.x1) - Math.max(J, B.x0), O = Math.min(M, B.z1) - Math.max(L, B.z0);
if (G ? !(N > 0.05 && F.cz > B.z0 - 0.15 && F.cz < B.z1 + 0.15) : !(O > 0.05 && F.cx > B.x0 - 0.15 && F.cx < B.x1 + 0.15)) return;
var P = G ? F.cz - D : F.cx - C, Q = (G ? z.z1 - z.z0 : z.x1 - z.x0) / 2;
var R = Math.abs(P) < Q - 0.25 ? "do meio" : (G ? (P < 0 ? "norte" : "sul") : (P < 0 ? "oeste" : "leste"));
E.push({ id: F.id, emX: G, lado: R, fora: G ? [0, P < 0 ? -1 : 1] : [P < 0 ? -1 : 1, 0], x0: J, x1: K, z0: L, z1: M,
y0: n(F.cy, 0) - n(F.altura, 0) / 2, y1: n(F.cy, 0) + n(F.altura, 0) / 2, comprimento: n(F.comprimento, 0) });
});
return E;
},
paredesVistas: function (y, z, A) {
A = t(A);
return m(y).map(function (B) {
var C = B.fora[0] * z.Vh[0] + B.fora[1] * z.Vh[1] < 0.05 || z.incl > 89;
var D = A[B.id] == null ? C : !!A[B.id];
var E = {}; Object.keys(B).forEach(function (F) { E[F] = B[F]; }); E.auto = C; E.vis = D; E.manual = A[B.id] != null;
return E;
});
},
folgaAuto: function (y) {
var z = y.Vh[0], A = y.Vh[1];
return { o: z > -0.05 ? 0.12 : 0, l: z < 0.05 ? 0.12 : 0, n: A > -0.05 ? 0.12 : 0, s: A < 0.05 ? 0.12 : 0 };
},
planejar: function (y) {
y = y || {};
var z = c();
if (!z) return { ok: false, motivo: "O desenho do detalhe não carregou." };
if (!y.ret) return { ok: false, motivo: "Desenhe o retângulo na planta." };
var A = s(y.ret);
if (A.x1 - A.x0 < 0.1 || A.z1 - A.z0 < 0.1) return { ok: false, motivo: "Região pequena demais: marque dois cantos mais afastados." };
var B = this.normAjustes(y.aj), C = this.camara(B.giro, B.incl);
var D = this.filtrarRede(y.R, B.sis), E = z.pecasNoRet(D, A);
if (B.sis.length && !E.trechos.length && !E.pecas.length) {
var F = this.sistemasNaRegiao(y.R, A);
return { ok: false, semSistema: true, motivo: "Nesta região não há tubulação de " + this.nomeSistemas(B.sis) + ". " +
(F.length ? "Aqui há " + this.nomeSistemas(F) + ": marque outra região ou escolha outro sistema." : "Marque a região onde passam os tubos.") };
}
var G = z.lajeSob(y.estado, A, Number(y.piso)), H = G ? G.topo : n(y.piso, 0), I = n(y.teto, H + 3);
var J = z.faixaDe({ piso: H, teto: I, loucas: y.loucas }, A, E), K = J.base;
m(D && D.ligacoes).forEach(function (ka) {
if (!ka || ka.tipo !== "aparelho" || !(ka.x >= A.x0 && ka.x <= A.x1 && ka.z >= A.z0 && ka.z <= A.z1)) return;
if (ka.y <= I && ka.y + 0.15 > J.topo) J.topo = Math.min(I, ka.y + 0.15);
});
var L = z.pecasNoRet(D, { x0: A.x0 - f, x1: A.x1 + f, z0: A.z0 - f, z1: A.z1 + f });
var M = this.paredesPerto(y.estado, A, A).reduce(function (ka, la) { return Math.max(ka, la.y1); }, -Infinity), N = Math.min(I, M > H ? M : I);
["agua_fria", "agua_quente"].forEach(function (ka) {
var la = m(L.trechos).filter(function (na) { return !na.vertical && na.t.sistema === ka && Math.abs(na.b.x - na.a.x) + Math.abs(na.b.z - na.a.z) >= 0.2; }).map(function (na) { return Math.max(na.a.y, na.b.y); });
if (!la.length || la.some(function (na) { return na <= J.topo; })) return;
var ma = Math.min.apply(null, la); if (ma <= N) J.topo = Math.min(I, ma + 0.15);
});
var O = B.corte || {}, P = O.h != null ? O.h : J.topo - H, Q = Math.max(J.topo, H + P);
var R = this.folgaAuto(C);
var S = { x0: A.x0 - (O.o > 0 ? O.o : 0), x1: A.x1 + (O.l > 0 ? O.l : 0), z0: A.z0 - (O.n > 0 ? O.n : 0), z1: A.z1 + (O.s > 0 ? O.s : 0) };
var T = this.paredesVistas(this.paredesPerto(y.estado, A, S), C, B.par);
T.forEach(function (ka) { if (ka.vis && ka.lado !== "do meio") R[ka.fora[0] < 0 ? "o" : ka.fora[0] > 0 ? "l" : ka.fora[1] < 0 ? "n" : "s"] = 0.12; });
var U = { x0: A.x0 - f, x1: A.x1 + f, z0: A.z0 - f, z1: A.z1 + f };
var V = { x0: A.x0 - (O.o != null ? O.o : R.o), x1: A.x1 + (O.l != null ? O.l : R.l), z0: A.z0 - (O.n != null ? O.n : R.n), z1: A.z1 + (O.s != null ? O.s : R.s) };
if (V.x1 - V.x0 < 0.05) V.x1 = V.x0 + 0.05;
if (V.z1 - V.z0 < 0.05) V.z1 = V.z0 + 0.05;
var W = [U.x0, K, U.z0], X = [U.x1, Q, U.z1];
var Y = [V.x0, K, V.z0], Z = [V.x1, H + P, V.z1];
var _ = [Math.min(W[0], Y[0]), K, Math.min(W[2], Y[2])], $ = [Math.max(X[0], Z[0]), Math.max(X[1], Z[1]), Math.max(X[2], Z[2])];
T.forEach(function (ka) {
var la = { x0: Math.max(ka.x0, V.x0), x1: Math.min(ka.x1, V.x1), z0: Math.max(ka.z0, V.z0), z1: Math.min(ka.z1, V.z1), y0: Math.max(ka.y0, K), y1: Math.min(ka.y1, H + P) };
ka.caixa = la.x1 - la.x0 > 0.005 && la.z1 - la.z0 > 0.005 && la.y1 - la.y0 > 0.005 ? la : null;
ka.poly = ka.caixa ? u.contorno(ka.caixa, C) : null;
});
var aa = T.filter(function (ka) { return ka.vis && ka.caixa; });
var ba = { x0: U.x0, x1: U.x1, z0: U.z0, z1: U.z1 }, ca = z.naAltura(z.pecasNoRet(D, ba), K, Q);
var da = [], ea = [];
function fa(ka, la, ma, na) { var oa = { x: ka, y: la, z: ma }, pa = C.x(oa), qa = C.y(oa); da.push(pa - na, pa + na); ea.push(qa - na, qa + na); }
function ga(ka, la, ma, na, oa, pa) { [ka, la].forEach(function (qa) { [ma, na].forEach(function (ra) { [oa, pa].forEach(function (sa) { fa(qa, ra, sa, 0); }); }); }); }
ga(_[0], $[0], K, H, _[2], $[2]);
aa.forEach(function (ka) { var la = ka.caixa; ga(la.x0, la.x1, la.y0, la.y1, la.z0, la.z1); });
ca.trechos.forEach(function (ka) { fa(ka.a.x, ka.a.y, ka.a.z, 0.08); fa(ka.b.x, ka.b.y, ka.b.z, 0.08); });
ca.pecas.forEach(function (ka) { fa(ka.p.x, ka.p.y, ka.p.z, 0.1); });
z.loucasNoRet(y.loucas, ba).forEach(function (ka) {
ga(q(ka.x0, U.x0, U.x1), q(ka.x1, U.x0, U.x1), q(ka.y0, K, Q), q(ka.y1, K, Q), q(ka.z0, U.z0, U.z1), q(ka.z1, U.z0, U.z1));
});
var ha = { x0: o(Math.min.apply(null, da) - 0.02), y0: o(Math.min.apply(null, ea) - 0.02), x1: o(Math.max.apply(null, da) + 0.02), y1: o(Math.max.apply(null, ea) + 0.02) };
var ia = z.escalaDe(y.escala, ha.x1 - ha.x0, ha.y1 - ha.y0);
var ja = { ok: true, motivo: "", piso: o(H), base: o(K), topo: o(Q), alturaParede: o(P), recorte: ha, escala: ia,
cam: C, ajustes: B, ret: A, paredes: T, caixaPar: V, caixaTubo: U, dentro: ca,
parCortes: aa.map(function (ka) { var la = ka.caixa; return { x0: o(la.x0), x1: o(la.x1), y0: o(la.y0), y1: o(la.y1), z0: o(la.z0), z1: o(la.z1) }; }),
iso: { sx: C.sx, sz: C.sz, V: C.V, R: C.R, U: C.U, min: _.map(o), max: $.map(o), tMin: W.map(o), tMax: X.map(o), pMin: Y.map(o), pMax: Z.map(o),
paredes: aa.map(function (ka) { return ka.id; }), sis: B.sis },
itens: [], faltas: [] };
if (!y.semAnotacoes) this.anotar(y, ja, D, G);
return ja;
},
contorno: function (y, z) {
var A = [];
[y.x0, y.x1].forEach(function (D) { [y.y0, y.y1].forEach(function (E) { [y.z0, y.z1].forEach(function (F) { var G = { x: D, y: E, z: F }; A.push([z.x(G), z.y(G)]); }); }); });
A.sort(function (D, E) { return D[0] - E[0] || D[1] - E[1]; });
function B(D, E, F) { return (E[0] - D[0]) * (F[1] - D[1]) - (E[1] - D[1]) * (F[0] - D[0]); }
function C(D) { var E = []; D.forEach(function (F) { while (E.length > 1 && B(E[E.length - 2], E[E.length - 1], F) <= 1e-12) E.pop(); E.push(F); }); E.pop(); return E; }
return C(A).concat(C(A.slice().reverse())).map(function (D) { return [o(D[0]), o(D[1])]; });
},
hash: function (y) { var z = 5381; y = p(y); for (var A = 0; A < y.length; A++) z = ((z * 33) ^ y.charCodeAt(A)) >>> 0; return z.toString(36); },
idItem: function (y, z) { return "di|" + y + "|" + this.hash(z); },
anotar: function (y, z, A, B) {
var C = this, D = c(), E = z.cam, F = z.recorte, G = z.escala, H = G / 1000, I = e * H, J = z.ajustes.grupos, K = z.ajustes.aj;
var L = z.dentro, M = z.piso, N = y.dados || {}, O = z.caixaTubo;
function P(sa) { return [E.x(sa), E.y(sa)]; }
function Q(sa) { return !!(K[sa] && K[sa].apagada); }
function R(sa, ta) { return K[sa] && K[sa].texto ? K[sa].texto : ta; }
var S = [], T = {}, U = {}, V = {};
function W(sa, ta, ua, va) {
if (Q(sa) || T[sa] != null) return;
if (U[ta]) return; U[ta] = 1;
T[sa] = va || ""; S.push({ uid: sa, texto: R(sa, ta), ponto: ua });
}
var X = {}, Y = {}; m(A && A.trechos).forEach(function (sa) { X[sa.id] = sa.sistema; Y[sa.id] = sa; });
var Z = {}; L.trechos.forEach(function (sa) { Z[sa.t.sistema] = 1; });
var _ = Object.keys(Z).length > 1;
function $(sa) { return sa.x >= O.x0 - d && sa.x <= O.x1 + d && sa.z >= O.z0 - d && sa.z <= O.z1 + d && sa.y >= z.base - d && sa.y <= z.topo + d; }
var aa = m(A && A.ligacoes).filter(function (sa) { return sa && sa.famInst != null && sa.tipo === "aparelho" && $(sa) && /^(agua_fria|agua_quente|esgoto|pluvial)$/.test(X[sa.trecho]); })
.map(function (sa) { return { id: sa.famInst, sis: X[sa.trecho], tr: sa.trecho, x: +sa.x, y: +sa.y, z: +sa.z }; });
function ba(sa) { var ta = y.fichaDe ? y.fichaDe(sa) : null; return ta && ta.titulo ? ta : null; }
function ca(sa) { return sa && sa.sistema && sa.sistema.nome ? sa.sistema.nome.toUpperCase() : ""; }
var da = aa.filter(function (sa) { return /^agua_/.test(sa.sis); }), ea = 0, fa = 0;
aa.forEach(function (sa) {
var ta = /^agua_/.test(sa.sis), ua = null, va = sa.y - M;
if (J.pressao && ta) { ua = N.pressao ? N.pressao(sa.id, sa.sis) : null; if (!ua) ea++; else if (/-\d/.test(ua)) fa++; }
var wa = J.alturas && va >= 0.03 ? "H = " + r(va, 2) : "";
if (!ua && !wa) return;
var xa = Y[sa.tr], ya = xa && ba("edit:" + sa.tr), za = "", Aa = ca(ya);
if (J.nomes && ya) { za = D.nomeChamada(xa, "tubo", ya.titulo, "TUBO"); V[za + "|" + Aa] = 1; if (_ && Aa) za += " - " + Aa; }
var Ba = y.aparelho ? p(y.aparelho(sa.id)).replace(/\s*\([^)]*\)/g, "").toUpperCase() : "";
W("p:" + sa.id + ":" + sa.sis, [za, Ba, wa, ua].filter(function (Ca) { return !!Ca; }).join("\n"), P(sa), "edit:" + sa.id);
});
if (ea) z.faltas.push(ea === da.length
? "Pressão não escrita: " + (N.semPressao || "o resultado do cálculo não traz estes pontos.")
: "Pressão escrita em " + (da.length - ea) + " de " + da.length + " pontos: os outros não estão no resultado do cálculo.");
if (fa) z.faltas.push("Item a confirmar: pressão abaixo de zero em " + fa + " ponto(s). Confira a altura da caixa d'água e o traçado antes de emitir.");
var ga = L.pecas.filter(function (sa) { return sa.grupo === "acessorios" && /^(registro|valvula)/.test(p(sa.o.acessorio)); });
var ha = {};
if (J.alturas) ga.forEach(function (sa) { var ta = sa.p.y - M; if (ta >= 0.03) ha["edit:" + sa.o.id] = "\nH = " + r(ta, 2); });
var ia = {};
if (J.nomes) {
var ja = z.ret, ka = y.acabamento ? y.acabamento({ x: (ja.x0 + ja.x1) / 2, z: (ja.z0 + ja.z1) / 2 }) : null;
var la = E.sz > 0 ? ja.z1 : ja.z0;
var ma = { arquitetura: function (sa) {
if (ka && p(ka.acabPiso)) sa("piso", "PISO ACABADO", [0.25, 0.4, 0.6, 0.75, 0.12, 0.88].map(function (ta) { return P({ x: ja.x0 + (ja.x1 - ja.x0) * ta, y: M, z: la - E.sz * (ja.z1 - ja.z0) * 0.12 }); }));
} };
var na = D.alvos({ estado: y.estado, linha: { prof: 0 }, V: E, iso: ma, recorte: F, escala: G, dentro: L, piso: M, laje: B, fichaDe: y.fichaDe, ret: O, topo: z.topo, base: z.base, loucas: y.loucas, frente: 0,
semSaida: true, omitir: V, comSistema: _, sufixo: function (sa) { return ha[sa] || ""; } });
na.chamadas.forEach(function (sa) { ia[sa.uid] = 1; W(ha[sa.uid] ? "r:" + sa.uid : "n:" + sa.texto, sa.texto, sa.ponto, sa.uid); });
z.pecas = na.pecas;
}
ga.forEach(function (sa) {
var ta = "edit:" + sa.o.id, ua = ha[ta] && !ia[ta] ? ba(ta) : null; if (!ua) return;
var va = D.nomeChamada(sa.o, "acessorio", ua.titulo), wa = ca(ua);
W("r:" + ta, va + (_ && wa ? " - " + wa : "") + ha[ta], P(sa.p), ta);
});
var oa = [];
var pa = function (sa) { return sa === "esgoto" || sa === "pluvial"; };
L.trechos.forEach(function (sa) {
var ta = sa.t, ua = ta.p1, va = ta.p2, wa = va.x - ua.x, xa = va.y - ua.y, ya = va.z - ua.z, za = Math.sqrt(wa * wa + xa * xa + ya * ya), Aa = Math.sqrt(wa * wa + ya * ya);
var Ba = J.comprimentos && za >= 0.1 - d ? r(za, 2) + " m" : "", Ca = "";
if (J.caimento && pa(ta.sistema) && !sa.vertical && Aa >= 0.1 && Math.abs(xa) < Aa) {
var Da = Math.abs(xa) / Aa * 100, Ea = N.minimo ? N.minimo(ta.id, ta.sistema) : null;
Ca = "i=" + r(Da, 1) + "%" + (Ea != null && Da < Ea - 0.05 ? " (mín. " + r(Ea, 1) + "%)" : "");
}
var Fa = "c:" + ta.id;
if ((!Ba && !Ca) || Q(Fa)) return;
var Ga = P(sa.a), Ha = P(sa.b), Ia = [];
if (Ba && Ca) Ia.push(Ba + "  " + Ca);
if (Ca) Ia.push(Ca);
if (Ba) Ia.push(Ba);
var Ja = K[Fa] && (K[Fa].texto || K[Fa].dx != null);
oa.push({ chave: Fa, opcoes: K[Fa] && K[Fa].texto ? [K[Fa].texto] : Ia, a: Ga, b: Ha, r: v(ta.dn), uid: "edit:" + ta.id, fica: !!Ja, caim: !!Ca });
});
var qa = this.arrumar({ colunas: S, rotulos: oa, dentro: L, cam: E, rc: F, escala: G, loucas: D.loucasNoRet(y.loucas, O) });
if (qa.semCaimento) z.faltas.push("Caimento não escrito em " + qa.semCaimento + " trecho(s): o tubo é curto demais para o texto. Marque uma região menor ou use uma escala maior.");
var ra = y.vista || "";
z.itens = qa.itens.map(function (sa) {
var ta = sa.chave, ua = K[ta], va = { op: "anot2d", id: C.idItem(ra, ta), vista: ra, chaveIso: ta, uid: T[ta] || sa.uid || "" };
Object.keys(sa.item).forEach(function (wa) { va[wa] = sa.item[wa]; });
if (ua && ua.dx != null) { va.x = o(va.x + ua.dx); va.y = o(va.y + ua.dy); }
return va;
});
return z;
},
arrumar: function (y) {
var z = c(), A = this, B = y.escala, C = B / 1000, D = e * C, E = y.cam;
var F = [], G = [];
y.dentro.trechos.forEach(function (Q) {
var R = [E.x(Q.a), E.y(Q.a)], S = [E.x(Q.b), E.y(Q.b)];
F.push({ tubo: Q.t.id, pts: w(R, S, v(Q.t.dn) + 0.2 * C) }); G.push({ a: R, b: S, r: v(Q.t.dn) });
});
y.dentro.pecas.forEach(function (Q) { var R = E.x(Q.p), S = E.y(Q.p), T = v(Q.o.dn) * 1.3; F.push({ peca: Q.o.id, pts: [[R - T, S - T], [R + T, S - T], [R + T, S + T], [R - T, S + T]] }); });
var H = y.loucas.map(function (Q) {
var R = [], S = [];
[Q.x0, Q.x1].forEach(function (Z) { [Q.y0, Q.y1].forEach(function (_) { [Q.z0, Q.z1].forEach(function ($) { var aa = { x: Z, y: _, z: $ }; R.push(E.x(aa)); S.push(E.y(aa)); }); }); });
var T = Math.min.apply(null, R), U = Math.max.apply(null, R), V = Math.min.apply(null, S), W = Math.max.apply(null, S), X = (U - T) * 0.18, Y = (W - V) * 0.18;
return { pts: [[T + X, V + Y], [U - X, V + Y], [U - X, W - Y], [T + X, W - Y]] };
});
var I = [], J = 0;
function K(Q, R) {
var S;
for (S = 0; S < F.length; S++) if (x(Q, F[S].pts)) return false;
for (S = 0; S < I.length; S++) if (x(Q, I[S].pol)) return false;
if (R) for (S = 0; S < H.length; S++) if (x(Q, H[S].pts)) return false;
return true;
}
function L(Q, R, S, T) {
var U = Q.a, V = Q.b, W = V[0] - U[0], X = V[1] - U[1], Y = Math.sqrt(W * W + X * X), Z = A.largura(R, B);
if (!T && Y < Z) return null;
var _ = Y > 1e-9 ? Math.atan2(X, W) * 180 / Math.PI : 0; if (_ > 90 - 0.5) _ -= 180; else if (_ <= -90 - 0.5) _ += 180;
if (Math.abs(_ - 90) < 0.5) _ = -90;
var $ = _ * Math.PI / 180, aa = Math.cos($), ba = Math.sin($), ca = ba, da = -aa, ea = [0.5, 0.33, 0.67, 0.2, 0.8], fa = [Q.r + 0.7 * C, Q.r + 1.8 * C, Q.r + 3.2 * C];
for (var ga = 0; ga < fa.length; ga++) for (var ha = 0; ha < ea.length; ha++) for (var ia = 0; ia < 2; ia++) {
var ja = [U[0] + W * ea[ha], U[1] + X * ea[ha]], ka = ia === 0 ? fa[ga] : -(fa[ga] + D);
var la = ja[0] + ca * ka, ma = ja[1] + da * ka, na = [];
[[-Z / 2, -D], [Z / 2, -D], [Z / 2, 0.2 * D], [-Z / 2, 0.2 * D]].forEach(function (oa) { na.push([la + oa[0] * aa - oa[1] * ba, ma + oa[0] * ba + oa[1] * aa]); });
if (T || K(na, S)) return { item: { tipo: "texto", x: o(la), y: o(ma), texto: R, tipoTexto: "tdet", alinhH: "Centro", rot: o(_) }, pol: na };
}
return null;
}
var M = y.rotulos.slice().sort(function (Q, R) { return N(Q) - N(R); });
function N(Q) { return Math.abs(Q.b[0] - Q.a[0]) + Math.abs(Q.b[1] - Q.a[1]); }
M.forEach(function (Q) {
var R = null;
for (var S = 0; S < Q.opcoes.length && !R; S++) R = L(Q, Q.opcoes[S], true) || L(Q, Q.opcoes[S], false);
if (!R && Q.fica) R = L(Q, Q.opcoes[0], false, true);
if (!R) { if (Q.caim) J++; return; }
if (Q.caim && R.item.texto.indexOf("i=") < 0) J++;
R.chave = Q.chave; R.uid = Q.uid; I.push(R);
});
I.forEach(function (Q) { for (var R = 0; R < 4; R++) G.push({ a: Q.pol[R], b: Q.pol[(R + 1) % 4], r: 0 }); });
var O = z.colunas(y.colunas, y.rc, B, G);
var P = O.chamadas.map(function (Q) {
return { chave: Q.uid, item: { tipo: "texto", x: Q.x, y: Q.y, texto: Q.texto, tipoTexto: "tdet", comLider: true, lx: o(Q.ponto[0]), ly: o(Q.ponto[1]), alinhH: Q.lado === "esq" ? "Direita" : "Esquerda", cot: Q.cot } };
});
I.forEach(function (Q) { P.push({ chave: Q.chave, uid: Q.uid, item: Q.item }); });
return { itens: P, semCaimento: J };
},
largura: function (y, z) {
var A = c(), B = A.caixaTexto({ texto: y, lado: "dir", x: 0, y: 0 }, z);
return B.x1 - B.x0;
},
toca: x
};
function v(y) { var z = parseFloat(p(y).split(/[x×]/)[0]); return (z > 0 ? z : 50) / 2000; }
function w(y, z, A) {
var B = z[0] - y[0], C = z[1] - y[1], D = Math.sqrt(B * B + C * C);
var E = D > 1e-9 ? B / D : 1, F = D > 1e-9 ? C / D : 0, G = -F * A, H = E * A;
return [[y[0] + G - E * A, y[1] + H - F * A], [z[0] + G + E * A, z[1] + H + F * A], [z[0] - G + E * A, z[1] - H + F * A], [y[0] - G - E * A, y[1] - H - F * A]];
}
function x(y, z) {
function A(B) {
for (var C = 0; C < B.length; C++) {
var D = B[C], E = B[(C + 1) % B.length], F = E[1] - D[1], G = D[0] - E[0];
if (!F && !G) continue;
var H = Infinity, I = -Infinity, J = Infinity, K = -Infinity, L, M;
for (L = 0; L < y.length; L++) { M = y[L][0] * F + y[L][1] * G; if (M < H) H = M; if (M > I) I = M; }
for (L = 0; L < z.length; L++) { M = z[L][0] * F + z[L][1] * G; if (M < J) J = M; if (M > K) K = M; }
if (I <= J + 1e-9 || K <= H + 1e-9) return true;
}
return false;
}
return !A(y) && !A(z);
}
a.DetalheIso = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
