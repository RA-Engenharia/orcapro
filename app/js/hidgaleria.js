/*RA:66c2460a6d6653c4e09541926f9ef38e:8a64395885a61761a6e0194935901972*/
(function (a) {
"use strict";
function b(L) { return Array.isArray(L) ? L : []; }
function c(L) { return L == null ? "" : String(L); }
function d(L, M) {
if (a[L]) return a[L];
if (typeof require === "function") { try { return require(M); } catch (N) { } }
return null;
}
function e(L) { L = c(L); return (L.normalize ? L.normalize("NFD").replace(/[̀-ͯ]/g, "") : L).toLowerCase(); }
var f = "img/hid-pecas/", g = 256;
var h = { caixa_sifonada: { tipo: "caixa_sifonada" }, terminal_ventilacao: { material: "pvc_esgoto", tipo: "terminal_ventilacao" }, espera_maquina: { material: "pvc_esgoto", tipo: "joelho90" } };
function i(L, M) { L = e(L); M = e(M); return !L || !M || /^\(/.test(L) || L.indexOf(M) >= 0 || M.indexOf(L) >= 0; }
function j(L, M) {
var N = c(L).replace(/\D/g, "").replace(/^0+/, ""), O = Object.keys(M || {}); if (!N || !O.length) return true;
return O.some(function (P) { return c(M[P]).split("/").some(function (Q) { return Q.replace(/\D/g, "").replace(/^0+/, "") === N; }); });
}
function k(L) {
var M = d("FamFotos", "./famfotos.js"); if (!M) return null;
var N = L.famId ? M.de(L.famId, { nome: L.tipoNome, valores: { Fabricante: L.fabricante, Codigo: L.codigo } }) : M.daPeca({ tipo: L.tipo, material: L.material, variante: L.variante });
if (!N) return null;
return { src: N.foto, figura: null, foto: N.foto, desenho: null, codigos: null, titulo: N.produto, fabricante: N.fabricante, origem: M.origem(N), famFoto: N };
}
function l(L) {
var M = d("HidFotos", "./hidfotos.js"); if (!M || !L) return null;
var N = null;
if (L.peca) { var O = h[L.peca]; N = O ? M.daPeca(O) : null; }
else if (L.variante) N = M.daPeca({ tipo: c(L.tipo), variante: L.variante });
else if (L.famId) { N = M.daPeca({ familia: L.famId, codigo: L.codigo }); if (N && !N.exato && (!i(L.fabricante, N.fabricante) || !j(L.codigo, N.codigos))) N = null; }
else if (L.tipo && L.material) N = M.daPeca({ material: L.material, tipo: L.tipo });
if (!N || !N.figura) return L.peca ? null : k(L);
return { src: f + N.figura + "-" + g + ".webp", figura: N.figura, foto: N.foto, desenho: N.desenho, codigos: N.codigos, titulo: N.titulo, fabricante: N.fabricante, origem: M.origem(N) };
}
var m = [["pvc_soldavel", "Água fria, PVC soldável marrom"], ["pvc_descarga", "Descarga, PVC branco"], ["pvc_roscavel", "Água fria, PVC roscável"], ["cpvc", "Água quente, CPVC"], ["ppr", "Água quente, PPR"], ["cobre", "Água quente, cobre"],
["pvc_esgoto", "Esgoto, PVC série normal"], ["pvc_serie_r", "Esgoto e pluvial, PVC série reforçada"], ["pvc_esgoto_enterrado", "Esgoto enterrado, PVC ocre"], ["soltas", "Peças avulsas de esgoto"], ["semcatalogo", "Sem peça no catálogo"]];
var n = [["agua_fria", "Água fria"], ["agua_quente", "Água quente"], ["esgoto", "Esgoto"], ["ventilacao", "Ventilação"], ["pluvial", "Águas pluviais"], ["dreno", "Dreno de ar-condicionado"], ["frigorigeno", "Linha frigorígena"], ["incendio", "Incêndio"], ["industrial", "Industrial"]];
var o = [["bacias", "Bacias sanitárias", /bacia|vaso sanit/], ["descarga", "Válvulas e caixas de descarga", /descarga/], ["mictorios", "Mictórios", /mictor/], ["lavatorios", "Lavatórios e cubas", /lavatorio|\bcuba/],
["pias", "Pias e tanques de lavar", /\bpia\b|tanque de lavar/], ["chuveiros", "Chuveiros e duchas", /chuveiro|ducha/], ["torneiras", "Torneiras e misturadores", /torneira|misturador/],
["sifonadas", "Caixas sifonadas", /caixa sifonada/], ["ralos", "Ralos", /\bralo/], ["gordura", "Caixas de gordura", /gordura 100|^caixa de gordura/], ["inspecao", "Caixas de inspeção e de areia", /caixa de inspecao|caixa de areia/],
["reservatorios", "Caixas d'água e reservatórios", /caixa d.agua|cisterna|reservatorio|tanque (cil|ret)/], ["infiltracao", "Sumidouros e valas", /sumidouro|vala/],
["pressurizadores", "Pressurizadores", /pressurizador/], ["bombas", "Bombas", /bomba/], ["aquecedores", "Aquecedores e boilers", /aquecedor|boiler/], ["hidrometro", "Hidrômetro", /hidrometro/], ["outros", "Outros", null]];
var p = [["esfera", "Registros de esfera", /registro de esfera/], ["gaveta", "Registros de gaveta", /registro de gaveta/], ["pressao", "Registros de pressão", /registro de pressao/], ["retencao", "Válvulas de retenção", /retencao/],
["boia", "Torneiras de boia", /boia/], ["unioes", "Uniões", /uniao/], ["adaptadores", "Adaptadores", /adaptador/], ["outros", "Outros", null]];
var q = [["joelhos", "Joelhos", /^joelho/], ["curvas", "Curvas", /^curva/], ["tes", "Tês", /^te(_|$)/], ["juncoes", "Junções", /^(juncao|cruzeta)/], ["luvas", "Luvas", /^luva(?!_reducao)/], ["reducoes", "Reduções e buchas", /^(reducao|bucha|luva_reducao)/],
["adaptadores", "Adaptadores", /^(adaptador|transicao)/], ["unioes", "Uniões", /^uniao/], ["tampoes", "Caps e plugs", /^(cap|plug)/], ["terminais", "Terminais", /^terminal/], ["outras", "Outras", null]];
var r = ["joelho90", "joelho45", "joelho90_reducao", "joelho_bucha", "joelho_rosca", "curva90", "curva90_curta", "curva45", "curva45_curta", "te", "te_reducao", "te_bucha", "te_rosca", "te_transicao", "te_inspecao",
"juncao", "juncao_reducao", "juncao_dupla", "juncao_invertida", "luva", "luva_correr", "luva_bucha", "luva_rosca", "bucha", "bucha_longa", "luva_reducao", "reducao", "adaptador", "adaptador_caixa", "transicao", "uniao", "uniao_mista", "uniao_flangeada", "cap", "plug"];
function s(L) { var M = r.indexOf(c(L)); return M < 0 ? r.length : M; }
function t(L, M) { for (var N = 0; N < L.length; N++) if (!L[N][2] || L[N][2].test(M)) return L[N]; return L[L.length - 1]; }
var u = { pvc_soldavel: "Água fria", pvc_descarga: "Descarga", pvc_roscavel: "Roscável", cpvc: "CPVC", ppr: "PPR", cobre: "Cobre", pvc_esgoto: "Esgoto", pvc_serie_r: "Esgoto série R", pvc_esgoto_enterrado: "Ocre", soltas: "Avulsas", semcatalogo: "Sem catálogo",
pluvial: "Pluvial", dreno: "Dreno", frigorigeno: "Frigorígena", bacias: "Bacias", descarga: "Descarga", lavatorios: "Lavatórios", pias: "Pias e tanques", chuveiros: "Chuveiros", torneiras: "Torneiras", sifonadas: "Sifonadas", gordura: "Gordura", inspecao: "Inspeção e areia",
reservatorios: "Caixas d'água", infiltracao: "Sumidouros", aquecedores: "Aquecedores", esfera: "Esfera", gaveta: "Gaveta", pressao: "Pressão", retencao: "Retenção", boia: "Boia",
reducoes: "Reduções", tampoes: "Caps e plugs" };
function v(L, M) { for (var N = 0; N < L.length; N++) if (L[N][0] === M) return L[N]; return null; }
var w = { pvc_soldavel: "agua_fria", pvc_descarga: "agua_fria", pvc_roscavel: "agua_fria", cpvc: "agua_quente", ppr: "agua_quente", cobre: "agua_quente", pvc_esgoto: "esgoto", pvc_esgoto_enterrado: "esgoto", soltas: "esgoto", pvc_serie_r: "pluvial" };
function x(L) { var M = d("BimInst", "./biminst.js"), N = M && M.SISTEMAS ? M.SISTEMAS[L] : null; return N && N.cor ? N.cor : ""; }
function y(L) { return { id: L[0], nome: L[1], curto: u[L[0]] || L[1], cor: x(w[L[0]] || L[0]) }; }
function z(L) { return e(L.nome).replace(/^(lou|esg|af|aq|eq|inc|clim)_/, "").replace(/\(.*$/, ""); }
function A(L, M) {
var N = M === "acessorio" && L.cat ? M : L.cat || "", O;
if (N === "tubo") { O = v(n, L.sistema); return O ? y(O) : { id: L.sistema || "outros", nome: L.sistemaNome || "Outros" }; }
if (N === "conexao") {
if (L.famId) return y(v(m, "soltas"));
if (!L.material) return y(v(m, "semcatalogo"));
O = v(m, L.material); return O ? y(O) : { id: L.material, nome: L.materialNome || L.material };
}
if (N === "acessorio") return y(t(p, z(L)));
if (N === "aparelho") return y(t(o, z(L)));
return { id: e(L.grupo) || "outros", nome: L.grupo || "Outros" };
}
function B(L, M) {
var N = L.galeria || {}, O = N.cat === "conexao" && M === "acessorio", P = L.bitolas || "";
return { nome: L.curto || c(L.nome), sub: O ? [L.materialNome, P].filter(Boolean).join(", ") : P };
}
function C(L, M) {
var N = L === "tubo" ? n : L === "conexao" ? m : L === "acessorio" ? p : L === "aparelho" ? o : [], O;
for (O = 0; O < N.length; O++) if (N[O][0] === M) return O;
return N.length;
}
function D(L) { return L.cat === "conexao" && L.tipo ? y(t(q, c(L.tipo))) : null; }
function E(L) { for (var M = 0; M < q.length; M++) if (q[M][0] === L) return M; return q.length; }
function F(L) { return L ? L.charAt(0).toUpperCase() + L.slice(1) : L; }
function G(L) {
var M = c(L.nome).replace(/^[A-ZÇ]+_/, ""), N = M.split(" — ");
if (L.cat === "conexao" && N.length > 1) M = N[0];
else if (L.cat === "acessorio" && L.variante && N.length > 1) M = F(N.slice(1).join(" — "));
else if (L.cat === "tubo") M = M.replace(/^Tubo (de )?/, "Tubo $1");
return M;
}
function H(L) { return c(L).replace(/\s*[xX×]\s*/g, " × ").replace(/ ?¼/g, " 1/4").replace(/ ?½/g, " 1/2").replace(/ ?¾/g, " 3/4"); }
function I(L) {
var M = b(L).map(c).filter(function (R) { return R && /\d/.test(R); }); if (!M.length) return "";
var N = M.every(function (R) { return /^\d+([.,]\d+)?$/.test(R); }), O = H(M[0]), P = H(M[M.length - 1]);
if (N && M.length > 1) { var Q = M.map(function (R) { return Number(R.replace(",", ".")); }).sort(function (R, S) { return R - S; }); O = c(Q[0]).replace(".", ","); P = c(Q[Q.length - 1]).replace(".", ","); }
return (O === P ? O : O + " a " + P) + (N ? " mm" : "");
}
function J(L, M) {
var N = M || {}, O = N.cat, P = {}, Q = [], R = {}, S = {}, T = [], U = 0;
b(L).forEach(function (X, Y) {
var Z = X.galeria || { grupo: X.grupo }, _ = A(Z, O), $ = O === "acessorio" && Z.cat ? O : Z.cat, aa = O === "acessorio" ? null : D(Z);
var ba = (N.grupos ? N.grupos.indexOf(X.grupo) * 100 : 0) + C($, _.id);
_.id = ($ || "grupo") + ":" + _.id;
var ca = !N.secao || N.secao === _.id, da = !N.tipo || (aa && aa.id === N.tipo);
if (!P[_.id]) { P[_.id] = { id: _.id, nome: _.nome, curto: _.curto || _.nome, n: 0, ord: ba, cor: _.cor || "" }; Q.push(_.id); }
if (da) P[_.id].n++;
if (aa) { if (!R[aa.id]) R[aa.id] = { id: aa.id, nome: aa.nome, curto: aa.curto, n: 0, ord: E(aa.id) }; if (ca) R[aa.id].n++; }
if (!ca || !da) return;
U++;
if (!S[_.id]) { S[_.id] = { id: _.id, nome: _.nome, ord: ba, cor: _.cor || "", grupo: X.grupo, itens: [] }; T.push(_.id); }
S[_.id].itens.push({ it: X, i: Y, t: aa ? E(aa.id) : 0, p: s(Z.tipo) });
});
function V(X, Y) { return X.ord - Y.ord; }
var W = T.map(function (X) { return S[X]; }); if (!N.ordemDaBusca) W.sort(V);
W.forEach(function (X) {
if (!N.ordemDaBusca) X.itens.sort(function (Y, Z) { return Y.t - Z.t || Y.p - Z.p || Y.i - Z.i; });
X.itens = X.itens.map(function (Y) { return Y.it; });
});
return { chips: Q.map(function (X) { return P[X]; }).sort(V), tipos: Object.keys(R).map(function (X) { return R[X]; }).sort(V), secoes: W, total: U };
}
var K = { foto: l, secao: A, familiaTipo: D, nomeCurto: G, rotulo: B, bitolas: I, montar: J, ordemSecao: C, PASTA: f };
a.HidGaleria = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
