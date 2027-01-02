/*RA:ce410742e8e6fbe7ce95bfcb4083d617:8dcfa14d18145cf6bcd12e969da77588*/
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
p4: { desl: 0.15, deslCopia: true, juntaModo: "topo", fator: 2, material: "Pintura acrílica", codigo: "", pintura: "", rev: null, ate: null, de: null, barrado: 1.5, ref: null, a: null, fonte: null, pts: [] } };
b().TIPOS.forEach(function ($b) { u.tipos[$b] = true; });
function v() { var $b = a.BimBarraOpcoes; return $b && typeof $b.precisao === "function" ? $b : null; }
var w = null;
function x() {
var $b = v(); if (!$b) return false;
var ac = $b.precisao(); u.snapOn = !!ac.snap;
b().TIPOS.forEach(function (bc) { u.tipos[bc] = ac.tipos[bc] !== false; });
u.tipos.grade = !!ac.grade && ac.tipos.grade !== false; u.grade = +ac.passo;
A();
return true;
}
if (!x()) { try { var y = JSON.parse(a.localStorage.getItem(f) || "null"); if (y) { if (y.tipos) Object.keys(y.tipos).forEach(function ($b) { if ($b in u.tipos) u.tipos[$b] = !!y.tipos[$b]; }); if (y.grade >= 0) u.grade = +y.grade; if (y.snapOn === false) u.snapOn = false; } } catch ($b) {} }
function z() {
var $b = v();
if ($b) {
var ac = { snap: u.snapOn, tipos: u.tipos, grade: !!u.tipos.grade && u.grade > 0 };
if (u.grade > 0) ac.passo = u.grade;
$b.precisaoMudar(ac); x(); return;
}
try { a.localStorage.setItem(f, JSON.stringify({ tipos: u.tipos, grade: u.grade, snapOn: u.snapOn })); } catch (bc) {}
}
function A() {
if (w || !v() || !v().assinar) return;
try {
w = v().assinar(function () {
if (s.alive === false) { w(); return; }
x(); u.geo = null;
if (N.style.display === "block") Ha();
if (!u.snapOn) { try { q.marcaEsconder(); fa(S); } catch ($b) {} }
});
} catch ($b) { w = null; }
}
function B() { return c() && t.on && s.alive !== false; }
function C() { return q.host(); }
function D() { return q.camera(); }
function E($b, ac) { return new r.Vector3($b.x, ac == null ? t.base : ac, $b.z); }
function F($b) { if (q.hint) q.hint($b); }
function G() { return a.BimCotaRapida || null; }
function H($b) { return $b + (++t.seq); }
function I() { return t.estado || (a.BimEdit ? a.BimEdit.aplicar(t.ops) : { caixas: [] }); }
function J() { return h[t.sub] ? t.sub : null; }
function K($b, ac, bc) { var cc = document.createElement($b); if (ac) cc.className = ac; if (bc != null) cc.innerHTML = bc; return cc; }
var L = K("div", "bp-digita");
L.setAttribute("data-bp", "digita");
L.innerHTML = '<span class="bp-vivo" data-bp="vivo"></span>' +
'<label data-bp="l-comp">Comprimento <input data-bp="comp" inputmode="decimal" autocomplete="off" aria-label="Comprimento em metros"></label>' +
'<label data-bp="l-ang">Ângulo <input data-bp="ang" inputmode="decimal" autocomplete="off" aria-label="Ângulo em graus"></label>';
var M = K("div", "bp-opcoes"); M.setAttribute("data-bp", "opcoes");
var N = K("div", "bp-snaps"); N.setAttribute("data-bp", "snaps");
var O = K("div", "bp-camada"); O.setAttribute("data-bp", "camada");
function P() {
var $b = C(); if (!$b) return;
[L, N, O].forEach(function (cc) { if (cc.parentNode !== $b) $b.appendChild(cc); });
var ac = (a.BimBarraOpcoes && a.BimBarraOpcoes.substituiPainel && a.BimBarraOpcoes.substituiPainel()) ? a.BimBarraOpcoes.slot() : null;
var bc = ac || $b; if (M.parentNode !== bc) bc.appendChild(M);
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
function fa($b) { $b.children.slice().forEach(function (ac) { $b.remove(ac); if (ac.geometry && !(ac.geometry.userData && ac.geometry.userData._guardada)) ac.geometry.dispose(); if (ac.material && ac.material.map && !(ac.material.userData && ac.material.userData.acab)) { ac.material.map.dispose(); ac.material.dispose(); } }); }
function ga($b, ac, bc) {
if (!$b.length) return null;
var cc = []; $b.forEach(function (ec) { cc.push(E(ec[0], bc), E(ec[1], bc)); });
var dc = new r.LineSegments(new r.BufferGeometry().setFromPoints(cc), ac);
if (ac.isLineDashedMaterial) dc.computeLineDistances();
dc.renderOrder = 998; dc.frustumCulled = false; return dc;
}
var ha = new r.LineBasicMaterial({ color: 0xf59e0b, depthTest: false, transparent: true, opacity: 0.95 });
function ia() { return a.BimVinculosUI || null; }
function ja($b, ac, bc, cc, dc) {
var ec = ia(), fc = (ec && $b) ? ec.gravar(I(), $b, { evento: bc, novoId: H, semInst: !!(cc && cc.length) }) : { op: $b, res: null };
q.op(cc && cc.length ? b().juntarOps(fc.op, cc) : fc.op);
if (ec && $b) ec.falar(fc.res, (ac || "") + (fc.sozinho ? " (Alt: só esta peça)" : ""), F); else if (ac) F(ac + " (Ctrl+Z desfaz).");
if (dc && dc.length) F((ac || "") + " · " + dc.join(" ") + " (Ctrl+Z desfaz tudo).");
return fc.res;
}
function ka() {
var $b = a.HidTransformar; if (!$b || !$b.idsInstalacao) return [];
var ac = []; try { ac = (a.BIM && a.BIM.selecao ? a.BIM.selecao().uids : []) || []; } catch (bc) { ac = []; }
return ac.length ? $b.idsInstalacao(I(), ac) : [];
}
function la() { var $b = ka(), ac = []; try { ac = a.BIM && a.BIM.editarOps ? a.BIM.editarOps() : []; } catch (bc) { ac = []; } return $b.length ? { inst: $b, avaliarFam: q.avaliar, ops: ac } : null; }
function ma($b, ac, bc) { return ja($b.principal !== undefined ? $b.principal : $b.op, ac, bc, $b.extra, $b.avisos); }
function na($b, ac, bc, cc) {
var dc = a.BimFechar;
if (!dc || !dc.encaixar || typeof ac !== "string" || (cc && cc.altKey)) return { x: bc.x, z: bc.z, nota: "" };
var ec = 0.15; try { if (cc && isFinite(cc.clientX)) ec = qa(cc); } catch (gc) {}
var fc = null; try { fc = dc.encaixar(I(), $b, ac, { x: bc.x, z: bc.z }, { raio: ec }); } catch (gc) { fc = null; }
if (!fc) return { x: bc.x, z: bc.z, nota: "" };
return { x: fc.x, z: fc.z, nota: fc.dist > 0.002 ? " — encaixou no canto (" + (fc.tipo === "T" ? "face da outra parede" : "encontro dos eixos") + ")" : "" };
}
function oa($b, ac, bc, cc) {
var dc = ia(); if (!dc) return null;
var ec = dc.previa($b, ac, bc); if (!ec) return null;
var fc = [], gc = [];
dc.linhas(ec, cc).forEach(function (jc) {
if (jc.k === "parede") dc.contorno(jc).forEach(function (kc) { fc.push(kc); });
else gc.push(new r.Vector3(jc.a[0], jc.a[1], jc.a[2]), new r.Vector3(jc.b[0], jc.b[1], jc.b[2]));
});
var hc = ga(fc, ha, t.base + 0.035); if (hc) S.add(hc);
if (gc.length) { var ic = new r.LineSegments(new r.BufferGeometry().setFromPoints(gc), ha); ic.renderOrder = 998; ic.frustumCulled = false; S.add(ic); }
return ec;
}
function pa() {
var $b = (u.arrasto ? [u.arrasto.id] : []).join("|");
var ac = !u.arrasto && !!(v() && v().querEixos && v().querEixos(t.sub)), bc = $b + "|" + (ac ? "E" : "");
if (!u.geo || u.geoExc !== bc) { u.geo = b().geometria(I(), { excluir: $b ? $b.split("|") : [], avaliar: q.avaliar, eixos: ac }); u.geoExc = bc; }
return u.geo;
}
function qa($b) {
var ac = q.planoPonto($b.clientX, $b.clientY), bc = q.planoPonto($b.clientX + q.raio($b), $b.clientY);
return ac && bc ? Math.max(0.005, Math.min(2, ac.distanceTo(bc))) : 0.2;
}
function ra() {
var $b = J();
if (!$b) return (t.p1 && /^(parede|viga|laje|cobertura)$/.test(t.sub)) ? { x: t.p1.x, z: t.p1.z } : null;
if ((u.passo === "destino" || u.passo === "eixo2" || u.passo === "p2") && u.pts[0]) return u.pts[0];
if ((u.passo === "ref" || u.passo === "final") && u.pts[0]) return u.pts[0];
return null;
}
function sa($b, ac) {
var bc = q.planoPonto($b.clientX, $b.clientY); if (!bc) return null;
x();
var cc = { x: bc.x, z: bc.z }, dc = ra(), ec = qa($b), fc = null, gc = false;
var hc = [90]; try { hc = v() ? v().precisao().inc : [90]; } catch (wc) {}
var ic = !!(b().CENTRO_SUB && b().CENTRO_SUB[t.sub]);
var jc = [], kc = null;
if (u.snapOn) {
jc = b().snapTodos(cc, pa(), { tol: ec, tipos: u.tipos, ref: dc, grade: u.tipos.grade ? u.grade : 0, paralelos: u.par, adquiridos: u.adq, incs: hc, prefereCentro: ic });
if (u.tipos.face && ac && ac.object && ac.object.userData && ac.object.userData.mid === "edit" && ac.point) {
var lc = { p: { x: Math.round(ac.point.x * 10000) / 10000, z: Math.round(ac.point.z * 10000) / 10000 }, tipo: "face", y: Math.round(ac.point.y * 10000) / 10000, d: 0, obj: ac.object }, mc = jc.length;
for (var nc = 0; nc < jc.length; nc++) if (b().CLASSE[jc[nc].sub || jc[nc].tipo] >= 3) { mc = nc; break; }
jc.splice(mc, 0, lc);
}
kc = b().escolherCiclo(u.ciclo, jc, { x: $b.clientX, y: $b.clientY }, false);
fc = kc.sn;
}
if (u.snapOn && (!fc || b().CLASSE[fc.sub || fc.tipo] > 0) && ac && ac.object && ac.object.userData && ac.object.userData.mid !== "edit") {
var oc = q.snapMalha($b, ac);
if (oc && oc.tipo && u.tipos[oc.tipo] !== false) { fc = { p: { x: oc.p.x, z: oc.p.z }, tipo: oc.tipo, malha: true, obj: oc.obj, seg: oc.seg }; gc = true; }
else if (u.tipos.face && !fc && ac.point) { fc = { p: { x: ac.point.x, z: ac.point.z }, tipo: "face", malha: true, obj: ac.object }; gc = true; }
}
var pc = fc ? { x: fc.p.x, z: fc.p.z } : cc;
var qc = dc && G() ? G().travaAngulo(dc, cc, G().dasTeclas($b)) : null;
u.travaRot = qc ? qc.rotulo : null;
if (qc && qc.tipo !== "orto") {
if ($b) $b._semAjuste = true;
var rc = qc.p.x - dc.x, sc = qc.p.z - dc.z, tc = Math.sqrt(rc * rc + sc * sc);
if (tc > 1e-9 && fc && !gc) { var uc = ((pc.x - dc.x) * rc + (pc.z - dc.z) * sc) / tc; pc = { x: dc.x + rc / tc * uc, z: dc.z + sc / tc * uc }; }
else pc = qc.p;
if (fc && !gc) fc = { p: pc, tipo: fc.tipo === "grade" ? "grade" : null };
}
else if (($b.shiftKey || (qc && qc.tipo === "orto")) && dc) { pc = b().orto(dc, pc); if (fc && !gc) fc = { p: pc, tipo: fc.tipo === "grade" ? "grade" : null }; }
else if (dc && J() && i[u.passo] && v() && v().travar) {
var vc = v().travar(dc, (!fc || fc.tipo === "grade") ? cc : pc, { tipoSnap: fc ? fc.tipo : null });
if (vc.travado) { pc = vc.p; fc = fc && fc.tipo === "grade" ? { p: pc, tipo: "grade" } : null; gc = false; }
}
return { p: pc, sn: fc, malha: gc, tol: ec, cur: cc, lista: jc, tabIdx: kc ? kc.idx : 0, tabN: kc ? kc.n : 0, y: fc && fc.y != null && isFinite(fc.y) ? fc.y : null };
}
u.adq = []; u.par = []; u.adqCand = null; u.m2p = null; u.ciclo = {}; u.ult = null; u.ultE = null;
var ta = new r.Group(); ta.name = "precisao-adquiridos"; q.scene.add(ta);
function ua($b) { return Math.round($b.x * 1000) + ":" + Math.round($b.z * 1000); }
function va() {
fa(ta);
var $b = [], ac = 0.12;
u.adq.forEach(function (cc) { $b.push([{ x: cc.x - ac, z: cc.z }, { x: cc.x + ac, z: cc.z }], [{ x: cc.x, z: cc.z - ac }, { x: cc.x, z: cc.z + ac }]); });
u.par.forEach(function (cc) { $b.push([cc.a, cc.b]); });
var bc = ga($b, Z, t.base + 0.015); if (bc) ta.add(bc);
}
function wa() { u.adq = []; u.par = []; if (u.adqCand && u.adqCand.t) clearTimeout(u.adqCand.t); u.adqCand = null; fa(ta); }
function xa($b) {
var ac = $b && $b.sn;
function bc() { if (u.adqCand && u.adqCand.t) clearTimeout(u.adqCand.t); u.adqCand = null; }
if (!$b || $b.malha || u.passo === "linhaRef" || u.passo === "linhaAlvo") { bc(); return; }
var cc = !!(ac && ac.tipo && b().CLASSE[ac.sub || ac.tipo] === 0), dc = null;
if (!cc && $b.cur) {
var ec = Infinity; (pa().segs || []).forEach(function (hc) { if (hc.k === "desenho") return; var ic = b().distPontoSeg($b.cur, hc.a, hc.b); if (ic <= $b.tol && ic < ec) { ec = ic; dc = hc; } });
}
if (!cc && !dc) { bc(); return; }
ac = ac || { tipo: "proximo" };
var fc = cc ? "p" + ua($b.p) : "s" + ua(dc.a) + ua(dc.b);
if (u.adqCand && u.adqCand.k === fc) return;
bc();
var gc = { k: fc, p: { x: $b.p.x, z: $b.p.z }, seg: cc ? null : dc };
gc.t = setTimeout(function () {
if (!u.adqCand || u.adqCand.k !== fc || s.alive === false) return;
u.adqCand = null;
if (gc.seg) { if (u.tipos.paralelo) { u.par = [gc.seg]; F("Linha de referência adquirida: o traço fica paralelo a ela quando você passa pela direção dela."); } }
else if (u.tipos.rastreamento) {
var hc = -1; u.adq.forEach(function (ic, jc) { if (ua(ic) === ua(gc.p)) hc = jc; });
if (hc >= 0) u.adq.splice(hc, 1); else { u.adq.push(gc.p); if (u.adq.length > 5) u.adq.shift(); }
F(hc >= 0 ? "Ponto solto do rastreamento." : "Ponto adquirido: as guias (horizontal, vertical e nos ângulos do Orto) saem dele.");
}
va();
}, 500);
u.adqCand = gc;
}
function ya($b) {
if (!u.m2p) return null;
u.m2p.pts.push({ x: $b.x, z: $b.z });
if (u.m2p.pts.length < 2) { F("Meio entre 2 pontos: agora o 2º ponto."); return true; }
var ac = b().meio2p(u.m2p.pts[0], u.m2p.pts[1]); u.m2p = null;
F("Meio entre 2 pontos: " + d(ac.x) + " ; " + d(ac.z) + ".");
return ac;
}
function za($b) {
fa(S);
if (!$b || !$b.sn || !$b.sn.tipo) { q.marcaEsconder(); return; }
if ($b.malha) { q.marca({ p: E($b.p), tipo: $b.sn.tipo, obj: $b.sn.obj, seg: $b.sn.seg }); return; }
var ac = []; if ($b.y != null) ac.push("cota " + d($b.y) + " m"); if ($b.tabN > 1) ac.push("Tab " + ($b.tabIdx + 1) + "/" + $b.tabN);
q.marca({ p: E($b.p, $b.y), tipo: $b.sn.tipo, editor: true, cor: g[$b.sn.tipo], extra: ac.join(" · ") });
var bc = ($b.sn.guias || []).map(function (dc) { return [dc.a, dc.b]; });
var cc = ga(bc, Z, $b.y != null ? $b.y + 0.01 : t.base + 0.01); if (cc) S.add(cc);
}
function Aa() {
var $b = J(), ac = null;
if ($b === "girar" || $b === "espelhar") ac = "ang";
if (!$b && (t.sub === "laje" || t.sub === "cobertura")) ac = "ret";
return ac;
}
function Ba($b, ac) {
var bc = C().getBoundingClientRect();
L.style.left = ($b - bc.left + 18) + "px"; L.style.top = (ac - bc.top + 14) + "px";
}
function Ca($b, ac, bc) {
var cc = Aa(), dc = L.contains(document.activeElement);
L.querySelector('[data-bp="l-ang"]').style.display = cc === "ret" ? "none" : "";
L.querySelector('[data-bp="l-comp"]').style.display = cc === "ang" ? "none" : "";
L.querySelector('[data-bp="l-comp"]').firstChild.nodeValue = cc === "ret" ? "Largura x profundidade " : "Comprimento ";
var ec = b().distAng(ac, bc), fc = L.querySelector('[data-bp="vivo"]');
if (cc === "ret") fc.textContent = d(Math.abs(bc.x - ac.x)) + " × " + d(Math.abs(bc.z - ac.z)) + " m";
else if (J() === "girar" && u.passo === "final" && u.pts[1]) fc.textContent = d(Ea(u.pts[0], u.pts[1], bc)) + "°";
else fc.textContent = d(ec.dist) + " m · " + d(ec.graus) + "°" + (u.travaRot ? " · " + u.travaRot : "");
L.style.display = "flex";
if (!dc && $b) Ba($b.clientX, $b.clientY);
u.ultBase = ac; u.ultP = bc;
}
function Da() { L.style.display = "none"; Q.value = ""; R.value = ""; if (L.contains(document.activeElement)) document.activeElement.blur(); }
function Ea($b, ac, bc) { var cc = b().distAng($b, bc).graus - b().distAng($b, ac).graus; if (cc > 180) cc -= 360; if (cc <= -180) cc += 360; return cc; }
function Fa() {
var $b = u.ultBase || ra(), ac = u.ultP; if (!$b) return false;
var bc = Aa(), cc = J();
if (bc === "ret") {
var dc = b().lerRetangulo(Q.value); if (!dc) { F("Digite largura x profundidade, por exemplo 4x3."); return false; }
var ec = ac && ac.x < $b.x ? -1 : 1, fc = ac && ac.z < $b.z ? -1 : 1;
q.clique({ clientX: 0, clientY: 0, shiftKey: false }, null, E({ x: $b.x + ec * dc.a, z: $b.z + fc * dc.b }));
Da(); return true;
}
var gc = ac ? b().distAng($b, ac) : { dist: 0, graus: 0 };
var hc = Q.value.trim() ? b().lerNumero(Q.value) : gc.dist, ic = R.value.trim() ? b().lerAngulo(R.value) : null;
if (hc == null || !(hc >= 0)) { F("Comprimento inválido — use metros (2,50) ou 250 cm."); return false; }
if (R.value.trim() && ic == null) { F("Ângulo inválido — use graus (30 ou −45)."); return false; }
if (cc === "girar") {
if (ic == null) { F("Digite o ângulo do giro e Enter."); return false; }
db(ic); Da(); return true;
}
if (ic == null) ic = gc.graus;
var jc = b().pontoPor($b, hc, ic);
Da();
if (!cc && t.sub === "inst" && t.p1 && t._travaR && a.BimInstUI && a.BimInstUI.travaAtiva && a.BimInstUI.travaAtiva()) {
var kc = t._travaR, lc = kc.p.x - kc.p1.x, mc = kc.p.y - kc.p1.y, nc = kc.p.z - kc.p1.z, oc = Math.sqrt(lc * lc + mc * mc + nc * nc);
if (oc > 1e-4 && hc > 0.01) { q.clique({ clientX: 0, clientY: 0, shiftKey: false }, null, E({ x: t.p1.x + lc / oc * hc, z: t.p1.z + nc / oc * hc }, t.p1.y + mc / oc * hc)); return true; }
}
if (!cc && t.sub === "inst" && t.p1 && a.HidParede && a.HidParede.ativo()) {
var pc = a.HidParede.direcao();
if (pc && hc > 0.01 && !R.value.trim()) { q.clique({ clientX: 0, clientY: 0, shiftKey: false }, null, E({ x: t.p1.x + pc.x * hc, z: t.p1.z + pc.z * hc }, t.p1.y + pc.y * hc)); return true; }
}
if (cc) { hb(jc); return true; }
if (!(hc > 0.01)) return false;
if (t.sub === "parede") q.concluirParede(E(jc));
else q.clique({ clientX: 0, clientY: 0, shiftKey: false }, null, E(jc));
return true;
}
L.addEventListener("pointermove", function ($b) { if (!L.contains(document.activeElement)) _b.mover($b); });
L.addEventListener("keydown", function ($b) {
$b.stopPropagation();
if ($b.key === "Tab") { $b.preventDefault(); var ac = [Q, R].filter(function (bc) { return bc.parentNode.style.display !== "none"; }); if (ac.length > 1) (document.activeElement === ac[0] ? ac[1] : ac[0]).focus(); return; }
if ($b.key === "Enter") { $b.preventDefault(); Fa(); return; }
if ($b.key === "Escape") { $b.preventDefault(); Da(); ab(); }
});
(function () {
var $b = a.BimPintarCat; if (!$b) return;
try { $b.registrar(); } catch (ac) {}
$b.host = { escolher: function (ac, bc) {
u.p4.material = ac.material; u.p4.codigo = ac.codigo || ""; u.p4.rev = bc || ac.rev || null; u.p4.pintura = ac.pintura || ""; Ga(); da.chave = "";
F("Pintar: " + ac.material + (ac.codigo ? " (composição " + ac.codigo + ")" : ac.aOrcar ? " (a orçar)" : "") + (ac.pintura ? " — clique no móvel, na porta ou na peça de aço." : " — clique na face."));
} };
})();
function Ga() {
var $b = J();
if (!B() || !$b) { M.style.display = "none"; return; }
P();
var ac = '<b>' + e(m[$b]) + '</b>';
if ($b === "espelhar") ac += '<label><input type="checkbox" data-bpo="copiaEsp"' + (u.copiaEsp ? " checked" : "") + '> Manter o original</label>';
if ($b === "girar") ac += '<label><input type="checkbox" data-bpo="copiaGir"' + (u.copiaGir ? " checked" : "") + '> Copiar</label>';
if ($b === "matriz") {
ac += '<label>Tipo <select data-bpo="tipo"><option value="linear"' + (u.mat.tipo === "linear" ? " selected" : "") + '>Linear</option><option value="polar"' + (u.mat.tipo === "polar" ? " selected" : "") + '>Polar</option></select></label>' +
'<label>Itens <input data-bpo="n" type="number" min="2" max="200" step="1" value="' + u.mat.n + '"></label>' +
(u.mat.tipo === "polar" ? '<label>Ângulo total <input data-bpo="graus" inputmode="decimal" value="' + String(u.mat.graus).replace(".", ",") + '">°</label>' : '');
}
var bc = u.p4;
if ($b === "deslocar") ac += '<label>Distância <input data-bpo="desl" inputmode="decimal" value="' + e(d(bc.desl)) + '"> m</label><label><input type="checkbox" data-bpo="deslCopia"' + (bc.deslCopia ? " checked" : "") + '> Copiar</label>';
if ($b === "juntas") ac += '<label>Junta <select data-bpo="juntaModo">' + n.map(function (hc) { return '<option value="' + hc[0] + '"' + (bc.juntaModo === hc[0] ? " selected" : "") + '>' + hc[1] + '</option>'; }).join("") + '</select></label>';
if ($b === "escala") ac += '<label>Fator <input data-bpo="fator" inputmode="decimal" value="' + e(String(bc.fator).replace(".", ",")) + '"></label>';
if ($b === "pintar") {
var cc = o() ? o().MATERIAIS : [], dc = cc.some(function (hc) { return hc.rotulo === bc.material; }), ec = a.BimPintarCat, fc = ec ? ec.porNome(bc.material) : null;
ac += (ec && a.BimInstTipos ? '<label>Material <button type="button" class="bp-mat" data-bpo-abrir="material" title="Escolher o material: grupos, pesquisa e recentes" style="display:inline-flex;align-items:center;gap:6px;max-width:26em">' +
(fc ? '<img alt="" width="22" height="18" style="object-fit:contain;background:#fff" src="' + e(fc.icone) + '">' : "") + '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + e(bc.material) + '</span> &#9662;</button></label>'
: '<label>Material <select data-bpo="material">' + cc.map(function (hc) { return '<option' + (hc.rotulo === bc.material ? " selected" : "") + '>' + e(hc.rotulo) + '</option>'; }).join("") +
(dc ? "" : '<option selected>' + e(bc.material) + '</option>') + '</select></label>') +
(bc.pintura ? "" : '<label title="Até que altura o material sobe, medido da base da parede. Vazio: até o topo">Até a altura <input data-bpo="ate" inputmode="decimal" placeholder="topo" value="' + (bc.ate != null ? e(d(bc.ate)) : "") + '"> m</label>' +
'<label title="De que altura o material começa, medido da base da parede. Vazio: da base">A partir de <input data-bpo="de" inputmode="decimal" placeholder="base" value="' + (bc.de != null ? e(d(bc.de)) : "") + '"> m</label>' +
'<label>Composição <input data-bpo="codigo" inputmode="numeric" placeholder="código SINAPI (opcional)" value="' + e(bc.codigo) + '" style="width:9em"></label>') +
(a.BimRevestUI ? '<button type="button" class="bp-mat" data-bpo-abrir="revest" title="Abre a aba com as texturas em bolas: puxe uma bola até a parede, o muro ou o piso">Revestimentos</button>' : "");
}
if ($b === "dividir-face") ac += '<label>Altura do barrado <input data-bpo="barrado" inputmode="decimal" value="' + e(d(bc.barrado)) + '"> m</label>';
var gc = { cota: 1, alinhar: 1, deslocar: 1, aparar: 1, "aparar-varios": 1, dividir: 1, similar: 1, "corresp-tipo": 1, juntas: 1, "alternar-uniao": 1, "unir-geo": 1, "desunir-geo": 1, pintar: 1, "dividir-face": 1, "remover-pintura": 1 };
ac += '<span class="bp-sel" data-bp="nsel">' + (gc[$b] ? "" : (u.sel.length ? u.sel.length + " selecionado(s)" : "nada selecionado")) + '</span>';
M.innerHTML = ac; M.style.display = "flex";
}
M.addEventListener("change", function ($b) {
var ac = $b.target.getAttribute("data-bpo"); if (!ac) return;
if (ac === "copiaEsp") u.copiaEsp = !!$b.target.checked;
else if (ac === "copiaGir") u.copiaGir = !!$b.target.checked;
else if (ac === "tipo") { u.mat.tipo = $b.target.value === "polar" ? "polar" : "linear"; $a(); Ga(); }
else if (ac === "n") { var bc = Math.round(+$b.target.value); u.mat.n = Math.max(2, Math.min(200, isFinite(bc) ? bc : 3)); $b.target.value = u.mat.n; }
else if (ac === "graus") { var cc = b().lerAngulo($b.target.value); if (cc != null && cc !== 0) u.mat.graus = cc; $b.target.value = String(u.mat.graus).replace(".", ","); }
else if (ac === "desl") { var dc = b().lerNumero($b.target.value); if (dc != null && dc > 0 && dc <= 100) u.p4.desl = dc; $b.target.value = d(u.p4.desl); }
else if (ac === "deslCopia") u.p4.deslCopia = !!$b.target.checked;
else if (ac === "juntaModo") u.p4.juntaModo = $b.target.value;
else if (ac === "fator") { var ec = parseFloat(String($b.target.value).replace(",", ".")); if (isFinite(ec) && ec >= 0.01 && ec <= 100 && Math.abs(ec - 1) > 1e-9) u.p4.fator = ec; $b.target.value = String(u.p4.fator).replace(".", ","); }
else if (ac === "material") { u.p4.material = $b.target.value; u.p4.pintura = ""; }
else if (ac === "codigo") u.p4.codigo = String($b.target.value || "").trim().slice(0, 24);
else if (ac === "ate" || ac === "de") {
var fc = String($b.target.value || "").trim(), gc = fc ? b().lerNumero(fc) : null;
if (fc && !(gc != null && gc >= 0 && gc <= 100)) F("Altura inválida: use metros (1,10) ou 110 cm. Vazio vale " + (ac === "ate" ? "até o topo." : "da base."));
else u.p4[ac] = gc != null && gc > 0 ? gc : null;
$b.target.value = u.p4[ac] != null ? d(u.p4[ac]) : ""; da.chave = ""; Kb();
}
else if (ac === "barrado") { var hc = b().lerNumero($b.target.value); if (hc != null && hc > 0 && hc <= 30) u.p4.barrado = hc; $b.target.value = d(u.p4.barrado); }
});
M.addEventListener("click", function ($b) {
var ac = $b.target && $b.target.closest ? $b.target.closest("[data-bpo-abrir]") : null; if (!ac) return;
if (ac.getAttribute("data-bpo-abrir") === "revest") { if (a.BimRevestUI) a.BimRevestUI.abrir(); return; }
if (ac.getAttribute("data-bpo-abrir") !== "material") return;
var bc = a.BimPintarCat, cc = a.BimInstTipos; if (!bc || !cc) return;
cc.abrirLista(ac, { cat: "pintura", atual: bc.porNome(u.p4.material), alvo: { pintura: true } });
});
M.addEventListener("keydown", function ($b) { $b.stopPropagation(); });
function Ha() {
x();
N.innerHTML = '<div class="bp-snaps-tit"><b>Snaps do editor</b><button type="button" class="btn sm" data-bps="fechar" aria-label="Fechar">Fechar</button></div>' +
'<label class="bp-snaps-todos"><input type="checkbox" data-bps="on"' + (u.snapOn ? " checked" : "") + '> Snaps ligados <span class="bp-tecla">F3</span></label>' +
b().TIPOS.map(function ($b) {
return '<label class="bp-snaps-item"><input type="checkbox" data-bps="t" data-t="' + $b + '"' + (u.tipos[$b] ? " checked" : "") + '><span class="bp-glifo" style="color:' + g[$b] + '">' + b().glifoSvg($b) + '</span> ' + e(b().ROTULO[$b]) + '</label>';
}).join("") +
'<label class="bp-snaps-grade">Passo da grade <input data-bps="grade" inputmode="decimal" value="' + String(u.grade).replace(".", ",") + '"> m</label>' +
'<div class="bp-snaps-nota">Prioridade: ponto (final, interseção, meio, centro) &gt; perpendicular &gt; extensão &gt; próximo &gt; grade.</div>';
}
N.addEventListener("change", function ($b) {
var ac = $b.target.getAttribute("data-bps"); if (!ac) return;
if (ac === "on") u.snapOn = !!$b.target.checked;
else if (ac === "t") u.tipos[$b.target.getAttribute("data-t")] = !!$b.target.checked;
else if (ac === "grade") { var bc = b().lerNumero($b.target.value); if (bc != null && bc >= 0 && bc <= 10) u.grade = bc; $b.target.value = String(u.grade).replace(".", ","); }
z();
});
N.addEventListener("click", function ($b) { var ac = $b.target.closest ? $b.target.closest('[data-bps="fechar"]') : null; if (ac) N.style.display = "none"; });
N.addEventListener("keydown", function ($b) { $b.stopPropagation(); if ($b.key === "Escape") N.style.display = "none"; });
function Ia() {
x(); u.snapOn = !u.snapOn; z();
if (N.style.display === "block") Ha();
if (!u.snapOn) { q.marcaEsconder(); fa(S); }
F(u.snapOn ? "Snaps ligados (F3 desliga)." : "Snaps desligados (F3 liga): o ponto fica onde o cursor está.");
return u.snapOn;
}
function Ja() {
fa(U);
var $b = t.modelo; if (!$b || !$b.grupo || !u.sel.length) return;
var ac = {}; u.sel.forEach(function (cc) { ac[cc] = 1; });
if (u.sel.length > Ka) { La(ac, $b); return; }
var bc = {};
$b.grupo.children.forEach(function (cc) {
if (!ac[cc.userData.expressID] || !cc.geometry) return;
if (bc[cc.userData.expressID]) return;
var dc = s._contornoCaixa ? s._contornoCaixa(cc) : null;
if (dc) {
bc[cc.userData.expressID] = 1;
var ec = new r.BufferGeometry(); ec.setAttribute("position", new r.BufferAttribute(dc, 3));
var fc = new r.LineSegments(ec, X); fc.renderOrder = 1000; fc.frustumCulled = false; fc.raycast = function () {};
U.add(fc); return;
}
if (cc.userData.wfPeca) return;
if (cc.userData.revest) return;
var gc = cc.geometry.userData || {}, hc = gc.metGeo ? (gc._arestas || (gc._arestas = new r.EdgesGeometry(cc.geometry))) : new r.EdgesGeometry(cc.geometry);
if (gc.metGeo) hc.userData._guardada = true;
var ic = new r.LineSegments(hc, X);
ic.matrixAutoUpdate = false; ic.matrix.copy(cc.matrixWorld); ic.renderOrder = 1000; ic.raycast = function () {};
U.add(ic);
});
}
var Ka = 24;
function La($b, ac) {
var bc = I(), cc = [], dc = {};
function ec(hc) {
var ic = [hc.comprimento / 2, hc.altura / 2, hc.espessura / 2], jc = Math.cos(+hc.rotY || 0), kc = Math.sin(+hc.rotY || 0), lc = [];
[-1, 1].forEach(function (mc) { [-1, 1].forEach(function (nc) { [-1, 1].forEach(function (oc) { var pc = mc * ic[0], qc = oc * ic[2]; lc.push([hc.cx + pc * jc + qc * kc, hc.cy + nc * ic[1], hc.cz - pc * kc + qc * jc]); }); }); });
[[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(function (mc) { cc.push(lc[mc[0]][0], lc[mc[0]][1], lc[mc[0]][2], lc[mc[1]][0], lc[mc[1]][1], lc[mc[1]][2]); });
}
(bc.caixas || []).forEach(function (hc) { if ($b[hc.id] && isFinite(hc.cx) && hc.comprimento > 0) { ec(hc); dc[hc.id] = 1; } });
(ac.elementos || []).forEach(function (hc) {
if (!$b[hc.id] || dc[hc.id] || !hc.aabb) return; dc[hc.id] = 1;
var ic = hc.aabb.min, jc = hc.aabb.max;
ec({ cx: (ic[0] + jc[0]) / 2, cy: (ic[1] + jc[1]) / 2, cz: (ic[2] + jc[2]) / 2, comprimento: jc[0] - ic[0], altura: jc[1] - ic[1], espessura: jc[2] - ic[2], rotY: 0 });
});
if (!cc.length) return;
var fc = new r.BufferGeometry(); fc.setAttribute("position", new r.Float32BufferAttribute(cc, 3));
var gc = new r.LineSegments(fc, X); gc.renderOrder = 1000; gc.frustumCulled = false; gc.raycast = function () {};
U.add(gc);
}
function Ma($b) { return !!b().tipoNoEstado(I(), $b); }
function Na($b) {
u.sel = $b.filter(Ma); u.geo = null; Ja(); Sa(); Ga();
try { if (a.BimSelecao && a.BimSelecao.mudou) a.BimSelecao.mudou(); } catch (ac) {}
}
function Oa() {
var $b = q.hits() && q.hits()[0]; var ac = $b && $b.object;
return ac && ac.userData && ac.userData.mid === "edit" ? ac.userData.expressID : null;
}
var Pa = undefined;
function Qa() {
if (Pa !== undefined) return Pa;
Pa = (a.BimAlinhar3DUI && a.BimAlinhar3DUI.montar && a.BimCorteAlinhar) ? a.BimAlinhar3DUI.montar({
THREE: r, S: s, scene: q.scene, camera: D, canvas: q.canvas, camada: O, estado: I, hint: F,
ativo: B, ferramenta: J, passo: function () { return u.passo; }, ref: function () { return u.p4.ref; },
refVertical: Ra, feito: function ($b) { $a(); if ($b) F($b); }, fechou: function () { q.fechou(); },
tela: function ($b, ac) { return Ta($b, ac); }
}) : null;
return Pa;
}
function Ra($b) {
if (!B() || J() !== "alinhar") return false;
fa(S); Da();
if (!$b) { $a(); return true; }
u.p4.ref = $b; u.pts = [{ x: 0, y: $b.y, z: 0 }];
u.passo = "linhaAlvo"; Ga();
F(m.alinhar + ": referência = " + $b.rotulo + ". Agora clique o TOPO ou a BASE da parede que vai até ela. Esc recomeça.");
return true;
}
function Sa() {
O.innerHTML = ""; u.cotasTmp = []; u.alcas = [];
fa(S);
var $b = S.getObjectByName("tmp"); if ($b) S.remove($b);
if (!B() || u.sel.length !== 1 || J()) return;
P();
var ac = u.sel[0], bc = I();
var cc = a.BimVaoArr && a.BimVaoArr.cuida ? a.BimVaoArr.cuida(bc, ac) : "";
if (cc === "vao" || cc === true) return;
u.cotasTmp = b().cotasTemporarias(bc, ac, { avaliar: q.avaliar });
u.cotasTmp.forEach(function (fc, gc) {
var hc = K("button", "bp-cota-tmp", e(d(fc.valor)));
hc.type = "button"; hc.setAttribute("data-bp-cota", String(gc)); hc.setAttribute("data-k", fc.k);
hc.title = fc.k === "comprimento" ? "Comprimento — clique e digite para esticar a ponta" : "Distância livre até o vizinho — clique e digite para mover";
O.appendChild(hc); fc.dom = hc;
});
var dc = (bc.caixas || []).filter(function (fc) { return fc.id === ac; })[0];
u.alcas = dc ? b().alcas(dc) : [];
u.alcas.forEach(function (fc, gc) {
var hc = K("button", "bp-alca"); hc.type = "button"; hc.setAttribute("data-bp-alca", String(gc));
hc.setAttribute("aria-label", "Alça para esticar — arraste, ou setas do teclado"); hc.title = "Arraste para esticar (com snap). Setas: passo da grade.";
O.appendChild(hc); fc.dom = hc;
});
if (dc && dc.tipo === "parede" && Qa()) Qa().montarSetas(ac);
var ec = ga(u.cotasTmp.map(function (fc) { return [fc.de, fc.ate]; }), aa, t.base + 0.02); if (ec) { ec.name = "tmp"; S.add(ec); }
Ua();
}
function Ta($b, ac) {
var bc = E($b, ac).project(D()), cc = q.canvas.getBoundingClientRect(), dc = C().getBoundingClientRect();
return { x: (bc.x + 1) / 2 * cc.width + (cc.left - dc.left), y: (1 - bc.y) / 2 * cc.height + (cc.top - dc.top), fora: bc.z > 1 || bc.z < -1 };
}
function Ua() {
if (Pa) Pa.posicionar();
if (!u.cotasTmp.length && !(u.alcas && u.alcas.length)) return;
u.cotasTmp.forEach(function ($b) {
if (!$b.dom || $b.dom.querySelector("input")) return;
var ac = Ta({ x: ($b.de.x + $b.ate.x) / 2, z: ($b.de.z + $b.ate.z) / 2 }, t.base + 0.02);
$b.dom.style.display = ac.fora ? "none" : ""; $b.dom.style.left = ac.x + "px"; $b.dom.style.top = ac.y + "px";
});
(u.alcas || []).forEach(function ($b) {
if (!$b.dom) return;
var ac = u.arrasto && u.arrasto.k === $b.k && u.arrasto.p ? u.arrasto.p : $b.p, bc = Ta(ac, t.base + 0.02);
$b.dom.style.display = bc.fora ? "none" : ""; $b.dom.style.left = bc.x + "px"; $b.dom.style.top = bc.y + "px";
});
}
q.canvas.addEventListener("pointerleave", function () { if (t.sub === "familia") ea.style.display = "none"; });
s._tickExtra.push(function () { if (O.childNodes.length) Ua(); for (var $b = 0; $b < T.children.length; $b++) if (T.children[$b].isSprite) q.reescalar(T.children[$b]); });
O.addEventListener("click", function ($b) {
var ac = $b.target.closest ? $b.target.closest("[data-bp-cota]") : null; if (!ac || ac.querySelector("input")) return;
var bc = u.cotasTmp[+ac.getAttribute("data-bp-cota")]; if (!bc) return;
ac.innerHTML = '<input data-bp="cota-in" inputmode="decimal" value="' + e(d(bc.valor)) + '" aria-label="Novo valor da cota em metros">';
var cc = ac.querySelector("input"); cc.focus(); cc.select();
cc.addEventListener("keydown", function (dc) {
dc.stopPropagation();
if (dc.key === "Escape") { dc.preventDefault(); Sa(); return; }
if (dc.key !== "Enter") return;
dc.preventDefault();
var ec = b().lerNumero(cc.value);
var fc = ec != null ? b().opDaCota(I(), u.sel[0], bc, ec) : null;
if (!fc) { F("Valor inválido para esta cota."); return; }
ja(fc, bc.k === "comprimento" ? "Comprimento ajustado para " + d(ec) + " m" : "Movido: a distância agora é " + d(ec) + " m", dc);
});
});
O.addEventListener("pointerdown", function ($b) {
var ac = $b.target.closest ? $b.target.closest("[data-bp-alca]") : null; if (!ac) return;
var bc = u.alcas[+ac.getAttribute("data-bp-alca")]; if (!bc) return;
$b.preventDefault(); $b.stopPropagation();
try { ac.setPointerCapture($b.pointerId); } catch (dc) {}
var cc = I();
u.arrasto = { id: u.sel[0], k: bc.k, p: bc.p, p0: bc.p, b: ac, st: cc }; u.geo = null;
if (ia() && typeof bc.k === "string") ia().preparar(cc);
});
O.addEventListener("pointermove", function ($b) { if (u.arrasto && !u.arrasto.solto) Va($b); });
function Va($b) {
if (!u.arrasto) return;
var ac = sa($b, null); if (!ac) return;
u.arrasto.p = ac.p; za(ac); Ua();
if (typeof u.arrasto.k === "string" && ia()) {
var bc = u.arrasto, cc = { op: "esticar", id: bc.id, ponta: bc.k, x: ac.p.x, z: ac.p.z };
var dc = (bc.st.caixas || []).filter(function (ic) { return ic.id === bc.id; })[0], ec = dc ? b().esticarCaixa(dc, bc.k, ac.p) : null;
if (ec) { var fc = b().geometria({ caixas: [ec] }, {}).segs.filter(function (ic) { return ic.k !== "eixo"; }).map(function (ic) { return [ic.a, ic.b]; }), gc = ga(fc, _, t.base + 0.03); if (gc) S.add(gc); }
var hc = oa(bc.st, cc, $b, [bc.id]);
try { if (a.BimShell && a.BimShell.status) a.BimShell.status("Esticando · " + (ia().textoPrevia(hc, $b) || "nada amarrado") + " (Esc cancela)."); } catch (ic) {}
}
}
var Wa = null;
function Xa($b, ac, bc) { if (a.BimPecaPresa) a.BimPecaPresa.avisar($b.map(function (cc) { return "edit:" + cc; }), ac, bc, true); }
function Ya() {
if (!Wa) return; document.removeEventListener("pointermove", Wa.mv, true); document.removeEventListener("pointerdown", Wa.dn, true); document.removeEventListener("keydown", Wa.tk, true); Wa = null;
}
function Za($b, ac, bc) {
if (!B() || J() || u.sel.length !== 1 || String(u.sel[0]) !== String($b)) return false;
var cc = (u.alcas || []).filter(function (ec) { return String(ec.k) === String(ac); })[0]; if (!cc) return false;
if (b().fixado(I(), $b)) { F("Elemento fixado: use Desafixar antes."); Xa([$b], bc); return false; }
Ya();
var dc = I();
u.arrasto = { id: u.sel[0], k: cc.k, p: cc.p, p0: cc.p, b: cc.dom, st: dc, solto: true }; u.geo = null;
if (ia() && typeof cc.k === "string") ia().preparar(dc);
Wa = {
mv: function (ec) { Va(ec); },
dn: function (ec) {
ec.preventDefault(); ec.stopPropagation(); if (ec.stopImmediatePropagation) ec.stopImmediatePropagation();
var fc = function (gc) { gc.preventDefault(); gc.stopPropagation(); if (gc.type === "click") { document.removeEventListener("click", fc, true); document.removeEventListener("pointerup", fc, true); } };
document.addEventListener("pointerup", fc, true); document.addEventListener("click", fc, true);
setTimeout(function () { document.removeEventListener("click", fc, true); document.removeEventListener("pointerup", fc, true); }, 600);
Ya();
if (ec.button !== 0) { u.arrasto = null; fa(S); if (ia()) ia().soltar(); q.marcaEsconder(); Ua(); F("Mover vértice: cancelado."); return; }
Va(ec); _a(ec);
},
tk: function (ec) { if (ec.key !== "Escape") return; ec.preventDefault(); ec.stopPropagation(); Ya(); u.arrasto = null; fa(S); if (ia()) ia().soltar(); q.marcaEsconder(); Ua(); F("Mover vértice: cancelado, nada mudou."); }
};
document.addEventListener("pointermove", Wa.mv, true); document.addEventListener("pointerdown", Wa.dn, true); document.addEventListener("keydown", Wa.tk, true);
if (bc && bc.clientX != null) Va(bc);
F("Mover vértice: mova o mouse e clique onde o ponto fica (snap ligado); Esc cancela.");
return true;
}
function _a($b) {
if (!u.arrasto) return;
var ac = u.arrasto; u.arrasto = null; u.geo = null; fa(S);
try { ac.b.releasePointerCapture($b.pointerId); } catch (cc) {}
q.marcaEsconder();
if (!ac.p || (Math.abs(ac.p.x - ac.p0.x) < 1e-6 && Math.abs(ac.p.z - ac.p0.z) < 1e-6)) {
if (ia()) ia().soltar(); Ua();
if (!ac.solto && $b && $b.clientX != null && a.BimPaletaUI && a.BimPaletaUI.abrirAlca) a.BimPaletaUI.abrirAlca(ac.id, ac.k, $b.clientX, $b.clientY, "3d");
return;
}
var bc = na(ac.id, ac.k, ac.p, $b);
ja({ op: "esticar", id: ac.id, ponta: ac.k, x: Math.round(bc.x * 10000) / 10000, z: Math.round(bc.z * 10000) / 10000 }, "Esticado" + bc.nota, $b);
}
O.addEventListener("pointerup", _a);
O.addEventListener("pointercancel", function () { u.arrasto = null; fa(S); if (ia()) ia().soltar(); Ua(); });
O.addEventListener("keydown", function ($b) {
var ac = $b.target.closest ? $b.target.closest("[data-bp-alca]") : null; if (!ac) return;
var bc = u.alcas[+ac.getAttribute("data-bp-alca")], cc = (I().caixas || []).filter(function (mc) { return mc.id === u.sel[0]; })[0];
if (!bc || !cc) return;
var dc = u.grade > 0 ? u.grade : 0.05, ec = { x: Math.cos(cc.rotY), z: -Math.sin(cc.rotY) }, fc = { x: Math.sin(cc.rotY), z: Math.cos(cc.rotY) }, gc = null;
if (typeof bc.k === "string") { var hc = bc.k === "b" ? 1 : -1; if ($b.key === "ArrowRight" || $b.key === "ArrowUp") gc = { x: ec.x * dc * hc, z: ec.z * dc * hc }; if ($b.key === "ArrowLeft" || $b.key === "ArrowDown") gc = { x: -ec.x * dc * hc, z: -ec.z * dc * hc }; }
else { if ($b.key === "ArrowRight") gc = { x: ec.x * dc, z: ec.z * dc }; if ($b.key === "ArrowLeft") gc = { x: -ec.x * dc, z: -ec.z * dc }; if ($b.key === "ArrowUp") gc = { x: -fc.x * dc, z: -fc.z * dc }; if ($b.key === "ArrowDown") gc = { x: fc.x * dc, z: fc.z * dc }; }
if (!gc) return;
$b.preventDefault(); $b.stopPropagation();
var ic = bc.k, jc = +ac.getAttribute("data-bp-alca"), kc = { op: "esticar", id: u.sel[0], ponta: ic, x: Math.round((bc.p.x + gc.x) * 10000) / 10000, z: Math.round((bc.p.z + gc.z) * 10000) / 10000 };
if (typeof ic === "string") ja(kc, "Esticado " + d(dc) + " m", $b); else q.op(kc);
var lc = O.querySelector('[data-bp-alca="' + jc + '"]'); if (lc) lc.focus();
});
function $a() {
var $b = J(); u.pts = []; u.multi = 0;
if (Pa) Pa.limpar();
u.p4.ref = null; u.p4.a = null; u.p4.fonte = null; u.p4.pts = [];
if (!$b) { u.passo = null; return; }
var ac = h[$b];
u.passo = (ac[0] === "sel" && (u.sel.length || ka().length)) ? ac[1] : ac[0];
if ($b === "matriz" && u.mat.tipo === "polar" && u.passo === "base") u.passo = "centro";
if ($b === "corresp-tipo" && u.sel.length === 1) { u.p4.fonte = u.sel[0]; u.passo = "alvoT"; }
F(m[$b] + ": " + l[u.passo]);
Ga();
}
function ab() {
if (!J()) return false;
var $b = u.pts.length > 0;
fa(S); Da(); $a();
return $b;
}
function bb() {
var $b = J(), ac = h[$b], bc = ac.indexOf(u.passo);
if ($b === "matriz" && u.mat.tipo === "polar") { u.passo = u.passo === "sel" ? "centro" : "centro"; }
else u.passo = ac[bc + 1];
F(m[$b] + ": " + l[u.passo]); Ga();
}
function cb($b, ac) {
if (!$b || $b.erro) { F(($b && $b.erro) || "Não deu para aplicar."); return false; }
q.op($b.op); F(ac + ($b.avisos && $b.avisos.length ? " · " + $b.avisos.join(" ") : "") + " (Ctrl+Z desfaz.)"); q.fechou(); return true;
}
function db($b) {
var ac = u.pts[0]; if (!ac) return;
var bc = { tipo: "girar", cx: ac.x, cz: ac.z, graus: Math.round($b * 10000) / 10000 };
if (u.multi) {
if (cb(b().opTransformarInst(I(), u.sel, bc, true, H, la()), "Cópia " + (++u.multi - 1) + " girada " + d($b) + "°")) { fa(S); F("Cópia " + (u.multi - 1) + " girada " + d($b) + "°. Clique outro ângulo para mais uma; Esc termina (Ctrl+Z desfaz uma a uma)."); }
return;
}
if (!u.copiaGir) {
var cc = b().opTransformarInst(I(), u.sel, bc, false, H, la());
if (!cc || cc.erro) { F((cc && cc.erro) || "Não deu para girar."); return; }
ma(cc, "Girado " + d($b) + "°", null); q.fechou(); fa(S); $a(); return;
}
if (cb(b().opTransformarInst(I(), u.sel, bc, u.copiaGir, H, la()), (u.copiaGir ? "Copiado e girado " : "Girado ") + d($b) + "°")) { fa(S); $a(); }
}
var eb = { destino: 1, final: 1, eixo2: 1 }, fb = { mover: 1, copiar: 1, girar: 1, espelhar: 1 };
function gb($b, ac) { if (ac && !u.multi && fb[$b] && eb[u.passo]) u.multi = 1; }
function hb($b) {
var ac = J(), bc = I(); if (!ac) return;
if (u.passo === "base" || u.passo === "eixo1" || u.passo === "p1" || u.passo === "centro") {
u.pts = [$b];
if (ac === "matriz" && u.mat.tipo === "polar") {
cb(b().opMatrizInst(bc, u.sel, { tipo: "polar", n: u.mat.n, cx: $b.x, cz: $b.z, graus: u.mat.graus }, H, la()), "Matriz polar: " + u.mat.n + " itens em " + d(u.mat.graus) + "°");
$a(); return;
}
bb(); return;
}
if (u.passo === "destino") {
var cc = u.pts[0], dc = { tipo: "mover", dx: Math.round(($b.x - cc.x) * 10000) / 10000, dz: Math.round(($b.z - cc.z) * 10000) / 10000 };
if (Math.abs(dc.dx) + Math.abs(dc.dz) < 1e-6) { F("O destino é o próprio ponto base."); return; }
if (u.multi && (ac === "mover" || ac === "copiar")) {
if (cb(b().opTransformarInst(bc, u.sel, dc, true, H, la()), "Cópia")) { fa(S); F("Cópia " + (u.multi++) + " a " + d(Math.sqrt(dc.dx * dc.dx + dc.dz * dc.dz)) + " m. Clique outro destino para mais uma; Esc termina (Ctrl+Z desfaz uma a uma)."); }
return;
}
if (ac === "matriz") cb(b().opMatrizInst(bc, u.sel, { tipo: "linear", n: u.mat.n, dx: dc.dx, dz: dc.dz }, H, la()), "Matriz linear: " + u.mat.n + " itens a cada " + d(Math.sqrt(dc.dx * dc.dx + dc.dz * dc.dz)) + " m");
else if (ac === "mover") {
var ec = b().opTransformarInst(bc, u.sel, dc, false, H, la());
if (!ec || ec.erro) F((ec && ec.erro) || "Não deu para mover.");
else { ma(ec, "Movido " + d(Math.sqrt(dc.dx * dc.dx + dc.dz * dc.dz)) + " m", null); q.fechou(); }
}
else cb(b().opTransformarInst(bc, u.sel, dc, ac === "copiar", H, la()), (ac === "copiar" ? "Copiado" : "Movido") + " " + d(Math.sqrt(dc.dx * dc.dx + dc.dz * dc.dz)) + " m");
fa(S); $a(); return;
}
if (u.passo === "eixo2") {
var fc = u.pts[0];
if (Math.abs($b.x - fc.x) + Math.abs($b.z - fc.z) < 1e-6) { F("O eixo precisa de dois pontos diferentes."); return; }
if (u.multi) {
if (cb(b().opTransformarInst(bc, u.sel, { tipo: "espelhar", ax: fc.x, az: fc.z, bx: $b.x, bz: $b.z, v: 2 }, true, H, la()), "Cópia espelhada")) { fa(S); F("Cópia " + (u.multi++) + " espelhada. Clique outro ponto do eixo para mais uma; Esc termina."); }
return;
}
cb(b().opTransformarInst(bc, u.sel, { tipo: "espelhar", ax: fc.x, az: fc.z, bx: $b.x, bz: $b.z, v: 2 }, u.copiaEsp, H, la()), u.copiaEsp ? "Espelhado (original mantido)" : "Espelhado");
fa(S); $a(); return;
}
if (u.passo === "ref") { u.pts[1] = $b; bb(); return; }
if (u.passo === "final") { db(Ea(u.pts[0], u.pts[1], $b)); return; }
if (u.passo === "p2") {
if (Math.abs($b.x - u.pts[0].x) + Math.abs($b.z - u.pts[0].z) < 1e-6) { F("Os dois pontos da cota são o mesmo."); return; }
u.pts[1] = $b; bb(); return;
}
if (u.passo === "pos") Rb(b().offsetCota(u.pts[0], u.pts[1], $b));
}
function ib($b) { u.passo = $b; F(m[J()] + ": " + l[$b]); Ga(); }
function jb() { var $b = q.hits() && q.hits()[0]; return $b && $b.point ? { x: $b.point.x, y: $b.point.y, z: $b.point.z } : null; }
function kb($b, ac) { return ($b.caixas || []).filter(function (bc) { return bc.id === ac; })[0] || ($b.platibandas || []).filter(function (bc) { return bc && bc.ok && String(bc.id) === String(ac); })[0] || null; }
function lb($b, ac, bc) {
if (!$b || $b.erro) { F(($b && $b.erro) || "Não deu para aplicar."); return false; }
q.op($b.op); F(ac + ($b.avisos && $b.avisos.length ? " · " + $b.avisos.join(" ") : "") + " (Ctrl+Z desfaz.)"); q.fechou();
if (!bc) $a();
return true;
}
function mb($b) {
var ac = $b && $b.id != null ? [$b.id] : [], bc = a.BimSelInst;
if (bc && bc.ocultosMapa) { var cc = bc.ocultosMapa() || {}; Object.keys(cc).forEach(function (dc) { if (dc.indexOf("edit:") === 0) ac.push(dc.slice(5)); }); }
return ac;
}
function nb($b, ac) {
var bc = J(), cc = I(), dc = u.p4, ec = ac > 0 ? ac : 0.12;
fa(S); Da();
if (!$b) return true;
if (u.passo === "linhaRef") {
var fc = b().segmentoPerto(cc, $b, ec, { avaliar: q.avaliar, excluir: mb() });
if (!fc) { F("Não achei linha perto do clique: clique numa face, num eixo (parede, grade, tubo, peça) ou no ponto de ligação."); return true; }
dc.ref = fc; u.pts = [$b]; ib(bc === "alinhar" ? "linhaAlvo" : "alvoV"); return true;
}
if (dc.ref && dc.ref.corte) { F("Alinhar: a referência é uma COTA (" + dc.ref.rotulo + "): clique o topo ou a base da parede no corte ou no 3D. Esc recomeça."); return true; }
var gc = b().segmentoPerto(cc, $b, ec, { avaliar: q.avaliar, excluir: mb(dc.ref), paralelaA: bc === "alinhar" ? dc.ref : null });
if (!gc || gc.id == null) { F("Clique a linha de uma peça criada no OrçaPRO."); return true; }
var hc = dc.ref;
if (lb(b().opAlinhar(cc, hc, gc), "Alinhado")) ob(cc, hc, gc);
return true;
}
function ob($b, ac, bc) { try { if (a.BimAlinharInst && a.BimAlinharInst.oferecerTrava) a.BimAlinharInst.oferecerTrava($b, ac, bc); } catch (cc) { a.__cadeadoErro = String(cc && cc.stack || cc); } }
function pb($b, ac, bc) {
var cc = J(), dc = I(), ec = u.p4;
if ($b === "alvoV") { lb(b().opAparoAte(dc, ec.ref, { id: ac, p: bc }), "Aparado/estendido até a referência", true); return true; }
if ($b === "alvoD") { lb(b().opDeslocamento(dc, ac, ec.desl, bc, ec.deslCopia, H), (ec.deslCopia ? "Cópia deslocada " : "Deslocada ") + d(ec.desl) + " m", true); return true; }
if ($b === "pecaA") { ec.a = { id: ac, p: bc }; u.pts = [bc]; ib("pecaB"); return true; }
if ($b === "pecaB") {
var fc = b().opAparoCanto(dc, ec.a, { id: ac, p: bc }, H);
if (fc && fc.op && !fc.erro) fc = { op: qb(dc, fc.op) };
lb(fc, "Canto fechado"); return true;
}
if ($b === "pontoDiv") { lb(b().opDividir(dc, ac, bc, H), "Dividida em duas", true); return true; }
if ($b === "pecaF") { lb(b().opFixar(dc, [ac], cc === "fixar"), cc === "fixar" ? "Fixada" : "Desafixada", true); return true; }
return false;
}
function qb($b, ac) {
var bc = a.BimVinculos; if (!bc || !bc.pilhaDe) return ac;
var cc = ac.op === "lote" ? ac.ops.slice() : [ac], dc = [], ec = {};
cc.forEach(function (fc) { if (fc && fc.op === "esticar") ec[String(fc.id)] = 1; });
cc.forEach(function (fc) {
if (!fc || fc.op !== "esticar") return;
bc.pilhaDe($b, fc.id).forEach(function (gc) {
if (ec[gc.id]) return; ec[gc.id] = 1;
dc.push({ op: "esticar", id: gc.id, ponta: gc.inv ? (fc.ponta === "a" ? "b" : "a") : fc.ponta, x: fc.x, z: fc.z });
});
});
if (!dc.length) return ac;
return { op: "lote", id: ac.op === "lote" ? ac.id : H("l"), origem: "modificar", pedido: (ac.pedido || "Aparar/estender para canto"), ops: cc.concat(dc) };
}
function rb($b) {
var ac = $b || (q.hits() && q.hits()[0]), bc = ac && ac.object;
if (!bc || !bc.userData || bc.userData.mid !== "edit" || !ac.point) return null;
return { x: Math.round(ac.point.x * 10000) / 10000, z: Math.round(ac.point.z * 10000) / 10000 };
}
function sb() { return a.BimAplicar || null; }
function tb($b) {
if (da.st === $b && da.ctx) return da.ctx;
var ac = { vaos: {}, ralos: [] }, bc = a.BimEdit;
try { ac.vaos = bc.vaosDasParedes($b, q.avaliar) || {}; } catch (cc) { ac.vaos = {}; }
try { ac.ralos = bc.furosDosRalos && q.avaliar ? bc.furosDosRalos($b, q.avaliar) : []; } catch (cc) { ac.ralos = []; }
da.st = $b; da.ctx = ac; return ac;
}
function ub($b, ac, bc) {
if ($b != null) q.raycast($b, ac);
var cc = q.hits() && q.hits()[0];
return sb().alvo(I(), cc && cc.point ? { id: Oa(), p: { x: cc.point.x, y: cc.point.y, z: cc.point.z }, dist: cc.distance } : null, q.raioAtual ? q.raioAtual() : null, bc);
}
function vb() { var $b = u.p4, ac = { material: $b.material, codigo: $b.codigo }; if ($b.rev) ac.rev = $b.rev; if ($b.pintura) ac.pintura = $b.pintura; return ac; }
function wb() { return { de: u.p4.de, ate: u.p4.ate }; }
function xb() { if (ba.children.length) { fa(ba); if (q.sujar) q.sujar(); } da.chave = ""; da.previa = null; ea.style.display = "none"; }
function yb($b, ac, bc, cc) {
var dc = C(); if (!dc) return; if (ea.parentNode !== dc) dc.appendChild(ea);
ea.textContent = $b; ea.className = "bp-alvo" + (cc ? " bp-alvo-nao" : ""); ea.style.display = "block";
var ec = dc.getBoundingClientRect(), fc = ea.offsetWidth, gc = ea.offsetHeight, hc = ac - ec.left + 18, ic = bc - ec.top + 20;
if (hc + fc > ec.width - 6) hc = ac - ec.left - fc - 14; if (ic + gc > ec.height - 6) ic = bc - ec.top - gc - 14;
ea.style.left = Math.max(4, hc) + "px"; ea.style.top = Math.max(4, ic) + "px";
}
function zb($b, ac, bc, cc, dc, ec) {
if (!$b || $b.erro) { xb(); if ($b && $b.erro && cc != null) yb($b.erro, cc, dc, true); return $b || null; }
var fc = I(), gc = [$b.id, $b.face, $b.camada, $b.regiao, $b.campo || "", ac && ac.material, ac && ac.rev ? ac.rev.esp : 0, bc && bc.de, bc && bc.ate, ec ? JSON.stringify(ac) : ""].join("|");
if (gc !== da.chave || da.do !== fc) {
var hc = sb().previa($b, ac, bc, tb(fc), ec); if (hc.erro) { xb(); if (cc != null) yb(hc.erro, cc, dc, true); return hc; }
fa(ba); da.chave = gc; da.do = fc; da.previa = hc;
var ic = sb().dados($b), jc = Math.max(ic && ic.rev ? +ic.rev.esp || 0 : 0, ac && ac.rev ? +ac.rev.esp || 0 : 0) + 0.004;
hc.trechos.forEach(function (kc) {
var lc = null; kc.rev = { tipo: "pele", esp: jc }; try { lc = a.BimRevestCena.montar(kc, { teto: 4000 }); } catch (oc) { lc = null; } if (!lc) return;
function mc(oc) { oc.position.set(kc.M.x, kc.M.y, kc.M.z); oc.rotation.order = "YXZ"; oc.rotation.set(kc.M.rx || 0, kc.M.ry || 0, 0); oc.renderOrder = 996; oc.frustumCulled = false; oc.raycast = function () {}; ba.add(oc); }
lc.malhas.forEach(function (oc) { var pc = new r.BufferGeometry(); pc.setAttribute("position", new r.BufferAttribute(oc.pos, 3)); pc.setIndex(new r.BufferAttribute(oc.idx, 1)); mc(new r.Mesh(pc, ca)); });
var nc = new r.BufferGeometry(); nc.setAttribute("position", new r.BufferAttribute(lc.borda, 3)); mc(new r.LineSegments(nc, X));
});
if (q.sujar) q.sujar();
}
if (cc != null) yb(sb().etiqueta(da.previa), cc, dc);
return da.previa;
}
function Ab() { return a.BimPinturaPecaAlvo || null; }
function Bb() {
return { estado: I(), avaliar: function ($b) { try { return a.BIM.familiaAvaliar($b.famId, $b.tipoId, $b.inst); } catch (ac) { return null; } }, def: function ($b) { try { return a.BIM.familiaDef($b); } catch (ac) { return null; } } };
}
function Cb($b) { $b = $b && (($b.userData && $b.userData.matOrig) || $b.material); $b = Array.isArray($b) ? $b[0] : $b; return ($b && $b.userData && $b.userData.nomeMaterial) || ""; }
function Db($b, ac, bc) {
if (!Ab()) return null; if ($b != null) q.raycast($b, ac);
var cc = q.hits() && q.hits()[0]; return Ab().alvo(Bb(), Oa(), cc ? Cb(cc.object) : "", bc);
}
function Eb($b) { return $b && $b.peca && Ab() ? Ab().alvo(Bb(), $b.id, $b.parte, "") : null; }
function Fb($b) {
var ac = t.modelo, bc = a.BimPinturaPeca, cc = bc.norm($b.parte);
return !ac || !ac.grupo ? [] : ac.grupo.children.filter(function (dc) {
if (String(dc.userData.expressID) !== String($b.id) || !dc.geometry) return false; if ($b.aco) return true;
var ec = Cb(dc), fc = bc.deNome(ec); return bc.norm(fc ? fc.base : ec) === cc;
});
}
function Gb($b) { return ($b ? a.BimPinturaPeca.rotulo($b).split(",")[0] : "Esta tinta") + " é de peça: aponte para um móvel, uma porta, um portão ou uma peça de aço. Para parede e muro, use as tintas de Casa e muro."; }
function Hb($b, ac, bc, cc) {
if (!$b || $b.erro) { xb(); if (bc != null && Oa() != null) yb($b ? $b.erro : Gb(ac), bc, cc, true); return $b || { erro: Gb(ac) }; }
var dc = "peca|" + $b.id + "|" + $b.parte;
if (dc !== da.chave) {
fa(ba); da.chave = dc; da.previa = null;
Fb($b).forEach(function (ec) {
var fc = new r.Mesh(ec.geometry.clone(), ca); fc.matrixAutoUpdate = false; fc.matrix.copy(ec.matrixWorld); fc.renderOrder = 996; fc.frustumCulled = false; fc.raycast = function () {}; ba.add(fc);
});
if (q.sujar) q.sujar();
}
if (bc != null) yb((ac ? a.BimPinturaPeca.rotulo(ac) : "Tirar a pintura") + ": " + Ab().rotulo($b), bc, cc);
return { peca: true };
}
function Ib($b, ac) {
if (!ac || ac.erro) { F((ac && ac.erro) || "A pintura não pôde ser gravada."); return { ok: false, erro: (ac && ac.erro) || "" }; }
xb(); q.op(ac.op); F(ac.texto + " (Ctrl+Z desfaz.)");
u.ultRevest = { peca: true, id: $b.id, parte: $b.parte }; return { ok: true, ref: u.ultRevest, texto: ac.texto };
}
function Jb($b, ac) { return !$b ? Ib(null, { erro: Gb(ac) }) : Ib($b, Ab().op($b, ac)); }
function Kb() {
try { if (a.BimRevestUI && a.BimRevestUI.sincronizar) a.BimRevestUI.sincronizar(); } catch ($b) {}
try { if (a.BimDelimitaUI && a.BimDelimitaUI.modeloMudou) a.BimDelimitaUI.modeloMudou(); } catch ($b) {}
}
function Lb($b, ac, bc) {
if (!ac || ac.erro) { F((ac && ac.erro) || "Não deu para aplicar."); return { ok: false, erro: (ac && ac.erro) || "Não deu para aplicar." }; }
xb(); q.op(ac.op); F(bc + " (Ctrl+Z desfaz.)");
u.ultRevest = { id: $b.id, face: $b.face, camada: ac.camada != null ? ac.camada : $b.camada, regiao: $b.regiao || 0, comodo: $b.tipo === "ambiente" };
return { ok: true, ref: u.ultRevest, texto: bc };
}
function Mb($b, ac, bc) {
var cc = $b && !$b.erro ? sb().previa($b, ac, bc, tb(I())) : null, dc = sb().op($b, ac, bc, H), ec = null;
if ($b && !$b.erro && $b.tipo === "ambiente" && $b.campo === "acabPiso" && !$b.camada) ec = { material: $b.caixa.acabPiso || "", rev: ($b.caixa.params && $b.caixa.params.revPiso) || null };
var fc = Lb($b, dc, ac.material + ": " + (cc && !cc.erro ? sb().etiqueta(cc) : dc.onde || ""));
if (fc.ok && ec) { fc.ref.antes = ec; fc.ref.codigo = ac.codigo || ""; }
return fc;
}
function Nb($b, ac) {
var bc = J(), cc = I(), dc = u.passo, ec = u.p4;
if (dc === "face" && sb() && (bc === "pintar" || bc === "remover-pintura")) {
Da(); fa(S);
if (bc === "pintar" && ec.pintura) { var fc = Jb(Db(null, null, ec.pintura), ec.pintura); if (fc.ok && a.BimRevestUI) { try { a.BimRevestUI.aoAplicar(fc.ref); } catch (Lc) {} } q.fechou(); return true; }
if (bc === "remover-pintura") { var gc = Db(null, null, ""); if (gc && !gc.erro && gc.cod) { Jb(gc, ""); q.fechou(); return true; } }
var hc = ub(null, null, { comodo: bc === "remover-pintura" || !!ec.rev });
if (bc === "pintar") { var ic = Mb(hc, vb(), wb()); if (ic.ok && a.BimRevestUI) { try { a.BimRevestUI.aoAplicar(ic.ref); } catch (Lc) {} } }
else {
if (hc.tipo === "ambiente" && !sb().dados(hc)) hc = ub(null, null, {});
Lb(hc, hc.erro ? hc : sb().remover(hc), "Pintura removida");
}
q.fechou(); return true;
}
var jc = sa($b, ac), kc = jc ? jc.p : null, lc = Oa(), mc = jc ? Math.max(jc.tol, 0.08) : 0.3;
fa(S); Da();
if (dc === "linhaRef") {
if (bc === "alinhar" && Qa() && Qa().cliqueRef($b, ac || (q.hits() && q.hits()[0]))) return true;
var nc = kc && b().segmentoPerto(cc, kc, mc, { avaliar: q.avaliar, excluir: mb() });
if (!nc && bc === "alinhar") { var oc = rb(ac); if (oc) nc = b().segmentoPerto(cc, oc, 0.1, { avaliar: q.avaliar, excluir: mb() }); }
if (!nc) { F("Não achei linha perto do clique: clique numa face, no eixo de uma parede ou num eixo da grade."); return true; }
ec.ref = nc; u.pts = [kc]; ib(bc === "alinhar" ? "linhaAlvo" : "alvoV"); return true;
}
if (dc === "linhaAlvo") {
if (ec.ref && ec.ref.corte && Qa() && Qa().cliqueAlvo($b, ac || (q.hits() && q.hits()[0]))) return true;
if (ec.ref && ec.ref.corte) { F("Alinhar: a referência é uma COTA (" + ec.ref.rotulo + "): clique o topo ou a base da parede no corte ou no 3D. Esc recomeça."); return true; }
var pc = kc && b().segmentoPerto(cc, kc, mc, { avaliar: q.avaliar, excluir: mb(ec.ref), paralelaA: bc === "alinhar" ? ec.ref : null });
if ((!pc || pc.id == null) && bc === "alinhar") { var qc = rb(ac); if (qc) pc = b().segmentoPerto(cc, qc, 0.1, { avaliar: q.avaliar, excluir: mb(ec.ref), paralelaA: bc === "alinhar" ? ec.ref : null }); }
if (!pc || pc.id == null) { F("Clique a linha de uma peça criada no OrçaPRO."); return true; }
var rc = ec.ref;
if (lb(b().opAlinhar(cc, rc, pc), "Alinhado")) ob(cc, rc, pc);
return true;
}
if (j[dc]) { if (lc == null || (!kc && dc !== "pecaF")) { F(l[dc]); return true; } return pb(dc, lc, kc); }
if (dc === "fonte") {
if (lc == null) { F("Clique numa peça criada no OrçaPRO."); return true; }
ec.fonte = lc; u.pts = [kc || { x: 0, z: 0 }];
if (bc === "corresp-tipo") { ib("alvoT"); return true; }
var sc = b().pontosSimilar((cc.caixas || []).concat(cc.familias || []).filter(function (Lc) { return Lc.id === lc; })[0]);
if (!sc) { var tc = b().opSimilar(cc, lc, [], H); F(tc.erro || "Esta peça não tem Criar similar."); ec.fonte = null; u.pts = []; return true; }
ec.pts = []; ib("pS1"); return true;
}
if (dc === "pS1" || dc === "pS2") {
if (!kc) return true;
ec.pts.push(kc);
var uc = (cc.caixas || []).concat(cc.familias || []).filter(function (Lc) { return Lc.id === ec.fonte; })[0], vc = b().pontosSimilar(uc);
if (ec.pts.length < vc) { u.pts = [kc]; ib("pS2"); return true; }
var wc = ec.fonte, xc = b().opSimilar(cc, wc, ec.pts, H);
if (lb(xc, "Peça similar criada", true)) { ec.pts = []; u.pts = []; ib("pS1"); ec.fonte = wc; }
else { ec.pts = []; ib("pS1"); }
return true;
}
if (dc === "alvoT") { if (lc == null) { F(l.alvoT); return true; } lb(b().opCorresponderTipo(cc, ec.fonte, lc, H), "Tipo correspondido", true); return true; }
if (dc === "baseE") { if (!kc) return true; lb(b().opEscala(cc, u.sel, kc, ec.fator), "Escala " + String(ec.fator).replace(".", ",") + "×"); return true; }
if (dc === "canto") {
var yc = kc && b().cantoPerto(cc, kc, 1.2);
if (!yc) { F("Não achei canto de duas paredes perto do clique."); return true; }
var zc = kb(cc, yc.a), Ac = kb(cc, yc.b), Bc = String(yc.a) < String(yc.b) ? zc : Ac, Cc = Bc === zc ? Ac : zc;
lb({ op: { op: "ajustar", id: Bc.id, campos: { uniao: { com: Cc.id, modo: ec.juntaModo } } } }, "Junta: " + n.filter(function (Lc) { return Lc[0] === ec.juntaModo; })[0][1], true);
return true;
}
if (dc === "pecaU1") {
var Dc = lc != null ? kb(cc, lc) : null;
if (bc === "alternar-uniao" && kc && (!Dc || Dc.tipo === "parede")) {
var Ec = b().cantoPerto(cc, kc, 0.8);
if (Ec) { lb({ op: { op: "alternarUniao", a: Ec.a, b: Ec.b } }, "Ordem de união alternada: agora passa a outra parede", true); return true; }
}
if (lc == null) { F(l.pecaU1); return true; }
ec.a = { id: lc, p: kc }; u.pts = [kc || { x: 0, z: 0 }]; ib("pecaU2"); return true;
}
if (dc === "pecaU2") {
if (lc == null || !ec.a) { F(l.pecaU2); return true; }
if (lc === ec.a.id) { F("Clique OUTRA peça."); return true; }
var Fc = { alternarUniao: "alternarUniao", "unir-geo": "unirGeometria", "desunir-geo": "desunirGeometria", "alternar-uniao": "alternarUniao" }[bc];
lb({ op: { op: Fc, a: ec.a.id, b: lc } }, { alternarUniao: "Ordem de união alternada", unirGeometria: "Unidas (a de maior prioridade corta a outra)", desunirGeometria: "Desunidas" }[Fc]);
return true;
}
if (dc === "face") {
var Gc = lc != null ? kb(cc, lc) : null, Hc = jb(), Ic = o();
if (!Gc || !Hc || !Ic) { F("Clique na face de uma parede ou laje criada no OrçaPRO."); return true; }
var Jc = Ic.faceDoPonto(Gc, Hc);
if (!Jc || !(Ic.FACES[Gc.tipo] || []).length) { F("Pintar vale para as faces, o topo e as laterais da parede e para a laje (superior/inferior)."); return true; }
if (bc === "dividir-face") {
if (Gc.tipo !== "parede") { F("Dividir face (barrado) vale para a face da parede."); return true; }
var Kc = ((Gc.divFaces || {})[Jc.face] || []).slice();
if (Kc.some(function (Lc) { return Math.abs(Lc - ec.barrado) < 1e-3; })) { F("A face já está dividida a " + d(ec.barrado) + " m."); return true; }
Kc.push(ec.barrado); Kc.sort(function (Lc, Mc) { return Lc - Mc; });
lb({ op: { op: "dividirFace", id: lc, face: Jc.face, alturas: Kc } }, Ic.ROTULO_FACE[Jc.face] + " dividida a " + d(ec.barrado) + " m", true);
}
return true;
}
return false;
}
function Ob($b, ac, bc) {
var cc = a.BimAcabVis, dc = cc ? cc.porNome($b) : null;
if (!dc) { var ec = "#" + new r.Color(ac).getHexString(); dc = { id: "cor:" + ec, rotulo: String($b || "Pintura"), cor: ec, slug: "", rug: 0.85, met: 0 }; }
return q.acabMat ? q.acabMat(dc, bc) : new r.MeshStandardMaterial({ color: new r.Color(ac), side: r.DoubleSide, polygonOffset: bc, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
}
function Pb($b) {
fa(W);
var ac = a.BimAcabVis; if (!c() || !ac) return;
var bc = []; try { bc = a.BimEdit && a.BimEdit.furosDosRalos && q.avaliar ? a.BimEdit.furosDosRalos($b, q.avaliar) : []; } catch (cc) { bc = []; }
($b.ambientes || []).forEach(function (cc) {
if (a.BimRevestCena && a.BimRevestCena.volumeDoComodo(cc, "acabPiso")) return;
var dc = cc && cc.calc, ec = ac.resolver(cc && cc.acabPiso, "piso");
if (!dc || !ec || !dc.contorno || dc.contorno.length < 3) return;
var fc = a.BimRevestCena && a.BimRevestCena.pisoLivre ? a.BimRevestCena.pisoLivre(cc, bc) : null;
if (fc && !fc.length) return;
var gc = fc ? fc.map(function (nc) { return new r.Shape(nc.map(function (oc) { return new r.Vector2(oc.x, oc.z); })); }) : new r.Shape(dc.contorno.map(function (nc) { return new r.Vector2(nc.x, nc.z); }));
if (!fc) (dc.furos || []).forEach(function (nc) { if (nc && nc.length > 2) gc.holes.push(new r.Path(nc.map(function (oc) { return new r.Vector2(oc.x, oc.z); }))); });
var hc = {};
if (!fc) bc.forEach(function (nc) {
if (hc[nc.ralo] || Math.abs((+nc.y || 0) - (+dc.base || 0)) > 0.5 || !nc.pts || nc.pts.length < 3) return;
var oc = false, pc = dc.contorno, qc, rc;
for (qc = 0, rc = pc.length - 1; qc < pc.length; rc = qc++) { if (((pc[qc].z > nc.z) !== (pc[rc].z > nc.z)) && (nc.x < (pc[rc].x - pc[qc].x) * (nc.z - pc[qc].z) / (pc[rc].z - pc[qc].z) + pc[qc].x)) oc = !oc; }
if (!oc) return;
hc[nc.ralo] = 1;
gc.holes.push(new r.Path(nc.pts.map(function (sc) { return new r.Vector2(sc.x, sc.z); })));
});
var ic = new r.ShapeGeometry(gc), jc = ic.attributes.position, kc = (+dc.base || 0) + 0.004;
for (var lc = 0; lc < jc.count; lc++) jc.setXYZ(lc, jc.getX(lc), kc, jc.getY(lc));
ic.computeVertexNormals(); ic.computeBoundingSphere();
var mc = new r.Mesh(ic, Ob(ec.rotulo, ec.cor, true)); mc.renderOrder = 1; mc.userData = { acabPiso: cc.id }; mc.raycast = function () {};
W.add(mc);
if (q.acabRegistrar) q.acabRegistrar(mc);
});
}
function Qb($b) {
fa(V);
var ac = o(); if (!c() || !ac || !a.BimArq) return;
var bc = ($b.caixas || []).filter(function (ec) { return ec && ec.pinturas; }), cc = ($b.platibandas || []).filter(function (ec) { return ec && ec.ok && ec.pinturas; }); if (!bc.length && !cc.length) return;
var dc = {}; try { dc = a.BimEdit.vaosDasParedes($b, q.avaliar) || {}; } catch (ec) { dc = {}; }
bc.forEach(function (ec) {
ac.regioes(ec, dc[ec.id] ? dc[ec.id].aceitos : null, $b).forEach(function (fc) {
if (fc.camada) return;
var gc = ac.desenhoRegiao(ec, fc.face, fc.regiao, dc[ec.id] ? dc[ec.id].aceitos : null); if (!gc) return;
var hc = Ob(fc.material, fc.cor, true);
var ic = null;
if (gc.laje) {
var jc = gc.contorno ? gc.contorno : ec.contorno ? ec.contorno.map(function (Ac) { return [Ac.x, Ac.z]; }) : (function () { var Ac = a.BimArq.frameDe(ec); return [[-Ac.L / 2, -Ac.t / 2], [Ac.L / 2, -Ac.t / 2], [Ac.L / 2, Ac.t / 2], [-Ac.L / 2, Ac.t / 2]].map(function (Bc) { return a.BimArq.aMundo(Ac, Bc[0], Bc[1]); }); })();
var kc = new r.Shape(jc.map(function (Ac) { return new r.Vector2(Ac[0], Ac[1]); }));
(ec.furos || []).forEach(function (Ac) { kc.holes.push(new r.Path(Ac.pts.map(function (Bc) { return new r.Vector2(Bc.x, Bc.z); }))); });
ic = new r.ShapeGeometry(kc);
var lc = ic.attributes.position; for (var mc = 0; mc < lc.count; mc++) { var nc = lc.getX(mc), oc = lc.getY(mc); lc.setXYZ(mc, nc, gc.y, oc); }
} else {
var pc = new r.Shape(gc.poli.map(function (Ac) { return new r.Vector2(Ac[0], Ac[1]); }));
gc.furos.forEach(function (Ac) { pc.holes.push(new r.Path(Ac.map(function (Bc) { return new r.Vector2(Bc[0], Bc[1]); }))); });
var qc = ec.revests && a.BimRevestCena ? a.BimRevestCena.resto(ec, fc.face, gc, dc[ec.id] ? dc[ec.id].aceitos : null) : null;
if (qc) {
if (!qc.idx.length) return;
var rc = [], sc = []; for (var tc = 0; tc < qc.pos.length; tc += 2) { rc.push(qc.pos[tc], qc.pos[tc + 1], 0); sc.push(qc.pos[tc], qc.pos[tc + 1]); }
ic = new r.BufferGeometry(); ic.setAttribute("position", new r.Float32BufferAttribute(rc, 3)); ic.setAttribute("uv", new r.Float32BufferAttribute(sc, 2)); ic.setIndex(qc.idx);
} else ic = new r.ShapeGeometry(pc);
var uc = ic.attributes.position; for (var vc = 0; vc < uc.count; vc++) { var wc = uc.getX(vc), xc = uc.getY(vc), yc = a.BimArq.aMundo(gc.frame, wc, gc.w); uc.setXYZ(vc, yc[0], xc, yc[1]); }
}
ic.computeVertexNormals(); ic.computeBoundingSphere();
var zc = new r.Mesh(ic, hc); zc.renderOrder = 2; zc.userData = { p4Pintura: ec.id, face: fc.face, regiao: fc.regiao }; zc.raycast = function () {};
V.add(zc);
if (q.acabRegistrar) q.acabRegistrar(zc);
});
});
if (ac.requadros) bc.forEach(function (ec) {
var fc = dc[ec.id] ? dc[ec.id].aceitos : null; if (!fc || !fc.length) return;
var gc = {};
ac.requadros(ec, fc, $b).forEach(function (hc) {
var ic = hc.face + "|" + hc.regiao + (hc.neutro ? "|n" : ""); (gc[ic] = gc[ic] || { q: hc, pos: [], idx: [], uv: [] });
var jc = gc[ic], kc = jc.pos.length / 3, lc = hc.quad;
lc.forEach(function (rc) { jc.pos.push(rc[0], rc[1], rc[2]); });
var mc = lc[0], nc = lc[1], oc = lc[3], pc = Math.sqrt(Math.pow(nc[0] - mc[0], 2) + Math.pow(nc[1] - mc[1], 2) + Math.pow(nc[2] - mc[2], 2)), qc = Math.sqrt(Math.pow(oc[0] - mc[0], 2) + Math.pow(oc[1] - mc[1], 2) + Math.pow(oc[2] - mc[2], 2));
jc.uv.push(0, 0, pc, 0, pc, qc, 0, qc); jc.idx.push(kc, kc + 1, kc + 2, kc, kc + 2, kc + 3);
});
Object.keys(gc).forEach(function (hc) {
var ic = gc[hc], jc = Ob(ic.q.material, ic.q.cor, true);
var kc = new r.BufferGeometry(); kc.setAttribute("position", new r.Float32BufferAttribute(ic.pos, 3)); kc.setAttribute("uv", new r.Float32BufferAttribute(ic.uv, 2)); kc.setIndex(ic.idx); kc.computeVertexNormals(); kc.computeBoundingSphere();
var lc = new r.Mesh(kc, jc); lc.renderOrder = 2; lc.userData = { p4Pintura: ec.id, face: ic.q.face, regiao: ic.q.regiao, requadro: true, matNome: ic.q.material, neutro: !!ic.q.neutro }; lc.raycast = function () {};
V.add(lc);
if (q.acabRegistrar) q.acabRegistrar(lc);
});
});
cc.forEach(function (ec) {
ac.regioes(ec, null, $b).forEach(function (fc) {
var gc = Ob(fc.material, fc.cor, true), hc = [], ic = [], jc = [];
ac.quadsPlatibanda(ec, fc.face).forEach(function (mc) {
var nc = hc.length / 3, oc = Math.sqrt(Math.pow(mc[1][0] - mc[0][0], 2) + Math.pow(mc[1][2] - mc[0][2], 2)), pc = mc[3][1] - mc[0][1];
mc.forEach(function (qc) { hc.push(qc[0], qc[1], qc[2]); }); jc.push(0, 0, oc, 0, oc, pc, 0, pc);
ic.push(nc, nc + 1, nc + 2, nc, nc + 2, nc + 3);
});
if (!ic.length) return;
var kc = new r.BufferGeometry(); kc.setAttribute("position", new r.Float32BufferAttribute(hc, 3)); kc.setAttribute("uv", new r.Float32BufferAttribute(jc, 2)); kc.setIndex(ic); kc.computeVertexNormals(); kc.computeBoundingSphere();
var lc = new r.Mesh(kc, gc); lc.renderOrder = 2; lc.userData = { p4Pintura: ec.id, face: fc.face, regiao: 0 }; lc.raycast = function () {};
V.add(lc);
if (q.acabRegistrar) q.acabRegistrar(lc);
});
});
}
function Rb($b) {
var ac = b().opCota(E(u.pts[0]), E(u.pts[1]), $b, H("e"));
if (cb(ac, "Cota de " + d(b().distAng(u.pts[0], u.pts[1]).dist) + " m gravada")) { fa(S); $a(); }
}
function Sb($b) {
var ac = J(), bc = null;
if ((u.passo === "destino") && u.pts[0]) bc = { tipo: "mover", dx: $b.x - u.pts[0].x, dz: $b.z - u.pts[0].z };
else if (u.passo === "eixo2" && u.pts[0] && (Math.abs($b.x - u.pts[0].x) + Math.abs($b.z - u.pts[0].z)) > 1e-6) bc = { tipo: "espelhar", ax: u.pts[0].x, az: u.pts[0].z, bx: $b.x, bz: $b.z, v: 2 };
else if (u.passo === "final" && u.pts[1]) bc = { tipo: "girar", cx: u.pts[0].x, cz: u.pts[0].z, graus: Ea(u.pts[0], u.pts[1], $b) };
var cc = [];
if (u.pts[0] && u.passo !== "pos") cc.push([u.pts[0], $b]);
if (u.passo === "pos" && u.pts[1]) { var dc = b().desenhoCota({ a: u.pts[0], b: u.pts[1], off: b().offsetCota(u.pts[0], u.pts[1], $b) }); if (dc) cc.push([dc.l1, dc.l2], dc.e1, dc.e2); }
if (u.passo === "final" && u.pts[1]) cc.push([u.pts[0], u.pts[1]]);
var ec = ga(cc, Y, t.base + 0.02); if (ec) S.add(ec);
var fc = ka();
if (!bc || ac === "cota" || (!u.sel.length && !fc.length)) return;
var gc = ac === "matriz" ? b().passosMatriz({ tipo: "linear", n: u.mat.n, dx: bc.dx, dz: bc.dz }) : [bc], hc = [], ic = I();
var jc = b().geometria(ic, {}).els.filter(function (lc) { return u.sel.indexOf(lc.id) >= 0; });
gc.forEach(function (lc) { jc.forEach(function (mc) { mc.segs.forEach(function (nc) { if (nc.k !== "eixo") hc.push([b().ponto(nc.a, lc), b().ponto(nc.b, lc)]); }); }); });
gc.forEach(function (lc) { b().segmentosInst(ic, fc, lc).forEach(function (mc) { hc.push(mc); }); });
var kc = ga(hc, _, t.base + 0.03); if (kc) S.add(kc);
if (ac === "mover" && bc.tipo === "mover" && u.sel.length) oa(ic, { op: "transformar", ids: u.sel.slice(), T: bc, copia: false }, null, u.sel);
}
function Tb($b) {
if (!t.p1) return;
var ac = { x: t.p1.x, z: t.p1.z }, bc;
if (t.sub === "laje" || t.sub === "cobertura") bc = [[ac, { x: $b.x, z: ac.z }], [{ x: $b.x, z: ac.z }, $b], [$b, { x: ac.x, z: $b.z }], [{ x: ac.x, z: $b.z }, ac]];
else bc = [[ac, $b]];
var cc = ga(bc, Y, t.base + 0.02); if (cc) S.add(cc);
if (t.sub === "parede" && q.paredePrevia) q.paredePrevia(t.p1, $b);
if (t.sub === "inst" && q.tuboPrevia) q.tuboPrevia(t.p1, $b);
}
function Ub($b) {
fa(T);
if (!c()) return;
($b.cotas || []).forEach(function (ac) {
var bc = b().desenhoCota(ac); if (!bc) return;
var cc = (+ac.a.y || 0) + 0.02, dc = 0.12, ec = [];
var fc = (bc.l2.x - bc.l1.x) / bc.valor, gc = (bc.l2.z - bc.l1.z) / bc.valor;
[bc.l1, bc.l2].forEach(function (jc) { ec.push([{ x: jc.x - (fc + bc.nx) * dc / 2, z: jc.z - (gc + bc.nz) * dc / 2 }, { x: jc.x + (fc + bc.nx) * dc / 2, z: jc.z + (gc + bc.nz) * dc / 2 }]); });
var hc = ga([[bc.l1, bc.l2], bc.e1, bc.e2].concat(ec), $, cc); if (hc) { hc.userData.cotaId = ac.id; T.add(hc); }
var ic = q.rotulo(d(bc.valor) + " m", "#1f6fb2");
ic.position.set(bc.meio.x + bc.nx * 0.18, cc, bc.meio.z + bc.nz * 0.18); ic.userData.cotaId = ac.id;
T.add(ic); q.reescalar(ic);
});
}
function Vb() {
var $b = u.ult, ac = u.ultE;
if (!B() || !t.sub || /^(cota|inst|telhado)/.test(t.sub) || !$b || !$b.lista || $b.lista.length < 2 || !ac) return false;
try { var bc = document.elementFromPoint(ac.clientX, ac.clientY); if (!bc || !C().contains(bc)) return false; } catch (cc) { return false; }
b().escolherCiclo(u.ciclo, $b.lista, { x: ac.clientX, y: ac.clientY }, true);
_b.mover(ac);
return true;
}
function Wb($b) { return $b && (/^(INPUT|TEXTAREA|SELECT)$/.test($b.tagName || "") || $b.isContentEditable) && !L.contains($b); }
document.addEventListener("keydown", function ($b) {
if (!B()) return;
var ac = $b.target || {};
if (Wb(ac) || L.contains(ac)) return;
if ($b.key === "F3") { if (a.BimBarraSnaps && a.BimBarraSnaps.atendeTeclas && a.BimBarraSnaps.atendeTeclas()) return; $b.preventDefault(); $b.stopPropagation(); Ia(); return; }
if ($b.key === "Tab" && !$b.ctrlKey && !$b.metaKey && !$b.altKey && !$b.shiftKey && Vb()) { $b.preventDefault(); $b.stopPropagation(); return; }
if ($b.key === "Escape") {
u.tecla = "";
if (u.arrasto) { u.arrasto = null; Ua(); $b.stopPropagation(); return; }
if (Pa && Pa.arrastando()) { $b.preventDefault(); $b.stopPropagation(); Pa.cancelar(); return; }
if (J() && u.pts.length) { $b.preventDefault(); $b.stopPropagation(); ab(); F("Passo cancelado. Esc de novo sai da ferramenta."); return; }
if (t.sub && !t.p1) {
$b.preventDefault(); $b.stopPropagation(); q.desarmar();
try { if (a.BimRibbon) a.BimRibbon.desligarTodas(); if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita(); } catch (ic) {}
F("Ferramenta encerrada. Esc de novo " + (u.sel.length ? "limpa a seleção." : "fecha o editor.")); return;
}
if (!t.sub && u.sel.length) { $b.preventDefault(); $b.stopPropagation(); Na([]); return; }
return;
}
if ($b.key === "Enter") {
var bc = J();
if (bc && u.passo === "sel" && (u.sel.length || ka().length)) { $b.preventDefault(); $b.stopPropagation(); bb(); return; }
if (bc === "cota" && u.passo === "pos") { $b.preventDefault(); $b.stopPropagation(); Rb(0.5); return; }
if (ra() && (Q.value || R.value)) { $b.preventDefault(); $b.stopPropagation(); Fa(); return; }
return;
}
if (($b.key === "Delete" || $b.key === "Del") && !t.sub && u.sel.length) {
$b.preventDefault(); $b.stopPropagation();
var cc = I(), dc = u.sel.filter(function (ic) { return b().fixado(cc, ic); }), ec = u.sel.filter(function (ic) { return dc.indexOf(ic) < 0; });
try { if (a.BimSelInst && a.BimSelInst.interceptarApagar && a.BimSelInst.interceptarApagar(u.sel.slice())) return; } catch (ic) {}
var fc = ec.map(function (ic) { return { op: "apagar", id: ic }; });
try { var gc = a.EleAparelhos && a.EleAparelhos.aoApagar && a.BIM ? a.EleAparelhos.aoApagar(a.BIM.editarOps(), fc, function (ic, jc, kc) { return a.BIM.familiaAvaliar(ic, jc, kc); }, (a.BIM.editarEstado && a.BIM.editarEstado() || {}).estado) : null; if (gc && a.confirm(gc.texto)) gc.ops.forEach(function (ic) { fc.push(ic); }); } catch (ic) {}
if (fc.length === 1) q.op(fc[0]);
else if (fc.length) q.op({ op: "lote", id: "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), origem: "modificar", pedido: "Apagar " + fc.length + " elementos", ops: fc });
F(ec.length + " elemento(s) apagado(s)" + (ec.length > 1 ? " (Ctrl+Z desfaz de uma vez)." : " (Ctrl+Z desfaz).") + (dc.length ? " " + dc.length + " fixado(s) ficou(aram): use Desafixar antes." : "")); if (dc.length) Xa(dc, null); return;
}
if ($b.ctrlKey || $b.metaKey || $b.altKey) return;
if (ra() && /^[0-9.,-]$/.test($b.key)) {
$b.preventDefault(); $b.stopPropagation();
var hc = Aa() === "ang" ? R : Q;
if (L.style.display === "none" && u.ultP) Ca(null, ra(), u.ultP);
L.style.display = "flex"; hc.focus(); hc.value += $b.key; return;
}
Yb($b);
}, true);
function Xb($b) {
try {
var ac = a.BimRibbon, bc = b().FITA, cc = null;
if (!ac || !ac.disponibilidade) return "";
if (bc) Object.keys(bc).forEach(function (ec) { (bc[ec] || []).forEach(function (fc) { if (!cc && fc && fc.sub === $b) cc = fc.id; }); });
if (!cc) cc = $b;
if (!ac.comando(cc)) return "";
var dc = ac.disponibilidade(cc);
return dc.ok || dc.emBreve ? "" : dc.motivo;
} catch (ec) { return ""; }
}
function Yb($b) {
if (!/^[a-zA-Z]$/.test($b.key) || $b.repeat) return;
var ac = Date.now(), bc = $b.key.toUpperCase();
var cc = null; try { var dc = a.BimInstTipos; cc = dc && dc.atalhos ? dc.atalhos() : null; } catch (jc) { cc = null; }
var ec = p.parTecla(u.tecla, ac - u.teclaT, bc, cc);
u.tecla = (ac - u.teclaT < 1200 ? u.tecla : "") + bc; u.teclaT = ac;
if (ec.doOutro && !b().ATALHOS[ec.par] && !(b().ATALHOS_CMD && b().ATALHOS_CMD[ec.par])) { u.tecla = ec.buffer; return; }
var fc = b().ATALHOS[u.tecla.slice(-2)];
if (fc) {
$b.preventDefault(); $b.stopPropagation(); u.tecla = "";
var gc = Xb(fc);
if (gc) { var hc = a.BimShell; if (hc && hc.status) hc.status(gc); try { if (a.UI && UI.toast) UI.toast(gc, "aviso"); } catch (jc) {} return; }
if (t.sub !== fc) q.armar(fc); return;
}
var ic = b().ATALHOS_CMD && b().ATALHOS_CMD[u.tecla.slice(-2)];
if (ic && a.BimShell && a.BimShell.executar) { $b.preventDefault(); $b.stopPropagation(); u.tecla = ""; a.BimShell.executar(ic); return; }
}
function Zb() { var $b = C(), ac = $b && $b.closest ? ($b.closest(".bim-revit") || $b) : $b; return !!(ac && ac.isConnected && ac.getClientRects().length); }
document.addEventListener("keydown", function ($b) {
if (B() || !c() || s.alive === false) return;
if ($b.ctrlKey || $b.metaKey || $b.altKey) return;
if (!/^[a-zA-Z]$/.test($b.key)) { if ($b.key === "Escape") u.tecla = ""; return; }
var ac = $b.target || {};
if (Wb(ac) || L.contains(ac)) return;
if ((s.fly && s.fly.on) || (s.xr && s.xr.on)) return;
try { if (document.getElementById("modal-bg")) return; } catch (bc) {}
try { if ([].slice.call(document.querySelectorAll('[aria-modal="true"], .rv-tlist, #hid-tracar')).some(function (bc) { return bc.getClientRects().length > 0 && (window.getComputedStyle(bc).visibility !== "hidden"); })) return; } catch (bc) {}
if (!Zb()) return;
Yb($b);
}, true);
if (G() && G().aoMudar) G().aoMudar(function ($b, ac) {
try {
if (!B() || !u.ultE || !t.sub || !ra()) return;
_b.mover({ clientX: u.ultE.clientX, clientY: u.ultE.clientY, pointerType: u.ultE.pointerType, shiftKey: !!ac.shift, ctrlKey: !!ac.ctrl, metaKey: false });
} catch (bc) {}
});
var _b = {
ativo: B,
mover: function ($b) {
if (!B()) return false;
P();
var ac = a.BimInstColocar && a.BimInstColocar.tela;
if (ac && ac.engatado && ac.engatado()) {
q.marcaEsconder(); fa(S); Da(); ea.style.display = "none";
u.ult = null; u.ultE = { clientX: $b.clientX, clientY: $b.clientY, shiftKey: !!$b.shiftKey, pointerType: $b.pointerType };
return true;
}
if (!t.sub) { if (!u.cotasTmp.length) q.marcaEsconder(); return true; }
if (t.sub === "apagar" || t.sub === "anotar") return false;
if (t.sub === "familia") {
var bc = q.ghost($b);
if (bc) {
var cc = bc.vao, dc = a.BimPlantaModelar, ec = cc && dc && dc.vaoTexto ? dc.vaoTexto(cc) : "";
q.marcaEsconder(); fa(S); Da();
u.ult = null; u.ultE = { clientX: $b.clientX, clientY: $b.clientY, shiftKey: !!$b.shiftKey, pointerType: $b.pointerType };
if (ec) yb(ec, $b.clientX, $b.clientY, !cc.c.ok); else ea.style.display = "none";
return true;
}
}
var fc = q.raycast($b.clientX, $b.clientY);
if (sb() && (t.sub === "pintar" || t.sub === "remover-pintura")) {
q.marcaEsconder(); if ($b.buttons && $b.pointerType !== "touch") { xb(); return true; }
if (t.sub === "pintar" && u.p4.pintura) { Hb(Db(null, null, u.p4.pintura), u.p4.pintura, $b.clientX, $b.clientY); return true; }
if (t.sub === "remover-pintura") { var gc = Db(null, null, ""); if (gc && !gc.erro && gc.cod) { Hb(gc, "", $b.clientX, $b.clientY); return true; } }
if (t.sub === "pintar") { zb(ub(null, null, { comodo: !!u.p4.rev }), vb(), wb(), $b.clientX, $b.clientY); return true; }
var hc = ub(null, null, { comodo: true }); if (hc.tipo === "ambiente" && !sb().dados(hc)) hc = ub(null, null, {});
if (sb().dados(hc)) zb(hc, {}, null, $b.clientX, $b.clientY, true); else xb();
return true;
}
if (J() === "alinhar" && Qa() && Qa().hover($b, fc)) { q.marcaEsconder(); fa(S); return true; }
var ic = sa($b, fc); if (!ic) return true;
u.ult = ic; u.ultE = { clientX: $b.clientX, clientY: $b.clientY, shiftKey: !!$b.shiftKey, pointerType: $b.pointerType };
za(ic);
xa(ic);
var jc = ra(), kc = ic.p;
if (!J() && t.p1 && (t.sub === "parede" || t.sub === "viga" || t.sub === "inst")) { var lc = q.ajustar(E(ic.p), $b); kc = { x: lc.x, z: lc.z }; }
if (!J() && t.sub === "inst" && !t.p1 && a.BimInstUI && a.BimInstUI.alinharPonto) {
var mc = a.BimInstUI.alinharPonto(null, { x: kc.x, y: t.base, z: kc.z }, $b, { desenhar: true });
if (mc) { kc = mc.p; za({ p: kc, tipo: null }); }
}
if (J()) { if (u.passo !== "sel") Sb(ic.p); }
else if (t.p1) Tb(kc);
if (jc && u.passo !== "pos") Ca($b, jc, kc);
else if (!L.contains(document.activeElement)) L.style.display = "none";
return true;
},
repetir: function () { if (!B() || !t.sub || !u.ultE) return false; return _b.mover({ clientX: u.ultE.clientX, clientY: u.ultE.clientY, pointerType: u.ultE.pointerType, shiftKey: u.ultE.shiftKey }); },
clique: function ($b, ac) {
if (!B()) return null;
var bc = J();
if (bc && a.HidCantoUI && a.HidCantoUI.engajado()) { F("Clique em cima do outro tubo. Esc cancela."); return true; }
if (!bc) {
if (!t.sub || t.sub === "apagar" || t.sub === "anotar") return null;
var cc = sa($b, ac); if (!cc) return null;
var dc = ya(cc.p); if (dc === true) return true;
Da(); fa(S);
q.cotaSnap(!dc && cc.sn && cc.sn.ky === "topo" ? cc.y : null);
return E(dc || cc.p);
}
if (u.passo === "sel") {
var ec = Oa();
if (ec == null) { F("Só elemento CRIADO no OrçaPRO se transforma (o IFC importado não muda)."); return true; }
var fc = u.sel.indexOf(ec) >= 0;
Na($b.ctrlKey || $b.metaKey || $b.shiftKey ? (fc ? u.sel.filter(function (ic) { return ic !== ec; }) : u.sel.concat([ec])) : [ec]);
if (!($b.ctrlKey || $b.metaKey || $b.shiftKey)) bb();
else F(m[bc] + ": " + u.sel.length + " selecionado(s). Enter segue.");
return true;
}
if (k[u.passo]) return Nb($b, ac);
var gc = sa($b, ac); if (!gc) { F("Não achei o ponto no plano de trabalho."); return true; }
gb(bc, !!($b && ($b.ctrlKey || $b.metaKey) && $b.altKey));
var hc = ya(gc.p); if (hc === true) return true;
fa(S); Da();
hb(hc || gc.p);
return true;
},
cliquePlanta: function ($b, ac, bc) {
if (!B()) return false;
var cc = J(); if (!cc) return false;
if (a.HidCantoUI && a.HidCantoUI.engajado()) { F("Clique em cima do outro tubo. Esc cancela."); return true; }
bc = bc || {};
if (u.passo === "sel") {
if (ac == null || !Ma(ac)) { F("Só elemento CRIADO no OrçaPRO se transforma (o IFC importado não muda)."); return true; }
var dc = u.sel.indexOf(ac) >= 0, ec = !!(bc.ctrl || bc.shift);
Na(ec ? (dc ? u.sel.filter(function (fc) { return fc !== ac; }) : u.sel.concat([ac])) : [ac]);
if (!ec) bb(); else F(m[cc] + ": " + u.sel.length + " selecionado(s). Enter segue.");
return true;
}
if (u.passo === "linhaRef" || u.passo === "linhaAlvo") return nb(bc.raw && isFinite(bc.raw.x) ? bc.raw : $b, bc.tol);
if (j[u.passo]) {
if (ac == null || !Ma(ac)) { F(l[u.passo]); return true; }
return pb(u.passo, ac, bc.raw && isFinite(bc.raw.x) ? bc.raw : $b);
}
if (k[u.passo]) { F(m[cc] + ": esta etapa pega a face/linha da peça na vista 3D."); return true; }
gb(cc, !!(bc.ctrl && bc.alt));
fa(S); Da(); hb($b);
return true;
},
basePlanta: function () { return B() ? ra() : null; },
selecionar: function ($b, ac) {
if (!B()) return;
var bc = ac ? Oa() : null;
if (bc == null) { if (u.sel.length) Na([]); return; }
var cc = u.sel.indexOf(bc) >= 0;
Na($b && ($b.ctrlKey || $b.metaKey || $b.shiftKey) ? (cc ? u.sel.filter(function (dc) { return dc !== bc; }) : u.sel.concat([bc])) : [bc]);
if (u.sel.length === 1 && u.cotasTmp.length) F("Clique numa cota para mudar a distância; arraste as alças para esticar. Delete apaga; CO copia, MV move, RO gira, MM espelha.");
},
arrastoIniciar: function ($b, ac) {
if (!B() || J() || !u.sel.length || !a.BimSelecao) return false;
var bc = I(), cc = !!(ac && ac.copia);
if (!cc && u.sel.some(function (kc) { return b().fixado(bc, kc); })) { F("Elemento fixado: use Desafixar antes (a peça fixada não anda)."); Xa(u.sel, $b, bc); return false; }
var dc = q.planoPonto($b.clientX, $b.clientY); if (!dc) return false;
var ec = b().geometria(bc, { avaliar: q.avaliar }), fc = {}; u.sel.forEach(function (kc) { fc[kc] = 1; });
var gc = { els: ec.els.filter(function (kc) { return fc[kc.id]; }), segs: ec.segs.filter(function (kc) { return fc[kc.id]; }), pontos: ec.pontos.filter(function (kc) { return fc[kc.id]; }) };
var hc = { x: dc.x, z: dc.z }, ic = b().snap(hc, gc, { tol: qa($b), tipos: { fim: true, meio: true, centro: true, intersecao: true } });
var jc = ic ? { x: ic.p.x, z: ic.p.z } : hc;
u.mov = { base: jc, dest: jc, geoSel: gc, geo: b().geometria(bc, { excluir: u.sel.slice(), avaliar: q.avaliar }), st: bc, copia: cc };
if (ia() && !cc) ia().preparar(bc);
if (a.BimEixo && a.BIM && a.BIM.telaDe && $b.clientX != null) { u.mov.p0px = { x: $b.clientX, y: $b.clientY }; u.mov.eixo = null; u.mov.shiftAnt = false; u.mov.dy = 0; u.mov.vet = a.BimEixo.vetores(function (kc, lc, mc) { return a.BIM.telaDe(kc, lc, mc); }, { x: jc.x, y: t.base, z: jc.z }); }
O.style.display = "none";
return true;
},
arrastoMover: function ($b) {
var ac = u.mov; if (!ac) return false;
var bc = q.planoPonto($b.clientX, $b.clientY); if (!bc) return true;
var cc = a.BimBarraOpcoes && a.BimBarraOpcoes.cfg ? a.BimBarraOpcoes.cfg("mover") : null;
var dc = ac.p0px && ac.vet ? a.BimEixo : null, ec = 0, fc = { x: ac.base.x, y: t.base, z: ac.base.z };
if (dc) {
var gc = { x: $b.clientX - ac.p0px.x, y: $b.clientY - ac.p0px.y }, hc = !!$b.shiftKey;
if (hc && !ac.shiftAnt && ac.eixo) ac.eixo = dc.proximo(ac.eixo);
ac.shiftAnt = hc;
if (!ac.eixo) ac.eixo = dc.escolher(gc, ac.vet);
if (!ac.eixo) { ac.dest = ac.base; ac.dy = 0; dc.esconderGuia(); return true; }
ec = dc.distancia(gc, ac.vet[ac.eixo]);
if (ac.eixo === "y") {
ac.dest = ac.base; ac.dy = Math.round(ec * 10000) / 10000;
dc.mostrarGuia("y", fc, { x: fc.x, y: fc.y + ac.dy, z: fc.z }, ac.dy);
try { if (a.BimShell && a.BimShell.status) a.BimShell.status((ac.copia ? "Copiar na vertical não existe: solte e use Ctrl+Z, ou troque o eixo com Shift." : (ac.dy >= 0 ? "Subindo " : "Descendo ") + d(Math.abs(ac.dy)) + " m (eixo Y; Shift troca o eixo; Esc cancela).")); } catch (pc) {}
return true;
}
ac.dy = 0;
bc = { x: ac.base.x + (ac.eixo === "x" ? ec : 0), z: ac.base.z + (ac.eixo === "z" ? ec : 0) };
}
var ic = a.BimSelecao.pontoArrasto(ac.base, { x: bc.x, z: bc.z }, ac.geo, qa($b), cc, dc ? false : !!$b.shiftKey);
if (dc) { ic = { p: { x: ac.base.x + (ac.eixo === "x" ? ic.p.x - ac.base.x : 0), z: ac.base.z + (ac.eixo === "z" ? ic.p.z - ac.base.z : 0) }, sn: ic.sn }; dc.mostrarGuia(ac.eixo, fc, { x: ic.p.x, y: fc.y, z: ic.p.z }, ac.eixo === "x" ? ic.p.x - ac.base.x : ic.p.z - ac.base.z); }
ac.dest = ic.p;
za({ p: ic.p, sn: ic.sn, malha: false });
var jc = { tipo: "mover", dx: ic.p.x - ac.base.x, dz: ic.p.z - ac.base.z }, kc = [];
ac.geoSel.segs.forEach(function (pc) { if (pc.k !== "eixo") kc.push([b().ponto(pc.a, jc), b().ponto(pc.b, jc)]); });
var lc = ga(kc, _, t.base + 0.03); if (lc) S.add(lc);
var mc = ga([[ac.base, ic.p]], Y, t.base + 0.02); if (mc) S.add(mc);
var nc = (!ac.copia && Math.abs(jc.dx) + Math.abs(jc.dz) > 1e-4) ? oa(ac.st, { op: "transformar", ids: u.sel.slice(), T: jc, copia: false }, $b, u.sel) : null;
if (ac.copia) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status("Copiando " + d(Math.sqrt(jc.dx * jc.dx + jc.dz * jc.dz)) + " m (a original fica; Esc cancela)."); } catch (pc) {} }
else if (ia()) { var oc = ia().textoPrevia(nc, $b); try { if (oc && a.BimShell && a.BimShell.status) a.BimShell.status("Movendo " + d(Math.sqrt(jc.dx * jc.dx + jc.dz * jc.dz)) + " m · " + oc + " (Esc cancela)."); } catch (pc) {} }
Ca($b, ac.base, ic.p);
try { if (a.BimVaoArr && a.BimVaoArr.arrasteParede) a.BimVaoArr.arrasteParede(u.sel.length === 1 ? u.sel[0] : null, jc.dx, jc.dz); } catch (pc) {}
return true;
},
arrastoSoltar: function ($b, ac) {
var bc = u.mov; u.mov = null;
if (bc && ac && ac.copia && !bc.copia) { bc.copia = true; bc.dy = 0; if (ia()) ia().soltar(); }
try { if (a.BimVaoArr && a.BimVaoArr.arrasteParede) a.BimVaoArr.arrasteParede(null); } catch (fc) {}
O.style.display = ""; fa(S); q.marcaEsconder(); Da();
if (a.BimEixo) a.BimEixo.esconderGuia();
if (!bc) return null;
if (bc.dy && Math.abs(bc.dy) >= 1e-4 && !bc.copia) {
if (ia()) ia().soltar();
var cc = !!(a.BIM && a.BIM.editarLote && a.BIM.editarLote({ op: "lote", id: "arry" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "arrastar-y", pedido: "Subir/descer arrastando", ops: [{ op: "elevar", ids: u.sel.slice(), dy: bc.dy }] }));
F(cc ? (bc.dy > 0 ? "Subiu " : "Desceu ") + d(Math.abs(bc.dy)) + " m (Ctrl+Z desfaz)." : "Não deu para subir/descer.");
Ua(); return { ok: cc };
}
var dc = Math.round((bc.dest.x - bc.base.x) * 10000) / 10000, ec = Math.round((bc.dest.z - bc.base.z) * 10000) / 10000;
if (Math.abs(dc) + Math.abs(ec) < 1e-4) { if (ia()) ia().soltar(); Ua(); return null; }
if (bc.copia) return _b.api.copiarDesloc(dc, ec, $b);
return _b.api.mover(dc, ec, $b);
},
alinhar3dCancelar: function () { return !!(Pa && Pa.arrastando() && Pa.cancelar()); },
arrastoCancelar: function () { if (!u.mov) return false; u.mov = null; if (a.BimEixo) a.BimEixo.esconderGuia(); try { if (a.BimVaoArr && a.BimVaoArr.arrasteParede) a.BimVaoArr.arrasteParede(null); } catch ($b) {} if (ia()) ia().soltar(); O.style.display = ""; fa(S); q.marcaEsconder(); Da(); Ua(); return true; },
aposRebuild: function ($b) {
u.geo = null; u.ciclo = {}; xb(); da.st = null; da.ctx = null;
var ac = u.sel.length;
u.sel = u.sel.filter(function (bc) { return !!b().tipoNoEstado($b, bc); });
Ja(); Ub($b); Sa(); Ga();
try { Qb($b); } catch (bc) {}
try { Pb($b); } catch (bc) {}
Kb();
if (u.sel.length !== ac) { try { if (a.BimSelecao && a.BimSelecao.mudou) a.BimSelecao.mudou(); } catch (bc) {} }
},
aoSub: function ($b) {
u.pts = []; u.ciclo = {}; u.ult = null; Da(); fa(S); xb(); Kb();
wa(); u.m2p = null;
if (!B()) {
u.sel = []; Ja(); u.passo = null;
M.style.display = "none"; N.style.display = "none"; O.innerHTML = ""; u.cotasTmp = []; u.alcas = []; return;
}
if (h[$b]) $a(); else { u.passo = null; Ga(); }
if (($b === "fixar" || $b === "desafixar") && u.sel.length) {
var ac = b().opFixar(I(), u.sel, $b === "fixar");
if (ac.op) { q.op(ac.op); F(($b === "fixar" ? "Fixada(s): " : "Desafixada(s): ") + ac.op.ids.length + " (Ctrl+Z desfaz)."); } else F(ac.erro);
}
Sa();
},
api: {
m2p: function ($b) { if (!B() || !t.sub) { u.m2p = null; return false; } u.m2p = $b === false ? null : { pts: [] }; if (u.m2p) F("Meio entre 2 pontos: clique o 1º ponto."); return !!u.m2p; },
adquiridos: function () { return { pontos: u.adq.map(function ($b) { return { x: $b.x, z: $b.z }; }), paralelos: u.par.map(function ($b) { return { a: $b.a, b: $b.b, id: $b.id }; }), m2p: u.m2p ? u.m2p.pts.length : null }; },
limparAdquiridos: function () { wa(); return true; },
painelSnaps: function ($b) {
var ac = a.BimBarraSnaps;
if (ac && ac.garantir && ac.garantir()) { N.style.display = "none"; return ac.abrirMenu("snap", $b == null ? undefined : !!$b); }
P();
var bc = $b == null ? N.style.display !== "block" : !!$b;
if (bc) Ha();
N.style.display = bc ? "block" : "none";
return bc;
},
snaps: function ($b) {
x();
if ($b) {
if ($b.on != null) u.snapOn = !!$b.on;
if ($b.tipos) Object.keys($b.tipos).forEach(function (ac) { if (ac in u.tipos) u.tipos[ac] = !!$b.tipos[ac]; });
if ($b.grade != null && +$b.grade >= 0) u.grade = +$b.grade;
z();
}
return { on: u.snapOn, tipos: JSON.parse(JSON.stringify(u.tipos)), grade: u.grade };
},
alternarSnaps: Ia,
cliquePlanta: function ($b, ac, bc) { return _b.cliquePlanta($b, ac, bc); },
basePlanta: function () { return _b.basePlanta(); },
repetir: function () { return _b.repetir(); },
ferramenta: function () { return B() ? J() : null; },
corteAlinhar: function () {
if (!B() || J() !== "alinhar") return null;
var $b = u.p4.ref;
return { passo: u.passo, ref: $b && $b.corte ? { id: $b.id, tipo: $b.tipo, face: $b.face, y: $b.y, rotulo: $b.rotulo, vista: $b.vista } : null, outraRef: !!($b && !$b.corte) };
},
corteRef: function ($b) { return Ra($b); },
alinhar3d: function () { return Qa() ? Qa().estado() : null; },
corteFeito: function ($b) { if (!B()) return false; $a(); if ($b) F($b); return true; },
selecionar: function ($b) { Na($b || []); if (J()) $a(); return u.sel.slice(); },
selecao: function () { return u.sel.slice(); },
mover: function ($b, ac, bc) {
var cc = b().opTransformarInst(I(), u.sel, { tipo: "mover", dx: Math.round($b * 10000) / 10000, dz: Math.round(ac * 10000) / 10000 }, false, H, la());
if (!cc || cc.erro) { if (ia()) ia().soltar(); F((cc && cc.erro) || "Não deu para mover."); return { ok: false, erro: cc && cc.erro }; }
var dc = ma(cc, "Movido " + d(Math.sqrt($b * $b + ac * ac)) + " m", bc);
return { ok: true, acompanharam: dc ? dc.acompanharam.slice() : [], avisos: dc ? dc.avisos.slice() : [] };
},
copiarDesloc: function ($b, ac, bc) {
var cc = b().opTransformarInst(I(), u.sel, { tipo: "mover", dx: Math.round($b * 10000) / 10000, dz: Math.round(ac * 10000) / 10000 }, true, H, la());
if (!cc || cc.erro) { F((cc && cc.erro) || "Não deu para copiar."); return { ok: false, erro: cc && cc.erro }; }
var dc = cc.principal !== undefined ? cc.principal : cc.op, ec = []; Object.keys((dc && dc.novos) || {}).forEach(function (fc) { ec.push(dc.novos[fc]); });
if (!cb(cc, "Copiado " + d(Math.sqrt($b * $b + ac * ac)) + " m")) return { ok: false };
Na(ec);
return { ok: true, copia: true, novos: ec };
},
alcaFlutuante: function ($b, ac, bc) { return Za($b, ac, bc); },
esticar: function ($b, ac, bc, cc) {
if (!bc || !isFinite(bc.x) || !isFinite(bc.z) || !Ma($b)) return { ok: false };
if (b().fixado(I(), $b)) { F("Elemento fixado: use Desafixar antes."); Xa([$b], cc); return { ok: false }; }
var dc = na($b, ac, bc, cc);
var ec = { op: "esticar", id: $b, ponta: ac, x: Math.round(dc.x * 10000) / 10000, z: Math.round(dc.z * 10000) / 10000 };
var fc = typeof ac === "string" ? ja(ec, "Esticado" + dc.nota, cc) : (q.op(ec), F("Esticado (Ctrl+Z desfaz)."), null);
return { ok: true, acompanharam: fc ? fc.acompanharam.slice() : [], avisos: fc ? fc.avisos.slice() : [] };
},
previaVinculos: function ($b) { var ac = ia(); if (!ac) return null; var bc = ac.previa(I(), $b, null); return bc ? { acompanharam: bc.acompanharam.slice(), avisos: bc.avisos.slice(), resumo: bc.resumo } : null; },
estado: function () {
return { passo: u.passo, ferramenta: J(), pts: u.pts.slice(), sel: u.sel.slice(), ultimo: u.ult ? { p: u.ult.p, tipo: u.ult.sn ? u.ult.sn.tipo : null, y: u.ult.y != null ? u.ult.y : null, tabN: u.ult.tabN || 0, tabIdx: u.ult.tabIdx || 0 } : null,
mov: u.mov ? { base: { x: u.mov.base.x, z: u.mov.base.z }, dest: { x: u.mov.dest.x, z: u.mov.dest.z } } : null,
cotasTemporarias: u.cotasTmp.map(function ($b) { return { k: $b.k, valor: $b.valor, vizinho: $b.vizinho }; }), alcas: (u.alcas || []).map(function ($b) { return { k: $b.k, p: $b.p }; }),
multi: u.multi || 0,
caixa: L.style.display !== "none", cotas3d: T.children.length, contorno: U.children.length, opcoes: { copiaEsp: u.copiaEsp, copiaGir: u.copiaGir, matriz: JSON.parse(JSON.stringify(u.mat)) } };
},
revest: {
host: function () { return C(); },
sobre: function ($b, ac) { var bc = C(), cc = null; try { cc = document.elementFromPoint($b, ac); } catch (dc) { cc = null; } return !!(bc && cc && bc.contains(cc) && !(cc.closest && cc.closest(".rvt-barra"))); },
atual: function () { return { material: u.p4.material, codigo: u.p4.codigo, rev: u.p4.rev || null, pintura: u.p4.pintura || "", de: u.p4.de, ate: u.p4.ate, ferramenta: J() || "", armado: J() === "pintar" }; },
realce: function ($b, ac, bc, cc) { if (bc.pintura) return Hb(Db($b, ac, bc.pintura), bc.pintura, $b, ac); var dc = ub($b, ac, { comodo: true }); return zb(dc, bc, cc, $b, ac); },
realceDe: function ($b, ac) { var bc = sb().alvoDe(I(), $b.id, $b.face, $b.camada, $b.regiao); return bc ? zb(bc, ac || {}, null, null, null, true) : null; },
limpar: function () { xb(); },
soltar: function ($b, ac, bc, cc) { if (q.ligar) q.ligar(); if (bc.pintura) return Jb(Db($b, ac, bc.pintura), bc.pintura); return Mb(ub($b, ac, { comodo: true }), bc, cc); },
parcial: function ($b) {
var ac = $b && sb().alvoDe(I(), $b.id, $b.face, "", 0); if (!ac) return { ok: false, erro: "O cômodo não está mais no modelo." };
var bc = ac.caixa, cc = { op: "ajustarAmbiente", id: ac.id, campos: { acabPiso: bc.acabPiso || null, params: { revPiso: (bc.params && bc.params.revPiso) || null }, partesPiso: bc.partesPiso ? JSON.parse(JSON.stringify(bc.partesPiso)) : null } };
var dc = sb().opParte(ac, $b.antes, $b.codigo, H), ec = Lb(ac, dc, dc.erro ? "" : "Só numa parte: desenhe onde o revestimento fica");
if (ec.ok) { ec.ref.voltar = cc; ec.ref.original = $b; }
return ec;
},
voltarParte: function ($b) { if (!$b || !$b.voltar) return { ok: false }; xb(); q.op($b.voltar); u.ultRevest = $b.original; return { ok: true, ref: $b.original }; },
porEm: function ($b, ac, bc) { var cc = sb().alvoDe(I(), $b.id, $b.face, $b.camada, $b.regiao); return cc ? Mb(cc, ac, bc) : { ok: false, erro: "A peça não está mais no modelo." }; },
alvoEm: function ($b, ac) { var bc = ub($b, ac, { comodo: true }); return bc.erro ? bc : { id: bc.id, tipo: bc.tipo, face: bc.face, camada: bc.camada, regiao: bc.regiao || 0, h: bc.h, u: bc.u, vao: bc.vao != null ? bc.vao : null, dados: sb().dados(bc) }; },
camadaDe: function ($b) { return sb().camadaDe(I(), $b.id, $b.face); },
pecaEm: function ($b, ac) { var bc = Db($b, ac, ""); return bc && !bc.erro ? { peca: true, id: bc.id, parte: bc.parte, cod: bc.cod } : null; },
peca: function ($b) { var ac = Eb($b); return ac && !ac.erro && ac.cod ? { cod: ac.cod, nome: ac.nome, parte: ac.parte, outras: Ab().outras(ac).length, iguais: Ab().iguais(Bb(), ac).length } : null; },
pecaPintar: function ($b, ac) { return Jb(Eb($b), ac); },
pecaToda: function ($b) { var ac = Eb($b); return Ib(ac, ac && Ab().opToda(ac)); },
pecaIguais: function ($b) { var ac = Eb($b); return Ib(ac, ac && Ab().opIguais(Bb(), ac)); },
dados: function ($b) { if ($b && $b.peca) return this.peca($b); var ac = $b && sb().alvoDe(I(), $b.id, $b.face, $b.camada, $b.regiao); return ac ? sb().dados(ac) : null; },
mudar: function ($b, ac, bc) {
var cc = sb().alvoDe(I(), $b.id, $b.face, $b.camada, $b.regiao); if (!cc) return { ok: false, erro: "A peça não está mais no modelo." };
var dc = sb().previa(cc, ac, null, tb(I()), true), ec = sb().refazer(cc, ac, H), fc = sb().dados(cc);
return Lb(cc, ec, (bc || (ac && ac.material) || (fc && fc.material) || "Revestimento") + ": " + (dc && !dc.erro ? sb().etiqueta(dc) : ""));
},
remover: function ($b) { if ($b && $b.peca) return this.pecaPintar($b, ""); var ac = sb().alvoDe(I(), $b.id, $b.face, $b.camada, $b.regiao); return ac ? Lb(ac, sb().remover(ac), "Revestimento removido") : { ok: false }; },
previa: function ($b, ac) { var bc = sb().alvoDe(I(), $b.id, $b.face, $b.camada, $b.regiao); return bc ? sb().previa(bc, ac || {}, null, tb(I()), true) : null; },
naTela: function ($b) {
if ($b && $b.peca) {
var ac = Eb($b), bc = new r.Box3(), cc = null; if (!ac || ac.erro) return null;
Fb(ac).forEach(function (gc) { bc.expandByObject(gc); }); if (bc.isEmpty()) return null;
[0, 1, 2, 3, 4, 5, 6, 7].forEach(function (gc) {
var hc = Ta({ x: gc & 1 ? bc.max.x : bc.min.x, z: gc & 2 ? bc.max.z : bc.min.z }, gc & 4 ? bc.max.y : bc.min.y); if (hc.fora) return;
cc = cc ? { x0: Math.min(cc.x0, hc.x), y0: Math.min(cc.y0, hc.y), x1: Math.max(cc.x1, hc.x), y1: Math.max(cc.y1, hc.y) } : { x0: hc.x, y0: hc.y, x1: hc.x, y1: hc.y };
});
return cc;
}
var dc = $b && sb().alvoDe(I(), $b.id, $b.face, $b.camada, $b.regiao), ec = dc ? sb().previa(dc, {}, null, tb(I()), true) : null, fc = null; if (!ec || ec.erro) return null;
ec.trechos.forEach(function (gc) {
if (gc.arco) return; var hc = new r.Euler(gc.M.rx || 0, gc.M.ry || 0, 0, "YXZ");
gc.poli.forEach(function (ic) {
var jc = new r.Vector3(ic[0], ic[1], 0).applyEuler(hc), kc = Ta({ x: jc.x + gc.M.x, z: jc.z + gc.M.z }, jc.y + gc.M.y); if (kc.fora) return;
fc = fc ? { x0: Math.min(fc.x0, kc.x), y0: Math.min(fc.y0, kc.y), x1: Math.max(fc.x1, kc.x), y1: Math.max(fc.y1, kc.y) } : { x0: kc.x, y0: kc.y, x1: kc.x, y1: kc.y };
});
});
return fc;
},
frente: function ($b) { var ac = $b && sb().alvoDe(I(), $b.id, $b.face, $b.camada, $b.regiao); return ac ? sb().frente(I(), ac, tb(I())) : null; },
formaDe: function ($b, ac) { return sb().formaDe($b, ac); },
foto: function ($b, ac, bc) { return s._revest && s._revest.foto ? s._revest.foto($b, ac, bc) : Promise.resolve(null); },
corteDe: function ($b) {
if (!$b || $b.plano || $b.curva || !s._vista2d) return null;
var ac = $b.M, bc = Math.cos(ac.ry || 0), cc = -Math.sin(ac.ry || 0), dc = Math.sin(ac.ry || 0), ec = Math.cos(ac.ry || 0), fc = 0, gc = 0.7, hc, ic, jc, kc;
[$b.trechos.cheia].concat($b.trechos.abaixo, $b.trechos.acima).forEach(function (pc) { fc = Math.max(fc, pc && pc.rev ? +pc.rev.esp || 0 : 0); }); kc = Math.max(0.3, fc + 0.06);
hc = $b.dx + $b.caixa[0] - gc; ic = $b.dx + $b.caixa[2] + gc;
try { jc = s._vista2d({ tipo: "corte", ax: ac.x + bc * hc + dc * kc, az: ac.z + cc * hc + ec * kc, bx: ac.x + bc * ic + dc * kc, bz: ac.z + cc * ic + ec * kc, semEntorno: true, prof: kc + 0.12, p6Ocultar: function (pc) { return !!(pc && pc.revest); } }); } catch (pc) { jc = null; }
if (!jc || !jc.ok) return null; var lc = $b.caixa[0] - gc, mc = $b.y0, nc = [lc, -($b.caixa[3] + gc), $b.caixa[2] + gc, gc];
function oc(pc) { return Math.max(pc[0], pc[2]) >= nc[0] && Math.min(pc[0], pc[2]) <= nc[2] && Math.max(pc[1], pc[3]) >= nc[1] && Math.min(pc[1], pc[3]) <= nc[3]; }
return { janela: nc, linhas: jc.linhas.map(function (pc) { return [pc[0] + lc, pc[1] + mc, pc[2] + lc, pc[3] + mc]; }).filter(oc),
cortes: jc.cortes.filter(function (pc) { return pc.fechado; }).map(function (pc) { return pc.pts.map(function (qc) { return [qc[0] + lc, qc[1] + mc]; }); }) };
},
ultimo: function () { return u.ultRevest || null; },
ctx: function () { return tb(I()); }
},
p4: function ($b) {
var ac = ["desl", "deslCopia", "juntaModo", "fator", "material", "codigo", "barrado", "rev", "ate", "de", "pintura"];
if ($b) ac.forEach(function (cc) { if ($b[cc] != null || ($b.hasOwnProperty(cc) && (cc === "rev" || cc === "ate" || cc === "de"))) u.p4[cc] = $b[cc]; });
if ($b) da.chave = "";
Ga();
var bc = {}; ac.forEach(function (cc) { bc[cc] = u.p4[cc]; }); bc.passo = u.passo; bc.pinturas3d = V.children.length;
return bc;
},
opcoes: function ($b) { $b = $b || {}; if ($b.copiaEsp != null) u.copiaEsp = !!$b.copiaEsp; if ($b.copiaGir != null) u.copiaGir = !!$b.copiaGir; if ($b.matriz) { if ($b.matriz.tipo) u.mat.tipo = $b.matriz.tipo === "polar" ? "polar" : "linear"; if ($b.matriz.n) u.mat.n = Math.max(2, Math.min(200, Math.round($b.matriz.n))); if ($b.matriz.graus) u.mat.graus = +$b.matriz.graus; } if (J()) $a(); Ga(); return true; }
}
};
return _b;
}
};
a.BimPrecisaoUI = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
