/*RA:82873e51654af51714664c16b7655191:f1b5b6605d83ed49b471ef8bdeca7fe7*/
(function (a) {
"use strict";
var b = "dl-1", c = 9, d = 4, e = 0.5, f = 100, g = null;
function h(xb, yb) { if (a[xb]) return a[xb]; if (typeof require === "function") { try { return require(yb); } catch (zb) { } } return null; }
function i() { return h("BimDelimita", "./bimdelimita.js"); }
function j() { try { var xb = a.BIM && a.BIM.precisao ? a.BIM.precisao() : null; return xb ? xb.revest : null; } catch (yb) { return null; } }
function k() { return a.Gestao || null; }
function l(xb) { return String(xb == null ? "" : xb).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function m(xb, yb, zb) { return xb < yb ? yb : (xb > zb ? zb : xb); }
function n(xb) { xb = Math.round(xb * 1e4) / 1e4; return xb === 0 ? 0 : xb; }
function o(xb) { return Math.round(xb * 10) / 10; }
function p(xb, yb) { return Math.sqrt((xb[0] - yb[0]) * (xb[0] - yb[0]) + (xb[1] - yb[1]) * (xb[1] - yb[1])); }
function q(xb) { var yb = String(Math.round(xb * 1000) / 1000).replace(".", ","), zb = yb.indexOf(","); return zb < 0 ? yb + ",00" : (yb.length - zb < 3 ? yb + "0" : yb); }
function r(xb) { return (Math.round(xb * 100) / 100).toFixed(2).replace(".", ","); }
function s(xb, yb) { var zb = a.IconesBim; return (zb && zb.get(xb, yb || 16)) || (a.Icones && a.Icones.solo ? a.Icones.solo(xb, yb || 16) : ""); }
function t(xb) { try { if (a.BimShell && xb) a.BimShell.status(xb); } catch (yb) { } }
function u() { return g && g.fr && g.fr.comodo ? { a: "o piso", na: "no piso", da: "do piso", desta: "deste piso", nesta: "neste piso", toda: "Piso inteiro", todo: "o piso inteiro", ficou: "o piso ficou como estava", nome: "Piso" }
: { a: "a parede", na: "na parede", da: "da parede", desta: "desta parede", nesta: "nesta parede", toda: "Parede toda", todo: "a parede toda", ficou: "a parede ficou como estava", nome: "Parede" }; }
var v = [
["sel", "Selecionar", "V", "modificar", "Clique numa forma para mover, puxar os pontos ou digitar a medida."],
["ret", "Retângulo", "R", "dlRet", "Clique num canto e depois no canto oposto. Pode digitar a medida: 1,50 x 1,10."],
["reta", "Retas", "L", "dlRetas", "Clique ponto a ponto. Volte ao primeiro ponto para fechar, ou vá de uma borda à outra para partir a face em duas."],
["arco", "Arco", "A", "dlArco", "Clique onde o arco começa, onde termina e depois puxe para dar a curva."],
["curva", "Curva", "U", "dlCurva", "Clique os pontos por onde a curva passa. Enter termina."],
["circ", "Círculo", "C", "dlCirc", "Clique no centro e depois na borda. Pode digitar o raio."],
["elip", "Elipse", "E", "dlElipse", "Clique num canto e no canto oposto da caixa da elipse."],
["alt", "Altura", "H", "dlAltura", "Clique na altura em que o revestimento para, ou digite: 1,10."]
];
function w() { return v.filter(function (xb) { return !(g && g.fr.plano && xb[0] === "alt"); }); }
var x = { reta: "L", arco: "A", curva: "S" }, y = { L: "Reta", A: "Arco", S: "Curva" };
function z(xb) {
var yb = h("BimPrecisao", "./bimprecisao.js"), zb = String(xb == null ? "" : xb).split(/[xX×*;]/), Ab = [], Bb, Cb; if (!yb) return null;
for (Bb = 0; Bb < zb.length; Bb++) { Cb = yb.lerNumero(zb[Bb]); if (Cb == null || !(Cb >= 0) || Cb > 100) return null; Ab.push(Cb); }
return Ab.length < 3 ? Ab : null;
}
function A(xb) { var yb = [0.005, 0.01, 0.05, 0.1], zb; for (zb = 0; zb < yb.length; zb++) if (xb * yb[zb] >= 5) return yb[zb]; return 0.1; }
function B(xb, yb, zb, Ab, Bb) {
var Cb = [], Db = [], Eb = [], Fb = xb.caixa, Gb = i();
function Hb(Ib) { var Jb = [Infinity, Infinity, -Infinity, -Infinity]; Ib.forEach(function (Kb) { Jb[0] = Math.min(Jb[0], Kb[0]); Jb[1] = Math.min(Jb[1], Kb[1]); Jb[2] = Math.max(Jb[2], Kb[0]); Jb[3] = Math.max(Jb[3], Kb[1]); }); return Jb; }
xb.poli.forEach(function (Ib, Jb) { var Kb = xb.poli[(Jb + 1) % xb.poli.length]; Cb.push([Ib[0], Ib[1], "canto"], [(Ib[0] + Kb[0]) / 2, (Ib[1] + Kb[1]) / 2, "meio"]); });
Db.push([Fb[0], "borda"], [Fb[2], "borda"], [(Fb[0] + Fb[2]) / 2, xb.comodo ? "meio do piso" : "meio da parede"]); Eb.push([Fb[1], xb.plano ? "borda" : "piso"], [Fb[3], xb.plano ? "borda" : "topo"]);
xb.furos.forEach(function (Ib) { var Jb = Hb(Ib); Ib.forEach(function (Kb) { Cb.push([Kb[0], Kb[1], "canto do vão"]); }); Db.push([Jb[0], "no vão"], [Jb[2], "no vão"], [(Jb[0] + Jb[2]) / 2, "meio do vão"]); Eb.push([Jb[1], "no vão"], [Jb[3], "no vão"]); });
yb.forEach(function (Ib, Jb) {
if (Jb === zb) return; if (Ib.t === "p") Ib.v.forEach(function (Lb) { Cb.push([Lb.p[0], Lb.p[1], "ponto"]); }); else if (Ib.t !== "r") Cb.push([Ib.c[0], Ib.c[1], "centro"]); else Cb.push([Ib.a[0], Ib.a[1], "canto"], [Ib.b[0], Ib.a[1], "canto"], [Ib.b[0], Ib.b[1], "canto"], [Ib.a[0], Ib.b[1], "canto"]);
var Kb = Gb.caixa(Ib); Db.push([Kb[0], "alinhado"], [Kb[2], "alinhado"]); Eb.push([Kb[1], "alinhado"], [Kb[3], "alinhado"]);
});
if (Ab != null) Eb.push([Ab, "altura"]); if (Bb != null) Eb.push([Bb, "altura"]);
return { pontos: Cb, us: Db, ys: Eb, u0: Fb[0], y0: Fb[1] };
}
function C(xb, yb, zb, Ab) {
function Bb(Fb, Gb) { var Hb = zb, Ib = null; Fb.forEach(function (Jb) { Gb.forEach(function (Kb) { var Lb = Kb[0] - Jb; if (Math.abs(Lb) < Hb) { Hb = Math.abs(Lb); Ib = { d: Lb, v: Kb[0], rot: Kb[1] }; } }); }); return Ib; }
var Cb = Bb([xb[0], xb[2], (xb[0] + xb[2]) / 2], yb.us), Db = Bb([xb[1], xb[3], (xb[1] + xb[3]) / 2], yb.ys), Eb = [];
if (Cb) Eb.push({ e: "u", v: Cb.v, rot: Cb.rot }); if (Db) Eb.push({ e: "y", v: Db.v, rot: Db.rot });
return { dx: Cb ? Cb.d : (Ab ? Math.round((xb[0] - (yb.u0 || 0)) / Ab) * Ab + (yb.u0 || 0) - xb[0] : 0), dy: Db ? Db.d : (Ab ? Math.round((xb[1] - (yb.y0 || 0)) / Ab) * Ab + (yb.y0 || 0) - xb[1] : 0), guias: Eb };
}
function D(xb, yb, zb, Ab) {
var Bb = i(), Cb = xb.caixa, Db = xb.L / 2; if (xb.plano) return Bb.limites({ forma: yb }, { plano: true, dx: 0, dy: 0 });
return Bb.limites({ forma: yb, de: zb, ate: Ab }, { L: xb.L, u0: Cb[0] - Db, u1: Cb[2] - Db, y0: 0, H: Cb[3], k: 1 }).map(function (Eb) { return { s: Eb.s, p: Eb.p.map(function (Fb) { return [Fb[0] + Db, Fb[1]]; }) }; });
}
function E(xb, yb, zb) {
var Ab = xb.F, Bb = xb.de != null ? xb.de : zb[1], Cb = xb.ate != null ? xb.ate : zb[3];
function Db(Eb, Fb, Gb) { return { s: Eb, t: "r", a: [n(zb[0]), n(Fb)], b: [n(zb[2]), n(Gb)] }; }
if (!(yb.s > 0) || (xb.de == null && xb.ate == null)) return { F: Ab.concat([yb]), de: xb.de, ate: xb.ate };
if (!Ab.length || Ab[0].s < 0) Ab = [Db(1, Bb, Cb)].concat(Ab);
else Ab = Ab.concat(xb.de != null ? [Db(-1, zb[1], Bb)] : [], xb.ate != null ? [Db(-1, Cb, zb[3])] : []);
return { F: Ab.concat([yb]), de: null, ate: null };
}
function F(xb, yb, zb) {
var Ab = xb.caixa, Bb = zb, Cb = null, Db, Eb = xb.poli.length;
if (yb[0] <= Ab[0] || yb[0] >= Ab[2] || yb[1] <= Ab[1] || yb[1] >= Ab[3]) return { p: [m(yb[0], Ab[0], Ab[2]), m(yb[1], Ab[1], Ab[3])], sobe: null };
[[yb[0] - Ab[0], [Ab[0], yb[1]]], [Ab[2] - yb[0], [Ab[2], yb[1]]], [yb[1] - Ab[1], [yb[0], Ab[1]]], [Ab[3] - yb[1], [yb[0], Ab[3]]]].forEach(function (Mb) { if (Mb[0] <= Bb) { Bb = Mb[0]; Cb = { p: Mb[1], sobe: null }; } });
if (Cb) return Cb;
for (Db = 0; Db < Eb; Db++) {
var Fb = xb.poli[Db], Gb = xb.poli[(Db + 1) % Eb], Hb = Gb[0] - Fb[0], Ib = Gb[1] - Fb[1], Jb = m(((yb[0] - Fb[0]) * Hb + (yb[1] - Fb[1]) * Ib) / (Hb * Hb + Ib * Ib || 1), 0, 1), Kb = [Fb[0] + Jb * Hb, Fb[1] + Jb * Ib], Lb = p(yb, Kb);
if (Lb <= Bb) { Bb = Lb; Cb = { p: Kb, sobe: Math.abs(Hb) >= Math.abs(Ib) ? [Kb[0], Kb[1] > (Ab[1] + Ab[3]) / 2 ? Ab[3] : Ab[1]] : [Kb[0] > (Ab[0] + Ab[2]) / 2 ? Ab[2] : Ab[0], Kb[1]] }; }
}
return Cb;
}
function G(xb, yb, zb) {
if (yb.length < 2) return null; var Ab = F(xb, yb[0].p, zb), Bb = F(xb, yb[yb.length - 1].p, zb), Cb; if (!Ab || !Bb) return null;
Cb = yb.map(function (Db) { var Eb = { p: Db.p.slice(), l: Db.l }; if (Db.m) Eb.m = Db.m.slice(); return Eb; });
Cb[0].p = Ab.p.map(n); Cb[Cb.length - 1] = { p: Bb.p.map(n), l: "L" }; if (Ab.sobe) Cb.unshift({ p: Ab.sobe.map(n), l: "L" }); if (Bb.sobe) Cb.push({ p: Bb.sobe.map(n), l: "L" });
return i().dividir(Cb, xb.caixa, 0.002);
}
function H(xb) {
var yb = i(), zb = xb.caixa, Ab = zb[2] - zb[0], Bb = zb[3] - zb[1], Cb = (zb[0] + zb[2]) / 2, Db = [{ id: "toda", rot: xb.comodo ? "Piso inteiro" : "Parede toda", F: [] }], Eb = n(Math.round(Ab * 0.4 / 0.05) * 0.05) || Ab / 2;
function Fb(Gb, Hb, Ib, Jb) { return { s: 1, t: "r", a: [n(Math.max(zb[0], Gb)), n(Math.max(zb[1], Hb))], b: [n(Math.min(zb[2], Ib)), n(Math.min(zb[3], Jb))] }; }
if (!xb.plano && Bb > 1.3) Db.push({ id: "meia", rot: "Até 1,10 m", ate: 1.1 });
Db.push({ id: "faixa", rot: "Faixa", F: [Fb(zb[0], zb[1] + Bb * 0.35, zb[2], zb[1] + Bb * 0.6)] }, { id: "painel", rot: "Painel no meio", F: [Fb(Cb - Eb / 2, zb[1], Cb + Eb / 2, zb[3])] },
{ id: "arco", rot: "Arco no topo", F: [yb.pronta("arco-topo", n(Cb - Eb / 2), zb[1], Eb, n(Bb * 0.85))] }, { id: "circulo", rot: "Círculo", F: [{ s: 1, t: "c", c: [n(Cb), n((zb[1] + zb[3]) / 2)], r: n(Math.min(Ab, Bb) * 0.35) }] },
{ id: "onda", rot: "Onda", F: [yb.pronta("onda", n(zb[0]), n(zb[1]), n(Ab), n(Bb * 0.6))] }, { id: "diagonal", rot: "Diagonal", F: [yb.pronta("diagonal", n(zb[0]), n(zb[1]), n(Ab), n(Bb))] });
if (xb.furos.length) Db.push({ id: "vaos", rot: "Em volta dos vãos", F: xb.furos.map(function (Gb) { var Hb = Gb.map(function (Jb) { return Jb[0]; }), Ib = Gb.map(function (Jb) { return Jb[1]; }); return Fb(Math.min.apply(null, Hb) - 0.3, Math.min.apply(null, Ib) - 0.3, Math.max.apply(null, Hb) + 0.3, Math.max.apply(null, Ib) + 0.3); }) });
return Db;
}
function I(xb, yb, zb, Ab, Bb) {
var Cb = zb[0] - yb[0], Db = zb[1] - yb[1], Eb; if (xb === "circ") return { s: Ab, t: "c", c: [n(yb[0]), n(yb[1])], r: n(p(yb, zb)) };
if (Bb) { Eb = Math.max(Math.abs(Cb), Math.abs(Db)); Cb = Cb < 0 ? -Eb : Eb; Db = Db < 0 ? -Eb : Eb; }
if (xb === "elip") return { s: Ab, t: "e", c: [n(yb[0] + Cb / 2), n(yb[1] + Db / 2)], ru: n(Math.abs(Cb) / 2), ry: n(Math.abs(Db) / 2), g: 0 };
return { s: Ab, t: "r", a: [n(Math.min(yb[0], yb[0] + Cb)), n(Math.min(yb[1], yb[1] + Db))], b: [n(Math.max(yb[0], yb[0] + Cb)), n(Math.max(yb[1], yb[1] + Db))] };
}
function J(xb) { return g.v.x + xb * g.v.k; }
function K(xb) { return g.v.y - xb * g.v.k; }
function L(xb, yb, zb) { return i().escrever(xb) + "|" + (yb == null ? "" : yb) + "|" + (zb == null ? "" : zb); }
function M() { return !!g && (L(g.F, g.de, g.ate) !== g.ini || g.topo !== g.topo0); }
function N(xb, yb, zb) { var Ab = { forma: ea(xb) || null, de: yb, ate: zb }; if (g.topo !== g.topo0) Ab.topo = g.topo; return Ab; }
function O() { return JSON.stringify({ F: g.F, de: g.de, ate: g.ate, topo: g.topo }); }
function P() { var xb = null; try { xb = j().previa(g.ref, N([], null, null)); } catch (yb) { xb = null; } g.total = xb && !xb.erro ? xb.area : 0; }
function Q() { return !!(g && g.tela && g.tela.getAttribute("data-ativa") === "1" && g.tela.getClientRects().length); }
function R() { g.hist.push(O()); if (g.hist.length > f) g.hist.shift(); g.fut = []; }
function S(xb, yb) {
if (!g) return false; if (g.tr || g.cx || g.partes) { hb(); return true; }
if (!xb.length) { Ga("Nada para " + (xb === g.hist ? "desfazer" : "refazer") + " nesta aba."); return true; }
yb.push(O()); var zb = JSON.parse(xb.pop()); g.F = zb.F; g.de = zb.de; g.ate = zb.ate; g.sel = g.lado = g.vert = null; if (g.topo !== zb.topo) ab(zb.topo); sa(); return true;
}
function T() { return g ? S(g.hist, g.fut) : false; }
function U() { return g ? S(g.fut, g.hist) : false; }
function V(xb) {
var yb = j(), zb = k(), Ab, Bb, Cb, Db; if (!yb || !zb || !xb) return false;
if (g) { if (g.ref.id === xb.id && g.ref.face === xb.face && g.ref.camada === xb.camada && (g.ref.regiao || 0) === (xb.regiao || 0)) { zb._bimVxAtivar(b); return true; } if (!Z()) return false; }
Ab = yb.dados(xb); Bb = Ab ? yb.frente(xb) : null; var Eb = zb._bimVxEst().ativa;
if (!Bb) { t(Ab ? "Esta face não abre para delimitar: use a altura (De, até) na ficha." : "Não há revestimento nesta face para delimitar."); return false; }
Db = "Delimitar: " + Ab.material; Cb = zb._bimVxCriarTela(b, Db); if (!Cb) return false;
try { if (a.BIM.selecionar) a.BIM.selecionar([]); } catch (Fb) { }
g = { id: b, nome: Db, ref: { id: xb.id, face: xb.face, camada: xb.camada, regiao: xb.regiao || 0, comodo: !!xb.comodo, voltar: xb.voltar || null, original: xb.original || null }, d: Ab, fr: Bb, F: Bb.formas, de: Bb.de, ate: Bb.ate, ini: L(Bb.formas, Bb.de, Bb.ate), total: 0, area: 0,
fer: Bb.formas.length ? "sel" : "ret", sinal: 1, sel: null, lado: null, vert: null, tr: null, cx: null, arr: null, partes: null, sobre: null, dig: "", p: null, bruto: null, guias: [], rot: "", hist: [], fut: [], v: null, livre: false, foto: {}, corte: null, tem: 0, toques: {}, q: 0, volta: Eb === b ? "3d" : Eb };
g.topo = g.topo0 = !Bb.trechos.acima.length; P();
ga(Cb, b); zb._bimVxEst().lista.push({ id: b, nome: Db, janela: null, tipo: "delim" }); zb._bimVxAtivar(b); if (zb._nivArvore) zb._nivArvore();
W(); return true;
}
function W() {
var xb = j(), yb = g, zb = g.fr, Ab = zb.caixa, Bb = zb.trechos, Cb = ++g.tem, Db;
g.J = [Ab[0] - 0.1, Ab[1] - 0.05, Ab[2] + 0.1, Ab[3] + 0.05]; Db = [zb.dx + g.J[0], zb.dy + g.J[1], zb.dx + g.J[2], zb.dy + g.J[3]];
function Eb() { return g === yb && g.tem === Cb; }
function Fb(Gb, Hb) {
if (!Hb.length) { X(Gb, null); return; }
xb.foto(Hb, Db, {}).then(function (Ib) { if (!Eb()) { if (Ib) URL.revokeObjectURL(Ib.url); return; } X(Gb, Ib ? Ib.url : null); ma(); });
}
a.setTimeout(function () { if (!Eb()) return; g.corte = xb.corteDe(zb); ma(); Fb("cheia", [Bb.cheia]); Fb("baixo", Bb.abaixo); Fb("cima", Bb.acima); }, 30);
}
function X(xb, yb) { if (g.foto[xb]) { try { URL.revokeObjectURL(g.foto[xb]); } catch (zb) { } } g.foto[xb] = yb; }
function Y() {
if (!M()) return true;
var xb = j(), yb = xb ? N(g.F, g.de, g.ate) : null, zb = xb ? xb.previa(g.ref, yb) : null, Ab;
if (!xb) return false; if (!zb || zb.erro) { Ga((zb && zb.erro) || "Não deu para aplicar o desenho."); return false; }
if (!(zb.area > 0.0005)) { Ga("O desenho tirou o revestimento " + (g.fr.comodo ? "do piso inteiro" : "da parede toda") + ". Desfaça a última forma, ou cancele e use Remover."); return false; }
g.gravando = true; try { Ab = xb.mudar(g.ref, yb, g.d.material); } finally { g.gravando = false; }
if (!Ab || !Ab.ok) { Ga((Ab && Ab.erro) || "Não deu para gravar o desenho."); return false; }
g.ini = L(g.F, g.de, g.ate); g.topo0 = g.topo; g.ref = { id: Ab.ref.id, face: Ab.ref.face, camada: Ab.ref.camada, regiao: Ab.ref.regiao || 0, comodo: !!Ab.ref.comodo }; g.feito = Ab.texto; return true;
}
function Z() {
if (!g) return true; g.tr = g.cx = g.partes = null; if (!Y()) return false;
var xb = g.ref, yb = g.feito; $(); if (yb) t(yb + " (Ctrl+Z desfaz.)");
try { if (a.BimRevestUI && a.BimRevestUI.aoAplicar) a.BimRevestUI.aoAplicar(xb); } catch (zb) { }
return true;
}
function _() {
if (!g) return; var xb = j(), yb = g.ref.voltar ? g.ref : null, zb = !!yb || M(), Ab = u().ficou, Bb = null;
if (yb && xb && xb.voltarParte) { g.gravando = true; try { Bb = xb.voltarParte(yb); } finally { g.gravando = false; } }
$(); if (Bb && Bb.ok) { try { if (a.BimRevestUI && a.BimRevestUI.aoAplicar) a.BimRevestUI.aoAplicar(Bb.ref); } catch (Cb) { } }
if (zb) t("Delimitação cancelada: " + Ab + ".");
}
function $() { var xb = k(), yb = g.volta || "3d"; g.fim = true; if (xb) { xb._bimVxFechar(b); xb._bimVxAtivar(yb); } else aa(b); }
function aa(xb) {
if (!g || xb !== g.id) return; if (!g.fim) { try { if (!Y()) t("O desenho não foi aplicado " + u().na + ". " + (g.erro || "")); else if (g.feito) t(g.feito + " (Ctrl+Z desfaz.)"); } catch (yb) { } }
if (g.q) a.cancelAnimationFrame(g.q); if (g.ro) g.ro.disconnect(); ["cheia", "baixo", "cima"].forEach(function (yb) { X(yb, null); }); g = null;
}
function ba() { if (g && !Z()) _(); }
function ca(xb) { return JSON.stringify([xb.poli, xb.furos, xb.tinta, xb.trechos.cheia.rev, xb.trechos.cheia.material, xb.trechos.abaixo.concat(xb.trechos.acima).map(function (yb) { return [yb.camada, yb.material, yb.rev, yb.limites]; })]); }
function da() {
if (!g || g.gravando) return; var xb = j(), yb = xb && xb.dados(g.ref), zb = yb ? xb.frente(g.ref) : null, Ab = i(), Bb = M(), Cb;
if (!zb) { g.fim = true; $(); t("O revestimento saiu " + u().desta + ": a aba de delimitar foi fechada."); return; }
Cb = L(zb.formas, zb.de, zb.ate);
if (!Bb && Cb !== g.ini) { g.F = zb.formas; g.de = zb.de; g.ate = zb.ate; g.sel = g.lado = g.vert = null; g.hist = []; g.fut = []; }
if (g.cf === ca(zb) && Cb === g.ini) return;
if (Bb) g.F = Ab.levar(Ab.levar(g.F, Ab.inverso(g.fr.mapa)), zb.mapa);
g.ini = Cb; g.fr = zb; g.d = yb; g.cf = ca(zb); var Db = xb.previa(g.ref, { forma: null, de: null, ate: null }); g.total = Db && !Db.erro ? Db.area : g.total;
ia(); if (!g.livre) ja(); W(); sa();
}
function ea(xb) { return j().formaDe(xb, g.fr.mapa); }
function fa(xb) { var yb = a.BimPintarCat, zb = yb ? yb.porNome(xb.material) : null, Ab = a.BimRevestUI; return zb && Ab && Ab.bola ? Ab.bola(zb) : ""; }
function ga(xb, yb) {
if (!g || yb !== g.id) return; var zb = g, Ab = document.createElement("div"); xb.classList.add("bim-tela-delim"); zb.tela = xb; zb.cf = ca(zb.fr); Ab.className = "dl"; Ab.tabIndex = -1;
Ab.innerHTML = '<div class="dl-topo"><div class="dl-tit"></div><div class="dl-area"></div><div class="dl-fim"><button type="button" class="rvt-bt" data-dl="cancelar" title="Sai sem mudar ' + u().a + '">Cancelar</button><button type="button" class="rvt-bt rvt-bt-forte" data-dl="concluir" title="Aplica o desenho na parede e volta ao 3D (Enter)">Concluir</button></div></div>' +
'<div class="dl-meio"><div class="dl-fer" role="toolbar" aria-orientation="vertical" aria-label="Ferramentas de delimitar">' +
w().map(function (Db) { return '<button type="button" data-fer="' + Db[0] + '" title="' + l(Db[1] + " (" + Db[2] + "): " + Db[4]) + '">' + s(Db[3], 20) + "<span>" + Db[1] + "</span></button>"; }).join("") +
'<button type="button" data-dl="prontas" aria-haspopup="true" title="Prontas (P): até 1,10 m, faixa, painel, arco, onda, em volta da porta">' + s("dlProntas", 20) + "<span>Prontas</span></button></div>" +
'<div class="dl-palco"><svg class="dl-svg" role="img" aria-label="' + (g.fr.comodo ? "O piso visto de cima" : "A parede de frente") + ', com o revestimento"><defs><mask id="dl-masc" maskUnits="userSpaceOnUse"></mask></defs><g class="dl-mundo"></g><g class="dl-sobre"></g></svg>' +
'<div class="dl-modo"><div class="dl-sinal" role="group" aria-label="O que o desenho faz"><button type="button" data-sinal="1" title="O revestimento fica dentro do desenho (Espaço troca)">' + s("dlPor", 16) + 'Colocar</button><button type="button" data-sinal="-1" title="O revestimento sai de dentro do desenho (Espaço troca)">' + s("dlTirar", 16) + "Tirar</button></div>" +
'<button type="button" class="dl-ic" data-dl="desfazer" title="Desfazer (Ctrl+Z)" aria-label="Desfazer">' + s("desfazer", 16) + '</button><button type="button" class="dl-ic" data-dl="refazer" title="Refazer (Ctrl+Y)" aria-label="Refazer">' + s("refazer", 16) + '</button><button type="button" class="dl-ic" data-dl="enquadrar" title="Enquadrar a parede (F)" aria-label="Enquadrar">' + s("expandir", 16) + "</button></div>" +
'<div class="dl-prontas" hidden></div><div class="dl-dig" hidden></div></div></div>' +
'<div class="dl-pe"><div class="dl-campos"></div><p class="dl-dica" aria-live="polite"></p></div>';
xb.appendChild(Ab); function Bb(Db) { return Ab.querySelector(Db); }
zb.no = { raiz: Ab, tit: Bb(".dl-tit"), area: Bb(".dl-area"), fer: Bb(".dl-fer"), palco: Bb(".dl-palco"), svg: Bb(".dl-svg"), masc: Bb("mask"), mundo: Bb(".dl-mundo"), sobre: Bb(".dl-sobre"), modo: Bb(".dl-modo"), prontas: Bb(".dl-prontas"), dig: Bb(".dl-dig"), campos: Bb(".dl-campos"), dica: Bb(".dl-dica") }; zb.ctxPe = "";
var Cb = zb.no.palco; Cb.addEventListener("pointerdown", Ta); Cb.addEventListener("pointermove", Ua); Cb.addEventListener("pointerup", Va); Cb.addEventListener("pointercancel", Va);
Cb.addEventListener("pointerleave", function () { if (g && !g.arr && !g.cx && !g.tr) { g.p = null; qa(); } }); Cb.addEventListener("wheel", Xa, { passive: false }); Cb.addEventListener("dblclick", Ya); Cb.addEventListener("contextmenu", function (Db) { Db.preventDefault(); });
Ab.addEventListener("click", rb); Ab.addEventListener("change", Ma); Ab.addEventListener("keydown", function (Db) { if (/^(INPUT|SELECT)$/.test(Db.target.tagName)) { Db.stopPropagation(); if (Db.key === "Enter" || Db.key === "Escape") { if (Db.key === "Escape") Db.target.value = Db.target.defaultValue; Db.target.blur(); ha(); } } });
if (a.ResizeObserver) { if (zb.ro) zb.ro.disconnect(); zb.ro = new a.ResizeObserver(function () { if (g === zb) { Ab.setAttribute("data-estreito", Ab.clientWidth && Ab.clientWidth < 640 ? "1" : "0"); if (!g.livre || !g.v) ja(); else qa(); } }); zb.ro.observe(Cb); }
ia(); ja(); ma(); sa();
}
function ha() { try { g.no.raiz.focus({ preventScroll: true }); } catch (xb) { } }
function ia() { var xb = a.BimAplicar, yb = xb ? xb.rotulo({ tipo: "face", face: g.ref.face }, null) : ""; if (g.fr && g.fr.comodo) yb = "piso";
g.no.tit.innerHTML = fa(g.d) + "<div><b>" + l(g.d.material) + "</b><span>" + l(yb.replace(/^na |^no /, "").replace(/^./, function (zb) { return zb.toUpperCase(); })) + "</span></div>"; }
function ja() {
var xb = g.no.palco, yb = xb.clientWidth, zb = xb.clientHeight, Ab = g.fr.caixa, Bb = 50, Cb; if (!yb || !zb) return;
Cb = m(Math.min((yb - 20) / (Ab[2] - Ab[0] + 2 * e), (zb - Bb - 16) / (Ab[3] - Ab[1] + 1.4 * e)), 3, 4000);
g.v = { k: Cb, x: yb / 2 - (Ab[0] + Ab[2]) / 2 * Cb, y: Bb + (zb - Bb - 8) / 2 + (Ab[1] + Ab[3]) / 2 * Cb }; g.livre = false; qa();
}
function ka(xb, yb, zb) { var Ab = g.v, Bb = m(Ab.k * xb, 3, 6000), Cb = Bb / Ab.k; g.v = { k: Bb, x: yb - (yb - Ab.x) * Cb, y: zb - (zb - Ab.y) * Cb }; g.livre = true; qa(); }
function la(xb) { return "M" + xb.map(function (yb) { return n(yb[0]) + " " + n(-yb[1]); }).join("L") + "Z"; }
function ma() {
if (!g || !g.no) return; var xb = g.fr, yb = g.J || xb.caixa, zb = a.BimPintarCat, Ab = "", Bb = g.foto, Cb = g.corte, Db = xb.tinta && zb ? zb.porNome(xb.tinta) : null, Eb = zb ? (zb.porNome(g.d.material) || {}).cor : null;
function Fb(Jb, Kb, Lb) { return '<image class="' + Kb + '" href="' + Jb + '" x="' + n(yb[0]) + '" y="' + n(-yb[3]) + '" width="' + n(yb[2] - yb[0]) + '" height="' + n(yb[3] - yb[1]) + '" preserveAspectRatio="none"' + (Lb || "") + "/>"; }
if (Cb) Ab += '<path class="dl-cortado" d="' + Cb.cortes.map(function (Jb) { return "M" + Jb.map(function (Kb) { return n(Kb[0]) + " " + n(Kb[1]); }).join("L") + "Z"; }).join("") + '"/>';
Ab += '<path class="dl-face"' + (Db && Db.cor ? ' style="fill:' + l(Db.cor) + '"' : "") + ' fill-rule="evenodd" d="' + la(xb.poli) + xb.furos.map(la).join("") + '"/>';
var Gb = Bb.cheia ? Fb(Bb.cheia, "dl-fantasma") + Fb(Bb.cheia, "dl-foto", ' mask="url(#dl-masc)"') : '<g mask="url(#dl-masc)"><path class="dl-cor" style="fill:' + l(Eb || "#a9a29a") + '" fill-rule="evenodd" d="' + la(xb.poli) + xb.furos.map(la).join("") + '"/></g>', Hb = Bb.baixo ? Fb(Bb.baixo, "dl-outra") : "", Ib = Bb.cima ? Fb(Bb.cima, "dl-outra") : "";
Ab += g.topo ? Hb + Ib + Gb : g.topo0 ? Gb + Hb + Ib : Hb + Gb + Ib;
if (Cb) Ab += '<path class="dl-linha" d="' + Cb.linhas.map(function (Jb) { return "M" + n(Jb[0]) + " " + n(Jb[1]) + "L" + n(Jb[2]) + " " + n(Jb[3]); }).join("") + '"/>';
g.no.mundo.innerHTML = Ab; pa(); qa();
}
function na() { var xb = oa(), yb = { F: g.F, de: g.de, ate: g.ate }; return xb && i().existe(xb) ? E(yb, xb, g.fr.caixa) : yb; }
function oa() { return g.cx && g.p ? I(g.fer, g.cx.a, g.p, g.sinal, g.quad) : null; }
function pa() {
if (!g || !g.no) return; var xb = g.J || g.fr.caixa, yb = na(), zb = D(g.fr, yb.F, yb.de, yb.ate), Ab = g.no.masc, Bb = !zb.length || zb[0].s < 0;
var Cb = n(xb[0]), Db = n(-xb[3]), Eb = n(xb[2] - xb[0]), Fb = n(xb[3] - xb[1]); Ab.setAttribute("x", Cb); Ab.setAttribute("y", Db); Ab.setAttribute("width", Eb); Ab.setAttribute("height", Fb);
Ab.innerHTML = '<rect x="' + Cb + '" y="' + Db + '" width="' + Eb + '" height="' + Fb + '" fill="' + (Bb ? "#fff" : "#000") + '"/>' + zb.map(function (Gb) { return '<path d="' + la(Gb.p) + '" fill="' + (Gb.s > 0 ? "#fff" : "#000") + '"/>'; }).join("");
}
function qa() { if (g && !g.q) g.q = a.requestAnimationFrame(function () { if (!g) return; g.q = 0; ra(); }); }
function ra() {
if (!g.v || !g.no) return; g.no.mundo.setAttribute("transform", "matrix(" + g.v.k + " 0 0 " + g.v.k + " " + g.v.x + " " + g.v.y + ")");
if (g.vivo) { pa(); ua(); } za(); Fa(); Ha();
}
function sa() { if (!g || !g.no) return; g.alvos = null; g.vivo = false; pa(); ua(); va(); Ka(true); qa(); ta(); }
function ta() { var xb = g; a.clearTimeout(xb.tp); xb.tp = a.setTimeout(function () { if (g === xb && Q() && a.BimShell && a.BimShell.pintarProps) { try { a.BimShell.pintarProps(null); } catch (yb) { } } }, 160); }
function ua() {
var xb = j(), yb = na(), zb = null; try { zb = xb.previa(g.ref, N(yb.F, yb.de, yb.ate)); } catch (Ab) { zb = null; }
g.area = zb && !zb.erro ? zb.area : 0; g.no.area.innerHTML = "<b>" + r(g.area) + " m²</b> de " + r(g.total) + " m²";
}
function va() {
[].forEach.call(g.no.fer.querySelectorAll("[data-fer]"), function (yb) { yb.setAttribute("aria-pressed", yb.getAttribute("data-fer") === g.fer ? "true" : "false"); });
var xb = g.sel != null ? g.F[g.sel].s : g.sinal; [].forEach.call(g.no.modo.querySelectorAll("[data-sinal]"), function (yb) { yb.setAttribute("aria-pressed", +yb.getAttribute("data-sinal") === xb ? "true" : "false"); });
g.no.modo.querySelector('[data-dl="desfazer"]').disabled = !g.hist.length && !g.tr && !g.cx; g.no.modo.querySelector('[data-dl="refazer"]').disabled = !g.fut.length;
g.no.palco.setAttribute("data-fer", g.partes ? "lado" : g.fer);
}
function wa(xb, yb) { return "M" + xb.map(function (zb) { return o(J(zb[0])) + " " + o(K(zb[1])); }).join("L") + (yb ? "Z" : ""); }
function xa(xb, yb, zb) { return '<path class="' + xb + '" d="' + wa([yb, zb]) + '"/>'; }
function ya(xb, yb, zb, Ab, Bb) { var Cb = Math.round(String(zb).length * 6.4 + 12), Db = g.no.palco.clientWidth, Eb = g.no.palco.clientHeight; xb = m(xb, Cb / 2 + 4, Db - Cb / 2 - 4); yb = m(yb, 14, Eb - 14); return '<g class="dl-chip' + (Ab ? " " + Ab : "") + '"' + (Bb ? ' data-campo="' + Bb + '"' : "") + ' transform="translate(' + o(xb) + " " + o(yb) + ')"><rect x="' + -Cb / 2 + '" y="-10" width="' + Cb + '" height="20" rx="4"/><text y="4">' + l(zb) + "</text></g>"; }
function za() {
var xb = i(), yb = "", zb = "", Ab = g.fr.caixa, Bb = oa(), Cb;
if (g.partes) { g.partes.forEach(function (Eb, Fb) { yb += '<path class="dl-parte" data-em="' + (g.sobre === Fb ? 1 : 0) + '" data-s="' + g.sinal + '" d="' + wa(xb.contorno(Eb), true) + '"/>'; }); yb += '<path class="dl-halo" d="' + wa(Da(g.tr.v)) + '"/><path class="dl-traco" d="' + wa(Da(g.tr.v)) + '"/>'; }
yb += Aa();
for (Cb = 0; Cb < g.F.length; Cb++) { var Db = wa(xb.contorno(g.F[Cb]), true); yb += '<path class="dl-halo" d="' + Db + '"/><path class="dl-forma" data-s="' + g.F[Cb].s + '" data-sel="' + (g.sel === Cb ? 1 : 0) + '" d="' + Db + '"/>'; }
if (Bb) { Db = wa(xb.contorno(Bb), true); yb += '<path class="dl-halo" d="' + Db + '"/><path class="dl-forma" data-s="' + Bb.s + '" data-sel="1" d="' + Db + '"/>' + (xb.existe(Bb) ? Ba(Bb, false) : ""); }
if (g.tr && !g.partes) yb += Ea();
if (g.sel != null && !Bb && !g.tr) yb += Ca(g.F[g.sel]);
if (g.fer === "alt" && g.p) { Bb = g.dig ? z(g.dig) : null; Bb = m(Bb ? Bb[0] : g.p[1], 0, Ab[3]); yb += xa("dl-halo", [Ab[0], Bb], [Ab[2], Bb]) + xa("dl-faixa", [Ab[0], Bb], [Ab[2], Bb]) + (g.dig ? "" : ya(J((Ab[0] + Ab[2]) / 2), K(Bb) - 14, (g.sinal > 0 ? "até " : "a partir de ") + q(Bb) + " m")); }
g.guias.forEach(function (Eb) { zb += Eb.e === "u" ? '<path class="dl-guia" d="M' + o(J(Eb.v)) + " 0V" + g.no.palco.clientHeight + '"/>' : '<path class="dl-guia" d="M0 ' + o(K(Eb.v)) + "H" + g.no.palco.clientWidth + '"/>'; });
if (g.p && g.fer !== "sel" && g.fer !== "alt" && !g.partes) yb += '<circle class="dl-mira" cx="' + o(J(g.p[0])) + '" cy="' + o(K(g.p[1])) + '" r="4"/>';
if (g.p && g.rot && (g.fer !== "sel" || g.arr)) yb += '<text class="dl-rot" x="' + o(J(g.p[0]) + 10) + '" y="' + o(K(g.p[1]) + 18) + '">' + l(g.rot) + "</text>";
g.no.sobre.innerHTML = zb + yb;
}
function Aa() {
if (g.fr.plano) return ""; var xb = g.fr.caixa, yb = J((xb[0] + xb[2]) / 2), zb = "", Ab = g.fer === "sel" && g.sel == null;
[["ate", g.ate, xb[3]], ["de", g.de, xb[1]]].forEach(function (Bb) {
var Cb = Bb[1] != null ? Bb[1] : Bb[2]; if (Bb[1] == null && !(Ab && !g.F.length)) return; if (Bb[1] != null) zb += xa("dl-halo", [xb[0], Cb], [xb[2], Cb]) + xa("dl-faixa", [xb[0], Cb], [xb[2], Cb]);
if (Ab) zb += '<g class="dl-puxa" data-faixa="' + Bb[0] + '"><rect x="' + o(yb - 17) + '" y="' + o(K(Cb) - 7) + '" width="34" height="14" rx="7"/><path d="M' + o(yb - 6) + " " + o(K(Cb) - 2) + "h12M" + o(yb - 6) + " " + o(K(Cb) + 2) + 'h12"/></g>';
if (Bb[1] != null) zb += ya(yb + 60, K(Cb), q(Cb) + " m", "", Bb[0]);
});
return zb;
}
function Ba(xb, yb) {
var zb = i().caixa(xb).map(n), Ab = g.fr.caixa, Bb = J(zb[0]), Cb = J(zb[2]), Db = K(zb[1]), Eb = K(zb[3]), Fb = "", Gb = g.no.palco.clientHeight, Hb = g.no.palco.clientWidth, Ib = Eb - 20 > 54 ? Eb - 20 : (Db + 20 < Gb - 8 ? Db + 20 : Eb + 20), Jb = Cb + 22 < Hb - 30 ? Cb + 22 : Bb - 22;
function Kb(Lb) { return '<path class="dl-halo dl-fino" d="' + Lb + '"/><path class="dl-cota" d="' + Lb + '"/>'; }
if (xb.t === "c") return Kb("M" + o(J(xb.c[0])) + " " + o(K(xb.c[1])) + "H" + o(J(xb.c[0] + xb.r))) + ya(J(xb.c[0] + xb.r / 2), K(xb.c[1]) - 13, "raio " + q(xb.r), "", yb ? "raio" : "");
Fb += Kb("M" + o(Bb) + " " + o(Ib) + "H" + o(Cb) + "M" + o(Bb) + " " + o(Ib - 5) + "v10M" + o(Cb) + " " + o(Ib - 5) + "v10") + ya((Bb + Cb) / 2, Ib, q(zb[2] - zb[0]), "", yb ? "larg" : "");
Fb += Kb("M" + o(Jb) + " " + o(Db) + "V" + o(Eb) + "M" + o(Jb - 5) + " " + o(Db) + "h10M" + o(Jb - 5) + " " + o(Eb) + "h10") + ya(Jb, (Db + Eb) / 2, q(zb[3] - zb[1]), "", yb ? "alt" : "");
if (yb && zb[0] - Ab[0] > 0.03) Fb += Kb("M" + o(J(Ab[0])) + " " + o((Db + Eb) / 2) + "H" + o(Bb)) + ya((J(Ab[0]) + Bb) / 2, (Db + Eb) / 2, q(zb[0] - Ab[0]), "dl-fraco", "esq");
if (yb && zb[1] - Ab[1] > 0.03) Fb += Kb("M" + o((Bb + Cb) / 2) + " " + o(K(Ab[1])) + "V" + o(Db)) + ya((Bb + Cb) / 2, (K(Ab[1]) + Db) / 2, q(zb[1] - Ab[1]), "dl-fraco", "base");
return Fb;
}
function Ca(xb) {
var yb = i(), zb = g.arr && g.arr.t === "alca" ? Ba(xb, false) : Ba(xb, true), Ab;
if (g.lado != null) { Ab = yb.lados(xb).filter(function (Bb) { return Bb.i === g.lado; })[0]; if (Ab) zb += '<path class="dl-lado" d="' + wa(Ab.pts) + '"/>'; }
if (g.fer === "sel") yb.alcas(xb).forEach(function (Bb) { var Cb = o(J(Bb.p[0])), Db = o(K(Bb.p[1])), Eb = Bb.id === "v" + g.vert ? " dl-alca-em" : ""; zb += Bb.tipo === "lado" ? '<rect class="dl-alca" x="' + (Cb - (/l[02]/.test(Bb.id) ? 8 : 3)) + '" y="' + (Db - (/l[02]/.test(Bb.id) ? 3 : 8)) + '" width="' + (/l[02]/.test(Bb.id) ? 16 : 6) + '" height="' + (/l[02]/.test(Bb.id) ? 6 : 16) + '" rx="3"/>' : Bb.tipo === "vertice" ? '<rect class="dl-alca' + Eb + '" x="' + (Cb - 5) + '" y="' + (Db - 5) + '" width="10" height="10" rx="1.5"/>' : '<circle class="dl-alca dl-alca-' + Bb.tipo + '" cx="' + Cb + '" cy="' + Db + '" r="5.5"/>'; });
return zb;
}
function Da(xb) {
var yb = i(), zb = [], Ab = 0, Bb; if (!xb.length) return zb;
while (Ab < xb.length - 1) {
if (xb[Ab].l === "S") { Bb = Ab; while (Bb < xb.length - 1 && xb[Bb].l === "S") Bb++; yb.pontosCurva(xb.slice(Ab, Bb + 1).map(function (Cb) { return Cb.p; }), false).forEach(function (Cb) { zb.push(Cb); }); Ab = Bb; continue; }
(xb[Ab].l === "A" && xb[Ab].m ? yb.pontosArco(xb[Ab].p, xb[Ab].m, xb[Ab + 1].p) : [xb[Ab].p, xb[Ab + 1].p]).forEach(function (Cb) { zb.push(Cb); }); Ab++;
}
return zb.length ? zb : [xb[0].p];
}
function Ea() {
var xb = g.tr, yb = x[g.fer] || "L", zb = xb.v[xb.v.length - 1], Ab = xb.v.map(function (Db) { return { p: Db.p, l: Db.l, m: Db.m }; }), Bb, Cb = "";
if (g.p) {
if (xb.fim) { Ab[Ab.length - 1].l = "A"; Ab[Ab.length - 1].m = g.p; Ab.push({ p: xb.fim, l: "L" }); } else { Ab[Ab.length - 1].l = yb === "S" ? "S" : "L"; Ab.push({ p: g.p, l: "L" }); }
if (!xb.fim && p(zb.p, g.p) > 0.02) Cb = ya((J(zb.p[0]) + J(g.p[0])) / 2, (K(zb.p[1]) + K(g.p[1])) / 2 - 14, q(p(zb.p, g.p)));
else if (xb.fim && i().arco3(zb.p, g.p, xb.fim)) Cb = ya(J(g.p[0]), K(g.p[1]) - 16, "raio " + q(i().arco3(zb.p, g.p, xb.fim).r));
}
Bb = '<path class="dl-halo" d="' + wa(Da(Ab)) + '"/><path class="dl-traco" data-s="' + g.sinal + '" d="' + wa(Da(Ab)) + '"/>';
xb.v.forEach(function (Db, Eb) { Bb += '<circle class="dl-ponto" data-1="' + (Eb ? 0 : 1) + '" cx="' + o(J(Db.p[0])) + '" cy="' + o(K(Db.p[1])) + '" r="' + (Eb ? 3.5 : 5.5) + '"/>'; });
if (xb.fim) Bb += '<circle class="dl-ponto" data-1="0" cx="' + o(J(xb.fim[0])) + '" cy="' + o(K(xb.fim[1])) + '" r="3.5"/>';
return Bb + Cb;
}
function Fa() {
var xb = "", yb = v.filter(function (zb) { return zb[0] === g.fer; })[0]; if (g.erro && Date.now() < g.erroAte) { if (g.no.dica.textContent !== g.erro) g.no.dica.textContent = g.erro; g.no.dica.setAttribute("data-erro", "1"); return; }
g.erro = ""; g.no.dica.removeAttribute("data-erro");
if (g.partes) xb = g.sinal > 0 ? "Clique no lado que FICA com o revestimento. Esc continua o traço." : "Clique no lado de onde o revestimento SAI. Esc continua o traço.";
else if (g.cx) xb = g.fer === "circ" ? "Clique na borda do círculo, ou digite o raio e Enter." : (g.cx.larg ? "Largura " + q(g.cx.larg) + " m. Agora digite a altura e Enter, ou clique." : "Clique no canto oposto, ou digite largura x altura (1,50 x 1,10) e Enter.");
else if (g.tr) xb = g.fer === "arco" ? (g.tr.fim ? "Puxe o meio do arco e clique, ou digite a altura do arco (a flecha) e Enter." : "Clique onde o arco termina.") : (g.fer === "curva" ? "Clique o próximo ponto da curva. Enter termina, Backspace volta um ponto." : "Clique o próximo ponto, ou digite o comprimento e Enter. Shift deixa no esquadro, Backspace volta um ponto.");
else if (g.fer === "sel") xb = g.sel != null ? (g.vert != null ? "Puxe o ponto para mudar de lugar. Delete tira o ponto." : g.lado != null ? "Este lado pode virar arco ou curva: escolha embaixo." : "Arraste para mover, puxe os pontos ou digite a medida. Clique num lado para dobrar em arco ou curva.") : (g.F.length || g.de != null || g.ate != null ? yb[4] : "Escolha uma ferramenta ao lado, ou puxe a alça do topo da parede para mudar a altura.");
else xb = yb[4];
if (g.no.dica.textContent !== xb) g.no.dica.textContent = xb;
}
function Ga(xb) { if (!g) { t(xb); return; } g.erro = xb; g.erroAte = Date.now() + 6000; qa(); a.setTimeout(qa, 6100); }
function Ha() { var xb = g.no.dig, yb = !!g.dig && !!g.p; if (xb.hidden === yb) xb.hidden = !yb; if (!yb) return; xb.textContent = g.dig; xb.style.left = o(m(J(g.p[0]) + 16, 4, g.no.palco.clientWidth - 110)) + "px"; xb.style.top = o(m(K(g.p[1]) - 40, 4, g.no.palco.clientHeight - 34)) + "px"; }
function Ia(xb, yb, zb, Ab) { return "<label>" + yb + '<input data-dlc="' + xb + '" inputmode="decimal" value="' + (zb == null ? "" : q(zb)) + '"' + (Ab ? ' placeholder="' + Ab + '"' : "") + "></label>"; }
function Ja(xb, yb, zb, Ab) { return '<button type="button" class="rvt-bt" data-dl="' + xb + '" title="' + l(Ab) + '">' + (yb ? s(yb, 14) : "") + "<span>" + l(zb) + "</span></button>"; }
function Ka(xb) {
var yb = g.no.campos, zb = g.sel != null ? g.F[g.sel] : null, Ab, Bb, Cb, Db = "", Eb = g.fr.caixa; Cb = g.partes ? "partes" : g.tr || g.cx ? "traco" : zb ? "forma" + g.sel + zb.t + "/" + g.lado + "/" + g.vert : "faixa" + (g.F.length ? 1 : 0);
if (Cb === g.ctxPe && !xb) return; if (yb.contains(document.activeElement) && Cb === g.ctxPe && !xb) return; g.ctxPe = Cb;
if (g.partes || g.tr || g.cx) Db = (g.tr && !g.partes ? Ja("terminar", "check", "Terminar", "Termina o traço (Enter ou duplo clique)") + Ja("voltar", "voltar", "Voltar um ponto", "Tira o último ponto (Backspace)") : "") + Ja("desistir", "fechar", "Desistir", "Larga este desenho (Esc)");
else if (zb) {
Ab = i().medidas(zb); Db = Ia("esq", "Da esquerda", Ab.esq - Eb[0]) + Ia("base", g.fr.plano ? "De baixo" : "Do piso", Ab.base - Eb[1]) + (zb.t === "c" ? Ia("raio", "Raio", zb.r) : Ia("larg", "Largura", Ab.larg) + Ia("alt", "Altura", Ab.alt)) + "<i>m</i>";
if (g.vert != null) Db += Ja("tirar-ponto", "lixeira", "Tirar ponto", "Tira este ponto do contorno (Delete)");
else if (g.lado != null && (zb.t === "r" || zb.t === "p")) { Bb = zb.t === "r" ? "L" : zb.v[g.lado].l; Db += '<span class="dl-seg" role="group" aria-label="Este lado">' + ["L", "A", "S"].map(function (Fb) { return '<button type="button" data-lado="' + Fb + '" aria-pressed="' + (Fb === Bb ? "true" : "false") + '">' + y[Fb] + "</button>"; }).join("") + "</span>" + Ja("mais-ponto", "mais", "Ponto", "Põe um ponto no meio deste lado"); }
Db += '<span class="dl-dir">' + Ja("duplicar", "copiar", "Duplicar", "Faz uma cópia ao lado (Ctrl+D)") + Ja("espelhar", "espelhar", "Espelhar", "Faz uma cópia do outro lado do meio " + u().da) + Ja("excluir", "lixeira", "Excluir", "Tira esta forma (Delete)") + "</span>";
} else Db = (g.fr.plano ? "" : Ia("de", "Revestimento de", g.de, "base") + Ia("ate", "até", g.ate, "topo") + "<i>m</i>") + (g.F.length || g.de != null || g.ate != null ? '<span class="dl-dir">' + Ja("limpar", "restaurar", u().toda, "Tira todo o desenho e a altura: o revestimento volta a cobrir " + (g.fr.comodo ? "o piso inteiro" : "a parede inteira")) + "</span>" : "");
if (!zb && !(g.partes || g.tr || g.cx) && $a().length) {
Bb = $a(); Ab = Bb.every(function (Fb) { return Fb.material === Bb[0].material; }) ? Bb[0].material : "outras texturas"; Bb = '<span class="dl-ordem"><label title="Vale onde as duas se encontram">Sobre ' + l(Ab) + '</label><span class="dl-seg" role="group" aria-label="Sobre ' + l(Ab) + '">' + [["1", "Na frente"], ["0", "Atrás"]].map(function (Fb) { return '<button type="button" data-topo="' + Fb[0] + '" aria-pressed="' + ((Fb[0] === "1") === !!g.topo ? "true" : "false") + '">' + Fb[1] + "</button>"; }).join("") + "</span></span>";
Db = Db.indexOf('<span class="dl-dir">') < 0 ? Db + Bb : Db.replace('<span class="dl-dir">', Bb + '<span class="dl-dir">');
}
yb.innerHTML = Db;
}
function La(xb) { var yb = g.no.campos.querySelector('[data-dlc="' + xb + '"]'); if (yb) { yb.focus(); yb.select(); } }
function Ma(xb) {
var yb = xb.target, zb = yb && yb.getAttribute ? yb.getAttribute("data-dlc") : null, Ab, Bb, Cb, Db, Eb = g.fr.caixa; if (!zb) return; Ab = yb.value.trim(); Bb = Ab ? z(Ab) : null;
if (Ab && (!Bb || Bb.length > 1)) { Ga("Não entendi a medida. Escreva em metros (1,10) ou em centímetros (110 cm)."); Ka(true); return; } Bb = Bb ? Bb[0] : null;
if (zb === "de" || zb === "ate") {
if (Bb != null && ((zb === "de" && Bb < 0.005) || (zb === "ate" && Bb > Eb[3] - 0.005))) Bb = null; var Fb = zb === "de" ? Bb : g.de, Gb = zb === "ate" ? Bb : g.ate;
if (Fb != null && Gb != null && Gb - Fb < 0.01) { Ga("O “até” precisa ficar acima do “de”."); Ka(true); return; } R(); g.de = Fb; g.ate = Gb; sa(); return;
}
Cb = g.F[g.sel]; if (!Cb || Bb == null) { Ka(true); return; } Db = i().ajustar(Cb, zb, zb === "esq" ? Bb + Eb[0] : zb === "base" ? Bb + Eb[1] : Bb);
if (!Db) { Ga("Medida pequena demais: use pelo menos 1 cm."); Ka(true); return; } R(); g.F[g.sel] = Db; sa();
}
function Na(xb) { var yb = g.no.palco.getBoundingClientRect(); return [xb.clientX - yb.left, xb.clientY - yb.top]; }
function Oa(xb) { var yb = Na(xb); return [(yb[0] - g.v.x) / g.v.k, (g.v.y - yb[1]) / g.v.k]; }
function Pa(xb, yb, zb) {
var Ab = g.tr, Bb, Cb; g.quad = !!yb.shiftKey; if (yb.ctrlKey || yb.metaKey) return { p: [n(xb[0]), n(xb[1])], guias: [], rot: "" };
if (yb.shiftKey && Ab && !Ab.fim) { Cb = i().esquadro(Ab.v[Ab.v.length - 1].p, xb); var Db = A(g.v.k), Eb = g.fr.caixa; return { p: [n(Math.abs(Cb[0] - xb[0]) < 1e-9 ? Math.round((Cb[0] - Eb[0]) / Db) * Db + Eb[0] : Cb[0]), n(Math.abs(Cb[1] - xb[1]) < 1e-9 ? Math.round((Cb[1] - Eb[1]) / Db) * Db + Eb[1] : Cb[1])], guias: [], rot: "no esquadro" }; }
if (!g.alvos || g.alvos.fora !== zb) { g.alvos = B(g.fr, g.F, zb, g.de, g.ate); g.alvos.fora = zb; }
Bb = { pontos: g.alvos.pontos, us: g.alvos.us, ys: g.alvos.ys, u0: g.alvos.u0, y0: g.alvos.y0, passo: A(g.v.k) };
if (Ab) { Bb.pontos = [[Ab.v[0].p[0], Ab.v[0].p[1], Ab.v.length > 2 ? "fechar aqui" : "começo"]].concat(Bb.pontos); Bb.us = Ab.v.map(function (Jb) { return [Jb.p[0], "em pé"]; }).concat(Bb.us); Bb.ys = Ab.v.map(function (Jb) { return [Jb.p[1], "em nível"]; }).concat(Bb.ys); }
Cb = g.cx ? g.cx.a : (Ab ? Ab.v[Ab.v.length - 1].p : null); if (Cb) { Bb.u0 = Cb[0]; Bb.y0 = Cb[1]; }
if (g.cx && g.fer === "circ") {
Bb.passo = 0; var Fb = i().encaixar(xb, Bb, c / g.v.k), Gb = p(Cb, xb), Hb = A(g.v.k), Ib = Math.max(Hb, Math.round(Gb / Hb) * Hb);
return Fb.ponto || Fb.guias.length || Gb < 1e-6 ? Fb : { p: [n(Cb[0] + (xb[0] - Cb[0]) / Gb * Ib), n(Cb[1] + (xb[1] - Cb[1]) / Gb * Ib)], guias: [], rot: "" };
}
return i().encaixar(xb, Bb, c / g.v.k);
}
function Qa(xb, yb) { g.bruto = Oa(xb); var zb = Pa(g.bruto, xb, yb); g.p = zb.p; g.guias = zb.guias; g.rot = zb.rot; }
function Ra() { g.guias = []; g.rot = ""; }
function Sa(xb, yb) {
var zb = i(), Ab = c / g.v.k, Bb = g.sel != null ? g.F[g.sel] : null, Cb = Ab * 1.2, Db = null, Eb = yb && yb.closest ? yb.closest("[data-faixa]") : null;
if (Bb) zb.alcas(Bb).forEach(function (Fb) { var Gb = p(xb, Fb.p); if (Gb < Cb || (Gb < Ab * 1.2 && Fb.tipo === "vertice" && Db && Db.a.tipo === "lado")) { Cb = Gb; Db = { t: "alca", a: Fb }; } }); if (Db) return Db;
if (Eb) return { t: "faixa", k: Eb.getAttribute("data-faixa") };
Eb = zb.sob(g.F, xb, Ab); if (Eb) return { t: "forma", i: Eb.f, lado: Eb.lado };
if (xb[0] > g.fr.caixa[0] && xb[0] < g.fr.caixa[2]) { if (g.ate != null && Math.abs(xb[1] - g.ate) < Ab * 0.7) return { t: "faixa", k: "ate" }; if (g.de != null && Math.abs(xb[1] - g.de) < Ab * 0.7) return { t: "faixa", k: "de" }; }
return null;
}
function Ta(xb) {
if (!g || !g.v || (xb.target.closest && xb.target.closest(".dl-modo,.dl-prontas"))) return; g.no.prontas.hidden = true; ha(); g.toques[xb.pointerId] = [xb.clientX, xb.clientY];
var yb = Object.keys(g.toques).length, zb, Ab, Bb = i(); if (yb > 1) { if (g.tr && !g.partes && Date.now() - g.marcou < 500) hb(); g.arr = { t: "pinca" }; g.cx = null; Wa(true); return; }
try { g.no.palco.setPointerCapture(xb.pointerId); } catch (Db) { }
if (xb.button === 1) { xb.preventDefault(); g.arr = { t: "vista", x: xb.clientX, y: xb.clientY, v: g.v }; return; } if (xb.button === 2) { if (g.tr && !g.partes) gb(); return; } if (xb.button) return;
zb = xb.target.closest ? xb.target.closest("[data-campo]") : null; if (zb) { var Cb = zb.getAttribute("data-campo"); xb.preventDefault(); if (Cb === "de" || Cb === "ate") { g.sel = g.lado = g.vert = null; Ka(true); } La(Cb); return; }
g.bruto = Oa(xb); if (g.partes) { fb(g.bruto); return; }
if (g.fer !== "sel") {
Qa(xb); if (g.fer === "alt") cb(g.p[1]); else if (x[g.fer]) { g.marcou = Date.now(); db(g.p); } else if (g.cx) bb(g.p); else { g.sel = g.lado = g.vert = null; g.cx = { a: g.p, x: xb.clientX, y: xb.clientY }; g.vivo = true; }
va(); Ka(); qa(); return;
}
Ab = Sa(g.bruto, xb.target); g.arr = { t: "vista", x: xb.clientX, y: xb.clientY, v: g.v, nada: true };
if (Ab && Ab.t === "alca") g.arr = { t: "alca", id: Ab.a.id, tipo: Ab.a.tipo, x: xb.clientX, y: xb.clientY, f: g.F[g.sel] };
else if (Ab && Ab.t === "faixa") g.arr = { t: "faixa", k: Ab.k, x: xb.clientX, y: xb.clientY };
else if (Ab) { g.arr = { t: "forma", i: Ab.i, lado: Ab.lado, ja: g.sel === Ab.i, x: xb.clientX, y: xb.clientY, p: g.bruto, f: g.F[Ab.i], b: Bb.caixa(g.F[Ab.i]) }; g.sel = Ab.i; g.lado = g.vert = null; }
va(); Ka(); qa();
}
function Ua(xb) {
if (!g || !g.v) return; if (g.toques[xb.pointerId]) g.toques[xb.pointerId] = [xb.clientX, xb.clientY]; var yb = g.arr, zb = i(), Ab, Bb;
if (yb && yb.t === "pinca") { Wa(); return; }
if (yb && !yb.on && Math.abs(xb.clientX - yb.x) + Math.abs(xb.clientY - yb.y) < d) return;
if (yb && yb.t === "vista") { yb.on = true; g.v = { k: yb.v.k, x: yb.v.x + xb.clientX - yb.x, y: yb.v.y + xb.clientY - yb.y }; g.livre = true; qa(); return; }
if (yb) {
if (!yb.on) { yb.on = true; R(); g.vivo = true; }
if (yb.t === "faixa") { Qa(xb); Ab = m(g.p[1], 0, g.fr.caixa[3]); if (yb.k === "ate") g.ate = Ab > g.fr.caixa[3] - 0.005 ? null : Math.max(Ab, (g.de || 0) + 0.01); else g.de = Ab < 0.005 ? null : Math.min(Ab, (g.ate != null ? g.ate : g.fr.caixa[3]) - 0.01); g.guias = g.guias.filter(function (Fb) { return Fb.e === "y"; }); }
else if (yb.t === "alca") { Qa(xb, g.sel); Bb = zb.moverAlca(yb.f, yb.id, g.p); if (zb.existe(Bb)) g.F[g.sel] = Bb; g.vert = yb.tipo === "vertice" && Bb.t === "p" ? +yb.id.slice(1) : null; if (yb.tipo === "lado") g.guias = g.guias.filter(function (Fb) { return Fb.e === (/l[02]/.test(yb.id) ? "y" : "u"); }); }
else {
Ab = Oa(xb); Bb = [Ab[0] - yb.p[0], Ab[1] - yb.p[1]]; if (xb.shiftKey) { if (Math.abs(Bb[0]) > Math.abs(Bb[1])) Bb[1] = 0; else Bb[0] = 0; }
var Cb = [yb.b[0] + Bb[0], yb.b[1] + Bb[1], yb.b[2] + Bb[0], yb.b[3] + Bb[1]], Db = xb.ctrlKey ? { dx: 0, dy: 0, guias: [] } : C(Cb, B(g.fr, g.F, yb.i, g.de, g.ate), c / g.v.k, A(g.v.k));
g.F[yb.i] = zb.deslocar(yb.f, Bb[0] + (xb.shiftKey && !Bb[0] ? 0 : Db.dx), Bb[1] + (xb.shiftKey && !Bb[1] ? 0 : Db.dy)); g.p = Ab; g.guias = Db.guias; g.rot = Db.guias.map(function (Fb) { return Fb.rot; }).join(" · ");
}
Ka(true); qa(); return;
}
if (g.partes) { Ab = Oa(xb); g.sobre = zb.dentroDe(zb.contorno(g.partes[0]), Ab[0], Ab[1]) ? 0 : (zb.dentroDe(zb.contorno(g.partes[1]), Ab[0], Ab[1]) ? 1 : null); qa(); return; }
if (g.fer !== "sel") { Qa(xb); if (g.fer === "alt") { g.rot = g.guias.filter(function (Fb) { return Fb.e === "y"; }).map(function (Fb) { return Fb.rot; }).join(""); g.guias = []; } if (g.cx) g.vivo = true; qa(); return; }
Ab = Oa(xb); g.p = Ab; Ra(); Bb = Sa(Ab, xb.target); var Eb = !Bb ? "" : Bb.t === "faixa" ? "ns-resize" : Bb.t === "forma" ? "move" : Bb.a.tipo === "lado" ? (/l[02]/.test(Bb.a.id) ? "ns-resize" : "ew-resize") : "crosshair"; if (xb.target.closest && xb.target.closest("[data-campo]")) Eb = "text"; if (g.no.palco.style.cursor !== Eb) g.no.palco.style.cursor = Eb;
}
function Va(xb) {
if (!g) return; delete g.toques[xb.pointerId]; var yb = g.arr, zb = g.cx; g.arr = yb && yb.t === "pinca" && Object.keys(g.toques).length ? yb : null; try { g.no.palco.releasePointerCapture(xb.pointerId); } catch (Ab) { }
if (zb && !zb.solto) { zb.solto = true; if (xb.type === "pointerup" && Math.abs(xb.clientX - zb.x) + Math.abs(xb.clientY - zb.y) > 8) bb(g.p); return; }
if (!yb) return; Ra();
if (yb.on && yb.t !== "vista" && yb.t !== "pinca") { sa(); return; }
if (yb.t === "alca" && yb.tipo === "vertice" && yb.f.t === "p") { g.vert = +yb.id.slice(1); g.lado = null; }
else if (yb.t === "alca" && (yb.tipo === "lado" || yb.tipo === "arco")) { g.lado = +yb.id.slice(1); g.vert = null; }
else if (yb.t === "forma" && yb.ja) { g.lado = yb.lado; g.vert = null; } else if (yb.nada && !yb.on) { g.sel = g.lado = g.vert = null; }
va(); Ka(); qa();
}
function Wa(xb) {
var yb = Object.keys(g.toques), zb, Ab, Bb, Cb, Db; if (yb.length < 2) return; zb = g.toques[yb[0]]; Ab = g.toques[yb[1]]; Bb = g.no.palco.getBoundingClientRect(); Cb = [(zb[0] + Ab[0]) / 2 - Bb.left, (zb[1] + Ab[1]) / 2 - Bb.top]; Db = Math.max(10, p(zb, Ab));
if (xb || !g.pin) { g.pin = { m: Cb, d: Db }; return; } g.v = { k: g.v.k, x: g.v.x + Cb[0] - g.pin.m[0], y: g.v.y + Cb[1] - g.pin.m[1] }; ka(Db / g.pin.d, Cb[0], Cb[1]); g.pin = { m: Cb, d: Db };
}
function Xa(xb) { if (!g || !g.v || (xb.target.closest && xb.target.closest(".dl-prontas"))) return; xb.preventDefault(); xb.stopPropagation(); var yb = Na(xb); ka(Math.exp(-m(xb.deltaY * (xb.deltaMode ? 30 : 1), -240, 240) * 0.0016), yb[0], yb[1]); }
function Ya(xb) { if (!g || (xb.target.closest && xb.target.closest(".dl-modo,.dl-prontas"))) return; if (g.tr && !g.partes) gb(); }
function Za(xb) {
if (x[xb] && g.tr && !g.partes) { g.tr.fim = null; g.fer = xb; } else { g.tr = g.cx = g.partes = null; g.fer = xb; if (xb !== "sel") g.sel = g.lado = g.vert = null; }
g.dig = g.erro = ""; Ra(); g.no.palco.style.cursor = ""; sa();
}
function _a(xb, yb) {
var zb = i().problema(xb), Ab; if (zb) { Ga(zb); return false; } if (g.F.length >= i().MAX_FORMAS) { Ga("Chegou ao limite de " + i().MAX_FORMAS + " formas " + u().nesta + "."); return false; }
if (!yb) R(); Ab = E({ F: g.F, de: g.de, ate: g.ate }, xb, g.fr.caixa); g.F = Ab.F; g.de = Ab.de; g.ate = Ab.ate; if (!g.topo && !g.quis && g.F[0].s > 0) ab(true);
g.tr = g.cx = g.partes = null; g.dig = g.erro = ""; g.fer = "sel"; g.sel = g.F.length - 1; g.lado = g.vert = null; Ra(); sa(); return true;
}
function $a() { return g.fr.trechos.abaixo.concat(g.fr.trechos.acima).filter(function (xb) { return !xb.base; }); }
function ab(xb) { g.topo = xb; P(); ma(); }
function bb(xb) { var yb = I(g.fer, g.cx.a, xb, g.sinal, g.quad); if (!i().existe(yb)) return; _a(yb); }
function cb(xb) {
var yb = g.fr.caixa[3]; xb = m(n(xb), 0, yb); R();
if (g.sinal > 0) { g.ate = xb > yb - 0.005 || xb < 0.01 ? null : xb; if (g.de != null && g.ate != null && g.de >= g.ate) g.de = null; } else { g.de = xb < 0.005 || xb > yb - 0.01 ? null : xb; if (g.ate != null && g.de != null && g.ate <= g.de) g.ate = null; }
g.fer = "sel"; g.sel = null; g.dig = ""; sa();
}
function db(xb) {
var yb = i(), zb = x[g.fer], Ab = g.tr, Bb; g.erro = ""; g.sel = g.lado = g.vert = null; if (!Ab) { g.tr = { v: [{ p: xb, l: zb }], fim: null }; return; } Bb = Ab.v[Ab.v.length - 1];
if (zb === "A") {
if (!Ab.fim) { if (p(xb, Bb.p) > 0.01) Ab.fim = xb; return; }
if (!yb.arco3(Bb.p, xb, Ab.fim)) { Ga("Puxe o meio do arco para um dos lados: em cima da linha ele não tem curva."); return; }
Bb.l = "A"; Bb.m = xb; xb = Ab.fim; Ab.fim = null;
} else { if (p(xb, Bb.p) < 0.01) return; Bb.l = zb; delete Bb.m; }
if (p(xb, Ab.v[0].p) < 0.012 && (Ab.v.length > 2 || (Ab.v.length === 2 && Ab.v.some(function (Cb) { return Cb.l !== "L"; })))) { _a({ s: g.sinal, t: "p", v: Ab.v }); return; }
Ab.v.push({ p: xb, l: "L" }); if (Ab.v.length > 1) eb(0.004);
}
function eb(xb) { var yb = G(g.fr, g.tr.v, xb); if (!yb) return false; g.partes = yb; g.sobre = null; g.dig = ""; Ra(); va(); Ka(); qa(); return true; }
function fb(xb) {
var yb = i(), zb = yb.dentroDe(yb.contorno(g.partes[0]), xb[0], xb[1]) ? 0 : (yb.dentroDe(yb.contorno(g.partes[1]), xb[0], xb[1]) ? 1 : -1), Ab; if (zb < 0) return;
Ab = g.partes[g.sinal > 0 ? 1 - zb : zb]; Ab.s = -1; var Bb = g.sinal; if (_a(Ab)) { g.sel = null; g.sinal = Bb; sa(); }
}
function gb() {
var xb = g.tr; if (!xb) return; if (xb.fim) { Ga("Falta dar a curva do arco: mova o mouse e clique."); return; } if (xb.v.length < 2) { g.tr = null; sa(); return; }
if (eb(2 * c / g.v.k)) return;
if (xb.v.length < 3 && xb.v[0].l === "L") { Ga("Uma linha sozinha precisa ir de uma borda à outra " + u().da + ". Continue o traço até a borda, ou feche no primeiro ponto."); return; }
xb.v[xb.v.length - 1].l = xb.v.every(function (yb, zb) { return zb === xb.v.length - 1 || yb.l === "S"; }) ? "S" : "L"; _a({ s: g.sinal, t: "p", v: xb.v });
}
function hb() {
if (g.partes) { g.partes = null; g.tr.v.pop(); } else if (g.cx) g.cx = null; else if (g.tr) { if (g.tr.fim) g.tr.fim = null; else { g.tr.v.pop(); if (g.tr.v.length) { delete g.tr.v[g.tr.v.length - 1].m; g.tr.v[g.tr.v.length - 1].l = "L"; } else g.tr = null; } }
g.dig = ""; sa();
}
function ib() {
var xb = z(g.dig), yb = g.p || [0, 0], zb = g.cx, Ab = g.tr, Bb, Cb, Db; g.dig = ""; if (!xb) { Ga("Não entendi a medida. Escreva em metros: 1,10 ou 1,50 x 1,10."); return; }
if (g.fer === "alt") { cb(xb[0]); return; }
if (zb && g.fer === "circ") { bb([zb.a[0] + xb[0], zb.a[1]]); return; }
if (zb) {
if (xb.length < 2 && !zb.larg) { zb.larg = xb[0]; qa(); return; } Bb = zb.larg || xb[0]; Cb = zb.larg ? xb[0] : xb[1]; g.quad = false;
bb([zb.a[0] + (yb[0] < zb.a[0] ? -Bb : Bb), zb.a[1] + (yb[1] < zb.a[1] ? -Cb : Cb)]); return;
}
if (Ab) {
Bb = Ab.v[Ab.v.length - 1].p;
if (Ab.fim) { Cb = p(Bb, Ab.fim); Db = [-(Ab.fim[1] - Bb[1]) / Cb, (Ab.fim[0] - Bb[0]) / Cb]; Cb = (yb[0] - Bb[0]) * Db[0] + (yb[1] - Bb[1]) * Db[1] < 0 ? -xb[0] : xb[0]; db([(Bb[0] + Ab.fim[0]) / 2 + Db[0] * Cb, (Bb[1] + Ab.fim[1]) / 2 + Db[1] * Cb]); }
else { Cb = p(Bb, yb); if (Cb < 1e-6) { Ga("Aponte a direção com o mouse e digite o comprimento."); return; } db([n(Bb[0] + (yb[0] - Bb[0]) / Cb * xb[0]), n(Bb[1] + (yb[1] - Bb[1]) / Cb * xb[0])]); }
va(); Ka(); qa(); return;
}
Ga(x[g.fer] ? "Clique antes no primeiro ponto; depois digite o comprimento." : "Clique antes no primeiro ponto; depois digite a medida.");
}
function jb(xb, yb, zb) {
var Ab = i(), Bb = xb.t === "p" ? xb.v.length : 4, Cb = xb.t === "p" ? xb.v[yb].l : "L", Db, Eb; if (Cb === zb) return null; if (zb !== "S") return { f: Ab.trocarLado(xb, yb, zb) };
Db = Cb === "A" ? xb : Ab.trocarLado(xb, yb, "A"); Eb = Db.v[yb].m; Db = Ab.trocarLado(xb, yb, "S"); if (Db.v[(yb + Bb - 1) % Bb].l === "S" || Db.v[(yb + 1) % Bb].l === "S") return { f: Db }; return { f: Ab.inserirVertice(Db, yb, Eb), vert: yb + 1 };
}
function kb(xb) { g.sinal = xb; if (g.sel != null && g.F[g.sel].s !== xb) { R(); g.F[g.sel] = JSON.parse(JSON.stringify(g.F[g.sel])); g.F[g.sel].s = xb; } sa(); }
function lb() {
if (g.sel == null) return; var xb = g.F[g.sel], yb; if (g.vert != null) { yb = i().removerVertice(xb, g.vert); if (!yb) { Ga("Com três pontos não dá para tirar mais um: exclua a forma inteira."); return; } R(); g.F[g.sel] = yb; g.vert = null; sa(); return; }
R(); g.F.splice(g.sel, 1); g.sel = g.lado = g.vert = null; sa();
}
function mb(xb) {
if (g.sel == null) return; var yb = i(), zb = g.F[g.sel], Ab = g.fr.caixa, Bb = yb.caixa(zb), Cb; if (xb) Cb = yb.levar([zb], { ax: Ab[0] + Ab[2], bx: -1, ay: 0, by: 1 })[0]; else Cb = yb.deslocar(zb, Bb[2] + 0.2 + (Bb[2] - Bb[0]) <= Ab[2] ? Bb[2] - Bb[0] + 0.2 : 0.2, 0);
if (g.F.length >= yb.MAX_FORMAS) { Ga("Chegou ao limite de " + yb.MAX_FORMAS + " formas " + u().nesta + "."); return; } R(); g.F.push(Cb); g.sel = g.F.length - 1; g.lado = g.vert = null; sa();
}
function nb() { if (!g.copia) return; if (g.F.length >= i().MAX_FORMAS) { Ga("Chegou ao limite de " + i().MAX_FORMAS + " formas " + u().nesta + "."); return; } R(); g.copia = i().deslocar(g.copia, 0.1, 0.1); g.F.push(g.copia); g.sel = g.F.length - 1; g.lado = g.vert = null; sa(); }
function ob() { R(); g.F = []; g.de = g.ate = null; g.sel = g.lado = g.vert = null; sa(); }
function pb(xb) {
var yb = H(g.fr).filter(function (zb) { return zb.id === xb; })[0]; g.no.prontas.hidden = true; if (!yb) return; R(); g.tr = g.cx = g.partes = null;
if (yb.id === "toda") { g.F = []; g.de = g.ate = null; g.sel = null; g.fer = "sel"; sa(); return; } if (yb.ate != null) { g.F = []; g.sel = null; g.de = g.sinal < 0 ? yb.ate : null; g.ate = g.sinal < 0 ? null : yb.ate; g.fer = "sel"; sa(); return; }
yb.F.forEach(function (zb) { zb.s = g.sinal; _a(zb, true); });
}
function qb() {
var xb = g.no.prontas, yb = g.fr.caixa, zb = yb[2] - yb[0], Ab = yb[3] - yb[1], Bb = Math.min(78 / zb, 46 / Ab); if (!xb.hidden) { xb.hidden = true; return; }
function Cb(Db) {
var Eb = D(g.fr, Db.F || [], null, Db.ate != null ? Db.ate : null), Fb = !Eb.length || Eb[0].s < 0; function Gb(Hb) { return "M" + Hb.map(function (Ib) { return o((Ib[0] - yb[0]) * Bb) + " " + o((yb[3] - Ib[1]) * Bb); }).join("L") + "Z"; }
return '<svg width="' + o(zb * Bb) + '" height="' + o(Ab * Bb) + '" viewBox="0 0 ' + o(zb * Bb) + " " + o(Ab * Bb) + '"><path class="' + (Fb ? "dl-mi-on" : "dl-mi-off") + '" d="' + Gb(g.fr.poli) + '"/>' + Eb.map(function (Hb) { return '<path class="' + (Hb.s > 0 ? "dl-mi-on" : "dl-mi-off") + '" d="' + Gb(Hb.p) + '"/>'; }).join("") + g.fr.furos.map(function (Hb) { return '<path class="dl-mi-vao" d="' + Gb(Hb) + '"/>'; }).join("") + "</svg>";
}
xb.innerHTML = H(g.fr).map(function (Db) { return '<button type="button" data-pronta="' + Db.id + '">' + Cb(Db) + "<span>" + l(Db.rot) + "</span></button>"; }).join(""); xb.hidden = false;
}
function rb(xb) {
var yb = xb.target && xb.target.closest ? xb.target.closest("button") : null, zb, Ab, Bb, Cb; if (!yb || !g) return; zb = yb.getAttribute("data-dl"); if (zb !== "prontas") g.no.prontas.hidden = true;
if (yb.hasAttribute("data-fer")) { Za(yb.getAttribute("data-fer")); ha(); return; }
if (yb.hasAttribute("data-sinal")) { kb(+yb.getAttribute("data-sinal")); ha(); return; }
if (yb.hasAttribute("data-pronta")) { pb(yb.getAttribute("data-pronta")); ha(); return; }
if (yb.hasAttribute("data-topo")) { Cb = yb.getAttribute("data-topo") === "1"; if (Cb !== g.topo) { R(); g.quis = true; ab(Cb); sa(); } ha(); return; }
if (yb.hasAttribute("data-lado")) { Ab = jb(g.F[g.sel], g.lado, yb.getAttribute("data-lado")); if (Ab) { R(); g.F[g.sel] = Ab.f; if (Ab.vert != null) { g.vert = Ab.vert; g.lado = null; } sa(); } ha(); return; }
if (zb === "cancelar") { _(); return; } if (zb === "concluir") { Z(); return; } if (zb === "prontas") { qb(); return; }
if (zb === "desfazer") T(); else if (zb === "refazer") U(); else if (zb === "enquadrar") ja(); else if (zb === "terminar") gb(); else if (zb === "voltar") hb(); else if (zb === "desistir") { g.tr = g.cx = g.partes = null; g.dig = ""; sa(); }
else if (zb === "duplicar") mb(false); else if (zb === "espelhar") mb(true); else if (zb === "excluir") { g.vert = null; lb(); } else if (zb === "tirar-ponto") lb(); else if (zb === "limpar") ob();
else if (zb === "mais-ponto") { Bb = i().lados(g.F[g.sel]).filter(function (Db) { return Db.i === g.lado; })[0]; if (Bb) { Cb = Bb.pts.length > 2 ? Bb.pts[Math.floor(Bb.pts.length / 2)] : [(Bb.pts[0][0] + Bb.pts[1][0]) / 2, (Bb.pts[0][1] + Bb.pts[1][1]) / 2]; R(); g.F[g.sel] = i().inserirVertice(g.F[g.sel], g.lado, Cb); g.lado = null; sa(); } }
if (g) ha();
}
function sb() {
if (!g.no.prontas.hidden) g.no.prontas.hidden = true; else if (g.dig) g.dig = ""; else if (g.partes) { g.partes = null; } else if (g.cx || g.tr) { g.cx = g.tr = null; } else if (g.fer !== "sel") g.fer = "sel"; else if (g.vert != null || g.lado != null) g.vert = g.lado = null; else if (g.sel != null) g.sel = null; else Ga("Use Concluir para aplicar na parede, ou Cancelar para sair sem mudar.");
Ra(); sa();
}
function tb(xb, yb) { if (g.sel == null) return false; R(); g.F[g.sel] = i().deslocar(g.F[g.sel], xb, yb); sa(); return true; }
function ub(xb) {
if (!Q() || xb.isComposing || xb.defaultPrevented) return; var yb = xb.target, zb = xb.key, Ab = xb.ctrlKey || xb.metaKey, Bb, Cb, Db = true;
if (yb && (/^(INPUT|TEXTAREA|SELECT)$/.test(yb.tagName || "") || yb.isContentEditable || (yb.closest && yb.closest('[role="dialog"],[role="menu"],dialog,[aria-modal="true"],.modal-bg')))) return;
if (yb && yb.tagName === "BUTTON" && g.no.raiz.contains(yb) && (zb === "Enter" || zb === " " || zb === "Tab")) return;
if (Ab) {
if (/^z$/i.test(zb)) { if (xb.shiftKey) U(); else T(); } else if (/^y$/i.test(zb)) U(); else if (/^d$/i.test(zb)) mb(false); else if (/^c$/i.test(zb)) g.copia = g.sel != null ? g.F[g.sel] : g.copia; else if (/^v$/i.test(zb)) nb(); else if (!/^[xa]$/i.test(zb)) return;
} else if (xb.altKey || /^F\d/.test(zb) || zb === "Tab" || zb === "Shift") return;
else if (zb === "Escape") sb();
else if (zb === "Enter") { if (g.dig) ib(); else if (g.tr && !g.partes) gb(); else if (g.cx || g.partes) Ga(g.partes ? "Clique num dos dois lados." : "Clique no outro canto, ou digite a medida."); else { Z(); } }
else if (zb === "Backspace" && g.dig) g.dig = g.dig.slice(0, -1);
else if (zb === "Backspace" && (g.tr || g.cx)) hb();
else if (zb === "Delete" || zb === "Backspace") lb();
else if (zb === " ") kb((g.sel != null ? g.F[g.sel].s : g.sinal) > 0 ? -1 : 1);
else if (/^Arrow/.test(zb)) { Cb = xb.shiftKey ? 0.1 : 0.01; tb(zb === "ArrowLeft" ? -Cb : zb === "ArrowRight" ? Cb : 0, zb === "ArrowDown" ? -Cb : zb === "ArrowUp" ? Cb : 0); }
else if (/^[0-9.,]$/.test(zb) || (g.dig && /^[xX*cm ]$/.test(zb))) { if (g.fer !== "sel") g.dig += zb; }
else if (zb.length === 1) {
Bb = zb.toUpperCase(); Cb = w().filter(function (Eb) { return Eb[2] === Bb; })[0];
if (Cb) Za(Cb[0]); else if (Bb === "P") qb(); else if (Bb === "F") ja(); else if (Bb === "+") kb(1); else if (Bb === "-") kb(-1);
} else Db = false;
if (Db) { xb.preventDefault(); xb.stopPropagation(); if (xb.stopImmediatePropagation) xb.stopImmediatePropagation(); if (g) qa(); }
}
if (a.addEventListener && a.document) {
a.addEventListener("keydown", ub, true);
["beforeunload", "pagehide"].forEach(function (xb) { a.addEventListener(xb, function () { try { if (g && !g.fim && !g.tr && !g.cx) Y(); } catch (yb) { } }, true); });
}
function vb(xb) {
if (!g || xb !== g.id) return null; var yb = g.fr.caixa;
return { daVista: true, semEditarTipo: true, titulo: g.nome, icone: "editar", secoes: [
{ nome: "Revestimento", params: [{ id: "dl-mat", rotulo: "Material", leitura: true, valor: g.d.material }, { id: "dl-face", rotulo: "Face", leitura: true, valor: g.no.tit.querySelector("span:not(.rvt-esf)").textContent }, { id: "dl-area", rotulo: "Área com revestimento", leitura: true, valor: r(g.area) + " m²" }, { id: "dl-total", rotulo: "Área " + u().da, leitura: true, valor: r(g.total) + " m²" }] },
{ nome: "Desenho", params: [{ id: "dl-formas", rotulo: "Formas", leitura: true, valor: String(g.F.length) }, { id: "dl-med", rotulo: u().nome, leitura: true, valor: q(yb[2] - yb[0]) + " x " + q(yb[3] - yb[1]) + " m" }, { id: "dl-ok", rotulo: "Aplicar " + u().na, tipo: "botao", rotuloBotao: "Concluir", fn: function () { Z(); } }] }
], onMudar: function () { return vb(xb); } };
}
var wb = {
abrir: V, montar: ga, desmontar: aa, concluir: Z, cancelar: _, encerrar: ba,
guardar: function () { return g && !g.tr && !g.cx ? Y() : true; }, soltar: function () { if (g) g.fim = true; }, modeloMudou: da, props: vb, ativa: Q, desfazer: T, refazer: U, ID: b,
estado: function () { return g ? { ref: g.ref, fer: g.fer, sinal: g.sinal, F: JSON.parse(JSON.stringify(g.F)), de: g.de, ate: g.ate, sel: g.sel, lado: g.lado, vert: g.vert, traco: g.tr ? g.tr.v.length : 0, pontos: g.tr ? g.tr.v.map(function (xb) { return xb.p.slice(); }) : [], partes: !!g.partes, dig: g.dig, area: g.area, total: g.total, fotos: ["cheia", "baixo", "cima"].filter(function (xb) { return !!g.foto[xb]; }), corte: !!g.corte, pendente: M(), topo: g.topo, hist: g.hist.length, erro: g.erro || "" } : null; },
naJanela: function (xb, yb) { if (!g || !g.v) return null; var zb = g.no.palco.getBoundingClientRect(); return { x: zb.left + J(xb), y: zb.top + K(yb) }; },
_p: { lerMedida: z, passoDe: A, alvosDe: B, encaixarCaixa: C, recorte: D, somar: E, naBorda: F, partir: G, virarLado: jb, prontas: H, daCaixa: I, FER: v }
};
if (typeof module !== "undefined" && module.exports) module.exports = wb;
a.BimDelimitaUI = wb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
