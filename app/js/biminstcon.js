/*RA:89f5761eff336a625860b6ba0bd084a1:5f23c6cf23b60eed9a3384638be58985*/
(function (a) {
"use strict";
function b() { return a.BimInst || (typeof require === "function" ? (function () { try { return require("./biminst.js"); } catch (v) { return null; } })() : null); }
function c() { return a.BIM || null; }
function d(v) { return Array.isArray(v) ? v : []; }
function e(v) { return Math.round(v * 10000) / 10000; }
function f(v, w) { var x = Number(v); return isFinite(x) ? x : w; }
function g(v, w) { return Math.sqrt(Math.pow(v.x - w.x, 2) + Math.pow(v.y - w.y, 2) + Math.pow(v.z - w.z, 2)); }
function h(v) { var w = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z) || 1; return { x: v.x / w, y: v.y / w, z: v.z / w }; }
var i = { "hid-caixa-sifonada": 1, "hid-ralo": 1, "hid-ralo-linear": 1, "hid-caixa-gordura": 1, "hid-caixa-inspecao": 1, "hid-caixa-areia": 1,
"hid-tg-girafacil": 1, "hid-tg-ralo-conico": 1, "hid-tg-ralo-cilindrico": 1, "hid-tg-ralo-quadrado": 1, "hid-tg-ralo-articulado": 1 };
function j(v) { var w = a.HidFamBocas; return !!((w && w.FAMILIAS ? w.FAMILIAS : i)[v]); }
var k = 0.03;
function l(v, w, x) {
var y = b(); if (!y || !v) return [];
var z = String(x || "").replace(/^edit:/, ""), A = (y.redeTela || y.rede)(v, w), B = [];
var C = (v.instalacoes || {}).trechos || [], D = (v.instalacoes || {}).pecas || [];
var E = {}; A.conectoresLivres.forEach(function (X) { E[X.id] = 1; });
var F = {}; A.ligacoes.forEach(function (X) { F[X.alvo] = 1; });
var G = d(v.familias).filter(function (X) { return String(X.id) === z; })[0];
if (G) {
y.conectoresDoEstado(v, w).filter(function (X) { return String(X.famInst) === z; }).forEach(function (X) {
var Y = String(X.id).split(":").pop(), Z = y.SISTEMAS[X.sistema] && y.SISTEMAS[X.sistema].gravidade;
var _ = X.papel ? (/^(entrada|succao)$/.test(X.papel) ? "entrada" : "saida") : (/entrada|alim|succao/.test(Y) ? "entrada" : (/saida|recalque/.test(Y) ? "saida" : (Z ? "saida" : "entrada")));
var $ = X.parede ? { x: -X.parede.x, y: 0, z: -X.parede.z } : (Z && X.dirTubo && Math.abs(X.dirTubo.y) < 0.5 && X.cabe === 1 && X.pecaCabe === 1 && j(G.famId) ? { x: X.dirTubo.x, y: 0, z: X.dirTubo.z } : (Z && X.y <= G.y + 0.02 ? { x: 0, y: -1, z: 0 } : { x: 0, y: 0, z: 1 }));
B.push({ tipo: "conector", x: X.x, y: X.y, z: X.z, dir: $, sistema: X.sistema, dn: X.dn, fluxo: _, livre: !!E[X.id] || (!!X.opcional && !F[X.id]), nome: X.nome, famInst: X.famInst, parede: X.parede || null });
});
return B;
}
var H = D.filter(function (X) { return X.id === z; })[0];
var I = a.HidSelecao, J = H && I && I.bocasPeca ? I.bocasPeca(v, H) : [];
if (J.length) return J;
if (H && H.hub) {
var K = y.PECAS[H.peca] || {}, L = H.hub.r || K.r || 0.05, M = K.h || 0.12, N = [];
C.forEach(function (X) {
[["p1", "p2"], ["p2", "p1"]].forEach(function (Y) {
var Z = X[Y[0]], _ = X[Y[1]], $ = Z.x - H.x, aa = Z.z - H.z;
if (!(Math.sqrt($ * $ + aa * aa) <= L + 0.01 && Z.y <= H.hub.yTop + 0.01 && Z.y >= H.hub.yBot - 0.01)) return;
var ba = _.x - Z.x, ca = _.z - Z.z;
if (Math.sqrt(ba * ba + ca * ca) < 0.01) C.forEach(function (da) { if (da === X || Math.sqrt(ba * ba + ca * ca) >= 0.01) return; [["p1", "p2"], ["p2", "p1"]].forEach(function (ea) { if (g(da[ea[0]], _) <= 0.02) { ba = da[ea[1]].x - _.x; ca = da[ea[1]].z - _.z; } }); });
if (Math.sqrt(ba * ba + ca * ca) >= 0.01) N.push({ dir: h({ x: ba, y: 0, z: ca }), sai: Y[0] === "p1" });
});
});
var O = N.filter(function (X) { return X.sai; })[0], P = O ? O.dir : { x: 1, y: 0, z: 0 };
var Q = [P, { x: -P.z, y: 0, z: P.x }, { x: -P.x, y: 0, z: -P.z }, { x: P.z, y: 0, z: -P.x }];
var R = e(H.y - Math.min(0.06, M * 0.35)), S = e(H.y - Math.max(0.06, M - 0.05));
Q.forEach(function (X, Y) {
var Z = N.some(function (_) { return _.dir.x * X.x + _.dir.z * X.z > 0.7; });
B.push({ tipo: "peca", id: H.id, x: e(H.x + X.x * L), y: Y === 0 ? S : R, z: e(H.z + X.z * L), dir: X, sistema: H.sistema, dn: 0, fluxo: Y === 0 ? "saida" : "entrada", livre: !Z, nome: (Y === 0 ? "Saída" : "Entrada") + " da " + (K.nome || "peça").toLowerCase() });
});
return B;
}
var T = C.filter(function (X) { return X.id === z; })[0];
if (T) {
var U = A.pontasLivres.filter(function (X) { return X.trecho === T.id; }), V = y.SISTEMAS[T.sistema] && y.SISTEMAS[T.sistema].gravidade;
[["p1", "p2"], ["p2", "p1"]].forEach(function (X) {
var Y = T[X[0]], Z = T[X[1]], _ = U.some(function ($) { return g($, Y) <= 0.02; });
B.push({ tipo: "ponta", trecho: T.id, x: Y.x, y: Y.y, z: Y.z, dir: h({ x: Y.x - Z.x, y: Y.y - Z.y, z: Y.z - Z.z }), sistema: T.sistema, dn: T.dn, fluxo: V ? (X[0] === "p1" ? "entrada" : "saida") : "", livre: _, nome: "Ponta " + (X[0] === "p1" ? "inicial" : "final") + " de " + T.id });
});
return B;
}
var W = A.conexoes.filter(function (X) { return X.id === z; })[0];
if (W) B.push({ tipo: "no", x: W.x, y: W.y, z: W.z, dir: { x: 0, y: 1, z: 0 }, sistema: W.sistema, dn: W.dn, fluxo: "", livre: false, nome: W.nome });
return B;
}
function m(v, w) {
if (!v) return null;
if (v.tipo === "planta") return v.p6 === "forro" || v.p6base === "forro" ? { x: -w.x, y: w.z } : { x: w.x, y: w.z };
if (v.corte) v = v.corte;
var x = +v.ax, y = +v.az, z = (+v.bx) - x, A = (+v.bz) - y, B = Math.sqrt(z * z + A * A); if (!(B > 0.05)) return null;
var C = A / B, D = -z / B; if (v.inv) { C = -C; D = -D; }
return { x: (w.x - x) * (-D) + (w.z - y) * C, y: -w.y };
}
function n(v, w) {
if (!v || v.tipo === "planta") return null;
if (v.corte) v = v.corte;
var x = +v.ax, y = +v.az, z = (+v.bx) - x, A = (+v.bz) - y, B = Math.sqrt(z * z + A * A); if (!(B > 0.05)) return null;
var C = A / B, D = -z / B; if (v.inv) { C = -C; D = -D; }
return { x: e(x + w.x * (-D)), y: e(-w.y), z: e(y + w.x * C) };
}
function o(v) {
if (!v || v.tipo === "planta") return null;
var w = v.corte || v, x = +w.ax, y = +w.az, z = (+w.bx) - x, A = (+w.bz) - y, B = Math.sqrt(z * z + A * A); if (!(B > 0.05)) return null;
var C = A / B, D = -z / B; if (w.inv) { C = -C; D = -D; }
return { ax: x, az: y, nx: C, nz: D, prof: +w.prof > 0 ? +w.prof : null };
}
function p(v, w) { var x = o(v); return x && w ? e((w.x - x.ax) * x.nx + (w.z - x.az) * x.nz) : null; }
function q(v, w, x) { var y = n(v, w), z = o(v); if (!y || !z) return null; x = +x || 0; return { x: e(y.x + z.nx * x), y: y.y, z: e(y.z + z.nz * x) }; }
function r(v, w, x) { var y = o(v); if (!y) return true; x = +x || 0; return w >= x - 1e-6 && (y.prof == null || w <= y.prof - x + 1e-6); }
function s(v, w, x, y, z) {
z = z || {};
var A = b(), B = o(x); if (!A || !B || !y) return null;
var C = f(z.tol, 0.1), D = z.sistema || null, E = z.sistemas || null, F = (v && v.instalacoes) || { trechos: [], pecas: [] }, G = null;
function H(M) { return D ? M !== D : !!(E && E.indexOf(M) < 0); }
function I(M) { return (M.x - B.ax) * B.nx + (M.z - B.az) * B.nz; }
function J(M) { return M >= -0.02 && (B.prof == null || M <= B.prof + 0.02); }
function K(M) { var N = m(x, M); return N ? Math.sqrt((N.x - y.x) * (N.x - y.x) + (N.y - y.y) * (N.y - y.y)) : Infinity; }
function L(M, N, O, P, Q, R, S) {
var T = I(N); if (!J(T) || O > C + (R || 0)) return;
var U = O + P * 0.2 * C + (z.prefere && S !== z.prefere ? 0.2 * C : 0);
if (!G || U < G.nota - 1e-9 || (Math.abs(U - G.nota) <= 1e-9 && T < G.t)) G = { alvo: M, P: { x: e(N.x), y: e(N.y), z: e(N.z) }, t: e(T), rotulo: Q, d: O, nota: U, sistema: S };
}
A.conectoresDoEstado(v, w).forEach(function (M) {
if (H(M.sistema)) return;
L({ tipo: "aparelho", x: M.x, y: M.y, z: M.z, dn: M.dn, nome: M.nome, famInst: M.famInst, parede: M.parede || null }, M, K(M), 0, "ponto " + (M.nome || "do aparelho"), 0, M.sistema);
});
d(F.trechos).forEach(function (M) {
if (H(M.sistema)) return;
[M.p1, M.p2].forEach(function (V) { L({ tipo: "ponta", x: V.x, y: V.y, z: V.z, dn: M.dn, trecho: M.id }, V, K(V), 1, "ponta do tubo " + M.id, 0, M.sistema); });
var N = m(x, M.p1), O = m(x, M.p2); if (!N || !O) return;
var P = O.x - N.x, Q = O.y - N.y, R = P * P + Q * Q; if (!(R > 0.03 * 0.03)) return;
var S = ((y.x - N.x) * P + (y.y - N.y) * Q) / R; if (S <= 0.02 || S >= 0.98) return;
var T = { x: M.p1.x + (M.p2.x - M.p1.x) * S, y: M.p1.y + (M.p2.y - M.p1.y) * S, z: M.p1.z + (M.p2.z - M.p1.z) * S };
var U = Math.abs(M.p1.x - M.p2.x) < 1e-6 && Math.abs(M.p1.z - M.p2.z) < 1e-6;
L(U ? { tipo: "vertical", x: M.p1.x, y: e(T.y), z: M.p1.z, dn: M.dn, trecho: M.id } : { tipo: "meio", x: e(T.x), y: e(T.y), z: e(T.z), dn: M.dn, trecho: M.id }, T, K(T), 3, "eixo do tubo " + M.id, 0, M.sistema);
});
d(F.pecas).forEach(function (M) {
if (H(M.sistema)) return;
L({ tipo: "peca", x: M.x, y: M.y, z: M.z, peca: M.peca, id: M.id, hub: M.hub || null }, M, K(M), 2, (A.PECAS && A.PECAS[M.peca] ? A.PECAS[M.peca].nome.toLowerCase() : "peça") + " " + M.id, M.hub ? M.hub.r || 0 : 0, M.sistema);
});
if (G) delete G.nota;
return G;
}
function t(v, w, x, y, z) { return s(v, w, x, y, { sistema: z, tol: 1e9 }); }
var u = {
VERSAO: 1, ehCaixaRalo: j, pontos: l, noDesenho: m, doDesenho: n,
quadro: o, profundidade: p, noPlano: q, naFaixa: r, pickCorte: s, maisPerto: t,
_uid: null, _marcas: [], _laco: null, _el: null,
aoSelecionar: function (v) {
var w = d(v).length === 1 ? v[0] : null, x = a.BimInstUI;
if (x && x._previaHidro && !x._previaHidro()) w = null;
this._uid = w && /^edit:/.test(w) ? w : null;
this.atualizar();
},
atualizar: function () {
var v = c(), w = v && v.editarEstado ? v.editarEstado() : null;
this._marcas = this._uid && w && w.estado ? l(w.estado, function (C, D, E) { return v.familiaAvaliar(C, D, E); }, this._uid) : [];
var x = this._uid ? this._uid.slice(5) : null, y = x && w && w.estado && w.estado.instalacoes ? (w.estado.instalacoes.trechos || []).filter(function (C) { return C.id === x; })[0] : null;
if (this._uid && w && w.estado && a.HidSelecaoUI && a.HidSelecaoUI.alcas) { try { this._marcas = this._marcas.concat(a.HidSelecaoUI.alcas(w.estado, this._uid)); } catch (C) {} }
if (y && a.BimInstArr) this._marcas.push({ alca: "mover", x: (y.p1.x + y.p2.x) / 2, y: (y.p1.y + y.p2.y) / 2, z: (y.p1.z + y.p2.z) / 2, sistema: y.sistema, nome: "Arrastar o tubo (a rede acompanha)", livre: false });
if (this._uid && this._marcas.length && a.HidLoucaPresa && a.HidLoucaPresa.presa(this._uid)) { var z = this._marcas.reduce(function (C, D) { return D.y > C.y ? D : C; }); this._marcas.push({ solta: true, x: z.x, y: z.y, z: z.z, nome: "A peça está presa: o clique pega só os pontos de ligação. Soltar para mover, girar ou apagar" }); }
this.desenhar();
var A = this;
if (this._marcas.length && !this._laco && typeof requestAnimationFrame === "function") {
var B = function () { if (!A._marcas.length) { A._laco = null; return; } A.posicionar(); A._laco = requestAnimationFrame(B); };
this._laco = requestAnimationFrame(B);
}
},
_projetor: function () {
if (typeof document === "undefined") return null;
var v = document.querySelector('.bim-tela[data-ativa="1"]'), w = v ? v.getAttribute("data-vista") : "3d", x = c(), y = a.Bim2D;
if (w && w !== "3d" && y && y._cache && y._cache[w]) {
var z = y._cache[w], A = z.svg || (z.el && z.el.querySelector ? z.el.querySelector("svg") : null), B = y.def ? y.def(w) : null;
if (!A || !A.getScreenCTM || !B) return null;
var C = A.getScreenCTM(); if (!C) return null;
return function (D) { var E = m(B, D); if (!E) return null; var F = A.createSVGPoint(); F.x = E.x; F.y = E.y; var G = F.matrixTransform(C); return { x: G.x, y: G.y }; };
}
return x && x.telaDe ? function (D) { var E = x.telaDe(D.x, D.y, D.z); return E && !E.atras ? E : null; } : null;
},
desenhar: function () {
if (typeof document === "undefined") return;
if (!this._el) { this._el = document.createElement("div"); this._el.className = "bim-inst-con"; this._el.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;z-index:40;pointer-events:none"; document.body.appendChild(this._el); }
var v = this, w = b();
this._el.innerHTML = ""; this._sigPos = null;
this._marcas.forEach(function (x, y) {
var z = w && w.SISTEMAS[x.sistema] ? w.SISTEMAS[x.sistema].cor : "#2d6a9c", A = document.createElement(x.livre || x.alca ? "button" : "span");
if (x.solta) {
A = document.createElement("button"); A.type = "button"; A.setAttribute("data-inst-con", String(y)); A.setAttribute("data-louca-soltar", "1"); A.title = x.nome; A.textContent = "Peça presa: clique aqui para liberar";
A.style.cssText = "position:absolute;pointer-events:auto;margin:-32px 0 0 14px;height:22px;width:max-content;border-radius:4px;border:1px solid #1a6cb5;background:#1a6cb5;color:#fff;font:600 12px/18px sans-serif;padding:0 8px;white-space:nowrap;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.25)";
A.onmousedown = function (E) { E.preventDefault(); E.stopPropagation(); };
A.onclick = function (E) { E.preventDefault(); E.stopPropagation(); var F = v._uid, G = a.BimPecaPresa; if (G) G.liberar("louca", [F], { x: E.clientX, y: E.clientY }); else a.HidLoucaPresa.soltar(F); };
v._el.appendChild(A); return;
}
if (x.lado) {
A = document.createElement("span"); A.setAttribute("data-inst-con", String(y)); A.style.cssText = "position:absolute;display:flex;flex-flow:row nowrap;align-items:center;gap:3px;margin:-9px 0 0 -9px;height:18px;width:max-content;pointer-events:none";
var B = document.createElement("button"), C = x.lado === "mais" ? "#1e7a45" : (x.lado === "menos" ? "#b3261e" : "#8a8f98");
B.type = "button"; B.setAttribute("data-inst-acao", x.alca); B.setAttribute("data-lado", x.lado); B.title = x.nome; B.setAttribute("aria-label", x.nome); B.textContent = x.icone;
B.style.cssText = "pointer-events:auto;flex:none;width:18px;height:18px;border-radius:50%;border:1px solid " + C + ";background:" + (x.lado === "mais" ? C : "#fff") + ";color:" + (x.lado === "mais" ? "#fff" : C) + ";font:700 13px/15px sans-serif;padding:0;cursor:" + (x.lado === "nao" ? "help" : "pointer") + ";box-shadow:0 1px 2px rgba(0,0,0,.3)";
B.onmousedown = function (E) { E.preventDefault(); E.stopPropagation(); };
B.onclick = function (E) { E.preventDefault(); E.stopPropagation(); var F = a.HidSelecaoUI; if (F) F.acao(x.alca, v._uid, E); };
A.appendChild(B);
if (x.lado === "menos" && d(x.dns).length > 1) {
var D = document.createElement("select"); D.setAttribute("data-inst-dn", x.alca.slice(6)); D.title = "Medida desta saída (só as que têm peça no catálogo)"; D.setAttribute("aria-label", D.title);
D.style.cssText = "pointer-events:auto;flex:none;position:static;appearance:auto;-webkit-appearance:menulist;height:20px;min-height:0;width:66px;min-width:0;border:1px solid #8a8f98;border-radius:3px;background:#fff;color:#1b1f24;font:600 11px/16px sans-serif;padding:0 1px;margin:0;box-shadow:0 1px 2px rgba(0,0,0,.25)";
x.dns.slice().sort(function (E, F) { return E - F; }).forEach(function (E) { var F = document.createElement("option"); F.value = String(E); F.textContent = "DN " + E; if (E === x.dn) F.selected = true; D.appendChild(F); });
D.onmousedown = D.onpointerdown = D.onclick = function (E) { E.stopPropagation(); };
D.onchange = function (E) { E.stopPropagation(); var F = a.HidSelecaoUI; if (F) F.acao("dn:" + x.alca.slice(6), v._uid, E); };
A.appendChild(D);
}
v._el.appendChild(A); return;
}
if (x.alca && x.alca !== "mover") {
A.type = "button"; A.setAttribute("data-inst-con", String(y)); A.setAttribute("data-inst-acao", x.alca); A.title = x.nome;
A.style.cssText = "position:absolute;pointer-events:auto;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:3px;border:1px solid #2f6fd0;background:#fff;color:#2f6fd0;font:600 12px/16px sans-serif;padding:0;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.25)";
A.textContent = x.icone || "↻";
A.onmousedown = function (E) { E.preventDefault(); E.stopPropagation(); };
A.onclick = function (E) { E.preventDefault(); E.stopPropagation(); var F = a.HidSelecaoUI; if (F && F.acao) F.acao(x.alca, v._uid, E); };
v._el.appendChild(A); return;
}
if (x.alca) {
A.type = "button"; A.setAttribute("data-inst-con", String(y)); A.setAttribute("data-inst-mover", "1"); A.title = x.nome;
A.style.cssText = "position:absolute;pointer-events:auto;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:4px;border:2px solid " + z + ";background:#fff;color:" + z + ";font:700 13px/14px sans-serif;padding:0;cursor:move;box-shadow:0 1px 3px rgba(0,0,0,.35)";
A.textContent = "✥";
A.onpointerdown = function (E) { if (E.button !== 0) return; E.preventDefault(); E.stopPropagation(); if (a.BimInstArr) a.BimInstArr.iniciarAlca(v._uid, E, { x: x.x, y: x.y, z: x.z }); };
v._el.appendChild(A); return;
}
A.setAttribute("data-inst-con", String(y)); A.setAttribute("data-livre", x.livre ? "1" : "0"); A.setAttribute("data-fluxo", x.fluxo || "");
A.title = x.nome + (x.livre ? " — clique para sair dele com o tubo" + (x.tipo === "ponta" ? "; arraste para esticar ou encurtar" : "") + " (" + (x.fluxo === "entrada" ? "entrada" : (x.fluxo === "saida" ? "saída" : "ponto")) + ")" : " — ligado");
if (x.livre) {
A.type = "button";
A.style.cssText = "position:absolute;pointer-events:auto;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:2px;border:1px solid " + z + ";background:#fff;color:" + z + ";font:600 12px/12px sans-serif;padding:0;cursor:crosshair;box-shadow:0 0 0 1px rgba(255,255,255,.8)";
if (x.boca) A.setAttribute("data-boca", x.boca);
A.innerHTML = '+<span data-seta style="position:absolute;left:50%;top:50%;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:7px solid ' + z + ';transform-origin:50% 0;opacity:.85"></span>' +
(x.fluxo ? '<span data-rotulo style="display:none;position:absolute;right:-12px;top:-10px;font:700 9px sans-serif;color:' + z + ';background:#fff;border-radius:3px;padding:0 2px">' + (x.fluxo === "entrada" ? "E" : "S") + "</span>" : "");
A.onmousedown = function (E) { E.preventDefault(); E.stopPropagation(); };
if (x.tipo === "ponta" && x.trecho != null && a.HidCantoUI) A.onpointerdown = function (E) { if (E.button === 0) { E.stopPropagation(); a.HidCantoUI.puxar(x, E); } };
A.onmouseenter = function () { var E = A.querySelector("[data-rotulo]"); if (E) E.style.display = ""; A.style.zIndex = "2"; };
A.onmouseleave = function () { var E = A.querySelector("[data-rotulo]"); if (E) E.style.display = "none"; A.style.zIndex = ""; };
A.onclick = function (E) { E.preventDefault(); E.stopPropagation(); if (a.HidCantoUI && a.HidCantoUI.arrastou()) return; v.iniciar(y); };
} else A.style.cssText = "position:absolute;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:" + z + ";opacity:.75";
v._el.appendChild(A);
});
this.posicionar();
},
posicionar: function () {
if (!this._el) return;
var v = this._projetor(), w = this, x = [].slice.call(this._el.children), y = [], z = "";
var A = document.querySelector('.bim-tela[data-ativa="1"]'), B = A && A.getBoundingClientRect ? A.getBoundingClientRect() : null; if (B && !(B.width > 0 && B.height > 0)) B = null;
x.forEach(function (L) {
var M = w._marcas[+L.getAttribute("data-inst-con")], N = M && v ? v(M) : null, O = null;
if (N && M.dir && L.querySelector && L.querySelector("[data-seta]")) {
var P = v({ x: M.x + M.dir.x * 0.2, y: M.y + M.dir.y * 0.2, z: M.z + M.dir.z * 0.2 });
O = P ? Math.atan2(P.y - N.y, P.x - N.x) * 180 / Math.PI + 90 : 0;
}
if (N && M.boca && M.dir) { var Q = v({ x: M.x + M.dir.x * 0.2, y: M.y + M.dir.y * 0.2, z: M.z + M.dir.z * 0.2 }); if (Q) { var R = Math.hypot(Q.x - N.x, Q.y - N.y) || 1; N = { x: N.x + (Q.x - N.x) / R * 12, y: N.y + (Q.y - N.y) / R * 12 }; } }
if (N && B && (N.x < B.left || N.x > B.right || N.y < B.top || N.y > B.bottom)) N = null;
y.push({ q: N, ang: O, boca: !!M.boca });
z += N ? (Math.round(N.x * 2) + "," + Math.round(N.y * 2) + "," + (O == null ? "" : Math.round(O)) + ";") : "-;";
});
for (var C = 0; C < 4; C++) for (var D = 0; D < y.length; D++) for (var E = 0; E < D; E++) {
var F = y[D], G = y[E]; if (!F.boca || !G.boca || !F.q || !G.q) continue;
var H = F.q.x - G.q.x, I = F.q.y - G.q.y, J = Math.hypot(H, I);
if (J < 16) { if (J < 0.5) { H = 1; I = 0; J = 1; } var K = (16 - J) / 2 / J; F.q = { x: F.q.x + H * K, y: F.q.y + I * K }; G.q = { x: G.q.x - H * K, y: G.q.y - I * K }; }
}
z = y.map(function (L) { return L.q ? Math.round(L.q.x * 2) + "," + Math.round(L.q.y * 2) + "," + (L.ang == null ? "" : Math.round(L.ang)) : "-"; }).join(";");
if (z === this._sigPos && x.length === this._nPos) return;
this._sigPos = z; this._nPos = x.length;
x.forEach(function (L, M) {
var N = y[M].q;
if (!N) { L.style.display = "none"; return; }
L.style.display = ""; L.style.left = N.x + "px"; L.style.top = N.y + "px";
if (y[M].ang != null) { var O = L.querySelector("[data-seta]"); if (O) O.style.transform = "translate(-50%,-50%) rotate(" + y[M].ang + "deg) translateY(-16px)"; }
});
},
iniciar: function (v) {
var w = this._marcas[v], x = a.BimInstUI, y = b(); if (!w || !x || !y) return false;
if (x._interligar && x.cfg && x.cfg.ferramenta === "tubo") { var z = x._ctx(); if (z) { x.clique(z, { x: w.x, y: w.y, z: w.z }, {}); return true; } }
x.armar("tubo", { sistema: w.sistema });
var A = x.cfg, B = y.MATERIAIS[A.material];
if (w.dn > 0 && B && d(B.dns).indexOf(w.dn) >= 0) x.mudarCfg("i:dn", w.dn);
var C = x._ctx(); if (!C) return false;
if (w.boca) x.clique(C, { x: w.x, y: w.y, z: w.z }, { _doConector: true, _encaixe: true, _alvo: { tipo: "peca", x: w.x, y: w.y, z: w.z, id: w.id, peca: w.peca, boca: w.boca, dn: w.dn, hub: null } });
else if (w.tipo === "ponta" && w.trecho != null) x.clique(C, { x: w.x, y: w.y, z: w.z }, { _doConector: true, _encaixe: true, _alvo: { tipo: "ponta", x: w.x, y: w.y, z: w.z, dn: w.dn, trecho: w.trecho } });
else x.clique(C, { x: w.x, y: w.y, z: w.z }, { _doConector: true });
if (w.fluxo === "entrada" && y.SISTEMAS[w.sistema] && y.SISTEMAS[w.sistema].gravidade && w.tipo !== "conector") x._sobe = true;
this._marcas = []; this.desenhar();
return true;
}
};
a.BimInstCon = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
