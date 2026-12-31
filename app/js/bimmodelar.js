/*RA:9a74778aafcae31207efcf13caadde26:1361b1ffd6d3a6ee113b679b34da6a70*/
(function (a) {
"use strict";
function b() {
if (a.BimEdit) return a.BimEdit;
if (typeof module !== "undefined" && typeof require === "function") { try { return require("./bimedit.js"); } catch (y) { return null; } }
return null;
}
var c = {
maxOps: 150, coord: 200, cota: [-10, 60], texto: 80,
parede: { espessura: [0.05, 1.0], altura: [0.3, 8], comprimento: [0.1, 100] },
laje: { espessura: [0.05, 0.4], lado: [0.1, 100] },
pilar: { secao: [0.1, 1], altura: [0.3, 20] },
viga: { b: [0.05, 1], h: [0.1, 2], comprimento: [0.1, 30] },
cobertura: { inclinacao: [1, 300], beiral: [0, 3], lado: [0.3, 100], espessura: [0.02, 0.5] }
};
var d = { apagar: 1, apagarIfc: 1, mover: 1, instancia: 1, desanotar: 1, orcar: 1, lote: 1 };
var e = { parede: 1, laje: 1, pilar: 1, viga: 1, cobertura: 1, familia: 1, anotar: 1, criar: 1 };
function f(y) { if (typeof y === "number") return y; if (typeof y === "string" && y.trim() !== "") { var z = Number(y.replace(",", ".")); return z; } return NaN; }
function g(y) { return typeof y === "number" && isFinite(y); }
function h(y) { return Math.round(y * 10000) / 10000; }
function i(y, z) { return String(Math.round(y * Math.pow(10, z == null ? 2 : z)) / Math.pow(10, z == null ? 2 : z)).replace(".", ","); }
function j(y) { return y == null ? "" : String(y); }
function k(y, z) { return j(y).replace(/[\u0000-\u001F\u007F<>]/g, "").trim().slice(0, z); }
function l(y) { return j(y).replace(/[&<>"']/g, function (z) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[z]; }); }
function m(y, z, A) {
var B = NaN, C = NaN;
if (Array.isArray(y)) { B = f(y[0]); C = f(y[1]); } else if (y && typeof y === "object") { B = f(y.x); C = f(y.z); }
if (!g(B) || !g(C)) { A.push(z + " sem coordenada x/z numérica"); return null; }
if (Math.abs(B) > c.coord || Math.abs(C) > c.coord) { A.push(z + " fora da área de trabalho (±" + c.coord + " m)"); return null; }
return { x: B, z: C };
}
function n(y, z, A, B, C) {
var D = (y == null || y === "") ? z : f(y);
if (!g(D)) { C.push(B + " não é número"); return NaN; }
if (A && (D < A[0] - 1e-9 || D > A[1] + 1e-9)) { C.push(B + " " + i(D) + " fora de " + i(A[0]) + " a " + i(A[1])); return NaN; }
return D;
}
function o(y, z) { var A = i(y.x, 2) + ";" + i(y.z, 2), B = i(z.x, 2) + ";" + i(z.z, 2); return A < B ? A + "|" + B : B + "|" + A; }
function p(y, z) {
z = z || {};
var A = b();
var B = [], C = [], D = [], E = {}, F = {}, G = {}, H = {};
if (!A) return { ok: false, ops: [], recusadas: [], avisos: ["sem o motor do editor (js/bimedit.js)"], resumo: null };
var I = Array.isArray(y) ? y : [];
var J = z.maxOps > 0 ? Math.min(z.maxOps, 1000) : c.maxOps;
if (I.length > J) { D.push("vieram " + I.length + " operações; o teto é " + J + " — as excedentes ficaram de fora"); I = I.slice(0, J); }
var K = g(f(z.base)) ? f(z.base) : 0, L = g(f(z.peDireito)) ? f(z.peDireito) : 2.8;
var M = {}; (Array.isArray(z.catalogo) ? z.catalogo : []).forEach(function (U) { if (U && U.id) M[String(U.id)] = U; });
var N = false;
function O(U, V, W) { C.push({ i: U, op: j(V && V.op) || "?", id: j(V && V.id), motivo: W }); }
function P(U, V) {
var W = j(V.id).trim();
if (!/^[A-Za-z0-9_.-]{1,40}$/.test(W)) { O(U, V, "id \"" + W.slice(0, 40) + "\" inválido (letras, números, . _ -; até 40)"); return null; }
if (E[W]) { O(U, V, "id \"" + W + "\" repetido"); return null; }
return W;
}
function Q(U, V) { E[V] = 1; B.push(U); }
var R = [];
I.forEach(function (U, V) {
if (!U || typeof U !== "object" || Array.isArray(U)) { O(V, U, "não é uma operação"); return; }
var W = j(U.op);
if (d[W]) { O(V, U, "a IA só cria — " + W + " (apagar, mover, trocar, orçar) é com você"); return; }
if (!e[W]) { O(V, U, "operação \"" + W.slice(0, 30) + "\" desconhecida"); return; }
if (U.servicos != null || U.codigo != null || (U.caixa && (U.caixa.servicos != null || U.caixa.codigo != null))) N = true;
if (W === "familia") { R.push({ o: U, i: V }); return; }
var X = P(V, U); if (X == null) return;
var Y = [], Z = null, _ = W === "criar" ? j(U.caixa && U.caixa.tipo) || "elemento" : W;
var $ = U;
if (W === "criar") {
var aa = U.caixa;
if (!aa || typeof aa !== "object") { O(V, U, "criar sem caixa"); return; }
var ba = ["cx", "cy", "cz", "comprimento", "altura", "espessura", "rotY"].map(function (Na) { return f(aa[Na]); });
if (!ba.every(g)) { O(V, U, "caixa com medida que não é número"); return; }
if (aa.tipo === "parede" || aa.tipo === "viga") {
var ca = A.eixoDaCaixa({ cx: ba[0], cz: ba[2], comprimento: ba[3], rotY: ba[6] });
$ = aa.tipo === "parede" ? { de: ca[0], ate: ca[1], espessura: ba[5], altura: ba[4], base: ba[1] - ba[4] / 2 }
: { de: ca[0], ate: ca[1], b: ba[5], h: ba[4], topo: ba[1] + ba[4] / 2 };
_ = aa.tipo;
} else if (aa.tipo === "laje") {
if (Math.abs(ba[6]) > 1e-6) { O(V, U, "laje girada não existe no editor (só alinhada aos eixos)"); return; }
$ = { de: { x: ba[0] - ba[3] / 2, z: ba[2] - ba[5] / 2 }, ate: { x: ba[0] + ba[3] / 2, z: ba[2] + ba[5] / 2 }, espessura: ba[4], topo: ba[1] + ba[4] / 2 };
_ = "laje";
} else if (aa.tipo === "pilar") {
if (Math.abs(ba[3] - ba[5]) > 1e-6) { O(V, U, "pilar do editor é de seção quadrada"); return; }
$ = { em: { x: ba[0], z: ba[2] }, secao: ba[3], altura: ba[4], base: ba[1] - ba[4] / 2 };
_ = "pilar";
} else { O(V, U, "tipo de caixa \"" + j(aa.tipo).slice(0, 20) + "\" desconhecido"); return; }
} else if (W === "cobertura" && U.cobertura && typeof U.cobertura === "object") {
var da = U.cobertura;
$ = { de: { x: f(da.x0), z: f(da.z0) }, ate: { x: f(da.x1), z: f(da.z1) }, inclinacao: da.inclinacao, aguas: da.aguas, beiral: da.beiral, base: da.base, espessura: da.espessura };
}
if (_ === "parede") {
var ea = m($.de, "início", Y), fa = m($.ate, "fim", Y);
var ga = n($.espessura, 0.15, c.parede.espessura, "espessura", Y), ha = n($.altura, L, c.parede.altura, "altura", Y), ia = n($.base, K, c.cota, "base", Y);
if (!Y.length) {
var ja = Math.sqrt(Math.pow(fa.x - ea.x, 2) + Math.pow(fa.z - ea.z, 2));
if (ja < c.parede.comprimento[0] || ja > c.parede.comprimento[1]) Y.push("comprimento " + i(ja) + " m fora de " + i(c.parede.comprimento[0]) + " a " + i(c.parede.comprimento[1]));
else if (G[o(ea, fa) + "|" + i(ia)]) Y.push("parede repetida (mesmo trecho de \"" + G[o(ea, fa) + "|" + i(ia)] + "\")");
else Z = A.parede(ea, fa, ga, ha, ia);
if (Z) G[o(ea, fa) + "|" + i(ia)] = X;
}
} else if (_ === "laje") {
var ka = m($.de, "canto 1", Y), la = m($.ate, "canto 2", Y);
var ma = n($.espessura, 0.10, c.laje.espessura, "espessura", Y), na = n($.topo, K, c.cota, "topo", Y);
if (!Y.length) {
var oa = Math.abs(la.x - ka.x), pa = Math.abs(la.z - ka.z);
if (oa < c.laje.lado[0] || pa < c.laje.lado[0] || oa > c.laje.lado[1] || pa > c.laje.lado[1]) Y.push("lado da laje fora de " + i(c.laje.lado[0]) + " a " + i(c.laje.lado[1]) + " m");
else Z = A.laje(ka, la, ma, na);
}
} else if (_ === "pilar") {
var qa = m($.em, "ponto", Y);
var ra = n($.secao, 0.2, c.pilar.secao, "seção", Y), sa = n($.altura, L, c.pilar.altura, "altura", Y), ta = n($.base, K, c.cota, "base", Y);
if (!Y.length) Z = A.pilar(qa, ra, sa, ta);
} else if (_ === "viga") {
var ua = m($.de, "início", Y), va = m($.ate, "fim", Y);
var wa = n($.b, 0.14, c.viga.b, "base b", Y), xa = n($.h, 0.40, c.viga.h, "altura h", Y), ya = n($.topo, K + L, c.cota, "topo", Y);
if (!Y.length) {
var za = Math.sqrt(Math.pow(va.x - ua.x, 2) + Math.pow(va.z - ua.z, 2));
if (za < c.viga.comprimento[0] || za > c.viga.comprimento[1]) Y.push("vão " + i(za) + " m fora de " + i(c.viga.comprimento[0]) + " a " + i(c.viga.comprimento[1]));
else Z = A.viga(ua, va, wa, xa, ya);
}
} else if (_ === "cobertura") {
var Aa = m($.de, "canto 1", Y), Ba = m($.ate, "canto 2", Y);
var Ca = n($.inclinacao, 30, c.cobertura.inclinacao, "inclinação (%)", Y), Da = n($.beiral, 0.5, c.cobertura.beiral, "beiral", Y),
Ea = n($.base, K + L, c.cota, "base", Y), Fa = n($.espessura, 0.08, c.cobertura.espessura, "espessura", Y);
var Ga = $.aguas == null ? 2 : f($.aguas);
if (Ga !== 1 && Ga !== 2) Y.push("águas precisa ser 1 ou 2");
if (!Y.length) {
var Ha = Math.abs(Ba.x - Aa.x), Ia = Math.abs(Ba.z - Aa.z);
if (Ha < c.cobertura.lado[0] || Ia < c.cobertura.lado[0] || Ha > c.cobertura.lado[1] || Ia > c.cobertura.lado[1]) Y.push("lado da cobertura fora de " + i(c.cobertura.lado[0]) + " a " + i(c.cobertura.lado[1]) + " m");
else {
var Ja = A.cobertura(Aa, Ba, { base: Ea, inclinacao: Ca, aguas: Ga, beiral: Da, espessura: Fa });
if (!Ja) Y.push("cobertura sem geometria");
else { Q({ op: "cobertura", id: X, cobertura: Ja }, X); return; }
}
}
} else if (W === "anotar") {
var Ka = m({ x: U.x, z: U.z }, "ponto", Y), La = k(U.texto, c.texto);
if (!La) Y.push("anotação sem texto");
var Ma = U.y == null ? K + 1.2 : f(U.y);
if (!g(Ma)) Y.push("y não é número");
if (!Y.length) { Q({ op: "anotar", id: X, x: h(Ka.x), y: h(Ma), z: h(Ka.z), texto: La }, X); return; }
}
if (Y.length) { O(V, U, _ + ": " + Y.join("; ")); return; }
if (!Z) { O(V, U, _ + " sem geometria"); return; }
Q({ op: "criar", id: X, caixa: Z }, X);
if (Z.tipo === "parede") F[X] = Z;
});
R.forEach(function (U) {
var V = U.o, W = U.i, X = P(W, V); if (X == null) return;
var Y = M[j(V.famId)];
if (!Y) { O(W, V, "família \"" + j(V.famId).slice(0, 40) + "\" não está na biblioteca deste aparelho"); return; }
var Z = Array.isArray(Y.tipos) ? Y.tipos : [], _ = null;
Z.forEach(function (oa) { if (String(oa.id) === j(V.tipoId)) _ = oa; });
if (!_ && Z.length) { if (V.tipoId != null && V.tipoId !== "") D.push(Y.nome + ": o tipo \"" + j(V.tipoId).slice(0, 30) + "\" não existe — usei \"" + Z[0].nome + "\""); _ = Z[0]; }
var $ = {};
if (V.inst && typeof V.inst === "object" && !Array.isArray(V.inst)) Object.keys(V.inst).slice(0, 12).forEach(function (oa) {
var pa = V.inst[oa];
if (/^[A-Za-zÀ-ÿ_][A-Za-zÀ-ÿ0-9_]{0,39}$/.test(oa) && (typeof pa === "number" ? isFinite(pa) : (typeof pa === "boolean" || typeof pa === "string"))) $[oa] = typeof pa === "string" ? k(pa, 60) : pa;
});
var aa = { op: "familia", id: X, famId: String(Y.id), tipoId: _ ? String(_.id) : "", inst: $ };
if (Y.hospedagem === "parede") {
var ba = V.host;
if (!ba || typeof ba !== "object") { O(W, V, Y.nome + " é de parede: falta host {id, aoLongo}"); return; }
var ca = F[j(ba.id)];
if (!ca) { O(W, V, Y.nome + ": a parede \"" + j(ba.id).slice(0, 40) + "\" não foi criada nesta lista"); return; }
var da = ba.t != null && ba.t !== "" ? f(ba.t) : (ba.aoLongo != null ? f(ba.aoLongo) - ca.comprimento / 2 : NaN);
if (!g(da)) { O(W, V, Y.nome + ": posição na parede (aoLongo) não é número"); return; }
var ea = _ && g(f(_.largura)) ? f(_.largura) : 0, fa = ca.comprimento / 2;
if (Math.abs(da) + ea / 2 > fa + 1e-3) { O(W, V, Y.nome + ": o vão (" + i(ea) + " m) não cabe na parede \"" + ba.id + "\" (" + i(ca.comprimento) + " m) nessa posição"); return; }
var ga = H[ba.id] || (H[ba.id] = []), ha = da - ea / 2, ia = da + ea / 2, ja = null;
ga.forEach(function (oa) { if (ha < oa.x1 - 1e-3 && ia > oa.x0 + 1e-3) ja = oa.id; });
if (ja) { O(W, V, Y.nome + ": o vão encavala no de \"" + ja + "\""); return; }
ga.push({ id: X, x0: ha, x1: ia });
aa.host = { id: String(ba.id), t: h(da) };
} else {
if (V.host) { O(W, V, Y.nome + " é peça livre — não vai hospedada em parede"); return; }
var ka = [], la = m({ x: V.x, z: V.z }, "ponto", ka);
var ma = V.y == null ? K : f(V.y), na = V.rotY != null ? f(V.rotY) : (V.giro != null ? f(V.giro) * Math.PI / 180 : 0);
if (!g(ma)) ka.push("y não é número"); if (!g(na)) ka.push("giro não é número");
if (ka.length) { O(W, V, Y.nome + ": " + ka.join("; ")); return; }
aa.x = h(la.x); aa.y = h(ma); aa.z = h(la.z); aa.rotY = h(na);
}
Q(aa, X);
});
if (N) D.push("código de orçamento que veio junto foi ignorado — quem escolhe a composição é você (Propriedades › Orçamento)");
var S = A.sanear(B);
if (S.length !== B.length) {
var T = {}; S.forEach(function (U) { T[U.id] = 1; });
B = B.filter(function (U) { if (T[U.id]) return true; O(-1, U, "não passou na conferência do editor"); return false; });
}
return { ok: B.length > 0, ops: B, recusadas: C, avisos: D, resumo: q(B, z) };
}
function q(y, z) {
var A = b(); if (!A) return null;
z = z || {};
var B = A.aplicar(y), C = A.qto(B, z.avaliarFam || null), D = {};
(Array.isArray(z.catalogo) ? z.catalogo : []).forEach(function (F) { if (F && F.id) D[F.id] = F; });
var E = {};
(B.familias || []).forEach(function (F) { var G = (D[F.famId] && D[F.famId].categoria) || "familia"; E[G] = (E[G] || 0) + 1; });
return {
paredes: { n: C.parede.n, comprimento: C.parede.comprimento, area: C.parede.area }, lajes: { n: C.laje.n, area: C.laje.area, volume: C.laje.volume },
pilares: C.pilar.n, vigas: C.viga.n, coberturas: { n: C.cobertura.n, area: C.cobertura.area }, familias: E, anotacoes: (B.anotacoes || []).length,
total: y.length
};
}
function r(y) {
if (!y) return "";
var z = [];
if (y.paredes.n) z.push(y.paredes.n + " parede" + (y.paredes.n > 1 ? "s" : "") + " (" + i(y.paredes.comprimento) + " m, " + i(y.paredes.area) + " m²)");
if (y.lajes.n) z.push(y.lajes.n + " laje" + (y.lajes.n > 1 ? "s" : "") + " (" + i(y.lajes.area) + " m²)");
if (y.coberturas.n) z.push(y.coberturas.n + " cobertura" + (y.coberturas.n > 1 ? "s" : "") + " (" + i(y.coberturas.area) + " m² inclinados)");
if (y.pilares) z.push(y.pilares + " pilar" + (y.pilares > 1 ? "es" : ""));
if (y.vigas) z.push(y.vigas + " viga" + (y.vigas > 1 ? "s" : ""));
var A = { porta: ["porta", "portas"], janela: ["janela", "janelas"], loucas: ["louça", "louças"], mobiliario: ["móvel", "móveis"], equipamento: ["equipamento", "equipamentos"] };
Object.keys(y.familias).forEach(function (B) { var C = y.familias[B], D = A[B] || ["peça", "peças"]; z.push(C + " " + D[C > 1 ? 1 : 0]); });
if (y.anotacoes) z.push(y.anotacoes + " ambiente" + (y.anotacoes > 1 ? "s" : "") + " anotado" + (y.anotacoes > 1 ? "s" : ""));
return z.join(", ");
}
function s(y, z, A) {
var B = [];
var C = (Array.isArray(y) ? y : []).filter(function (D) { return D && D.id; });
C = C.filter(function (D) { return D.hospedagem === "parede"; }).concat(C.filter(function (D) { return D.hospedagem !== "parede"; }));
C.forEach(function (D) {
if (B.length >= (A || 60)) return;
var E = (Array.isArray(D.tipos) && D.tipos.length ? D.tipos : [{ id: "", nome: "Padrão" }]).slice(0, 8).map(function (F) {
var G = { id: String(F.id), nome: k(F.nome, 60) };
if (D.hospedagem === "parede" && z) { try { var H = z.avaliar(D, F.id, {}); if (H && H.abertura) { G.largura = h(H.abertura.largura); G.altura = h(H.abertura.altura); G.peitoril = h(H.abertura.peitoril); } } catch (I) {} }
return G;
});
B.push({ id: String(D.id), nome: k(D.nome, 80), categoria: j(D.categoria) || "generico", hospedagem: D.hospedagem === "parede" ? "parede" : "livre", tipos: E });
});
return B;
}
function t(y) {
var z = b(), A = 0;
((z ? z.achatar(y) : y) || []).concat(y || []).forEach(function (B) {
var C = /^ia(\d+)(-|$)/.exec(j(B && B.id)); if (C) A = Math.max(A, parseInt(C[1], 10));
});
return "ia" + (A + 1);
}
function u(y, z) {
var A = {};
(y || []).forEach(function (B) { if (B && B.id != null) A[B.id] = z + "-" + B.id; });
return (y || []).map(function (B) {
var C = JSON.parse(JSON.stringify(B));
if (C.id != null) C.id = A[C.id];
if (C.host && A[C.host.id]) C.host.id = A[C.host.id];
return C;
});
}
function v(y, z, A) {
return { op: "lote", id: z, origem: "ia", pedido: k(A, 300), ops: u(y, z) };
}
function w(y, z) {
z = z || {};
var A = b(); if (!A) return "";
var B = A.aplicar(y), C = Infinity, D = Infinity, E = -Infinity, F = -Infinity, G = [];
function H(S) {
var T = Math.cos(S.rotY), U = Math.sin(S.rotY), V = S.comprimento / 2, W = S.espessura / 2;
return [[-V, -W], [V, -W], [V, W], [-V, W]].map(function (X) { return [S.cx + X[0] * T + X[1] * U, S.cz - X[0] * U + X[1] * T]; });
}
function I(S) { S.forEach(function (T) { C = Math.min(C, T[0]); E = Math.max(E, T[0]); D = Math.min(D, T[1]); F = Math.max(F, T[1]); }); }
(B.caixas || []).forEach(function (S) { var T = H(S); I(T); G.push({ t: S.tipo, p: T }); });
(B.coberturas || []).forEach(function (S) { var T = [[S.x0 - S.beiral, S.z0 - S.beiral], [S.x1 + S.beiral, S.z0 - S.beiral], [S.x1 + S.beiral, S.z1 + S.beiral], [S.x0 - S.beiral, S.z1 + S.beiral]]; I(T); G.push({ t: "cobertura", p: T }); });
if (C === Infinity) return "";
var J = Math.max(E - C, F - D) * 0.06 + 0.3, K = E - C + 2 * J, L = F - D + 2 * J, M = 100;
function N(S) { return ((S[0] - C + J) * M).toFixed(1) + "," + ((S[1] - D + J) * M).toFixed(1); }
var O = { cobertura: 0, laje: 1, parede: 2, viga: 3, pilar: 4 };
var P = { cobertura: 'fill="none" stroke="var(--texto-fraco)" stroke-dasharray="12 8" stroke-width="3"', laje: 'fill="var(--surface-2)" stroke="var(--linha)" stroke-width="2"',
parede: 'fill="var(--texto)" stroke="var(--texto)" stroke-width="1"', viga: 'fill="none" stroke="var(--aco)" stroke-width="3"', pilar: 'fill="var(--aco)"' };
var Q = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (K * M).toFixed(0) + " " + (L * M).toFixed(0) + '" class="iam-planta" role="img" aria-label="Planta da prévia">';
G.sort(function (S, T) { return (O[S.t] || 0) - (O[T.t] || 0); }).forEach(function (S) { Q += '<polygon points="' + S.p.map(N).join(" ") + '" ' + (P[S.t] || P.parede) + "/>"; });
var R = {}; (B.caixas || []).forEach(function (S) { R[S.id] = S; });
(B.familias || []).forEach(function (S) {
if (S.host && R[S.host.id]) {
var T = R[S.host.id], U = (z.larguraVao && z.larguraVao(S)) || 0.8, V = Math.cos(T.rotY), W = Math.sin(T.rotY);
var X = [T.cx + (S.host.t - U / 2) * V, T.cz - (S.host.t - U / 2) * W], Y = [T.cx + (S.host.t + U / 2) * V, T.cz - (S.host.t + U / 2) * W];
Q += '<line x1="' + N(X).split(",")[0] + '" y1="' + N(X).split(",")[1] + '" x2="' + N(Y).split(",")[0] + '" y2="' + N(Y).split(",")[1] + '" stroke="var(--surface)" stroke-width="' + (T.espessura * M * 0.8).toFixed(1) + '"/>';
} else if (!S.host) {
Q += '<rect x="' + ((S.x - C + J) * M - 12).toFixed(1) + '" y="' + ((S.z - D + J) * M - 12).toFixed(1) + '" width="24" height="24" fill="none" stroke="var(--verde)" stroke-width="3"/>';
}
});
(B.anotacoes || []).forEach(function (S) { Q += '<text x="' + ((S.x - C + J) * M).toFixed(1) + '" y="' + ((S.z - D + J) * M).toFixed(1) + '" text-anchor="middle" font-size="' + Math.max(28, K * M / 40).toFixed(0) + '" fill="var(--texto)">' + l(S.texto) + "</text>"; });
return Q + "</svg>";
}
var x = {
LIM: c, normalizar: p, resumo: q, textoResumo: r, catalogo: s,
proximoLote: t, prefixar: u, lote: v, plantaSvg: w
};
a.BimModelar = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
