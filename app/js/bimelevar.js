/*RA:5e2c38c4f91612eba71933f01b51159f:55f187b66be17691db6a2e370abcc51f*/
(function (a) {
"use strict";
function b(U, V) {
if (a[U]) return a[U];
if (typeof require === "function") { try { return require(V); } catch (W) {} }
return null;
}
function c() { return b("MetalCriar", "./metalcriar.js"); }
function d() { return b("BimVinculos", "./bimvinculos.js"); }
function e(U, V) { if (U == null || U === "") return V; var W = Number(U); return isFinite(W) ? W : V; }
function f(U) { return typeof U === "number" && isFinite(U); }
function g(U) { return Array.isArray(U) ? U : []; }
function h(U) { return U == null ? U : JSON.parse(JSON.stringify(U)); }
function i(U) { return Math.round(U * 10000) / 10000; }
function j(U) { return Math.round(U * 1e6) / 1e6; }
function k(U) { return U == null ? "" : String(U); }
function l(U, V) {
V = V == null ? 2 : V;
var W = (Math.round(e(U, 0) * Math.pow(10, V)) / Math.pow(10, V)).toFixed(V), X = W.charAt(0) === "-";
if (X) W = W.slice(1);
var Y = W.split(".");
var Z = Y[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (Y[1] ? "," + Y[1] : "");
return (X && !/^0(,0*)?$/.test(Z) ? "−" : "") + Z;
}
function m(U) { var V = l(U); return e(U, 0) > 0 && V !== "0,00" ? "+" + V : V; }
var n = 200;
var o = 0.01;
var p = 0.001;
var q = 0.02;
function r(U) {
var V = k(U).trim().replace(/\s+/g, " ").replace(/[−–]/g, "-");
if (!V) return { ok: false, erro: "Digite a distância em metros (ex.: 0,50 ou -0,30)." };
var W = /^([+-]?)\s*([\d.,]+)\s*([^\d\s.,+-][^\s]*)?$/.exec(V);
if (!W) return { ok: false, erro: "Número inválido: \"" + V + "\" (use vírgula: 0,50)." };
var X = (W[3] || "").toLowerCase();
if (X && X !== "m" && X !== "cm" && X !== "mm") return { ok: false, erro: "Unidade \"" + W[3] + "\" não serve aqui: a distância é em metros (m, cm ou mm)." };
var Y = W[2];
if (Y.indexOf(",") >= 0) Y = Y.replace(/\./g, "").replace(",", ".");
else if ((Y.match(/\./g) || []).length > 1) Y = Y.replace(/\./g, "");
if (!/^\d*\.?\d+$|^\d+\.$/.test(Y)) return { ok: false, erro: "Número inválido: \"" + V + "\"." };
var Z = parseFloat(Y);
if (!isFinite(Z)) return { ok: false, erro: "Número inválido: \"" + V + "\"." };
if (X === "cm") Z /= 100; else if (X === "mm") Z /= 1000;
if (W[1] === "-") Z = -Z;
Z = j(Z);
if (Math.abs(Z) > n) return { ok: false, erro: "Mais de " + n + " m: confira o valor." };
return { ok: true, valor: Z, relativo: !!W[1] };
}
var s = { forros: "o forro", telhados: "o telhado", bordas: "a borda", fundacoes: "a fundação", ambientes: "o ambiente" };
function t(U) { return !!U && (U.nivelBase != null || U.nivelId != null) && f(U.deslocBase); }
function u(U, V) {
if (!V) return "A peça";
if (U === "caixa" && V.tipo === "metal" && V.metal) { var W = b("BimMetal", "./metalpeca.js"); try { if (W && W.nome) return W.nome(V); } catch (Y) {} return "A peça metálica"; }
if (U === "familia") return V.nome || (V.inst && V.inst.Nome) || "A família";
if (U === "cobertura") return "A cobertura";
if (U === "volume") return V.nome || "O volume";
var X = { parede: "A parede", viga: "A viga", pilar: "O pilar", laje: "A laje", escada: "A escada", guarda: "O guarda-corpo", rampa: "A rampa" }[V.tipo] || "A peça";
return X + (V.marca ? " " + V.marca : "");
}
function v(U) {
var V = c(); if (!V || !U || U.tipo !== "metal" || !U.metal || U.metal.kind !== "perfil") return null;
try { var W = V.linhaAtual(U); return W && W.a && W.b ? W : null; } catch (X) { return null; }
}
function w(U, V) {
var W = String(V).replace(/^edit:/, ""), X = [["caixa", "caixas"], ["familia", "familias"], ["cobertura", "coberturas"], ["volume", "volumes"]];
for (var Y = 0; Y < X.length; Y++) {
var Z = g(U && U[X[Y][1]]);
for (var _ = 0; _ < Z.length; _++) if (Z[_] && String(Z[_].id) === W) return x(X[Y][0], Z[_]);
}
var $ = Object.keys(s);
for (var aa = 0; aa < $.length; aa++) if (g(U && U[$[aa]]).some(function (ba) { return ba && String(ba.id) === W; }))
return { id: W, k: $[aa], el: null, nome: s[$[aa]].replace(/^./, function (ba) { return ba.toUpperCase(); }), base: null, topo: null, motivo: s[$[aa]] + " sobe pelo deslocamento do nível dele (Propriedades)" };
return null;
}
function x(U, V) {
var W = { id: String(V.id), k: U, el: V, nome: u(U, V), base: null, topo: null, vertical: false, metalVertical: false, linear: null, host: null, motivo: null };
if (V.fixo) W.motivo = "está fixada (Desafixar solta a peça)";
if (U === "caixa") {
if (f(e(V.cy, NaN)) && f(e(V.altura, NaN))) { W.base = j(e(V.cy, 0) - e(V.altura, 0) / 2); W.topo = j(e(V.cy, 0) + e(V.altura, 0) / 2); }
if (V.tipo === "metal") {
var X = v(V);
if (X) {
var Y = [X.b[0] - X.a[0], X.b[1] - X.a[1], X.b[2] - X.a[2]], Z = Math.sqrt(Y[0] * Y[0] + Y[1] * Y[1] + Y[2] * Y[2]) || 1;
W.metalVertical = Math.abs(Y[1]) / Z > 0.999; W.vertical = W.metalVertical;
if (Math.abs(Y[1]) / Z < q) W.linear = { a: X.a.slice(), b: X.b.slice(), larg: e(V.espessura, 0.1) };
else if (!W.metalVertical) W.inclinada = true;
}
} else if (V.tipo === "pilar" || V.tipo === "parede") W.vertical = true;
if (V.tipo === "viga" && !V.metal) {
var _ = e(V.rotY, 0), $ = Math.cos(_), aa = Math.sin(_), ba = e(V.comprimento, 0), ca = e(V.cx, 0), da = e(V.cz, 0);
if (Math.abs(e(V.dIni, 0) - e(V.dFim, 0)) < 1e-3) W.linear = { a: [ca - $ * ba / 2, W.topo, da + aa * ba / 2], b: [ca + $ * ba / 2, W.topo, da - aa * ba / 2], larg: e(V.espessura, 0.14) };
else W.inclinada = true;
}
if (V.tipo === "guarda" && V.guarda && V.guarda.host && V.guarda.host.id != null) { W.host = String(V.guarda.host.id); W.motivo = W.motivo || "o guarda-corpo acompanha a escada/rampa em que está"; }
} else if (U === "familia") {
if (V.host && V.host.id != null) { W.host = String(V.host.id); W.motivo = W.motivo || "a porta/janela anda com a parede (a altura dela é o peitoril, nas Propriedades)"; }
if (f(e(V.y, NaN))) W.base = j(e(V.y, 0));
} else if (U === "cobertura") {
if (f(e(V.base, NaN))) W.base = j(e(V.base, 0));
if (f(e(V.cumeeira, NaN))) W.topo = j(e(V.cumeeira, 0));
}
return W;
}
function y(U, V, W, X) {
X = X || {};
if (!V || !f(W)) return { erro: "Elevação inválida." };
var Y = h(V);
if (U === "familia") { if (Y.host) return { erro: "a porta/janela anda com a parede" }; Y.y = i(e(Y.y, 0) + W); return Y; }
if (U === "volume") { if (!Y.receita) return { erro: "volume sem receita" }; Y.receita = { forma: "mover", base: Y.receita, dx: 0, dy: i(W), dz: 0 }; return Y; }
if (U === "cobertura") {
if (t(Y)) Y.deslocBase = j(Y.deslocBase + W);
Y.base = j(e(Y.base, 0) + W); if (Y.cumeeira != null) Y.cumeeira = j(e(Y.cumeeira, 0) + W);
g(Y.planos).forEach(function (ba) { ba.cy = j(e(ba.cy, 0) + W); });
return Y;
}
if (U !== "caixa") return { erro: "esta peça não sobe por aqui" };
if (X.so === "topo") {
if (!(Y.tipo === "parede" || Y.tipo === "pilar") || Y.tipo === "metal") return { erro: "só a parede e o pilar mudam o topo por aqui" };
var Z = e(Y.altura, 0), _ = j(Z + W);
if (!(_ >= 0.1 - 1e-9)) return { erro: "o topo ficaria abaixo da base (ou a menos de 10 cm dela)" };
if (t(Y)) {
if (Y.restricaoSuperior != null && Y.restricaoSuperior !== "") Y.deslocSuperior = j(e(Y.deslocSuperior, 0) + W);
else Y.alturaNaoConectada = j((f(Y.alturaNaoConectada) && Y.alturaNaoConectada >= 0.1 ? Y.alturaNaoConectada : Z) + W);
}
var $ = Z > 1e-9 ? _ / Z : 1;
Y.altura = _; Y.cy = j(e(Y.cy, 0) + W / 2);
if (f(Y.alturaEfetiva)) Y.alturaEfetiva = j(Y.alturaEfetiva + W);
["area", "volume", "areaForma"].forEach(function (ba) { if (f(Y[ba])) Y[ba] = i(Y[ba] * $); });
if (f(Y.comprimentoPilar)) Y.comprimentoPilar = i(_);
return Y;
}
Y.cy = j(e(Y.cy, 0) + W);
if (Y.basePilar != null && f(e(Y.basePilar, NaN))) Y.basePilar = j(e(Y.basePilar, 0) + W);
if (Y.topoViga != null && f(e(Y.topoViga, NaN))) Y.topoViga = j(e(Y.topoViga, 0) + W);
if (Y.escada && Y.escada.par && Y.escada.par.base != null) Y.escada.par.base = j(e(Y.escada.par.base, 0) + W);
if (Y.rampa && Y.rampa.par && Y.rampa.par.base != null) Y.rampa.par.base = j(e(Y.rampa.par.base, 0) + W);
if (Y.guarda && !Y.guarda.host) g(Y.guarda.pts).forEach(function (ba) { if (ba && ba.y != null) ba.y = j(e(ba.y, 0) + W); });
g(Y.contorno).forEach(function (ba) { if (ba && typeof ba === "object" && !Array.isArray(ba) && ba.y != null) ba.y = j(e(ba.y, 0) + W); });
if (t(Y)) {
Y.deslocBase = j(Y.deslocBase + W);
if (Y.restricaoSuperior != null && Y.restricaoSuperior !== "") Y.deslocSuperior = j(e(Y.deslocSuperior, 0) + W);
}
var aa = Y.metal && Y.metal.cria && Y.metal.cria.nivel;
if (aa && typeof aa === "object") {
if (Y.metal.cria.ferr === "pilar") {
aa.deslBase = j(e(aa.deslBase, 0) + W);
if (aa.topo && aa.topo !== "altura") aa.deslTopo = j(e(aa.deslTopo, 0) + W);
} else if (aa.nivel != null) aa.desl = j(e(aa.desl, 0) + W);
}
return Y;
}
function z(U, V) {
var W = {}, X = [];
g(V).forEach(function (Y) { var Z = String(Y).replace(/^edit:/, ""); if (W[Z]) return; W[Z] = 1; var _ = w(U, Z); X.push(_ || { id: Z, nome: "A peça " + Z, motivo: "não é uma peça do modelo editável (IFC importado?)" }); });
return X;
}
function A(U) {
var V = {}; U.forEach(function (Y) { V[Y.id] = 1; });
var W = [], X = [];
U.forEach(function (Y) {
if (Y.host && V[Y.host] && !(Y.el && Y.el.fixo)) return;
if (Y.motivo) { X.push({ id: Y.id, nome: Y.nome, motivo: Y.motivo }); return; }
W.push(Y);
});
return { ok: W, pulos: X };
}
function B(U) {
var V = [], W = {};
U.forEach(function (X) {
if (X.op) { V.push({ op: X.op }); return; }
var Y = j(X.dy) + "|" + (X.so || "");
if (!W[Y]) { W[Y] = { op: { op: "elevar", ids: [], dy: j(X.dy) } }; if (X.so) W[Y].op.so = X.so; V.push(W[Y]); }
W[Y].op.ids.push(X.id);
});
return V.map(function (X) { return X.op; });
}
function C(U, V, W, X) {
var Y = U.filter(function (aa) { return aa.op || Math.abs(aa.dy) > 1e-6; }), Z = U.length - Y.length;
var _ = { ok: Y.length > 0, itens: Y, pulos: V, ja: Z, ops: B(Y), resumo: "" };
var $ = [];
if (Y.length) $.push(W(Y));
if (Z) $.push(Z + (Z === 1 ? " já estava na cota" : " já estavam na cota"));
if (V.length) $.push(V.length + (V.length === 1 ? " ficou de fora" : " ficaram de fora") + " (" + V.slice(0, 3).map(function (aa) { return aa.nome + ": " + aa.motivo; }).join("; ") + (V.length > 3 ? "; …" : "") + ")");
_.resumo = $.join(" · ");
if (!_.ok) _.erro = X || (V.length ? "Nada se moveu: " + V.slice(0, 3).map(function (aa) { return aa.nome + " — " + aa.motivo; }).join("; ") + (V.length > 3 ? "; …" : "") + "." : (Z ? "Nada se moveu: já está na cota pedida." : "Selecione as peças que vão subir (Ctrl+clique soma)."));
return _;
}
function D(U, V, W) { return U + " " + (U === 1 ? V : W); }
function E(U, V, W) {
if (!f(W)) return { ok: false, itens: [], pulos: [], ops: [], erro: "Distância inválida." };
if (Math.abs(W) > n) return { ok: false, itens: [], pulos: [], ops: [], erro: "Mais de " + n + " m: confira o valor." };
var X = A(z(U, V));
var Y = X.ok.map(function (Z) { return { id: Z.id, dy: j(W), info: Z }; });
if (Math.abs(W) < 1e-6) return { ok: false, itens: [], pulos: X.pulos, ops: [], erro: "Digite uma distância diferente de zero." };
return C(Y, X.pulos, function (Z) { return D(Z.length, "peça", "peças") + (W > 0 ? (Z.length === 1 ? " subiu " : " subiram ") : (Z.length === 1 ? " desceu " : " desceram ")) + l(Math.abs(W)) + " m"; });
}
function F(U, V, W, X) {
X = X || {};
var Y = X.ref === "topo" ? "topo" : "base", Z = e(X.desloc, 0);
var _ = g(X.niveis).filter(function (da) { return da && String(da.id) === String(W) && f(Number(da.elevacao)); })[0];
if (!_) return { ok: false, itens: [], pulos: [], ops: [], erro: "Escolha um nível da lista." };
var $ = j(Number(_.elevacao) + Z), aa = A(z(U, V)), ba = [], ca = aa.pulos;
aa.ok.forEach(function (da) {
var ea = Y === "topo" ? da.topo : da.base;
if (!f(ea)) { ca.push({ id: da.id, nome: da.nome, motivo: "não tem cota de " + Y + " conhecida (suba por distância)" }); return; }
ba.push({ id: da.id, dy: j($ - ea), info: da });
});
return C(ba, ca, function (da) { return D(da.length, "peça", "peças") + " com a " + Y + " em " + (_.nome || "nível") + (Z ? " " + m(Z) + " m" : "") + " (cota " + l($) + " m)"; });
}
function G(U, V, W, X) {
var Y = e(U.rotY, 0), Z = Math.cos(Y), _ = Math.sin(Y), $ = V - e(U.cx, 0), aa = W - e(U.cz, 0);
var ba = $ * Z - aa * _, ca = $ * _ + aa * Z;
return Math.abs(ba) <= e(U.comprimento, 0) / 2 + X && Math.abs(ca) <= e(U.espessura, 0) / 2 + X;
}
function H(U, V) {
var W = [];
g(U && U.caixas).forEach(function (X) {
if (!X || V[String(X.id)]) return;
var Y = x("caixa", X); if (!f(Y.topo)) return;
if (X.tipo === "metal" ? Y.metalVertical : X.tipo === "pilar") W.push({ c: X, f: Y, prio: 0 });
else if (X.tipo === "parede" && !X.arco) W.push({ c: X, f: Y, prio: 1 });
});
return W;
}
function I(U, V, W, X) {
var Y = U.filter(function (_) { return G(_.c, V, W, X); });
if (!Y.length) return null;
var Z = Math.min.apply(null, Y.map(function (_) { return _.prio; }));
Y = Y.filter(function (_) { return _.prio === Z; });
Y.sort(function (_, $) { return $.f.topo - _.f.topo; });
return Y[0];
}
function J(U, V) {
var W = A(z(U, V)), X = [], Y = W.pulos, Z = H(U, {});
var _ = {};
W.ok.forEach(function (aa) {
if (!aa.linear) {
Y.push({ id: aa.id, nome: aa.nome, motivo: aa.vertical ? "é vertical (o alinhar é da viga que apoia nela)" : (aa.inclinada ? "está inclinada (alinhe por nível ou por distância)" : "só viga ou barra horizontal se alinha ao topo do apoio") });
return;
}
var ba = Z.filter(function (pa) { return String(pa.c.id) !== aa.id; }), ca = o + e(aa.linear.larg, 0) / 2;
var da = I(ba, aa.linear.a[0], aa.linear.a[2], ca), ea = I(ba, aa.linear.b[0], aa.linear.b[2], ca), fa = [da, ea].filter(Boolean);
if (!fa.length) {
var ga = aa.linear.a[0], ha = aa.linear.a[2], ia = aa.linear.b[0], ja = aa.linear.b[2], ka = (ia - ga) * (ia - ga) + (ja - ha) * (ja - ha);
ba.forEach(function (pa) {
if (!(ka > 1e-9)) return;
var qa = ((e(pa.c.cx, 0) - ga) * (ia - ga) + (e(pa.c.cz, 0) - ha) * (ja - ha)) / ka; if (qa <= 0 || qa >= 1) return;
var ra = ga + (ia - ga) * qa, sa = ha + (ja - ha) * qa;
if (G(pa.c, ra, sa, ca)) fa.push(pa);
});
if (fa.length) { var la = Math.min.apply(null, fa.map(function (pa) { return pa.prio; })); fa = fa.filter(function (pa) { return pa.prio === la; }); }
}
if (!fa.length) { Y.push({ id: aa.id, nome: aa.nome, motivo: "nenhuma ponta encosta em pilar (ou parede) em planta" }); return; }
var ma = fa.map(function (pa) { return pa.f.topo; }), na = Math.min.apply(null, ma), oa = Math.max.apply(null, ma);
if (oa - na > p) {
Y.push({ id: aa.id, nome: aa.nome, motivo: "os apoios têm topos diferentes (" + fa.map(function (pa) { return pa.f.nome + " " + l(pa.f.topo) + " m"; }).join(" e ") + "): alinhe por nível" });
return;
}
fa.forEach(function (pa) { _[String(pa.c.id)] = pa.f.nome; });
X.push({ id: aa.id, dy: j(oa - aa.topo), info: aa, apoio: fa.map(function (pa) { return String(pa.c.id); }), topoApoio: oa });
});
var $ = C(X, Y, function (aa) {
var ba = {}; aa.forEach(function (fa) { ba[l(fa.topoApoio)] = 1; });
var ca = {}, da = [];
Object.keys(_).forEach(function (fa) { var ga = _[fa]; if (!ca[ga]) { ca[ga] = 0; da.push(ga); } ca[ga]++; });
var ea = da.map(function (fa) { return (ca[fa] > 1 ? ca[fa] + " × " : "") + fa; });
return D(aa.length, "viga", "vigas") + " com o topo no topo do apoio (" + ea.slice(0, 3).join(", ") + (ea.length > 3 ? "…" : "") + " — " + Object.keys(ba).join(" / ") + " m)";
}, X.length || !Y.length ? null : "Nada se moveu: " + Y.slice(0, 3).map(function (aa) { return aa.nome + " — " + aa.motivo; }).join("; ") + ".");
$.apoios = _;
return $;
}
function K(U, V, W) {
W = W || {};
var X = A(z(U, V)), Y = [], Z = X.pulos, _ = c();
X.ok.forEach(function ($) {
if (!f($.topo)) { Z.push({ id: $.id, nome: $.nome, motivo: "não tem cota de topo conhecida" }); return; }
var aa = f(W.delta) ? W.delta : j(e(W.valor, NaN) - $.topo);
if (!f(aa)) { Z.push({ id: $.id, nome: $.nome, motivo: "cota inválida" }); return; }
if (Math.abs(aa) < 1e-6) { Y.push({ id: $.id, dy: 0, info: $ }); return; }
if ($.metalVertical) {
var ba = v($.el); if (!ba || !_) { Z.push({ id: $.id, nome: $.nome, motivo: "o motor da metálica não carregou" }); return; }
var ca = Math.max(ba.a[1], ba.b[1]), da = { topo: j(ca + aa) }, ea = $.el.metal.cria, fa = ea && ea.nivel;
if (fa && typeof fa === "object" && fa.topo && fa.topo !== "altura") { var ga = h(fa); ga.deslTopo = j(e(fa.deslTopo, 0) + aa); da.nivel = ga; }
var ha = _.editar($.el, da);
if (!ha || ha.erro) { Z.push({ id: $.id, nome: $.nome, motivo: (ha && ha.erro) || "não deu para refazer a peça" }); return; }
var ia = _.comIdentidade ? _.comIdentidade($.el, ha.caixa) : ha.caixa; ia.id = $.el.id;
Y.push({ id: $.id, dy: aa, info: $, op: _.opAjustar($.el.id, ia), so: "topo" });
} else if ($.vertical && $.el && !$.el.metal && ($.el.tipo === "parede" || $.el.tipo === "pilar")) {
if (e($.el.altura, 0) + aa < 0.1 - 1e-9) { Z.push({ id: $.id, nome: $.nome, motivo: "o topo ficaria abaixo da base" }); return; }
Y.push({ id: $.id, dy: aa, so: "topo", info: $ });
} else Y.push({ id: $.id, dy: aa, info: $ });
});
return C(Y, Z, function ($) { return D($.length, "peça", "peças") + " com o topo " + (f(W.delta) ? (W.delta > 0 ? "+" : "") + l(W.delta) + " m" : "em " + l(W.valor) + " m"); });
}
function L(U, V) {
var W = g(V).filter(function ($) { return $ && $.id != null && f(Number($.elevacao)); });
if (!W.length || !U || !f(U.base)) return null;
var X = U.el || {}, Y = null;
if (t(X)) Y = String(X.nivelBase != null ? X.nivelBase : X.nivelId);
var Z = X.metal && X.metal.cria && X.metal.cria.nivel;
if (!Y && Z && typeof Z === "object") Y = Z.base != null ? String(Z.base) : (Z.nivel != null ? String(Z.nivel) : null);
var _ = Y ? W.filter(function ($) { return String($.id) === Y; })[0] : null;
if (!_) _ = W.filter(function ($) { return Number($.elevacao) <= U.base + 1e-6; }).sort(function ($, aa) { return Number(aa.elevacao) - Number($.elevacao); })[0] || W.slice().sort(function ($, aa) { return Number($.elevacao) - Number(aa.elevacao); })[0];
return { nivel: _, desloc: j(U.base - Number(_.elevacao)), acompanha: !!Y };
}
function M(U, V, W) {
var X = A(z(U, V)), Y = X.ok;
if (!Y.length) return null;
function Z(ba) { var ca = ba(Y[0]); return Y.every(function (da) { var ea = ba(da); return (ea == null && ca == null) || (f(ea) && f(ca) && Math.abs(ea - ca) < 1e-6) || ea === ca; }) ? ca : undefined; }
var _ = Y.map(function (ba) { return L(ba, W); });
var $ = _.every(function (ba) { return ba && _[0] && String(ba.nivel.id) === String(_[0].nivel.id); }) ? _[0].nivel : undefined;
var aa = _.every(function (ba) { return ba && _[0] && Math.abs(ba.desloc - _[0].desloc) < 1e-6; }) ? _[0].desloc : undefined;
return {
n: Y.length, pulos: X.pulos, itens: Y,
base: Z(function (ba) { return ba.base; }), topo: Z(function (ba) { return ba.topo; }),
temTopo: Y.some(function (ba) { return f(ba.topo); }), temBase: Y.every(function (ba) { return f(ba.base); }),
vertical: Y.some(function (ba) { return ba.vertical; }),
comNivel: g(W).length > 0 && _.every(Boolean), nivel: $, desloc: aa,
menorBase: Math.min.apply(null, Y.map(function (ba) { return f(ba.base) ? ba.base : Infinity; })),
menorTopo: Math.min.apply(null, Y.map(function (ba) { return f(ba.topo) ? ba.topo : Infinity; }))
};
}
function N(U, V, W, X, Y) {
var Z = M(U, V, Y);
if (!Z) { var _ = A(z(U, V)); return { ok: false, itens: [], pulos: _.pulos, ops: [], erro: _.pulos.length ? "Esta peça não sobe por aqui: " + _.pulos[0].motivo + "." : "Nada selecionado." }; }
if (W === "nivel") {
var $ = g(Y).filter(function (ga) { return String(ga.id) === String(X); })[0];
if (!$) return { ok: false, itens: [], pulos: [], ops: [], erro: "Escolha um nível da lista." };
var aa = [], ba = Z.pulos.slice();
Z.itens.forEach(function (ga) { var ha = L(ga, Y); if (!ha) { ba.push({ id: ga.id, nome: ga.nome, motivo: "sem cota de base" }); return; } aa.push({ id: ga.id, dy: j(Number($.elevacao) - Number(ha.nivel.elevacao)), info: ga }); });
return C(aa, ba, function (ga) { return D(ga.length, "peça", "peças") + " no " + ($.nome || "nível") + " (com o mesmo deslocamento)"; });
}
var ca = r(X); if (!ca.ok) return { ok: false, itens: [], pulos: [], ops: [], erro: ca.erro };
var da = W === "base" ? Z.base : (W === "topo" ? Z.topo : Z.desloc), ea = da === undefined;
var fa;
if (ea) fa = ca.relativo ? ca.valor : j(ca.valor - (W === "topo" ? Z.menorTopo : (W === "base" ? Z.menorBase : Math.min.apply(null, Z.itens.map(function (ga) { var ha = L(ga, Y); return ha ? ha.desloc : Infinity; })))));
else fa = j(ca.valor - e(da, 0));
if (!f(fa)) return { ok: false, itens: [], pulos: [], ops: [], erro: "Valor inválido." };
if (W === "topo") return K(U, V, { delta: fa });
return E(U, V, fa);
}
function O(U, V, W) {
W = W || {};
if (!V || !V.ok || !V.ops.length) return { op: null, res: null, plano: V };
var X = typeof W.novoId === "function" ? W.novoId("l") : "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
var Y = { op: "lote", id: X, origem: "elevar", pedido: k(W.pedido || "Elevar").slice(0, 300), ops: V.ops.slice() };
var Z = d(), _ = null;
if (Z && Z.propagar && !W.solto) { try { _ = Z.propagar(U, Y, { novoId: W.novoId, nome: W.nome }); } catch ($) { _ = null; } }
return { op: _ && _.op ? _.op : Y, res: _, plano: V };
}
function P(U, V) {
if (!U || U.op !== "elevar" || !V || !Array.isArray(U.ids) || !f(U.dy)) return false;
var W = 0, X = [["caixa", V.caixas], ["familia", V.fams], ["cobertura", V.cobs], ["volume", V.vols]];
U.ids.forEach(function (Y) {
var Z = String(Y);
for (var _ = 0; _ < X.length; _++) {
var $ = X[_][1]; if (!$ || !$[Z]) continue;
if ($[Z].fixo) return;
var aa = y(X[_][0], $[Z], U.dy, { so: U.so });
if (aa && !aa.erro) { $[Z] = aa; W++; }
return;
}
});
return W > 0;
}
function Q(U) {
if (!U || U.op !== "elevar") return undefined;
var V = b("BimEdit", "./bimedit.js"); return !!(V && V.opElevarValida && V.opElevarValida(U));
}
function R(U) {
if (!U || typeof U.estender !== "function") return false;
U.estender({ nome: "elevar", aplicar: P, valida: Q });
return true;
}
var S = {
MAX_DY: n, TOL_APOIO: o,
lerMetros: r, br: l, sinal: m, info: w, presa: t, elevarEl: y, pegadaContem: G,
planoDelta: E, planoNivel: F, planoApoio: J, planoTopo: K, planoCampo: N,
campos: M, nivelDe: L, opsDe: B, opFinal: O,
aplicarOp: P, validaOp: Q, registrar: R
};
var T = b("BimEdit", "./bimedit.js"); if (T) R(T);
a.BimElevar = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
