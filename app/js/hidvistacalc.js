/*RA:a2738585a07c1a6dea2b9da84a28fc2c:b20a31c30b4fcc2c0483b004a6135d08*/
(function (a) {
"use strict";
function b(v, w) { if (a[v]) return a[v]; if (typeof require === "function") { try { return require(w); } catch (x) {} } return null; }
function c() { return b("HidPressaoCores", "./hidpressaocores.js"); }
function d() { return b("BimInst", "./biminst.js"); }
function e(v) { return Array.isArray(v) ? v : []; }
function f(v, w) { if (v === null || v === undefined || v === "") return w; var x = Number(v); return isFinite(x) ? x : w; }
var g = ["agua_fria", "agua_quente", "esgoto", "pluvial"];
var h = { agua_fria: 1, agua_quente: 1, esgoto: 1, ventilacao: 1, pluvial: 1 };
var i = { agua_fria: 1, agua_quente: 1 };
var j = { passa: 0, sem: 1, limite: 2, falha: 3 };
var k = 0.90;
var l = /declividade|aclive|^DN |DN da|di[âa]metro|terminal|ventilador ≥|inspe[çc][ãa]o/i;
function m(v) {
var w = String((v && v.saidaLivre) || ""), x = String((v && v.barParte) || "");
if (/ventila/i.test(w + x)) return "ventilação da caixa ou do barrilete: não leva água, não há pressão a verificar";
if (x === "alimentacao") return "entrada da caixa pela rua: a conta é a do alimentador predial, no memorial";
if (/extravasor|limpeza/i.test(w + x)) return "extravasor ou limpeza da caixa: não há pressão de uso a verificar";
return v && v.sistema === "agua_fria" && v.material === "pvc_descarga" ? "tubo de descarga da bacia: verificado junto com a válvula" : null;
}
var n = { verde: "passa", amarelo: "limite", vermelho: "falha" };
function o() { var v = c() ? c().HEX : {}; return { passa: v.verde, limite: v.amarelo, falha: v.vermelho, sem: v.pendente }; }
function p(v) { v = f(v, null); return v == null ? "" : (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
function q(v) {
var w = String(v.nome || "verificação"), x = v.unidade ? " " + v.unidade : "";
if (f(v.valor, null) != null && f(v.limite, null) != null) w += ": " + p(v.valor) + x + " (limite " + p(v.limite) + x + ")";
return w;
}
function r(v) {
v = v || {};
var w = v.resultado, x = v.estado || {}, y = o(), z = { trechos: {}, cores: {}, contagem: { passa: 0, limite: 0, falha: 0, sem: 0 }, pontos: [], geral: [] }, A = {};
var B = e(x.instalacoes && x.instalacoes.trechos).filter(function (H) { return H && h[H.sistema]; }), C = {};
B.forEach(function (H) { if (H && H.id != null) C[String(H.id)] = H; });
function D(H) { return z.trechos[H] || (z.trechos[H] = { estado: null, sistema: C[H] ? C[H].sistema : null, motivos: [], pm_kpa: null, pj_kpa: null, v_ms: null }); }
function E(H, I, J) {
H = String(H); if (!C[H] || !I) return;
var K = D(H);
if (K.estado == null || j[I] > j[K.estado]) { K.estado = I; K.motivos = []; }
if (J && K.estado === I && K.motivos.indexOf(J) < 0) K.motivos.push(J);
}
if (w && w.sistemas) {
var F = v.rede || null, G = {};
if (!F && d()) { try { F = d().rede(x, v.avaliarFam); } catch (H) { F = null; } }
e(F && F.ligacoes).forEach(function (H) {
if (!H || H.trecho == null) return;
[H.famInst, H.alvo].forEach(function (I) { if (I != null) (G[String(I)] = G[String(I)] || []).push(String(H.trecho)); });
});
g.forEach(function (H) {
var I = w.sistemas[H]; if (!I) return;
if (!e(I.trechos).length) e(I.avisos).forEach(function (L) { if (!A[H] && L && L.gravidade === "erro" && !e(L.elementos).length && B.some(function (M) { return M.sistema === H; })) { A[H] = String(L.texto || ""); z.geral.push({ sistema: H, texto: A[H] }); } });
e(I.trechos).concat(e(I.ventilacao)).forEach(function (L) {
if (!L || L.id == null || !C[String(L.id)]) return;
var M = D(String(L.id));
M.pm_kpa = f(L.pressaoMontante_kpa, null); M.pj_kpa = f(L.pressaoJusante_kpa, null); M.v_ms = f(L.velocidade_ms, null);
if (L.status === "reprovado") E(L.id, "falha", null);
else if (L.status === "ok") E(L.id, "passa", null);
else E(L.id, "sem", e(L.pendencias).length ? "falta dado para verificar: " + e(L.pendencias).slice(0, 2).join(", ") : "ainda não verificado");
});
if (i[H] && c()) {
var J = c().mapa(I, x, v.avaliarFam, F);
e(J.pontos).forEach(function (L) { z.pontos.push(L); });
var K = {}; e(J.pontos).forEach(function (L) { K[String(L.famInst)] = L; });
Object.keys(J.trechos).forEach(function (L) {
var M = n[J.trechos[L]]; if (!M || !C[L] || C[L].sistema !== H) return;
var N = null;
Object.keys(K).forEach(function (O) { if (!N && n[K[O].cor] === M && e(G[O]).indexOf(L) >= 0) N = "pressão no aparelho: " + K[O].motivo; });
E(L, M, M === "passa" ? null : (N || "pressão no tubo: " + p(D(L).pj_kpa) + " kPa (mínima da rede " + p(J.limites.redeMin) + " kPa)"));
});
e(I.trechos).forEach(function (L) {
if (L && L.id != null && C[String(L.id)] && !(f(L.vazao_ls, 0) > 0)) { var M = D(String(L.id)); if (M.estado !== "falha") { M.estado = "sem"; M.motivos = [m(C[String(L.id)]) || "nenhum aparelho com vazão conhecida depois deste tubo: não há pressão a verificar"]; } }
});
}
});
e(w.verificacoes).forEach(function (H) {
if (!H || H.alvo == null || !H.sistema) return;
var I = String(H.alvo), J = C[I] ? [I] : e(G[I]), K = f(H.eta, null), L = null, M = q(H);
if (H.status === "reprovado") L = "falha";
else if (H.status === "pendente") { L = "sem"; M = "não verificado: " + String(H.nome || ""); }
else if (K != null && K > k && K <= 1 && H.unidade !== "mm" && !l.test(String(H.nome || "")) && !/press[ãa]o din[âa]mica/i.test(String(H.nome || ""))) L = "limite";
if (!L) return;
J.forEach(function (N) {
if (!C[N] || !s(H.sistema, C[N].sistema)) return;
if (L === "falha" && /press[ãa]o din[âa]mica no ponto/i.test(String(H.nome || "")) && z.trechos[N] && z.trechos[N].motivos.some(function (O) { return /^pressão no aparelho/.test(O); })) return;
if (L === "sem" && z.trechos[N] && z.trechos[N].estado) { if (z.trechos[N].estado === "passa") E(N, "sem", M); return; }
E(N, L, M);
});
});
e(w.avisos).forEach(function (H) {
if (!H || H.gravidade !== "erro") return;
e(H.elementos).forEach(function (I) { if (C[String(I)] && (!H.sistema || s(H.sistema, C[String(I)].sistema))) {
var J = z.trechos[I]; if (J && J.estado === "falha" && J.motivos.length) return;
E(I, "falha", String(H.texto || "").replace(/^trecho \S+:\s*/i, "").replace(/\s*\(trecho travado\)/i, "").slice(0, 200));
} });
});
}
B.forEach(function (H) {
if (!H || H.id == null) return;
var I = D(String(H.id));
if (I.estado == null) { I.estado = "sem"; I.motivos = [w ? m(H) || A[H.sistema] || "este tubo não entrou no cálculo (ligue as duas pontas)" : "o projeto ainda não foi calculado"]; }
if (I.estado === "falha" && !I.motivos.length) I.motivos.push("o cálculo reprovou este tubo (veja o memorial)");
z.cores[String(H.id)] = y[I.estado]; z.contagem[I.estado]++;
});
return z;
}
function s(v, w) { return v === w || (v === "esgoto" && w === "ventilacao") || (v === "ventilacao" && w === "esgoto"); }
function t(v, w, x) {
var y = v || {}, z = {}, A = {}, B = o(), C = (x && x.trechos) || {};
Object.keys(w || {}).forEach(function (G) { z[G] = w[G]; });
Object.keys(y).forEach(function (G) { A[G] = y[G]; });
function D(G) { G = String(G == null ? "" : G); return G.indexOf("edit:") === 0 ? G.slice(5) : G; }
function E(G, H) {
var I = C[D(G)]; if (!I || !H) return H;
var J = String(H).replace("|inst:", "|vc" + I.estado + "|inst:"); if (J === H) J = H + "|vc" + I.estado;
if (!z[J]) {
var K = z[H] || z._ || {}, L = {}; Object.keys(K).forEach(function (M) { L[M] = K[M]; });
L.cor = B[I.estado]; L.meioTom = false; if (L.preench && L.preench !== "vazio") { L.preench = "solido"; L.corPreench = B[I.estado]; L.corCat = B[I.estado]; }
z[J] = L;
}
return J;
}
A.cortes = e(y.cortes).map(function (G) { var H = E(G && G.u, G && G.k); if (!G || H === G.k) return G; var I = {}; Object.keys(G).forEach(function (J) { I[J] = G[J]; }); I.k = H; return I; });
var F = e(y.linhasUd); if (y.linhasK) A.linhasK = e(y.linhasK).map(function (G, H) { return E(F[H] && F[H].u, G); });
return { dados: A, estilos: z };
}
var u = { classificar: r, pintar2D: t, HEX: o, USO_LIMITE: k,
ROTULO: { passa: "Passa", limite: "No limite", falha: "Não passa", sem: "Não verificado" } };
if (typeof module !== "undefined" && module.exports) module.exports = u;
a.HidVistaCalc = u;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
