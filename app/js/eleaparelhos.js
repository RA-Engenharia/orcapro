/*RA:488412151f78885fb527e4f4bb4e0a95:2541c3e42d96b387c10e1a99f83fc9ac*/
(function (a) {
"use strict";
function b(M, N) { if (a[M]) return a[M]; if (typeof require === "function") { try { return require(N); } catch (O) {} } return null; }
function c() { return b("EleAparelhosDados", "./eleaparelhosdados.js") || { aparelhos: [], limites: {}, niveis: {} }; }
function d() { return b("EleRegras", "./eleregras.js"); }
function e() { return b("EleAuto", "./eleauto.js"); }
function f(M) { return Array.isArray(M) ? M : []; }
function g(M, N) { var O = Number(M); return M != null && M !== "" && isFinite(O) ? O : N; }
function h(M) { return Math.round(M * 10000) / 10000; }
function i(M) { return (Math.round(M * 100) / 100).toFixed(2).replace(".", ","); }
function j(M, N) { var O = M[0] - N[0], P = M[1] - N[1]; return Math.sqrt(O * O + P * P); }
function k(M) { return M === true || M === "true" || M === 1 || M === "1" || M === "sim"; }
function l(M) { return M == null ? M : JSON.parse(JSON.stringify(M)); }
var m = "orcapro:eleaparelhos:cfg";
var n = ["auto", "mobiliario", "chuveiroTodos", "luzExterna", "fitaSanca"];
var o = { auto: true, mobiliario: true, chuveiroTodos: true, luzExterna: true, fitaSanca: true };
var p = 2;
function q() { try { var M = JSON.parse(a.localStorage.getItem(m) || "null"); if (M && typeof M === "object") n.forEach(function (N) { if (N === "chuveiroTodos" && M._v !== p) return; if (typeof M[N] === "boolean") o[N] = M[N]; }); } catch (N) {} }
function r() { try { var M = { _v: p }; n.forEach(function (N) { M[N] = o[N]; }); a.localStorage.setItem(m, JSON.stringify(M)); } catch (N) {} }
function s() { return !!o.auto; }
function t(M, N) { if (n.indexOf(M) >= 0) { o[M] = !!N; r(); } return o[M]; }
function u(M) { M = M || {}; if (o.mobiliario === false) M.mobiliario = false; M.chuveiroTodos = o.chuveiroTodos !== false; if (o.luzExterna === false) M.luzExterna = false; if (o.fitaSanca === false) M.fitaSanca = false; return M; }
function v(M, N) {
var O = N[M.param];
if (O === undefined) { return M.op === "!="; }
if (M.op === "==") return typeof M.valor === "boolean" ? k(O) === M.valor : O === M.valor;
if (M.op === "!=") return typeof M.valor === "boolean" ? k(O) !== M.valor : O !== M.valor;
if (M.op === ">=") return g(O, 0) >= M.valor;
return false;
}
function w(M, N, O, P, Q, R) {
var S = M.casar || {}, T = false;
if (f(S.fam).indexOf(String(N || "")) >= 0) T = true;
else if (S.peca && O && S.peca === O) T = true;
else if (f(S.nomes).length && P && S.nomes.indexOf(String(P).toLowerCase()) >= 0) T = true;
if (!T) return false;
return R || f(S.quando).every(function (U) { return v(U, Q); });
}
function x(M, N, O) {
var P = d(), Q = M.potW, R = null;
if (Q === "btu") { R = P && P.potenciaAr ? P.potenciaAr(N) : null; Q = R ? R.W : null; }
var S = M.tensaoV, T = M.fp, U = Q > 0 && S > 0 ? Q / (S * (T > 0 ? T : 1)) : null;
var V = M.forcaDireta ? "direta" : (U == null ? "tomada" : U <= O.correnteT10.valor + 1e-9 ? "tomada" : U <= O.correnteT20.valor + 1e-9 ? "tomada" : "direta");
var W = V === "direta" ? null : (U == null ? "t20" : U <= O.correnteT10.valor + 1e-9 ? "t10" : "t20");
var X = M.tipoPonto === "TETO" ? "TETO" : (V === "direta" ? "LD" : "TUE");
var Y = U == null || V === "direta" || U > O.correnteExclusivo.valor + 1e-9;
return {
id: M.id, chave: null, sufixo: M.sufixo || "", rotulo: M.rotulo, potW: Q, pAr: R, tensaoV: S, fp: T, ligacao: V, tipoPonto: X, tipoTomadaId: W,
correnteTomada_A: W === "t10" ? 10 : W === "t20" ? 20 : null, corrente_A: U == null ? null : Math.round(U * 100) / 100, exclusivo: Y,
dr: !!M.dr, altura_m: M.altura_m, posicao: l(M.posicao), circuito: M.circuito, confirmar: M.confirmar || null, noVolume: !!M.noVolume, semParede: !!M.semParede, delegado: M.delegado || null,
fontes: { potencia: { texto: M.potWFonte, nivel: M.potWNivel }, altura: { texto: M.alturaFonte, nivel: M.alturaNivel }, posicao: M.posicao ? { texto: M.posicao.fonte, nivel: M.posicao.nivel } : null,
limites: { t10: O.correnteT10, t20: O.correnteT20, exclusivo: O.correnteExclusivo, distMax: O.distMax } }
};
}
function y(M, N, O) {
M = M || {};
var P = c(), Q = M.famId || M.id, R = M.mep && M.mep.peca ? M.mep.peca : null, S = {}, T;
f(M.parametros).forEach(function (da) { if (da && da.nome) S[da.nome] = da.valor; });
if (M.famId && typeof N === "function") { try { var U = N(M.famId, M.tipoId, M.inst || {}); if (U && U.valores) Object.keys(U.valores).forEach(function (da) { S[da] = U.valores[da]; }); if (U && U.mep && U.mep.peca) R = U.mep.peca; } catch (da) {} }
Object.keys(M.inst || {}).forEach(function (da) { S[da] = M.inst[da]; });
var V = g(S.Capacidade_BTUh, 0), W = [];
for (T = 0; T < P.aparelhos.length; T++) {
var X = P.aparelhos[T];
if (!w(X, Q, R, M.nome, S, O && O.semCondicao)) continue;
var Y = P.aparelhos.filter(function (da) { return w(da, Q, R, M.nome, S, O && O.semCondicao); }).length, Z = !X.sufixo;
var _ = Y === 1 ? g(S.Potencia_W, 0) : (Z ? g(M.inst && M.inst.Potencia_W, 0) : 0), $ = Y === 1 ? g(S.Tensao_V, 0) : (Z ? g(M.inst && M.inst.Tensao_V, 0) : 0), aa = X, ba = false;
if ((_ > 0 && _ !== X.potW) || ($ > 0 && $ !== X.tensaoV)) { aa = l(X); if (_ > 0 && _ !== X.potW) aa.potW = _; if ($ > 0 && $ !== X.tensaoV) aa.tensaoV = $; ba = true; }
var ca = x(aa, V, P.limites); ca.placa = ba; ca.quando = l(X.casar.quando || []); ca.chave = (M.id && M.famId ? String(M.id) : "") + (X.sufixo ? "-" + X.sufixo : "");
W.push(ca);
}
return W;
}
function z(M) { return M.tipoPonto === "LD" ? "LD (ligação direta)" : M.tipoPonto === "TETO" ? "Ponto no teto" : "TUE " + M.correnteTomada_A + " A"; }
function A(M) {
return f(M).map(function (N) {
if (!N || !N.id) return N;
var O = y({ id: N.id, mep: N.mep, nome: N.nome, parametros: N.parametros }, null, { semCondicao: true }).filter(function (W) { return !W.delegado; });
if (!O.length) return N;
var P = l(N), Q = O[0], R = {};
P.parametros = f(P.parametros); P.conectores = f(P.conectores);
var S = c().aparelhos.filter(function (W) { return W.id === Q.id; })[0];
if (S) f(P.tipos).forEach(function (W) {
var X = W && (W.valores || W.v), Y = g(X && X.Potencia_W, 0), Z = g(X && X.Tensao_V, 0);
if (!X || !(Y > 0 && Z > 0) || !/^TUE/i.test(String(X.Tipo_ponto || ""))) return;
var _ = l(S); _.potW = Y; _.tensaoV = Z;
if (x(_, 0, c().limites).tipoPonto === "LD") X.Tipo_ponto = "LD";
});
P.parametros.forEach(function (W) { R[W.nome] = 1; });
function T(W, X, Y, Z) { if (!R[W]) P.parametros.push({ nome: W, tipoDado: X, escopo: "instancia", valor: Y, grupo: "Elétrica", descricao: Z }); }
T("Potencia_W", "numero", Q.potW || 0, "Potência típica (W) — " + (Q.fontes.potencia.texto || "") + " [nível " + Q.fontes.potencia.nivel + "]; a placa do aparelho manda");
T("Tensao_V", "numero", Q.tensaoV, "Tensão (V)");
T("Tipo_ponto", "texto", z(Q), "Ponto que o aparelho pede (TUE 10/20 A ou ligação direta)");
if (!P.conectores.some(function (W) { return W && W.sistema === "eletrica"; })) {
var U = Q.posicao && (Q.posicao.ref === "atras" || Q.posicao.ref === "sob_bancada") && Q.altura_m != null ? String(Q.altura_m) : "0";
var V = f(Q.quando).filter(function (W) { return W.op === "==" && W.valor === true && R[W.param]; }).map(function (W) { return W.param; })[0];
P.conectores.push({ id: "el", visivel: V || undefined, nome: "Alimentação elétrica (" + z(Q) + ")", sistema: "eletrica", dn: 25, x: String(Q.posicao ? Q.posicao.lateral_m || 0 : 0), y: U, z: "0", papel: "entrada", dir: { x: 0, y: 0, z: -1 }, origemPos: "catalogo",
aConferir: "ponto de ligação elétrica do aparelho (eleaparelhos.js, 06/11/2026): posição de projeto, a conferir no manual do modelo" });
}
return P;
});
}
function B(M, N) { return M.pontos.filter(function (O) { return O.id === N; }).concat(M.caixas.filter(function (O) { return O.id === N; })); }
function C(M, N) {
N = N || {};
var O = d(), P = e(), Q = { ok: true, ops: [], itens: [], avisos: [], pendencias: [] };
if (!O || !P || !N.estado) return { ok: false, motivo: "sem o estado do modelo", ops: [], itens: [], avisos: [], pendencias: [] };
var R = O.criterios(N.criterios), S = c(), T = P.leitura(N.estado, N.avaliarFam), U = g(S.limites.distMax && S.limites.distMax.valor, R.distTue.valor);
var V = String(M.id);
var W = f(N.estado.familias).filter(function (Z) { return Z && String(Z.id) === V; })[0] || M;
var X = y({ id: V, famId: W.famId, tipoId: W.tipoId, inst: W.inst || M.inst }, N.avaliarFam);
var Y = f(N.estado.familias).filter(function (Z) { return Z && Z.famId === W.famId; }).length;
if (!X.length) return { ok: true, ops: [], itens: [], avisos: [], pendencias: [], semRegra: true };
X.forEach(function (Z) {
if (Z.delegado) { Q.avisos.push(Z.rotulo + ": o ponto vem da Ligação da iluminação (" + Z.delegado + "): ponto de luz no teto + interruptor."); return; }
var _ = T.aparelhos.filter(function (ta) { return ta.chave === Z.chave; })[0];
if (!_) { Q.pendencias.push({ aparelho: V, texto: Z.rotulo + " (" + V + "): fora de um ambiente delimitado — lance o ambiente e religue, ou lance o ponto à mão." }); return; }
var $ = T.ambientes.filter(function (ta) { return ta.id === _.amb; })[0];
if (!$) { Q.pendencias.push({ aparelho: V, texto: Z.rotulo + " (" + V + "): fora de um ambiente delimitado — lance o ambiente e religue." }); return; }
if (Z.semParede) { Q.pendencias.push({ aparelho: V, texto: Z.rotulo + " (" + V + ") fica no meio do ambiente — o ponto vem pelo piso: lance à mão." }); return; }
var aa = "elee-" + Z.chave, ba = Z.altura_m, ca = { tom: { ligacao: Z.ligacao, tipoId: Z.tipoTomadaId } };
var da = B(T, aa), ea = da.filter(function (ta) { return j(ta.p, _.p) <= U + 1e-6; })[0];
if (ea) { Q.itens.push({ aparelho: V, existente: ea.id, acao: "ja-existe" }); return; }
var fa = T.pontos.concat(T.caixas).filter(function (ta) { return !ta.auto && ta.pav === _.pav && j(ta.p, _.p) <= U + 1e-6 && P.serveTue(ca, ta); })[0];
if (fa) { Q.itens.push({ aparelho: V, existente: fa.id, acao: "ja-existe" }); return; }
var ga = P.candidatos(T, N.estado, N.avaliarFam, $, R).map(function (ta) { ta.pav = $.pav; return ta; })
.filter(function (ta) { return j(ta.P, _.p) <= U + 1e-6; }).sort(function (ta, ua) { return j(ta.P, _.p) - j(ua.P, _.p); });
var ha = null, ia = null;
for (var ja = 0; ja < ga.length && !ha; ja++) { var ka = P.verificar(T, R, ga[ja], ba, { exceto: V, semBox: Z.noVolume }); if (!ka) ha = ga[ja]; else if (!ia) ia = ka; }
if (!ha) { Q.pendencias.push({ aparelho: V, texto: "\"" + $.nome + "\": não achei parede livre a ≤ " + i(U) + " m de " + Z.rotulo + " (" + V + ")" + (ia ? " — " + ia : "") + ". Lance o ponto à mão." }); return; }
da.forEach(function (ta) { Q.ops.push({ op: "apagar", id: ta.id }); });
if (B(T, aa + "-cx").length) Q.ops.push({ op: "apagar", id: aa + "-cx" });
var la = ha.P, ma = ha.dir, na = [la[0] + ma[0] * 0.005, la[1] + ma[1] * 0.005], oa = [la[0] - ma[0] * 0.025, la[1] - ma[1] * 0.025], pa = $.base;
var qa = "aparelho " + Z.rotulo.toLowerCase(), ra = Y > 1 ? Z.circuito + "-" + V : Z.circuito;
if (Z.ligacao !== "direta") Q.ops.push({ op: "familia", id: aa, famId: "ra-tomada", tipoId: Z.tipoTomadaId, x: h(na[0]), y: h(pa), z: h(na[1]), rotY: ha.rotY, inst: { Altura_montagem: h(ba), Circuito: ra, Origem: qa, Lig: "apar-" + V }, lig: "apar-" + V });
Q.ops.push({ op: "peca", id: Z.ligacao === "direta" ? aa : aa + "-cx", peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: h(oa[0]), y: h(pa + ba), z: h(oa[1]), rotY: ha.rotY, alturaPiso: h(ba), lig: "apar-" + V, circuito: ra, origem: qa, comentarios: "Origem: " + qa + "; Circuito: " + ra });
var sa = "ponto criado: " + (Z.ligacao === "direta" ? "ligação direta (caixa 4×2)" : "TUE " + Z.correnteTomada_A + " A") + " a " + i(ba) + " m";
Q.itens.push({ aparelho: V, id: aa, acao: da.length ? "movido" : "criado", tipo: Z.tipoPonto, tomada: Z.tipoTomadaId, altura: h(ba), circuito: ra, origem: qa, exclusivo: Z.exclusivo, dr: Z.dr, potW: Z.potW, tensaoV: Z.tensaoV, corrente_A: Z.corrente_A, aviso: sa, ambiente: $.id });
if (Z.exclusivo) Q.itens[Q.itens.length - 1].exclusivoMotivo = Z.corrente_A != null && Z.ligacao !== "direta" ? "I = " + i(Z.corrente_A) + " A > " + S.limites.correnteExclusivo.valor + " A (NBR 5410 9.5.3.1)" : "ligação direta / potência pela placa";
if (Z.confirmar) Q.pendencias.push({ aparelho: V, texto: Z.confirmar + " (" + aa + ")." });
if (!(Z.potW > 0)) Q.pendencias.push({ aparelho: V, texto: Z.rotulo + " (" + V + ") sem potência conhecida — informe a da placa." });
});
return Q;
}
function D(M, N) {
var O = e(), P = O.leitura(M, N), Q = c(), R = Q.aparelhos.map(function (V) { return V.sufixo; }).filter(Boolean);
var S = {}; f(M && M.familias).forEach(function (V) { if (V && V.id != null) S[String(V.id)] = 1; });
var T = {}, U = [];
P.pontos.concat(P.caixas).forEach(function (V) {
var W = /^elee-(.+?)(-cx)?$/.exec(String(V.id)); if (!W) return;
var X = W[1], Y = X;
R.forEach(function (_) { if (X.slice(-_.length - 1) === "-" + _) Y = X.slice(0, -_.length - 1); });
if (S[X] || S[Y] || T[W[1]]) return;
T[W[1]] = 1;
var Z = ["elee-" + X, "elee-" + X + "-cx"].filter(function (_) { return B(P, _).length; });
U.push({ aparelho: Y, id: "elee-" + X, ids: Z, ops: Z.map(function (_) { return { op: "apagar", id: _ }; }), texto: "O aparelho " + Y + " não existe mais: apagar o ponto " + Z.join(" e ") + "?" });
});
return U;
}
var E = null;
function F(M, N, O) {
E = null;
if (!o.auto || !M || !M.famId) return null;
var P = y({ id: M.id, famId: M.famId, tipoId: M.tipoId, inst: M.inst }, O).filter(function (U) { return !U.delegado; });
if (!P.length) return null;
var Q = b("BimEdit", "./bimedit.js"); if (!Q) return null;
var R = Q.aplicar(l(f(N)).concat([l(M)]));
var S = C(M, { estado: R, avaliarFam: O });
E = S;
if (!S.ok || !S.ops.length) return null;
var T = S.itens.filter(function (U) { return U.aviso; }).map(function (U) { return U.aviso; }).join("; ");
return { op: "lote", id: "apar-" + Date.now().toString(36), origem: "aparelho", pedido: "Aparelho com o ponto elétrico (" + T + ")", ops: [M].concat(S.ops) };
}
function G(M, N, O, P) {
if (!M || !Array.isArray(M.familias)) return false;
if (N.some(function (Q) { return !Q || Q.op === "lote" || (Q.op !== "mover" && Q.id != null && O.indexOf(String(Q.id)) >= 0); })) return false;
return !M.familias.some(function (Q) {
return Q && O.indexOf(String(Q.id)) >= 0 && y({ id: String(Q.id), famId: Q.famId, tipoId: Q.tipoId, inst: Q.inst }, P).some(function (R) { return !R.delegado; });
});
}
function H(M, N, O, P) {
if (!o.auto || !M) return null;
var Q = M.op === "lote" ? f(M.ops) : [M], R = [];
Q.forEach(function (X) { if (X && X.op === "mover" && X.id != null && R.indexOf(String(X.id)) < 0) R.push(String(X.id)); });
if (!R.length || G(P, Q, R, O)) return null;
var S = b("BimEdit", "./bimedit.js"); if (!S) return null;
var T = l(f(N)), U;
try { U = S.aplicar(T.concat([l(M)])); } catch (X) { return null; }
var V = [];
R.forEach(function (X) {
var Y = f(U.familias).filter(function (_) { return _ && String(_.id) === X; })[0];
if (!Y || !y({ id: X, famId: Y.famId, tipoId: Y.tipoId, inst: Y.inst }, O).filter(function (_) { return !_.delegado; }).length) return;
var Z = C({ id: X, inst: Y.inst }, { estado: U, avaliarFam: O });
if (Z && Z.ok) Z.ops.forEach(function (_) { V.push(_); });
});
if (!V.length) return null;
var W = M.op === "lote" ? l(M) : { op: "lote", id: "aparmv-" + Date.now().toString(36), origem: "aparelho", pedido: "Aparelho movido: o ponto elétrico vai junto", ops: [l(M)] };
W.ops = W.ops.concat(V);
return S.sanear([W])[0] || null;
}
function I(M, N) {
var O = M && M.instalacoes; if (!O) return false;
var P = {}, Q = {};
[O.trechos, O.pecas, O.acessorios].forEach(function (R) { f(R).forEach(function (S) { if (S && S.id != null) P[String(S.id)] = 1; }); });
f(M.familias).forEach(function (R) { if (R && R.id != null) Q[String(R.id)] = 1; });
return f(N).every(function (R) { return R && R.op === "apagar" && R.id != null && P[String(R.id)] && !Q[String(R.id)]; });
}
function J(M, N, O, P) {
var Q = b("BimEdit", "./bimedit.js"); if (!Q || !f(N).length) return null;
if (P && P.estado) P = P.estado;
if (P && !Array.isArray(P.familias)) P = null;
if (P && I(P, N)) return null;
var R = {}, S = l(f(M)), T, U;
try {
if (P) {
U = Q.aplicar(l(f(M)).concat(l(N)));
var V = {}; f(U.familias).forEach(function (Z) { if (Z && Z.id != null) V[String(Z.id)] = 1; });
if (f(P.familias).every(function (Z) { return !Z || Z.id == null || V[String(Z.id)]; })) return null;
}
T = Q.aplicar(S); D(T, O).forEach(function (Z) { R[Z.id] = 1; });
if (!U) U = Q.aplicar(l(f(M)).concat(l(N)));
} catch (Z) { return null; }
var W = D(U, O).filter(function (Z) { return !R[Z.id]; });
if (!W.length) return null;
var X = W.map(function (Z) {
var _ = f(T.familias).filter(function (aa) { return aa && Z.ids.indexOf(String(aa.id)) >= 0 && aa.famId === "ra-tomada"; })[0], $ = _ && /^t(\d+)$/.exec(String(_.tipoId || ""));
return { aparelho: Z.aparelho, ids: Z.ids, descricao: $ ? "TUE " + $[1] + " A" : (_ ? "tomada" : "ligação direta") };
});
var Y = []; W.forEach(function (Z) { Z.ops.forEach(function (_) { Y.push(_); }); });
return { ops: Y, itens: X, texto: "Apagar também o ponto (" + X.map(function (Z) { return Z.descricao; }).join(", ") + ")?" };
}
function K() {
var M = E; if (!M) return "";
var N = M.itens.filter(function (O) { return O.aviso; }).map(function (O) { return O.aviso; });
if (N.length) return " — " + N.join("; ") + " (Ctrl+Z desfaz tudo)";
return M.pendencias.length ? " — sem ponto: " + M.pendencias[0].texto : "";
}
q();
var L = { paraFamilia: y, aumentar: A, pontoPara: C, orfaos: D, aoApagar: J, aoMover: H, aoColocar: F, rotuloColocar: K, ligado: s, definir: t, noCriterio: u, cfg: o, dados: c };
a.EleAparelhos = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
