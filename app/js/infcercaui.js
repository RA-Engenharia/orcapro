/*RA:7896e566b58671bf8b1e8aa60c96d4bc:1aff8805c03ea911a24c3451048d20b3*/
(function (a) {
"use strict";
function b(x, y) { if (a[x]) return a[x]; if (typeof require === "function") { try { return require(y); } catch (z) {} } return null; }
function c() { return b("InfCerca", "./infcerca.js"); }
function d(x) { return Array.isArray(x) ? x : []; }
function e(x) { return x == null ? "" : String(x); }
function f(x) { return typeof x === "number" && isFinite(x); }
function g(x, y) { if (x == null || x === "") return y; var z = Number(String(x).replace(",", ".")); return isFinite(z) ? z : y; }
function h(x, y) { return f(Number(x)) && x != null ? (Math.round(Number(x) * Math.pow(10, y)) / Math.pow(10, y)).toFixed(y).replace(".", ",") : "—"; }
function i(x, y) { try { if (a.UI && a.UI.toast) a.UI.toast(x, y || "ok"); } catch (z) {} }
function j() { var x = a.BIM, y = x && x.editarEstado ? x.editarEstado() : null; return y ? y.estado : null; }
var k = "p11-cerca";
var l = null;
var m = 0xff7a00, n = "#ff7a00";
function o() { var x = c(), y = {}, z; if (!x) return y; for (z in x.PADRAO) y[z] = x.PADRAO[z]; return y; }
function p() { if (!l) l = o(); return l; }
var q = null;
function r(x, y) { var z = a.document; if (!z || !z.createElement) return null; var A = z.createElement("canvas"); A.width = x; A.height = y; return A; }
function s(x) {
var y = r(64, 128); if (!y || !y.getContext) return null;
var z = y.getContext("2d"); if (!z) return null;
z.fillStyle = "#d9cdb9"; z.fillRect(0, 0, 64, 128);
for (var A = 0; A < 26; A++) { var B = (A * 37 + 11) % 64, C = 0.10 + ((A * 53) % 10) / 70; z.fillStyle = "rgba(60,44,28," + C.toFixed(2) + ")"; z.fillRect(B, 0, 1 + (A % 3), 128); }
var D = new x.CanvasTexture(y); if (x.RepeatWrapping) { D.wrapS = x.RepeatWrapping; D.wrapT = x.RepeatWrapping; }
return D;
}
function t(x) {
var y = r(64, 32); if (!y || !y.getContext) return null;
var z = y.getContext("2d"); if (!z) return null;
z.clearRect(0, 0, 64, 32);
z.strokeStyle = "#ffffff"; z.lineWidth = 3; z.lineCap = "round";
z.beginPath(); z.moveTo(0, 16); z.lineTo(64, 16); z.stroke();
z.lineWidth = 2.5; z.beginPath(); z.moveTo(26, 4); z.lineTo(38, 28); z.moveTo(38, 4); z.lineTo(26, 28); z.stroke();
var A = new x.CanvasTexture(y); if (x.RepeatWrapping) A.wrapS = x.RepeatWrapping;
A.generateMipmaps = false; if (x.LinearFilter) { A.minFilter = x.LinearFilter; A.magFilter = x.LinearFilter; }
return A;
}
function u(x) {
if (q && q.T3 === x) return q;
var y = null, z = null; try { y = s(x); } catch (A) { y = null; } try { z = t(x); } catch (A) { z = null; }
q = {
T3: x,
madeira: new x.MeshStandardMaterial({ color: 0xffffff, map: y || null, roughness: 0.92, metalness: 0 }),
arame: new x.MeshStandardMaterial({ color: 0xaab0b6, map: z || null, alphaTest: z ? 0.5 : 0, side: x.DoubleSide, roughness: 0.42, metalness: 0.85 }),
fio: new x.LineBasicMaterial({ color: 0x8c9399 })
};
return q;
}
var v = [0xa98562, 0x9a7858, 0xb39070, 0xa28060, 0x8f6f52, 0xaa8766];
var w = {
VERSAO: 1, SUB: k,
_ui: null, _painel: null, _id: null, _mod: null,
_sel: null, _grpSel: null, _teclas: false,
cfg: function () { return JSON.parse(JSON.stringify(p())); },
ativo: function () { return !!(a.document && this._ui && this._ui.ativo && this._ui.ativo()); },
_ops: function () { var x = a.BIM; try { return x && x.editarOps ? x.editarOps() : []; } catch (y) { return []; } },
_enviar: function (x) { var y = a.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(x); return !!(y && y.instOp && y.instOp(x)); },
toast: i,
novoId: function () { return "cer" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); },
botoes: function () {
return [
{ id: k, rotulo: "Cerca", icone: "regua", grande: true, tipo: "alterna", dica: "Cerca de arame farpado paramétrica: clique os pontos (planta ou 3D) e Enter; clicar no 1º ponto fecha o anel. Mourão de eucalipto a cada 3,00 m, 5 fiadas, esticador mais grosso nos vértices e nas pontas — valores iniciais do padrão do projetista (RA), todos editáveis nas Propriedades. A base de cada mourão segue o terreno." },
{ id: "p11-cerca-divisa", rotulo: "Cerca sobre\na divisa", icone: "area", grande: true, dica: "Cria a cerca sobre uma Linha de divisa já desenhada (anel fechado, com esticador em cada vértice). Com mais de uma divisa, abre a janela Cercas para escolher." },
{ id: "p11-cercas", rotulo: "Cercas", icone: "tabela", grande: true, dica: "Janela das cercas do projeto: edita espaçamento, fiadas, diâmetros, esticador e escora; mostra o resumo dos quantitativos (mourões, arame, grampos, madeira)." }
];
},
registrar: function (x, y, z) {
this._ui = z; var A = this;
if (!y) return false;
y["p11-cerca-divisa"] = function () { A.cercaSobreDivisaBotao(); return true; };
y["p11-cercas"] = function () { A.abrirPainel(); return true; };
this._ligarTeclas();
return true;
},
paramsFerramenta: function () {
var x = c(), y = p(), z = this, A = [];
if (!x) return A;
function B(G, H, I) { return { id: G, rotulo: H, leitura: true, valor: I == null || I === "" ? "—" : I }; }
function C(G, H, I, J, K) { A.push({ id: "b2f:p11:cerca:" + G, rotulo: H, unidade: I, tipo: "numero", passo: J, valor: y[G] == null ? "" : (K ? Math.round(y[G] * K * 1e4) / 1e4 : y[G]) }); }
A.push(B("b2f:p11:cerca:selo", "Valores iniciais", x.NOME_PADRAO + " — todos editáveis"));
C("espacamento", "Espaçamento dos mourões", "m", "0.1");
C("comprimento", "Comprimento do mourão", "m", "0.1");
C("enterrado", "Enterrado", "m", "0.05");
C("diametro", "Diâmetro do mourão", "m", "0.01");
C("fiadas", "Fiadas de arame farpado", "un", "1");
C("fiadaBaixo", "Fiada de baixo, do chão", "m", "0.01");
C("fiadaTopo", "Fiada de cima, do topo", "m", "0.01");
C("esticDiametro", "Diâmetro do esticador", "m", "0.01");
C("esticCadaM", "Esticador a cada N m em reta longa (0 = desligado)", "m", "5");
A.push({ id: "b2f:p11:cerca:escora", rotulo: "Escora em cada esticador", tipo: "lista", valor: y.escora ? "sim" : "nao", opcoes: [{ id: "nao", rotulo: "Não" }, { id: "sim", rotulo: "Sim" }] });
C("perdaArame", "Perda de arame", "%", "1", 100);
var D = x.parametros(y), E = Math.round((D.comprimento - D.enterrado) * 1e4) / 1e4, F = x.alturasFiadas(E, D.fiadas, D.fiadaBaixo, D.fiadaTopo);
A.push(B("b2f:p11:cerca:livre", "Altura livre (calculada)", h(E, 2) + " m"));
A.push(B("b2f:p11:cerca:alturas", "Alturas das fiadas (calculadas)", d(F).map(function (G) { return h(G, 2); }).join(" · ") + " m"));
A.push({ id: "b2f:p11:cerca:divisa", rotulo: "Sobre a divisa", tipo: "botao", rotuloBotao: "Cerca sobre a divisa…", fn: function () { z.cercaSobreDivisaBotao(); } });
A.push({ id: "b2f:p11:cerca:padrao", rotulo: "Padrão", tipo: "botao", rotuloBotao: "Voltar ao padrão do projetista (RA)", fn: function () { l = o(); z._repintarProps(); } });
return A;
},
_repintarProps: function () { try { if (a.BimShell && this._ui && this._ui.esquema) a.BimShell.pintarProps(this._ui.esquema(k)); } catch (x) {} },
mudarCfg: function (x, y) {
var z = c(), A = p(); if (!z) return false;
if (x === "escora") { A.escora = y === "sim" || y === true; return true; }
if (!z.FAIXA[x]) return false;
var B = y === "" || y == null ? null : g(y, NaN);
if (x === "esticComprimento" && B == null) { A.esticComprimento = null; return true; }
if (B == null || !f(B)) return false;
if (x === "perdaArame") B = B / 100;
var C = z.FAIXA[x]; B = Math.min(C[1], Math.max(C[0], B)); if (x === "fiadas" || x === "grampos") B = Math.round(B);
var D = A[x]; A[x] = B;
var E = z.incoerencia(z.parametros(A));
if (E) { A[x] = D; i(String(E), "erro"); return false; }
return true;
},
selecionada: function () { return this._sel; },
_elDe: function (x) { var y = j(), z = null; d(y && y.cercas).forEach(function (A) { if (A && A.ok && String(A.id) === String(x)) z = A; }); return z; },
selecionar: function (x) {
var y = this._elDe(x); if (!y) return false;
var z = a.BIM; try { if (z && z.selecionar && z.selecao && d(z.selecao().uids).length) z.selecionar([], "trocar"); } catch (A) { }
this._sel = String(x); this._id = String(x);
this.abrirPainel(x); this.atualizarRealce();
try { if (a.BIM && a.BIM.dica) a.BIM.dica("Cerca selecionada: " + e(y.nome) + ". Delete apaga (Ctrl+Z desfaz); Esc limpa."); } catch (A) {}
return true;
},
limpar: function () { if (this._sel == null) return false; this._sel = null; this.atualizarRealce(); this._refrescar(); return true; },
down2d: function (x, y, z, A) {
var B = c(); if (!B || !z || !y || y.button !== 0) return false;
var C = a.BimSelecao; if (C && C.ferramenta2d && C.ferramenta2d()) return false;
var D = B.maisPerto(d(j() && j().cercas), +z[0], +z[1], A);
if (D) { this.selecionar(D.id); return true; }
this.limpar(); return false;
},
clique3d: function (x) {
var y = c(), z = a.BIM; if (!y || !x || !z || !z.telaDe) return false;
if (x.ctrlKey || x.metaKey) return false;
var A = d(j() && j().cercas); if (!A.length) { return false; }
var B = y.maisPertoTela(A, function (C, D, E) { return z.telaDe(C, D, E); }, x.clientX, x.clientY, 9);
if (B) { this.selecionar(B.id); return true; }
this.limpar(); return false;
},
_ligarTeclas: function () {
var x = this; if (this._teclas || !a.addEventListener) return; this._teclas = true;
a.addEventListener("keydown", function (y) {
if (x._sel == null) return;
var z = y.key; if (z !== "Delete" && z !== "Del" && z !== "Escape") return;
var A = y.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(A.tagName || "") || A.isContentEditable) return;
var B = a.document, C = B && B.querySelector ? (B.querySelector(".bim-revit") || null) : null; if (C && !(C.getClientRects && C.getClientRects().length)) return;
if (!x._elDe(x._sel)) { x._sel = null; return; }
try { var D = a.BIM, E = D && D.selecao ? d(D.selecao().uids) : []; if (E.length) { x.limpar(); return; } } catch (G) {}
if (z === "Escape") { x.limpar(); return; }
var F = x._sel; x._sel = null; x.apagar(F); x.atualizarRealce();
try { if (x.toast) x.toast("Cerca apagada. Ctrl+Z desfaz.", "ok"); } catch (G) {}
y.preventDefault(); y.stopPropagation();
}, true);
},
atualizarRealce: function () { this.realcarPlanta(); this.realcar3d(); },
_caminhoSel: function () {
var x = c(), y = this._sel != null ? this._elDe(this._sel) : null; if (!x || !y) return "";
var z = x.polilinhaDe(y), A = ""; z.forEach(function (B, C) { A += (C ? "L" : "M") + B.x + " " + B.z; });
return A;
},
realcarPlanta: function (x) {
var y = a.document, z = a.Bim2D; if (!y || !z || !z._cache) return;
var A = this._caminhoSel();
Object.keys(z._cache).forEach(function (B) {
if (x != null && String(x) !== String(B)) return;
var C = z._cache[B], D = C && C.svg; if (!D) return;
var E = D.querySelector ? D.querySelector("g.inf-cerca-sel") : null; if (E && E.parentNode) E.parentNode.removeChild(E);
if (!A) return;
var F = "http://www.w3.org/2000/svg", G = y.createElementNS(F, "g"), H = y.createElementNS(F, "path");
G.setAttribute("class", "inf-cerca-sel"); G.setAttribute("pointer-events", "none");
H.setAttribute("d", A); H.setAttribute("fill", "none"); H.setAttribute("stroke", n); H.setAttribute("stroke-width", "5"); H.setAttribute("stroke-linejoin", "round"); H.setAttribute("stroke-linecap", "round"); H.setAttribute("opacity", "0.85"); H.setAttribute("vector-effect", "non-scaling-stroke");
G.appendChild(H); D.appendChild(G);
});
},
aposDesenhar: function (x) { if (this._sel != null) this.realcarPlanta(x); },
realcar3d: function () {
var x = this._T3, y = this._grp0; this._limparRealce3d();
if (this._sel == null || !x || !y) return;
var z = this._elDe(this._sel); if (!z || !z._g) return;
try {
var A = d(z._g.postes), B = A.length, C = z.fechada ? B : B - 1, D = [], E, F, G, H = (f(z.alturaLivre) ? z.alturaLivre : 1.5) + 0.12;
for (E = 0; E < C; E++) { F = A[E]; G = A[(E + 1) % B]; D.push(F.x, (f(F.y0) ? F.y0 : 0) + H, F.z, G.x, (f(G.y0) ? G.y0 : 0) + H, G.z); }
var I = new x.BufferGeometry(); I.setAttribute("position", new x.Float32BufferAttribute(D, 3));
var J = new x.LineSegments(I, new x.LineBasicMaterial({ color: m, depthTest: false, transparent: true })); J.name = "cerca-sel-linha"; J.renderOrder = 997; J.frustumCulled = false; J.raycast = function () {};
var K = new x.Group(); K.name = "inf-cerca-sel"; K.userData.infCercaSel = true; K.add(J);
var L = new x.SphereGeometry(0.11, 8, 6), M = new x.MeshBasicMaterial({ color: m, depthTest: false, transparent: true });
A.forEach(function (N) { var O = new x.Mesh(L, M); O.position.set(N.x, (f(N.y0) ? N.y0 : 0) + H, N.z); O.renderOrder = 998; O.raycast = function () {}; K.add(O); });
y.add(K); this._grpSel = K;
} catch (N) { }
},
_limparRealce3d: function () {
var x = this._grpSel; this._grpSel = null; if (!x) return;
try { if (x.parent) x.parent.remove(x); x.traverse(function (y) { if (y.geometry && y.geometry.dispose) y.geometry.dispose(); if (y.material && y.material.dispose) y.material.dispose(); }); } catch (y) {}
},
_difPadrao: function (x) { var y = c(), z = {}, A; for (A in y.PADRAO) { if (x[A] !== y.PADRAO[A] && !(x[A] == null && y.PADRAO[A] == null)) z[A] = x[A]; } return z; },
opDeCliques: function (x, y, z) {
var A = c(); if (!A) return null;
var B = this._difPadrao(p()), C; B.id = this.novoId(); B.pontos = d(x).map(function (E) { return { x: E.x, z: E.z }; });
var D = this.lista().length + 1; B.nome = "Cerca " + D;
if (y) B.fechada = true;
if (z) for (C in z) B[C] = z[C];
return A.opCerca(B);
},
divisas: function () { var x = j(), y = x && x.terreno; return d(y && y.divisas).filter(function (z) { return z && z.ok && d(z.contorno).length >= 3; }); },
cercaSobreDivisa: function (x) {
var y = c(), z = this.divisas().filter(function (B) { return x == null || String(B.id) === String(x); })[0];
if (!y || !z) return null;
var A = this.opDeCliques(z.contorno, true, { divisaId: String(z.id), nome: "Cerca sobre a divisa " + z.id });
if (!A) return null;
this._enviar(A); this._id = A.id; this._refrescar();
return A;
},
cercaSobreDivisaBotao: function () {
var x = this.divisas();
if (!x.length) { i("Desenhe antes a Linha de divisa (aba Terreno › Implantação): a cerca sobre a divisa usa os vértices dela.", "erro"); return false; }
if (x.length > 1) { this.abrirPainel(); i("Há " + x.length + " divisas: escolha uma na janela Cercas.", "ok"); return true; }
var y = this.cercaSobreDivisa(x[0].id);
if (y) { i("Cerca criada sobre a divisa: esticador em cada vértice. Ajuste na janela Cercas.", "ok"); this.abrirPainel(); }
return !!y;
},
apagar: function (x) { var y = c(); this._enviar(y.opApagar(x)); if (String(this._id) === String(x)) this._id = null; this._refrescar(); },
ajustar: function (x, y) {
var z = c(), A = this._opDe(x); if (!z || !A) return false;
var B = z.ajustar(A, y); if (!B || z.valida(B) !== true) { i("Valor fora do que a cerca aceita: nada mudou.", "erro"); return false; }
this._enviar(B); this._refrescar(); return true;
},
aoPadrao: function (x, y) { var z = c(), A = this._opDe(x); if (!z || !A) return false; var B = z.aoPadrao(A, y); if (!B) return false; this._enviar(B); this._refrescar(); return true; },
reler: function (x) {
var y = this._opDe(x); if (!y || y.divisaId == null) return false;
var z = this.divisas().filter(function (A) { return String(A.id) === String(y.divisaId); })[0];
if (!z) { i("A divisa " + y.divisaId + " não existe mais.", "erro"); return false; }
return this.ajustar(x, { pontos: z.contorno, fechada: true });
},
_opDe: function (x) { return d(c() ? c().ultimas(this._ops()) : []).filter(function (y) { return String(y.id) === String(x); })[0] || null; },
lista: function () {
var x = c(); if (!x) return [];
var y = j(), z = {}; d(y && y.cercas).forEach(function (A) { z[String(A.id)] = A; });
return x.ultimas(this._ops()).map(function (A) { return { op: A, el: z[String(A.id)] || null }; });
},
_refrescar: function () { var x = this; if (this._painel) { this.render(); setTimeout(function () { if (x._painel) x.render(); }, 80); } },
anotarPlanta: function () {
var x = [], y = c(); if (!y) return x;
var z = j(); if (!z) return x;
try {
d(z.cercas).forEach(function (A) {
if (!A || !A.ok || !A._g) return;
var B = A._g.postes, C = [], D, E = B.length, F, G, H, I, J = A.fechada ? E : E - 1;
for (D = 0; D < J; D++) { F = B[D]; G = B[(D + 1) % E]; C.push(F.x, F.z, G.x, G.z); }
B.forEach(function (M) {
I = M.tipo === "esticador" ? 0.9 : 0.45;
C.push(M.x - I, M.z - I, M.x + I, M.z + I, M.x - I, M.z + I, M.x + I, M.z - I);
if (M.tipo === "esticador") C.push(M.x - I, M.z, M.x, M.z - I, M.x, M.z - I, M.x + I, M.z, M.x + I, M.z, M.x, M.z + I, M.x, M.z + I, M.x - I, M.z);
});
var K = B[0], L = B[Math.min(1, E - 1)];
x.push({ id: "inf-cerca-" + A.id, seg: C, tx: [[(K.x + L.x) / 2, (K.z + L.z) / 2 - 0.6, A.rotuloPlanta]] });
});
} catch (A) { }
return x;
},
desenhar3d: function (x, y, z) {
var A = c(); if (!A || !x || !y || !z) return;
var B = d(z.cercas).filter(function (F) { return F && F.ok && F._g; });
this._T3 = y; this._grp0 = x; this._grpSel = null;
if (this._sel != null && !B.some(function (F) { return String(F.id) === String(this._sel); }, this)) this._sel = null;
if (!B.length) return;
var C = u(y), D = new y.Group(); D.name = "inf-cercas"; D.userData.infCercas = true; x.add(D);
function E(F) { F.raycast = function () {}; return F; }
try {
B.forEach(function (F) {
var G = A.instancias(F), H = new y.Matrix4(), I = new y.Vector3(), J = new y.Vector3(), K = new y.Quaternion(), L = new y.Color();
var M = new y.CylinderGeometry(0.5, 0.5, 1, 10, 1);
function N(X, Y) {
if (!X.length) return;
var Z = new y.InstancedMesh(M, C.madeira, X.length); Z.name = Y;
X.forEach(function (_, $) {
I.set(_.x, _.yc, _.z); J.set(_.d, _.h, _.d); K.set(0, 0, 0, 1);
H.compose(I, K, J); Z.setMatrixAt($, H);
if (Z.setColorAt) { L.setHex(v[(_.i * 7 + $) % v.length]); Z.setColorAt($, L); }
});
Z.instanceMatrix.needsUpdate = true; if (Z.instanceColor) Z.instanceColor.needsUpdate = true;
Z.frustumCulled = false; D.add(E(Z));
}
N(G.comuns, "cerca-mouroes"); N(G.esticadores, "cerca-esticadores");
if (G.escoras.length) {
var O = new y.InstancedMesh(M, C.madeira, G.escoras.length), P = new y.Vector3(0, 1, 0), Q = new y.Vector3();
G.escoras.forEach(function (X, Y) {
Q.set(X.dx, X.dy, X.dz); K.setFromUnitVectors(P, Q); I.set(X.x, X.y, X.z); J.set(X.d, X.comp, X.d);
H.compose(I, K, J); O.setMatrixAt(Y, H); if (O.setColorAt) { L.setHex(v[Y % v.length]); O.setColorAt(Y, L); }
});
O.instanceMatrix.needsUpdate = true; if (O.instanceColor) O.instanceColor.needsUpdate = true; O.frustumCulled = false; O.name = "cerca-escoras"; D.add(E(O));
}
var R = A.malhaArame(F);
if (R.nTri > 0) {
var S = new y.BufferGeometry(); S.setAttribute("position", new y.Float32BufferAttribute(R.pos, 3)); S.setAttribute("uv", new y.Float32BufferAttribute(R.uv, 2)); S.setIndex(R.idx); S.computeVertexNormals();
var T = new y.Mesh(S, C.arame); T.name = "cerca-arame"; T.frustumCulled = false; D.add(E(T));
var U = []; F._g.arame.forEach(function (X) { for (var Y = 0; Y + 5 < X.seg.length; Y += 6) U.push(X.seg[Y], X.seg[Y + 1], X.seg[Y + 2], X.seg[Y + 3], X.seg[Y + 4], X.seg[Y + 5]); });
var V = new y.BufferGeometry(); V.setAttribute("position", new y.Float32BufferAttribute(U, 3));
var W = new y.LineSegments(V, C.fio); W.name = "cerca-fio"; W.frustumCulled = false; D.add(E(W));
}
});
} catch (F) { }
if (this._sel != null) this.realcar3d();
},
contar: function (x) { return d(x && x.cercas).filter(function (y) { return y && y.ok; }).length; },
registrarQto: function (x, y) {
var z = 0; if (!x || !y) return z;
d(x.cercas).forEach(function (A) {
if (!A || !A.ok) return;
var B = c(), C = B.medidas(A), D = "IFCBUILDINGELEMENTPROXY";
var E = { comprimento: C.comprimento, comprimentoPlanta: C.comprimentoPlanta, arame: C.arame, volume: C.volume, mouroes: C.mouroes, esticadores: C.esticadores, grampos: C.grampos, contagem: 1 };
y.tipos[D] = (y.tipos[D] || 0) + 1; y.qto[A.id] = E;
y.elementos.push({ id: A.id, uid: "edit:" + A.id, mid: "edit", arquivo: y.nome, tipo: D, nome: A.rotuloPlanta + " — " + e(A.nome) + " (" + A.id + ")", etapa: null, codOrc: null, qto: E, disciplina: "arquitetura" });
y.nEl++; z++;
});
return z;
},
_el: function (x, y, z) {
var A = (this._painel && this._painel.ownerDocument) || a.document, B = A.createElement(x), C;
if (y) for (C in y) { if (C === "style") B.style.cssText = y[C]; else if (C === "texto") B.textContent = y[C]; else if (C.indexOf("on") === 0) B[C] = y[C]; else B.setAttribute(C, y[C]); }
d(z).forEach(function (D) { if (D == null) return; B.appendChild(typeof D === "string" ? A.createTextNode(D) : D); });
return B;
},
fechar: function () { if (a.InfJanela && this._painel) a.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
abrirPainel: function (x) {
var y = a.document; if (!y) return false;
if (x != null) this._id = x;
if (this._painel && a.InfJanela && a.InfJanela.destacada(this._painel)) { this.render(); return true; }
if (!this._painel) {
var z = this._el("div", { id: "inf-cerca-painel", style: "position:fixed;right:14px;top:96px;width:600px;max-width:96vw;max-height:80vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:1000;font-size:12px" });
y.body.appendChild(z); this._painel = z;
}
this.render(); return true;
},
render: function () {
var x = this, y = this._painel, z = c(); if (!y || !z) return;
var A = y.scrollTop; y.innerHTML = "";
try { if (a.InfJanela) a.InfJanela.adotar(y, { tipo: "inf-cerca", titulo: "Cercas", rolar: true, aoFechar: function () { x.fechar(); } }); } catch (Q) {}
var B = this._el.bind(this), C = this.lista(), D = C.filter(function (Q) { return String(Q.op.id) === String(x._id); })[0] || C[C.length - 1] || null;
if (D) this._id = D.op.id;
var E = B("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;flex-wrap:wrap" });
E.appendChild(B("b", { texto: "Cercas" }));
var F = B("select", { "data-cerca-sel": "1", style: "max-width:220px", onchange: function () { x._id = F.value; x.render(); } }, C.map(function (Q) { var R = B("option", { value: Q.op.id, texto: e(Q.op.nome) || ("Cerca " + Q.op.id) }); if (D && String(Q.op.id) === String(D.op.id)) R.setAttribute("selected", "selected"); return R; }));
if (C.length) E.appendChild(F);
E.appendChild(B("span", { style: "flex:1" }));
var G = this.divisas();
if (G.length) {
var H = B("select", { "data-cerca-divisa-sel": "1" }, G.map(function (Q) { return B("option", { value: Q.id, texto: "Divisa " + Q.id + " (" + h(Q.area, 0) + " m²)" }); }));
E.appendChild(H);
E.appendChild(B("button", { type: "button", "data-cerca-sobre-divisa": "1", style: "padding:3px 8px;cursor:pointer", texto: "Cerca sobre a divisa", onclick: function () { x.cercaSobreDivisa(H.value); } }));
}
y.appendChild(E);
var I = B("div", { style: "padding:10px 12px" }); y.appendChild(I);
if (!C.length) { I.appendChild(B("p", { texto: "Nenhuma cerca ainda. Use a ferramenta Cerca (aba Terreno › Implantação): clique os pontos e Enter, ou escolha uma divisa e use \"Cerca sobre a divisa\"." })); return; }
var J = D.op, K = D.el, L = K && K.params ? K.params : z.parametros(J);
if (!K || !K.ok) I.appendChild(B("div", { style: "color:#b00020;margin-bottom:6px", texto: "Esta cerca não pôde ser calculada" + (K && K.motivo ? ": " + K.motivo : "") + "." }));
I.appendChild(B("div", { style: "color:#6b7280;margin-bottom:6px", texto: "Campo marcado \"padrão RA\" ainda vale o " + z.NOME_PADRAO + ". Mudar um campo regera a cerca inteira." }));
var M = B("table", { style: "border-collapse:collapse;width:100%" });
Object.keys(z.FAIXA).forEach(function (Q) {
var R = J[Q] !== undefined, S = R ? J[Q] : z.PADRAO[Q], T = Q === "perdaArame" ? 100 : 1;
var U = B("input", { type: "text", "data-cerca-campo": Q, value: S == null ? "" : String(Math.round(S * T * 1e4) / 1e4).replace(".", ","), style: "width:70px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" });
U.onchange = function () { var W = U.value === "" ? (Q === "esticComprimento" ? null : undefined) : g(U.value, NaN); if (W === undefined) { x.aoPadrao(J.id, Q); return; } if (W !== null && !f(W)) { x.render(); return; } var X = {}; X[Q] = W === null ? null : W / T; x.ajustar(J.id, X); };
var V = B("tr", null, [
B("td", { style: "padding:2px 6px;border-bottom:1px solid #eef0f3", texto: z.ROTULO[Q] || Q }),
B("td", { style: "padding:2px 6px;border-bottom:1px solid #eef0f3" }, [U]),
B("td", { style: "padding:2px 6px;border-bottom:1px solid #eef0f3;color:" + (R ? "#92400e" : "#047857"), texto: R ? "alterado" : "padrão RA" }),
B("td", { style: "padding:2px 6px;border-bottom:1px solid #eef0f3" }, [R ? B("button", { type: "button", "data-cerca-padrao": Q, style: "padding:1px 6px;cursor:pointer", texto: "voltar ao padrão", onclick: function () { x.aoPadrao(J.id, Q); } }) : null])
]);
M.appendChild(V);
});
var N = B("input", { type: "checkbox", "data-cerca-campo": "escora" }); if (L.escora) N.checked = true;
N.onchange = function () { x.ajustar(J.id, { escora: N.checked }); };
M.appendChild(B("tr", null, [B("td", { style: "padding:2px 6px", texto: z.ROTULO.escora || "Escora" }), B("td", { style: "padding:2px 6px" }, [N]), B("td", { style: "padding:2px 6px;color:" + (J.escora !== undefined ? "#92400e" : "#047857"), texto: J.escora !== undefined ? "alterado" : "padrão RA" }), B("td")]));
I.appendChild(M);
if (K && K.ok) {
var O = B("div", { "data-cerca-resumo": "1", style: "margin-top:10px;padding:8px;background:#f3f6fa;border-radius:4px;line-height:1.55" });
O.appendChild(B("div", { texto: "Altura livre " + h(K.alturaLivre, 2) + " m · fiadas a " + d(K.alturas).map(function (Q) { return h(Q, 2); }).join(" · ") + " m do chão" }));
O.appendChild(B("div", { texto: K.nMouroes + " mourões (" + K.nMouroesComuns + " comuns + " + K.nEsticadores + " esticadores" + (K.nEscoras ? " + " + K.nEscoras + " escoras" : "") + ")" }));
O.appendChild(B("div", { texto: "Comprimento: " + h(K.comprimentoPlanta, 2) + " m em planta · " + h(K.comprimentoReal, 2) + " m em verdadeira grandeza" }));
O.appendChild(B("div", { texto: "Arame: " + h(K.arameBase, 1) + " m + perda = " + h(K.arame, 1) + " m · grampos estimados: " + K.grampos + " (premissa: " + L.grampos + " por mourão e fiada)" }));
O.appendChild(B("div", { texto: "Volume de madeira: " + h(K.volumeMadeira, 3) + " m³ (eucalipto roliço; desenhado só com a cor do eucalipto, sem textura de roliço)" }));
O.appendChild(B("div", { texto: "Terreno: " + (K.fonteTerreno || "—") + " · cota das bases de " + h(K.cotaMin, 2) + " a " + h(K.cotaMax, 2) + " m" }));
I.appendChild(O);
d(K.avisos).forEach(function (Q) { I.appendChild(B("div", { style: "color:#92400e;margin-top:3px", texto: "• " + Q })); });
}
var P = B("div", { style: "margin-top:10px;display:flex;gap:6px;flex-wrap:wrap" });
if (J.divisaId != null) P.appendChild(B("button", { type: "button", "data-cerca-reler": "1", style: "padding:4px 9px;cursor:pointer", texto: "Reler a divisa " + J.divisaId, onclick: function () { x.reler(J.id); } }));
P.appendChild(B("button", { type: "button", "data-cerca-apagar": "1", style: "padding:4px 9px;cursor:pointer;background:#7f1d1d;color:#fff;border:0;border-radius:4px", texto: "Apagar a cerca", onclick: function () { if (!a.confirm || a.confirm("Apagar a cerca " + (e(J.nome) || J.id) + "?")) x.apagar(J.id); } }));
P.appendChild(B("button", { type: "button", "data-fechar": "1", style: "padding:4px 9px;cursor:pointer", texto: "Fechar", onclick: function () { x.fechar(); } }));
I.appendChild(P);
y.scrollTop = A;
}
};
a.InfCercaUI = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
