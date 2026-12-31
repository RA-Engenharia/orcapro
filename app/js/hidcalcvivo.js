/*RA:847b1f08fffd736e6eccec98c9211841:2573efae33df29850793df613dd33cc2*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) {} } return null; }
function c() { return b("HidHidraulica", "./hidhidraulica.js"); }
function d() { return b("HidPressaoCores", "./hidpressaocores.js"); }
function e() { return b("HidNormas", "./hidnormas.js"); }
function f() { return b("BimInst", "./biminst.js"); }
function g(A) { return Array.isArray(A) ? A : []; }
function h(A, B) { if (A === null || A === undefined || A === "") return B; var C = Number(A); return isFinite(C) ? C : B; }
function i(A) { return A == null || !isFinite(A) ? "—" : (Math.round(A * 100) / 100).toFixed(2).replace(".", ","); }
var j = 5;
var k = 9.80665;
var l = { verde: 0, amarelo: 1, vermelho: 2 };
var m = { joelho90: 1, joelho45: 1, joelho_bucha: 1 };
function n(A, B) { var C = c(); return C && C.mParaKpa ? C.mParaKpa(A, B) : A * 1000 * k / 1000; }
function o(A) { var B = c(); return B && B.kpaParaM ? B.kpaParaM(A) : A / k; }
function p(A, B) { return l[B] > l[A] ? B : A; }
function q(A, B) {
var C = e(), D = C && C.tabela ? C.tabela("af.perda.localizada.k") : null; if (!D) return null;
var E = g(D.linhas).filter(function (F) { return F.material === A && F.conexao === B && (F.variante == null || F.variante === "padrao"); })[0];
return E && h(E.k, null) != null ? { k: h(E.k, null), fonte: E.fonte || null, premissa: E.premissa || "" } : null;
}
function r(A, B) {
var C = [], D = {};
g(A && A.trechos).forEach(function (F) {
if (F == null || F.id == null) return;
var G = n(h(F.perdaDistribuida_m, 0), B), H = n(h(F.perdaLocalizada_m, 0), B), I = n(h(F.perda_m, 0), B), J = {};
g(F.conexoes).forEach(function (M) {
var N = n(h(M.perda_m, 0), B); if (!(N > 0)) return;
var O = J[M.tipo] = J[M.tipo] || { tipo: M.tipo, n: 0, perda_kpa: 0 }; O.n++; O.perda_kpa += N;
var P = D[M.tipo] = D[M.tipo] || { tipo: M.tipo, n: 0, perda_kpa: 0 }; P.n++; P.perda_kpa += N;
});
if (!(I > 0)) return;
var K = Object.keys(J).map(function (M) { return J[M]; }).sort(function (M, N) { return N.perda_kpa - M.perda_kpa; });
var L = H > G ? "localizada" : "distribuida";
C.push({ trecho: String(F.id), dn: F.dn, perda_kpa: I, distribuida_kpa: G, localizada_kpa: H, pctLocalizada: I > 0 ? Math.round(H / I * 100) : 0, dominante: L, conexoes: K,
texto: "trecho " + F.id + " (DN " + (F.dn == null ? "—" : F.dn) + "): perde " + i(I) + " kPa — " + i(G) + " kPa no tubo (atrito) e " + i(H) + " kPa nas conexões" + (K.length ? " (" + K.map(function (M) { return M.n + "× " + M.tipo + " " + i(M.perda_kpa) + " kPa"; }).join(", ") + ")" : "") });
});
C.sort(function (F, G) { return G.perda_kpa - F.perda_kpa; });
var E = Object.keys(D).map(function (F) { return D[F]; }).sort(function (F, G) { return G.perda_kpa - F.perda_kpa; });
return { top: C.slice(0, j), todos: C, porConexao: E };
}
function s(A, B, C, D, E) {
var F = [], G = {}, H = g(A && A.ops).filter(function (N) { return N && N.op === "instAlterar" && N.id != null && h(N.dn, null) != null; });
g(B && B.trechos).forEach(function (N) { if (N && N.id != null) G[String(N.id)] = N; });
var I = 0, J = h(D.maxSim, 3);
function K(N) {
if (typeof D.simular !== "function" || I >= J) return null;
I++;
try {
var O = D.simular(N), P = O && O.sistemas && O.sistemas.agua_fria && O.sistemas.agua_fria.pontoCritico;
return P && h(P.folga_kpa, null) != null && E != null ? h(P.folga_kpa, 0) - E : null;
} catch (Q) { return null; }
}
var L = {};
C.top.forEach(function (N) {
var O = H.filter(function (S) { return String(S.id) === N.trecho; }); if (!O.length) return;
var P = G[N.trecho], Q = P && P.dnModelo, R = h(O[0].dn, null); if (R == null) return;
L[N.trecho] = 1;
F.push({ tipo: "dn", trecho: N.trecho, ops: JSON.parse(JSON.stringify(O)), ganho_kpa: K(O),
texto: "Aumentar o diâmetro do trecho " + N.trecho + (Q != null ? " de DN " + Q : "") + " para DN " + R + " (o dimensionamento já calculou esse DN; perde " + i(N.perda_kpa) + " kPa hoje)" });
});
var M = H.filter(function (N) { return !L[String(N.id)]; });
if (H.length && (M.length || !F.length)) F.push({ tipo: "dn", trecho: null, ops: JSON.parse(JSON.stringify(H)), ganho_kpa: K(H),
texto: "Aplicar todos os diâmetros calculados (" + H.length + " trecho(s) a aumentar)" });
return F;
}
function t(A, B, C) {
var D = e(), E = null; if (!D || !D.consulta) return null;
try { E = D.consulta("af.perda.localizada.leq", { material: A, conexao: B, dn: C }, "leq_m"); } catch (F) { E = null; }
return E && E.ok ? h(E.valor, null) : null;
}
var u = { joelho90: "curva90", joelho45: "curva45" };
function v(A, B) { var C = A.x - B.x, D = A.y - B.y, E = A.z - B.z; return Math.sqrt(C * C + D * D + E * E); }
function w(A, B, C) {
var D = b("HidGeo", "./biminstgeo.js"), E = null, F = null;
try { E = D && D.cotasConexao ? D.cotasConexao(A.material, B, A.dn) : null; } catch (H) { E = null; }
var G = E ? h(E.z, null) != null ? h(E.z, 0) : (h(E.R, null) != null ? h(E.R, 0) + h(E.pb, 0) : null) : null;
if (G == null) return "sem a medida da curva DN " + A.dn + " no catálogo";
g(A.ramos).forEach(function (H) {
var I = C[String(H)]; if (!I || !I.p1 || !I.p2) return;
var J = v(I.p1, I.p2); if (J * 1000 + 1e-6 < G && !F) F = "o tubo " + H + " tem " + Math.round(J * 100) + " cm e a curva precisa de " + Math.ceil(G / 10) + " cm";
});
return F;
}
function x(A, B, C, D, E, F) {
var G = [], H = {}, I = {}, J = E && E.rede, K = b("HidComponentes", "./biminstcomponentes.js"), L = 0, M = h(E && E.maxSim, 3);
g(B && B.trechos).forEach(function (O) { if (O && O.id != null) H[String(O.id)] = O; });
g(C && C.instalacoes && C.instalacoes.trechos).forEach(function (O) { if (O) I[String(O.id)] = O; });
if (!J && f() && f().rede && Object.keys(I).length) { try { J = f().rede(C, D); } catch (O) { J = null; } }
var N = {};
A.top.forEach(function (O) {
var P = H[O.trecho]; if (!P) return;
var Q = g(P.conexoes).filter(function (ha) { return m[ha.tipo] && h(ha.perda_m, 0) > 0; }); if (!Q.length) return;
var R = Q.reduce(function (ha, ia) { return ha + n(h(ia.perda_m, 0)); }, 0), S = h(P.velocidade_ms, null), T = 0, U = 0, V = null;
Q.forEach(function (ha) {
var ia = u[ha.tipo]; if (!ia) return;
var ja = t(P.material, ia, P.dn), ka = h(ha.leq_m, null);
if (ja != null && ka != null && ja < ka - 1e-9) { T += n(h(ha.perda_m, 0)) * (1 - ja / ka); U++; return; }
var la = q(P.material, ha.tipo), ma = q(P.material, ia);
if (la && ma && ma.k < la.k - 1e-9 && S != null) { T += n((la.k - ma.k) * S * S / (2 * k)); U++; }
else if (ma) V = ma;
});
var W = Q.length + " joelho(s) do trecho " + O.trecho + " custam " + i(R) + " kPa";
if (!U) {
var X = W + ". A tabela " + (V ? "dá à curva o mesmo K do joelho neste material" : "não traz a perda da curva neste material e diâmetro") + ": sem ganho comprovado, a troca não é oferecida";
G.push({ tipo: "curva", trecho: O.trecho, ops: null, ganho_kpa: null, nota: X, texto: "Joelho por curva no trecho " + O.trecho + ": " + X });
return;
}
var Y = [], Z = [], _ = 0, $ = false;
if (K && K.opsForcar) g(J && J.conexoes).forEach(function (ha) {
var ia = u[ha.tipo]; if (!ia || ha.forcada || g(ha.ramos).length !== 2 || ha.sistema !== "agua_fria" || g(ha.ramos).map(String).indexOf(O.trecho) < 0) return;
if (N[ha.id]) { $ = true; return; }
if (t(ha.material, ia, ha.dn) == null && !q(ha.material, ia)) return;
var ja = w(ha, ia, I); if (ja) { Z.push(ja); return; }
var ka = K.opsForcar(C, ha, ia); if (!ka || !ka.ok) { Z.push(ka && ka.motivo || "o nó não aceita a troca"); return; }
N[ha.id] = 1; _++;
Y = Y.concat(ka.op.op === "lote" ? ka.op.ops : [ka.op]);
});
if (!Y.length && $ && !Z.length) return;
var aa = null, ba = false;
if (Y.length && typeof E.simular === "function" && L < M) {
L++;
try {
var ca = E.simular(Y), da = ca && ca.sistemas && ca.sistemas.agua_fria && ca.sistemas.agua_fria.pontoCritico;
if (da && h(da.folga_kpa, null) != null && F != null) { aa = h(da.folga_kpa, 0) - F; ba = true; }
} catch (ha) { aa = null; }
}
if (aa == null) aa = T;
var ea = _ + (_ === 1 ? " joelho" : " joelhos") + " por curva longa no trecho " + O.trecho;
var fa = Z.length ? "Não cabe em " + Z.length + (Z.length === 1 ? " nó: " : " nós: ") + Z[0] : "";
if (!Y.length) { G.push({ tipo: "curva", trecho: O.trecho, ops: null, ganho_kpa: Z.length ? null : T, nota: W + ". " + (fa || "A curva longa perde menos (tabela do fabricante)"), texto: "Joelho por curva no trecho " + O.trecho + ": " + (fa || W) }); return; }
var ga = "Trocar " + ea + ": " + (ba ? "o ponto mais desfavorável ganha " : "ganho de cerca de ") + i(aa) + " kPa (perda da tabela do fabricante)" + (fa ? ". " + fa : "");
G.push({ tipo: "curva", trecho: O.trecho, ops: Y, n: _, ganho_kpa: aa, nota: ga, texto: ga });
});
return G;
}
function y(A, B, C, D) {
D = D || {};
var E = A && A.sistemas && A.sistemas.agua_fria, F = (A && A.resumo) || {}, G = d();
var H = { situacao: "sem-calculo", motivos: [], contagem: { verde: 0, amarelo: 0, vermelho: 0, pendente: 0 }, trechosAF: [], pontos: [], pontoCritico: null, ondePerde: [], perdaPorConexao: [], solucoes: [], soltas: [], mapa: null };
if (!E || !G) return H;
var I, J = G.mapa(E, B, C, D.rede);
H.mapa = J; H.contagem = J.contagem;
g(E.trechos).forEach(function (Y) {
if (Y == null || Y.id == null || Y.pressaoMontante_kpa === undefined) return;
H.trechosAF.push({ id: String(Y.id), dn: Y.dn == null ? null : Y.dn, q: h(Y.vazao_ls, null), v: h(Y.velocidade_ms, null), pMontante_kpa: h(Y.pressaoMontante_kpa, null), pJusante_kpa: h(Y.pressaoJusante_kpa, null),
perda_kpa: h(Y.perda_m, null) == null ? null : n(h(Y.perda_m, 0), I), cor: J.trechos[String(Y.id)] || null });
});
H.pontos = J.pontos.map(function (Y) {
return { aparelho: Y.aparelho, famInst: Y.famInst, pdin: Y.pdin, pmin: Y.pmin, pest: Y.pest, pmax: Y.pmax, cor: Y.cor, motivo: Y.motivo, folga: Y.pdin != null && Y.pmin != null ? Y.pdin - Y.pmin : null };
});
var K = E.pontoCritico;
if (K) { var L = H.pontos.filter(function (Y) { return String(Y.famInst) === String(K.famInst); })[0]; H.pontoCritico = { famInst: K.famInst, aparelho: K.aparelho, folga_kpa: h(K.folga_kpa, null), pdin: L ? L.pdin : null, pmin: L ? L.pmin : null, cor: L ? L.cor : null }; }
var M = r(E, I); H.ondePerde = M.top; H.perdaPorConexao = M.porConexao;
try {
var N = typeof D.conectividade === "function" ? D.conectividade() : (f() && f().conectividade ? f().conectividade(B, C) : null);
H.soltas = g(N && N.soltas).map(function (Y) { return { trecho: Y.trecho, sistema: Y.sistema || null, motivo: Y.motivo || "ponta solta", x: Y.x, y: Y.y, z: Y.z }; });
} catch (Y) { H.soltas = []; }
var O = "verde";
if (J.contagem.vermelho > 0) { O = "vermelho"; H.motivos.push(J.contagem.vermelho + " ponto(s) sem a pressão exigida"); }
if (h(F.reprovadas, 0) > 0 || h(F.erros, 0) > 0) { O = "vermelho"; H.motivos.push(h(F.reprovadas, 0) + " verificação(ões) reprovada(s)"); }
if (J.contagem.amarelo > 0) { O = p(O, "amarelo"); H.motivos.push(J.contagem.amarelo + " ponto(s) passando raspando"); }
if (J.contagem.pendente > 0 || h(F.pendentes, 0) > 0) { O = p(O, "amarelo"); H.motivos.push((J.contagem.pendente || h(F.pendentes, 0)) + " item(ns) não verificado(s)"); }
if (H.soltas.length) { O = p(O, "amarelo"); H.motivos.push(H.soltas.length + " ponta(s) solta(s)"); }
if (!H.pontos.length && !H.trechosAF.length) { O = "sem-calculo"; H.motivos = ["a rede de água fria não tem pontos calculados"]; }
H.situacao = O;
if (O === "vermelho" || O === "amarelo") {
var P = K ? h(K.folga_kpa, null) : null;
H.solucoes = s(A, E, M, D, P).concat(x(M, E, B, C, D, P));
if (J.contagem.vermelho > 0 || J.contagem.amarelo > 0) {
try { g(G.sugestoes(J, D.sug || {})).forEach(function (Y) { H.solucoes.push({ tipo: Y.tipo, ops: null, ganho_kpa: null, texto: Y.texto, nota: Y.texto, elementos: Y.elementos || null }); }); } catch (Y) {}
}
try {
var Q = g(E.verificacoes).filter(function (Y) { return /^pressão estática do ponto/.test(String(Y.nome)) && Y.ok === false && h(Y.valor, null) != null && h(Y.limite, null) != null; });
if (Q.length) {
var R = D.sug || {}, S = {}; Object.keys(R.caixa || {}).forEach(function (Y) { S[Y] = R.caixa[Y]; });
if (S.id != null && S.yb == null) { var T = g(B && B.familias).filter(function (Y) { return String(Y.id) === String(S.id); })[0]; if (T) S.yb = h(T.inst && T.inst.y != null ? T.inst.y : T.y, null); }
var U = Q.reduce(function (Y, Z) { return Math.max(Y, o(h(Z.limite, 0) - h(Z.valor, 0))); }, 0), V = Math.ceil(U * 100 - 1e-9) / 100;
var W = { pontos: Q.map(function (Y) { return { famInst: String(Y.alvo), aparelho: null, pdin: h(Y.valor, 0), pmin: h(Y.limite, 0), faixa: "baixa", yPiso: null }; }) };
var X = {}; H.solucoes.forEach(function (Y) { X[Y.tipo] = 1; });
g(G.sugestoes(W, { caixa: S, subir: V, vazao_ls: R.vazao_ls })).forEach(function (Y) { if (X[Y.tipo]) return; H.solucoes.push({ tipo: Y.tipo, ops: null, ganho_kpa: null, texto: Y.texto, nota: Y.texto, elementos: Y.elementos || null }); });
}
} catch (Y) {}
}
return H;
}
var z = { analisar: y, ondePerde: r, kTabela: q, TOP: j };
if (typeof module !== "undefined" && module.exports) module.exports = z;
a.HidCalcVivo = z;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
