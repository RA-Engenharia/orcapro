/*RA:80fb7ed6b9a8a2c1dcac96c7c0fda0b1:9953f5a740c5374fd850557b64871c8f*/
(function (a) {
"use strict";
var b = a.document, c = "./img/ferramao/";
var d = { trena: 0.86, laser: 0.76 };
var e = 16;
var f = { trena: 22, laser: 28 };
var g = { trena: 98, laser: 116 };
var h = 30;
var i = 2.2;
var j = { x: -33, y: 0, z: 15.2, w: 37.2, h: 36, ap: [0, -10.5, 1.5] };
var k = { trena: ["trena-corpo", "trena-gancho"], laser: ["laser-corpo"] };
var l = null;
var m = null, n = {}, o = {};
var p = { n: 0, soma: 0, max: 0, ult: [], vao: [] };
function q() { return a.Ferramao; }
function r() { return a.FerramaoAtlas || {}; }
function s() { return a.performance && performance.now ? performance.now() : +new Date(); }
function t() { try { return !!(a.matchMedia && a.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (Pa) { return false; } }
function u() { return x().laser !== "dois"; }
function v(Pa, Qa, Ra) { return x().laser === "auto" && Pa.S._laserAuto ? Pa.S._laserAuto(Qa, Ra, Pa.mao ? Pa.mao.dir : "v") : Pa.S._vaoLivre(Qa, Ra); }
function w() { return a.FerramaoGeral || null; }
function x() { if (!m) { var Pa = null; try { Pa = a.localStorage.getItem(q().CHAVE); } catch (Qa) {} m = q().lerPrefs(Pa); } return m; }
function y() { try { a.localStorage.setItem(q().CHAVE, JSON.stringify(x())); } catch (Pa) {} }
function z(Pa, Qa, Ra) { var Sa = b.createElement(Pa); if (Qa) Sa.style.cssText = Qa; for (var Ta in Ra || {}) if (Ra.hasOwnProperty(Ta)) Sa.setAttribute(Ta, Ra[Ta]); return Sa; }
function A(Pa, Qa) { var Ra = Math.cos(Qa), Sa = Math.sin(Qa); return [Pa[0] * Ra - Pa[1] * Sa, Pa[0] * Sa + Pa[1] * Ra]; }
function B(Pa, Qa) { var Ra = new Image(); n[Pa] = { i: Ra, ok: false }; Ra.onload = function () { n[Pa].ok = true; if (l) { l.chave = ""; ga(); } if (Qa) Qa(); }; Ra.onerror = function () { delete n[Pa]; if (Qa) Qa(); }; Ra.src = c + Pa + ".webp"; }
function C(Pa) { (k[Pa] || []).forEach(function (Qa) { if (!n[Qa]) B(Qa); }); }
function D(Pa) {
var Qa = []; if (!x().ligado) return; var Ra = U(); if (Ra !== "linha") Qa = Qa.concat(k[Ra] || []);
if (w()) q().prontas().forEach(function (Ua) { if (Ua.id !== "medir" && q().escolha(x(), Ua.id) === "real") Qa.push(Ua.id); });
function Sa(Ua) { if (a.requestIdleCallback) a.requestIdleCallback(Ua); else setTimeout(Ua, 300); }
function Ta() { var Ua = Pa.S.loading; return !!(Ua && Ua.style && Ua.style.display !== "none" && Ua.offsetWidth); }
(function Ua() { Sa(function () { if (Pa !== l || !Qa.length) return; if (Ta()) { setTimeout(Ua, 1500); return; } var Va = Qa.shift(); if (n[Va]) { Ua(); return; } B(Va, function () { setTimeout(Ua, 60); }); }); })();
}
function E(Pa) { return (k[Pa] || []).every(function (Qa) { return n[Qa] && n[Qa].ok && r()[Qa]; }); }
function F(Pa, Qa, Ra) {
var Sa = r()[Pa], Ta = Math.min(1, Qa * Ra * 1.3 / Sa.pxmm), Ua = Pa + "|" + Ta.toFixed(3); if (o[Pa] && o[Pa].c === Ua) return o[Pa];
var Va = b.createElement("canvas"), Wa = Math.max(2, Math.round(Sa.cel[0] * Ta)), Xa = Math.max(2, Math.round(Sa.cel[1] * Ta)), Ya = Math.round(n[Pa].i.naturalWidth / Sa.cel[0]), Za = Math.round(n[Pa].i.naturalHeight / Sa.cel[1]);
Va.width = Wa * Ya; Va.height = Xa * Za; var _a = Va.getContext("2d"); _a.imageSmoothingEnabled = true; _a.imageSmoothingQuality = "high";
_a.save(); _a.beginPath(); _a.rect(0, 0, Wa * Sa.giros.length, Va.height); _a.clip(); _a.shadowColor = "rgba(222,234,252,.62)"; _a.shadowBlur = 1.5 * Ra; _a.shadowOffsetX = Va.width; _a.drawImage(n[Pa].i, 0, 0, Sa.cel[0] * Ya, Sa.cel[1] * Za, -Va.width, 0, Va.width, Va.height); _a.restore();
_a.drawImage(n[Pa].i, 0, 0, Sa.cel[0] * Ya, Sa.cel[1] * Za, 0, 0, Va.width, Va.height);
var $a = 0, ab = {}; for (var bb in Sa.linhas) if (Sa.linhas.hasOwnProperty(bb)) ab[bb] = $a++;
return (o[Pa] = { c: Ua, cv: Va, cw: Wa, ch: Xa, ax: Sa.anc[0] * Ta, ay: Sa.anc[1] * Ta, e: Qa / (Sa.pxmm * Ta), ord: ab, a: Sa });
}
function G(Pa, Qa, Ra, Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = F(Qa, Ra, Sa), Za = Ya.ord[Ta] || 0, _a = Ya.a.giros.length;
Pa.save(); Pa.translate(Va, Wa); Pa.rotate(Ua.giro); if (Qa !== "laser-corpo") { var $a = Ya.a.linhas[Ta].y; Pa.translate(-$a[0] * i * Ra, -$a[1] * i * Ra); } Pa.scale(Ya.e, Ya.e);
if (Xa) Pa.drawImage(Ya.cv, _a * Ya.cw, Za * Ya.ch, Ya.cw, Ya.ch, -Ya.ax, -Ya.ay, Ya.cw, Ya.ch);
else {
Pa.drawImage(Ya.cv, Ua.a * Ya.cw, Za * Ya.ch, Ya.cw, Ya.ch, -Ya.ax, -Ya.ay, Ya.cw, Ya.ch);
if (Ua.p > 0.02 && Ua.b !== Ua.a) { Pa.globalAlpha *= Ua.p; Pa.drawImage(Ya.cv, Ua.b * Ya.cw, Za * Ya.ch, Ya.cw, Ya.ch, -Ya.ax, -Ya.ay, Ya.cw, Ya.ch); }
}
Pa.restore();
}
function H(Pa, Qa) { var Ra = r()[Pa === "laser" ? "laser-corpo" : "trena-corpo"], Sa = Math.max(Ra.anc[0], Ra.cel[0] - Ra.anc[0]), Ta = Math.max(Ra.anc[1], Ra.cel[1] - Ra.anc[1]); return Math.ceil(Math.sqrt(Sa * Sa + Ta * Ta) / Ra.pxmm * Qa) + 8; }
function I(Pa) {
if (Pa.raiz) return;
Pa.raiz = z("div", "position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:4;overflow:hidden;contain:strict", { "data-bim": "ferramao", "aria-hidden": "true" });
Pa.cv = z("canvas", "position:absolute;left:0;top:0;pointer-events:none;display:none", { "data-fm": "fita" });
Pa.cp = z("canvas", "position:absolute;left:0;top:0;pointer-events:none;display:none;will-change:transform,opacity", { "data-fm": "corpo" });
Pa.val = z("div", "position:absolute;left:0;top:0;pointer-events:none;display:none;white-space:nowrap;padding:3px 9px;border-radius:8px;background:#0a1730;color:#eaf0f8;border:1px solid rgba(255,210,26,.85);font:700 13px 'IBM Plex Sans',Inter,system-ui,sans-serif;font-variant-numeric:tabular-nums;box-shadow:0 2px 8px rgba(5,11,22,.4)", { "data-fm": "valor" });
Pa.raiz.appendChild(Pa.cv); Pa.raiz.appendChild(Pa.cp); Pa.raiz.appendChild(Pa.val);
Pa.cx = Pa.cv.getContext("2d"); Pa.cpx = Pa.cp.getContext("2d");
}
function J(Pa) { return Pa.modo === "2d" ? Pa.m2.cont : Pa.S.host; }
function K(Pa) { return Pa.modo === "2d" ? Pa.m2.svg : (Pa.S._cvVivo || Pa.S.renderer.domElement); }
function L(Pa) {
I(Pa); var Qa = J(Pa); if (!Qa) return false;
if (Pa.raiz.parentNode !== Qa) { Qa.appendChild(Pa.raiz); N(Pa, Qa); }
M(Pa); return true;
}
function M(Pa) {
var Qa = J(Pa), Ra = K(Pa); if (!Qa || !Ra) return;
var Sa = Qa.getBoundingClientRect(), Ta = Ra.getBoundingClientRect();
Pa.x0 = Ta.left; Pa.y0 = Ta.top; var Ua = Math.round(Ta.width), Va = Math.round(Ta.height), Wa = Math.min(2, a.devicePixelRatio || 1);
Pa.raiz.style.left = (Ta.left - Sa.left - (Qa.clientLeft || 0)) + "px"; Pa.raiz.style.top = (Ta.top - Sa.top - (Qa.clientTop || 0)) + "px"; Pa.raiz.style.right = "auto"; Pa.raiz.style.bottom = "auto"; Pa.raiz.style.width = Ua + "px"; Pa.raiz.style.height = Va + "px";
if (Ua === Pa.w && Va === Pa.h && Wa === Pa.dpr) return;
Pa.w = Ua; Pa.h = Va; Pa.dpr = Wa; Pa.chave = ""; Pa.cvW = 0;
}
function N(Pa, Qa) {
O(Pa); Pa.ouvido = Qa; Qa.addEventListener("pointermove", Pa.mover, { passive: true, capture: true }); Qa.addEventListener("pointerdown", Pa.baixar, { passive: true, capture: true }); Qa.addEventListener("pointerup", Pa.soltar, { passive: true, capture: true }); Qa.addEventListener("pointerleave", Pa.sair, { passive: true }); Qa.addEventListener("wheel", Pa.roda, { passive: true, capture: true });
a.addEventListener("resize", Pa.caixa); if (a.ResizeObserver) { Pa.ro = new a.ResizeObserver(Pa.caixa); Pa.ro.observe(Qa); }
}
function O(Pa) { var Qa = Pa.ouvido; if (!Qa) return; Qa.removeEventListener("pointermove", Pa.mover, { capture: true }); Qa.removeEventListener("pointerdown", Pa.baixar, { capture: true }); Qa.removeEventListener("pointerup", Pa.soltar, { capture: true }); Qa.removeEventListener("pointerleave", Pa.sair); Qa.removeEventListener("wheel", Pa.roda, { capture: true }); a.removeEventListener("resize", Pa.caixa); if (Pa.ro) { Pa.ro.disconnect(); Pa.ro = null; } Pa.ouvido = null; }
function P(Pa, Qa) {
if (Pa.modo === "2d") { var Ra = Pa.ctm; if (!Ra) return null; var Sa = Qa.x * Ra.a + Qa.y * Ra.c + Ra.e - Pa.x0, Ta = Qa.x * Ra.b + Qa.y * Ra.d + Ra.f - Pa.y0; return [2 * Sa / Pa.w - 1, 1 - 2 * Ta / Pa.h, 0, 1]; }
var Ua = Pa.S.camera, Va = Pa.v4.set(Qa.x, Qa.y, Qa.z, 1).applyMatrix4(Ua.matrixWorldInverse).applyMatrix4(Ua.projectionMatrix); return [Va.x, Va.y, Va.z, Va.w];
}
function Q(Pa, Qa) { var Ra = P(Pa, Qa); if (!Ra || Ra[3] <= 1e-6) return null; return [(Ra[0] / Ra[3] + 1) / 2 * Pa.w, (1 - Ra[1] / Ra[3]) / 2 * Pa.h]; }
function R(Pa, Qa) { return Pa.modo === "2d" ? { x: Qa.x, y: Qa.y } : new Pa.THREE.Vector3(Qa.x, Qa.y, Qa.z); }
function S(Pa, Qa, Ra) { var Sa = Ra.x - Qa.x, Ta = Ra.y - Qa.y; if (Pa.modo === "2d") return Math.sqrt(Sa * Sa + Ta * Ta); var Ua = Ra.z - Qa.z; if (Pa.S.planta && Pa.S.planta.on) Ta = 0; return Math.sqrt(Sa * Sa + Ta * Ta + Ua * Ua); }
function T(Pa) { return Pa.modo === "2d" || !!(Pa.S.planta && Pa.S.planta.on) || !Pa.S.camera.isPerspectiveCamera; }
function U() { return q().escolha(x(), "medir"); }
function V(Pa, Qa, Ra) {
var Sa = l; if (!Sa) return;
Sa.modo = Pa; Sa.m2 = Qa || null; Sa.area = !!Ra; Sa.txtArea = ""; Ba(); var Ta = U(); Sa.op = Ta;
if (Ta === "linha") { X(); return; }
C(Ta); if (!L(Sa)) return;
Sa.E.ligar(s()); Sa.ima = null; Sa.sobre = false; Sa.vao = null; Sa.pos = null; Sa.lado = null; Sa.fo = null; Sa.dentro = !!Sa.dentro && !Sa.toque; Sa.mt = s();
Y(); ga();
}
function W() {
var Pa = l; if (!Pa) return; Ba(false);
if (!Pa.raiz || Pa.E.fase === "fora") { Pa.modo = null; return; }
Pa.vao = null; Pa.E.desligar(s(), Pa.comp || 0, t() || Pa.op === "laser");
if (Pa.E.fase === "fora") X(); else ga();
}
function X() { var Pa = l; if (!Pa) return; Pa.E.vai("fora", s()); O(Pa); if (Pa.raiz && Pa.raiz.parentNode) Pa.raiz.parentNode.removeChild(Pa.raiz); Pa.cvVis = false; if (Pa.cv) { Pa.cv.style.display = "none"; Pa.cv.width = Pa.cv.height = 1; Pa.cvW = 0; Pa.cp.style.display = "none"; Pa.val.style.display = "none"; Pa.cpVis = Pa.valVis = false; Pa.chave = ""; } Pa.A = Pa.B = Pa.Bv = null; Pa.vao = null; clearTimeout(Pa.tm); clearTimeout(Pa.tv); Pa.tv = 0; clearTimeout(Pa.tf); }
function Y() {
var Pa = l; if (Pa.op !== "laser" || Pa.modo !== "3d" || Pa.area || !u() || !Pa.S._hint) return;
var Qa = typeof Icones !== "undefined" ? Icones.get("medir", 15) : "";
if (x().laser === "auto" && !(Pa.S.planta && Pa.S.planta.on)) { Pa.S._hint(Qa + (Pa.toque || Pa.S._ehToque && Pa.S._ehToque() ? " Laser: toque perto da janela ou da quina da parede e ele mede sozinho." : " Laser: chegue perto da janela ou da quina e clique uma vez. Mouse para os lados deita a trena (largura); para cima e para baixo põe em pé (altura). Esc sai.")); return; }
Pa.S._hint(Qa + (Pa.S.planta && Pa.S.planta.on ? (Pa.toque || Pa.S._ehToque && Pa.S._ehToque() ? " Laser: toque junto à linha da parede e o feixe mede o vão livre até a parede oposta." : " Laser: clique junto à linha da parede e o feixe mede o vão livre até a parede oposta. Esc sai.") : (Pa.S._ehToque && Pa.S._ehToque() ? " Laser: toque numa face e o feixe mede o vão livre até a primeira superfície em frente." : " Laser: clique numa face e o feixe mede o vão livre até a primeira superfície em frente. Esc sai.")));
}
function Z(Pa, Qa) {
var Ra = l, Sa = s(); if (!Ra) return; if (w()) w().aviso(Pa, Qa);
if (Pa === "medir") { if (Qa.on) V("3d"); else if (Ra.modo === "3d") W(); return; }
if (Pa === "area") { if (Qa.on) { if (U() === "laser") V("3d", null, true); } else if (Ra.area) { Ra.area = false; W(); } return; }
if (Pa === "areaFeita") { if (Ra.area) { Ra.txtArea = Qa.txt; Ra.tc = Sa; ga(); } return; }
if (Pa === "eixo") { if (Ra.modo) Ba(); return; }
if (Ra.modo !== "3d" || Ra.op === "linha" || Ra.E.fase === "fora") return;
if (Pa === "mira") { ba(Qa); return; }
if (Pa === "fita") { Ra.B = R(Ra, Qa.b); Ra.txt = Qa.txt; Ra.bt = Sa; Ra.bx = Ra.mx; Ra.by = Ra.my; if (!Ra.Bv) Ra.Bv = R(Ra, Qa.b); }
else if (Pa === "ponto") { _(Qa.p, Sa); if (Ra.semOposta) { var Ta = Ra.semOposta; Ra.semOposta = null; if (Ra.S._hint && (Ta === "aberto" || Ta === "planta")) Ra.S._hint((typeof Icones !== "undefined" ? Icones.get("medir", 15) : "") + (Ta === "aberto" ? " Não há superfície em frente a esta face. Clique no 2º ponto: a medida segue entre dois pontos." : " Na planta, o vão livre sai da linha da parede. Aqui a medida segue entre dois pontos: clique no 2º.")); } }
else if (Pa === "medida") $(Qa, Sa);
else if (Pa === "desfez") { if (Ra.E.fase === "puxando") aa(Sa); }
ga();
}
function _(Pa, Qa) { var Ra = l; Ra.A = R(Ra, Pa); Ra.B = R(Ra, Pa); Ra.Bv = R(Ra, Pa); Ra.txt = ""; Ra.fixa = false; Ra.tc = Qa; Ra.vao = null; Ra.E.ponto(Qa); }
function $(Pa, Qa) {
var Ra = l; Ra.tc = Qa; if (!Pa.ok) { aa(Qa); return; }
var Sa = Ra.THREE, Ta = function (Ua) { return Ra.modo === "2d" ? { x: Ua.x, y: Ua.y } : new Sa.Vector3(Ua[0], Ua[1], Ua[2]); };
Ra.A = Ta(Pa.a); Ra.B = Ta(Pa.b); if (!Ra.Bv || Pa.vao) Ra.Bv = Ta(Pa.b); Ra.txt = Pa.txt; Ra.fixa = true; Ra.vao = null; Ra.E.medida(Qa, Ra.mx, Ra.my);
}
function aa(Pa) { var Qa = l; if (t() || Qa.op === "laser" || !(Qa.comp > 4)) Qa.E.vai("livre", Pa); else Qa.E.recolher(Pa, Qa.comp); }
function ba(Pa) {
var Qa = l; Qa.bx = Qa.mx; Qa.by = Qa.my; Qa.sobre = !!Pa; Qa.ima = Pa && Pa.p && Pa.tipo && Pa.tipo !== "face" && Pa.tipo !== "livre" ? R(Qa, Pa.p) : null;
if (Qa.op === "laser" && !Qa.area && u() && Qa.E.fase === "livre" && !Qa.toque) { if (Pa && !Pa.mapa) ca(); else Qa.vao = null; }
ga();
}
function ca() {
var Pa = l; if (Pa.tv) return;
Pa.tv = setTimeout(function () {
Pa.tv = 0; if (Pa.E.fase !== "livre" || Pa.op !== "laser" || !u() || !Pa.dentro || Pa.modo !== "2d" && (!Pa.S.medir || !Pa.S.medir.on)) return;
var Qa = s(), Ra = null; try { Ra = Pa.modo === "2d" ? Pa.m2.vao(Pa.p2) : v(Pa); } catch (Ta) {}
var Sa = s() - Qa; p.vao.push(Sa); if (p.vao.length > 200) p.vao.shift(); Pa.prox = s() + Math.max(50, Sa * 4);
Pa.vao = Ra && (Ra.ok || Ra.motivo === "aberto") ? Ra : null; ga();
}, Math.max(0, (Pa.prox || 0) - s()));
}
function da(Pa, Qa) {
var Ra = l; if (!Ra) return false; Ra.semOposta = null;
if (Ra.modo !== "3d" || U() !== "laser" || !u() || !Qa || Qa.mapa) return false;
if (Pa.pointerType === "touch" && Ra.mao) Ra.mao.dir = "h";
var Sa = v(Ra, Pa.clientX, Pa.clientY); if (Sa.ok && Ra.S._medirVao(Sa)) return true;
Ra.semOposta = Sa.motivo; return false;
}
function ea(Pa, Qa) {
var Ra = l; if (!Ra) return;
if (Pa === "liga") { if (Ra.modo === "2d") X(); V("2d", Qa); return; }
if (Ra.modo !== "2d") return;
if (Pa === "desliga") { W(); return; }
if (Ra.op === "linha" || Ra.E.fase === "fora") return;
var Sa = s();
if (Pa === "mira") { if (Ra.op === "laser" && u() && Ra.E.fase === "livre" && !Ra.toque && Ra.m2.vao) { Ra.p2 = Qa; ca(); } return; }
if (!Qa.b) { _(Qa.a, Sa); Ra.ima = Qa.a.snap ? R(Ra, Qa.a) : null; }
else if (Qa.fim) { Ra.B = R(Ra, Qa.b); $({ ok: true, a: Qa.a, b: Qa.b, txt: Qa.txt, vao: Ra.E.fase !== "puxando" }, Sa); }
else { Ra.B = R(Ra, Qa.b); Ra.txt = Qa.txt; Ra.ima = Qa.b.snap ? R(Ra, Qa.b) : null; if (!Ra.Bv) Ra.Bv = R(Ra, Qa.b); }
ga();
}
function fa(Pa) { var Qa = l; return Qa && Qa.modo === "2d" && U() === "laser" && u() && Qa.m2 && Qa.m2.vao ? Qa.m2.vao(Pa) : null; }
function ga() { var Pa = l; if (Pa && !Pa.raf && Pa.E.fase !== "fora") Pa.raf = a.requestAnimationFrame(function () { Pa.raf = 0; ha(); }); }
function ha() {
var Pa = l; if (!Pa || Pa.E.fase === "fora") return; var Qa = s(), Ra = false;
try { Ra = ia(Pa, Qa, Math.max(1, Math.min(64, Qa - (Pa.tq || Qa - 16)))); } catch (Ta) { if (a.console) console.error("Ferramenta na mão:", Ta); X(); return; }
Pa.tq = Qa; var Sa = s() - Qa; p.n++; p.soma += Sa; if (Sa > p.max) p.max = Sa; p.ult.push(Sa); if (p.ult.length > 600) p.ult.shift();
if (Ra) ga();
}
function ia(Pa, Qa, Ra) {
var Sa = q(), Ta = Pa.E, Ua = Pa.S, Va = t(), Wa = Pa.op === "laser", Xa = d[Pa.op] * Sa.TAMANHOS[x().tam], Ya = Sa.TAMANHOS[x().tam], Za;
if (!E(Pa.op) || !(Pa.w > 0)) return false;
if (Pa.modo === "3d" && Pa.raiz.parentNode !== Ua.host) L(Pa);
if (Pa.modo === "2d") Pa.ctm = Pa.m2.svg.getScreenCTM();
Ta.quadro(Qa, Pa.mx, Pa.my, Pa.comp || 0, Va || Wa);
if (Ta.fase === "fora") { X(); return false; }
var _a = Ta.fase === "travada" || Ta.fase === "recolhe", $a = Ta.fase === "puxando" || _a;
if (!$a) { Pa.comp = 0; Pa.A = null; }
if ($a && Pa.Bv && Pa.B) { var ab = Va ? 1 : 1 - Math.exp(-Ra / 26), bb = Pa.B.x - Pa.Bv.x, cb = Pa.B.y - Pa.Bv.y, db = Pa.modo === "2d" ? 0 : Pa.B.z - Pa.Bv.z; if (bb * bb + cb * cb + db * db < 1e-8) { Pa.Bv.x = Pa.B.x; Pa.Bv.y = Pa.B.y; if (Pa.modo !== "2d") Pa.Bv.z = Pa.B.z; } else { Pa.Bv.x += bb * ab; Pa.Bv.y += cb * ab; if (Pa.modo !== "2d") Pa.Bv.z += db * ab; _a = true; } }
var eb = null, fb = null, gb = null, hb = 0, ib = null;
if ($a && Pa.A) { fb = P(Pa, Pa.A); gb = P(Pa, Pa.Bv); hb = S(Pa, Pa.A, Pa.Bv); }
else if (Wa && Pa.vao && Pa.dentro && Ta.fase === "livre") { ib = Pa.vao; if (ib.ok) { fb = P(Pa, ib.a); gb = P(Pa, ib.b); hb = ib.d; } }
if (fb && gb) eb = Sa.segmento(fb, gb, Pa.w, Pa.h);
var jb = eb ? eb.comp : 0; if ($a) Pa.comp = jb;
var kb = Pa.mx, lb = Pa.my, mb = Pa.ima && Ta.fase === "livre" && !ib ? Q(Pa, Pa.ima) : null; if (mb) { kb = mb[0]; lb = mb[1]; }
Pa.lado = Sa.ladoLivre(kb, lb, Pa.w, Pa.h, e + g[Pa.op] * Ya, Pa.lado, false);
var nb = Pa.lado.ang, ob = [kb, lb], pb = nb, qb = e + f[Pa.op] * Ya;
var rb = Ta.fase === "livre" ? [kb, lb] : Ta.fase === "puxando" ? Q(Pa, Pa.B) : Ta.fase === "recolhe" ? [Pa.mx, Pa.my] : null;
if (eb) {
if (Wa) Pa.alinha = jb > (Pa.alinha ? 26 : 40);
var sb = Math.atan2(eb.b[1] - eb.a[1], eb.b[0] - eb.a[0]), tb = Wa ? (Pa.alinha ? 1 : 0) : Sa.suave(12, 62, jb);
ob = Wa ? (eb.cortadoA ? ob : eb.a) : eb.b; pb = nb + Sa.norm((Wa ? sb + Math.PI : sb) - nb) * tb;
var ub = Ta.fase === "puxando" && !Wa || ib ? e : 0; qb = ub + (qb - ub) * (1 - tb);
}
var vb = Pa.rec == null || Va ? qb : qb + (Pa.rec - qb) * Math.exp(-Ra / 38); if (Math.abs(vb - qb) < 0.3) vb = qb; else _a = true; qb = Pa.rec = vb;
var wb = Ta.fase + (mb ? "i" : "") + (eb && ib ? "v" : "") + Pa.lado.sx + Pa.lado.sy;
if (!Pa.pos || Va) { Pa.pos = ob.slice(); Pa.off = [0, 0]; Pa.ang = pb; Pa.reg = wb; }
else {
if (wb !== Pa.reg) { Pa.off = [Pa.pos[0] - ob[0], Pa.pos[1] - ob[1]]; Pa.reg = wb; }
var xb = Math.exp(-Ra / (Ta.fase === "livre" && !mb ? 48 : 30)); Pa.off[0] *= xb; Pa.off[1] *= xb;
if (Math.abs(Pa.off[0]) + Math.abs(Pa.off[1]) < 0.4) Pa.off = [0, 0]; else _a = true;
Pa.pos = [ob[0] + Pa.off[0], ob[1] + Pa.off[1]]; Pa.ang = Sa.giraPara(Pa.ang, pb, Ra, 42); if (Math.abs(Sa.norm(Pa.ang - pb)) > 0.004) _a = true;
}
var yb = Ta.tranco(Qa), zb = [Math.cos(Pa.ang), Math.sin(Pa.ang)], Ab = [Pa.pos[0] + zb[0] * (qb + yb), Pa.pos[1] + zb[1] * (qb + yb)];
var Bb = Qa - (Pa.mt || 0), Cb = $a && Math.abs(Ab[0] - Pa.mx) + Math.abs(Ab[1] - Pa.my) > 120, Db = Ta.fase === "livre" && (!Pa.dentro || (Pa.toque && !Pa.tocando)) || !!(Ua.lupa && Ua.lupa.on && Pa.modo === "3d");
var Eb = Db ? 0 : Cb ? 0.92 : Sa.alfaAlvo({ clique: Qa - (Pa.tc || -1e9), sobre: Pa.sobre, parado: Bb }, x().transp);
Pa.alfa = Sa.alfaPasso(Pa.alfa == null ? 0 : Pa.alfa, Eb, Ra, Va); if (Pa.alfa !== Eb) _a = true;
if (!Db && Pa.sobre && Bb < Sa.T_MIRA) { clearTimeout(Pa.tm); Pa.tm = setTimeout(ga, Sa.T_MIRA - Bb + 8); }
Pa.furo = rb; ja(Pa, Xa, Ab, Pa.ang + Math.PI, qb, Wa, !!eb);
if (eb) { pa(Pa, Xa, eb, fb, gb, hb, Ab, Wa, Qa, ib); } else oa(Pa);
va(Pa, eb, Qa, Wa, ib, jb);
if ((Ta.fase === "puxando" || Ta.fase === "livre") && Pa.modo === "3d" && Pa.dentro && !Pa.toque && Ua._mirarAgora && !Pa.tf && (Math.abs(Pa.mx - Pa.bx) + Math.abs(Pa.my - Pa.by) > 1)) Pa.tf = setTimeout(function () { Pa.tf = 0; if ((Pa.E.fase === "puxando" || Pa.E.fase === "livre") && s() - Pa.mt >= 55) { Pa.bx = Pa.mx; Pa.by = Pa.my; Ua._mirarAgora(Pa.mx + Pa.x0, Pa.my + Pa.y0); } else ga(); }, 70);
return _a;
}
function ja(Pa, Qa, Ra, Sa, Ta, Ua, Va) {
var Wa = q(), Xa = Ua ? "laser-corpo" : "trena-corpo", Ya = r()[Xa], Za = Pa.R || 0, _a = Pa.dpr, $a = Wa.fotoDe(Sa, Ya.giros, !Ua, Pa.fo ? Pa.fo.lado : 0), ab = T(Pa) ? "cima" : "3d", bb = ab + ($a.lado > 0 ? "+" : "-");
Pa.fo = $a; Pa.linha = bb;
if (Pa.alfa <= 0.004) { if (Pa.cpVis) { Pa.cp.style.display = "none"; Pa.cpVis = false; } return; }
if (Pa.Rk !== Xa + Qa + _a) { Pa.Rk = Xa + Qa + _a; Za = Pa.R = H(Pa.op, Qa); Pa.cp.width = Pa.cp.height = Za * 2 * _a; Pa.cp.style.width = Pa.cp.style.height = Za * 2 + "px"; Pa.chave = ""; }
var cb = Math.round(Ra[0]), db = Math.round(Ra[1]), eb = Va ? Ra[0] - cb : 0, fb = Va ? Ra[1] - db : 0;
var gb = Pa.furo && (Va || Pa.off[0] || Pa.off[1]) ? [Pa.furo[0] - cb, Pa.furo[1] - db] : null; if (gb && Math.max(Math.abs(gb[0]), Math.abs(gb[1])) > Za + Wa.FURO) gb = null;
var hb = Ua ? ka(Pa) : "", ib = [bb, $a.a, $a.b, $a.p.toFixed(2), $a.giro.toFixed(3), Ta.toFixed(1), eb.toFixed(2), fb.toFixed(2), hb, Qa, Va ? 1 : 0, gb ? gb[0].toFixed(1) + "," + gb[1].toFixed(1) : "", Pa.ima ? 1 : 0].join("|");
if (ib !== Pa.chave) {
Pa.chave = ib; Pa.redesenhos = (Pa.redesenhos || 0) + 1; var jb = Pa.cpx; jb.setTransform(_a, 0, 0, _a, 0, 0); jb.clearRect(0, 0, Za * 2, Za * 2); jb.imageSmoothingEnabled = true; jb.imageSmoothingQuality = "medium";
var kb = Za + eb, lb = Za + fb, mb = Math.cos(Sa), nb = Math.sin(Sa), ob = Ta - e;
jb.globalAlpha = 0.42; G(jb, Xa, Qa, _a, bb, $a, kb + 3, lb + 6, true); jb.globalAlpha = 1;
if (!Ua && !Va && ob > 1) na(jb, kb, lb, kb + mb * ob, lb + nb * ob, Pa, Qa, $a.giro, 0.9);
G(jb, Xa, Qa, _a, bb, $a, kb, lb, false);
if (Ua) la(jb, kb, lb, Qa, Ya.linhas[bb], $a.giro, hb);
if (!Ua && !Va) G(jb, "trena-gancho", Qa, _a, bb, $a, kb + mb * ob, lb + nb * ob, false);
if (Ua && !Va) ua(jb, kb, lb, kb + mb * ob, lb + nb * ob, 1, 0);
if (gb) qa(jb, Za + gb[0], Za + gb[1]);
if (Ua && !Va && !Pa.ima) ra(jb, kb + mb * Ta, lb + nb * Ta);
}
Pa.cp.style.transform = "translate3d(" + (cb - Za) + "px," + (db - Za) + "px,0)"; Pa.cp.style.opacity = Pa.alfa.toFixed(3);
if (!Pa.cpVis) { Pa.cp.style.display = "block"; Pa.cpVis = true; }
}
function ka(Pa) { var Qa = Pa.area ? (Pa.txtArea ? q().visor(Pa.txtArea) : null) : Pa.E.fase === "livre" ? (Pa.vao && Pa.vao.ok ? q().visor(Pa.vao.texto) : null) : q().visor(Pa.txt); return Qa ? Qa.n + " " + Qa.un : "\u2013 \u2013"; }
function la(Pa, Qa, Ra, Sa, Ta, Ua, Va) {
var Wa = A(Ta.u, Ua), Xa = A(Ta.y, Ua), Ya = A(Ta.z, Ua), Za = j.x - j.ap[0], _a = j.y - j.ap[1], $a = j.z - j.ap[2];
var ab = Qa + (Wa[0] * Za + Xa[0] * _a + Ya[0] * $a) * Sa, bb = Ra + (Wa[1] * Za + Xa[1] * _a + Ya[1] * $a) * Sa;
var cb = [-Xa[0], -Xa[1]], db = [-Wa[0], -Wa[1]], eb = [[cb, db], [db, [-cb[0], -cb[1]]], [[-cb[0], -cb[1]], [-db[0], -db[1]]], [[-db[0], -db[1]], cb]], fb = eb[0], gb; for (gb = 1; gb < 4; gb++) if (eb[gb][0][0] > fb[0][0]) fb = eb[gb];
var hb = Va.split(" "), ib = hb[0] === "\u2013" ? "\u2013 \u2013" : hb[0], jb = hb[0] === "\u2013" ? "" : hb[1];
Pa.save(); Pa.transform(fb[0][0] * Sa, fb[0][1] * Sa, fb[1][0] * Sa, fb[1][1] * Sa, ab, bb);
Pa.fillStyle = "rgba(9,22,46,.93)"; Pa.fillRect(-17.2, -16.6, 34.4, 33.2);
Pa.fillStyle = "#2fd27a"; Pa.fillRect(-15.6, -14.6, 31.2, 2.6);
Pa.fillStyle = "#ffffff"; Pa.textAlign = "center"; Pa.textBaseline = "middle"; var kb = Math.min(19, 62 / Math.max(3, ib.length)); Pa.font = "700 " + kb.toFixed(1) + "px 'IBM Plex Sans','Segoe UI',Arial,sans-serif"; Pa.fillText(ib, 0, 0.6);
Pa.fillStyle = "#a3b4cc"; Pa.font = "600 9px 'IBM Plex Sans','Segoe UI',Arial,sans-serif"; if (jb) Pa.fillText(jb, 0, 12.6);
Pa.restore();
}
function ma(Pa, Qa, Ra) { var Sa = r()["trena-corpo"].linhas[Pa.linha], Ta = A(Sa.z, Ra), Ua = -Pa.fo.lado * h * Qa; return [Ta[0] * Ua, Ta[1] * Ua]; }
function na(Pa, Qa, Ra, Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = ma(Ua, Va, Wa), Za = Sa - Qa, _a = Ta - Ra, $a = Math.sqrt(Za * Za + _a * _a) || 1, ab = -_a / $a, bb = Za / $a, cb = Ya[0] * ab + Ya[1] * bb, db = r()["trena-gancho"].linhas[Ua.linha].tom, eb = Pa.createLinearGradient(Qa, Ra, Qa + ab * cb, Ra + bb * cb), fb;
function gb(hb, ib) { Pa.beginPath(); Pa.moveTo(Qa + hb, Ra + ib); Pa.lineTo(Sa + hb, Ta + ib); Pa.lineTo(Sa + hb + Ya[0], Ta + ib + Ya[1]); Pa.lineTo(Qa + hb + Ya[0], Ra + ib + Ya[1]); Pa.closePath(); }
if (Xa) { Pa.fillStyle = "rgba(5,11,22,.1)"; gb(2, 5); Pa.fill(); gb(1.5, 3.5); Pa.fill(); gb(1, 2); Pa.fill(); }
for (fb = 0; fb < db.length; fb++) eb.addColorStop(0.03 + 0.94 * fb / (db.length - 1), db[fb]);
Pa.fillStyle = eb; gb(0, 0); Pa.fill();
Pa.lineWidth = 0.8; Pa.strokeStyle = "rgba(40,30,0,.5)"; Pa.beginPath(); Pa.moveTo(Qa, Ra); Pa.lineTo(Sa, Ta); Pa.moveTo(Qa + Ya[0], Ra + Ya[1]); Pa.lineTo(Sa + Ya[0], Ta + Ya[1]); Pa.stroke();
return Ya;
}
function oa(Pa) { if (Pa.cvVis) { Pa.cvVis = false; Pa.cv.style.display = "none"; } }
function pa(Pa, Qa, Ra, Sa, Ta, Ua, Va, Wa, Xa, Ya) {
var Za = Pa.cx, _a = Pa.dpr, $a = q(), ab = Pa.E;
if (Pa.cvW !== Pa.w + "x" + Pa.h + "x" + _a) { Pa.cvW = Pa.w + "x" + Pa.h + "x" + _a; Pa.cv.width = Pa.w * _a; Pa.cv.height = Pa.h * _a; Pa.cv.style.width = Pa.w + "px"; Pa.cv.style.height = Pa.h + "px"; Pa.caixaSuja = null; }
Za.setTransform(_a, 0, 0, _a, 0, 0); var bb = Pa.caixaSuja; if (bb) Za.clearRect(bb[0], bb[1], bb[2] - bb[0], bb[3] - bb[1]);
if (!Pa.cvVis) { Pa.cvVis = true; Pa.cv.style.display = "block"; }
var cb = Ra.a, db = Ra.b, eb = 60; Pa.caixaSuja = [Math.max(0, Math.min(cb[0], db[0], Va[0]) - eb), Math.max(0, Math.min(cb[1], db[1], Va[1]) - eb), Math.min(Pa.w, Math.max(cb[0], db[0], Va[0]) + eb), Math.min(Pa.h, Math.max(cb[1], db[1], Va[1]) + eb)];
if (Wa) {
Pa.cv.style.opacity = "1"; var fb = Xa - (Pa.tc || -1e9) < $a.T_CLIQUE ? 1.7 : 1, gb = ab.fase === "puxando"; ua(Za, Va[0], Va[1], cb[0], cb[1], fb, 0);
ua(Za, cb[0], cb[1], db[0], db[1], fb, Ra.cortadoB || gb ? 0 : 1); if (Pa.furo) qa(Za, Pa.furo[0], Pa.furo[1]);
if (gb && !Ra.cortadoB && !Pa.ima) ra(Za, db[0], db[1]);
return;
}
Pa.cv.style.opacity = $a.alfaFita(Pa.alfa).toFixed(3);
var hb = 1 - ab.fora(Xa); if (hb > 0) { Sa = [0, 1, 2, 3].map(function (lb) { return Sa[lb] + (Ta[lb] - Sa[lb]) * hb; }); Ua *= 1 - hb; Ra = $a.segmento(Sa, Ta, Pa.w, Pa.h); if (!Ra) return; cb = Ra.a; db = Ra.b; }
if (Ua < 1e-6 || Ra.comp < 0.5) { cb = db = Ra.b; }
var ib = Ra.comp > 3 ? Math.atan2(cb[1] - db[1], cb[0] - db[0]) : Pa.ang + Math.PI, jb = Pa.fo.lado > 0 ? $a.norm(ib) : $a.norm(ib - Math.PI), kb;
kb = na(Za, cb[0], cb[1], db[0], db[1], Pa, Qa, jb, 1);
if (Math.abs(Va[0] - db[0]) + Math.abs(Va[1] - db[1]) > 0.6) na(Za, db[0], db[1], Va[0], Va[1], Pa, Qa, jb, 0);
if (Ra.comp > 5) ta(Za, Pa, Ra, Ua, kb, jb);
G(Za, "trena-gancho", Qa, _a, Pa.linha, { giro: jb, a: Pa.fo.a, b: Pa.fo.b, p: Pa.fo.p }, cb[0], cb[1], false);
if (Pa.furo) qa(Za, Pa.furo[0], Pa.furo[1]);
}
function qa(Pa, Qa, Ra) { Pa.save(); Pa.globalCompositeOperation = "destination-out"; Pa.fillStyle = "#000"; Pa.beginPath(); Pa.arc(Qa, Ra, q().FURO, 0, 6.2832); Pa.fill(); Pa.restore(); }
function ra(Pa, Qa, Ra) { Pa.fillStyle = "#ff3b2a"; Pa.beginPath(); Pa.arc(Qa, Ra, 2, 0, 6.2832); Pa.fill(); }
var sa = [0.2, 0.3, 0.42, 0.56];
function ta(Pa, Qa, Ra, Sa, Ta, Ua) {
var Va = q(), Wa = Math.sqrt(Ta[0] * Ta[0] + Ta[1] * Ta[1]), Xa = [Math.cos(Ua), Math.sin(Ua)], Ya = Math.abs(Ta[0] * -Xa[1] + Ta[1] * Xa[0]);
var Za = Qa.grad = Va.graduacao(Ra, Sa, { minRisco: 4.2, minRotulo: 25, minMetro: Sa >= 100 ? 56 : Sa >= 10 ? 45 : 35, caixa: [-20, -20, Qa.w + 20, Qa.h + 20] }), _a, $a, ab;
Pa.lineCap = "butt";
for ($a = 0; $a < 4; $a++) { Pa.beginPath(); for (_a = 0; _a < Za.riscos.length; _a++) { ab = Za.riscos[_a]; if (ab.n !== $a || ab.t === 0) continue; Pa.moveTo(ab.x, ab.y); Pa.lineTo(ab.x + Ta[0] * sa[$a], ab.y + Ta[1] * sa[$a]); } Pa.lineWidth = $a ? 1 : 0.75; Pa.strokeStyle = $a ? "rgba(18,20,24,.92)" : "rgba(18,20,24,.72)"; Pa.stroke(); }
Pa.beginPath(); for (_a = 0; _a < Za.rotulos.length; _a++) { ab = Za.rotulos[_a]; if (ab.metro) { Pa.moveTo(ab.x, ab.y); Pa.lineTo(ab.x + Ta[0], ab.y + Ta[1]); } } Pa.lineWidth = 1.5; Pa.strokeStyle = "#c8171e"; Pa.stroke();
var bb = Math.max(7.5, Math.min(12.5, Ya * 0.6)), cb = -Ta[0] / Wa, db = -Ta[1] / Wa, eb = Qa.dpr, fb = 0.735; Pa.textAlign = "center"; Pa.textBaseline = "middle";
for (_a = 0; _a < Za.rotulos.length; _a++) {
ab = Za.rotulos[_a]; if (ab.t < 1e-9) continue; var gb = ab.x + Ta[0] * (ab.metro ? 0.5 : fb), hb = ab.y + Ta[1] * (ab.metro ? 0.5 : fb);
Pa.save(); Pa.transform(Xa[0], Xa[1], cb, db, gb, hb);
if (ab.metro) { Pa.font = "800 " + (bb + 0.5).toFixed(1) + "px 'IBM Plex Sans','Segoe UI',Arial,sans-serif"; var ib = Pa.measureText(ab.txt).width / 2 + 3.5, jb = bb * 0.62 + 1.2; Pa.fillStyle = "#c8171e"; Pa.beginPath(); if (Pa.roundRect) Pa.roundRect(-ib, -jb, ib * 2, jb * 2, 2.5); else Pa.rect(-ib, -jb, ib * 2, jb * 2); Pa.fill(); Pa.fillStyle = "#fff"; }
else { Pa.font = (ab.dez ? "800 " : "600 ") + (ab.dez ? bb : bb - 1).toFixed(1) + "px 'IBM Plex Sans','Segoe UI',Arial,sans-serif"; Pa.fillStyle = ab.dez ? "#b3131a" : "#15171b"; }
Pa.fillText(ab.txt, 0, 0.5); Pa.restore();
}
}
function ua(Pa, Qa, Ra, Sa, Ta, Ua, Va) {
Pa.save(); Pa.lineCap = "round"; Pa.beginPath(); Pa.moveTo(Qa, Ra); Pa.lineTo(Sa, Ta);
Pa.lineWidth = 6 * Ua; Pa.strokeStyle = "rgba(255,45,30,.14)"; Pa.stroke(); Pa.lineWidth = 2.8 * Ua; Pa.strokeStyle = "rgba(255,45,30,.34)"; Pa.stroke(); Pa.lineWidth = 1.2; Pa.strokeStyle = "#ff3b2a"; Pa.stroke();
if (Va) { var Wa = 9 * Math.sqrt(Ua), Xa = Pa.createRadialGradient(Sa, Ta, 0.5, Sa, Ta, Wa); Xa.addColorStop(0, "rgba(255,240,235,1)"); Xa.addColorStop(0.2, "rgba(255,70,50,.95)"); Xa.addColorStop(0.45, "rgba(255,45,30,.4)"); Xa.addColorStop(1, "rgba(255,45,30,0)"); Pa.fillStyle = Xa; Pa.beginPath(); Pa.arc(Sa, Ta, Wa, 0, 6.2832); Pa.fill(); }
Pa.restore();
}
function va(Pa, Qa, Ra, Sa, Ta, Ua) {
var Va = "", Wa = Pa.E.fase, Xa = !!Qa && (Wa === "travada" || (Wa === "recolhe" && Pa.fixa && Pa.E.fora(Ra) > 0.45)); if (Xa) Va = Pa.txt;
else if (Ta && Pa.alfa > 0.02) Va = Ta.ok ? Ta.texto : "sem superfície em frente"; else if (Qa && Wa === "puxando" && Pa.modo === "2d" && Ua > 12) Va = Pa.txt;
if (!Va) { if (Pa.valVis) { Pa.valVis = false; Pa.val.style.display = "none"; } return; }
if (Pa.valTxt !== Va) { Pa.valTxt = Va; Pa.val.textContent = Va; Pa.valW = 0; }
if (!Pa.valVis) { Pa.valVis = true; Pa.val.style.display = "block"; Pa.valW = 0; }
if (!Pa.valW) { Pa.valW = Pa.val.offsetWidth; Pa.valH = Pa.val.offsetHeight; }
var Ya = Qa ? (Qa.a[0] + Qa.b[0]) / 2 : Pa.mx, Za = Qa ? (Qa.a[1] + Qa.b[1]) / 2 : Pa.my; if (Xa && Pa.modo === "3d") { var _a = Q(Pa, Pa.v3.copy(Pa.A).add(Pa.B).multiplyScalar(0.5)); if (_a) { Ya = _a[0]; Za = _a[1]; } }
if (Pa.modo === "2d" && Qa) Za -= 9;
if (Ta && Qa) { var $a = q().meioVisivel(Qa.a, Qa.b, Pa.w, Pa.h, 8); if ($a) { Ya = $a[0]; Za = $a[1]; Ua = Math.min(Ua, 2 * Math.max(Math.abs($a[0] - Qa.a[0]), Math.abs($a[1] - Qa.a[1]))); } }
if (Ta && Ua < Pa.valW + 40) { Ya = Pa.mx; Za = Pa.my + 58; if (Pa.barR && Za + Pa.valH / 2 > Pa.barR.top - Pa.y0 - 4) Za = Pa.my - 34; }
Ya = Math.max(Pa.valW / 2 + 4, Math.min(Pa.w - Pa.valW / 2 - 4, Ya)); Za = Math.max(Pa.valH / 2 + 4, Math.min(Pa.h - Pa.valH / 2 - 4, Za));
Pa.val.style.transform = "translate3d(" + Math.round(Ya - Pa.valW / 2) + "px," + Math.round(Za - Pa.valH / 2) + "px,0)";
}
function wa() {
if (!b || b.getElementById("fm-css")) return; var Pa = z("style", "", { id: "fm-css" });
Pa.textContent =
".fm-barra{position:absolute;left:50%;transform:translateX(-50%);z-index:21;display:flex;align-items:center;justify-content:center;gap:2px;padding:3px;border-radius:12px;background:rgba(10,23,48,.92);border:1px solid rgba(255,255,255,.12);box-shadow:0 2px 10px rgba(5,11,22,.35);font:600 12px 'IBM Plex Sans',Inter,system-ui,sans-serif;max-width:calc(100% - 16px);box-sizing:border-box;white-space:nowrap}" +
".fm-barra button{border:0;border-radius:9px;padding:0 10px;height:30px;cursor:pointer;color:#c6d3e6;background:transparent;font:inherit;display:inline-flex;align-items:center;gap:6px;touch-action:manipulation}" +
".fm-barra button:hover{background:rgba(255,255,255,.1);color:#fff}.fm-barra button[aria-pressed=true]{background:#2fd27a;color:#06250f}.fm-barra button:focus-visible{outline:2px solid #ffd21a;outline-offset:1px}" +
".fm-barra i{width:1px;height:18px;background:rgba(255,255,255,.18);margin:0 4px}.fm-barra img{height:22px;width:auto;display:block}.fm-barra svg{width:18px!important;height:18px!important;flex:none}.fm-barra .fm-eng{padding:0 8px}" +
"@media (max-width:560px){.fm-barra{flex-wrap:wrap}.fm-barra button{padding:0 8px;height:36px}.fm-barra .fm-rot{display:none}.fm-barra button[aria-pressed=true] .fm-rot{display:inline}}" +
".fm-pn{padding:14px 16px 16px;font:400 13px/1.45 'IBM Plex Sans',Inter,system-ui,sans-serif;color:inherit}" +
".fm-pn h4{margin:18px 0 8px;font:600 13px/1.3 inherit;font-size:13px;font-weight:600}.fm-pn p{margin:4px 0 0;opacity:.8;font-size:12px}" +
".fm-lin{display:flex;align-items:center;gap:12px;justify-content:space-between}.fm-lin b{font-weight:600}" +
".fm-ch{position:relative;flex:none;width:44px;height:24px;border:0;border-radius:12px;background:#7889a3;cursor:pointer;padding:0}.fm-ch:after{content:'';position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(5,11,22,.4);transition:transform .12s}.fm-ch[aria-checked=true]{background:#009c46}.fm-ch[aria-checked=true]:after{transform:translateX(20px)}" +
".fm-ops{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:8px}" +
".fm-op{border:1.5px solid #7889a3;border-radius:10px;background:rgba(120,137,163,.09);color:inherit;padding:8px 6px 9px;cursor:pointer;font:600 12.5px inherit;font-family:inherit;font-size:12.5px;font-weight:600;display:flex;flex-direction:column;align-items:center;gap:6px}" +
".fm-op:hover{background:rgba(47,210,122,.12)}.fm-op[aria-checked=true]{border-color:#009c46;box-shadow:0 0 0 1px #009c46}.fm-op img,.fm-op svg{height:74px;width:100%;object-fit:contain;display:block}.fm-op small{font-weight:400;font-size:11px;opacity:.8}" +
".fm-seg{display:inline-flex;border:1px solid #7889a3;border-radius:9px;overflow:hidden}.fm-seg button{border:0;background:rgba(120,137,163,.09);color:inherit;font:500 12.5px inherit;font-family:inherit;font-size:12.5px;padding:7px 12px;cursor:pointer}.fm-seg button+button{border-left:1px solid #7889a3}.fm-seg button[aria-checked=true]{background:#00823b;color:#fff;font-weight:600}" +
".fm-ferr{display:flex;align-items:center;gap:12px;padding:7px 0;border-top:1px solid rgba(120,137,163,.35)}.fm-mini{flex:none;width:52px;height:50px;display:flex;align-items:center;justify-content:center}.fm-mini i{display:block}.fm-nome{flex:1;min-width:0}.fm-nome b{display:block;font-weight:600}.fm-nome small{display:block;font-size:11.5px;line-height:1.35;opacity:.8}.fm-ferr .fm-seg{flex:none}.fm-ferr .fm-seg button{padding:7px 10px;font-size:12px}@media (max-width:420px){.fm-ferr{flex-wrap:wrap}.fm-ferr .fm-seg{margin-left:64px}}" +
".fm-op:focus-visible,.fm-seg button:focus-visible,.fm-ch:focus-visible,.fm-volta:focus-visible{outline:2px solid #2f7de1;outline-offset:2px}" +
".fm-campo{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:9px 0;border-top:1px solid rgba(120,137,163,.35)}.fm-volta{border:1px solid #7889a3;border-radius:9px;background:transparent;color:inherit;font:500 12.5px inherit;font-family:inherit;font-size:12.5px;padding:7px 12px;cursor:pointer}.fm-off{opacity:.45;pointer-events:none}";
(b.head || b.documentElement).appendChild(Pa);
}
function xa(Pa) { return String(Pa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
function ya() { return '<svg viewBox="0 0 120 74" aria-hidden="true"><path d="M22 54 98 20" stroke="#22c55e" stroke-width="2.4" fill="none"/><g fill="none" stroke="#22c55e" stroke-width="2"><circle cx="22" cy="54" r="4.5"/><circle cx="98" cy="20" r="4.5"/></g></svg>'; }
function za(Pa) { return Pa.area ? "area" : u() ? (Pa.modo === "2d" || x().laser === "vao" ? "vao" : "auto") : Pa.modo !== "2d" && Pa.S.medir && Pa.S.medir.eixo === "v" && !(Pa.S.planta && Pa.S.planta.on) ? "altura" : "dois"; }
function Aa(Pa) {
var Qa = l, Ra = Qa && Qa.S; if (!Ra) return false;
if (Pa === "area") { if (!Qa.area && Ra._setArea) Ra._setArea(true); return true; }
if (Ra.medir && Pa !== "vao" && Pa !== "auto") { if (Pa === "altura") Ra.medir.eixo = "v"; else if (Ra.medir.eixo === "v") Ra.medir.eixo = "livre"; }
x().laser = Pa === "auto" || Pa === "vao" && Qa.modo === "2d" ? "auto" : Pa === "vao" ? "vao" : "dois"; if (Qa.area) { y(); Ra._setMedir(true); } else { if (Ra._pintarEixo) Ra._pintarEixo(); Fa("laser", x().laser); }
return true;
}
function Ba(Pa) {
var Qa = l; if (!Qa) return;
var Ra = Pa !== false && !!Qa.modo && x().ligado, Sa = Ra ? J(Qa) : null;
if (Qa.S.eixoBar) Qa.S.eixoBar.style.minWidth = "";
if (!Ra || !Sa) { if (Qa.bar && Qa.bar.parentNode) Qa.bar.parentNode.removeChild(Qa.bar); return; }
wa(); var Ta = U(), Ua = Qa.modo === "2d", Va = Qa.bar || (Qa.bar = z("div", "", { "class": "fm-barra", "data-bim": "ferramao-barra", role: "group", "aria-label": "Ferramenta de medir" }));
Va.innerHTML = q().ferramenta("medir").opcoes.map(function (Ya) { return '<button type="button" data-fm-op="' + Ya.id + '" aria-pressed="' + (Ta === Ya.id) + '" title="' + xa(Ya.rot) + '">' + (Ya.id === "linha" ? '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 14 15 4" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="3" cy="14" r="2" fill="currentColor"/><circle cx="15" cy="4" r="2" fill="currentColor"/></svg>' : '<img alt="" src="' + c + Ya.id + '-foto.webp">') + '<span class="fm-rot">' + { trena: "Trena", laser: "Laser", linha: "Linha" }[Ya.id] + "</span></button>"; }).join("") +
(Ta === "laser" ? "<i></i>" + [Ua ? ["vao", "Vão livre", "Um clique numa face: mede até a primeira superfície em frente"] : ["auto", "Automático", "Um clique: perto da janela mede o vão; perto da quina corre a parede; no resto, o vão do ambiente"], ["dois", "Dois pontos", "Do 1º ao 2º ponto clicado"], ["altura", "Altura", "Dois pontos, só a diferença na vertical (o eixo Vertical da barra de baixo)"], ["area", "Área", "Clique os cantos e feche no 1º ponto (o comando Área)"]].map(function (Ya) { return Ua && Ya[0] !== "vao" && Ya[0] !== "dois" || Ya[0] === "altura" && Qa.S.planta && Qa.S.planta.on ? "" : '<button type="button" data-fm-laser="' + Ya[0] + '" aria-pressed="' + (za(Qa) === Ya[0]) + '" title="' + Ya[2] + '">' + Ya[1] + "</button>"; }).join("") : "") +
'<i></i><button type="button" class="fm-eng" data-fm-painel="1" title="Ferramentas na mão: escolher e ajustar" aria-label="Ferramentas na mão: escolher e ajustar">' + (typeof Icones !== "undefined" ? Icones.get("ajustes", 15) : "\u2026") + "</button>";
if (!Qa.barOuve) { Qa.barOuve = true; Va.addEventListener("click", function (Ya) { var Za = Ya.target.closest ? Ya.target.closest("button") : null; if (!Za) return; Ya.stopPropagation(); if (Za.hasAttribute("data-fm-op")) Ea("medir", Za.getAttribute("data-fm-op")); else if (Za.hasAttribute("data-fm-laser")) Aa(Za.getAttribute("data-fm-laser")); else Ka(); }); ["pointerdown", "pointermove", "pointerup", "dblclick"].forEach(function (Ya) { Va.addEventListener(Ya, function (Za) { Za.stopPropagation(); }); }); }
if (Va.parentNode !== Sa) Sa.appendChild(Va);
var Wa = !Ua && Qa.S.eixoBar && Qa.S.eixoBar.style.display !== "none" ? Qa.S.eixoBar : null; Va.style.minWidth = "";
if (Wa) { var Xa = Math.min(Math.max(Wa.offsetWidth, Va.offsetWidth), Math.max(0, Sa.clientWidth - 16)); Wa.style.minWidth = Va.style.minWidth = Xa + "px"; }
Va.style.bottom = (Wa ? (parseFloat(Wa.style.bottom) || 14) + Wa.offsetHeight + 8 : !Ua && Qa.S.eixoBar ? parseFloat(Qa.S.eixoBar.style.bottom) || 14 : 14) + "px"; Qa.barR = Va.getBoundingClientRect();
}
function Ca() {
y(); var Pa = l; Ja(); if (!Pa) return; if (w()) w().revisar(); Ba(); clearTimeout(Pa.tp); Pa.tp = setTimeout(function () { if (Pa === l) D(Pa); }, 1200);
if (!Pa.modo) return;
var Qa = U(), Ra = Pa.E.fase === "puxando" ? Pa.A : null, Sa = Pa.B, Ta = Pa.modo, Ua = Pa.m2; if (Qa === Pa.op && Qa !== "linha" && Pa.E.fase !== "fora") { Pa.chave = ""; Pa.vao = null; Y(); ga(); return; }
if (Qa === "linha") { Pa.op = Qa; if (Pa.area) { Pa.area = false; Pa.modo = null; Ba(); } X(); return; }
if (Pa.op === "linha" || Pa.E.fase === "fora") Ra = Da(Pa);
if (Pa.area) { Pa.S._setMedir(true); return; }
V(Ta, Ua); if (Ra) { _(Ra, s() - 1000); if (Sa) { Pa.B = R(Pa, Sa); Pa.Bv = R(Pa, Sa); } } if (Ta === "3d" && Pa.dentro && Pa.S._mirarAgora) Pa.S._mirarAgora(Pa.mx + Pa.x0, Pa.my + Pa.y0); ga();
}
function Da(Pa) { if (Pa.modo === "2d") return Pa.m2 && Pa.m2.a && !Pa.m2.b ? Pa.m2.a : null; var Qa = Pa.S.medir; return Qa && Qa.pts && Qa.pts.length === 1 ? Qa.pts[0].p : null; }
function Ea(Pa, Qa) { var Ra = q().ferramenta(Pa); if (!Ra || !Ra.opcoes.some(function (Sa) { return Sa.id === Qa; })) return false; x().itens[Pa] = Qa; if (Qa !== "linha") x().ligado = true; Ca(); return true; }
function Fa(Pa, Qa) { var Ra = x(); Ra[Pa] = Qa; m = q().lerPrefs(Ra); Ca(); }
function Ga() { m = q().padrao(); Ca(); }
function Ha(Pa) { var Qa = (r().obra || {})[Pa]; if (!Qa) return '<span class="fm-mini"></span>'; var Ra = 0, Sa = Math.min(46 / Qa.cel[0], 46 / Qa.cel[1]); for (var Ta in Qa.poses) if (Qa.poses.hasOwnProperty(Ta)) Ra++; return '<span class="fm-mini"><i style="width:' + (Qa.cel[0] * Sa).toFixed(1) + "px;height:" + (Qa.cel[1] * Sa).toFixed(1) + "px;background:url(" + c + Pa + ".webp) 0 0/" + (Qa.cel[0] * Sa * Ra).toFixed(1) + "px " + (Qa.cel[1] * Sa).toFixed(1) + 'px no-repeat"></i></span>'; }
function Ia() {
var Pa = x(), Qa = "";
function Ra(Ta, Ua, Va) { return '<span class="fm-seg" role="radiogroup" aria-label="' + Va + '">' + Ua.map(function (Wa) { return '<button type="button" role="radio" data-fm-c="' + Ta + '" data-fm-v="' + Wa[0] + '" aria-checked="' + (Pa[Ta] === Wa[0]) + '">' + Wa[1] + "</button>"; }).join("") + "</span>"; }
Qa += '<div class="fm-lin"><div><b>Usar ferramentas na mão</b><p>O cursor vira a ferramenta do comando. O ponto do clique, o ímã e a conta não mudam.</p></div><button type="button" class="fm-ch" role="switch" data-fm-c="ligado" aria-checked="' + Pa.ligado + '" aria-label="Usar ferramentas na mão"></button></div>';
Qa += '<div class="' + (Pa.ligado ? "" : "fm-off") + '">';
q().prontas().forEach(function (Ta) {
if (Ta.id !== "medir") return; Qa += "<h4>" + xa(Ta.rot) + '</h4><div class="fm-ops" role="radiogroup" aria-label="' + xa(Ta.rot) + '">' + Ta.opcoes.map(function (Ua) { return '<button type="button" class="fm-op" role="radio" data-fm-op="' + Ta.id + ":" + Ua.id + '" aria-checked="' + (Pa.itens[Ta.id] === Ua.id) + '">' + (Ua.id === "linha" ? ya() : '<img alt="" src="' + c + Ua.id + '-foto.webp">') + "<span>" + xa(Ua.rot) + "</span><small>" + { trena: "a fita sai e trava no ponto", laser: "um clique mede o vão livre", linha: "seta normal" }[Ua.id] + "</small></button>"; }).join("") + "</div>";
});
Qa += '<div style="height:12px"></div>';
if (Pa.itens.medir === "laser") Qa += '<div class="fm-campo"><span>O laser mede</span>' + Ra("laser", [["auto", "Automático, um clique"], ["dois", "Dois pontos"]], "O laser mede") + "</div>";
var Sa = q().prontas().filter(function (Ta) { return Ta.id !== "medir"; });
if (Sa.length) Qa += "<h4>As outras ferramentas</h4>" + Sa.map(function (Ta) { return '<div class="fm-ferr" data-fm-linha="' + Ta.id + '">' + Ha(Ta.id) + '<span class="fm-nome"><b>' + xa(Ta.rot) + "</b><small>" + xa(Ta.dica) + '</small></span><span class="fm-seg" role="radiogroup" aria-label="' + xa(Ta.rot) + '">' + Ta.opcoes.map(function (Ua) { return '<button type="button" role="radio" data-fm-op="' + Ta.id + ":" + Ua.id + '" aria-checked="' + (Pa.itens[Ta.id] === Ua.id) + '">' + xa(Ua.rot) + "</button>"; }).join("") + "</span></div>"; }).join("") + '<div style="height:12px"></div>';
Qa += '<div class="fm-campo"><span>Tamanho</span>' + Ra("tam", [["pequeno", "Pequeno"], ["medio", "Médio"]], "Tamanho") + "</div>";
Qa += '<div class="fm-campo"><span>Transparência em cima das peças</span>' + Ra("transp", [["leve", "Mais discreta"], ["auto", "Automática"], ["forte", "Mais visível"]], "Transparência") + "</div></div>";
Qa += '<div class="fm-campo"><p style="flex:1;min-width:180px;margin:0">Selecionar, mover, copiar, girar e navegar ficam sempre com a seta normal. A escolha fica guardada neste computador.</p><button type="button" class="fm-volta" data-fm-padrao="1">Voltar ao padrão</button></div>';
return Qa;
}
function Ja() { var Pa = b && b.querySelector("[data-fm-pn]"); if (!Pa) return; var Qa = b.activeElement && Pa.contains(b.activeElement) ? [].indexOf.call(Pa.querySelectorAll("button"), b.activeElement) : -1, Ra = Pa.scrollTop; Pa.innerHTML = Ia(); Pa.scrollTop = Ra; if (Qa >= 0) { var Sa = Pa.querySelectorAll("button"); if (Sa[Qa]) Sa[Qa].focus(); } }
function Ka() {
if (!b) return false; wa(); var Pa = z("div", "", { "class": "fm-pn", "data-fm-pn": "1" }); Pa.innerHTML = Ia();
Pa.addEventListener("click", function (Qa) {
var Ra = Qa.target.closest ? Qa.target.closest("button") : null; if (!Ra) return;
if (Ra.hasAttribute("data-fm-op")) { var Sa = Ra.getAttribute("data-fm-op").split(":"); Ea(Sa[0], Sa[1]); }
else if (Ra.hasAttribute("data-fm-padrao")) Ga();
else if (Ra.getAttribute("data-fm-c") === "ligado") Fa("ligado", !x().ligado);
else if (Ra.hasAttribute("data-fm-c")) Fa(Ra.getAttribute("data-fm-c"), Ra.getAttribute("data-fm-v"));
});
if (a.JanelasFlut && JanelasFlut.abrir) return !!JanelasFlut.abrir({ tipo: "ferramao", id: "fm-janela", titulo: "Ferramentas na mão", elemento: Pa, largura: 430 });
return false;
}
function La(Pa) { return !!(Pa && Pa.ownerSVGElement && !(Pa.classList && Pa.classList.contains("d2-papel"))); }
function Ma(Pa, Qa) {
if (!q() || !b) return false; if (l) X();
var Ra = l = { S: Pa, THREE: Qa, E: new (q().Estado)(), modo: null, op: "linha", mx: -999, my: -999, bx: 0, by: 0, v4: new Qa.Vector4(), v3: new Qa.Vector3(), alfa: 0, dentro: false, mao: a.LaserAuto ? new a.LaserAuto.Mao() : null };
Ra.mover = function (Ta) { if (Ta.isPrimary === false) return; var Ua = Ta.clientX - Ra.x0, Va = Ta.clientY - Ra.y0, Wa = Sa(Ta); Ra.toque = Ta.pointerType === "touch"; if (Ra.mao && !Ra.toque && !Ta.buttons && Wa && Ra.mx > -900) { if (Ra.mao.mexeu(Ua - Ra.mx, Va - Ra.my)) Ra.vao = null; } if (Ua === Ra.mx && Va === Ra.my && Wa === Ra.dentro) return; Ra.mx = Ua; Ra.my = Va; Ra.mt = s(); Ra.dentro = Wa; if (Ra.modo === "2d") Ra.sobre = La(Ta.target); ga(); };
Ra.baixar = function (Ta) { M(Ra); Ra.tocando = true; Ra.mover(Ta); };
Ra.soltar = function () { Ra.tocando = false; ga(); };
Ra.sair = function () { Ra.dentro = false; Ra.tocando = false; Ra.vao = null; ga(); };
Ra.roda = function () { Ra.mt = s(); if (Ra.modo === "2d") { ga(); setTimeout(ga, 60); } };
Ra.caixa = function () { if (!Ra.raiz || !Ra.raiz.parentNode) return; M(Ra); Ba(); ga(); };
function Sa(Ta) { var Ua = Ta.target; return !!Ua && (Ra.modo === "2d" ? Ra.m2.svg === Ua || Ra.m2.svg.contains(Ua) || Ua === Ra.m2.cont : Ua === K(Ra)); }
Pa._mao = Z; Pa._maoVao = da;
Pa._tickPos.push(function () {
if (Ra !== l || Ra.E.fase === "fora" || Ra.modo !== "3d" || !(Ra.A || Ra.vao || Ra.ima)) return;
var Ta = Pa.camera.matrixWorldInverse.elements, Ua = Pa.camera.projectionMatrix.elements, Va = 0, Wa; for (Wa = 0; Wa < 16; Wa++) Va += Ta[Wa] * (Wa + 1.37) + Ua[Wa] * (Wa * 3.1 + 7);
if (Va !== Ra.cam) { Ra.cam = Va; if (Ra.raf) { a.cancelAnimationFrame(Ra.raf); Ra.raf = 0; } ha(); }
});
Pa._tickExtra.push(function () { if (Ra !== l || Ra.modo !== "2d" || !Ra.A || Ra.E.fase === "fora") return; var Ta = Ra.m2.svg.getScreenCTM(); if (Ta && (!Ra.ctm || Ta.a !== Ra.ctm.a || Ta.e !== Ra.ctm.e || Ta.f !== Ra.ctm.f)) ga(); });
if (Pa.medir && Pa.medir.on) V("3d"); if (w()) w().instalar(Pa, Qa);
Ra.tp = setTimeout(function () { if (Ra === l) D(Ra); }, 4000);
return true;
}
function Na(Pa, Qa) { if (!Pa.length) return 0; var Ra = Pa.slice().sort(function (Sa, Ta) { return Sa - Ta; }); return +Ra[Math.min(Ra.length - 1, Math.floor(Ra.length * Qa))].toFixed(3); }
a.FerramaoUI = {
instalar: Ma, abrir: Ka, escolher: Ea, mudar: Fa, modoLaser: Aa, padrao: Ga, m2: ea, m2vao: fa,
prefs: function () { return JSON.parse(JSON.stringify(x())); },
recarregarPrefs: function () { m = null; x(); Oa(); },
custo: function (Pa) { var Qa = { n: p.n, media: p.n ? +(p.soma / p.n).toFixed(3) : 0, p50: Na(p.ult, 0.5), p95: Na(p.ult, 0.95), max: +p.max.toFixed(3), vaoP50: Na(p.vao, 0.5), vaoP95: Na(p.vao, 0.95), vaoN: p.vao.length }; if (Pa) p = { n: 0, soma: 0, max: 0, ult: [], vao: [] }; return Qa; },
fotos: function () { return Object.keys(n).filter(function (Pa) { return n[Pa].ok; }); },
_u: function () { return l; }, _p: x, _tinta: La,
_foto: function (Pa) { if (!n[Pa]) B(Pa, function () { if (w()) w().revisar(); }); return n[Pa]; }
};
function Oa() { var Pa = y; y = function () {}; try { Ca(); } finally { y = Pa; } }
})(typeof window !== "undefined" ? window : this);
