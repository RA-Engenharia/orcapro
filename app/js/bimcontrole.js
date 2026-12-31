/*RA:835d322820571db47e821851460a5f32:ffe2eec2833ff376b9528b58dcd140ad*/
(function (a) {
"use strict";
var b = 0.15;
var c = 0.05;
var d = 2.0;
var e = 0.6;
var f = 0.3;
var g = 1.9;
var h = 1.6;
var i = 6;
var j = 0.03;
var k = 0.10;
var l = [0.25, 0.35, 0.5, 0.7, 1, 1.4, 2, 2.8, 4], m = "orcapro:bim:controle:sens";
var n = {
0: "selecionar", 1: "voltar", 2: "isolar", 3: "enquadrar",
4: "abaAnterior", 5: "abaProxima",
8: "alternarModo", 9: "passeioAuto", 10: "caixaCorte", 11: "trena",
12: "vistaTopo", 13: "vistaIso", 14: "vistaFrente", 15: "vistaLateral"
};
var o = { vistaTopo: [0, 1, 0], vistaIso: [1, 0.85, 1], vistaFrente: [0, 0, 1], vistaLateral: [1, 0, 0], vistaTras: [0, 0, -1], vistaEsquerda: [-1, 0, 0] };
function p(J) { J = +J; return isFinite(J) ? J : 0; }
function q(J, K, L) { return J < K ? K : (J > L ? L : J); }
function r(J, K, L) {
J = q(p(J), -1, 1); K = K == null ? b : K; L = L == null ? d : L;
var M = Math.abs(J); if (M <= K) return 0;
var N = Math.pow((M - K) / (1 - K), L);
return J < 0 ? -N : N;
}
function s(J, K, L, M) {
J = q(p(J), -1, 1); K = q(p(K), -1, 1); L = L == null ? b : L; M = M == null ? d : M;
var N = Math.sqrt(J * J + K * K), O = Math.min(1, N);
if (O <= L) return { x: 0, y: 0 };
var P = Math.pow((O - L) / (1 - L), M), Q = P / N;
return { x: J * Q, y: K * Q };
}
function t(J) {
var K = J == null ? 0 : (typeof J === "object" ? (J.value != null ? J.value : (J.pressed ? 1 : 0)) : J);
return r(q(p(K), 0, 1), c, 2.0);
}
function u(J) { return !!J && J.mapping === "standard"; }
function v(J) {
if (!u(J)) return { padrao: false };
var K = J.axes || [], L = J.buttons || [], M = [], N;
for (N = 0; N < 17; N++) { var O = L[N]; M.push(!!(O && (O.pressed || (O.value != null && O.value > 0.5)))); }
M[6] = false; M[7] = false;
return {
padrao: true,
esq: s(K[0], K[1]), dir: s(K[2], K[3]),
lt: t(L[6]), rt: t(L[7]),
botoes: M
};
}
function w(J, K) {
var L = []; if (!J || !K) return L;
for (var M = 0; M < K.length; M++) if (K[M] && !J[M]) L.push(M);
return L;
}
function x(J, K) {
return w(J, K).map(function (L) { return n[L]; }).filter(function (L) { return !!L; });
}
function y(J, K) {
J = Math.max(p(J), 0.5); K = p(K);
if (!(K > 0)) return J;
return Math.min(J, Math.max(K, J * j));
}
function z(J, K, L, M, N, O) {
L = q(p(L), 0, 0.1);
O = q(p(O) || 1, 0.1, 10);
var P = (K.rt || 0) - (K.lt || 0), Q = g * Math.sqrt(O);
var R = y(M, N);
if (J === "passeio") {
var S = R * f * 2 * O * L;
return { frente: -K.esq.y * S, lado: K.esq.x * S, vert: P * S, yaw: -K.dir.x * Q * L, pitch: -K.dir.y * Q * L };
}
var T = R * e * O * L, U = P * R * h * 0.6 * O * L, V = Math.max(p(N), 1e-6);
return { pan: [K.esq.x * T, -K.esq.y * T], az: -K.dir.x * Q * L, pol: -K.dir.y * Q * L, avanco: U, zoom: Math.max(V - U, 1e-6) / V };
}
function A(J, K, L) {
var M = 1 - Math.exp(-q(p(L), 0, 0.1) / k);
function N(O, P) { var Q = p(O) + (p(P) - p(O)) * M; return Math.abs(Q) < 2e-3 && !P ? 0 : Q; }
J = J || { esq: { x: 0, y: 0 }, dir: { x: 0, y: 0 }, lt: 0, rt: 0 };
return { esq: { x: N(J.esq.x, K.esq.x), y: N(J.esq.y, K.esq.y) }, dir: { x: N(J.dir.x, K.dir.x), y: N(J.dir.y, K.dir.y) }, lt: N(J.lt, K.lt), rt: N(J.rt, K.rt) };
}
function B(J, K, L) {
L = q(p(L), 0, 0.1); if (!(L > 0)) return A(J, K, L);
var M = 1 - Math.exp(-L / k), N = M * k / L;
J = J || { esq: { x: 0, y: 0 }, dir: { x: 0, y: 0 }, lt: 0, rt: 0 };
function O(P, Q) { return p(Q) + (p(P) - p(Q)) * N; }
return { esq: { x: O(J.esq.x, K.esq.x), y: O(J.esq.y, K.esq.y) }, dir: { x: O(J.dir.x, K.dir.x), y: O(J.dir.y, K.dir.y) }, lt: O(J.lt, K.lt), rt: O(J.rt, K.rt) };
}
function C(J, K) {
var L = 0, M = 1e9; l.forEach(function (N, O) { var P = Math.abs(N - J); if (P < M) { M = P; L = O; } });
return l[q(L + (K < 0 ? -1 : 1), 0, l.length - 1)];
}
function D(J) { return !J.esq.x && !J.esq.y && !J.dir.x && !J.dir.y && !J.lt && !J.rt; }
function E(J, K, L) {
if (!J || !J.length) return null;
var M = J.indexOf(K); if (M < 0) return J[0];
return J[(M + (L < 0 ? -1 : 1) + J.length) % J.length];
}
function F(J, K, L) {
L = L || i; J = p(J) + q(p(K), 0, 0.1);
if (J >= L) return { t: J - L, avancar: true };
return { t: J, avancar: false };
}
function G(J, K, L) {
var M = Math.sqrt(J * J + K * K + L * L) || 1;
return { yaw: Math.atan2(-J / M, -L / M), pitch: Math.asin(q(K / M, -1, 1)) };
}
function H(J, K, L) {
L = L || {};
var M = L.win || (typeof window !== "undefined" ? window : null);
var N = L.doc || (typeof document !== "undefined" ? document : null);
var O = L.nav || (typeof navigator !== "undefined" ? navigator : null);
var P = { on: false, padrao: true, indice: -1, id: "", antes: null, tour: { on: false, t: 0, i: 0, lista: [] }, ultimoUso: 0, tam: 1, tamT: -1e9, mira: null, avisouFora: false, sens: ca(), suave: null, distMira: 0, distT: -1e9, chip: null };
var Q = K ? new K.Vector3() : null, R = K ? new K.Spherical() : null;
function S() { return !!(O && typeof O.getGamepads === "function"); }
function T() { try { return S() ? (O.getGamepads() || []) : []; } catch (za) { return []; } }
function U(za) { try { if (J && J._hint) J._hint(za); } catch (Aa) {} }
function V() { return (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now(); }
function W(za) {
if (!za) return;
P.on = true; P.indice = za.index; P.id = za.id || ""; P.antes = null; P.padrao = u(za); P.ultimoUso = V();
}
function X(za) {
var Aa = za && za.gamepad; if (!Aa) return;
W(Aa);
U(P.padrao ? "Controle conectado." : "Controle conectado, mas o mapeamento não é o padrão: não vou adivinhar os botões. Use um controle Xbox 360 com fio.");
}
function Y(za) {
var Aa = za && za.gamepad; if (Aa && Aa.index !== P.indice) return;
var Ba = T().filter(function (Ca) { return !!Ca && Ca.connected !== false && !(Aa && Ca.index === Aa.index); });
if (Ba.length) { W(Ba[0]); return; }
ra(true);
P.on = false; P.indice = -1; P.antes = null;
la();
U("Controle desconectado.");
}
if (M) { M.addEventListener("gamepadconnected", X); M.addEventListener("gamepaddisconnected", Y); }
(function () { var za = T().filter(function (Aa) { return !!Aa && Aa.connected !== false; }); if (za.length) W(za[0]); })();
function Z() {
var za = N && N.activeElement; if (!za) return false;
return /^(INPUT|TEXTAREA|SELECT)$/.test(za.tagName || "") || !!za.isContentEditable;
}
function _() {
var za = J.host; if (!za || !za.isConnected) return false;
var Aa = za.closest ? (za.closest(".bim-revit") || za) : za;
return !!(Aa && Aa.isConnected && Aa.getClientRects().length);
}
function $() {
var za = V(); if (za - P.tamT < 1500) return P.tam;
try { var Aa = new K.Box3().setFromObject(J.modelRoot); if (!Aa.isEmpty()) P.tam = Math.max(Aa.getSize(Q).length(), 0.5); } catch (Ba) {}
P.tamT = za; return P.tam;
}
function aa() {
var za = !!((J.corteL && J.corteL.on) || (J.planta && J.planta.on));
if (J._semFerramenta3d) return !J._semFerramenta3d() || za;
return !!((J.medir && J.medir.on) || (J.area && J.area.on) || (J.ang && J.ang.on) || (J.edit && J.edit.on && J.edit.sub) || za);
}
function ba() {
return !(J.trava && J.trava.on) && !J._principalOculta && !(J.planta && J.planta.on) && !(J.corteL && J.corteL.on) && !(J.lupa && J.lupa.on) && !(J.xr && J.xr.on);
}
function ca() { try { var za = +((M && M.localStorage && M.localStorage.getItem(m)) || 1); return za > 0 && isFinite(za) ? q(za, 0.1, 10) : 1; } catch (Aa) { return 1; } }
function da(za) { P.sens = za; try { if (M && M.localStorage) M.localStorage.setItem(m, String(za)); } catch (Aa) {} ea(); }
function ea() { if (P.chip && P.chip.querySelector) { var za = P.chip.querySelector("[data-ctl=sens]"); if (za) za.textContent = String(P.sens).replace(".", ",") + "×"; } }
function fa() {
if (P.chip && P.chip.parentNode === J.host) return P.chip;
if (P.chip && P.chip.parentNode) P.chip.parentNode.removeChild(P.chip);
if (!N || !J.host) return null;
var za = N.createElement("div"); za.setAttribute("data-bim", "controle-vel");
za.style.cssText = "position:absolute;left:12px;bottom:12px;z-index:7;display:none;align-items:center;gap:6px;padding:4px 8px;border-radius:8px;background:rgba(15,23,42,.78);color:#fff;font:12px/1.2 inherit;user-select:none";
za.innerHTML = '<span>Controle · velocidade</span><button type="button" data-ctl="menos" title="Mais devagar" style="min-width:26px;height:24px;border:0;border-radius:6px;cursor:pointer">−</button><b data-ctl="sens" style="min-width:34px;text-align:center"></b><button type="button" data-ctl="mais" title="Mais rápido" style="min-width:26px;height:24px;border:0;border-radius:6px;cursor:pointer">+</button>';
if (za.addEventListener) za.addEventListener("click", function (Aa) { var Ba = Aa.target && Aa.target.closest ? Aa.target.closest("[data-ctl]") : null; if (!Ba) return; var Ca = Ba.getAttribute("data-ctl"); if (Ca === "menos" || Ca === "mais") { da(C(P.sens, Ca === "menos" ? -1 : 1)); Aa.stopPropagation(); } });
J.host.appendChild(za); P.chip = za; ea();
return za;
}
var ga = K ? new K.Raycaster() : null, ha = K ? new K.Vector2(0, 0) : null;
function ia(za) {
var Aa = V(); if (Aa - P.distT < 120 && P.distMira > 0) return P.distMira;
P.distT = Aa; var Ba = 0;
try {
ga.setFromCamera(ha, J.camera);
var Ca = ga.intersectObjects(J.modelRoot ? J.modelRoot.children : [], true);
for (var Da = 0; Da < Ca.length; Da++) { var Ea = Ca[Da].object, Fa = true; while (Ea) { if (Ea.visible === false) { Fa = false; break; } Ea = Ea.parent; } if (Fa) { Ba = Ca[Da].distance; break; } }
} catch (Ga) { Ba = 0; }
P.distMira = Ba > 0 ? Ba : p(za);
return P.distMira;
}
function ja() {
if (P.mira && P.mira.parentNode === J.host) return P.mira;
if (P.mira && P.mira.parentNode) P.mira.parentNode.removeChild(P.mira);
if (!N || !J.host) return null;
var za = N.createElement("div"); za.setAttribute("data-bim", "mira");
za.style.cssText = "position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;z-index:6;pointer-events:none;display:none";
za.innerHTML = '<svg viewBox="0 0 26 26" width="26" height="26" fill="none" stroke="#ffffff" stroke-width="1.6" style="filter:drop-shadow(0 0 2px rgba(0,0,0,.85))"><circle cx="13" cy="13" r="7"/><path d="M13 1v6M13 19v6M1 13h6M19 13h6"/></svg>';
J.host.appendChild(za); P.mira = za; J.ctlMira = za;
return za;
}
function ka() { var za = ja(); if (za) za.style.display = "block"; var Aa = fa(); if (Aa) Aa.style.display = "flex"; }
function la() { if (P.mira) P.mira.style.display = "none"; if (P.chip) P.chip.style.display = "none"; }
function ma() { return !!(J.fly && J.fly.on); }
function na() {
var za = J.camera.getWorldDirection(new K.Vector3()), Aa = G(za.x, za.y, za.z);
J.fly.yaw = Aa.yaw; J.fly.pitch = q(Aa.pitch, -1.5, 1.5);
if (J._setVoo) J._setVoo(true);
U("Passeio: direcional esquerdo anda, direito olha, RT sobe e LT desce. BACK volta ao modelo.");
}
function oa() {
var za = J.camera.getWorldDirection(new K.Vector3()), Aa = Math.max(J.camera.position.distanceTo(J.orbit.target), $() * 0.25);
if (J._setVoo) J._setVoo(false);
J.orbit.target.copy(J.camera.position).addScaledVector(za, Aa);
J.camera.lookAt(J.orbit.target);
}
function pa() {
if (!N || !M || typeof M.KeyboardEvent !== "function") return;
var za = N.body || N;
["keydown", "keyup"].forEach(function (Aa) { za.dispatchEvent(new M.KeyboardEvent(Aa, { key: "Escape", code: "Escape", bubbles: true, cancelable: true })); });
}
function qa() {
var za = J.renderer.domElement.getBoundingClientRect(), Aa = J._uidEm ? J._uidEm(za.left + za.width / 2, za.top + za.height / 2) : null;
if (Aa) J._selAplicar(J._compExp ? J._compExp(Aa) : [Aa], "trocar");
else { J._selAplicar([], "trocar"); U("Nada na mira do centro."); }
}
function ra(za) {
if (!P.tour.on) return;
P.tour.on = false; P.tour.t = 0;
if (!za) U("Passeio automático parado.");
}
function sa(za) {
var Aa = M && M.Gestao, Ba = P.tour.lista[za]; if (!Aa || !Ba || !Aa._bimVistaIr) return;
try { Aa._bimVistaIr(Ba.id); } catch (Ca) {}
U("Apresentação " + (za + 1) + "/" + P.tour.lista.length + ": " + (Ba.nome || "vista"));
}
function ta() {
if (P.tour.on) { ra(); return; }
var za = M && M.Gestao, Aa = [];
try { Aa = (za && za._bimVistaDaObra && za._bimVistaDaObra()) || []; } catch (Ba) { Aa = []; }
if (!Aa.length) { U("Não há pontos de vista salvos nesta obra para apresentar."); return; }
if (ma()) oa();
P.tour = { on: true, t: 0, i: 0, lista: Aa.slice() };
U("Apresentação automática: " + Aa.length + " vista(s), " + i + " s cada. START para parar.");
sa(0);
}
function ua(za) {
var Aa = M && M.Gestao; if (!Aa || !Aa._bimVxEst) return;
var Ba = Aa._bimVxEst(), Ca = ["3d"].concat((Ba.lista || []).filter(function (Ea) { return !(Ea.janela && !Ea.janela.closed); }).map(function (Ea) { return Ea.id; }));
if (Ca.length < 2) { U("Só há uma vista aberta."); return; }
var Da = E(Ca, Ba.ativa, za); if (Da && Aa._bimVxAtivar) Aa._bimVxAtivar(Da);
}
function va(za) {
if (za === "abaAnterior") { ua(-1); return; }
if (za === "abaProxima") { ua(1); return; }
if (za === "passeioAuto") { ta(); return; }
if (J._principalOculta || (J.xr && J.xr.on)) return;
if (za === "voltar") {
if (P.tour.on) { ra(); return; }
if (ma()) { oa(); return; }
var Aa = aa(), Ba = (J._selAtual ? J._selAtual() : []).length;
pa();
if (!Ba && !Aa && J._algoOculto && J._algoOculto() && M.BimSelInst && M.BimSelInst.mostrarTodos) M.BimSelInst.mostrarTodos();
return;
}
if (za === "alternarModo") { if (ma()) oa(); else na(); return; }
if (za === "trena") { if (J._setMedir) J._setMedir(!(J.medir && J.medir.on)); return; }
if (za === "caixaCorte") { if (J._caixaCorte && J._cxMain) J._caixaCorte(!J._cxMain.on); return; }
if (ma() || aa()) return;
if (za === "selecionar") { qa(); return; }
if (za === "isolar") {
var Ca = J._selAtual ? J._selAtual() : [];
if (!Ca.length) { U("Selecione uma peça (botão A) para isolar."); return; }
if (M.BimSelInst && M.BimSelInst.isolar) M.BimSelInst.isolar(Ca); else if (J._isolarSelecao) J._isolarSelecao();
return;
}
if (za === "ocultar") {
var Da = J._selAtual ? J._selAtual() : [];
if (!Da.length) { U("Selecione uma peça para ocultar."); return; }
if (M.BimSelInst && M.BimSelInst.ocultar) M.BimSelInst.ocultar(Da); else if (J._ocultarSelecao) J._ocultarSelecao();
return;
}
if (za === "enquadrar") {
var Ea = J._selAtual ? J._selAtual() : [], Fa = Ea.length && J._caixaDeUids ? J._caixaDeUids(Ea) : null;
if (Fa && !Fa.isEmpty() && J._enquadrarObj) J._enquadrarObj(Fa, 1.6); else if (J._fit) J._fit();
return;
}
if (o[za] && J._orientarMain) J._orientarMain(o[za]);
}
function wa(za, Aa) {
if (J._cancelTween) J._cancelTween();
var Ba = J.camera, Ca = J.orbit;
if (ma()) {
var Da = J.fly, Ea = z("passeio", za, Aa, $(), ia($() * 0.25), P.sens);
Da.yaw += Ea.yaw; Da.pitch = q(Da.pitch + Ea.pitch, -1.5, 1.5);
var Fa = Ba.getWorldDirection(new K.Vector3()), Ga = new K.Vector3(Fa.x, 0, Fa.z);
if (Ga.lengthSq() < 1e-8) Ga.set(0, 0, -1);
Ga.normalize();
var Ha = new K.Vector3().crossVectors(Ga, new K.Vector3(0, 1, 0)).normalize();
Ba.position.addScaledVector(Fa, Ea.frente).addScaledVector(Ha, Ea.lado);
Ba.position.y += Ea.vert;
Ba.quaternion.setFromEuler(new K.Euler(Da.pitch, Da.yaw, 0, "YXZ"));
return;
}
var Ia = Q.copy(Ba.position).sub(Ca.target), Ja = Ia.length(), Ka = ia(Ja), La = z("orbita", za, Aa, $(), Ka, P.sens);
if (La.pan[0] || La.pan[1]) {
var Ma = new K.Vector3().setFromMatrixColumn(Ba.matrix, 0), Na = new K.Vector3().setFromMatrixColumn(Ba.matrix, 1);
var Oa = Ma.multiplyScalar(La.pan[0]).add(Na.multiplyScalar(La.pan[1]));
Ba.position.add(Oa); Ca.target.add(Oa);
}
if (La.az || La.pol) {
Ia.copy(Ba.position).sub(Ca.target);
R.setFromVector3(Ia);
R.theta += La.az; R.phi = q(R.phi + La.pol, 0.01, Math.PI - 0.01);
Ia.setFromSpherical(R);
Ba.position.copy(Ca.target).add(Ia);
Ba.lookAt(Ca.target);
}
if (La.avanco) {
var Fa = Ba.getWorldDirection(new K.Vector3()), Pa = Ba.position.distanceTo(Ca.target);
var Qa = Math.max(Ca.minDistance > 0 ? Ca.minDistance : 0.05, $() * 0.01);
var Ra = isFinite(Ca.maxDistance) ? Ca.maxDistance : 1e9;
var Sa = La.avanco < 0 ? Math.max(La.avanco, Pa - Ra) : La.avanco;
Ba.position.addScaledVector(Fa, Sa);
if (Sa > 0 && Pa - Sa < Qa) Ca.target.addScaledVector(Fa, Qa - (Pa - Sa));
Ba.lookAt(Ca.target);
}
}
function xa(za) {
if (!P.on) return;
if (!J || !J.alive || J._visitante) return;
var Aa = T()[P.indice]; if (!Aa) return;
var Ba = v(Aa);
if (!Ba.padrao) {
if (!P.avisouFora) { P.avisouFora = true; U("Controle com mapeamento fora do padrão: não vou adivinhar os botões."); }
return;
}
P.avisouFora = false;
var Ca = x(P.antes, Ba.botoes);
P.antes = Ba.botoes;
if (Z() || !_()) return;
var Da = !D(Ba) || Ca.length || (P.suave && !D(P.suave));
if (Da) { P.ultimoUso = V(); ka(); }
else if (P.mira && P.mira.style.display !== "none" && V() - P.ultimoUso > 15000) la();
Ca.forEach(function (Ha) { try { va(Ha); } catch (Ia) { if (typeof console !== "undefined") console.warn("BimControle:", Ha, Ia); } });
if (P.tour.on) {
var Ea = F(P.tour.t, za); P.tour.t = Ea.t;
if (Ea.avancar && P.tour.lista.length) { P.tour.i = (P.tour.i + 1) % P.tour.lista.length; sa(P.tour.i); }
}
var Fa = P.suave; P.suave = A(Fa, Ba, za);
var Ga = B(Fa, Ba, za);
if (!D(P.suave) && ba()) wa(Ga, za);
}
function ya() {
if (M) { M.removeEventListener("gamepadconnected", X); M.removeEventListener("gamepaddisconnected", Y); }
try { if (P.mira && P.mira.parentNode) P.mira.parentNode.removeChild(P.mira); } catch (za) {}
try { if (P.chip && P.chip.parentNode) P.chip.parentNode.removeChild(P.chip); } catch (za) {}
P.mira = null; P.chip = null; P.on = false; P.tour.on = false;
}
return {
tick: xa, dispor: ya,
agir: va,
sensibilidade: function (za) { if (za != null) da(q(p(za) || 1, 0.1, 10)); return P.sens; },
estado: function () { return { sens: P.sens, on: P.on, padrao: P.padrao, indice: P.indice, passeioAuto: P.tour.on, mira: !!(P.mira && P.mira.style.display !== "none") }; }
};
}
var I = {
ZONA_MORTA: b, ZONA_GATILHO: c, CURVA: d, INTERVALO_PASSEIO: i,
MAPA: n, VISTAS: o,
eixo: r, par: s, gatilho: t, ehPadrao: u, lerEntrada: v,
bordaDescida: w, acoesDe: x, escala: y, integrar: z, suavizar: A, passoSens: C, SENS_PASSOS: l, parado: D,
proximaAba: E, passoPasseio: F, olharDe: G,
criar: H
};
a.BimControle = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
