/*RA:f17888fe70fe4e609839b811894fde3a:60ce816f421ee86813d05795d6716618*/
(function (a) {
"use strict";
var b = 1e-6, c = 0.01, d = 0.001;
function e(u) { return Array.isArray(u) ? u : []; }
function f(u, v) { var w = Number(u); return u != null && u !== "" && isFinite(w) ? w : v; }
function g(u) { return Math.round(u * 10000) / 10000; }
function h(u) { return String(Math.round(u * 1000) / 10).replace(".", ","); }
function i(u) { return String(Math.ceil(u * 100 - 1e-6)); }
function j(u) { return (Math.round(u * 100) / 100).toFixed(2).replace(".", ","); }
function k(u) { return String(Math.round(u * 100) / 100).replace(".", ",") + " %"; }
function l(u) { return /^o /.test(u) ? "do " + u.slice(2) : /^a /.test(u) ? "da " + u.slice(2) : "de " + u; }
function m(u) { return u.charAt(0).toUpperCase() + u.slice(1); }
function n(u, v) { var w = u.x - v.x, x = u.z - v.z; return Math.sqrt(w * w + x * x); }
function o(u, v) { return Math.abs(u.x - v.x) + Math.abs(u.z - v.z); }
function p(u) {
u = u || {};
var v = { estado: "cabe", nome: u.nome || "o ambiente", amb: u.amb || null, sobra: null, texto: "", mudar: [], conta: null, elementos: [] };
var w = e(u.pontos);
if (!w.length) { v.estado = "sem_esgoto"; v.texto = v.nome + ": sem ponto de esgoto a ligar."; return v; }
var x = u.destino;
if (!x) { v.estado = "sem_destino"; v.texto = v.nome + ": ainda não há para onde levar o esgoto (tubo de queda ou caixa de inspeção)."; return v; }
var y = u.piso - f(u.cobrimento, 0), z = u.terreo ? null : u.piso - f(u.alturaEnchimento, 0), A = "o fundo do enchimento", B = null, C = false;
if (z != null && u.laje && u.laje.topo > z + b) { z = u.laje.topo; A = "a laje " + u.laje.id; B = String(u.laje.id); C = u.piso - u.laje.topo <= f(u.cobrimento, 0) + b; }
function D(X, Y, Z, _) {
var $ = X.dn, aa = Z || Math.max(f(u.dnTronco, 0), X.naCaixa && u.caixa ? f(u.caixa.dn, X.dn) : X.dn), ba = [], ca = X.naCaixa && u.caixa;
if (ca) ba.push({ a: X, b: u.caixa, dn: $ });
ba.push({ a: ca ? u.caixa : X, b: x, dn: aa });
var da = Math.min(y - Math.max.apply(null, ba.map(function (ja) { return u.raio(ja.dn); })), f(X.y, Infinity) - f(u.quedaMin, 0)), ea = da, fa = 0, ga = 0, ha = null, ia = [];
ba.forEach(function (ja) {
var ka = u.decl(ja.dn) / 100, la = Y(ja.a, ja.b); ga += la; if (la > 0.05 && ia.indexOf(ka) < 0) ia.push(ka);
var ma = !_ && u.viga ? u.viga(ja.a, ja.b, ja.dn) : null;
if (ma) { var na = ea - f(ma.t, 0) * la * ka; if (na > ma.yMax + b) { var oa = na - ma.yMax; ea -= oa; if (!ha || oa > ha.desce) ha = { id: ma.id, desce: g(oa) }; } }
ea -= la * ka; fa += la * ka;
});
return { p: X, y0: da, y: ea, come: fa, L: ga, viga: ha, dn: aa, i: u.decl(aa), is: ia.length ? ia : [u.decl(aa) / 100] };
}
function E(X, Y, Z) { return w.map(function (_) { return D(_, X, Y, Z); }).sort(function (_, $) { return _.y - $.y; })[0]; }
function F(X) {
var Y = [], Z = u.raio(X);
if (z != null) Y.push({ y: z + Z, quem: A, tipo: C ? "laje" : "enchimento", id: B });
if (x.yBase != null) Y.push({ y: x.yBase + f(u.margem, 0), quem: "a base " + l(x.nome || String(x.id)), tipo: "queda", id: x.id });
if (x.fundo != null) Y.push({ y: x.fundo + Z, quem: "o fundo " + l(x.nome || String(x.id)), tipo: "caixa", id: x.id });
return Y.sort(function (_, $) { return $.y - _.y; })[0] || null;
}
var G = E(n), H = E(o), I = F(G.dn), J = I ? G.y - I.y : Infinity, K = I ? H.y - I.y : Infinity;
v.estado = J < -c ? "nao" : (K < -d ? "justo" : "cabe");
var L = v.estado === "cabe" ? H : G, M = v.estado === "nao" ? -J : Math.max(0, -K), N = x.topo != null ? x.topo : u.piso;
var O = I && I.tipo === "caixa" && x.topo != null ? x.topo : u.piso;
v.sobra = I ? g(v.estado === "nao" ? J : K) : null;
v.conta = { de: L.p.ref, ate: x.id || null, comprimento: g(L.L), cantos: g(H.L), declividade: L.i, dn: L.dn, come: g(L.come), partida: g(L.y0), chegada: g(L.y), limite: I ? g(I.y) : null, quem: I ? I.quem : null,
disponivel: I ? g(O - I.y + u.raio(L.dn)) : null, precisa: g(O - L.y + u.raio(L.dn)), viga: L.viga, profundidade: g(N - L.y + u.raio(L.dn)) };
v.elementos = [L.p.ap || L.p.ref].concat(x.id ? [x.id] : []).concat(L.viga ? [L.viga.id] : []).concat(B ? [B] : []);
var P = (L.p.nome || L.p.ref) + " até " + (x.nome || x.id || "a saída") + ": " + j(L.L) + " m a " + L.is.map(function (X) { return k(X * 100); }).join(" e ") + " comem " + h(L.come) + " cm" + (L.viga ? ", e a viga " + L.viga.id + " obriga a descer mais " + h(L.viga.desce) + " cm" : "");
if (v.estado === "cabe") {
U(); v.texto = v.nome + ": cabe. " + m(P) + (I ? "; sobram " + h(K) + " cm até " + I.quem : "; chega a " + j(v.conta.profundidade) + " m de profundidade") + ".";
if (!I && f(u.profMax, 0) > 0 && v.conta.profundidade > u.profMax + b) {
v.estado = "justo"; v.texto = v.nome + ": cabe, mas chega fundo. " + m(P) + "; chega a " + j(v.conta.profundidade) + " m de profundidade e a caixa de inspeção vai até " + j(u.profMax) + " m (acima disso é poço de visita).";
M = v.conta.profundidade - u.profMax; V(M); W(M);
}
return v;
}
if (C) v.texto = v.nome + ": não cabe sobre a laje. A laje " + u.laje.id + " não tem rebaixo e o esgoto precisa de " + i(f(u.cobrimento, 0) + 2 * u.raio(L.dn) + L.come) + " cm sob o piso (" + P + ").";
else v.texto = v.nome + (v.estado === "nao" ? ": não cabe" + (I.tipo === "enchimento" ? " no enchimento" : "") + ", faltam " + h(M) + " cm. " : ": apertado, só fecha perto da linha reta (pelos cantos faltam " + h(M) + " cm). ") + m(P) + ". Com o tubo, precisa de " + h(v.conta.precisa) + " cm " + (I.tipo === "caixa" ? "de profundidade" : "sob o piso") + " e só há " + h(v.conta.disponivel) + " cm até " + I.quem + ".";
if (I.tipo === "enchimento" || I.tipo === "laje") {
var Q = u.piso - z, R = Math.ceil((Q + M) * 100 - 1e-6) / 100;
v.mudar.push({ id: "rebaixo", valor: g(R - Q), para: g(R), texto: (B ? "Rebaixe a laje " + B : "Aumente o enchimento") + " mais " + i(R - Q) + " cm (de " + h(Q) + " para " + h(R) + " cm sob o piso).", elementos: B ? [B] : [] });
}
if (I.tipo === "caixa") { var S = f(x.topo, u.piso) - x.fundo, T = Math.ceil((S + M) * 100 - 1e-6) / 100; v.mudar.push({ id: "caixa_funda", valor: g(T - S), para: g(T), texto: "Aprofunde " + (x.nome || x.id) + " em " + i(T - S) + " cm (de " + j(S) + " para " + j(T) + " m).", elementos: [x.id] }); }
if (I.tipo === "queda") v.mudar.push({ id: "base_queda", valor: g(M), texto: "Desça a base " + l(x.nome || String(x.id)) + " em " + i(M) + " cm.", elementos: [x.id] });
V(M); W(M); U();
if (!u.terreo) v.mudar.push({ id: "sob_laje", texto: "Ou deixe o Traçar passar por baixo da laje: o forro do andar de baixo precisa de pelo menos " + i(f(u.cobrimento, 0) * 2 + 2 * u.raio(L.dn) + L.come) + " cm livres.", elementos: [] });
return v;
function U() {
if (u.terreo || !u.cruzaViga) return; var X = L.p.naCaixa && u.caixa ? [[L.p, u.caixa], [u.caixa, x]] : [[L.p, x]], Y = [];
X.forEach(function (Z) { e(u.cruzaViga(Z[0], Z[1], L.dn, L.y0)).forEach(function (_) { if (Y.indexOf(_) < 0) Y.push(_); }); });
if (Y.length) v.mudar.push({ id: "viga_andar", texto: "No caminho reto há viga na altura do tubo (" + Y.join(", ") + "): o traçado contorna; se não houver volta, é furo previsto com o projeto estrutural.", elementos: Y });
}
function V(X) {
var Y = L.L - X / (L.i / 100); if (!(Y > 0.3)) return;
v.mudar.push({ id: "aproximar", valor: g(Y), texto: "Traga " + (x.nome || x.id || "a saída") + " para até " + j(Math.floor(Y * 10) / 10) + " m de " + (L.p.nome || L.p.ref) + " (hoje " + j(L.L) + " m em linha reta).", elementos: x.id ? [x.id] : [] });
}
function W(X) {
if (L.viga && E(n, null, true).y - (I ? I.y : N - u.profMax + u.raio(L.dn)) >= -b) v.mudar.push({ id: "atravessar_viga", pedeSim: true, texto: "Atravesse a viga " + L.viga.id + " com tubo-camisa em vez de passar por baixo (o projeto estrutural confere o furo).", elementos: [L.viga.id] });
var Y = e(u.dns).filter(function (aa) { return aa > L.dn && u.decl(aa) < L.i - b; }).sort(function (aa, ba) { return aa - ba; })[0];
if (Y == null) return;
var Z = E(n, Y), _ = F(Y), $ = _ ? Z.y - _.y : u.profMax - (N - Z.y + u.raio(Y));
if ($ >= -b) v.mudar.push({ id: "dn", pedeSim: true, valor: Y, texto: "Ou o ramal em DN " + Y + ", com caimento de " + k(u.decl(Y)) + " no lugar de " + k(L.i) + ": só com o seu sim, o traçado não troca o DN sozinho.", elementos: [] });
}
}
var q = { nao: 0, sob_laje: 1, justo: 1, sem_destino: 2, cabe: 3, sem_esgoto: 4 };
function r(u) { return e(u).filter(Boolean).slice().sort(function (v, w) { return q[v.estado] - q[w.estado]; }); }
function s(u) {
var v = { nao: 0, sob_laje: 0, justo: 0, cabe: 0, sem_destino: 0, sem_esgoto: 0 }; e(u).forEach(function (x) { if (x) v[x.estado]++; });
var w = [v.nao ? v.nao + (v.nao === 1 ? " não cabe" : " não cabem") : "", v.sob_laje ? v.sob_laje + " por baixo da laje" : "", v.justo ? v.justo + (v.justo === 1 ? " apertado" : " apertados") : "", v.cabe ? v.cabe + (v.cabe === 1 ? " cabe" : " cabem") : "", v.sem_destino ? v.sem_destino + " sem destino" : ""].filter(Boolean).join(", ");
return { contagem: v, texto: w || "nenhum ponto de esgoto a ligar", pior: v.nao ? "nao" : v.sob_laje ? "sob_laje" : (v.justo ? "justo" : (v.sem_destino ? "sem_destino" : "cabe")) };
}
var t = { conferir: p, ordenar: r, resumo: s };
a.HidCaimento = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
