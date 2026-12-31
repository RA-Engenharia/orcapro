/*RA:9823cd029e3afe1a0302df90466ffb13:c5bc1803c94437d4d3627edad505a0de*/
(function (a) {
"use strict";
function b(w, x) { if (a[w]) return a[w]; if (typeof require === "function") { try { return require(x); } catch (y) {} } return null; }
function c() { return b("InfIlum", "./infilum.js"); }
function d() { return b("InfIlumIES", "./infilumies.js"); }
function e(w) { return Array.isArray(w) ? w : []; }
function f(w) { return w == null ? "" : String(w); }
function g(w) { return typeof w === "number" && isFinite(w); }
function h(w, x) { if (w == null || w === "") return x; var y = Number(String(w).replace(",", ".")); return isFinite(y) ? y : x; }
function i(w, x) { return w != null && w !== "" && g(Number(w)) ? (Math.round(Number(w) * Math.pow(10, x)) / Math.pow(10, x)).toFixed(x).replace(".", ",") : "—"; }
function j(w, x) { try { if (a.UI && a.UI.toast) a.UI.toast(w, x || "ok"); } catch (y) {} }
function k() { var w = a.BIM, x = w && w.editarEstado ? w.editarEstado() : null; return x ? x.estado : null; }
function l() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (w) { return false; } }
var m = ["#fde68a", "#fcd34d", "#fbbf24", "#f59e0b", "#d97706", "#b45309"];
var n = [["Nome", "nome", 120, ""], ["1º poste a partir do início (m)", "primeiro", 60, "Deslocamento da estaca inicial do trecho até o primeiro poste"], ["Espaçamento (m)", "espacamento", 60, ""], ["Recuo da borda da pista (m)", "recuo", 60, "Distância da borda da pista ao poste; negativo = sobre a pista"],
["Altura de montagem (m)", "altura", 60, ""], ["Braço (m)", "braco", 55, "Projeção horizontal do braço"], ["Inclinação (graus)", "inclinacao", 55, "Inclina o eixo óptico para a rua"], ["Deslocamento máx. (m)", "maxDesloc", 60, "Quanto o poste pode andar para fugir de acesso/árvore; vazio = S/4"],
["Pista esquerda (m)", "larguraPistaE", 60, "Vazio = a da seção do eixo"], ["Pista direita (m)", "larguraPistaD", 60, ""], ["Calçada esquerda (m)", "larguraCalcE", 60, ""], ["Calçada direita (m)", "larguraCalcD", 60, ""],
["Passo da grade (m)", "passoGrade", 55, "Padrão 1 m"], ["Fator de manutenção (0 a 1)", "fm", 60, "Dado do projetista: vazio = só valores iniciais"], ["Fluxo real da luminária (lm)", "lmReal", 70, "Escala a curva do arquivo; vazio = o do arquivo"]];
var o = [["Classe da via (texto)", "rqClasse", 110, "Texto livre do projetista"], ["Emed mínimo pista (lx)", "rqEmed", 60, "Valor INFORMADO: a NBR 5101 não está na biblioteca"], ["U0 mínimo pista", "rqU0", 55, ""], ["Fonte do requisito", "rqFonte", 220, "Onde você leu (norma, edição, tabela)"],
["Emed mínimo calçada (lx)", "rcEmed", 60, ""], ["U0 mínimo calçada", "rcU0", 55, ""], ["Fonte (calçada)", "rcFonte", 160, ""]];
var p = [["Tensão (V)", "rdV", 55, "Dado da concessionária"], ["Fator de potência", "rdFp", 55, ""], ["Seção do condutor (mm²)", "rdSecao", 60, ""], ["Resistividade (Ω·mm²/m)", "rdRho", 65, "Na temperatura de projeto"], ["Potência por luminária (W)", "rdPot", 65, "Vazio = a do arquivo fotométrico"],
["Máx. de postes por circuito", "rdMax", 60, "Limite da concessionária"], ["Queda máxima (%)", "rdQueda", 55, "Limite da concessionária"]];
function q() {
return { nome: "", eixoId: "", s0: "", s1: "", disposicao: "unilateral", lado: "E", primeiro: "", espacamento: "", recuo: "", altura: "", braco: "", inclinacao: "", maxDesloc: "", larguraPistaE: "", larguraPistaD: "", larguraCalcE: "", larguraCalcD: "", passoGrade: "", fm: "", lmReal: "", evitar: "",
rqClasse: "", rqEmed: "", rqU0: "", rqFonte: "", rcEmed: "", rcU0: "", rcFonte: "", rdV: "", rdFp: "", rdSecao: "", rdRho: "", rdPot: "", rdMax: "", rdQueda: "", rdFases: "1", rdTipo: "subterranea" };
}
function r(w) { return w == null || (typeof w === "number" && !isFinite(w)) ? "" : String(w).replace(".", ","); }
function s(w) { var x = []; f(w).split(/[\n]+/).forEach(function (y) { var z = y.trim().split(/[;\s]+/).filter(Boolean); if (z.length >= 2) { var A = h(z[0], NaN), B = h(z[1], NaN), C = h(z[2], 2); if (g(A) && g(B)) x.push(A, B, C); } }); return x; }
function t(w) { var x = []; for (var y = 0; y + 2 < e(w).length; y += 3) x.push(r(w[y]) + "; " + r(w[y + 1]) + "; " + r(w[y + 2])); return x.join("\n"); }
var u = {
_ui: null, _painel: null, _id: null, _f: q(), _fot: null, _msg: [], _cache: null, _grp0: null, _T3: null,
ativo: l,
_el: function (w, x, y) {
var z = (this._painel && this._painel.ownerDocument) || a.document, A = z.createElement(w), B;
if (x) for (B in x) { if (B === "style") A.style.cssText = x[B]; else if (B === "texto") A.textContent = x[B]; else if (B.indexOf("on") === 0) A[B] = x[B]; else A.setAttribute(B, x[B]); }
e(y).forEach(function (C) { if (C == null) return; A.appendChild(typeof C === "string" ? z.createTextNode(C) : C); });
return A;
},
_ops: function () { var w = a.BIM; try { return w && w.editarOps ? w.editarOps() : []; } catch (x) { return []; } },
_enviar: function (w) { var x = a.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(w); return !!(x && x.instOp && x.instOp(w)); },
_baixar: function (w, x, y) { if (this._ui && this._ui._baixarArq) return this._ui._baixarArq(w, x, y); return false; },
novoId: function () { return "ilu" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); },
resolvidos: function (w) {
var x = w && w.infIlum && w.infIlum.ops; if (!x || !x.length || !c()) return [];
if (this._cache && this._cache.ref === x) return this._cache.res;
var y = []; try { y = c().resolverTodas(x).filter(function (z) { return z && z.ok; }); } catch (z) { y = []; }
this._cache = { ref: x, res: y }; return y;
},
contar: function (w) { return this.resolvidos(w).length; },
registrar: function (w, x) {
this._ui = x; var y = this, z = a.BimRibbon;
if (!w || !l() || !c()) return false;
if (z && z.acrescentar) z.acrescentar("massa-terreno", "Massa e terreno", "Iluminação e sinalização", [{ id: "inf-ilum-abrir", rotulo: "Iluminação", icone: "tabela", grande: true, dica: "Iluminação viária: posiciona os postes ao longo do eixo (disposição, espaçamento, recuo, altura, braço), carrega o arquivo fotométrico IES/LDT da luminária, calcula a iluminância ponto a ponto (Emed, Emin, U0), a rede (circuitos e queda de tensão) e gera quantitativos, memorial e pranchas." }], "anotar");
w["inf-ilum-abrir"] = function () { y.abrirPainel(); return true; };
return true;
},
eixos: function () { var w = a.InfEixoUI, x = k(); if (!w || !w.eixosDasOps) return []; return w.eixosDasOps(this._ops()).map(function (y) { return w.dadosDe(y, x); }).filter(function (y) { return y && y.A && y.A.ok; }); },
_opDoForm: function (w) {
var x = c(), y = this._f; if (!x || !y.eixoId) return null;
var z = { id: w || this._id || this.novoId(), nome: y.nome, eixoId: y.eixoId, s0: y.s0, s1: y.s1, disposicao: y.disposicao, lado: y.lado, evitar: s(y.evitar), fot: this._fot };
["primeiro", "espacamento", "recuo", "altura", "braco", "inclinacao", "maxDesloc", "larguraPistaE", "larguraPistaD", "larguraCalcE", "larguraCalcD", "passoGrade", "fm", "lmReal"].forEach(function (A) { if (y[A] !== "") z[A] = y[A]; });
if (y.rqEmed !== "" || y.rqU0 !== "" || y.rqClasse) z.requisito = { classe: y.rqClasse, EmedMin: y.rqEmed, U0Min: y.rqU0, fonte: y.rqFonte };
if (y.rcEmed !== "" || y.rcU0 !== "") z.reqCalcada = { classe: "calçada", EmedMin: y.rcEmed, U0Min: y.rcU0, fonte: y.rcFonte };
if (y.rdV !== "" || y.rdSecao !== "" || y.rdMax !== "") z.rede = { V: y.rdV, fp: y.rdFp, secao: y.rdSecao, rho: y.rdRho, potencia: y.rdPot, maxPostes: y.rdMax, quedaMax: y.rdQueda, fases: y.rdFases, tipo: y.rdTipo };
return x.opIlum(z);
},
_formDaOp: function (w) {
var x = q(), y = w.requisito || {}, z = w.reqCalcada || {}, A = w.rede || {};
x.nome = w.nome || ""; x.eixoId = w.eixoId; x.s0 = r(w.s0); x.s1 = r(w.s1); x.disposicao = w.disposicao; x.lado = w.lado; x.evitar = t(w.evitar);
["primeiro", "espacamento", "recuo", "altura", "braco", "inclinacao", "maxDesloc", "larguraPistaE", "larguraPistaD", "larguraCalcE", "larguraCalcD", "passoGrade", "fm", "lmReal"].forEach(function (B) { x[B] = r(w[B]); });
x.rqClasse = y.classe || ""; x.rqEmed = r(y.EmedMin); x.rqU0 = r(y.U0Min); x.rqFonte = y.fonte || ""; x.rcEmed = r(z.EmedMin); x.rcU0 = r(z.U0Min); x.rcFonte = z.fonte || "";
x.rdV = r(A.V); x.rdFp = r(A.fp); x.rdSecao = r(A.secao); x.rdRho = r(A.rho); x.rdPot = r(A.potencia); x.rdMax = r(A.maxPostes); x.rdQueda = r(A.quedaMax); x.rdFases = A.fases || "1"; x.rdTipo = A.tipo || "subterranea";
return x;
},
lista: function () { var w = c(); return w ? w.ultimas(this._ops()) : []; },
previa: function () {
var w = c(), x = this._opDoForm(this._id || "previa"); if (!w || !x) return null;
var y = this._ops().concat([x]); try { return w.resolver(x, y); } catch (z) { return null; }
},
carregarArquivo: function (w, x) {
var y = d(); if (!y) { this._aviso(["Leitor IES/LDT não carregou (js/infilumies.js)."]); return false; }
var z = y.parse(x, w);
if (!z.ok) { this._aviso([f(z.erro || "Arquivo fotométrico inválido.")].concat(e(z.avisos))); return false; }
this._fot = z.fot; this._msg = ["Arquivo fotométrico \"" + w + "\" lido (" + z.fot.angV.length + " × " + z.fot.angH.length + " pontos, " + (z.fot.lm ? i(z.fot.lm, 0) + " lm" : "fluxo não informado") + ")."].concat(e(z.avisos)); this.render(); return true;
},
salvar: function () {
var w = c(), x = this._opDoForm(this._id); if (!x || w.valida(x) !== true) { this._aviso(["Faltam dados (eixo, espaçamento, recuo, altura, braço) ou há valor fora da faixa: nada foi criado."]); return false; }
this._enviar(x); this._id = x.id; this._msg = ["Iluminação " + f(x.nome || x.id) + " gravada (Ctrl+Z desfaz)."]; this._refrescar(); return true;
},
apagar: function (w) { this._enviar(c().opApagar(w)); if (String(this._id) === String(w)) this._id = null; this._refrescar(); },
editar: function (w) {
var x = this.lista().filter(function (y) { return String(y.id) === String(w); })[0]; if (!x) return false;
this._id = x.id; this._f = this._formDaOp(x); this._fot = x.fot || null; this.render(); return true;
},
novo: function () { this._id = null; this._f = q(); this._fot = null; this._msg = []; this.render(); },
memorial: function (w) {
var x = a.InfIlumMemorial, y = this.previa(); if (!x || !y || !y.ok) { this._aviso(["Complete o projeto (eixo, espaçamento, recuo, altura, braço) para gerar o memorial."]); return false; }
var z = x.gerar({ ilum: y }, {}); if (!z.ok) { this._aviso([z.motivo]); return false; }
if (w !== false) { try { var A = a.open("", "_blank"); if (A) { A.document.write(z.html); A.document.close(); } else this._baixar("memorial-iluminacao.html", z.html, "text/html"); } catch (B) { this._baixar("memorial-iluminacao.html", z.html, "text/html"); } }
this._msg = ["Memorial gerado: " + z.pendencias.length + " pendência(s) listada(s)."]; this.render(); return z;
},
pranchas: function () {
var w = a.InfIlumPranchas, x = this.previa(); if (!w || !x || !x.ok) { this._aviso(["Complete o projeto para gerar as pranchas."]); return false; }
var y = w.gerar({ ilum: x }, { codigo: "ILU-" + f(this._id || "NOVO").slice(-4).toUpperCase(), revisao: "R00" });
if (!y.ok) { this._aviso(y.avisos); return false; }
var z = a.SvgPdf; if (!z) { this._aviso(["O gerador de PDF (js/svgpdf.js) não carregou."]); return false; }
this._baixar("pranchas-iluminacao-" + f(this._id || "novo") + ".pdf", z.pdf(y.folhas.map(function (A) { return A.svg; }), { titulo: "Iluminação viária" }), "application/pdf");
this._msg = ["Pranchas geradas: " + y.folhas.length + " folha(s)."].concat(e(y.avisos)); this.render(); return y;
},
_aviso: function (w) { this._msg = e(w); j(e(w)[0] || "", "erro"); this.render(); },
_refrescar: function () { var w = this; if (this._painel) { this.render(); setTimeout(function () { if (w._painel) w.render(); }, 80); } },
anotarPlanta: function () {
var w = [], x = k();
try {
this.resolvidos(x).forEach(function (y) {
var z = [], A = [], B = y.postes.postes, C = Math.max(1, Math.ceil(B.length / 40));
B.forEach(function (D, E) {
z.push(D.x - 0.4, D.z, D.x + 0.4, D.z, D.x, D.z - 0.4, D.x, D.z + 0.4, D.x, D.z, D.lx, D.lz);
if (E % C === 0) A.push([D.x, D.z + (D.lado === "D" ? 1.4 : -1.0), "P" + D.n]);
});
if (B.length) A.push([B[0].x, B[0].z - 3, f(y.nome) + " — " + B.length + " postes" + (y.fotometria && y.fotometria.ok && y.fotometria.grade[0] ? " — Emed " + i((y.fotometria.grade[0].mantido || y.fotometria.grade[0].ini).Emed, 1) + " lx" : "")]);
w.push({ id: "inf-ilum-" + y.id, seg: z, tx: A });
});
} catch (y) { }
return w;
},
registrarQto: function (w, x) {
var y = 0; if (!w || !x) return y;
this.resolvidos(w).forEach(function (z) {
var A = z.rede && z.rede.quantitativos || {}, B = "IFCBUILDINGELEMENTPROXY", C = "ilum-" + z.id, D = { postes: z.postes.postes.length, luminarias: z.postes.postes.length, cabo: A.cabo_m || 0, eletroduto: A.eletroduto_m || 0, reles: A.reles || 0, contagem: z.postes.postes.length };
x.tipos[B] = (x.tipos[B] || 0) + 1; x.qto[C] = D;
x.elementos.push({ id: C, uid: "edit:" + C, mid: "edit", arquivo: x.nome, tipo: B, nome: "Iluminação viária — " + f(z.nome) + " (" + C + ")", etapa: null, codOrc: null, qto: D, disciplina: "arquitetura" });
x.nEl++; y++;
});
return y;
},
_cotaDe: function (w, x, y, z) {
try {
if (w && w.G && w.G.ok && a.InfEixoPerfil) { var A = a.InfEixoPerfil.cota(w.G, z); if (A != null && isFinite(A)) return A; }
if (w && w.S && a.BimTerreno && a.BimTerreno.cota) { var B = a.BimTerreno.cota(w.S, x, y); if (B != null && isFinite(B)) return B; }
} catch (C) {}
return 0;
},
desenhar3d: function (w, x, y) {
var z = this.resolvidos(y); this._T3 = x; this._grp0 = w; if (!z.length || !x || !w) return;
var A = new x.Group(); A.name = "inf-iluminacao"; A.userData.infIluminacao = true; w.add(A);
var B = new x.MeshLambertMaterial({ color: 0x6b7280 }), C = new x.MeshLambertMaterial({ color: 0xfacc15, emissive: 0x806000 }), D = this, E = this.eixos();
function F(G) { G.raycast = function () {}; return G; }
try {
z.forEach(function (G) {
var H = E.filter(function (K) { return String(K.eixo.id) === String(G.op.eixoId); })[0] || null, I = G.op.altura, J = 0;
G.postes.postes.forEach(function (K) {
if (J++ > 600) return; var L = D._cotaDe(H, K.x, K.z, K.s);
var M = new x.Mesh(new x.CylinderGeometry(0.1, 0.14, I, 12), B); M.position.set(K.x, L + I / 2, K.z); A.add(F(M));
var N = K.lx - K.x, O = K.lz - K.z, P = Math.sqrt(N * N + O * O);
if (P > 0.05) { var Q = new x.Mesh(new x.BoxGeometry(P, 0.06, 0.06), B); Q.position.set((K.x + K.lx) / 2, L + I, (K.z + K.lz) / 2); Q.rotation.y = -Math.atan2(O, N); A.add(F(Q)); }
var R = new x.Mesh(new x.BoxGeometry(0.7, 0.1, 0.28), C); R.position.set(K.lx, L + I - 0.05, K.lz); R.rotation.y = -Math.atan2(O, N); A.add(F(R));
});
});
} catch (G) { }
},
fechar: function () { if (a.InfJanela && this._painel) a.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
abrirPainel: function (w) {
var x = a.document; if (!x) return false; if (w != null) this.editar(w);
if (this._painel && a.InfJanela && a.InfJanela.destacada(this._painel)) { this.render(); return true; }
if (!this._painel) { var y = this._el("div", { id: "inf-ilum-painel", style: "position:fixed;right:14px;top:96px;width:720px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:1000;font-size:12px" }); x.body.appendChild(y); this._painel = y; }
this.render(); return true;
},
_campo: function (w, x, y, z, A) {
var B = this, C = this._el.bind(this), D = this._f, E;
if (A) E = C("select", { "data-ilum-campo": x, style: "min-width:74px;padding:2px 3px;border:1px solid #9ca3af;border-radius:3px" }, A.map(function (F) { var G = C("option", { value: F[0], texto: F[1] }); if (String(D[x]) === String(F[0])) G.setAttribute("selected", "selected"); return G; }));
else E = C("input", { type: "text", "data-ilum-campo": x, value: D[x], style: "width:" + (y || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" });
E.onchange = function () { D[x] = E.value; B.render(); };
return C("label", { title: z || "", style: "display:inline-flex;flex-direction:column;gap:1px;margin:3px 8px 3px 0;color:#374151" }, [C("span", { texto: w }), E]);
},
_svgGrade: function (w, x) {
var y = this._painel.ownerDocument, z = "http://www.w3.org/2000/svg", A = y.createElementNS(z, "svg"), B = Math.max(320, Math.min(660, (this._painel.clientWidth || 720) - 40)), C = [], D = [];
w.grade.forEach(function (Q) { Q.celulas.forEach(function (R) { var S = x ? R.E * w.fm : R.E; C.push(S); D.push({ g: Q, c: R, v: S }); }); });
var E = Math.min.apply(null, C), F = Math.max.apply(null, C), G = (F - E) / m.length || 1, H = w.grade[0], I;
var J = H.nl, K = w.grade.reduce(function (Q, R) { return Q + R.no; }, 0), L = (B - 20) / J, M = Math.max(8, Math.min(26, 200 / Math.max(K, 1))); I = Math.round(K * M + 14 * w.grade.length + 26);
A.setAttribute("width", B); A.setAttribute("height", I); A.setAttribute("viewBox", "0 0 " + B + " " + I); A.setAttribute("data-ilum-grade", "1"); A.style.cssText = "background:#fafafa;border:1px solid #e5e7eb;max-width:100%";
function N(Q, R, S) { var T = y.createElementNS(z, Q), U; for (U in R) T.setAttribute(U, R[U]); (S || A).appendChild(T); return T; }
var O = 4;
w.grade.forEach(function (Q) {
Q.celulas.forEach(function (S, T) { var U = Math.floor(T / Q.no), V = T % Q.no, W = x ? S.E * w.fm : S.E, X = Math.min(m.length - 1, Math.floor((W - E) / G)); N("rect", { x: 10 + U * L, y: O + (Q.no - 1 - V) * M, width: L + 0.5, height: M + 0.5, fill: m[X], "data-lux": i(W, 2) }); });
var R = N("text", { x: 12, y: O + Q.no * M + 10, "font-size": 9, fill: "#374151" }); R.textContent = Q.rotulo + " (" + Q.no + " × " + Q.nl + " pontos)"; O += Q.no * M + 14;
});
var P = 10; m.forEach(function (Q, R) { N("rect", { x: P, y: I - 14, width: 14, height: 9, fill: Q }); var S = N("text", { x: P + 16, y: I - 6, "font-size": 8, fill: "#374151" }); S.textContent = i(E + R * G, 1) + "-" + i(E + (R + 1) * G, 1); P += Math.max(70, (B - 20) / m.length); });
return A;
},
render: function () {
var w = this, x = this._painel, y = c(); if (!x || !y) return;
var z = x.scrollTop, A = this._f, B = this._el.bind(this); x.innerHTML = "";
try { if (a.InfJanela) a.InfJanela.adotar(x, { tipo: "inf-ilum", titulo: "Iluminação viária", rolar: true, aoFechar: function () { w.fechar(); }, aoRedimensionar: function () { if (w._painel) w.render(); } }); } catch (U) {}
var C = B("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;flex-wrap:wrap" }); C.appendChild(B("b", { texto: "Iluminação viária" }));
var D = this.lista(), E = B("select", { "data-ilum-sel": "1", style: "max-width:240px", onchange: function () { if (E.value === "") w.novo(); else w.editar(E.value); } }, [B("option", { value: "", texto: "— novo projeto —" })].concat(D.map(function (U) { var V = B("option", { value: U.id, texto: f(U.nome) || U.id }); if (String(U.id) === String(w._id)) V.setAttribute("selected", "selected"); return V; })));
C.appendChild(E); x.appendChild(C);
var F = B("div", { style: "padding:10px 12px" }); x.appendChild(F);
F.appendChild(B("div", { style: "color:#6b7280;margin-bottom:6px", texto: "O arquivo fotométrico, o fator de manutenção, os requisitos e os dados da rede são DADOS DO PROJETISTA: o campo vazio vira \"pendente\" no resultado, nunca um valor assumido. A NBR 5101 não está na biblioteca: o resultado é \"não verificado contra a norma\"." }));
var G = this.eixos(); if (!A.eixoId && G.length) A.eixoId = String(G[0].eixo.id);
F.appendChild(B("h4", { style: "margin:8px 0 2px", texto: "1. Eixo, disposição e postes" }));
var H = B("div", null);
H.appendChild(B("label", { style: "display:inline-flex;flex-direction:column;margin-right:8px" }, [B("span", { texto: "Eixo da via" }), B("select", { "data-ilum-eixo": "1", onchange: function () { A.eixoId = this.value; w.render(); } }, G.map(function (U) { var V = B("option", { value: U.eixo.id, texto: f(U.eixo.nome) || U.eixo.id }); if (String(U.eixo.id) === String(A.eixoId)) V.setAttribute("selected", "selected"); return V; }))]));
H.appendChild(this._campo("Disposição", "disposicao", 0, "", [["unilateral", "Unilateral"], ["bilateral", "Bilateral"], ["alternada", "Alternada"]]));
H.appendChild(this._campo("Lado (1º poste)", "lado", 0, "Esquerda ou direita no sentido das estacas crescentes", [["E", "Esquerdo"], ["D", "Direito"]]));
H.appendChild(this._campo("Estaca inicial (m)", "s0", 60, "Vazio = início do eixo")); H.appendChild(this._campo("Estaca final (m)", "s1", 60, "Vazio = fim do eixo"));
n.slice(0, 8).forEach(function (U) { H.appendChild(w._campo(U[0], U[1], U[2], U[3])); }); F.appendChild(H);
if (!G.length) F.appendChild(B("div", { style: "color:#b00020", texto: "Nenhum eixo de via no projeto. Crie o eixo (aba Terreno › Eixos e greides)." }));
var I = B("textarea", { "data-ilum-evitar": "1", rows: "3", style: "width:300px;font-size:11px", placeholder: "x; z; raio (m) — um por linha: acessos de lote e árvores a evitar" }); I.value = A.evitar; I.onchange = function () { A.evitar = I.value; w.render(); };
F.appendChild(B("div", null, [B("label", { style: "display:inline-flex;flex-direction:column;color:#374151" }, [B("span", { texto: "Pontos a evitar (acessos e árvores): o poste anda até o máximo informado e avisa" }), I])]));
F.appendChild(B("h4", { style: "margin:10px 0 2px", texto: "2. Larguras, grade e manutenção" }));
var J = B("div", null); n.slice(8).forEach(function (U) { J.appendChild(w._campo(U[0], U[1], U[2], U[3])); }); F.appendChild(J);
F.appendChild(B("h4", { style: "margin:10px 0 2px", texto: "3. Luminária (arquivo fotométrico IES ou LDT)" }));
var K = B("input", { type: "file", accept: ".ies,.ldt,.IES,.LDT", "data-ilum-arquivo": "1" });
K.onchange = function () { var U = K.files && K.files[0]; if (!U) return; var V = new a.FileReader(); V.onload = function () { w.carregarArquivo(U.name, String(V.result)); }; V.readAsText(U); };
F.appendChild(B("div", null, [K, B("span", { style: "margin-left:8px;color:#374151", texto: this._fot ? "Carregado: " + this._fot.nome + " (" + (this._fot.lm ? i(this._fot.lm, 0) + " lm" : "sem fluxo") + (this._fot.pot ? ", " + i(this._fot.pot, 0) + " W" : "") + ")" : "Nenhum arquivo: sem ele o cálculo fica pendente." })]));
F.appendChild(B("h4", { style: "margin:10px 0 2px", texto: "4. Requisitos informados (NBR 5101 não conferida)" }));
var L = B("div", null); o.forEach(function (U) { L.appendChild(w._campo(U[0], U[1], U[2], U[3])); }); F.appendChild(L);
F.appendChild(B("h4", { style: "margin:10px 0 2px", texto: "5. Rede (dados da concessionária)" }));
var M = B("div", null); p.forEach(function (U) { M.appendChild(w._campo(U[0], U[1], U[2], U[3])); });
M.appendChild(this._campo("Fases", "rdFases", 0, "", [["1", "Monofásico"], ["3", "Trifásico"]])); M.appendChild(this._campo("Rede", "rdTipo", 0, "", [["subterranea", "Subterrânea"], ["aerea", "Aérea"]])); F.appendChild(M);
var N = this.previa(); F.appendChild(B("h4", { style: "margin:10px 0 2px", texto: "6. Resultado" }));
var O = B("div", { "data-ilum-resultado": "1", style: "padding:8px;background:#f3f6fa;border-radius:4px;line-height:1.55" }); F.appendChild(O);
if (!N || !N.ok) { O.appendChild(B("div", { texto: "Preencha o eixo, o espaçamento, o recuo, a altura e o braço para ver os postes." })); e(N && N.pendencias).slice(0, 3).forEach(function (U) { O.appendChild(B("div", { style: "color:#b00020", texto: U })); }); }
else {
O.appendChild(B("div", { texto: N.postes.postes.length + " postes (" + f(N.op.disposicao) + "), espaçamento " + i(N.op.espacamento, 2) + " m, H " + i(N.op.altura, 2) + " m." }));
var P = N.fotometria;
if (P && P.ok) {
var Q = !!P.fm;
P.grade.forEach(function (U) { var V = U.mantido || U.ini; if (V) O.appendChild(B("div", { texto: U.rotulo + (Q ? " (mantido)" : " (inicial)") + ": Emed " + i(V.Emed, 2) + " lx · Emin " + i(V.Emin, 2) + " · Emax " + i(V.Emax, 2) + " · U0 " + i(V.U0, 3) + " · Emin/Emax " + i(V.Uh, 3) })); });
[P.verificacao.pista, P.verificacao.calcE, P.verificacao.calcD].forEach(function (U) { if (U) e(U.linhas).forEach(function (V) { O.appendChild(B("div", { style: "color:" + (U.status === "atende-informado" ? "#047857" : (U.status === "nao-atende-informado" ? "#b00020" : "#92400e")), texto: "• " + V })); }); });
F.appendChild(this._svgGrade(P, Q));
}
var R = N.rede; if (R && R.ok && R.quantitativos) { var S = R.quantitativos; O.appendChild(B("div", { style: "margin-top:4px", texto: "Rede: " + R.circuitos.length + " circuito(s) · " + S.postes + " postes/braços/luminárias · " + S.reles + " relé(s) · cabo " + i(S.cabo_m, 2) + " m · eletroduto " + i(S.eletroduto_m, 2) + " m" + (R.dados ? " · queda máx. " + i(Math.max.apply(null, R.circuitos.map(function (U) { return U.dUpct; })), 2) + " %" : "") })); }
e(N.pendencias).forEach(function (U) { O.appendChild(B("div", { style: "color:#b00020", texto: "pendente: " + U.replace(/^pendente:\s*/, "") })); });
e(N.avisos).forEach(function (U) { O.appendChild(B("div", { style: "color:#92400e", texto: "• " + U })); });
}
var T = B("div", { style: "margin-top:10px;display:flex;gap:6px;flex-wrap:wrap" });
[[this._id ? "Atualizar projeto" : "Criar projeto", function () { w.salvar(); }, "data-ilum-salvar"], ["Memorial", function () { w.memorial(); }, "data-ilum-memorial"], ["Pranchas (PDF)", function () { w.pranchas(); }, "data-ilum-pranchas"]].forEach(function (U) { T.appendChild(B("button", { type: "button", style: "padding:4px 10px;cursor:pointer", texto: U[0], onclick: U[1] })); T.lastChild.setAttribute(U[2], "1"); });
if (this._id) T.appendChild(B("button", { type: "button", "data-ilum-apagar": "1", style: "padding:4px 10px;cursor:pointer;background:#7f1d1d;color:#fff;border:0;border-radius:4px", texto: "Apagar", onclick: function () { if (!a.confirm || a.confirm("Apagar o projeto de iluminação?")) w.apagar(w._id); } }));
T.appendChild(B("button", { type: "button", "data-fechar": "1", style: "padding:4px 10px;cursor:pointer", texto: "Fechar", onclick: function () { w.fechar(); } })); F.appendChild(T);
this._msg.forEach(function (U) { F.appendChild(B("div", { style: "color:#374151;margin-top:4px", texto: U })); });
x.scrollTop = z;
}
};
function v() { return (u._painel && u._painel.ownerDocument) || a.document; }
u._doc = v;
a.InfIlumUI = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
