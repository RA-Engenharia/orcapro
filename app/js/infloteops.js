/*RA:be5cc855684cca8f792dfd56a89ffaf4:af5fa89e684376eec31fc6737f175730*/
(function (a) {
"use strict";
function b(G, H) { if (a[G]) return a[G]; if (typeof require === "function") { try { return require(H); } catch (I) {} } return null; }
function c() { return b("InfViaOps", "./infviaops.js"); }
function d() { return b("BimTerreno", "./bimterreno.js"); }
function e(G) { return Array.isArray(G) ? G : []; }
function f(G) { return G == null ? "" : String(G); }
function g(G) { return typeof G === "number" && isFinite(G); }
function h(G, H) { if (G == null || G === "") return H; var I = Number(String(G).replace(",", ".")); return isFinite(I) ? I : H; }
function i(G) { return Math.round(G * 100) / 100; }
function j(G) { return Math.round(G * 1e4) / 1e4; }
var k = ["infLoteamento", "infLoteamentoApagar"], l = 512 * 1024, m = 800;
function n(G) { return !!G && typeof G.op === "string" && k.indexOf(G.op) >= 0; }
function o(G) { return !!G && typeof G.op === "string" && /^inf[A-Z]/.test(G.op); }
function p(G) { return e(G).slice(0, m).map(function (H) { return { x: j(h(H && H.x, 0)), z: j(h(H && H.z, 0)) }; }); }
function q(G) {
G = G || {}; if (G.id == null || e(G.gleba).length < 3) return null;
var H = b("InfLote", "./inflote.js"), I = H ? H.normalizar(G) : G;
var J = {}; Object.keys(I.municipio).forEach(function (K) { if (I.municipio[K] != null) J[K] = I.municipio[K]; });
return { op: "infLoteamento", id: String(G.id), nome: f(I.nome).slice(0, 80), gleba: p(I.gleba),
cursos: e(I.cursos).slice(0, 60).map(function (K) { var L = { id: K.id, nome: f(K.nome).slice(0, 60), regime: K.regime, pts: p(K.pts) }; if (K.largura != null) L.largura = K.largura; if (K.nasce === true) L.nasce = true; return L; }),
faixas: e(I.faixas).slice(0, 40).map(function (K) { var L = { id: K.id, nome: f(K.nome).slice(0, 60), tipo: K.tipo, pts: p(K.pts) }; if (K.dominio != null) L.dominio = K.dominio; return L; }),
areas: e(I.areas).slice(0, 200).map(function (K) { return { id: K.id, tipo: K.tipo, nome: f(K.nome).slice(0, 60), pts: p(K.pts) }; }),
ruas: e(I.ruas).slice(0, 200).map(function (K) { var L = { eixoId: K.eixoId, nome: f(K.nome).slice(0, 60), secaoId: K.secaoId }; if (K.largura != null) L.largura = K.largura; return L; }),
urbanaConsolidada: I.urbanaConsolidada === true,
declividade: { ativa: I.declividade.ativa, limite: I.declividade.limite, ilhaMin: I.declividade.ilhaMin },
parcelamento: { modo: I.parcelamento.modo, frente: I.parcelamento.frente, prof: I.parcelamento.prof, n: I.parcelamento.n },
municipio: J };
}
function r(G) { return { op: "infLoteamentoApagar", id: "ap" + Date.now().toString(36), alvo: String(G) }; }
function s(G, H) { if (!Array.isArray(G) || G.length < H || G.length > m) return false; for (var I = 0; I < G.length; I++) { if (!G[I] || !g(G[I].x) || !g(G[I].z)) return false; } return true; }
function t(G) {
if (!n(G)) return undefined;
var H; try { H = JSON.stringify(G).length; } catch (K) { return false; }
if (H > l || G.id == null) return false;
if (G.op === "infLoteamentoApagar") return G.alvo != null;
if (!s(G.gleba, 3)) return false;
var I;
if (G.cursos != null) { if (!Array.isArray(G.cursos) || G.cursos.length > 60) return false; for (I = 0; I < G.cursos.length; I++) if (!G.cursos[I] || !s(G.cursos[I].pts, 2) || (G.cursos[I].largura != null && !(g(G.cursos[I].largura) && G.cursos[I].largura > 0 && G.cursos[I].largura < 20000))) return false; }
if (G.faixas != null) { if (!Array.isArray(G.faixas) || G.faixas.length > 40) return false; for (I = 0; I < G.faixas.length; I++) if (!G.faixas[I] || !s(G.faixas[I].pts, 2) || (G.faixas[I].dominio != null && !(g(G.faixas[I].dominio) && G.faixas[I].dominio >= 0))) return false; }
if (G.areas != null) { if (!Array.isArray(G.areas) || G.areas.length > 200) return false; for (I = 0; I < G.areas.length; I++) if (!G.areas[I] || !s(G.areas[I].pts, 3)) return false; }
if (G.ruas != null) { if (!Array.isArray(G.ruas) || G.ruas.length > 200) return false; for (I = 0; I < G.ruas.length; I++) if (!G.ruas[I] || G.ruas[I].eixoId == null) return false; }
var J = G.parcelamento; if (J != null && (typeof J !== "object" || (J.frente != null && !(g(J.frente) && J.frente > 0)) || (J.prof != null && !(g(J.prof) && J.prof > 0)) || (J.n != null && !(g(J.n) && J.n > 0)))) return false;
if (G.municipio != null && typeof G.municipio !== "object") return false;
return true;
}
function u(G) {
var H = {}, I = [];
e(G).forEach(function (J) {
if (!J || typeof J.op !== "string") return;
if (J.op === "infLoteamento" && J.id != null) { if (!H[J.id]) I.push(String(J.id)); H[J.id] = J; }
else if (J.op === "infLoteamentoApagar" && J.alvo != null) { delete H[J.alvo]; I = I.filter(function (K) { return K !== String(J.alvo); }); }
});
return I.filter(function (J) { return !!H[J]; }).map(function (J) { return H[J]; });
}
var v = { nome: "infLoteOps", valida: t, aplicar: function (G) { return o(G) && G.id != null && n(G) && t(G) === true; }, fim: function () {} };
function w() {
var G = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (I) { return null; } })() : null);
if (!G || !G.estender) return false;
G.estender(v);
var H = a.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (I) { return null; } })() : null);
if (H && H.registrar) H.registrar();
return true;
}
w();
function x(G, H, I, J) {
var K = H[0] - G[0], L = H[1] - G[1], M = J[0] - I[0], N = J[1] - I[1], O = K * N - L * M;
if (Math.abs(O) < 1e-12) return null;
var P = ((I[0] - G[0]) * N - (I[1] - G[1]) * M) / O, Q = ((I[0] - G[0]) * L - (I[1] - G[1]) * K) / O;
if (P < -1e-9 || P > 1 + 1e-9 || Q < -1e-9 || Q > 1 + 1e-9) return null;
return [G[0] + K * P, G[1] + L * P];
}
function y(G, H) {
var I, J;
for (I = 0; I + 1 < G.length; I++) for (J = 0; J + 1 < H.length; J++) { var K = x(G[I], G[I + 1], H[J], H[J + 1]); if (K) return K; }
return null;
}
function z(G, H) { return Math.sqrt(Math.pow(G[0] - H[0], 2) + Math.pow(G[1] - H[1], 2)); }
function A(G, H) {
var I = c(), J = { ops: [], avisos: [], criados: 0, jaExistiam: 0, intersecoes: 0 };
if (!I) { J.avisos.push("O motor das vias (js/infviaops.js) não carregou."); return J; }
var K = I.dasOps(e(H.ops)).corredores, L = {}, M = {};
K.forEach(function (ba) { L[String(ba.eixoId)] = ba; });
e(G.def.ruas).forEach(function (ba) {
var ca = String(ba.eixoId);
if (L[ca]) { M[ca] = L[ca].id; J.jaExistiam++; return; }
var da = I.opCorredor({ id: "lot-cor-" + ca, nome: "Via " + (ba.nome || ca), eixoId: ca, tipoPadrao: ba.secaoId || "rua_local" });
if (!da) { J.avisos.push("Rua " + (ba.nome || ca) + ": sem seção-tipo, não virou corredor."); return; }
if (!(H.greides && H.greides[ca])) J.avisos.push("Rua " + (ba.nome || ca) + ": o eixo ainda não tem greide — o corredor nasce PENDENTE até você criar o greide (Eixos e greides).");
J.ops.push(da); M[ca] = da.id; J.criados++;
});
var N = e(G.def.ruas).filter(function (ba) { return M[String(ba.eixoId)] && H.eixos && H.eixos[ba.eixoId]; }), O, P, Q = {};
e(I.dasOps(e(H.ops)).intersecoes).forEach(function (ba) { Q[String(ba.corredorA) + "|" + String(ba.corredorB)] = Q[String(ba.corredorB) + "|" + String(ba.corredorA)] = true; });
for (O = 0; O < N.length; O++) for (P = O + 1; P < N.length; P++) {
var R = H.eixos[N[O].eixoId].pts.map(function (ba) { return [ba.x, ba.z]; }), S = H.eixos[N[P].eixoId].pts.map(function (ba) { return [ba.x, ba.z]; }), T = y(R, S);
if (!T) continue;
var U = M[String(N[O].eixoId)], V = M[String(N[P].eixoId)];
if (Q[U + "|" + V]) continue;
var W = z(T, R[0]) < 1 || z(T, R[R.length - 1]) < 1, X = z(T, S[0]) < 1 || z(T, S[S.length - 1]) < 1, Y, Z = U, _ = V;
if (W && !X) { Y = "T"; Z = V; _ = U; } else if (X && !W) { Y = "T"; } else if (W && X) { Y = "T"; } else Y = "cruz";
var $ = h(H.raioEsquina, null), aa = I.opIntersecao({ id: "lot-int-" + Z + "-" + _, tipo: Y, corredorA: Z, corredorB: _, raio: $ > 0 ? $ : undefined });
if (aa) { J.ops.push(aa); J.intersecoes++; }
}
return J;
}
function B(G, H) {
var I = d(); if (!I || !G || !G.ok) return null;
var J = G.zmin, K = G.zmax, L, M = (J + K) / 2;
for (L = 0; L < 40; L++) { M = (J + K) / 2; var N = I.corteAterro(G, H, M); if (N.liquido > 0) J = M; else K = M; if (K - J < 1e-4) break; }
return i(M);
}
function C(G, H) {
var I = { ops: [], avisos: [], ignorados: 0 };
if (!H || !H.S || !H.S.ok) { I.avisos.push("Sem superfície do terreno: não há como achar a cota de equilíbrio dos platôs. Importe ou crie a superfície primeiro."); return I; }
var J = e(G.lotes).filter(function (K) { return K.ok; });
I.ignorados = e(G.lotes).length - J.length;
if (J.length > 400) { I.avisos.push("São " + J.length + " lotes: só os 400 primeiros viram platô nesta rodada (limite de tamanho do projeto). Gere o restante por quadra."); J = J.slice(0, 400); }
J.forEach(function (K) {
var L = K.anel.p.map(function (O) { return [O[0], O[1]]; }), M = B(H.S, L);
if (M == null) { I.avisos.push("Lote " + K.id + ": fora do terreno medido, sem platô."); return; }
var N = { op: "plataforma", id: "lot-pl-" + K.id, contorno: K.anel.p.map(function (O) { return { x: j(O[0]), z: j(O[1]) }; }), base: M, nome: "Platô do lote " + K.id };
if (H.topoId != null) N.topoId = String(H.topoId);
I.ops.push(N);
});
if (I.ignorados) I.avisos.push(I.ignorados + " lote(s) abaixo do mínimo ficaram sem platô.");
I.avisos.push("Cota de cada platô = cota de EQUILÍBRIO (corte = aterro dentro do lote, sem talude): é só a primeira proposta; ajuste a soleira e o talude na ferramenta de terraplenagem.");
return I;
}
function D(G, H) {
var I = G.map(function (Q) { return Array.isArray(Q) ? Q : [Q.x, Q.z]; }), J = [0], K, L;
for (K = 1; K < I.length; K++) J.push(J[K - 1] + z(I[K - 1], I[K]));
L = J[J.length - 1]; var M = [], N, O = 1;
for (N = 0; N < L - 1e-6; N += H) { M.push(P(N)); }
M.push(I[I.length - 1].slice());
function P(Q) { for (var R = 0; R + 1 < I.length; R++) if (Q <= J[R + 1] + 1e-9) { var S = (Q - J[R]) / Math.max(1e-9, J[R + 1] - J[R]); return [I[R][0] + (I[R + 1][0] - I[R][0]) * S, I[R][1] + (I[R + 1][1] - I[R][1]) * S]; } return I[I.length - 1].slice(); }
return M;
}
function E(G, H, I) {
var J = { ops: [], avisos: [], nos: 0, trechos: 0 }, K = h(I && I.passo, 40), L = d(), M = I && I.S && I.S.ok ? I.S : null;
if (!(K >= 5)) K = 40;
var N = { dren: "Drenagem", esgoto: "Esgoto", agua: "Água" }[G]; if (!N) { J.avisos.push("Rede desconhecida."); return J; }
var O = [], P = [], Q = 0, R = 0;
function S(V, W) { if (!M || !L) return null; var X = L.cota(M, V, W); return g(X) ? i(X) : null; }
if (!M) J.avisos.push("Sem superfície: os nós saem SEM cota. Informe as cotas na ferramenta da rede.");
e(H.ruas).forEach(function (V) {
var W = D(V.pts, K), X = W.map(function (da) { return S(da[0], da[1]); });
if (G !== "agua" && X[0] != null && X[X.length - 1] != null && X[0] < X[X.length - 1]) { W.reverse(); X.reverse(); }
var Y = [];
W.forEach(function (da, ea) {
Q++; var fa = ea === W.length - 1, ga = (G === "agua" ? "N" : (fa ? "EX" : "PV")) + Q;
var ha = { id: ga, tipo: G === "agua" ? "juncao" : (fa ? "exutorio" : "pv"), x: i(da[0]), z: i(da[1]) };
if (X[ea] != null) ha.cota = X[ea];
if (G === "agua") ha.demanda = 0.5;
O.push(ha); Y.push(ga);
});
for (var Z = 0; Z + 1 < Y.length; Z++) {
R++; var _ = W[Z], $ = W[Z + 1], aa = i(z(_, $)), ba = { id: "T" + R, de: Y[Z], para: Y[Z + 1], comp: aa };
if (G === "agua") { ba.tipo = "tubo"; ba.diam = 100; ba.kLocal = 0; ba.material = "plastico"; }
else {
ba.diam = G === "dren" ? 400 : 150; ba.material = "plastico";
var ca = X[Z] != null && X[Z + 1] != null && aa > 0 ? (X[Z] - X[Z + 1]) / aa : 0; ba.decl = Math.max(0.005, Math.round(ca * 1e5) / 1e5);
if (G === "dren") ba.forma = "circular";
}
P.push(ba);
}
});
if (!O.length) { J.avisos.push("O loteamento não tem ruas."); return J; }
J.nos = O.length; J.trechos = P.length;
var T = "lot-" + G + "-" + f(H.def.id || "1"), U = N + " — ruas do " + f(H.def.nome);
if (G === "esgoto") J.ops.push({ op: "infEsgoto", id: T, nome: U, modelo: { nome: U, nos: O, trechos: P, opcoes: {}, criterio: {} } });
else if (G === "dren") J.ops.push({ op: "infDren", id: T, nome: U, modelo: { nome: U, nos: O, trechos: P, opcoes: {}, criterio: {} }, bacias: [], calhas: [] });
else J.ops.push({ op: "infRede", id: T, nome: U, modelo: { nome: U, nos: O, trechos: P, padroes: [], curvas: [], controles: [], opcoes: { formula: "HW", viscosidade: 1.0219e-6, duracao: 0, passoHid: 1, passoPadrao: 1, passoRel: 1, padraoPadrao: "", multDemanda: 1 } } });
J.avisos.push("Diâmetro, declividade e rugosidade entram com os valores PROVISÓRIOS de desenho das telas da rede (a tela mostra as pendências); a rede coletora e a galeria são ramificadas e as ruas que se cruzam NÃO foram ligadas entre si: ligue os cruzamentos na própria ferramenta.");
if (G === "agua") J.avisos.push("A rede de água precisa de um reservatório ou tanque: ponha na ferramenta Rede de água.");
return J;
}
var F = { VERSAO: 1, OPS: k, opLoteamento: q, opApagar: r, valida: t, dasOps: u, registrar: w, ehLote: n,
opsTerraplenagemRuas: A, opsPlataformas: C, opsRede: E, cotaEquilibrio: B, cruzamento: y, pontosAoLongo: D };
a.InfLoteOps = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
