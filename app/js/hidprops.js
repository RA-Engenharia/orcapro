/*RA:c3339606830b98ba9040a159a0306fd0:3e52e126ce2d792b4532ac010768b670*/
(function (a) {
"use strict";
function b(C, D) {
if (a[C]) return a[C];
if (typeof require === "function") { try { return require(D); } catch (E) { } }
return null;
}
function c() { return b("HidPropsDados", "./hidpropsdados.js"); }
function d(C) { return Array.isArray(C) ? C : []; }
function e(C) { return C == null ? "" : String(C); }
function f(C) { return e(C).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(C) { var D = Number(C); return C !== null && C !== "" && C !== undefined && isFinite(D) ? D : null; }
function h(C, D) { var E = (D == null ? e(C) : Number(C).toFixed(D)).split("."); E[0] = E[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return E.join(","); }
function i(C) { return "R$ " + h(C, 2); }
var j = 1000;
function k(C, D) { return (C < j ? h(Math.round(C * 10) / 10) + " g = " : "") + D.peso(C / j); }
function l(C, D) { var E = c().fontes[C]; return E ? [E.doc, D ? (/^Tabela/.test(e(D)) ? D : "p. " + D) : "", E.url || ""] : ["", "", ""]; }
function m(C, D) { return d(C).some(function (E) { return new RegExp(E, "i").test(D); }); }
function n(C) { var D = c().materiais, E = Object.keys(D), F; for (F = 0; F < E.length; F++) if (m(D[E[F]].casa, C)) return E[F]; return null; }
var o = /_bucha$/;
function p(C) {
var D = C.obj || {}, E = c().linhas, F = [], G = [], H = {};
if (C.classe === "tubo" || C.classe === "conexao") { var I = E[D.material]; return { lista: !I ? [] : [{ id: I.material, linha: D.material, nome: c().materiais[I.material].nome }].concat(o.test(e(D.tipo)) ? [{ id: "latao", linha: null, nome: c().materiais.latao.nome }] : []), cores: [], semDado: I ? "" : e(D.material) }; }
var J = (C.ficha && C.ficha.identificacao) || {}, K = (J.materialPorTipo && C.tipoId && J.materialPorTipo[C.tipoId]) || J.material || e((C.valores || {}).Material);
e(K).split(/,| e (?=[A-Z])/).forEach(function (L) {
L = L.trim(); if (!L) return; var M = n(L);
if (!M) { G.push(L); return; }
if (!H[M]) { H[M] = 1; F.push({ id: M, linha: null, nome: c().materiais[M].nome }); }
});
return { lista: F, cores: G, semDado: "" };
}
var q = { R: "recomendado", C: "com precaução", N: "não recomendado" };
function r(C, D, E) {
var F = { rotulo: c().campos[C][1], texto: "", obs: D.obs || "", refs: [l(D.f, D.p)] };
if (D.q) {
F.tabela = D.q.map(function (H) { return H.map(function (I, J) { return J && q[I] || I; }); });
F.cab = D.cab && D.cab.length < D.q[0].length ? ["Produto"].concat(D.cab) : (D.cab || null);
}
else if (D.dn) { var G = D.dn[e((E.obj || {}).dn)]; if (G == null) return null; F.texto = e(G) + " (DN " + e(E.obj.dn) + ")"; }
else F.texto = (typeof D.v === "number" ? h(D.v) : e(D.v)) + (D.u ? " " + D.u : "");
if (D.f2) F.refs.push(l(D.f2, D.p2));
return F;
}
function s(C) {
var D = b("HidPeso", "./hidpeso.js"), E = C.obj || {}, F = [], G; if (!D) return { motivo: "a conta de peso não carregou" };
if (C.classe === "tubo") {
G = D.doTubo(E, C.ficha); if (G.motivo) return { motivo: G.motivo };
F.push({ rotulo: "Peso por metro", texto: h(G.kgm, G.kgm < 1 ? 3 : 2) + " kg/m (" + D.kNTxt(G.kgm) + "/m)", obs: G.obs, refs: G.refs });
if (g(E.comprimento) > 0) {
F.push({ rotulo: "Peso deste trecho vazio", texto: k(G.kgm * E.comprimento * j, D), obs: "peso por metro × " + h(E.comprimento, 2) + " m" });
if (G.aguaKgm) F.push({ rotulo: "Peso deste trecho cheio de água", texto: k((G.kgm + G.aguaKgm) * E.comprimento * j, D), obs: G.di ? "tubo mais a água no diâmetro interno de " + h(G.di) + " mm" : "tubo mais a água na área interna, que sai do diâmetro externo, do peso por metro e da densidade" });
}
return { itens: F };
}
G = D.daPeca(C); if (G.motivo) return { motivo: G.motivo };
return { itens: G.lista.map(function (H) { return { rotulo: G.lista.length > 1 ? "Peso, código " + H.cod : "Peso", texto: k(H.g, D), obs: G.lista.length > 1 ? "" : H.obs, refs: H.refs }; }) };
}
function t(C) {
var D = b("HidPecas", "./hidpecas.js"), E = C.obj || {}, F = null, G = g(E.comprimento); if (!D) return { motivo: "a lista de materiais não carregou" };
if (C.classe === "familia") { var H = D.listaMaterial({}, [{ famId: C.famId, tipoId: C.tipoId }])[0]; F = H && H.preco; }
else F = D.precoPara(C.ficha, E.aplicacao, E.sistema, g(E.dn2));
if (!F || F.pendente || typeof F.valor !== "number") return { motivo: (F && F.criterio) || "sem preço na base carregada" };
var I = D.meta() || {}, J = F.referenciaMercado ? (F.loja || "preço de mercado") : ((I.sinapi || {}).texto || "SINAPI"), K = e(F.unidade).toUpperCase() === "M" ? " por metro" : "";
var L = [{ rotulo: (F.estimativa ? "Custo estimado" : "Custo de referência") + (/fornecimento e instala/i.test(e(F.descricao)) ? ", já instalado" : ""), texto: i(F.valor) + K, obs: F.criterio || "", refs: [[J + (F.referenciaMercado && F.data ? ", " + D.dataTxt(F.data) : ""), F.codigo ? "código " + F.codigo : "", F.url || ""]] }];
if (K && G > 0) L.push({ rotulo: "Custo deste trecho", texto: i(F.valor * G), obs: "custo por metro × " + h(G, 2) + " m" });
return { itens: L };
}
function u(C) {
if (C.met >= 0.5) return C.rug < 0.35 ? "metal polido, reflete o ambiente" : "metal acetinado, reflexo difuso";
return C.verniz > 0.2 ? "plástico polido, reflexo marcado" : (C.rug < 0.45 ? "levemente brilhante" : (C.rug < 0.65 ? "acetinado, reflexo suave" : "fosco, quase sem reflexo"));
}
function v(C, D) {
var E = C.obj || {}, F = null, G = C.rede, H = {}, I = [];
try {
if (C.classe === "acessorio" && E.centro && E.dir) F = D.registro(E, {});
else if (C.classe === "conexao" && G && E.x != null) {
var J = {}; d(G.trechos).forEach(function (K) { J[K.id] = K; });
F = D.no(d(G.conexoes).filter(function (K) { return K === E || (Math.abs(K.x - E.x) + Math.abs(K.y - E.y) + Math.abs(K.z - E.z)) < 1e-6; }), J, {});
}
} catch (K) { F = null; }
d(F && F.partes).forEach(function (K) { var L = K.papel || "corpo"; if (!H[L] && !/^(marca|fenda|marcador|ligacao)$/.test(L)) { H[L] = 1; I.push(L); } });
return I.length || C.classe === "acessorio" ? I : ["corpo"];
}
function w(C, D) {
var E = b("HidGeo", "./biminstgeo.js"), F = C.obj || {}, G = [];
if (E && E.APAR && E.APAR[F.material] && /^(tubo|conexao|acessorio)$/.test(C.classe)) {
v(C, E).forEach(function (H) {
var I = E.aparencia(F.material, null, H);
G.push({ rotulo: "Cor no modelo", texto: I.nome, amostra: I.cor, obs: u(I) + " (cor " + e(I.cor).toUpperCase() + ", rugosidade " + h(I.rug) + (I.met ? ", metálico " + h(I.met) : "") + ")" });
});
if (G.length) G.push({ rotulo: "Visibilidade", texto: "opaca: não deixa ver a água" });
}
if (D.cores.length) G.push({ rotulo: "Cores e acabamentos do modelo", texto: D.cores.join(", ") });
return G;
}
function x(C) {
var D = b("HidManualPecas", "./hidmanualpecas.js"), E = b("HidManual", "./hidmanual.js"), F = { montagem: [], uso: [], faltam: [] }, G;
if (!D || !E) return F;
G = D.daPeca(C);
[["montagem", "Montagem"], ["uso", "Uso e manutenção"]].forEach(function (H) {
d(G[H[0]]).forEach(function (I) {
var J = E.itemDados(I);
if (J.pend) F.faltam.push({ rotulo: H[1], motivo: J.pend });
else F[H[0]].push({ texto: J.texto, refs: J.fontes.map(function (K) { return [K.doc, e(K.ref).replace(f(K.doc), "").replace(/^, /, ""), K.url]; }) });
});
});
if (!G.montagem.length && !G.uso.length) F.faltam.push({ rotulo: "Montagem e uso", motivo: "a folha de instalação desta peça ainda não foi lida" });
return F;
}
function y(C) {
C = C || {}; if (!c()) return null;
var D = p(C), E = [], F = [], G = c(), H = C.classe === "acessorio" ? G.produtos[e((C.obj || {}).acessorio) + "." + e((C.obj || {}).variante)] : G.produtos[e((C.valores || {}).Fabricante) + " " + e((C.valores || {}).Codigo)] || G.produtos[(G.produtoDe || {})[e((C.valores || {}).Fabricante) + " " + e((C.valores || {}).Codigo)]] || null;
function I(Q, R) { var S = E.filter(function (T) { return T.id === Q; })[0]; if (!S) { S = { id: Q, nome: R, itens: [] }; E.push(S); } return S; }
var J = I("pc", "Peso e custo");
[["Peso", s(C)], ["Custo", t(C)]].forEach(function (Q) { if (Q[1].itens) J.itens = J.itens.concat(Q[1].itens); else F.push({ rotulo: Q[0], motivo: Q[1].motivo }); });
if (D.semDado) F.push({ rotulo: "Material", motivo: "sem ficha de propriedades para este material" });
else if (!D.lista.length) F.push({ rotulo: "Material", motivo: "a ficha do fabricante não diz de que a peça é feita" });
var K = D.lista.length > 1, L = w(C, D);
D.lista.forEach(function (Q) {
var R = G.materiais[Q.id], S = {}, T = b("BimPeso", "./bimpeso.js"), U = R.peso6120 && T ? T.casarMaterial(R.peso6120) : null;
[R.campos, Q.linha ? G.linhas[Q.linha].campos : null, H && H.material === Q.id ? H.campos : null].forEach(function (V) { Object.keys(V || {}).forEach(function (W) { S[W] = V[W]; }); });
if (C.classe === "conexao" && o.test(e((C.obj || {}).tipo))) delete S.corNome;
if (!S.composicao) I(K ? "m-" + Q.id : "mat", K ? R.nome : "Material").itens.push({ rotulo: "Material", texto: R.nome, obs: "conforme a ficha da peça" });
if (U) I(K ? "m-" + Q.id : "fis", K ? R.nome : "Físicas e mecânicas").itens.push({ rotulo: "Peso específico", texto: h(U.kNm3) + " kN/m³", refs: [[e(U.ref).split(",")[0], e(U.ref).split(",").slice(1).join(",").trim(), ""]] });
Object.keys(G.campos).forEach(function (V) {
var W = S[V]; if (!W) return;
var X = G.campos[V][1] + (K ? " (" + R.nome + ")" : "");
if (W.pend) { F.push({ rotulo: X, motivo: W.pend }); return; }
var Y = r(V, W, C); if (!Y) return;
var Z = G.grupos.filter(function (_) { return _[0] === G.campos[V][0]; })[0];
I(K ? "m-" + Q.id : Z[0], K ? R.nome : Z[1]).itens.push(Y);
});
if (U && !Object.keys(R.campos).length) F.push({ rotulo: "Demais propriedades" + (K ? " (" + R.nome + ")" : ""), motivo: "a liga e a ficha do material não estão no catálogo carregado" });
});
if (L.length) { var M = I("luz", "Cor, luz e pintura"); M.itens = L.concat(M.itens); }
var N = x(C);
F = F.concat(N.faltam);
var O = ["pc"].concat(G.grupos.map(function (Q) { return Q[0]; }));
function P(Q) { var R = O.indexOf(Q.id); return R < 0 ? 0.5 : R; }
return { grupos: E.filter(function (Q) { return Q.itens.length; }).map(function (Q, R) { return [Q, R]; }).sort(function (Q, R) { return P(Q[0]) - P(R[0]) || Q[1] - R[1]; }).map(function (Q) { return Q[0]; }), montagem: N.montagem, uso: N.uso, faltam: F };
}
function z(C) {
if (C.tabela) return '<table class="hfp-m">' + (C.cab ? "<thead><tr>" + C.cab.map(function (D) { return "<th>" + f(D) + "</th>"; }).join("") + "</tr></thead>" : "") + "<tbody>" + C.tabela.map(function (D) { return "<tr>" + D.map(function (E) { return "<td>" + f(E) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
return (C.amostra ? '<i class="hfp-cor" style="background:' + f(C.amostra) + '"></i>' : "") + f(C.texto);
}
function A(C) {
if (!C) return '<p class="hfp-aviso">As propriedades não carregaram. Confira a conexão e abra a ficha de novo.</p>';
var D = [];
function E(J) { for (var K = 0; K < D.length; K++) if (D[K][0] === J[0] || (J[2] && D[K][1] === J[2])) return K + 1; D.push([J[0], J[2]]); return D.length; }
function F(J) { return d(J.refs).filter(function (K) { return K && K[0]; }).map(function (K) { return "[" + E(K) + "]" + (K[1] ? " " + f(K[1]) : ""); }).join("; "); }
function G(J, K) { return d(K).length ? "<h4>" + J + '</h4><ul class="hfp-lista">' + K.map(function (L) { return "<li>" + f(L.texto) + " <small>" + F(L) + "</small></li>"; }).join("") + "</ul>" : ""; }
function H(J) {
var K = F(J);
return "<tr><th>" + f(J.rotulo) + "</th><td>" + z(J) + (J.obs || K ? "<small>" + [f(J.obs || ""), K].filter(Boolean).join(" · ") + "</small>" : "") + "</td></tr>";
}
var I = C.grupos.map(function (J) { return "<h4>" + f(J.nome) + '</h4><table class="hfp-t">' + J.itens.map(H).join("") + "</table>"; }).join("");
I += G("Montagem", C.montagem) + G("Uso e manutenção", C.uso);
if (d(C.montagem).length) I += '<p class="hfp-nota">Instrução do fabricante citado. Se a peça comprada for de outra marca, vale a folha que vem com ela.</p>';
if (C.faltam.length) I += '<h4>Ainda sem fonte</h4><table class="hfp-t hfp-falta">' + C.faltam.map(function (J) { return "<tr><th>" + f(J.rotulo) + "</th><td>" + f(J.motivo) + "</td></tr>"; }).join("") + "</table>";
if (D.length) I += "<h4>Fontes</h4><ol class=\"hfp-fontes\">" + D.map(function (J) { return "<li>" + (J[1] ? '<a href="' + f(J[1]) + '" target="_blank" rel="noopener">' + f(J[0]) + "</a>" : f(J[0])) + "</li>"; }).join("") + "</ol>";
return '<div class="hfp-props">' + I + "</div>";
}
var B = { VERSAO: 1, de: y, html: A };
a.HidProps = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
