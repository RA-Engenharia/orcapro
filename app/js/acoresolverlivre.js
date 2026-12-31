/*RA:f6937069315b9639c3dfd0f6d0e72922:aa9fb3b76704189d3e415d14bd798456*/
(function (a) {
"use strict";
function b(Z, _) { if (a[Z]) return a[Z]; if (typeof require === "function") { try { return require(_); } catch ($) {} } return null; }
function c() { return b("PerfisAco", "./perfisaco.js"); }
function d() { return b("AcoModelo", "./acomodelo.js"); }
function e() { return b("MetalCriar", "./metalcriar.js"); }
function f() { return b("AcoDimLivre", "./acodimlivre.js"); }
function g(Z, _) { if (Z == null || Z === "") return _; var $ = Number(Z); return isFinite($) ? $ : _; }
function h(Z) { return Array.isArray(Z) ? Z : []; }
function i(Z, _) { if (Z == null || !isFinite(Z)) return "—"; _ = _ == null ? 2 : _; return (Math.round(Z * Math.pow(10, _)) / Math.pow(10, _)).toFixed(_).replace(".", ","); }
function j(Z) { return JSON.parse(JSON.stringify(Z)); }
function k(Z, _) { return [Z[0] - _[0], Z[1] - _[1], Z[2] - _[2]]; }
function l(Z, _) { return [Z[0] + _[0], Z[1] + _[1], Z[2] + _[2]]; }
function m(Z, _) { return [Z[0] * _, Z[1] * _, Z[2] * _]; }
function n(Z, _) { return Z[0] * _[0] + Z[1] * _[1] + Z[2] * _[2]; }
function o(Z, _) { return [Z[1] * _[2] - Z[2] * _[1], Z[2] * _[0] - Z[0] * _[2], Z[0] * _[1] - Z[1] * _[0]]; }
function p(Z) { return Math.sqrt(n(Z, Z)); }
function q(Z, _) { return p(k(Z, _)); }
function r(Z) { return Math.round(Z * 1e6) / 1e6; }
function s(Z) { return [r(Z[0]), r(Z[1]), r(Z[2])]; }
function t(Z, _, $) { var aa = k($, _), ba = n(aa, aa); if (!(ba > 0)) return q(Z, _); var ca = Math.max(0, Math.min(1, n(k(Z, _), aa) / ba)); return q(Z, l(_, m(aa, ca))); }
var u = 0.03, v = 0.05, w = 0.05, x = 200;
var y = ["GERDAU-L", "AM-L", "VMB-TC", "VMB-TQ"];
var z = { "completar-x": 1, "completar-x-todos": 1, "trocar-diagonais": 1, "engastar-bases": 1, "ligacoes-rigidas": 1 };
function A(Z, _) {
var $ = Object.keys(Z.noInfo || {});
for (var aa = 0; aa < $.length; aa++) { var ba = Z.noInfo[$[aa]]; if (ba && ba.P && q(ba.P, _) <= u) return true; }
return h(Z.membros).some(function (ca) { return ca.papelLivre !== "diagonal" && ca.a && ca.b && t(_, ca.a, ca.b) <= u; });
}
function B(Z, _, $) {
return h(Z.membros).some(function (aa) { return aa.papelLivre === "diagonal" && aa.a && aa.b && ((q(aa.a, _) <= v && q(aa.b, $) <= v) || (q(aa.a, $) <= v && q(aa.b, _) <= v)); });
}
function C(Z, _, $) { return h(Z.membros).some(function (aa) { return aa.papelLivre !== "diagonal" && aa.a && aa.b && t(_, aa.a, aa.b) <= u && t($, aa.a, aa.b) <= u; }); }
function D(Z, _, $) {
var aa = k($, _), ba = [0, 1, 2].filter(function (ja) { return Math.abs(aa[ja]) > 0.02; });
if (ba.length === 2) {
var ca = ba[0], da = _.slice(), ea = $.slice(); da[ca] = $[ca]; ea[ca] = _[ca];
if (A(Z, da) && A(Z, ea)) return { C: s(da), D: s(ea) };
return null;
}
if (ba.length !== 3) return null;
var fa = m(l(_, $), 0.5), ga = q(_, $) / 2, ha = Object.keys(Z.noInfo || {}), ia = null;
ha.forEach(function (ja) {
var ka = Z.noInfo[ja].P; if (!ka || q(ka, _) <= u || q(ka, $) <= u || Math.abs(q(ka, fa) - ga) > v) return;
var la = k(m(fa, 2), ka); if (!A(Z, la)) return;
var ma = (C(Z, _, ka) ? 1 : 0) + (C(Z, ka, $) ? 1 : 0) + (C(Z, $, la) ? 1 : 0) + (C(Z, la, _) ? 1 : 0);
if (ma >= 3 && (!ia || ma > ia.n)) ia = { C: s(ka), D: s(la), n: ma };
});
return ia ? { C: ia.C, D: ia.D } : null;
}
function E(Z, _) {
var $ = [Math.abs(Z[0]), Math.abs(Z[1]), Math.abs(Z[2])];
if ($[1] > 0.99) return "plano horizontal y = " + i(_[1], 2) + " m";
if ($[0] > 0.99) return "plano x = " + i(_[0], 2) + " m";
if ($[2] > 0.99) return "plano z = " + i(_[2], 2) + " m";
return "plano inclinado por (" + i(_[0], 2) + "; " + i(_[1], 2) + "; " + i(_[2], 2) + ")";
}
function F(Z) {
var _ = [];
h(Z && Z.membros).forEach(function ($) {
if ($.papelLivre !== "diagonal" || $.papel !== "tirante" || !$.a || !$.b) return;
var aa = D(Z, $.a, $.b); if (!aa || B(Z, aa.C, aa.D)) return;
var ba = o(k($.b, $.a), k(aa.C, $.a)), ca = p(ba); if (!(ca > 1e-9)) return;
ba = m(ba, 1 / ca);
_.push({ membro: $.id, peca: String($.peca), perfil: $.secao && $.secao.nome, a: s($.a), b: s($.b), C: aa.C, D: aa.D, L: q(aa.C, aa.D), normal: ba, plano: E(ba, $.a) });
});
return _;
}
function G(Z, _) {
var $ = (/nó ([^,\s)]+)/.exec(String(_ || "")) || [])[1] || null, aa = { no: $, pontos: [], membros: [] };
if (!$ || !Z) return aa;
var ba = Z.noInfo && Z.noInfo[$];
if (ba && ba.P) { aa.pontos.push(ba.P); aa.membros = h(Z.membros).filter(function (ea) { return h(ea.nos).indexOf($) >= 0; }); return aa; }
var ca = String($).split("#")[0], da = h(Z.modelo && Z.modelo.barras).filter(function (ea) { return ea.id === ca; })[0];
if (da) { [da.i, da.j].forEach(function (ea) { var fa = Z.noInfo && Z.noInfo[ea]; if (fa && fa.P) aa.pontos.push(fa.P); }); }
aa.membros = h(Z.membros).filter(function (ea) { return h(ea.segs).indexOf(ca) >= 0 || h(ea.nos).indexOf(ca) >= 0 || $.indexOf(ea.id + "_") === 0; });
if (!aa.pontos.length) aa.membros.forEach(function (ea) { if (ea.a) aa.pontos.push(ea.a); if (ea.b) aa.pontos.push(ea.b); });
return aa;
}
function H(Z, _) { return Math.abs(n(Z.normal, k(_, Z.a))) <= w; }
function I(Z) {
var _ = c(), $ = d(), aa = e(), ba = f(); if (!_ || !$ || !ba || !ba.esbeltezMembro) return null;
var ca = null;
y.forEach(function (da) {
_.listar(da).forEach(function (ea) {
if (aa && aa.desenhavel && !aa.desenhavel(ea)) return;
var fa = _.obter(ea), ga = fa ? $.secaoDe(fa.nome) : null; if (!fa || !ga || !(g(fa.massa, 0) > 0)) return;
var ha = ba.esbeltezMembro({ secao: ga, L: Z, flambagem: { Lx: Z, Ly: Z } });
if (!ha || !isFinite(ha.lam) || ha.lam > x) return;
if (!ca || fa.massa < ca.massa - 1e-9) ca = { nome: fa.nome, massa: g(fa.massa, 0), lam: ha.lam, forma: fa.forma };
});
});
return ca;
}
function J(Z) { var _ = c(), $ = _ && _.obter(Z); return $ ? g($.massa, NaN) : NaN; }
function K(Z, _, $) {
$ = $ || {};
var aa = [], ba = G(Z, _), ca = F(Z);
var da = ca.filter(function (ma) { return ba.pontos.some(function (na) { return H(ma, na); }); });
if (!da.length) da = ca;
function ea(ma) { var na = []; ma.forEach(function (oa) { if (na.indexOf(oa.plano) < 0) na.push(oa.plano); }); return na; }
function fa(ma, na, oa) {
var pa = ma.map(function (ra) { return { a: ra.C, b: ra.D, cat: ra.perfil, de: ra.peca, membro: ra.membro, L: ra.L }; });
var qa = pa.reduce(function (ra, sa) { return ra + sa.L * J(sa.cat); }, 0);
aa.push({ id: na, texto: "Completar o X" + oa + ": criar a diagonal do outro sentido (" + (ma[0].perfil || "o mesmo perfil") + ", pontas cruzadas) em " + ma.length + " painel(is) — " + ea(ma).join("; ") + ". Em cada combinação uma das duas fica tracionada e o plano fica travado.",
muda: "cria " + pa.length + " diagonal(is): " + ma.map(function (ra) { return "par de " + ra.membro; }).join(", "), novas: pa, pecas: ma.map(function (ra) { return ra.peca; }), massa: qa, mudancas: pa.length });
}
if (da.length) {
fa(da, "completar-x", da.length < ca.length ? " no plano do problema" : "");
if (da.length < ca.length) fa(ca, "completar-x-todos", " em todos os planos com diagonal sozinha");
var ga = da.reduce(function (ma, na) { return Math.max(ma, q(na.a, na.b)); }, 0), ha = I(ga);
if (ha) {
var ia = da.reduce(function (ma, na) { var oa = q(na.a, na.b); return ma + oa * (ha.massa - g(J(na.perfil), 0)); }, 0);
aa.push({ id: "trocar-diagonais", texto: "Trocar a barra redonda das " + da.length + " diagonal(is) sozinha(s) por " + ha.nome + " (" + (ha.forma === "L" ? "cantoneira" : "tubo") + ": trabalha à tração E à compressão; L/r = " + i(ha.lam, 0) + " ≤ 200) — o plano fica travado com uma diagonal só.",
muda: "troca o perfil de " + da.map(function (ma) { return ma.membro; }).join(", ") + ": " + (da[0].perfil || "") + " → " + ha.nome, trocas: da.map(function (ma) { return { peca: ma.peca, membro: ma.membro, de: ma.perfil, para: ha.nome }; }), pecas: da.map(function (ma) { return ma.peca; }), massa: ia, mudancas: da.length });
}
}
var ja = h(Z && Z.bases).filter(function (ma) { return ma.tipo !== "engastada"; }).length;
if (ja) aa.push({ id: "engastar-bases", texto: "Engastar as bases dos pilares (" + ja + " base(s) rotulada(s) passam a engastadas: a fundação passa a receber MOMENTO — informe o fck da fundação para a placa de base)", efeito: S["engastar-bases"], muda: ja + " base(s) rotulada(s) → engastada(s)", massa: 0, mudancas: ja, estado: { basePadrao: "engastada" } });
var ka = h(Z && Z.membros).some(function (ma) { return (ma.pontas.ini || {}).tipo === "rigida" || (ma.pontas.fim || {}).tipo === "rigida"; });
var la = h(Z && Z.membros).filter(function (ma) { return ma.papelLivre === "viga" && ((ma.pontas.ini || {}).tipo === "rotulada" || (ma.pontas.fim || {}).tipo === "rotulada"); }).length;
if (!ka && la && !$.semRigidas) aa.push({ id: "ligacoes-rigidas", texto: "Ligações viga × pilar RÍGIDAS (chapa de topo — pórtico): as vigas passam a travar os pilares pelo momento", efeito: S["ligacoes-rigidas"], muda: "ligações viga × pilar sem desenho: rotuladas → rígidas (" + la + " viga(s))", massa: 0, mudancas: la, estado: { vigaPilar: "rigida" } });
return { solucoes: aa, no: ba.no, pecas: ba.membros.map(function (ma) { return String(ma.peca); }).concat(da.map(function (ma) { return ma.peca; })).filter(function (ma, na, oa) { return oa.indexOf(ma) === na; }), semPar: ca };
}
var L = { "engastar-bases": { basePadrao: "engastada" }, "ligacoes-rigidas": { vigaPilar: "rigida" } };
function M(Z) { return Z ? (Z.estado || (!Z.novas && !Z.trocas ? L[Z.id] : null) || null) : null; }
function N(Z, _) {
var $ = e(), aa = j(Z || {}); aa.otimizar = false;
if (!_) return { erro: "Sem solução." };
var ba = M(_);
if (ba) {
aa.apoios = aa.apoios || {}; aa.ligacoes = aa.ligacoes || {};
if (ba.basePadrao) aa.apoios.basePadrao = ba.basePadrao;
if (ba.vigaPilar) { aa.ligacoes.vigaPilar = ba.vigaPilar; aa.ligacoes.vigaPilarX = ba.vigaPilar; aa.ligacoes.vigaPilarY = ba.vigaPilar; }
return { entrada: aa };
}
if (!h(_.novas).length && !h(_.trocas).length) return { erro: "a solução não diz o que mudar" };
if (!$) return { erro: "O motor das peças (js/metalcriar.js) não carregou." };
var ca = h(aa.caixas), da = 0, ea = [];
h(_.novas).forEach(function (fa) {
var ga = $.barra(fa.a, fa.b, { ferr: "diagonal", cat: fa.cat });
if (!ga || ga.erro) { ea.push((ga && ga.erro) || "diagonal não criada"); return; }
ga.id = "resolver-" + (++da); ca.push(ga);
if (h(aa.ids).length) aa.ids.push(ga.id);
});
h(_.trocas).forEach(function (fa) {
for (var ga = 0; ga < ca.length; ga++) {
if (String(ca[ga].id) !== String(fa.peca)) continue;
var ha = $.perfilCat(fa.para), ia = ha ? $.editar(ca[ga], { cat: ha }) : { erro: fa.para + " não é desenhável" };
if (!ia || ia.erro || !ia.caixa) { ea.push((ia && ia.erro) || "troca recusada"); return; }
var ja = ia.caixa; ja.id = ca[ga].id; ca[ga] = ja; return;
}
ea.push("peça " + fa.peca + " não está no modelo");
});
aa.caixas = ca;
return ea.length ? { erro: ea.join("; "), entrada: aa } : { entrada: aa };
}
function O(Z) {
var _ = [], $ = function (aa) { return typeof aa === "number" && isFinite(aa); };
Object.keys((Z && Z.membros) || {}).forEach(function (aa) { var ba = Z.membros[aa] || {}; if (!$(ba.razao) || h(ba.verificacoes).some(function (ca) { return ca && ca.razao != null && !$(ca.razao); })) _.push(aa); });
h(Z && Z.servico).forEach(function (aa) { if (aa && !$(aa.razao) && _.indexOf(aa.membro) < 0) _.push(String(aa.membro)); });
return _;
}
function P(Z, _, $) {
var aa = f(), ba = Date.now(), ca = _.massa != null ? g(_.massa, NaN) : (M(_) ? 0 : NaN);
var da = { id: _.id, texto: _.texto, muda: _.muda || _.texto, massa: ca, mudancas: g(_.mudancas, 1), fecha: false, local: !!Q[_.id], efeito: _.efeito || S[_.id] || null };
if (!z[_.id]) { da.motivo = "solução sem teste automático"; da.naoTestada = true; return da; }
var ea = N(Z, _);
if (ea.erro) { da.motivo = "não deu para montar a solução: " + ea.erro; return da; }
var fa; try { fa = aa.calcular(ea.entrada, $ && $.calc); } catch (ha) { fa = { ok: false, motivo: "erro no cálculo: " + (ha && ha.message) }; }
da.tempoMs = Date.now() - ba;
da.fecha = !!(fa && fa.ok === true && isFinite(g(fa.peso, NaN)) && isFinite(ca));
da.aprovado = !!(fa && fa.aprovado); da.falhas = fa ? fa.falhas : null; da.peso = fa ? fa.peso : null; da.situacao = fa && fa.situacao ? fa.situacao.id : null;
if (da.fecha) { var ga = O(fa); if (ga.length) { da.fecha = false; da.inconsistente = true; da.aprovado = false; da.motivo = "cálculo inconsistente — não use (razão sem número em " + ga.slice(0, 4).join(", ") + (ga.length > 4 ? "…" : "") + ")"; } }
if (!da.fecha && !da.motivo) da.motivo = String((fa && (fa.motivo || (h(fa.problemas)[0] || {}).texto)) || "o cálculo não fechou").slice(0, 400);
return da;
}
var Q = { "completar-x": 1, "completar-x-todos": 1, "trocar-diagonais": 1 }, R = { "ligacoes-rigidas": 1, "engastar-bases": 2 };
var S = { "engastar-bases": "a fundação passa a receber momento; informe o fck da fundação (sem ele a placa de base engastada fica A CONFIRMAR)",
"ligacoes-rigidas": "os nós viga × pilar passam a transmitir momento (chapa de topo a detalhar); as bases não mudam" };
function T(Z) { return !!Q[Z.id]; }
function U(Z) { return String(Z.texto || Z.id).split(" — ")[0].split(": ")[0].split(" (")[0]; }
function V(Z) {
var _ = h(Z).filter(function (ea) { return ea.fecha; });
if (!_.length) {
var $ = h(Z).filter(function (ea) { return !ea.naoTestada; });
return { proposta: null, porque: !$.length ? "Nenhuma solução pôde ser testada." : "Nenhuma das " + $.length + " soluções testadas fecha a análise: " + $.map(function (ea) { return U(ea) + " — " + (ea.motivo || "não fechou"); }).join(" | ") };
}
_.sort(function (ea, fa) {
var ga = T(ea), ha = T(fa); if (ga !== ha) return ga ? -1 : 1;
if (ga) { var ia = g(ea.massa, 0) - g(fa.massa, 0); if (Math.abs(ia) > 0.05) return ia; return g(ea.mudancas, 0) - g(fa.mudancas, 0); }
return (R[ea.id] || 9) - (R[fa.id] || 9);
});
var aa = _[0], ba = _.filter(T).length, ca = _[1];
var da = T(aa) ? "Solução LOCAL, onde está o problema: das " + ba + " locais que fecham, a de menor acréscimo de aço (" + i(g(aa.massa, 0), 1) + " kg)." + (_.length > ba ? " As globais que também fecham (" + _.filter(function (ea) { return !T(ea); }).map(U).join("; ") + ") mexem na estrutura inteira ou na fundação — ficam como alternativa." : "")
: "Nenhuma solução local fecha: proposta a global de menor impacto (" + (aa.id === "ligacoes-rigidas" ? "ligações rígidas antes de engastar, que muda a fundação" : U(aa)) + "). Efeito: " + (S[aa.id] || aa.muda || "") + ".";
if (ca) da += " A seguinte: " + U(ca) + (T(ca) ? " (" + i(g(ca.massa, 0), 1) + " kg)" : "") + ".";
return { proposta: aa.id, porque: da, local: T(aa), efeito: S[aa.id] || null };
}
function W(Z, _, $) {
$ = $ || {}; var aa = g($.limiteMs, 30000), ba = Date.now(), ca = [];
h(_).forEach(function (ea) {
if (Date.now() - ba > aa) { ca.push({ id: ea.id, texto: ea.texto, muda: ea.muda, massa: ea.massa, fecha: false, naoTestada: true, motivo: "não testada: passou do limite de tempo" }); return; }
ca.push(P(Z, ea, $));
});
var da = V(ca); da.testes = ca; da.tempoMs = Date.now() - ba;
return da;
}
function X(Z, _, $) {
var aa = e(); if (!aa || !Z) return { lote: null, n: 0, erros: ["motor das peças não carregou"] };
var ba = {}; h(_).forEach(function (fa) { if (fa) ba[String(fa.id)] = fa; });
var ca = [], da = [], ea = function () { return String(typeof $ === "function" ? $() : "r" + Date.now() + Math.round(Math.random() * 1e6)); };
h(Z.novas).forEach(function (fa) { var ga = aa.barra(fa.a, fa.b, { ferr: "diagonal", cat: fa.cat }); if (ga && !ga.erro) ca.push({ op: "criar", id: ea(), caixa: ga }); else da.push((ga && ga.erro) || "diagonal"); });
h(Z.trocas).forEach(function (fa) {
var ga = ba[String(fa.peca)]; if (!ga) { da.push("peça " + fa.peca + " não está mais no modelo"); return; }
var ha = aa.perfilCat(fa.para), ia = ha ? aa.editar(ga, { cat: ha }) : null;
if (!ia || ia.erro || !ia.caixa) { da.push(fa.membro + ": " + ((ia && ia.erro) || "perfil " + fa.para + " não desenhável")); return; }
ca.push(aa.opAjustar(String(fa.peca), ia.caixa));
});
if (!ca.length) return { lote: null, n: 0, erros: da };
return { lote: { op: "lote", id: ea(), origem: "metal-calc-livre-resolver", pedido: Z.texto, ops: ca }, n: ca.length, erros: da };
}
var Y = { diagonaisSemPar: F, localDoNo: G, solucoesMecanismo: K, perfilComprimido: I, aplicarNaEntrada: N, testar: P, escolher: V, resolver: W, opsModelo: X, estadoDe: M, EFEITO: S, LOCAIS: Q, TESTAVEIS: z, LAMBDA_COMP: x };
a.AcoResolverLivre = Y;
if (typeof module !== "undefined" && module.exports) module.exports = Y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
