/*RA:171b392e1e1f746c657bd0aedf49d429:bce65ef3d2b210bf5edeb397ce6538be*/
(function (a) {
"use strict";
function b() { return a.BimPrecisao; }
function c() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (q) { return false; } }
function d(q) { return b().fmtM(q); }
function e(q) { return String(q == null ? "" : q).replace(/[&<>"]/g, function (r) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[r]; }); }
var f = "orcapro:bim:precisao:v1";
var g = { fim: "var(--verde)", intersecao: "var(--vermelho)", meio: "var(--amarelo)", centro: "var(--aco)", perpendicular: "var(--aco)",
extensao: "var(--amarelo)", eixo: "var(--aco)", proximo: "var(--texto-fraco)", grade: "var(--texto-fraco)",
centroide: "var(--aco)", quadrante: "var(--verde)", insercao: "var(--aco)", no: "var(--aco)", aparente: "var(--vermelho)",
paralelo: "var(--amarelo)", tangente: "var(--verde)", rastreamento: "var(--amarelo)", vertice: "var(--verde)", aresta: "var(--texto-fraco)", face: "var(--texto-fraco)" };
var h = {
mover: ["sel", "base", "destino"], copiar: ["sel", "base", "destino"], espelhar: ["sel", "eixo1", "eixo2"],
girar: ["sel", "centro", "ref", "final"], matriz: ["sel", "base", "destino"], cota: ["p1", "p2", "pos"],
alinhar: ["linhaRef", "linhaAlvo"], deslocar: ["alvoD"], aparar: ["pecaA", "pecaB"], "aparar-varios": ["linhaRef", "alvoV"],
dividir: ["pontoDiv"], fixar: ["pecaF"], desafixar: ["pecaF"], similar: ["fonte", "pS1", "pS2"], "corresp-tipo": ["fonte", "alvoT"],
escala: ["sel", "baseE"], juntas: ["canto"], "alternar-uniao": ["pecaU1", "pecaU2"], "unir-geo": ["pecaU1", "pecaU2"], "desunir-geo": ["pecaU1", "pecaU2"],
pintar: ["face"], "dividir-face": ["face"], "remover-pintura": ["face"]
};
var i = { destino: 1, eixo2: 1, p2: 1, ref: 1, final: 1 };
var j = { pecaA: 1, pecaB: 1, alvoV: 1, alvoD: 1, pontoDiv: 1, pecaF: 1 };
var k = { linhaRef: 1, linhaAlvo: 1, alvoD: 1, pecaA: 1, pecaB: 1, alvoV: 1, pontoDiv: 1, pecaF: 1, fonte: 1, pS1: 1, pS2: 1, alvoT: 1, baseE: 1, canto: 1, pecaU1: 1, pecaU2: 1, face: 1 };
var l = {
sel: "Clique no elemento criado no OrçaPRO (Ctrl soma outro; Enter segue).",
base: "Clique o PONTO BASE.", destino: "Clique o destino — ou digite a distância (Tab: ângulo) e Enter.",
eixo1: "Clique o 1º ponto do EIXO do espelho.", eixo2: "Clique o 2º ponto do eixo — ou digite o ângulo do eixo e Enter.",
centro: "Clique o CENTRO do giro.", ref: "Digite o ângulo e Enter — ou clique a direção de referência.", final: "Clique a direção final — ou digite o ângulo e Enter.",
p1: "clique o 1º ponto.", p2: "Clique o 2º ponto — ou digite o comprimento (Tab: ângulo) e Enter.", pos: "Clique onde passa a linha da cota (Enter: 0,50 m ao lado).",
linhaRef: "Clique a LINHA DE REFERÊNCIA (face, eixo da parede, eixo da grade, eixo do tubo, eixo ou face da peça, ponto de ligação).", linhaAlvo: "Clique a linha da peça que vai encostar na referência (aparelho, caixa, ralo, tubo: o que está ligado acompanha). Esc sai.",
alvoD: "Clique na parede ou viga, do lado para onde vai o deslocamento (a distância está na barra de opções).",
pecaA: "Clique o 1º tubo, ou a 1ª parede (ou viga) no trecho que FICA.", pecaB: "Clique a 2ª no trecho que FICA — as duas vão até o canto.",
alvoV: "Clique cada parede/viga que vai até a referência (o lado clicado fica). Esc termina.",
pontoDiv: "Clique na parede ou viga onde ela se divide.", pecaF: "Clique na peça.",
fonte: "Clique na peça de ORIGEM.", pS1: "Clique o 1º ponto da peça nova.", pS2: "Clique o 2º ponto.",
alvoT: "Clique cada peça que passa a ser do tipo da origem. Esc termina.", baseE: "Clique o PONTO BASE da escala (o fator está na barra de opções).",
canto: "Clique perto do canto de duas paredes.", pecaU1: "Clique perto do canto de duas paredes, ou na 1ª peça.", pecaU2: "Clique na 2ª peça.",
face: "Clique na FACE da parede (ou da laje)."
};
var m = { mover: "Mover", copiar: "Copiar", espelhar: "Espelhar", girar: "Girar", matriz: "Matriz", cota: "Cota alinhada",
alinhar: "Alinhar", deslocar: "Deslocamento", aparar: "Aparar/estender para canto", "aparar-varios": "Aparar/estender vários", dividir: "Dividir elemento",
fixar: "Fixar", desafixar: "Desafixar", similar: "Criar similar", "corresp-tipo": "Igualar tipo", escala: "Escala",
juntas: "Juntas de parede", "alternar-uniao": "Alternar ordem de união", "unir-geo": "Unir geometria", "desunir-geo": "Desunir geometria",
pintar: "Pintar", "dividir-face": "Dividir face", "remover-pintura": "Remover pintura" };
var n = [["topo", "Topo"], ["esquadria", "Meia-esquadria"], ["quadrado", "Esquadrar"]];
function o() { return a.BimPintar || null; }
var p = {
parTecla: function (q, r, s, t) {
var u = (r < 1200 ? String(q || "") : "") + String(s).toUpperCase(), v = u.slice(-2), w = !!(t && t[v]);
return { buffer: w ? "" : u, par: v, doOutro: w };
},
montar: function (q) {
var r = q.THREE, s = q.S, t = q.edit;
var u = { snapOn: true, tipos: {}, grade: 0.10, sel: [], passo: null, pts: [], copiaEsp: true, copiaGir: false,
mat: { tipo: "linear", n: 3, graus: 360 }, ult: null, geo: null, geoExc: "", tecla: "", teclaT: 0, arrasto: null, cotasTmp: [],
p4: { desl: 0.15, deslCopia: true, juntaModo: "topo", fator: 2, material: "Pintura acrílica", codigo: "", rev: null, ate: null, de: null, barrado: 1.5, ref: null, a: null, fonte: null, pts: [] } };
b().TIPOS.forEach(function (Qb) { u.tipos[Qb] = true; });
function v() { var Qb = a.BimBarraOpcoes; return Qb && typeof Qb.precisao === "function" ? Qb : null; }
var w = null;
function x() {
var Qb = v(); if (!Qb) return false;
var Rb = Qb.precisao(); u.snapOn = !!Rb.snap;
b().TIPOS.forEach(function (Sb) { u.tipos[Sb] = Rb.tipos[Sb] !== false; });
u.tipos.grade = !!Rb.grade && Rb.tipos.grade !== false; u.grade = +Rb.passo;
A();
return true;
}
if (!x()) { try { var y = JSON.parse(a.localStorage.getItem(f) || "null"); if (y) { if (y.tipos) Object.keys(y.tipos).forEach(function (Qb) { if (Qb in u.tipos) u.tipos[Qb] = !!y.tipos[Qb]; }); if (y.grade >= 0) u.grade = +y.grade; if (y.snapOn === false) u.snapOn = false; } } catch (Qb) {} }
function z() {
var Qb = v();
if (Qb) {
var Rb = { snap: u.snapOn, tipos: u.tipos, grade: !!u.tipos.grade && u.grade > 0 };
if (u.grade > 0) Rb.passo = u.grade;
Qb.precisaoMudar(Rb); x(); return;
}
try { a.localStorage.setItem(f, JSON.stringify({ tipos: u.tipos, grade: u.grade, snapOn: u.snapOn })); } catch (Sb) {}
}
function A() {
if (w || !v() || !v().assinar) return;
try {
w = v().assinar(function () {
if (s.alive === false) { w(); return; }
x(); u.geo = null;
if (N.style.display === "block") Ha();
if (!u.snapOn) { try { q.marcaEsconder(); fa(S); } catch (Qb) {} }
});
} catch (Qb) { w = null; }
}
function B() { return c() && t.on && s.alive !== false; }
function C() { return q.host(); }
function D() { return q.camera(); }
function E(Qb, Rb) { return new r.Vector3(Qb.x, Rb == null ? t.base : Rb, Qb.z); }
function F(Qb) { if (q.hint) q.hint(Qb); }
function G() { return a.BimCotaRapida || null; }
function H(Qb) { return Qb + (++t.seq); }
function I() { return t.estado || (a.BimEdit ? a.BimEdit.aplicar(t.ops) : { caixas: [] }); }
function J() { return h[t.sub] ? t.sub : null; }
function K(Qb, Rb, Sb) { var Tb = document.createElement(Qb); if (Rb) Tb.className = Rb; if (Sb != null) Tb.innerHTML = Sb; return Tb; }
var L = K("div", "bp-digita");
L.setAttribute("data-bp", "digita");
L.innerHTML = '<span class="bp-vivo" data-bp="vivo"></span>' +
'<label data-bp="l-comp">Comprimento <input data-bp="comp" inputmode="decimal" autocomplete="off" aria-label="Comprimento em metros"></label>' +
'<label data-bp="l-ang">Ângulo <input data-bp="ang" inputmode="decimal" autocomplete="off" aria-label="Ângulo em graus"></label>';
var M = K("div", "bp-opcoes"); M.setAttribute("data-bp", "opcoes");
var N = K("div", "bp-snaps"); N.setAttribute("data-bp", "snaps");
var O = K("div", "bp-camada"); O.setAttribute("data-bp", "camada");
function P() {
var Qb = C(); if (!Qb) return;
[L, N, O].forEach(function (Tb) { if (Tb.parentNode !== Qb) Qb.appendChild(Tb); });
var Rb = (a.BimBarraOpcoes && a.BimBarraOpcoes.substituiPainel && a.BimBarraOpcoes.substituiPainel()) ? a.BimBarraOpcoes.slot() : null;
var Sb = Rb || Qb; if (M.parentNode !== Sb) Sb.appendChild(M);
}
var Q = L.querySelector('[data-bp="comp"]'), R = L.querySelector('[data-bp="ang"]');
var S = new r.Group(); S.name = "precisao-aux"; S.renderOrder = 997; q.scene.add(S);
var T = new r.Group(); T.name = "precisao-cotas"; q.scene.add(T);
var U = new r.Group(); U.name = "precisao-selecao"; q.scene.add(U);
var V = new r.Group(); V.name = "p4-pinturas"; q.scene.add(V);
var W = new r.Group(); W.name = "acab-pisos"; q.scene.add(W);
var X = new r.LineBasicMaterial({ color: 0x2effa0, depthTest: false, transparent: true, opacity: 0.95 });
var Y = new r.LineBasicMaterial({ color: 0x2fbf71, depthTest: false, transparent: true, opacity: 0.95 });
var Z = new r.LineDashedMaterial({ color: 0xd99a1e, depthTest: false, dashSize: 0.15, gapSize: 0.1, transparent: true, opacity: 0.9 });
var _ = new r.LineBasicMaterial({ color: 0x3fb5e5, depthTest: false, transparent: true, opacity: 0.95 });
var $ = new r.LineBasicMaterial({ color: 0x1f6fb2, depthTest: false });
var aa = new r.LineDashedMaterial({ color: 0x1f6fb2, depthTest: false, dashSize: 0.1, gapSize: 0.06, transparent: true, opacity: 0.85 });
var ba = new r.Group(); ba.name = "pintar-realce"; q.scene.add(ba);
var ca = new r.MeshBasicMaterial({ color: 0x2effa0, transparent: true, opacity: 0.3, side: r.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
var da = { chave: "", st: null, ctx: null, previa: null }, ea = K("div", "bp-alvo"); ea.setAttribute("data-bp", "alvo"); ea.style.display = "none";
function fa(Qb) { Qb.children.slice().forEach(function (Rb) { Qb.remove(Rb); if (Rb.geometry && !(Rb.geometry.userData && Rb.geometry.userData._guardada)) Rb.geometry.dispose(); if (Rb.material && Rb.material.map && !(Rb.material.userData && Rb.material.userData.acab)) { Rb.material.map.dispose(); Rb.material.dispose(); } }); }
function ga(Qb, Rb, Sb) {
if (!Qb.length) return null;
var Tb = []; Qb.forEach(function (Vb) { Tb.push(E(Vb[0], Sb), E(Vb[1], Sb)); });
var Ub = new r.LineSegments(new r.BufferGeometry().setFromPoints(Tb), Rb);
if (Rb.isLineDashedMaterial) Ub.computeLineDistances();
Ub.renderOrder = 998; Ub.frustumCulled = false; return Ub;
}
var ha = new r.LineBasicMaterial({ color: 0xf59e0b, depthTest: false, transparent: true, opacity: 0.95 });
function ia() { return a.BimVinculosUI || null; }
function ja(Qb, Rb, Sb, Tb, Ub) {
var Vb = ia(), Wb = (Vb && Qb) ? Vb.gravar(I(), Qb, { evento: Sb, novoId: H, semInst: !!(Tb && Tb.length) }) : { op: Qb, res: null };
q.op(Tb && Tb.length ? b().juntarOps(Wb.op, Tb) : Wb.op);
if (Vb && Qb) Vb.falar(Wb.res, (Rb || "") + (Wb.sozinho ? " (Alt: só esta peça)" : ""), F); else if (Rb) F(Rb + " (Ctrl+Z desfaz).");
if (Ub && Ub.length) F((Rb || "") + " · " + Ub.join(" ") + " (Ctrl+Z desfaz tudo).");
return Wb.res;
}
function ka() {
var Qb = a.HidTransformar; if (!Qb || !Qb.idsInstalacao) return [];
var Rb = []; try { Rb = (a.BIM && a.BIM.selecao ? a.BIM.selecao().uids : []) || []; } catch (Sb) { Rb = []; }
return Rb.length ? Qb.idsInstalacao(I(), Rb) : [];
}
function la() { var Qb = ka(), Rb = []; try { Rb = a.BIM && a.BIM.editarOps ? a.BIM.editarOps() : []; } catch (Sb) { Rb = []; } return Qb.length ? { inst: Qb, avaliarFam: q.avaliar, ops: Rb } : null; }
function ma(Qb, Rb, Sb) { return ja(Qb.principal !== undefined ? Qb.principal : Qb.op, Rb, Sb, Qb.extra, Qb.avisos); }
function na(Qb, Rb, Sb, Tb) {
var Ub = a.BimFechar;
if (!Ub || !Ub.encaixar || typeof Rb !== "string" || (Tb && Tb.altKey)) return { x: Sb.x, z: Sb.z, nota: "" };
var Vb = 0.15; try { if (Tb && isFinite(Tb.clientX)) Vb = qa(Tb); } catch (Xb) {}
var Wb = null; try { Wb = Ub.encaixar(I(), Qb, Rb, { x: Sb.x, z: Sb.z }, { raio: Vb }); } catch (Xb) { Wb = null; }
if (!Wb) return { x: Sb.x, z: Sb.z, nota: "" };
return { x: Wb.x, z: Wb.z, nota: Wb.dist > 0.002 ? " — encaixou no canto (" + (Wb.tipo === "T" ? "face da outra parede" : "encontro dos eixos") + ")" : "" };
}
function oa(Qb, Rb, Sb, Tb) {
var Ub = ia(); if (!Ub) return null;
var Vb = Ub.previa(Qb, Rb, Sb); if (!Vb) return null;
var Wb = [], Xb = [];
Ub.linhas(Vb, Tb).forEach(function (_b) {
if (_b.k === "parede") Ub.contorno(_b).forEach(function ($b) { Wb.push($b); });
else Xb.push(new r.Vector3(_b.a[0], _b.a[1], _b.a[2]), new r.Vector3(_b.b[0], _b.b[1], _b.b[2]));
});
var Yb = ga(Wb, ha, t.base + 0.035); if (Yb) S.add(Yb);
if (Xb.length) { var Zb = new r.LineSegments(new r.BufferGeometry().setFromPoints(Xb), ha); Zb.renderOrder = 998; Zb.frustumCulled = false; S.add(Zb); }
return Vb;
}
function pa() {
var Qb = (u.arrasto ? [u.arrasto.id] : []).join("|");
var Rb = !u.arrasto && !!(v() && v().querEixos && v().querEixos(t.sub)), Sb = Qb + "|" + (Rb ? "E" : "");
if (!u.geo || u.geoExc !== Sb) { u.geo = b().geometria(I(), { excluir: Qb ? Qb.split("|") : [], avaliar: q.avaliar, eixos: Rb }); u.geoExc = Sb; }
return u.geo;
}
function qa(Qb) {
var Rb = q.planoPonto(Qb.clientX, Qb.clientY), Sb = q.planoPonto(Qb.clientX + q.raio(Qb), Qb.clientY);
return Rb && Sb ? Math.max(0.005, Math.min(2, Rb.distanceTo(Sb))) : 0.2;
}
function ra() {
var Qb = J();
if (!Qb) return (t.p1 && /^(parede|viga|laje|cobertura)$/.test(t.sub)) ? { x: t.p1.x, z: t.p1.z } : null;
if ((u.passo === "destino" || u.passo === "eixo2" || u.passo === "p2") && u.pts[0]) return u.pts[0];
if ((u.passo === "ref" || u.passo === "final") && u.pts[0]) return u.pts[0];
return null;
}
function sa(Qb, Rb) {
var Sb = q.planoPonto(Qb.clientX, Qb.clientY); if (!Sb) return null;
x();
var Tb = { x: Sb.x, z: Sb.z }, Ub = ra(), Vb = qa(Qb), Wb = null, Xb = false;
var Yb = [90]; try { Yb = v() ? v().precisao().inc : [90]; } catch (lc) {}
var Zb = !!(b().CENTRO_SUB && b().CENTRO_SUB[t.sub]);
var _b = [], $b = null;
if (u.snapOn) {
_b = b().snapTodos(Tb, pa(), { tol: Vb, tipos: u.tipos, ref: Ub, grade: u.tipos.grade ? u.grade : 0, paralelos: u.par, adquiridos: u.adq, incs: Yb, prefereCentro: Zb });
if (u.tipos.face && Rb && Rb.object && Rb.object.userData && Rb.object.userData.mid === "edit" && Rb.point) {
var ac = { p: { x: Math.round(Rb.point.x * 10000) / 10000, z: Math.round(Rb.point.z * 10000) / 10000 }, tipo: "face", y: Math.round(Rb.point.y * 10000) / 10000, d: 0, obj: Rb.object }, bc = _b.length;
for (var cc = 0; cc < _b.length; cc++) if (b().CLASSE[_b[cc].sub || _b[cc].tipo] >= 3) { bc = cc; break; }
_b.splice(bc, 0, ac);
}
$b = b().escolherCiclo(u.ciclo, _b, { x: Qb.clientX, y: Qb.clientY }, false);
Wb = $b.sn;
}
if (u.snapOn && (!Wb || b().CLASSE[Wb.sub || Wb.tipo] > 0) && Rb && Rb.object && Rb.object.userData && Rb.object.userData.mid !== "edit") {
var dc = q.snapMalha(Qb, Rb);
if (dc && dc.tipo && u.tipos[dc.tipo] !== false) { Wb = { p: { x: dc.p.x, z: dc.p.z }, tipo: dc.tipo, malha: true, obj: dc.obj, seg: dc.seg }; Xb = true; }
else if (u.tipos.face && !Wb && Rb.point) { Wb = { p: { x: Rb.point.x, z: Rb.point.z }, tipo: "face", malha: true, obj: Rb.object }; Xb = true; }
}
var ec = Wb ? { x: Wb.p.x, z: Wb.p.z } : Tb;
var fc = Ub && G() ? G().travaAngulo(Ub, Tb, G().dasTeclas(Qb)) : null;
u.travaRot = fc ? fc.rotulo : null;
if (fc && fc.tipo !== "orto") {
if (Qb) Qb._semAjuste = true;
var gc = fc.p.x - Ub.x, hc = fc.p.z - Ub.z, ic = Math.sqrt(gc * gc + hc * hc);
if (ic > 1e-9 && Wb && !Xb) { var jc = ((ec.x - Ub.x) * gc + (ec.z - Ub.z) * hc) / ic; ec = { x: Ub.x + gc / ic * jc, z: Ub.z + hc / ic * jc }; }
else ec = fc.p;
if (Wb && !Xb) Wb = { p: ec, tipo: Wb.tipo === "grade" ? "grade" : null };
}
else if ((Qb.shiftKey || (fc && fc.tipo === "orto")) && Ub) { ec = b().orto(Ub, ec); if (Wb && !Xb) Wb = { p: ec, tipo: Wb.tipo === "grade" ? "grade" : null }; }
else if (Ub && J() && i[u.passo] && v() && v().travar) {
var kc = v().travar(Ub, (!Wb || Wb.tipo === "grade") ? Tb : ec, { tipoSnap: Wb ? Wb.tipo : null });
if (kc.travado) { ec = kc.p; Wb = Wb && Wb.tipo === "grade" ? { p: ec, tipo: "grade" } : null; Xb = false; }
}
return { p: ec, sn: Wb, malha: Xb, tol: Vb, cur: Tb, lista: _b, tabIdx: $b ? $b.idx : 0, tabN: $b ? $b.n : 0, y: Wb && Wb.y != null && isFinite(Wb.y) ? Wb.y : null };
}
u.adq = []; u.par = []; u.adqCand = null; u.m2p = null; u.ciclo = {}; u.ult = null; u.ultE = null;
var ta = new r.Group(); ta.name = "precisao-adquiridos"; q.scene.add(ta);
function ua(Qb) { return Math.round(Qb.x * 1000) + ":" + Math.round(Qb.z * 1000); }
function va() {
fa(ta);
var Qb = [], Rb = 0.12;
u.adq.forEach(function (Tb) { Qb.push([{ x: Tb.x - Rb, z: Tb.z }, { x: Tb.x + Rb, z: Tb.z }], [{ x: Tb.x, z: Tb.z - Rb }, { x: Tb.x, z: Tb.z + Rb }]); });
u.par.forEach(function (Tb) { Qb.push([Tb.a, Tb.b]); });
var Sb = ga(Qb, Z, t.base + 0.015); if (Sb) ta.add(Sb);
}
function wa() { u.adq = []; u.par = []; if (u.adqCand && u.adqCand.t) clearTimeout(u.adqCand.t); u.adqCand = null; fa(ta); }
function xa(Qb) {
var Rb = Qb && Qb.sn;
function Sb() { if (u.adqCand && u.adqCand.t) clearTimeout(u.adqCand.t); u.adqCand = null; }
if (!Qb || Qb.malha || u.passo === "linhaRef" || u.passo === "linhaAlvo") { Sb(); return; }
var Tb = !!(Rb && Rb.tipo && b().CLASSE[Rb.sub || Rb.tipo] === 0), Ub = null;
if (!Tb && Qb.cur) {
var Vb = Infinity; (pa().segs || []).forEach(function (Yb) { if (Yb.k === "desenho") return; var Zb = b().distPontoSeg(Qb.cur, Yb.a, Yb.b); if (Zb <= Qb.tol && Zb < Vb) { Vb = Zb; Ub = Yb; } });
}
if (!Tb && !Ub) { Sb(); return; }
Rb = Rb || { tipo: "proximo" };
var Wb = Tb ? "p" + ua(Qb.p) : "s" + ua(Ub.a) + ua(Ub.b);
if (u.adqCand && u.adqCand.k === Wb) return;
Sb();
var Xb = { k: Wb, p: { x: Qb.p.x, z: Qb.p.z }, seg: Tb ? null : Ub };
Xb.t = setTimeout(function () {
if (!u.adqCand || u.adqCand.k !== Wb || s.alive === false) return;
u.adqCand = null;
if (Xb.seg) { if (u.tipos.paralelo) { u.par = [Xb.seg]; F("Linha de referência adquirida: o traço fica paralelo a ela quando você passa pela direção dela."); } }
else if (u.tipos.rastreamento) {
var Yb = -1; u.adq.forEach(function (Zb, _b) { if (ua(Zb) === ua(Xb.p)) Yb = _b; });
if (Yb >= 0) u.adq.splice(Yb, 1); else { u.adq.push(Xb.p); if (u.adq.length > 5) u.adq.shift(); }
F(Yb >= 0 ? "Ponto solto do rastreamento." : "Ponto adquirido: as guias (horizontal, vertical e nos ângulos do Orto) saem dele.");
}
va();
}, 500);
u.adqCand = Xb;
}
function ya(Qb) {
if (!u.m2p) return null;
u.m2p.pts.push({ x: Qb.x, z: Qb.z });
if (u.m2p.pts.length < 2) { F("Meio entre 2 pontos: agora o 2º ponto."); return true; }
var Rb = b().meio2p(u.m2p.pts[0], u.m2p.pts[1]); u.m2p = null;
F("Meio entre 2 pontos: " + d(Rb.x) + " ; " + d(Rb.z) + ".");
return Rb;
}
function za(Qb) {
fa(S);
if (!Qb || !Qb.sn || !Qb.sn.tipo) { q.marcaEsconder(); return; }
if (Qb.malha) { q.marca({ p: E(Qb.p), tipo: Qb.sn.tipo, obj: Qb.sn.obj, seg: Qb.sn.seg }); return; }
var Rb = []; if (Qb.y != null) Rb.push("cota " + d(Qb.y) + " m"); if (Qb.tabN > 1) Rb.push("Tab " + (Qb.tabIdx + 1) + "/" + Qb.tabN);
q.marca({ p: E(Qb.p, Qb.y), tipo: Qb.sn.tipo, editor: true, cor: g[Qb.sn.tipo], extra: Rb.join(" · ") });
var Sb = (Qb.sn.guias || []).map(function (Ub) { return [Ub.a, Ub.b]; });
var Tb = ga(Sb, Z, Qb.y != null ? Qb.y + 0.01 : t.base + 0.01); if (Tb) S.add(Tb);
}
function Aa() {
var Qb = J(), Rb = null;
if (Qb === "girar" || Qb === "espelhar") Rb = "ang";
if (!Qb && (t.sub === "laje" || t.sub === "cobertura")) Rb = "ret";
return Rb;
}
function Ba(Qb, Rb) {
var Sb = C().getBoundingClientRect();
L.style.left = (Qb - Sb.left + 18) + "px"; L.style.top = (Rb - Sb.top + 14) + "px";
}
function Ca(Qb, Rb, Sb) {
var Tb = Aa(), Ub = L.contains(document.activeElement);
L.querySelector('[data-bp="l-ang"]').style.display = Tb === "ret" ? "none" : "";
L.querySelector('[data-bp="l-comp"]').style.display = Tb === "ang" ? "none" : "";
L.querySelector('[data-bp="l-comp"]').firstChild.nodeValue = Tb === "ret" ? "Largura x profundidade " : "Comprimento ";
var Vb = b().distAng(Rb, Sb), Wb = L.querySelector('[data-bp="vivo"]');
if (Tb === "ret") Wb.textContent = d(Math.abs(Sb.x - Rb.x)) + " × " + d(Math.abs(Sb.z - Rb.z)) + " m";
else if (J() === "girar" && u.passo === "final" && u.pts[1]) Wb.textContent = d(Ea(u.pts[0], u.pts[1], Sb)) + "°";
else Wb.textContent = d(Vb.dist) + " m · " + d(Vb.graus) + "°" + (u.travaRot ? " · " + u.travaRot : "");
L.style.display = "flex";
if (!Ub && Qb) Ba(Qb.clientX, Qb.clientY);
u.ultBase = Rb; u.ultP = Sb;
}
function Da() { L.style.display = "none"; Q.value = ""; R.value = ""; if (L.contains(document.activeElement)) document.activeElement.blur(); }
function Ea(Qb, Rb, Sb) { var Tb = b().distAng(Qb, Sb).graus - b().distAng(Qb, Rb).graus; if (Tb > 180) Tb -= 360; if (Tb <= -180) Tb += 360; return Tb; }
function Fa() {
var Qb = u.ultBase || ra(), Rb = u.ultP; if (!Qb) return false;
var Sb = Aa(), Tb = J();
if (Sb === "ret") {
var Ub = b().lerRetangulo(Q.value); if (!Ub) { F("Digite largura x profundidade, por exemplo 4x3."); return false; }
var Vb = Rb && Rb.x < Qb.x ? -1 : 1, Wb = Rb && Rb.z < Qb.z ? -1 : 1;
q.clique({ clientX: 0, clientY: 0, shiftKey: false }, null, E({ x: Qb.x + Vb * Ub.a, z: Qb.z + Wb * Ub.b }));
Da(); return true;
}
var Xb = Rb ? b().distAng(Qb, Rb) : { dist: 0, graus: 0 };
var Yb = Q.value.trim() ? b().lerNumero(Q.value) : Xb.dist, Zb = R.value.trim() ? b().lerAngulo(R.value) : null;
if (Yb == null || !(Yb >= 0)) { F("Comprimento inválido — use metros (2,50) ou 250 cm."); return false; }
if (R.value.trim() && Zb == null) { F("Ângulo inválido — use graus (30 ou −45)."); return false; }
if (Tb === "girar") {
if (Zb == null) { F("Digite o ângulo do giro e Enter."); return false; }
cb(Zb); Da(); return true;
}
if (Zb == null) Zb = Xb.graus;
var _b = b().pontoPor(Qb, Yb, Zb);
Da();
if (!Tb && t.sub === "inst" && t.p1 && t._travaR && a.BimInstUI && a.BimInstUI.travaAtiva && a.BimInstUI.travaAtiva()) {
var $b = t._travaR, ac = $b.p.x - $b.p1.x, bc = $b.p.y - $b.p1.y, cc = $b.p.z - $b.p1.z, dc = Math.sqrt(ac * ac + bc * bc + cc * cc);
if (dc > 1e-4 && Yb > 0.01) { q.clique({ clientX: 0, clientY: 0, shiftKey: false }, null, E({ x: t.p1.x + ac / dc * Yb, z: t.p1.z + cc / dc * Yb }, t.p1.y + bc / dc * Yb)); return true; }
}
if (!Tb && t.sub === "inst" && t.p1 && a.HidParede && a.HidParede.ativo()) {
var ec = a.HidParede.direcao();
if (ec && Yb > 0.01 && !R.value.trim()) { q.clique({ clientX: 0, clientY: 0, shiftKey: false }, null, E({ x: t.p1.x + ec.x * Yb, z: t.p1.z + ec.z * Yb }, t.p1.y + ec.y * Yb)); return true; }
}
if (Tb) { gb(_b); return true; }
if (!(Yb > 0.01)) return false;
if (t.sub === "parede") q.concluirParede(E(_b));
else q.clique({ clientX: 0, clientY: 0, shiftKey: false }, null, E(_b));
return true;
}
L.addEventListener("pointermove", function (Qb) { if (!L.contains(document.activeElement)) Pb.mover(Qb); });
L.addEventListener("keydown", function (Qb) {
Qb.stopPropagation();
if (Qb.key === "Tab") { Qb.preventDefault(); var Rb = [Q, R].filter(function (Sb) { return Sb.parentNode.style.display !== "none"; }); if (Rb.length > 1) (document.activeElement === Rb[0] ? Rb[1] : Rb[0]).focus(); return; }
if (Qb.key === "Enter") { Qb.preventDefault(); Fa(); return; }
if (Qb.key === "Escape") { Qb.preventDefault(); Da(); $a(); }
});
(function () {
var Qb = a.BimPintarCat; if (!Qb) return;
try { Qb.registrar(); } catch (Rb) {}
Qb.host = { escolher: function (Rb, Sb) {
u.p4.material = Rb.material; u.p4.codigo = Rb.codigo || ""; u.p4.rev = Sb || Rb.rev || null; Ga(); da.chave = "";
F("Pintar: " + Rb.material + (Rb.codigo ? " (composição " + Rb.codigo + ")" : Rb.aOrcar ? " (a orçar)" : "") + " — clique na face.");
} };
})();
function Ga() {
var Qb = J();
if (!B() || !Qb) { M.style.display = "none"; return; }
P();
var Rb = '<b>' + e(m[Qb]) + '</b>';
if (Qb === "espelhar") Rb += '<label><input type="checkbox" data-bpo="copiaEsp"' + (u.copiaEsp ? " checked" : "") + '> Manter o original</label>';
if (Qb === "girar") Rb += '<label><input type="checkbox" data-bpo="copiaGir"' + (u.copiaGir ? " checked" : "") + '> Copiar</label>';
if (Qb === "matriz") {
Rb += '<label>Tipo <select data-bpo="tipo"><option value="linear"' + (u.mat.tipo === "linear" ? " selected" : "") + '>Linear</option><option value="polar"' + (u.mat.tipo === "polar" ? " selected" : "") + '>Polar</option></select></label>' +
'<label>Itens <input data-bpo="n" type="number" min="2" max="200" step="1" value="' + u.mat.n + '"></label>' +
(u.mat.tipo === "polar" ? '<label>Ângulo total <input data-bpo="graus" inputmode="decimal" value="' + String(u.mat.graus).replace(".", ",") + '">°</label>' : '');
}
var Sb = u.p4;
if (Qb === "deslocar") Rb += '<label>Distância <input data-bpo="desl" inputmode="decimal" value="' + e(d(Sb.desl)) + '"> m</label><label><input type="checkbox" data-bpo="deslCopia"' + (Sb.deslCopia ? " checked" : "") + '> Copiar</label>';
if (Qb === "juntas") Rb += '<label>Junta <select data-bpo="juntaModo">' + n.map(function (Yb) { return '<option value="' + Yb[0] + '"' + (Sb.juntaModo === Yb[0] ? " selected" : "") + '>' + Yb[1] + '</option>'; }).join("") + '</select></label>';
if (Qb === "escala") Rb += '<label>Fator <input data-bpo="fator" inputmode="decimal" value="' + e(String(Sb.fator).replace(".", ",")) + '"></label>';
if (Qb === "pintar") {
var Tb = o() ? o().MATERIAIS : [], Ub = Tb.some(function (Yb) { return Yb.rotulo === Sb.material; }), Vb = a.BimPintarCat, Wb = Vb ? Vb.porNome(Sb.material) : null;
Rb += (Vb && a.BimInstTipos ? '<label>Material <button type="button" class="bp-mat" data-bpo-abrir="material" title="Escolher o material: grupos, pesquisa e recentes" style="display:inline-flex;align-items:center;gap:6px;max-width:26em">' +
(Wb ? '<img alt="" width="22" height="18" style="object-fit:contain;background:#fff" src="' + e(Wb.icone) + '">' : "") + '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + e(Sb.material) + '</span> &#9662;</button></label>'
: '<label>Material <select data-bpo="material">' + Tb.map(function (Yb) { return '<option' + (Yb.rotulo === Sb.material ? " selected" : "") + '>' + e(Yb.rotulo) + '</option>'; }).join("") +
(Ub ? "" : '<option selected>' + e(Sb.material) + '</option>') + '</select></label>') +
'<label title="Até que altura o material sobe, medido da base da parede. Vazio: até o topo">Até a altura <input data-bpo="ate" inputmode="decimal" placeholder="topo" value="' + (Sb.ate != null ? e(d(Sb.ate)) : "") + '"> m</label>' +
'<label title="De que altura o material começa, medido da base da parede. Vazio: da base">A partir de <input data-bpo="de" inputmode="decimal" placeholder="base" value="' + (Sb.de != null ? e(d(Sb.de)) : "") + '"> m</label>' +
'<label>Composição <input data-bpo="codigo" inputmode="numeric" placeholder="código SINAPI (opcional)" value="' + e(Sb.codigo) + '" style="width:9em"></label>' +
(a.BimRevestUI ? '<button type="button" class="bp-mat" data-bpo-abrir="revest" title="Abre a aba com as texturas em bolas: puxe uma bola até a parede, o muro ou o piso">Revestimentos</button>' : "");
}
if (Qb === "dividir-face") Rb += '<label>Altura do barrado <input data-bpo="barrado" inputmode="decimal" value="' + e(d(Sb.barrado)) + '"> m</label>';
var Xb = { cota: 1, alinhar: 1, deslocar: 1, aparar: 1, "aparar-varios": 1, dividir: 1, similar: 1, "corresp-tipo": 1, juntas: 1, "alternar-uniao": 1, "unir-geo": 1, "desunir-geo": 1, pintar: 1, "dividir-face": 1, "remover-pintura": 1 };
Rb += '<span class="bp-sel" data-bp="nsel">' + (Xb[Qb] ? "" : (u.sel.length ? u.sel.length + " selecionado(s)" : "nada selecionado")) + '</span>';
M.innerHTML = Rb; M.style.display = "flex";
}
M.addEventListener("change", function (Qb) {
var Rb = Qb.target.getAttribute("data-bpo"); if (!Rb) return;
if (Rb === "copiaEsp") u.copiaEsp = !!Qb.target.checked;
else if (Rb === "copiaGir") u.copiaGir = !!Qb.target.checked;
else if (Rb === "tipo") { u.mat.tipo = Qb.target.value === "polar" ? "polar" : "linear"; _a(); Ga(); }
else if (Rb === "n") { var Sb = Math.round(+Qb.target.value); u.mat.n = Math.max(2, Math.min(200, isFinite(Sb) ? Sb : 3)); Qb.target.value = u.mat.n; }
else if (Rb === "graus") { var Tb = b().lerAngulo(Qb.target.value); if (Tb != null && Tb !== 0) u.mat.graus = Tb; Qb.target.value = String(u.mat.graus).replace(".", ","); }
else if (Rb === "desl") { var Ub = b().lerNumero(Qb.target.value); if (Ub != null && Ub > 0 && Ub <= 100) u.p4.desl = Ub; Qb.target.value = d(u.p4.desl); }
else if (Rb === "deslCopia") u.p4.deslCopia = !!Qb.target.checked;
else if (Rb === "juntaModo") u.p4.juntaModo = Qb.target.value;
else if (Rb === "fator") { var Vb = parseFloat(String(Qb.target.value).replace(",", ".")); if (isFinite(Vb) && Vb >= 0.01 && Vb <= 100 && Math.abs(Vb - 1) > 1e-9) u.p4.fator = Vb; Qb.target.value = String(u.p4.fator).replace(".", ","); }
else if (Rb === "material") u.p4.material = Qb.target.value;
else if (Rb === "codigo") u.p4.codigo = String(Qb.target.value || "").trim().slice(0, 24);
else if (Rb === "ate" || Rb === "de") {
var Wb = String(Qb.target.value || "").trim(), Xb = Wb ? b().lerNumero(Wb) : null;
if (Wb && !(Xb != null && Xb >= 0 && Xb <= 100)) F("Altura inválida: use metros (1,10) ou 110 cm. Vazio vale " + (Rb === "ate" ? "até o topo." : "da base."));
else u.p4[Rb] = Xb != null && Xb > 0 ? Xb : null;
Qb.target.value = u.p4[Rb] != null ? d(u.p4[Rb]) : ""; da.chave = ""; zb();
}
else if (Rb === "barrado") { var Yb = b().lerNumero(Qb.target.value); if (Yb != null && Yb > 0 && Yb <= 30) u.p4.barrado = Yb; Qb.target.value = d(u.p4.barrado); }
});
M.addEventListener("click", function (Qb) {
var Rb = Qb.target && Qb.target.closest ? Qb.target.closest("[data-bpo-abrir]") : null; if (!Rb) return;
if (Rb.getAttribute("data-bpo-abrir") === "revest") { if (a.BimRevestUI) a.BimRevestUI.abrir(); return; }
if (Rb.getAttribute("data-bpo-abrir") !== "material") return;
var Sb = a.BimPintarCat, Tb = a.BimInstTipos; if (!Sb || !Tb) return;
Tb.abrirLista(Rb, { cat: "pintura", atual: Sb.porNome(u.p4.material), alvo: { pintura: true } });
});
M.addEventListener("keydown", function (Qb) { Qb.stopPropagation(); });
function Ha() {
x();
N.innerHTML = '<div class="bp-snaps-tit"><b>Snaps do editor</b><button type="button" class="btn sm" data-bps="fechar" aria-label="Fechar">Fechar</button></div>' +
'<label class="bp-snaps-todos"><input type="checkbox" data-bps="on"' + (u.snapOn ? " checked" : "") + '> Snaps ligados <span class="bp-tecla">F3</span></label>' +
b().TIPOS.map(function (Qb) {
return '<label class="bp-snaps-item"><input type="checkbox" data-bps="t" data-t="' + Qb + '"' + (u.tipos[Qb] ? " checked" : "") + '><span class="bp-glifo" style="color:' + g[Qb] + '">' + b().glifoSvg(Qb) + '</span> ' + e(b().ROTULO[Qb]) + '</label>';
}).join("") +
'<label class="bp-snaps-grade">Passo da grade <input data-bps="grade" inputmode="decimal" value="' + String(u.grade).replace(".", ",") + '"> m</label>' +
'<div class="bp-snaps-nota">Prioridade: ponto (final, interseção, meio, centro) &gt; perpendicular &gt; extensão &gt; próximo &gt; grade.</div>';
}
N.addEventListener("change", function (Qb) {
var Rb = Qb.target.getAttribute("data-bps"); if (!Rb) return;
if (Rb === "on") u.snapOn = !!Qb.target.checked;
else if (Rb === "t") u.tipos[Qb.target.getAttribute("data-t")] = !!Qb.target.checked;
else if (Rb === "grade") { var Sb = b().lerNumero(Qb.target.value); if (Sb != null && Sb >= 0 && Sb <= 10) u.grade = Sb; Qb.target.value = String(u.grade).replace(".", ","); }
z();
});
N.addEventListener("click", function (Qb) { var Rb = Qb.target.closest ? Qb.target.closest('[data-bps="fechar"]') : null; if (Rb) N.style.display = "none"; });
N.addEventListener("keydown", function (Qb) { Qb.stopPropagation(); if (Qb.key === "Escape") N.style.display = "none"; });
function Ia() {
x(); u.snapOn = !u.snapOn; z();
if (N.style.display === "block") Ha();
if (!u.snapOn) { q.marcaEsconder(); fa(S); }
F(u.snapOn ? "Snaps ligados (F3 desliga)." : "Snaps desligados (F3 liga): o ponto fica onde o cursor está.");
return u.snapOn;
}
function Ja() {
fa(U);
var Qb = t.modelo; if (!Qb || !Qb.grupo || !u.sel.length) return;
var Rb = {}; u.sel.forEach(function (Tb) { Rb[Tb] = 1; });
if (u.sel.length > Ka) { La(Rb, Qb); return; }
var Sb = {};
Qb.grupo.children.forEach(function (Tb) {
if (!Rb[Tb.userData.expressID] || !Tb.geometry) return;
if (Sb[Tb.userData.expressID]) return;
var Ub = s._contornoCaixa ? s._contornoCaixa(Tb) : null;
if (Ub) {
Sb[Tb.userData.expressID] = 1;
var Vb = new r.BufferGeometry(); Vb.setAttribute("position", new r.BufferAttribute(Ub, 3));
var Wb = new r.LineSegments(Vb, X); Wb.renderOrder = 1000; Wb.frustumCulled = false; Wb.raycast = function () {};
U.add(Wb); return;
}
if (Tb.userData.wfPeca) return;
if (Tb.userData.revest) return;
var Xb = Tb.geometry.userData || {}, Yb = Xb.metGeo ? (Xb._arestas || (Xb._arestas = new r.EdgesGeometry(Tb.geometry))) : new r.EdgesGeometry(Tb.geometry);
if (Xb.metGeo) Yb.userData._guardada = true;
var Zb = new r.LineSegments(Yb, X);
Zb.matrixAutoUpdate = false; Zb.matrix.copy(Tb.matrixWorld); Zb.renderOrder = 1000; Zb.raycast = function () {};
U.add(Zb);
});
}
var Ka = 24;
function La(Qb, Rb) {
var Sb = I(), Tb = [], Ub = {};
function Vb(Yb) {
var Zb = [Yb.comprimento / 2, Yb.altura / 2, Yb.espessura / 2], _b = Math.cos(+Yb.rotY || 0), $b = Math.sin(+Yb.rotY || 0), ac = [];
[-1, 1].forEach(function (bc) { [-1, 1].forEach(function (cc) { [-1, 1].forEach(function (dc) { var ec = bc * Zb[0], fc = dc * Zb[2]; ac.push([Yb.cx + ec * _b + fc * $b, Yb.cy + cc * Zb[1], Yb.cz - ec * $b + fc * _b]); }); }); });
[[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(function (bc) { Tb.push(ac[bc[0]][0], ac[bc[0]][1], ac[bc[0]][2], ac[bc[1]][0], ac[bc[1]][1], ac[bc[1]][2]); });
}
(Sb.caixas || []).forEach(function (Yb) { if (Qb[Yb.id] && isFinite(Yb.cx) && Yb.comprimento > 0) { Vb(Yb); Ub[Yb.id] = 1; } });
(Rb.elementos || []).forEach(function (Yb) {
if (!Qb[Yb.id] || Ub[Yb.id] || !Yb.aabb) return; Ub[Yb.id] = 1;
var Zb = Yb.aabb.min, _b = Yb.aabb.max;
Vb({ cx: (Zb[0] + _b[0]) / 2, cy: (Zb[1] + _b[1]) / 2, cz: (Zb[2] + _b[2]) / 2, comprimento: _b[0] - Zb[0], altura: _b[1] - Zb[1], espessura: _b[2] - Zb[2], rotY: 0 });
});
if (!Tb.length) return;
var Wb = new r.BufferGeometry(); Wb.setAttribute("position", new r.Float32BufferAttribute(Tb, 3));
var Xb = new r.LineSegments(Wb, X); Xb.renderOrder = 1000; Xb.frustumCulled = false; Xb.raycast = function () {};
U.add(Xb);
}
function Ma(Qb) { return !!b().tipoNoEstado(I(), Qb); }
function Na(Qb) {
u.sel = Qb.filter(Ma); u.geo = null; Ja(); Sa(); Ga();
try { if (a.BimSelecao && a.BimSelecao.mudou) a.BimSelecao.mudou(); } catch (Rb) {}
}
function Oa() {
var Qb = q.hits() && q.hits()[0]; var Rb = Qb && Qb.object;
return Rb && Rb.userData && Rb.userData.mid === "edit" ? Rb.userData.expressID : null;
}
var Pa = undefined;
function Qa() {
if (Pa !== undefined) return Pa;
Pa = (a.BimAlinhar3DUI && a.BimAlinhar3DUI.montar && a.BimCorteAlinhar) ? a.BimAlinhar3DUI.montar({
THREE: r, S: s, scene: q.scene, camera: D, canvas: q.canvas, camada: O, estado: I, hint: F,
ativo: B, ferramenta: J, passo: function () { return u.passo; }, ref: function () { return u.p4.ref; },
refVertical: Ra, feito: function (Qb) { _a(); if (Qb) F(Qb); }, fechou: function () { q.fechou(); },
tela: function (Qb, Rb) { return Ta(Qb, Rb); }
}) : null;
return Pa;
}
function Ra(Qb) {
if (!B() || J() !== "alinhar") return false;
fa(S); Da();
if (!Qb) { _a(); return true; }
u.p4.ref = Qb; u.pts = [{ x: 0, y: Qb.y, z: 0 }];
u.passo = "linhaAlvo"; Ga();
F(m.alinhar + ": referência = " + Qb.rotulo + ". Agora clique o TOPO ou a BASE da parede que vai até ela. Esc recomeça.");
return true;
}
function Sa() {
O.innerHTML = ""; u.cotasTmp = []; u.alcas = [];
fa(S);
var Qb = S.getObjectByName("tmp"); if (Qb) S.remove(Qb);
if (!B() || u.sel.length !== 1 || J()) return;
P();
var Rb = u.sel[0], Sb = I();
var Tb = a.BimVaoArr && a.BimVaoArr.cuida ? a.BimVaoArr.cuida(Sb, Rb) : "";
if (Tb === "vao" || Tb === true) return;
u.cotasTmp = b().cotasTemporarias(Sb, Rb, { avaliar: q.avaliar });
u.cotasTmp.forEach(function (Wb, Xb) {
var Yb = K("button", "bp-cota-tmp", e(d(Wb.valor)));
Yb.type = "button"; Yb.setAttribute("data-bp-cota", String(Xb)); Yb.setAttribute("data-k", Wb.k);
Yb.title = Wb.k === "comprimento" ? "Comprimento — clique e digite para esticar a ponta" : "Distância livre até o vizinho — clique e digite para mover";
O.appendChild(Yb); Wb.dom = Yb;
});
var Ub = (Sb.caixas || []).filter(function (Wb) { return Wb.id === Rb; })[0];
u.alcas = Ub ? b().alcas(Ub) : [];
u.alcas.forEach(function (Wb, Xb) {
var Yb = K("button", "bp-alca"); Yb.type = "button"; Yb.setAttribute("data-bp-alca", String(Xb));
Yb.setAttribute("aria-label", "Alça para esticar — arraste, ou setas do teclado"); Yb.title = "Arraste para esticar (com snap). Setas: passo da grade.";
O.appendChild(Yb); Wb.dom = Yb;
});
if (Ub && Ub.tipo === "parede" && Qa()) Qa().montarSetas(Rb);
var Vb = ga(u.cotasTmp.map(function (Wb) { return [Wb.de, Wb.ate]; }), aa, t.base + 0.02); if (Vb) { Vb.name = "tmp"; S.add(Vb); }
Ua();
}
function Ta(Qb, Rb) {
var Sb = E(Qb, Rb).project(D()), Tb = q.canvas.getBoundingClientRect(), Ub = C().getBoundingClientRect();
return { x: (Sb.x + 1) / 2 * Tb.width + (Tb.left - Ub.left), y: (1 - Sb.y) / 2 * Tb.height + (Tb.top - Ub.top), fora: Sb.z > 1 || Sb.z < -1 };
}
function Ua() {
if (Pa) Pa.posicionar();
if (!u.cotasTmp.length && !(u.alcas && u.alcas.length)) return;
u.cotasTmp.forEach(function (Qb) {
if (!Qb.dom || Qb.dom.querySelector("input")) return;
var Rb = Ta({ x: (Qb.de.x + Qb.ate.x) / 2, z: (Qb.de.z + Qb.ate.z) / 2 }, t.base + 0.02);
Qb.dom.style.display = Rb.fora ? "none" : ""; Qb.dom.style.left = Rb.x + "px"; Qb.dom.style.top = Rb.y + "px";
});
(u.alcas || []).forEach(function (Qb) {
if (!Qb.dom) return;
var Rb = u.arrasto && u.arrasto.k === Qb.k && u.arrasto.p ? u.arrasto.p : Qb.p, Sb = Ta(Rb, t.base + 0.02);
Qb.dom.style.display = Sb.fora ? "none" : ""; Qb.dom.style.left = Sb.x + "px"; Qb.dom.style.top = Sb.y + "px";
});
}
q.canvas.addEventListener("pointerleave", function () { if (t.sub === "familia") ea.style.display = "none"; });
s._tickExtra.push(function () { if (O.childNodes.length) Ua(); for (var Qb = 0; Qb < T.children.length; Qb++) if (T.children[Qb].isSprite) q.reescalar(T.children[Qb]); });
O.addEventListener("click", function (Qb) {
var Rb = Qb.target.closest ? Qb.target.closest("[data-bp-cota]") : null; if (!Rb || Rb.querySelector("input")) return;
var Sb = u.cotasTmp[+Rb.getAttribute("data-bp-cota")]; if (!Sb) return;
Rb.innerHTML = '<input data-bp="cota-in" inputmode="decimal" value="' + e(d(Sb.valor)) + '" aria-label="Novo valor da cota em metros">';
var Tb = Rb.querySelector("input"); Tb.focus(); Tb.select();
Tb.addEventListener("keydown", function (Ub) {
Ub.stopPropagation();
if (Ub.key === "Escape") { Ub.preventDefault(); Sa(); return; }
if (Ub.key !== "Enter") return;
Ub.preventDefault();
var Vb = b().lerNumero(Tb.value);
var Wb = Vb != null ? b().opDaCota(I(), u.sel[0], Sb, Vb) : null;
if (!Wb) { F("Valor inválido para esta cota."); return; }
ja(Wb, Sb.k === "comprimento" ? "Comprimento ajustado para " + d(Vb) + " m" : "Movido: a distância agora é " + d(Vb) + " m", Ub);
});
});
O.addEventListener("pointerdown", function (Qb) {
var Rb = Qb.target.closest ? Qb.target.closest("[data-bp-alca]") : null; if (!Rb) return;
var Sb = u.alcas[+Rb.getAttribute("data-bp-alca")]; if (!Sb) return;
Qb.preventDefault(); Qb.stopPropagation();
try { Rb.setPointerCapture(Qb.pointerId); } catch (Ub) {}
var Tb = I();
u.arrasto = { id: u.sel[0], k: Sb.k, p: Sb.p, p0: Sb.p, b: Rb, st: Tb }; u.geo = null;
if (ia() && typeof Sb.k === "string") ia().preparar(Tb);
});
O.addEventListener("pointermove", function (Qb) { if (u.arrasto && !u.arrasto.solto) Va(Qb); });
function Va(Qb) {
if (!u.arrasto) return;
var Rb = sa(Qb, null); if (!Rb) return;
u.arrasto.p = Rb.p; za(Rb); Ua();
if (typeof u.arrasto.k === "string" && ia()) {
var Sb = u.arrasto, Tb = { op: "esticar", id: Sb.id, ponta: Sb.k, x: Rb.p.x, z: Rb.p.z };
var Ub = (Sb.st.caixas || []).filter(function (Zb) { return Zb.id === Sb.id; })[0], Vb = Ub ? b().esticarCaixa(Ub, Sb.k, Rb.p) : null;
if (Vb) { var Wb = b().geometria({ caixas: [Vb] }, {}).segs.filter(function (Zb) { return Zb.k !== "eixo"; }).map(function (Zb) { return [Zb.a, Zb.b]; }), Xb = ga(Wb, _, t.base + 0.03); if (Xb) S.add(Xb); }
var Yb = oa(Sb.st, Tb, Qb, [Sb.id]);
try { if (a.BimShell && a.BimShell.status) a.BimShell.status("Esticando · " + (ia().textoPrevia(Yb, Qb) || "nada amarrado") + " (Esc cancela)."); } catch (Zb) {}
}
}
var Wa = null;
function Xa() {
if (!Wa) return; document.removeEventListener("pointermove", Wa.mv, true); document.removeEventListener("pointerdown", Wa.dn, true); document.removeEventListener("keydown", Wa.tk, true); Wa = null;
}
function Ya(Qb, Rb, Sb) {
if (!B() || J() || u.sel.length !== 1 || String(u.sel[0]) !== String(Qb)) return false;
var Tb = (u.alcas || []).filter(function (Vb) { return String(Vb.k) === String(Rb); })[0]; if (!Tb) return false;
if (b().fixado(I(), Qb)) { F("Elemento fixado: use Desafixar antes."); return false; }
Xa();
var Ub = I();
u.arrasto = { id: u.sel[0], k: Tb.k, p: Tb.p, p0: Tb.p, b: Tb.dom, st: Ub, solto: true }; u.geo = null;
if (ia() && typeof Tb.k === "string") ia().preparar(Ub);
Wa = {
mv: function (Vb) { Va(Vb); },
dn: function (Vb) {
Vb.preventDefault(); Vb.stopPropagation(); if (Vb.stopImmediatePropagation) Vb.stopImmediatePropagation();
var Wb = function (Xb) { Xb.preventDefault(); Xb.stopPropagation(); if (Xb.type === "click") { document.removeEventListener("click", Wb, true); document.removeEventListener("pointerup", Wb, true); } };
document.addEventListener("pointerup", Wb, true); document.addEventListener("click", Wb, true);
setTimeout(function () { document.removeEventListener("click", Wb, true); document.removeEventListener("pointerup", Wb, true); }, 600);
Xa();
if (Vb.button !== 0) { u.arrasto = null; fa(S); if (ia()) ia().soltar(); q.marcaEsconder(); Ua(); F("Mover vértice: cancelado."); return; }
Va(Vb); Za(Vb);
},
tk: function (Vb) { if (Vb.key !== "Escape") return; Vb.preventDefault(); Vb.stopPropagation(); Xa(); u.arrasto = null; fa(S); if (ia()) ia().soltar(); q.marcaEsconder(); Ua(); F("Mover vértice: cancelado, nada mudou."); }
};
document.addEventListener("pointermove", Wa.mv, true); document.addEventListener("pointerdown", Wa.dn, true); document.addEventListener("keydown", Wa.tk, true);
if (Sb && Sb.clientX != null) Va(Sb);
F("Mover vértice: mova o mouse e clique onde o ponto fica (snap ligado); Esc cancela.");
return true;
}
function Za(Qb) {
if (!u.arrasto) return;
var Rb = u.arrasto; u.arrasto = null; u.geo = null; fa(S);
try { Rb.b.releasePointerCapture(Qb.pointerId); } catch (Tb) {}
q.marcaEsconder();
if (!Rb.p || (Math.abs(Rb.p.x - Rb.p0.x) < 1e-6 && Math.abs(Rb.p.z - Rb.p0.z) < 1e-6)) {
if (ia()) ia().soltar(); Ua();
if (!Rb.solto && Qb && Qb.clientX != null && a.BimPaletaUI && a.BimPaletaUI.abrirAlca) a.BimPaletaUI.abrirAlca(Rb.id, Rb.k, Qb.clientX, Qb.clientY, "3d");
return;
}
var Sb = na(Rb.id, Rb.k, Rb.p, Qb);
ja({ op: "esticar", id: Rb.id, ponta: Rb.k, x: Math.round(Sb.x * 10000) / 10000, z: Math.round(Sb.z * 10000) / 10000 }, "Esticado" + Sb.nota, Qb);
}
O.addEventListener("pointerup", Za);
O.addEventListener("pointercancel", function () { u.arrasto = null; fa(S); if (ia()) ia().soltar(); Ua(); });
O.addEventListener("keydown", function (Qb) {
var Rb = Qb.target.closest ? Qb.target.closest("[data-bp-alca]") : null; if (!Rb) return;
var Sb = u.alcas[+Rb.getAttribute("data-bp-alca")], Tb = (I().caixas || []).filter(function (bc) { return bc.id === u.sel[0]; })[0];
if (!Sb || !Tb) return;
var Ub = u.grade > 0 ? u.grade : 0.05, Vb = { x: Math.cos(Tb.rotY), z: -Math.sin(Tb.rotY) }, Wb = { x: Math.sin(Tb.rotY), z: Math.cos(Tb.rotY) }, Xb = null;
if (typeof Sb.k === "string") { var Yb = Sb.k === "b" ? 1 : -1; if (Qb.key === "ArrowRight" || Qb.key === "ArrowUp") Xb = { x: Vb.x * Ub * Yb, z: Vb.z * Ub * Yb }; if (Qb.key === "ArrowLeft" || Qb.key === "ArrowDown") Xb = { x: -Vb.x * Ub * Yb, z: -Vb.z * Ub * Yb }; }
else { if (Qb.key === "ArrowRight") Xb = { x: Vb.x * Ub, z: Vb.z * Ub }; if (Qb.key === "ArrowLeft") Xb = { x: -Vb.x * Ub, z: -Vb.z * Ub }; if (Qb.key === "ArrowUp") Xb = { x: -Wb.x * Ub, z: -Wb.z * Ub }; if (Qb.key === "ArrowDown") Xb = { x: Wb.x * Ub, z: Wb.z * Ub }; }
if (!Xb) return;
Qb.preventDefault(); Qb.stopPropagation();
var Zb = Sb.k, _b = +Rb.getAttribute("data-bp-alca"), $b = { op: "esticar", id: u.sel[0], ponta: Zb, x: Math.round((Sb.p.x + Xb.x) * 10000) / 10000, z: Math.round((Sb.p.z + Xb.z) * 10000) / 10000 };
if (typeof Zb === "string") ja($b, "Esticado " + d(Ub) + " m", Qb); else q.op($b);
var ac = O.querySelector('[data-bp-alca="' + _b + '"]'); if (ac) ac.focus();
});
function _a() {
var Qb = J(); u.pts = []; u.multi = 0;
if (Pa) Pa.limpar();
u.p4.ref = null; u.p4.a = null; u.p4.fonte = null; u.p4.pts = [];
if (!Qb) { u.passo = null; return; }
var Rb = h[Qb];
u.passo = (Rb[0] === "sel" && (u.sel.length || ka().length)) ? Rb[1] : Rb[0];
if (Qb === "matriz" && u.mat.tipo === "polar" && u.passo === "base") u.passo = "centro";
if (Qb === "corresp-tipo" && u.sel.length === 1) { u.p4.fonte = u.sel[0]; u.passo = "alvoT"; }
F(m[Qb] + ": " + l[u.passo]);
Ga();
}
function $a() {
if (!J()) return false;
var Qb = u.pts.length > 0;
fa(S); Da(); _a();
return Qb;
}
function ab() {
var Qb = J(), Rb = h[Qb], Sb = Rb.indexOf(u.passo);
if (Qb === "matriz" && u.mat.tipo === "polar") { u.passo = u.passo === "sel" ? "centro" : "centro"; }
else u.passo = Rb[Sb + 1];
F(m[Qb] + ": " + l[u.passo]); Ga();
}
function bb(Qb, Rb) {
if (!Qb || Qb.erro) { F((Qb && Qb.erro) || "Não deu para aplicar."); return false; }
q.op(Qb.op); F(Rb + (Qb.avisos && Qb.avisos.length ? " · " + Qb.avisos.join(" ") : "") + " (Ctrl+Z desfaz.)"); q.fechou(); return true;
}
function cb(Qb) {
var Rb = u.pts[0]; if (!Rb) return;
var Sb = { tipo: "girar", cx: Rb.x, cz: Rb.z, graus: Math.round(Qb * 10000) / 10000 };
if (u.multi) {
if (bb(b().opTransformarInst(I(), u.sel, Sb, true, H, la()), "Cópia " + (++u.multi - 1) + " girada " + d(Qb) + "°")) { fa(S); F("Cópia " + (u.multi - 1) + " girada " + d(Qb) + "°. Clique outro ângulo para mais uma; Esc termina (Ctrl+Z desfaz uma a uma)."); }
return;
}
if (!u.copiaGir) {
var Tb = b().opTransformarInst(I(), u.sel, Sb, false, H, la());
if (!Tb || Tb.erro) { F((Tb && Tb.erro) || "Não deu para girar."); return; }
ma(Tb, "Girado " + d(Qb) + "°", null); q.fechou(); fa(S); _a(); return;
}
if (bb(b().opTransformarInst(I(), u.sel, Sb, u.copiaGir, H, la()), (u.copiaGir ? "Copiado e girado " : "Girado ") + d(Qb) + "°")) { fa(S); _a(); }
}
var db = { destino: 1, final: 1, eixo2: 1 }, eb = { mover: 1, copiar: 1, girar: 1, espelhar: 1 };
function fb(Qb, Rb) { if (Rb && !u.multi && eb[Qb] && db[u.passo]) u.multi = 1; }
function gb(Qb) {
var Rb = J(), Sb = I(); if (!Rb) return;
if (u.passo === "base" || u.passo === "eixo1" || u.passo === "p1" || u.passo === "centro") {
u.pts = [Qb];
if (Rb === "matriz" && u.mat.tipo === "polar") {
bb(b().opMatrizInst(Sb, u.sel, { tipo: "polar", n: u.mat.n, cx: Qb.x, cz: Qb.z, graus: u.mat.graus }, H, la()), "Matriz polar: " + u.mat.n + " itens em " + d(u.mat.graus) + "°");
_a(); return;
}
ab(); return;
}
if (u.passo === "destino") {
var Tb = u.pts[0], Ub = { tipo: "mover", dx: Math.round((Qb.x - Tb.x) * 10000) / 10000, dz: Math.round((Qb.z - Tb.z) * 10000) / 10000 };
if (Math.abs(Ub.dx) + Math.abs(Ub.dz) < 1e-6) { F("O destino é o próprio ponto base."); return; }
if (u.multi && (Rb === "mover" || Rb === "copiar")) {
if (bb(b().opTransformarInst(Sb, u.sel, Ub, true, H, la()), "Cópia")) { fa(S); F("Cópia " + (u.multi++) + " a " + d(Math.sqrt(Ub.dx * Ub.dx + Ub.dz * Ub.dz)) + " m. Clique outro destino para mais uma; Esc termina (Ctrl+Z desfaz uma a uma)."); }
return;
}
if (Rb === "matriz") bb(b().opMatrizInst(Sb, u.sel, { tipo: "linear", n: u.mat.n, dx: Ub.dx, dz: Ub.dz }, H, la()), "Matriz linear: " + u.mat.n + " itens a cada " + d(Math.sqrt(Ub.dx * Ub.dx + Ub.dz * Ub.dz)) + " m");
else if (Rb === "mover") {
var Vb = b().opTransformarInst(Sb, u.sel, Ub, false, H, la());
if (!Vb || Vb.erro) F((Vb && Vb.erro) || "Não deu para mover.");
else { ma(Vb, "Movido " + d(Math.sqrt(Ub.dx * Ub.dx + Ub.dz * Ub.dz)) + " m", null); q.fechou(); }
}
else bb(b().opTransformarInst(Sb, u.sel, Ub, Rb === "copiar", H, la()), (Rb === "copiar" ? "Copiado" : "Movido") + " " + d(Math.sqrt(Ub.dx * Ub.dx + Ub.dz * Ub.dz)) + " m");
fa(S); _a(); return;
}
if (u.passo === "eixo2") {
var Wb = u.pts[0];
if (Math.abs(Qb.x - Wb.x) + Math.abs(Qb.z - Wb.z) < 1e-6) { F("O eixo precisa de dois pontos diferentes."); return; }
if (u.multi) {
if (bb(b().opTransformarInst(Sb, u.sel, { tipo: "espelhar", ax: Wb.x, az: Wb.z, bx: Qb.x, bz: Qb.z, v: 2 }, true, H, la()), "Cópia espelhada")) { fa(S); F("Cópia " + (u.multi++) + " espelhada. Clique outro ponto do eixo para mais uma; Esc termina."); }
return;
}
bb(b().opTransformarInst(Sb, u.sel, { tipo: "espelhar", ax: Wb.x, az: Wb.z, bx: Qb.x, bz: Qb.z, v: 2 }, u.copiaEsp, H, la()), u.copiaEsp ? "Espelhado (original mantido)" : "Espelhado");
fa(S); _a(); return;
}
if (u.passo === "ref") { u.pts[1] = Qb; ab(); return; }
if (u.passo === "final") { cb(Ea(u.pts[0], u.pts[1], Qb)); return; }
if (u.passo === "p2") {
if (Math.abs(Qb.x - u.pts[0].x) + Math.abs(Qb.z - u.pts[0].z) < 1e-6) { F("Os dois pontos da cota são o mesmo."); return; }
u.pts[1] = Qb; ab(); return;
}
if (u.passo === "pos") Gb(b().offsetCota(u.pts[0], u.pts[1], Qb));
}
function hb(Qb) { u.passo = Qb; F(m[J()] + ": " + l[Qb]); Ga(); }
function ib() { var Qb = q.hits() && q.hits()[0]; return Qb && Qb.point ? { x: Qb.point.x, y: Qb.point.y, z: Qb.point.z } : null; }
function jb(Qb, Rb) { return (Qb.caixas || []).filter(function (Sb) { return Sb.id === Rb; })[0] || (Qb.platibandas || []).filter(function (Sb) { return Sb && Sb.ok && String(Sb.id) === String(Rb); })[0] || null; }
function kb(Qb, Rb, Sb) {
if (!Qb || Qb.erro) { F((Qb && Qb.erro) || "Não deu para aplicar."); return false; }
q.op(Qb.op); F(Rb + (Qb.avisos && Qb.avisos.length ? " · " + Qb.avisos.join(" ") : "") + " (Ctrl+Z desfaz.)"); q.fechou();
if (!Sb) _a();
return true;
}
function lb(Qb) {
var Rb = Qb && Qb.id != null ? [Qb.id] : [], Sb = a.BimSelInst;
if (Sb && Sb.ocultosMapa) { var Tb = Sb.ocultosMapa() || {}; Object.keys(Tb).forEach(function (Ub) { if (Ub.indexOf("edit:") === 0) Rb.push(Ub.slice(5)); }); }
return Rb;
}
function mb(Qb, Rb) {
var Sb = J(), Tb = I(), Ub = u.p4, Vb = Rb > 0 ? Rb : 0.12;
fa(S); Da();
if (!Qb) return true;
if (u.passo === "linhaRef") {
var Wb = b().segmentoPerto(Tb, Qb, Vb, { avaliar: q.avaliar, excluir: lb() });
if (!Wb) { F("Não achei linha perto do clique: clique numa face, num eixo (parede, grade, tubo, peça) ou no ponto de ligação."); return true; }
Ub.ref = Wb; u.pts = [Qb]; hb(Sb === "alinhar" ? "linhaAlvo" : "alvoV"); return true;
}
if (Ub.ref && Ub.ref.corte) { F("Alinhar: a referência é uma COTA (" + Ub.ref.rotulo + "): clique o topo ou a base da parede no corte ou no 3D. Esc recomeça."); return true; }
var Xb = b().segmentoPerto(Tb, Qb, Vb, { avaliar: q.avaliar, excluir: lb(Ub.ref), paralelaA: Sb === "alinhar" ? Ub.ref : null });
if (!Xb || Xb.id == null) { F("Clique a linha de uma peça criada no OrçaPRO."); return true; }
var Yb = Ub.ref;
if (kb(b().opAlinhar(Tb, Yb, Xb), "Alinhado")) nb(Tb, Yb, Xb);
return true;
}
function nb(Qb, Rb, Sb) { try { if (a.BimAlinharInst && a.BimAlinharInst.oferecerTrava) a.BimAlinharInst.oferecerTrava(Qb, Rb, Sb); } catch (Tb) { a.__cadeadoErro = String(Tb && Tb.stack || Tb); } }
function ob(Qb, Rb, Sb) {
var Tb = J(), Ub = I(), Vb = u.p4;
if (Qb === "alvoV") { kb(b().opAparoAte(Ub, Vb.ref, { id: Rb, p: Sb }), "Aparado/estendido até a referência", true); return true; }
if (Qb === "alvoD") { kb(b().opDeslocamento(Ub, Rb, Vb.desl, Sb, Vb.deslCopia, H), (Vb.deslCopia ? "Cópia deslocada " : "Deslocada ") + d(Vb.desl) + " m", true); return true; }
if (Qb === "pecaA") { Vb.a = { id: Rb, p: Sb }; u.pts = [Sb]; hb("pecaB"); return true; }
if (Qb === "pecaB") {
var Wb = b().opAparoCanto(Ub, Vb.a, { id: Rb, p: Sb }, H);
if (Wb && Wb.op && !Wb.erro) Wb = { op: pb(Ub, Wb.op) };
kb(Wb, "Canto fechado"); return true;
}
if (Qb === "pontoDiv") { kb(b().opDividir(Ub, Rb, Sb, H), "Dividida em duas", true); return true; }
if (Qb === "pecaF") { kb(b().opFixar(Ub, [Rb], Tb === "fixar"), Tb === "fixar" ? "Fixada" : "Desafixada", true); return true; }
return false;
}
function pb(Qb, Rb) {
var Sb = a.BimVinculos; if (!Sb || !Sb.pilhaDe) return Rb;
var Tb = Rb.op === "lote" ? Rb.ops.slice() : [Rb], Ub = [], Vb = {};
Tb.forEach(function (Wb) { if (Wb && Wb.op === "esticar") Vb[String(Wb.id)] = 1; });
Tb.forEach(function (Wb) {
if (!Wb || Wb.op !== "esticar") return;
Sb.pilhaDe(Qb, Wb.id).forEach(function (Xb) {
if (Vb[Xb.id]) return; Vb[Xb.id] = 1;
Ub.push({ op: "esticar", id: Xb.id, ponta: Xb.inv ? (Wb.ponta === "a" ? "b" : "a") : Wb.ponta, x: Wb.x, z: Wb.z });
});
});
if (!Ub.length) return Rb;
return { op: "lote", id: Rb.op === "lote" ? Rb.id : H("l"), origem: "modificar", pedido: (Rb.pedido || "Aparar/estender para canto"), ops: Tb.concat(Ub) };
}
function qb(Qb) {
var Rb = Qb || (q.hits() && q.hits()[0]), Sb = Rb && Rb.object;
if (!Sb || !Sb.userData || Sb.userData.mid !== "edit" || !Rb.point) return null;
return { x: Math.round(Rb.point.x * 10000) / 10000, z: Math.round(Rb.point.z * 10000) / 10000 };
}
function rb() { return a.BimAplicar || null; }
function sb(Qb) {
if (da.st === Qb && da.ctx) return da.ctx;
var Rb = { vaos: {}, ralos: [] }, Sb = a.BimEdit;
try { Rb.vaos = Sb.vaosDasParedes(Qb, q.avaliar) || {}; } catch (Tb) { Rb.vaos = {}; }
try { Rb.ralos = Sb.furosDosRalos && q.avaliar ? Sb.furosDosRalos(Qb, q.avaliar) : []; } catch (Tb) { Rb.ralos = []; }
da.st = Qb; da.ctx = Rb; return Rb;
}
function tb(Qb, Rb, Sb) {
if (Qb != null) q.raycast(Qb, Rb);
var Tb = q.hits() && q.hits()[0];
return rb().alvo(I(), Tb && Tb.point ? { id: Oa(), p: { x: Tb.point.x, y: Tb.point.y, z: Tb.point.z }, dist: Tb.distance } : null, q.raioAtual ? q.raioAtual() : null, Sb);
}
function ub() { var Qb = u.p4, Rb = { material: Qb.material, codigo: Qb.codigo }; if (Qb.rev) Rb.rev = Qb.rev; return Rb; }
function vb() { return { de: u.p4.de, ate: u.p4.ate }; }
function wb() { if (ba.children.length) { fa(ba); if (q.sujar) q.sujar(); } da.chave = ""; da.previa = null; ea.style.display = "none"; }
function xb(Qb, Rb, Sb, Tb) {
var Ub = C(); if (!Ub) return; if (ea.parentNode !== Ub) Ub.appendChild(ea);
ea.textContent = Qb; ea.className = "bp-alvo" + (Tb ? " bp-alvo-nao" : ""); ea.style.display = "block";
var Vb = Ub.getBoundingClientRect(), Wb = ea.offsetWidth, Xb = ea.offsetHeight, Yb = Rb - Vb.left + 18, Zb = Sb - Vb.top + 20;
if (Yb + Wb > Vb.width - 6) Yb = Rb - Vb.left - Wb - 14; if (Zb + Xb > Vb.height - 6) Zb = Sb - Vb.top - Xb - 14;
ea.style.left = Math.max(4, Yb) + "px"; ea.style.top = Math.max(4, Zb) + "px";
}
function yb(Qb, Rb, Sb, Tb, Ub, Vb) {
if (!Qb || Qb.erro) { wb(); if (Qb && Qb.erro && Tb != null) xb(Qb.erro, Tb, Ub, true); return Qb || null; }
var Wb = I(), Xb = [Qb.id, Qb.face, Qb.camada, Qb.regiao, Qb.campo || "", Rb && Rb.material, Rb && Rb.rev ? Rb.rev.esp : 0, Sb && Sb.de, Sb && Sb.ate, Vb ? JSON.stringify(Rb) : ""].join("|");
if (Xb !== da.chave || da.do !== Wb) {
var Yb = rb().previa(Qb, Rb, Sb, sb(Wb), Vb); if (Yb.erro) { wb(); if (Tb != null) xb(Yb.erro, Tb, Ub, true); return Yb; }
fa(ba); da.chave = Xb; da.do = Wb; da.previa = Yb;
var Zb = rb().dados(Qb), _b = Math.max(Zb && Zb.rev ? +Zb.rev.esp || 0 : 0, Rb && Rb.rev ? +Rb.rev.esp || 0 : 0) + 0.004;
Yb.trechos.forEach(function ($b) {
var ac = null; $b.rev = { tipo: "pele", esp: _b }; try { ac = a.BimRevestCena.montar($b, { teto: 4000 }); } catch (dc) { ac = null; } if (!ac) return;
function bc(dc) { dc.position.set($b.M.x, $b.M.y, $b.M.z); dc.rotation.order = "YXZ"; dc.rotation.set($b.M.rx || 0, $b.M.ry || 0, 0); dc.renderOrder = 996; dc.frustumCulled = false; dc.raycast = function () {}; ba.add(dc); }
ac.malhas.forEach(function (dc) { var ec = new r.BufferGeometry(); ec.setAttribute("position", new r.BufferAttribute(dc.pos, 3)); ec.setIndex(new r.BufferAttribute(dc.idx, 1)); bc(new r.Mesh(ec, ca)); });
var cc = new r.BufferGeometry(); cc.setAttribute("position", new r.BufferAttribute(ac.borda, 3)); bc(new r.LineSegments(cc, X));
});
if (q.sujar) q.sujar();
}
if (Tb != null) xb(rb().etiqueta(da.previa), Tb, Ub);
return da.previa;
}
function zb() {
try { if (a.BimRevestUI && a.BimRevestUI.sincronizar) a.BimRevestUI.sincronizar(); } catch (Qb) {}
try { if (a.BimDelimitaUI && a.BimDelimitaUI.modeloMudou) a.BimDelimitaUI.modeloMudou(); } catch (Qb) {}
}
function Ab(Qb, Rb, Sb) {
if (!Rb || Rb.erro) { F((Rb && Rb.erro) || "Não deu para aplicar."); return { ok: false, erro: (Rb && Rb.erro) || "Não deu para aplicar." }; }
wb(); q.op(Rb.op); F(Sb + " (Ctrl+Z desfaz.)");
u.ultRevest = { id: Qb.id, face: Qb.face, camada: Rb.camada != null ? Rb.camada : Qb.camada, regiao: Qb.regiao || 0, comodo: Qb.tipo === "ambiente" };
return { ok: true, ref: u.ultRevest, texto: Sb };
}
function Bb(Qb, Rb, Sb) {
var Tb = Qb && !Qb.erro ? rb().previa(Qb, Rb, Sb, sb(I())) : null, Ub = rb().op(Qb, Rb, Sb, H), Vb = null;
if (Qb && !Qb.erro && Qb.tipo === "ambiente" && Qb.campo === "acabPiso" && !Qb.camada) Vb = { material: Qb.caixa.acabPiso || "", rev: (Qb.caixa.params && Qb.caixa.params.revPiso) || null };
var Wb = Ab(Qb, Ub, Rb.material + ": " + (Tb && !Tb.erro ? rb().etiqueta(Tb) : Ub.onde || ""));
if (Wb.ok && Vb) { Wb.ref.antes = Vb; Wb.ref.codigo = Rb.codigo || ""; }
return Wb;
}
function Cb(Qb, Rb) {
var Sb = J(), Tb = I(), Ub = u.passo, Vb = u.p4;
if (Ub === "face" && rb() && (Sb === "pintar" || Sb === "remover-pintura")) {
Da(); fa(S);
var Wb = tb(null, null, { comodo: Sb === "remover-pintura" || !!Vb.rev });
if (Sb === "pintar") { var Xb = Bb(Wb, ub(), vb()); if (Xb.ok && a.BimRevestUI) { try { a.BimRevestUI.aoAplicar(Xb.ref); } catch (yc) {} } }
else {
if (Wb.tipo === "ambiente" && !rb().dados(Wb)) Wb = tb(null, null, {});
Ab(Wb, Wb.erro ? Wb : rb().remover(Wb), "Pintura removida");
}
q.fechou(); return true;
}
var Yb = sa(Qb, Rb), Zb = Yb ? Yb.p : null, _b = Oa(), $b = Yb ? Math.max(Yb.tol, 0.08) : 0.3;
fa(S); Da();
if (Ub === "linhaRef") {
if (Sb === "alinhar" && Qa() && Qa().cliqueRef(Qb, Rb || (q.hits() && q.hits()[0]))) return true;
var ac = Zb && b().segmentoPerto(Tb, Zb, $b, { avaliar: q.avaliar, excluir: lb() });
if (!ac && Sb === "alinhar") { var bc = qb(Rb); if (bc) ac = b().segmentoPerto(Tb, bc, 0.1, { avaliar: q.avaliar, excluir: lb() }); }
if (!ac) { F("Não achei linha perto do clique: clique numa face, no eixo de uma parede ou num eixo da grade."); return true; }
Vb.ref = ac; u.pts = [Zb]; hb(Sb === "alinhar" ? "linhaAlvo" : "alvoV"); return true;
}
if (Ub === "linhaAlvo") {
if (Vb.ref && Vb.ref.corte && Qa() && Qa().cliqueAlvo(Qb, Rb || (q.hits() && q.hits()[0]))) return true;
if (Vb.ref && Vb.ref.corte) { F("Alinhar: a referência é uma COTA (" + Vb.ref.rotulo + "): clique o topo ou a base da parede no corte ou no 3D. Esc recomeça."); return true; }
var cc = Zb && b().segmentoPerto(Tb, Zb, $b, { avaliar: q.avaliar, excluir: lb(Vb.ref), paralelaA: Sb === "alinhar" ? Vb.ref : null });
if ((!cc || cc.id == null) && Sb === "alinhar") { var dc = qb(Rb); if (dc) cc = b().segmentoPerto(Tb, dc, 0.1, { avaliar: q.avaliar, excluir: lb(Vb.ref), paralelaA: Sb === "alinhar" ? Vb.ref : null }); }
if (!cc || cc.id == null) { F("Clique a linha de uma peça criada no OrçaPRO."); return true; }
var ec = Vb.ref;
if (kb(b().opAlinhar(Tb, ec, cc), "Alinhado")) nb(Tb, ec, cc);
return true;
}
if (j[Ub]) { if (_b == null || (!Zb && Ub !== "pecaF")) { F(l[Ub]); return true; } return ob(Ub, _b, Zb); }
if (Ub === "fonte") {
if (_b == null) { F("Clique numa peça criada no OrçaPRO."); return true; }
Vb.fonte = _b; u.pts = [Zb || { x: 0, z: 0 }];
if (Sb === "corresp-tipo") { hb("alvoT"); return true; }
var fc = b().pontosSimilar((Tb.caixas || []).concat(Tb.familias || []).filter(function (yc) { return yc.id === _b; })[0]);
if (!fc) { var gc = b().opSimilar(Tb, _b, [], H); F(gc.erro || "Esta peça não tem Criar similar."); Vb.fonte = null; u.pts = []; return true; }
Vb.pts = []; hb("pS1"); return true;
}
if (Ub === "pS1" || Ub === "pS2") {
if (!Zb) return true;
Vb.pts.push(Zb);
var hc = (Tb.caixas || []).concat(Tb.familias || []).filter(function (yc) { return yc.id === Vb.fonte; })[0], ic = b().pontosSimilar(hc);
if (Vb.pts.length < ic) { u.pts = [Zb]; hb("pS2"); return true; }
var jc = Vb.fonte, kc = b().opSimilar(Tb, jc, Vb.pts, H);
if (kb(kc, "Peça similar criada", true)) { Vb.pts = []; u.pts = []; hb("pS1"); Vb.fonte = jc; }
else { Vb.pts = []; hb("pS1"); }
return true;
}
if (Ub === "alvoT") { if (_b == null) { F(l.alvoT); return true; } kb(b().opCorresponderTipo(Tb, Vb.fonte, _b, H), "Tipo correspondido", true); return true; }
if (Ub === "baseE") { if (!Zb) return true; kb(b().opEscala(Tb, u.sel, Zb, Vb.fator), "Escala " + String(Vb.fator).replace(".", ",") + "×"); return true; }
if (Ub === "canto") {
var lc = Zb && b().cantoPerto(Tb, Zb, 1.2);
if (!lc) { F("Não achei canto de duas paredes perto do clique."); return true; }
var mc = jb(Tb, lc.a), nc = jb(Tb, lc.b), oc = String(lc.a) < String(lc.b) ? mc : nc, pc = oc === mc ? nc : mc;
kb({ op: { op: "ajustar", id: oc.id, campos: { uniao: { com: pc.id, modo: Vb.juntaModo } } } }, "Junta: " + n.filter(function (yc) { return yc[0] === Vb.juntaModo; })[0][1], true);
return true;
}
if (Ub === "pecaU1") {
var qc = _b != null ? jb(Tb, _b) : null;
if (Sb === "alternar-uniao" && Zb && (!qc || qc.tipo === "parede")) {
var rc = b().cantoPerto(Tb, Zb, 0.8);
if (rc) { kb({ op: { op: "alternarUniao", a: rc.a, b: rc.b } }, "Ordem de união alternada: agora passa a outra parede", true); return true; }
}
if (_b == null) { F(l.pecaU1); return true; }
Vb.a = { id: _b, p: Zb }; u.pts = [Zb || { x: 0, z: 0 }]; hb("pecaU2"); return true;
}
if (Ub === "pecaU2") {
if (_b == null || !Vb.a) { F(l.pecaU2); return true; }
if (_b === Vb.a.id) { F("Clique OUTRA peça."); return true; }
var sc = { alternarUniao: "alternarUniao", "unir-geo": "unirGeometria", "desunir-geo": "desunirGeometria", "alternar-uniao": "alternarUniao" }[Sb];
kb({ op: { op: sc, a: Vb.a.id, b: _b } }, { alternarUniao: "Ordem de união alternada", unirGeometria: "Unidas (a de maior prioridade corta a outra)", desunirGeometria: "Desunidas" }[sc]);
return true;
}
if (Ub === "face") {
var tc = _b != null ? jb(Tb, _b) : null, uc = ib(), vc = o();
if (!tc || !uc || !vc) { F("Clique na face de uma parede ou laje criada no OrçaPRO."); return true; }
var wc = vc.faceDoPonto(tc, uc);
if (!wc || !(vc.FACES[tc.tipo] || []).length) { F("Pintar vale para as faces, o topo e as laterais da parede e para a laje (superior/inferior)."); return true; }
if (Sb === "dividir-face") {
if (tc.tipo !== "parede") { F("Dividir face (barrado) vale para a face da parede."); return true; }
var xc = ((tc.divFaces || {})[wc.face] || []).slice();
if (xc.some(function (yc) { return Math.abs(yc - Vb.barrado) < 1e-3; })) { F("A face já está dividida a " + d(Vb.barrado) + " m."); return true; }
xc.push(Vb.barrado); xc.sort(function (yc, zc) { return yc - zc; });
kb({ op: { op: "dividirFace", id: _b, face: wc.face, alturas: xc } }, vc.ROTULO_FACE[wc.face] + " dividida a " + d(Vb.barrado) + " m", true);
}
return true;
}
return false;
}
function Db(Qb, Rb, Sb) {
var Tb = a.BimAcabVis, Ub = Tb ? Tb.porNome(Qb) : null;
if (!Ub) { var Vb = "#" + new r.Color(Rb).getHexString(); Ub = { id: "cor:" + Vb, rotulo: String(Qb || "Pintura"), cor: Vb, slug: "", rug: 0.85, met: 0 }; }
return q.acabMat ? q.acabMat(Ub, Sb) : new r.MeshStandardMaterial({ color: new r.Color(Rb), side: r.DoubleSide, polygonOffset: Sb, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
}
function Eb(Qb) {
fa(W);
var Rb = a.BimAcabVis; if (!c() || !Rb) return;
var Sb = []; try { Sb = a.BimEdit && a.BimEdit.furosDosRalos && q.avaliar ? a.BimEdit.furosDosRalos(Qb, q.avaliar) : []; } catch (Tb) { Sb = []; }
(Qb.ambientes || []).forEach(function (Tb) {
if (a.BimRevestCena && a.BimRevestCena.volumeDoComodo(Tb, "acabPiso")) return;
var Ub = Tb && Tb.calc, Vb = Rb.resolver(Tb && Tb.acabPiso, "piso");
if (!Ub || !Vb || !Ub.contorno || Ub.contorno.length < 3) return;
var Wb = a.BimRevestCena && a.BimRevestCena.pisoLivre ? a.BimRevestCena.pisoLivre(Tb, Sb) : null;
if (Wb && !Wb.length) return;
var Xb = Wb ? Wb.map(function (cc) { return new r.Shape(cc.map(function (dc) { return new r.Vector2(dc.x, dc.z); })); }) : new r.Shape(Ub.contorno.map(function (cc) { return new r.Vector2(cc.x, cc.z); }));
if (!Wb) (Ub.furos || []).forEach(function (cc) { if (cc && cc.length > 2) Xb.holes.push(new r.Path(cc.map(function (dc) { return new r.Vector2(dc.x, dc.z); }))); });
var Yb = {};
if (!Wb) Sb.forEach(function (cc) {
if (Yb[cc.ralo] || Math.abs((+cc.y || 0) - (+Ub.base || 0)) > 0.5 || !cc.pts || cc.pts.length < 3) return;
var dc = false, ec = Ub.contorno, fc, gc;
for (fc = 0, gc = ec.length - 1; fc < ec.length; gc = fc++) { if (((ec[fc].z > cc.z) !== (ec[gc].z > cc.z)) && (cc.x < (ec[gc].x - ec[fc].x) * (cc.z - ec[fc].z) / (ec[gc].z - ec[fc].z) + ec[fc].x)) dc = !dc; }
if (!dc) return;
Yb[cc.ralo] = 1;
Xb.holes.push(new r.Path(cc.pts.map(function (hc) { return new r.Vector2(hc.x, hc.z); })));
});
var Zb = new r.ShapeGeometry(Xb), _b = Zb.attributes.position, $b = (+Ub.base || 0) + 0.004;
for (var ac = 0; ac < _b.count; ac++) _b.setXYZ(ac, _b.getX(ac), $b, _b.getY(ac));
Zb.computeVertexNormals(); Zb.computeBoundingSphere();
var bc = new r.Mesh(Zb, Db(Vb.rotulo, Vb.cor, true)); bc.renderOrder = 1; bc.userData = { acabPiso: Tb.id }; bc.raycast = function () {};
W.add(bc);
if (q.acabRegistrar) q.acabRegistrar(bc);
});
}
function Fb(Qb) {
fa(V);
var Rb = o(); if (!c() || !Rb || !a.BimArq) return;
var Sb = (Qb.caixas || []).filter(function (Vb) { return Vb && Vb.pinturas; }), Tb = (Qb.platibandas || []).filter(function (Vb) { return Vb && Vb.ok && Vb.pinturas; }); if (!Sb.length && !Tb.length) return;
var Ub = {}; try { Ub = a.BimEdit.vaosDasParedes(Qb, q.avaliar) || {}; } catch (Vb) { Ub = {}; }
Sb.forEach(function (Vb) {
Rb.regioes(Vb, Ub[Vb.id] ? Ub[Vb.id].aceitos : null, Qb).forEach(function (Wb) {
if (Wb.camada) return;
var Xb = Rb.desenhoRegiao(Vb, Wb.face, Wb.regiao, Ub[Vb.id] ? Ub[Vb.id].aceitos : null); if (!Xb) return;
var Yb = Db(Wb.material, Wb.cor, true);
var Zb = null;
if (Xb.laje) {
var _b = Xb.contorno ? Xb.contorno : Vb.contorno ? Vb.contorno.map(function (pc) { return [pc.x, pc.z]; }) : (function () { var pc = a.BimArq.frameDe(Vb); return [[-pc.L / 2, -pc.t / 2], [pc.L / 2, -pc.t / 2], [pc.L / 2, pc.t / 2], [-pc.L / 2, pc.t / 2]].map(function (qc) { return a.BimArq.aMundo(pc, qc[0], qc[1]); }); })();
var $b = new r.Shape(_b.map(function (pc) { return new r.Vector2(pc[0], pc[1]); }));
(Vb.furos || []).forEach(function (pc) { $b.holes.push(new r.Path(pc.pts.map(function (qc) { return new r.Vector2(qc.x, qc.z); }))); });
Zb = new r.ShapeGeometry($b);
var ac = Zb.attributes.position; for (var bc = 0; bc < ac.count; bc++) { var cc = ac.getX(bc), dc = ac.getY(bc); ac.setXYZ(bc, cc, Xb.y, dc); }
} else {
var ec = new r.Shape(Xb.poli.map(function (pc) { return new r.Vector2(pc[0], pc[1]); }));
Xb.furos.forEach(function (pc) { ec.holes.push(new r.Path(pc.map(function (qc) { return new r.Vector2(qc[0], qc[1]); }))); });
var fc = Vb.revests && a.BimRevestCena ? a.BimRevestCena.resto(Vb, Wb.face, Xb, Ub[Vb.id] ? Ub[Vb.id].aceitos : null) : null;
if (fc) {
if (!fc.idx.length) return;
var gc = [], hc = []; for (var ic = 0; ic < fc.pos.length; ic += 2) { gc.push(fc.pos[ic], fc.pos[ic + 1], 0); hc.push(fc.pos[ic], fc.pos[ic + 1]); }
Zb = new r.BufferGeometry(); Zb.setAttribute("position", new r.Float32BufferAttribute(gc, 3)); Zb.setAttribute("uv", new r.Float32BufferAttribute(hc, 2)); Zb.setIndex(fc.idx);
} else Zb = new r.ShapeGeometry(ec);
var jc = Zb.attributes.position; for (var kc = 0; kc < jc.count; kc++) { var lc = jc.getX(kc), mc = jc.getY(kc), nc = a.BimArq.aMundo(Xb.frame, lc, Xb.w); jc.setXYZ(kc, nc[0], mc, nc[1]); }
}
Zb.computeVertexNormals(); Zb.computeBoundingSphere();
var oc = new r.Mesh(Zb, Yb); oc.renderOrder = 2; oc.userData = { p4Pintura: Vb.id, face: Wb.face, regiao: Wb.regiao }; oc.raycast = function () {};
V.add(oc);
if (q.acabRegistrar) q.acabRegistrar(oc);
});
});
if (Rb.requadros) Sb.forEach(function (Vb) {
var Wb = Ub[Vb.id] ? Ub[Vb.id].aceitos : null; if (!Wb || !Wb.length) return;
var Xb = {};
Rb.requadros(Vb, Wb, Qb).forEach(function (Yb) {
var Zb = Yb.face + "|" + Yb.regiao + (Yb.neutro ? "|n" : ""); (Xb[Zb] = Xb[Zb] || { q: Yb, pos: [], idx: [], uv: [] });
var _b = Xb[Zb], $b = _b.pos.length / 3, ac = Yb.quad;
ac.forEach(function (gc) { _b.pos.push(gc[0], gc[1], gc[2]); });
var bc = ac[0], cc = ac[1], dc = ac[3], ec = Math.sqrt(Math.pow(cc[0] - bc[0], 2) + Math.pow(cc[1] - bc[1], 2) + Math.pow(cc[2] - bc[2], 2)), fc = Math.sqrt(Math.pow(dc[0] - bc[0], 2) + Math.pow(dc[1] - bc[1], 2) + Math.pow(dc[2] - bc[2], 2));
_b.uv.push(0, 0, ec, 0, ec, fc, 0, fc); _b.idx.push($b, $b + 1, $b + 2, $b, $b + 2, $b + 3);
});
Object.keys(Xb).forEach(function (Yb) {
var Zb = Xb[Yb], _b = Db(Zb.q.material, Zb.q.cor, true);
var $b = new r.BufferGeometry(); $b.setAttribute("position", new r.Float32BufferAttribute(Zb.pos, 3)); $b.setAttribute("uv", new r.Float32BufferAttribute(Zb.uv, 2)); $b.setIndex(Zb.idx); $b.computeVertexNormals(); $b.computeBoundingSphere();
var ac = new r.Mesh($b, _b); ac.renderOrder = 2; ac.userData = { p4Pintura: Vb.id, face: Zb.q.face, regiao: Zb.q.regiao, requadro: true, matNome: Zb.q.material, neutro: !!Zb.q.neutro }; ac.raycast = function () {};
V.add(ac);
if (q.acabRegistrar) q.acabRegistrar(ac);
});
});
Tb.forEach(function (Vb) {
Rb.regioes(Vb, null, Qb).forEach(function (Wb) {
var Xb = Db(Wb.material, Wb.cor, true), Yb = [], Zb = [], _b = [];
Rb.quadsPlatibanda(Vb, Wb.face).forEach(function (bc) {
var cc = Yb.length / 3, dc = Math.sqrt(Math.pow(bc[1][0] - bc[0][0], 2) + Math.pow(bc[1][2] - bc[0][2], 2)), ec = bc[3][1] - bc[0][1];
bc.forEach(function (fc) { Yb.push(fc[0], fc[1], fc[2]); }); _b.push(0, 0, dc, 0, dc, ec, 0, ec);
Zb.push(cc, cc + 1, cc + 2, cc, cc + 2, cc + 3);
});
if (!Zb.length) return;
var $b = new r.BufferGeometry(); $b.setAttribute("position", new r.Float32BufferAttribute(Yb, 3)); $b.setAttribute("uv", new r.Float32BufferAttribute(_b, 2)); $b.setIndex(Zb); $b.computeVertexNormals(); $b.computeBoundingSphere();
var ac = new r.Mesh($b, Xb); ac.renderOrder = 2; ac.userData = { p4Pintura: Vb.id, face: Wb.face, regiao: 0 }; ac.raycast = function () {};
V.add(ac);
if (q.acabRegistrar) q.acabRegistrar(ac);
});
});
}
function Gb(Qb) {
var Rb = b().opCota(E(u.pts[0]), E(u.pts[1]), Qb, H("e"));
if (bb(Rb, "Cota de " + d(b().distAng(u.pts[0], u.pts[1]).dist) + " m gravada")) { fa(S); _a(); }
}
function Hb(Qb) {
var Rb = J(), Sb = null;
if ((u.passo === "destino") && u.pts[0]) Sb = { tipo: "mover", dx: Qb.x - u.pts[0].x, dz: Qb.z - u.pts[0].z };
else if (u.passo === "eixo2" && u.pts[0] && (Math.abs(Qb.x - u.pts[0].x) + Math.abs(Qb.z - u.pts[0].z)) > 1e-6) Sb = { tipo: "espelhar", ax: u.pts[0].x, az: u.pts[0].z, bx: Qb.x, bz: Qb.z, v: 2 };
else if (u.passo === "final" && u.pts[1]) Sb = { tipo: "girar", cx: u.pts[0].x, cz: u.pts[0].z, graus: Ea(u.pts[0], u.pts[1], Qb) };
var Tb = [];
if (u.pts[0] && u.passo !== "pos") Tb.push([u.pts[0], Qb]);
if (u.passo === "pos" && u.pts[1]) { var Ub = b().desenhoCota({ a: u.pts[0], b: u.pts[1], off: b().offsetCota(u.pts[0], u.pts[1], Qb) }); if (Ub) Tb.push([Ub.l1, Ub.l2], Ub.e1, Ub.e2); }
if (u.passo === "final" && u.pts[1]) Tb.push([u.pts[0], u.pts[1]]);
var Vb = ga(Tb, Y, t.base + 0.02); if (Vb) S.add(Vb);
var Wb = ka();
if (!Sb || Rb === "cota" || (!u.sel.length && !Wb.length)) return;
var Xb = Rb === "matriz" ? b().passosMatriz({ tipo: "linear", n: u.mat.n, dx: Sb.dx, dz: Sb.dz }) : [Sb], Yb = [], Zb = I();
var _b = b().geometria(Zb, {}).els.filter(function (ac) { return u.sel.indexOf(ac.id) >= 0; });
Xb.forEach(function (ac) { _b.forEach(function (bc) { bc.segs.forEach(function (cc) { if (cc.k !== "eixo") Yb.push([b().ponto(cc.a, ac), b().ponto(cc.b, ac)]); }); }); });
Xb.forEach(function (ac) { b().segmentosInst(Zb, Wb, ac).forEach(function (bc) { Yb.push(bc); }); });
var $b = ga(Yb, _, t.base + 0.03); if ($b) S.add($b);
if (Rb === "mover" && Sb.tipo === "mover" && u.sel.length) oa(Zb, { op: "transformar", ids: u.sel.slice(), T: Sb, copia: false }, null, u.sel);
}
function Ib(Qb) {
if (!t.p1) return;
var Rb = { x: t.p1.x, z: t.p1.z }, Sb;
if (t.sub === "laje" || t.sub === "cobertura") Sb = [[Rb, { x: Qb.x, z: Rb.z }], [{ x: Qb.x, z: Rb.z }, Qb], [Qb, { x: Rb.x, z: Qb.z }], [{ x: Rb.x, z: Qb.z }, Rb]];
else Sb = [[Rb, Qb]];
var Tb = ga(Sb, Y, t.base + 0.02); if (Tb) S.add(Tb);
if (t.sub === "parede" && q.paredePrevia) q.paredePrevia(t.p1, Qb);
if (t.sub === "inst" && q.tuboPrevia) q.tuboPrevia(t.p1, Qb);
}
function Jb(Qb) {
fa(T);
if (!c()) return;
(Qb.cotas || []).forEach(function (Rb) {
var Sb = b().desenhoCota(Rb); if (!Sb) return;
var Tb = (+Rb.a.y || 0) + 0.02, Ub = 0.12, Vb = [];
var Wb = (Sb.l2.x - Sb.l1.x) / Sb.valor, Xb = (Sb.l2.z - Sb.l1.z) / Sb.valor;
[Sb.l1, Sb.l2].forEach(function (_b) { Vb.push([{ x: _b.x - (Wb + Sb.nx) * Ub / 2, z: _b.z - (Xb + Sb.nz) * Ub / 2 }, { x: _b.x + (Wb + Sb.nx) * Ub / 2, z: _b.z + (Xb + Sb.nz) * Ub / 2 }]); });
var Yb = ga([[Sb.l1, Sb.l2], Sb.e1, Sb.e2].concat(Vb), $, Tb); if (Yb) { Yb.userData.cotaId = Rb.id; T.add(Yb); }
var Zb = q.rotulo(d(Sb.valor) + " m", "#1f6fb2");
Zb.position.set(Sb.meio.x + Sb.nx * 0.18, Tb, Sb.meio.z + Sb.nz * 0.18); Zb.userData.cotaId = Rb.id;
T.add(Zb); q.reescalar(Zb);
});
}
function Kb() {
var Qb = u.ult, Rb = u.ultE;
if (!B() || !t.sub || /^(cota|inst|telhado)/.test(t.sub) || !Qb || !Qb.lista || Qb.lista.length < 2 || !Rb) return false;
try { var Sb = document.elementFromPoint(Rb.clientX, Rb.clientY); if (!Sb || !C().contains(Sb)) return false; } catch (Tb) { return false; }
b().escolherCiclo(u.ciclo, Qb.lista, { x: Rb.clientX, y: Rb.clientY }, true);
Pb.mover(Rb);
return true;
}
function Lb(Qb) { return Qb && (/^(INPUT|TEXTAREA|SELECT)$/.test(Qb.tagName || "") || Qb.isContentEditable) && !L.contains(Qb); }
document.addEventListener("keydown", function (Qb) {
if (!B()) return;
var Rb = Qb.target || {};
if (Lb(Rb) || L.contains(Rb)) return;
if (Qb.key === "F3") { if (a.BimBarraSnaps && a.BimBarraSnaps.atendeTeclas && a.BimBarraSnaps.atendeTeclas()) return; Qb.preventDefault(); Qb.stopPropagation(); Ia(); return; }
if (Qb.key === "Tab" && !Qb.ctrlKey && !Qb.metaKey && !Qb.altKey && !Qb.shiftKey && Kb()) { Qb.preventDefault(); Qb.stopPropagation(); return; }
if (Qb.key === "Escape") {
u.tecla = "";
if (u.arrasto) { u.arrasto = null; Ua(); Qb.stopPropagation(); return; }
if (Pa && Pa.arrastando()) { Qb.preventDefault(); Qb.stopPropagation(); Pa.cancelar(); return; }
if (J() && u.pts.length) { Qb.preventDefault(); Qb.stopPropagation(); $a(); F("Passo cancelado. Esc de novo sai da ferramenta."); return; }
if (t.sub && !t.p1) {
Qb.preventDefault(); Qb.stopPropagation(); q.desarmar();
try { if (a.BimRibbon) a.BimRibbon.desligarTodas(); if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita(); } catch (Zb) {}
F("Ferramenta encerrada. Esc de novo " + (u.sel.length ? "limpa a seleção." : "fecha o editor.")); return;
}
if (!t.sub && u.sel.length) { Qb.preventDefault(); Qb.stopPropagation(); Na([]); return; }
return;
}
if (Qb.key === "Enter") {
var Sb = J();
if (Sb && u.passo === "sel" && (u.sel.length || ka().length)) { Qb.preventDefault(); Qb.stopPropagation(); ab(); return; }
if (Sb === "cota" && u.passo === "pos") { Qb.preventDefault(); Qb.stopPropagation(); Gb(0.5); return; }
if (ra() && (Q.value || R.value)) { Qb.preventDefault(); Qb.stopPropagation(); Fa(); return; }
return;
}
if ((Qb.key === "Delete" || Qb.key === "Del") && !t.sub && u.sel.length) {
Qb.preventDefault(); Qb.stopPropagation();
var Tb = I(), Ub = u.sel.filter(function (Zb) { return b().fixado(Tb, Zb); }), Vb = u.sel.filter(function (Zb) { return Ub.indexOf(Zb) < 0; });
try { if (a.BimSelInst && a.BimSelInst.interceptarApagar && a.BimSelInst.interceptarApagar(u.sel.slice())) return; } catch (Zb) {}
var Wb = Vb.map(function (Zb) { return { op: "apagar", id: Zb }; });
try { var Xb = a.EleAparelhos && a.EleAparelhos.aoApagar && a.BIM ? a.EleAparelhos.aoApagar(a.BIM.editarOps(), Wb, function (Zb, _b, $b) { return a.BIM.familiaAvaliar(Zb, _b, $b); }, (a.BIM.editarEstado && a.BIM.editarEstado() || {}).estado) : null; if (Xb && a.confirm(Xb.texto)) Xb.ops.forEach(function (Zb) { Wb.push(Zb); }); } catch (Zb) {}
if (Wb.length === 1) q.op(Wb[0]);
else if (Wb.length) q.op({ op: "lote", id: "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), origem: "modificar", pedido: "Apagar " + Wb.length + " elementos", ops: Wb });
F(Vb.length + " elemento(s) apagado(s)" + (Vb.length > 1 ? " (Ctrl+Z desfaz de uma vez)." : " (Ctrl+Z desfaz).") + (Ub.length ? " " + Ub.length + " fixado(s) ficou(aram): use Desafixar antes." : "")); return;
}
if (Qb.ctrlKey || Qb.metaKey || Qb.altKey) return;
if (ra() && /^[0-9.,-]$/.test(Qb.key)) {
Qb.preventDefault(); Qb.stopPropagation();
var Yb = Aa() === "ang" ? R : Q;
if (L.style.display === "none" && u.ultP) Ca(null, ra(), u.ultP);
L.style.display = "flex"; Yb.focus(); Yb.value += Qb.key; return;
}
Nb(Qb);
}, true);
function Mb(Qb) {
try {
var Rb = a.BimRibbon, Sb = b().FITA, Tb = null;
if (!Rb || !Rb.disponibilidade) return "";
if (Sb) Object.keys(Sb).forEach(function (Vb) { (Sb[Vb] || []).forEach(function (Wb) { if (!Tb && Wb && Wb.sub === Qb) Tb = Wb.id; }); });
if (!Tb) Tb = Qb;
if (!Rb.comando(Tb)) return "";
var Ub = Rb.disponibilidade(Tb);
return Ub.ok || Ub.emBreve ? "" : Ub.motivo;
} catch (Vb) { return ""; }
}
function Nb(Qb) {
if (!/^[a-zA-Z]$/.test(Qb.key) || Qb.repeat) return;
var Rb = Date.now(), Sb = Qb.key.toUpperCase();
var Tb = null; try { var Ub = a.BimInstTipos; Tb = Ub && Ub.atalhos ? Ub.atalhos() : null; } catch (_b) { Tb = null; }
var Vb = p.parTecla(u.tecla, Rb - u.teclaT, Sb, Tb);
u.tecla = (Rb - u.teclaT < 1200 ? u.tecla : "") + Sb; u.teclaT = Rb;
if (Vb.doOutro && !b().ATALHOS[Vb.par] && !(b().ATALHOS_CMD && b().ATALHOS_CMD[Vb.par])) { u.tecla = Vb.buffer; return; }
var Wb = b().ATALHOS[u.tecla.slice(-2)];
if (Wb) {
Qb.preventDefault(); Qb.stopPropagation(); u.tecla = "";
var Xb = Mb(Wb);
if (Xb) { var Yb = a.BimShell; if (Yb && Yb.status) Yb.status(Xb); try { if (a.UI && UI.toast) UI.toast(Xb, "aviso"); } catch (_b) {} return; }
if (t.sub !== Wb) q.armar(Wb); return;
}
var Zb = b().ATALHOS_CMD && b().ATALHOS_CMD[u.tecla.slice(-2)];
if (Zb && a.BimShell && a.BimShell.executar) { Qb.preventDefault(); Qb.stopPropagation(); u.tecla = ""; a.BimShell.executar(Zb); return; }
}
function Ob() { var Qb = C(), Rb = Qb && Qb.closest ? (Qb.closest(".bim-revit") || Qb) : Qb; return !!(Rb && Rb.isConnected && Rb.getClientRects().length); }
document.addEventListener("keydown", function (Qb) {
if (B() || !c() || s.alive === false) return;
if (Qb.ctrlKey || Qb.metaKey || Qb.altKey) return;
if (!/^[a-zA-Z]$/.test(Qb.key)) { if (Qb.key === "Escape") u.tecla = ""; return; }
var Rb = Qb.target || {};
if (Lb(Rb) || L.contains(Rb)) return;
if ((s.fly && s.fly.on) || (s.xr && s.xr.on)) return;
try { if (document.getElementById("modal-bg")) return; } catch (Sb) {}
try { if ([].slice.call(document.querySelectorAll('[aria-modal="true"], .rv-tlist, #hid-tracar')).some(function (Sb) { return Sb.getClientRects().length > 0 && (window.getComputedStyle(Sb).visibility !== "hidden"); })) return; } catch (Sb) {}
if (!Ob()) return;
Nb(Qb);
}, true);
if (G() && G().aoMudar) G().aoMudar(function (Qb, Rb) {
try {
if (!B() || !u.ultE || !t.sub || !ra()) return;
Pb.mover({ clientX: u.ultE.clientX, clientY: u.ultE.clientY, pointerType: u.ultE.pointerType, shiftKey: !!Rb.shift, ctrlKey: !!Rb.ctrl, metaKey: false });
} catch (Sb) {}
});
var Pb = {
ativo: B,
mover: function (Qb) {
if (!B()) return false;
P();
var Rb = a.BimInstColocar && a.BimInstColocar.tela;
if (Rb && Rb.engatado && Rb.engatado()) {
q.marcaEsconder(); fa(S); Da(); ea.style.display = "none";
u.ult = null; u.ultE = { clientX: Qb.clientX, clientY: Qb.clientY, shiftKey: !!Qb.shiftKey, pointerType: Qb.pointerType };
return true;
}
if (!t.sub) { if (!u.cotasTmp.length) q.marcaEsconder(); return true; }
if (t.sub === "apagar" || t.sub === "anotar") return false;
if (t.sub === "familia") {
var Sb = q.ghost(Qb);
if (Sb) {
var Tb = Sb.vao, Ub = a.BimPlantaModelar, Vb = Tb && Ub && Ub.vaoTexto ? Ub.vaoTexto(Tb) : "";
q.marcaEsconder(); fa(S); Da();
u.ult = null; u.ultE = { clientX: Qb.clientX, clientY: Qb.clientY, shiftKey: !!Qb.shiftKey, pointerType: Qb.pointerType };
if (Vb) xb(Vb, Qb.clientX, Qb.clientY, !Tb.c.ok); else ea.style.display = "none";
return true;
}
}
var Wb = q.raycast(Qb.clientX, Qb.clientY);
if (rb() && (t.sub === "pintar" || t.sub === "remover-pintura")) {
q.marcaEsconder(); if (Qb.buttons && Qb.pointerType !== "touch") { wb(); return true; }
if (t.sub === "pintar") { yb(tb(null, null, { comodo: !!u.p4.rev }), ub(), vb(), Qb.clientX, Qb.clientY); return true; }
var Xb = tb(null, null, { comodo: true }); if (Xb.tipo === "ambiente" && !rb().dados(Xb)) Xb = tb(null, null, {});
if (rb().dados(Xb)) yb(Xb, {}, null, Qb.clientX, Qb.clientY, true); else wb();
return true;
}
if (J() === "alinhar" && Qa() && Qa().hover(Qb, Wb)) { q.marcaEsconder(); fa(S); return true; }
var Yb = sa(Qb, Wb); if (!Yb) return true;
u.ult = Yb; u.ultE = { clientX: Qb.clientX, clientY: Qb.clientY, shiftKey: !!Qb.shiftKey, pointerType: Qb.pointerType };
za(Yb);
xa(Yb);
var Zb = ra(), _b = Yb.p;
if (!J() && t.p1 && (t.sub === "parede" || t.sub === "viga" || t.sub === "inst")) { var $b = q.ajustar(E(Yb.p), Qb); _b = { x: $b.x, z: $b.z }; }
if (!J() && t.sub === "inst" && !t.p1 && a.BimInstUI && a.BimInstUI.alinharPonto) {
var ac = a.BimInstUI.alinharPonto(null, { x: _b.x, y: t.base, z: _b.z }, Qb, { desenhar: true });
if (ac) { _b = ac.p; za({ p: _b, tipo: null }); }
}
if (J()) { if (u.passo !== "sel") Hb(Yb.p); }
else if (t.p1) Ib(_b);
if (Zb && u.passo !== "pos") Ca(Qb, Zb, _b);
else if (!L.contains(document.activeElement)) L.style.display = "none";
return true;
},
repetir: function () { if (!B() || !t.sub || !u.ultE) return false; return Pb.mover({ clientX: u.ultE.clientX, clientY: u.ultE.clientY, pointerType: u.ultE.pointerType, shiftKey: u.ultE.shiftKey }); },
clique: function (Qb, Rb) {
if (!B()) return null;
var Sb = J();
if (Sb && a.HidCantoUI && a.HidCantoUI.engajado()) { F("Clique em cima do outro tubo. Esc cancela."); return true; }
if (!Sb) {
if (!t.sub || t.sub === "apagar" || t.sub === "anotar") return null;
var Tb = sa(Qb, Rb); if (!Tb) return null;
var Ub = ya(Tb.p); if (Ub === true) return true;
Da(); fa(S);
q.cotaSnap(!Ub && Tb.sn && Tb.sn.ky === "topo" ? Tb.y : null);
return E(Ub || Tb.p);
}
if (u.passo === "sel") {
var Vb = Oa();
if (Vb == null) { F("Só elemento CRIADO no OrçaPRO se transforma (o IFC importado não muda)."); return true; }
var Wb = u.sel.indexOf(Vb) >= 0;
Na(Qb.ctrlKey || Qb.metaKey || Qb.shiftKey ? (Wb ? u.sel.filter(function (Zb) { return Zb !== Vb; }) : u.sel.concat([Vb])) : [Vb]);
if (!(Qb.ctrlKey || Qb.metaKey || Qb.shiftKey)) ab();
else F(m[Sb] + ": " + u.sel.length + " selecionado(s). Enter segue.");
return true;
}
if (k[u.passo]) return Cb(Qb, Rb);
var Xb = sa(Qb, Rb); if (!Xb) { F("Não achei o ponto no plano de trabalho."); return true; }
fb(Sb, !!(Qb && (Qb.ctrlKey || Qb.metaKey) && Qb.altKey));
var Yb = ya(Xb.p); if (Yb === true) return true;
fa(S); Da();
gb(Yb || Xb.p);
return true;
},
cliquePlanta: function (Qb, Rb, Sb) {
if (!B()) return false;
var Tb = J(); if (!Tb) return false;
if (a.HidCantoUI && a.HidCantoUI.engajado()) { F("Clique em cima do outro tubo. Esc cancela."); return true; }
Sb = Sb || {};
if (u.passo === "sel") {
if (Rb == null || !Ma(Rb)) { F("Só elemento CRIADO no OrçaPRO se transforma (o IFC importado não muda)."); return true; }
var Ub = u.sel.indexOf(Rb) >= 0, Vb = !!(Sb.ctrl || Sb.shift);
Na(Vb ? (Ub ? u.sel.filter(function (Wb) { return Wb !== Rb; }) : u.sel.concat([Rb])) : [Rb]);
if (!Vb) ab(); else F(m[Tb] + ": " + u.sel.length + " selecionado(s). Enter segue.");
return true;
}
if (u.passo === "linhaRef" || u.passo === "linhaAlvo") return mb(Sb.raw && isFinite(Sb.raw.x) ? Sb.raw : Qb, Sb.tol);
if (j[u.passo]) {
if (Rb == null || !Ma(Rb)) { F(l[u.passo]); return true; }
return ob(u.passo, Rb, Sb.raw && isFinite(Sb.raw.x) ? Sb.raw : Qb);
}
if (k[u.passo]) { F(m[Tb] + ": esta etapa pega a face/linha da peça na vista 3D."); return true; }
fb(Tb, !!(Sb.ctrl && Sb.alt));
fa(S); Da(); gb(Qb);
return true;
},
basePlanta: function () { return B() ? ra() : null; },
selecionar: function (Qb, Rb) {
if (!B()) return;
var Sb = Rb ? Oa() : null;
if (Sb == null) { if (u.sel.length) Na([]); return; }
var Tb = u.sel.indexOf(Sb) >= 0;
Na(Qb && (Qb.ctrlKey || Qb.metaKey || Qb.shiftKey) ? (Tb ? u.sel.filter(function (Ub) { return Ub !== Sb; }) : u.sel.concat([Sb])) : [Sb]);
if (u.sel.length === 1 && u.cotasTmp.length) F("Clique numa cota para mudar a distância; arraste as alças para esticar. Delete apaga; CO copia, MV move, RO gira, MM espelha.");
},
arrastoIniciar: function (Qb, Rb) {
if (!B() || J() || !u.sel.length || !a.BimSelecao) return false;
var Sb = I(), Tb = !!(Rb && Rb.copia);
if (!Tb && u.sel.some(function ($b) { return b().fixado(Sb, $b); })) { F("Elemento fixado: use Desafixar antes (a peça fixada não anda)."); return false; }
var Ub = q.planoPonto(Qb.clientX, Qb.clientY); if (!Ub) return false;
var Vb = b().geometria(Sb, { avaliar: q.avaliar }), Wb = {}; u.sel.forEach(function ($b) { Wb[$b] = 1; });
var Xb = { els: Vb.els.filter(function ($b) { return Wb[$b.id]; }), segs: Vb.segs.filter(function ($b) { return Wb[$b.id]; }), pontos: Vb.pontos.filter(function ($b) { return Wb[$b.id]; }) };
var Yb = { x: Ub.x, z: Ub.z }, Zb = b().snap(Yb, Xb, { tol: qa(Qb), tipos: { fim: true, meio: true, centro: true, intersecao: true } });
var _b = Zb ? { x: Zb.p.x, z: Zb.p.z } : Yb;
u.mov = { base: _b, dest: _b, geoSel: Xb, geo: b().geometria(Sb, { excluir: u.sel.slice(), avaliar: q.avaliar }), st: Sb, copia: Tb };
if (ia() && !Tb) ia().preparar(Sb);
if (a.BimEixo && a.BIM && a.BIM.telaDe && Qb.clientX != null) { u.mov.p0px = { x: Qb.clientX, y: Qb.clientY }; u.mov.eixo = null; u.mov.shiftAnt = false; u.mov.dy = 0; u.mov.vet = a.BimEixo.vetores(function ($b, ac, bc) { return a.BIM.telaDe($b, ac, bc); }, { x: _b.x, y: t.base, z: _b.z }); }
O.style.display = "none";
return true;
},
arrastoMover: function (Qb) {
var Rb = u.mov; if (!Rb) return false;
var Sb = q.planoPonto(Qb.clientX, Qb.clientY); if (!Sb) return true;
var Tb = a.BimBarraOpcoes && a.BimBarraOpcoes.cfg ? a.BimBarraOpcoes.cfg("mover") : null;
var Ub = Rb.p0px && Rb.vet ? a.BimEixo : null, Vb = 0, Wb = { x: Rb.base.x, y: t.base, z: Rb.base.z };
if (Ub) {
var Xb = { x: Qb.clientX - Rb.p0px.x, y: Qb.clientY - Rb.p0px.y }, Yb = !!Qb.shiftKey;
if (Yb && !Rb.shiftAnt && Rb.eixo) Rb.eixo = Ub.proximo(Rb.eixo);
Rb.shiftAnt = Yb;
if (!Rb.eixo) Rb.eixo = Ub.escolher(Xb, Rb.vet);
if (!Rb.eixo) { Rb.dest = Rb.base; Rb.dy = 0; Ub.esconderGuia(); return true; }
Vb = Ub.distancia(Xb, Rb.vet[Rb.eixo]);
if (Rb.eixo === "y") {
Rb.dest = Rb.base; Rb.dy = Math.round(Vb * 10000) / 10000;
Ub.mostrarGuia("y", Wb, { x: Wb.x, y: Wb.y + Rb.dy, z: Wb.z }, Rb.dy);
try { if (a.BimShell && a.BimShell.status) a.BimShell.status((Rb.copia ? "Copiar na vertical não existe: solte e use Ctrl+Z, ou troque o eixo com Shift." : (Rb.dy >= 0 ? "Subindo " : "Descendo ") + d(Math.abs(Rb.dy)) + " m (eixo Y; Shift troca o eixo; Esc cancela).")); } catch (ec) {}
return true;
}
Rb.dy = 0;
Sb = { x: Rb.base.x + (Rb.eixo === "x" ? Vb : 0), z: Rb.base.z + (Rb.eixo === "z" ? Vb : 0) };
}
var Zb = a.BimSelecao.pontoArrasto(Rb.base, { x: Sb.x, z: Sb.z }, Rb.geo, qa(Qb), Tb, Ub ? false : !!Qb.shiftKey);
if (Ub) { Zb = { p: { x: Rb.base.x + (Rb.eixo === "x" ? Zb.p.x - Rb.base.x : 0), z: Rb.base.z + (Rb.eixo === "z" ? Zb.p.z - Rb.base.z : 0) }, sn: Zb.sn }; Ub.mostrarGuia(Rb.eixo, Wb, { x: Zb.p.x, y: Wb.y, z: Zb.p.z }, Rb.eixo === "x" ? Zb.p.x - Rb.base.x : Zb.p.z - Rb.base.z); }
Rb.dest = Zb.p;
za({ p: Zb.p, sn: Zb.sn, malha: false });
var _b = { tipo: "mover", dx: Zb.p.x - Rb.base.x, dz: Zb.p.z - Rb.base.z }, $b = [];
Rb.geoSel.segs.forEach(function (ec) { if (ec.k !== "eixo") $b.push([b().ponto(ec.a, _b), b().ponto(ec.b, _b)]); });
var ac = ga($b, _, t.base + 0.03); if (ac) S.add(ac);
var bc = ga([[Rb.base, Zb.p]], Y, t.base + 0.02); if (bc) S.add(bc);
var cc = (!Rb.copia && Math.abs(_b.dx) + Math.abs(_b.dz) > 1e-4) ? oa(Rb.st, { op: "transformar", ids: u.sel.slice(), T: _b, copia: false }, Qb, u.sel) : null;
if (Rb.copia) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status("Copiando " + d(Math.sqrt(_b.dx * _b.dx + _b.dz * _b.dz)) + " m (a original fica; Esc cancela)."); } catch (ec) {} }
else if (ia()) { var dc = ia().textoPrevia(cc, Qb); try { if (dc && a.BimShell && a.BimShell.status) a.BimShell.status("Movendo " + d(Math.sqrt(_b.dx * _b.dx + _b.dz * _b.dz)) + " m · " + dc + " (Esc cancela)."); } catch (ec) {} }
Ca(Qb, Rb.base, Zb.p);
try { if (a.BimVaoArr && a.BimVaoArr.arrasteParede) a.BimVaoArr.arrasteParede(u.sel.length === 1 ? u.sel[0] : null, _b.dx, _b.dz); } catch (ec) {}
return true;
},
arrastoSoltar: function (Qb, Rb) {
var Sb = u.mov; u.mov = null;
if (Sb && Rb && Rb.copia && !Sb.copia) { Sb.copia = true; Sb.dy = 0; if (ia()) ia().soltar(); }
try { if (a.BimVaoArr && a.BimVaoArr.arrasteParede) a.BimVaoArr.arrasteParede(null); } catch (Wb) {}
O.style.display = ""; fa(S); q.marcaEsconder(); Da();
if (a.BimEixo) a.BimEixo.esconderGuia();
if (!Sb) return null;
if (Sb.dy && Math.abs(Sb.dy) >= 1e-4 && !Sb.copia) {
if (ia()) ia().soltar();
var Tb = !!(a.BIM && a.BIM.editarLote && a.BIM.editarLote({ op: "lote", id: "arry" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "arrastar-y", pedido: "Subir/descer arrastando", ops: [{ op: "elevar", ids: u.sel.slice(), dy: Sb.dy }] }));
F(Tb ? (Sb.dy > 0 ? "Subiu " : "Desceu ") + d(Math.abs(Sb.dy)) + " m (Ctrl+Z desfaz)." : "Não deu para subir/descer.");
Ua(); return { ok: Tb };
}
var Ub = Math.round((Sb.dest.x - Sb.base.x) * 10000) / 10000, Vb = Math.round((Sb.dest.z - Sb.base.z) * 10000) / 10000;
if (Math.abs(Ub) + Math.abs(Vb) < 1e-4) { if (ia()) ia().soltar(); Ua(); return null; }
if (Sb.copia) return Pb.api.copiarDesloc(Ub, Vb, Qb);
return Pb.api.mover(Ub, Vb, Qb);
},
alinhar3dCancelar: function () { return !!(Pa && Pa.arrastando() && Pa.cancelar()); },
arrastoCancelar: function () { if (!u.mov) return false; u.mov = null; if (a.BimEixo) a.BimEixo.esconderGuia(); try { if (a.BimVaoArr && a.BimVaoArr.arrasteParede) a.BimVaoArr.arrasteParede(null); } catch (Qb) {} if (ia()) ia().soltar(); O.style.display = ""; fa(S); q.marcaEsconder(); Da(); Ua(); return true; },
aposRebuild: function (Qb) {
u.geo = null; u.ciclo = {}; wb(); da.st = null; da.ctx = null;
var Rb = u.sel.length;
u.sel = u.sel.filter(function (Sb) { return !!b().tipoNoEstado(Qb, Sb); });
Ja(); Jb(Qb); Sa(); Ga();
try { Fb(Qb); } catch (Sb) {}
try { Eb(Qb); } catch (Sb) {}
zb();
if (u.sel.length !== Rb) { try { if (a.BimSelecao && a.BimSelecao.mudou) a.BimSelecao.mudou(); } catch (Sb) {} }
},
aoSub: function (Qb) {
u.pts = []; u.ciclo = {}; u.ult = null; Da(); fa(S); wb(); zb();
wa(); u.m2p = null;
if (!B()) {
u.sel = []; Ja(); u.passo = null;
M.style.display = "none"; N.style.display = "none"; O.innerHTML = ""; u.cotasTmp = []; u.alcas = []; return;
}
if (h[Qb]) _a(); else { u.passo = null; Ga(); }
if ((Qb === "fixar" || Qb === "desafixar") && u.sel.length) {
var Rb = b().opFixar(I(), u.sel, Qb === "fixar");
if (Rb.op) { q.op(Rb.op); F((Qb === "fixar" ? "Fixada(s): " : "Desafixada(s): ") + Rb.op.ids.length + " (Ctrl+Z desfaz)."); } else F(Rb.erro);
}
Sa();
},
api: {
m2p: function (Qb) { if (!B() || !t.sub) { u.m2p = null; return false; } u.m2p = Qb === false ? null : { pts: [] }; if (u.m2p) F("Meio entre 2 pontos: clique o 1º ponto."); return !!u.m2p; },
adquiridos: function () { return { pontos: u.adq.map(function (Qb) { return { x: Qb.x, z: Qb.z }; }), paralelos: u.par.map(function (Qb) { return { a: Qb.a, b: Qb.b, id: Qb.id }; }), m2p: u.m2p ? u.m2p.pts.length : null }; },
limparAdquiridos: function () { wa(); return true; },
painelSnaps: function (Qb) {
var Rb = a.BimBarraSnaps;
if (Rb && Rb.garantir && Rb.garantir()) { N.style.display = "none"; return Rb.abrirMenu("snap", Qb == null ? undefined : !!Qb); }
P();
var Sb = Qb == null ? N.style.display !== "block" : !!Qb;
if (Sb) Ha();
N.style.display = Sb ? "block" : "none";
return Sb;
},
snaps: function (Qb) {
x();
if (Qb) {
if (Qb.on != null) u.snapOn = !!Qb.on;
if (Qb.tipos) Object.keys(Qb.tipos).forEach(function (Rb) { if (Rb in u.tipos) u.tipos[Rb] = !!Qb.tipos[Rb]; });
if (Qb.grade != null && +Qb.grade >= 0) u.grade = +Qb.grade;
z();
}
return { on: u.snapOn, tipos: JSON.parse(JSON.stringify(u.tipos)), grade: u.grade };
},
alternarSnaps: Ia,
cliquePlanta: function (Qb, Rb, Sb) { return Pb.cliquePlanta(Qb, Rb, Sb); },
basePlanta: function () { return Pb.basePlanta(); },
repetir: function () { return Pb.repetir(); },
ferramenta: function () { return B() ? J() : null; },
corteAlinhar: function () {
if (!B() || J() !== "alinhar") return null;
var Qb = u.p4.ref;
return { passo: u.passo, ref: Qb && Qb.corte ? { id: Qb.id, tipo: Qb.tipo, face: Qb.face, y: Qb.y, rotulo: Qb.rotulo, vista: Qb.vista } : null, outraRef: !!(Qb && !Qb.corte) };
},
corteRef: function (Qb) { return Ra(Qb); },
alinhar3d: function () { return Qa() ? Qa().estado() : null; },
corteFeito: function (Qb) { if (!B()) return false; _a(); if (Qb) F(Qb); return true; },
selecionar: function (Qb) { Na(Qb || []); if (J()) _a(); return u.sel.slice(); },
selecao: function () { return u.sel.slice(); },
mover: function (Qb, Rb, Sb) {
var Tb = b().opTransformarInst(I(), u.sel, { tipo: "mover", dx: Math.round(Qb * 10000) / 10000, dz: Math.round(Rb * 10000) / 10000 }, false, H, la());
if (!Tb || Tb.erro) { if (ia()) ia().soltar(); F((Tb && Tb.erro) || "Não deu para mover."); return { ok: false, erro: Tb && Tb.erro }; }
var Ub = ma(Tb, "Movido " + d(Math.sqrt(Qb * Qb + Rb * Rb)) + " m", Sb);
return { ok: true, acompanharam: Ub ? Ub.acompanharam.slice() : [], avisos: Ub ? Ub.avisos.slice() : [] };
},
copiarDesloc: function (Qb, Rb, Sb) {
var Tb = b().opTransformarInst(I(), u.sel, { tipo: "mover", dx: Math.round(Qb * 10000) / 10000, dz: Math.round(Rb * 10000) / 10000 }, true, H, la());
if (!Tb || Tb.erro) { F((Tb && Tb.erro) || "Não deu para copiar."); return { ok: false, erro: Tb && Tb.erro }; }
var Ub = Tb.principal !== undefined ? Tb.principal : Tb.op, Vb = []; Object.keys((Ub && Ub.novos) || {}).forEach(function (Wb) { Vb.push(Ub.novos[Wb]); });
if (!bb(Tb, "Copiado " + d(Math.sqrt(Qb * Qb + Rb * Rb)) + " m")) return { ok: false };
Na(Vb);
return { ok: true, copia: true, novos: Vb };
},
alcaFlutuante: function (Qb, Rb, Sb) { return Ya(Qb, Rb, Sb); },
esticar: function (Qb, Rb, Sb, Tb) {
if (!Sb || !isFinite(Sb.x) || !isFinite(Sb.z) || !Ma(Qb)) return { ok: false };
if (b().fixado(I(), Qb)) { F("Elemento fixado: use Desafixar antes."); return { ok: false }; }
var Ub = na(Qb, Rb, Sb, Tb);
var Vb = { op: "esticar", id: Qb, ponta: Rb, x: Math.round(Ub.x * 10000) / 10000, z: Math.round(Ub.z * 10000) / 10000 };
var Wb = typeof Rb === "string" ? ja(Vb, "Esticado" + Ub.nota, Tb) : (q.op(Vb), F("Esticado (Ctrl+Z desfaz)."), null);
return { ok: true, acompanharam: Wb ? Wb.acompanharam.slice() : [], avisos: Wb ? Wb.avisos.slice() : [] };
},
previaVinculos: function (Qb) { var Rb = ia(); if (!Rb) return null; var Sb = Rb.previa(I(), Qb, null); return Sb ? { acompanharam: Sb.acompanharam.slice(), avisos: Sb.avisos.slice(), resumo: Sb.resumo } : null; },
estado: function () {
return { passo: u.passo, ferramenta: J(), pts: u.pts.slice(), sel: u.sel.slice(), ultimo: u.ult ? { p: u.ult.p, tipo: u.ult.sn ? u.ult.sn.tipo : null, y: u.ult.y != null ? u.ult.y : null, tabN: u.ult.tabN || 0, tabIdx: u.ult.tabIdx || 0 } : null,
mov: u.mov ? { base: { x: u.mov.base.x, z: u.mov.base.z }, dest: { x: u.mov.dest.x, z: u.mov.dest.z } } : null,
cotasTemporarias: u.cotasTmp.map(function (Qb) { return { k: Qb.k, valor: Qb.valor, vizinho: Qb.vizinho }; }), alcas: (u.alcas || []).map(function (Qb) { return { k: Qb.k, p: Qb.p }; }),
multi: u.multi || 0,
caixa: L.style.display !== "none", cotas3d: T.children.length, contorno: U.children.length, opcoes: { copiaEsp: u.copiaEsp, copiaGir: u.copiaGir, matriz: JSON.parse(JSON.stringify(u.mat)) } };
},
revest: {
host: function () { return C(); },
sobre: function (Qb, Rb) { var Sb = C(), Tb = null; try { Tb = document.elementFromPoint(Qb, Rb); } catch (Ub) { Tb = null; } return !!(Sb && Tb && Sb.contains(Tb) && !(Tb.closest && Tb.closest(".rvt-barra"))); },
atual: function () { return { material: u.p4.material, codigo: u.p4.codigo, rev: u.p4.rev || null, de: u.p4.de, ate: u.p4.ate, ferramenta: J() || "", armado: J() === "pintar" }; },
realce: function (Qb, Rb, Sb, Tb) { var Ub = tb(Qb, Rb, { comodo: true }); return yb(Ub, Sb, Tb, Qb, Rb); },
realceDe: function (Qb, Rb) { var Sb = rb().alvoDe(I(), Qb.id, Qb.face, Qb.camada, Qb.regiao); return Sb ? yb(Sb, Rb || {}, null, null, null, true) : null; },
limpar: function () { wb(); },
soltar: function (Qb, Rb, Sb, Tb) { if (q.ligar) q.ligar(); return Bb(tb(Qb, Rb, { comodo: true }), Sb, Tb); },
parcial: function (Qb) {
var Rb = Qb && rb().alvoDe(I(), Qb.id, Qb.face, "", 0); if (!Rb) return { ok: false, erro: "O cômodo não está mais no modelo." };
var Sb = Rb.caixa, Tb = { op: "ajustarAmbiente", id: Rb.id, campos: { acabPiso: Sb.acabPiso || null, params: { revPiso: (Sb.params && Sb.params.revPiso) || null }, partesPiso: Sb.partesPiso ? JSON.parse(JSON.stringify(Sb.partesPiso)) : null } };
var Ub = rb().opParte(Rb, Qb.antes, Qb.codigo, H), Vb = Ab(Rb, Ub, Ub.erro ? "" : "Só numa parte: desenhe onde o revestimento fica");
if (Vb.ok) { Vb.ref.voltar = Tb; Vb.ref.original = Qb; }
return Vb;
},
voltarParte: function (Qb) { if (!Qb || !Qb.voltar) return { ok: false }; wb(); q.op(Qb.voltar); u.ultRevest = Qb.original; return { ok: true, ref: Qb.original }; },
porEm: function (Qb, Rb, Sb) { var Tb = rb().alvoDe(I(), Qb.id, Qb.face, Qb.camada, Qb.regiao); return Tb ? Bb(Tb, Rb, Sb) : { ok: false, erro: "A peça não está mais no modelo." }; },
alvoEm: function (Qb, Rb) { var Sb = tb(Qb, Rb, { comodo: true }); return Sb.erro ? Sb : { id: Sb.id, tipo: Sb.tipo, face: Sb.face, camada: Sb.camada, regiao: Sb.regiao || 0, h: Sb.h, u: Sb.u, vao: Sb.vao != null ? Sb.vao : null, dados: rb().dados(Sb) }; },
camadaDe: function (Qb) { return rb().camadaDe(I(), Qb.id, Qb.face); },
dados: function (Qb) { var Rb = Qb && rb().alvoDe(I(), Qb.id, Qb.face, Qb.camada, Qb.regiao); return Rb ? rb().dados(Rb) : null; },
mudar: function (Qb, Rb, Sb) {
var Tb = rb().alvoDe(I(), Qb.id, Qb.face, Qb.camada, Qb.regiao); if (!Tb) return { ok: false, erro: "A peça não está mais no modelo." };
var Ub = rb().previa(Tb, Rb, null, sb(I()), true), Vb = rb().refazer(Tb, Rb, H), Wb = rb().dados(Tb);
return Ab(Tb, Vb, (Sb || (Rb && Rb.material) || (Wb && Wb.material) || "Revestimento") + ": " + (Ub && !Ub.erro ? rb().etiqueta(Ub) : ""));
},
remover: function (Qb) { var Rb = rb().alvoDe(I(), Qb.id, Qb.face, Qb.camada, Qb.regiao); return Rb ? Ab(Rb, rb().remover(Rb), "Revestimento removido") : { ok: false }; },
previa: function (Qb, Rb) { var Sb = rb().alvoDe(I(), Qb.id, Qb.face, Qb.camada, Qb.regiao); return Sb ? rb().previa(Sb, Rb || {}, null, sb(I()), true) : null; },
naTela: function (Qb) {
var Rb = Qb && rb().alvoDe(I(), Qb.id, Qb.face, Qb.camada, Qb.regiao), Sb = Rb ? rb().previa(Rb, {}, null, sb(I()), true) : null, Tb = null; if (!Sb || Sb.erro) return null;
Sb.trechos.forEach(function (Ub) {
if (Ub.arco) return; var Vb = new r.Euler(Ub.M.rx || 0, Ub.M.ry || 0, 0, "YXZ");
Ub.poli.forEach(function (Wb) {
var Xb = new r.Vector3(Wb[0], Wb[1], 0).applyEuler(Vb), Yb = Ta({ x: Xb.x + Ub.M.x, z: Xb.z + Ub.M.z }, Xb.y + Ub.M.y); if (Yb.fora) return;
Tb = Tb ? { x0: Math.min(Tb.x0, Yb.x), y0: Math.min(Tb.y0, Yb.y), x1: Math.max(Tb.x1, Yb.x), y1: Math.max(Tb.y1, Yb.y) } : { x0: Yb.x, y0: Yb.y, x1: Yb.x, y1: Yb.y };
});
});
return Tb;
},
frente: function (Qb) { var Rb = Qb && rb().alvoDe(I(), Qb.id, Qb.face, Qb.camada, Qb.regiao); return Rb ? rb().frente(I(), Rb, sb(I())) : null; },
formaDe: function (Qb, Rb) { return rb().formaDe(Qb, Rb); },
foto: function (Qb, Rb, Sb) { return s._revest && s._revest.foto ? s._revest.foto(Qb, Rb, Sb) : Promise.resolve(null); },
corteDe: function (Qb) {
if (!Qb || Qb.plano || Qb.curva || !s._vista2d) return null;
var Rb = Qb.M, Sb = Math.cos(Rb.ry || 0), Tb = -Math.sin(Rb.ry || 0), Ub = Math.sin(Rb.ry || 0), Vb = Math.cos(Rb.ry || 0), Wb = 0, Xb = 0.7, Yb, Zb, _b, $b;
[Qb.trechos.cheia].concat(Qb.trechos.abaixo, Qb.trechos.acima).forEach(function (ec) { Wb = Math.max(Wb, ec && ec.rev ? +ec.rev.esp || 0 : 0); }); $b = Math.max(0.3, Wb + 0.06);
Yb = Qb.dx + Qb.caixa[0] - Xb; Zb = Qb.dx + Qb.caixa[2] + Xb;
try { _b = s._vista2d({ tipo: "corte", ax: Rb.x + Sb * Yb + Ub * $b, az: Rb.z + Tb * Yb + Vb * $b, bx: Rb.x + Sb * Zb + Ub * $b, bz: Rb.z + Tb * Zb + Vb * $b, semEntorno: true, prof: $b + 0.12, p6Ocultar: function (ec) { return !!(ec && ec.revest); } }); } catch (ec) { _b = null; }
if (!_b || !_b.ok) return null; var ac = Qb.caixa[0] - Xb, bc = Qb.y0, cc = [ac, -(Qb.caixa[3] + Xb), Qb.caixa[2] + Xb, Xb];
function dc(ec) { return Math.max(ec[0], ec[2]) >= cc[0] && Math.min(ec[0], ec[2]) <= cc[2] && Math.max(ec[1], ec[3]) >= cc[1] && Math.min(ec[1], ec[3]) <= cc[3]; }
return { janela: cc, linhas: _b.linhas.map(function (ec) { return [ec[0] + ac, ec[1] + bc, ec[2] + ac, ec[3] + bc]; }).filter(dc),
cortes: _b.cortes.filter(function (ec) { return ec.fechado; }).map(function (ec) { return ec.pts.map(function (fc) { return [fc[0] + ac, fc[1] + bc]; }); }) };
},
ultimo: function () { return u.ultRevest || null; },
ctx: function () { return sb(I()); }
},
p4: function (Qb) {
var Rb = ["desl", "deslCopia", "juntaModo", "fator", "material", "codigo", "barrado", "rev", "ate", "de"];
if (Qb) Rb.forEach(function (Tb) { if (Qb[Tb] != null || (Qb.hasOwnProperty(Tb) && (Tb === "rev" || Tb === "ate" || Tb === "de"))) u.p4[Tb] = Qb[Tb]; });
if (Qb) da.chave = "";
Ga();
var Sb = {}; Rb.forEach(function (Tb) { Sb[Tb] = u.p4[Tb]; }); Sb.passo = u.passo; Sb.pinturas3d = V.children.length;
return Sb;
},
opcoes: function (Qb) { Qb = Qb || {}; if (Qb.copiaEsp != null) u.copiaEsp = !!Qb.copiaEsp; if (Qb.copiaGir != null) u.copiaGir = !!Qb.copiaGir; if (Qb.matriz) { if (Qb.matriz.tipo) u.mat.tipo = Qb.matriz.tipo === "polar" ? "polar" : "linear"; if (Qb.matriz.n) u.mat.n = Math.max(2, Math.min(200, Math.round(Qb.matriz.n))); if (Qb.matriz.graus) u.mat.graus = +Qb.matriz.graus; } if (J()) _a(); Ga(); return true; }
}
};
return Pb;
}
};
a.BimPrecisaoUI = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
