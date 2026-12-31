/*RA:8ac73810154a7d1f471d2bf3fc42aff5:5f5bf46cb48fbeac7566b3295fcc1002*/
(function (a) {
"use strict";
function b(L, M) { if (a[L]) return a[L]; if (typeof require === "function") { try { return require(M); } catch (N) {} } return null; }
function c() { return b("EleAparelhosDados", "./eleaparelhosdados.js") || { aparelhos: [], limites: {}, niveis: {} }; }
function d() { return b("EleRegras", "./eleregras.js"); }
function e() { return b("EleAuto", "./eleauto.js"); }
function f(L) { return Array.isArray(L) ? L : []; }
function g(L, M) { var N = Number(L); return L != null && L !== "" && isFinite(N) ? N : M; }
function h(L) { return Math.round(L * 10000) / 10000; }
function i(L) { return (Math.round(L * 100) / 100).toFixed(2).replace(".", ","); }
function j(L, M) { var N = L[0] - M[0], O = L[1] - M[1]; return Math.sqrt(N * N + O * O); }
function k(L) { return L === true || L === "true" || L === 1 || L === "1" || L === "sim"; }
function l(L) { return L == null ? L : JSON.parse(JSON.stringify(L)); }
var m = "orcapro:eleaparelhos:cfg";
var n = ["auto", "mobiliario", "chuveiroTodos", "luzExterna", "fitaSanca"];
var o = { auto: true, mobiliario: true, chuveiroTodos: true, luzExterna: true, fitaSanca: true };
var p = 2;
function q() { try { var L = JSON.parse(a.localStorage.getItem(m) || "null"); if (L && typeof L === "object") n.forEach(function (M) { if (M === "chuveiroTodos" && L._v !== p) return; if (typeof L[M] === "boolean") o[M] = L[M]; }); } catch (M) {} }
function r() { try { var L = { _v: p }; n.forEach(function (M) { L[M] = o[M]; }); a.localStorage.setItem(m, JSON.stringify(L)); } catch (M) {} }
function s() { return !!o.auto; }
function t(L, M) { if (n.indexOf(L) >= 0) { o[L] = !!M; r(); } return o[L]; }
function u(L) { L = L || {}; if (o.mobiliario === false) L.mobiliario = false; L.chuveiroTodos = o.chuveiroTodos !== false; if (o.luzExterna === false) L.luzExterna = false; if (o.fitaSanca === false) L.fitaSanca = false; return L; }
function v(L, M) {
var N = M[L.param];
if (N === undefined) { return L.op === "!="; }
if (L.op === "==") return typeof L.valor === "boolean" ? k(N) === L.valor : N === L.valor;
if (L.op === "!=") return typeof L.valor === "boolean" ? k(N) !== L.valor : N !== L.valor;
if (L.op === ">=") return g(N, 0) >= L.valor;
return false;
}
function w(L, M, N, O, P, Q) {
var R = L.casar || {}, S = false;
if (f(R.fam).indexOf(String(M || "")) >= 0) S = true;
else if (R.peca && N && R.peca === N) S = true;
else if (f(R.nomes).length && O && R.nomes.indexOf(String(O).toLowerCase()) >= 0) S = true;
if (!S) return false;
return Q || f(R.quando).every(function (T) { return v(T, P); });
}
function x(L, M, N) {
var O = d(), P = L.potW, Q = null;
if (P === "btu") { Q = O && O.potenciaAr ? O.potenciaAr(M) : null; P = Q ? Q.W : null; }
var R = L.tensaoV, S = L.fp, T = P > 0 && R > 0 ? P / (R * (S > 0 ? S : 1)) : null;
var U = L.forcaDireta ? "direta" : (T == null ? "tomada" : T <= N.correnteT10.valor + 1e-9 ? "tomada" : T <= N.correnteT20.valor + 1e-9 ? "tomada" : "direta");
var V = U === "direta" ? null : (T == null ? "t20" : T <= N.correnteT10.valor + 1e-9 ? "t10" : "t20");
var W = L.tipoPonto === "TETO" ? "TETO" : (U === "direta" ? "LD" : "TUE");
var X = T == null || U === "direta" || T > N.correnteExclusivo.valor + 1e-9;
return {
id: L.id, chave: null, sufixo: L.sufixo || "", rotulo: L.rotulo, potW: P, pAr: Q, tensaoV: R, fp: S, ligacao: U, tipoPonto: W, tipoTomadaId: V,
correnteTomada_A: V === "t10" ? 10 : V === "t20" ? 20 : null, corrente_A: T == null ? null : Math.round(T * 100) / 100, exclusivo: X,
dr: !!L.dr, altura_m: L.altura_m, posicao: l(L.posicao), circuito: L.circuito, confirmar: L.confirmar || null, noVolume: !!L.noVolume, semParede: !!L.semParede, delegado: L.delegado || null,
fontes: { potencia: { texto: L.potWFonte, nivel: L.potWNivel }, altura: { texto: L.alturaFonte, nivel: L.alturaNivel }, posicao: L.posicao ? { texto: L.posicao.fonte, nivel: L.posicao.nivel } : null,
limites: { t10: N.correnteT10, t20: N.correnteT20, exclusivo: N.correnteExclusivo, distMax: N.distMax } }
};
}
function y(L, M, N) {
L = L || {};
var O = c(), P = L.famId || L.id, Q = L.mep && L.mep.peca ? L.mep.peca : null, R = {}, S;
f(L.parametros).forEach(function (ca) { if (ca && ca.nome) R[ca.nome] = ca.valor; });
if (L.famId && typeof M === "function") { try { var T = M(L.famId, L.tipoId, L.inst || {}); if (T && T.valores) Object.keys(T.valores).forEach(function (ca) { R[ca] = T.valores[ca]; }); if (T && T.mep && T.mep.peca) Q = T.mep.peca; } catch (ca) {} }
Object.keys(L.inst || {}).forEach(function (ca) { R[ca] = L.inst[ca]; });
var U = g(R.Capacidade_BTUh, 0), V = [];
for (S = 0; S < O.aparelhos.length; S++) {
var W = O.aparelhos[S];
if (!w(W, P, Q, L.nome, R, N && N.semCondicao)) continue;
var X = O.aparelhos.filter(function (ca) { return w(ca, P, Q, L.nome, R, N && N.semCondicao); }).length, Y = !W.sufixo;
var Z = X === 1 ? g(R.Potencia_W, 0) : (Y ? g(L.inst && L.inst.Potencia_W, 0) : 0), _ = X === 1 ? g(R.Tensao_V, 0) : (Y ? g(L.inst && L.inst.Tensao_V, 0) : 0), $ = W, aa = false;
if ((Z > 0 && Z !== W.potW) || (_ > 0 && _ !== W.tensaoV)) { $ = l(W); if (Z > 0 && Z !== W.potW) $.potW = Z; if (_ > 0 && _ !== W.tensaoV) $.tensaoV = _; aa = true; }
var ba = x($, U, O.limites); ba.placa = aa; ba.quando = l(W.casar.quando || []); ba.chave = (L.id && L.famId ? String(L.id) : "") + (W.sufixo ? "-" + W.sufixo : "");
V.push(ba);
}
return V;
}
function z(L) { return L.tipoPonto === "LD" ? "LD (ligação direta)" : L.tipoPonto === "TETO" ? "Ponto no teto" : "TUE " + L.correnteTomada_A + " A"; }
function A(L) {
return f(L).map(function (M) {
if (!M || !M.id) return M;
var N = y({ id: M.id, mep: M.mep, nome: M.nome, parametros: M.parametros }, null, { semCondicao: true }).filter(function (V) { return !V.delegado; });
if (!N.length) return M;
var O = l(M), P = N[0], Q = {};
O.parametros = f(O.parametros); O.conectores = f(O.conectores);
var R = c().aparelhos.filter(function (V) { return V.id === P.id; })[0];
if (R) f(O.tipos).forEach(function (V) {
var W = V && (V.valores || V.v), X = g(W && W.Potencia_W, 0), Y = g(W && W.Tensao_V, 0);
if (!W || !(X > 0 && Y > 0) || !/^TUE/i.test(String(W.Tipo_ponto || ""))) return;
var Z = l(R); Z.potW = X; Z.tensaoV = Y;
if (x(Z, 0, c().limites).tipoPonto === "LD") W.Tipo_ponto = "LD";
});
O.parametros.forEach(function (V) { Q[V.nome] = 1; });
function S(V, W, X, Y) { if (!Q[V]) O.parametros.push({ nome: V, tipoDado: W, escopo: "instancia", valor: X, grupo: "Elétrica", descricao: Y }); }
S("Potencia_W", "numero", P.potW || 0, "Potência típica (W) — " + (P.fontes.potencia.texto || "") + " [nível " + P.fontes.potencia.nivel + "]; a placa do aparelho manda");
S("Tensao_V", "numero", P.tensaoV, "Tensão (V)");
S("Tipo_ponto", "texto", z(P), "Ponto que o aparelho pede (TUE 10/20 A ou ligação direta)");
if (!O.conectores.some(function (V) { return V && V.sistema === "eletrica"; })) {
var T = P.posicao && (P.posicao.ref === "atras" || P.posicao.ref === "sob_bancada") && P.altura_m != null ? String(P.altura_m) : "0";
var U = f(P.quando).filter(function (V) { return V.op === "==" && V.valor === true && Q[V.param]; }).map(function (V) { return V.param; })[0];
O.conectores.push({ id: "el", visivel: U || undefined, nome: "Alimentação elétrica (" + z(P) + ")", sistema: "eletrica", dn: 25, x: String(P.posicao ? P.posicao.lateral_m || 0 : 0), y: T, z: "0", papel: "entrada", dir: { x: 0, y: 0, z: -1 }, origemPos: "catalogo",
aConferir: "ponto de ligação elétrica do aparelho (eleaparelhos.js, 06/11/2026): posição de projeto, a conferir no manual do modelo" });
}
return O;
});
}
function B(L, M) { return L.pontos.filter(function (N) { return N.id === M; }).concat(L.caixas.filter(function (N) { return N.id === M; })); }
function C(L, M) {
M = M || {};
var N = d(), O = e(), P = { ok: true, ops: [], itens: [], avisos: [], pendencias: [] };
if (!N || !O || !M.estado) return { ok: false, motivo: "sem o estado do modelo", ops: [], itens: [], avisos: [], pendencias: [] };
var Q = N.criterios(M.criterios), R = c(), S = O.leitura(M.estado, M.avaliarFam), T = g(R.limites.distMax && R.limites.distMax.valor, Q.distTue.valor);
var U = String(L.id);
var V = f(M.estado.familias).filter(function (Y) { return Y && String(Y.id) === U; })[0] || L;
var W = y({ id: U, famId: V.famId, tipoId: V.tipoId, inst: V.inst || L.inst }, M.avaliarFam);
var X = f(M.estado.familias).filter(function (Y) { return Y && Y.famId === V.famId; }).length;
if (!W.length) return { ok: true, ops: [], itens: [], avisos: [], pendencias: [], semRegra: true };
W.forEach(function (Y) {
if (Y.delegado) { P.avisos.push(Y.rotulo + ": o ponto vem da Ligação da iluminação (" + Y.delegado + "): ponto de luz no teto + interruptor."); return; }
var Z = S.aparelhos.filter(function (sa) { return sa.chave === Y.chave; })[0];
if (!Z) { P.pendencias.push({ aparelho: U, texto: Y.rotulo + " (" + U + "): fora de um ambiente delimitado — lance o ambiente e religue, ou lance o ponto à mão." }); return; }
var _ = S.ambientes.filter(function (sa) { return sa.id === Z.amb; })[0];
if (!_) { P.pendencias.push({ aparelho: U, texto: Y.rotulo + " (" + U + "): fora de um ambiente delimitado — lance o ambiente e religue." }); return; }
if (Y.semParede) { P.pendencias.push({ aparelho: U, texto: Y.rotulo + " (" + U + ") fica no meio do ambiente — o ponto vem pelo piso: lance à mão." }); return; }
var $ = "elee-" + Y.chave, aa = Y.altura_m, ba = { tom: { ligacao: Y.ligacao, tipoId: Y.tipoTomadaId } };
var ca = B(S, $), da = ca.filter(function (sa) { return j(sa.p, Z.p) <= T + 1e-6; })[0];
if (da) { P.itens.push({ aparelho: U, existente: da.id, acao: "ja-existe" }); return; }
var ea = S.pontos.concat(S.caixas).filter(function (sa) { return !sa.auto && sa.pav === Z.pav && j(sa.p, Z.p) <= T + 1e-6 && O.serveTue(ba, sa); })[0];
if (ea) { P.itens.push({ aparelho: U, existente: ea.id, acao: "ja-existe" }); return; }
var fa = O.candidatos(S, M.estado, M.avaliarFam, _, Q).map(function (sa) { sa.pav = _.pav; return sa; })
.filter(function (sa) { return j(sa.P, Z.p) <= T + 1e-6; }).sort(function (sa, ta) { return j(sa.P, Z.p) - j(ta.P, Z.p); });
var ga = null, ha = null;
for (var ia = 0; ia < fa.length && !ga; ia++) { var ja = O.verificar(S, Q, fa[ia], aa, { exceto: U, semBox: Y.noVolume }); if (!ja) ga = fa[ia]; else if (!ha) ha = ja; }
if (!ga) { P.pendencias.push({ aparelho: U, texto: "\"" + _.nome + "\": não achei parede livre a ≤ " + i(T) + " m de " + Y.rotulo + " (" + U + ")" + (ha ? " — " + ha : "") + ". Lance o ponto à mão." }); return; }
ca.forEach(function (sa) { P.ops.push({ op: "apagar", id: sa.id }); });
if (B(S, $ + "-cx").length) P.ops.push({ op: "apagar", id: $ + "-cx" });
var ka = ga.P, la = ga.dir, ma = [ka[0] + la[0] * 0.005, ka[1] + la[1] * 0.005], na = [ka[0] - la[0] * 0.025, ka[1] - la[1] * 0.025], oa = _.base;
var pa = "aparelho " + Y.rotulo.toLowerCase(), qa = X > 1 ? Y.circuito + "-" + U : Y.circuito;
if (Y.ligacao !== "direta") P.ops.push({ op: "familia", id: $, famId: "ra-tomada", tipoId: Y.tipoTomadaId, x: h(ma[0]), y: h(oa), z: h(ma[1]), rotY: ga.rotY, inst: { Altura_montagem: h(aa), Circuito: qa, Origem: pa, Lig: "apar-" + U }, lig: "apar-" + U });
P.ops.push({ op: "peca", id: Y.ligacao === "direta" ? $ : $ + "-cx", peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: h(na[0]), y: h(oa + aa), z: h(na[1]), rotY: ga.rotY, alturaPiso: h(aa), lig: "apar-" + U, circuito: qa, origem: pa, comentarios: "Origem: " + pa + "; Circuito: " + qa });
var ra = "ponto criado: " + (Y.ligacao === "direta" ? "ligação direta (caixa 4×2)" : "TUE " + Y.correnteTomada_A + " A") + " a " + i(aa) + " m";
P.itens.push({ aparelho: U, id: $, acao: ca.length ? "movido" : "criado", tipo: Y.tipoPonto, tomada: Y.tipoTomadaId, altura: h(aa), circuito: qa, origem: pa, exclusivo: Y.exclusivo, dr: Y.dr, potW: Y.potW, tensaoV: Y.tensaoV, corrente_A: Y.corrente_A, aviso: ra, ambiente: _.id });
if (Y.exclusivo) P.itens[P.itens.length - 1].exclusivoMotivo = Y.corrente_A != null && Y.ligacao !== "direta" ? "I = " + i(Y.corrente_A) + " A > " + R.limites.correnteExclusivo.valor + " A (NBR 5410 9.5.3.1)" : "ligação direta / potência pela placa";
if (Y.confirmar) P.pendencias.push({ aparelho: U, texto: Y.confirmar + " (" + $ + ")." });
if (!(Y.potW > 0)) P.pendencias.push({ aparelho: U, texto: Y.rotulo + " (" + U + ") sem potência conhecida — informe a da placa." });
});
return P;
}
function D(L, M) {
var N = e(), O = N.leitura(L, M), P = c(), Q = P.aparelhos.map(function (U) { return U.sufixo; }).filter(Boolean);
var R = {}; f(L && L.familias).forEach(function (U) { if (U && U.id != null) R[String(U.id)] = 1; });
var S = {}, T = [];
O.pontos.concat(O.caixas).forEach(function (U) {
var V = /^elee-(.+?)(-cx)?$/.exec(String(U.id)); if (!V) return;
var W = V[1], X = W;
Q.forEach(function (Z) { if (W.slice(-Z.length - 1) === "-" + Z) X = W.slice(0, -Z.length - 1); });
if (R[W] || R[X] || S[V[1]]) return;
S[V[1]] = 1;
var Y = ["elee-" + W, "elee-" + W + "-cx"].filter(function (Z) { return B(O, Z).length; });
T.push({ aparelho: X, id: "elee-" + W, ids: Y, ops: Y.map(function (Z) { return { op: "apagar", id: Z }; }), texto: "O aparelho " + X + " não existe mais: apagar o ponto " + Y.join(" e ") + "?" });
});
return T;
}
var E = null;
function F(L, M, N) {
E = null;
if (!o.auto || !L || !L.famId) return null;
var O = y({ id: L.id, famId: L.famId, tipoId: L.tipoId, inst: L.inst }, N).filter(function (T) { return !T.delegado; });
if (!O.length) return null;
var P = b("BimEdit", "./bimedit.js"); if (!P) return null;
var Q = P.aplicar(l(f(M)).concat([l(L)]));
var R = C(L, { estado: Q, avaliarFam: N });
E = R;
if (!R.ok || !R.ops.length) return null;
var S = R.itens.filter(function (T) { return T.aviso; }).map(function (T) { return T.aviso; }).join("; ");
return { op: "lote", id: "apar-" + Date.now().toString(36), origem: "aparelho", pedido: "Aparelho com o ponto elétrico (" + S + ")", ops: [L].concat(R.ops) };
}
function G(L, M, N) {
if (!o.auto || !L) return null;
var O = L.op === "lote" ? f(L.ops) : [L], P = [];
O.forEach(function (V) { if (V && V.op === "mover" && V.id != null && P.indexOf(String(V.id)) < 0) P.push(String(V.id)); });
if (!P.length) return null;
var Q = b("BimEdit", "./bimedit.js"); if (!Q) return null;
var R = l(f(M)), S;
try { S = Q.aplicar(R.concat([l(L)])); } catch (V) { return null; }
var T = [];
P.forEach(function (V) {
var W = f(S.familias).filter(function (Y) { return Y && String(Y.id) === V; })[0];
if (!W || !y({ id: V, famId: W.famId, tipoId: W.tipoId, inst: W.inst }, N).filter(function (Y) { return !Y.delegado; }).length) return;
var X = C({ id: V, inst: W.inst }, { estado: S, avaliarFam: N });
if (X && X.ok) X.ops.forEach(function (Y) { T.push(Y); });
});
if (!T.length) return null;
var U = L.op === "lote" ? l(L) : { op: "lote", id: "aparmv-" + Date.now().toString(36), origem: "aparelho", pedido: "Aparelho movido: o ponto elétrico vai junto", ops: [l(L)] };
U.ops = U.ops.concat(T);
return Q.sanear([U])[0] || null;
}
function H(L, M) {
var N = L && L.instalacoes; if (!N) return false;
var O = {}, P = {};
[N.trechos, N.pecas, N.acessorios].forEach(function (Q) { f(Q).forEach(function (R) { if (R && R.id != null) O[String(R.id)] = 1; }); });
f(L.familias).forEach(function (Q) { if (Q && Q.id != null) P[String(Q.id)] = 1; });
return f(M).every(function (Q) { return Q && Q.op === "apagar" && Q.id != null && O[String(Q.id)] && !P[String(Q.id)]; });
}
function I(L, M, N, O) {
var P = b("BimEdit", "./bimedit.js"); if (!P || !f(M).length) return null;
if (O && O.estado) O = O.estado;
if (O && !Array.isArray(O.familias)) O = null;
if (O && H(O, M)) return null;
var Q = {}, R = l(f(L)), S, T;
try {
if (O) {
T = P.aplicar(l(f(L)).concat(l(M)));
var U = {}; f(T.familias).forEach(function (Y) { if (Y && Y.id != null) U[String(Y.id)] = 1; });
if (f(O.familias).every(function (Y) { return !Y || Y.id == null || U[String(Y.id)]; })) return null;
}
S = P.aplicar(R); D(S, N).forEach(function (Y) { Q[Y.id] = 1; });
if (!T) T = P.aplicar(l(f(L)).concat(l(M)));
} catch (Y) { return null; }
var V = D(T, N).filter(function (Y) { return !Q[Y.id]; });
if (!V.length) return null;
var W = V.map(function (Y) {
var Z = f(S.familias).filter(function ($) { return $ && Y.ids.indexOf(String($.id)) >= 0 && $.famId === "ra-tomada"; })[0], _ = Z && /^t(\d+)$/.exec(String(Z.tipoId || ""));
return { aparelho: Y.aparelho, ids: Y.ids, descricao: _ ? "TUE " + _[1] + " A" : (Z ? "tomada" : "ligação direta") };
});
var X = []; V.forEach(function (Y) { Y.ops.forEach(function (Z) { X.push(Z); }); });
return { ops: X, itens: W, texto: "Apagar também o ponto (" + W.map(function (Y) { return Y.descricao; }).join(", ") + ")?" };
}
function J() {
var L = E; if (!L) return "";
var M = L.itens.filter(function (N) { return N.aviso; }).map(function (N) { return N.aviso; });
if (M.length) return " — " + M.join("; ") + " (Ctrl+Z desfaz tudo)";
return L.pendencias.length ? " — sem ponto: " + L.pendencias[0].texto : "";
}
q();
var K = { paraFamilia: y, aumentar: A, pontoPara: C, orfaos: D, aoApagar: I, aoMover: G, aoColocar: F, rotuloColocar: J, ligado: s, definir: t, noCriterio: u, cfg: o, dados: c };
a.EleAparelhos = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
