/*RA:78e0ecafacf14c21c2910f80a042f7d0:c7e1bcf8be33f5f9645c7e8f8da68adf*/
(function (a) {
"use strict";
var b = "http://127.0.0.1:8892";
var c = 1500;
var d = 3000;
var e = 3;
var f = 150;
var g = 1e-4;
var h = { IFCPIPESEGMENT: 1, IFCPIPEFITTING: 1, IFCVALVE: 1, IFCWASTETERMINAL: 1 };
var i = { IFCWALL: 1, IFCSLAB: 1, IFCCOVERING: 1, IFCCOLUMN: 1 };
var j = { IFCBEAM: 1, IFCCOLUMN: 1 };
function k() { return String((a && a.OrcaTwURL) || b).replace(/\/+$/, ""); }
function l(M) {
var N = String((M || (a && a.location) || {}).hostname || "").toLowerCase();
return N === "localhost" || N === "127.0.0.1" || N === "[::1]" || N === "::1";
}
function m(M) { for (var N = M; N; N = N.parent) if (N.visible === false && !(N.userData && N.userData._vgOc)) return false; return true; }
function n(M) { return Array.isArray(M) ? M.map(n) : (M && M._vgBase ? M._vgBase : M); }
function o(M) {
if (M.revest) return "rev:" + M.revest.peca + ":" + M.revest.face + ":" + (M.revest.camada || "0");
if (M.expressID != null) return String(M.expressID);
if (M.acabPiso) return "piso:" + M.acabPiso;
if (M.p4Pintura) return "pint:" + M.p4Pintura + ":" + (M.face || "") + ":" + (M.regiao || "") + (M.requadro ? ":requadro" : "");
return null;
}
var p = /(^|-)mob-(sofa|mesa|cadeira|poltrona|cama|criado|tapete|aparador|escrivaninha|banqueta|pufe|puff)|(^|-)lazer-(mesa|espreguic|guarda-sol|cadeira)|(^|-)pais-/;
function q(M) { return M && M.famSolido ? String(M.famSolido).split(":")[0] : ""; }
function r(M, N, O) {
if (h[N.tipo]) return null;
if (p.test(q(N))) return null;
if (j[N.tipo] && O) return null;
if (N.linhaDivisa) return null;
if (N.tipo === "IFCLIGHTFIXTURE") return "luz";
if (N.tipo === "IFCDOOR" || N.tipo === "IFCWINDOW") return "abertura";
if (N.acabPiso) return "piso";
if (N.p4Pintura) return "pintura";
if (N.revest) return "revestimento";
return "fixo";
}
function s(M, N) {
var O = M.color ? M.color.getHexString() : "000000";
return (N ? N.replace(/[^A-Za-z0-9_-]+/g, "_") + "__" : (M.name ? M.name.replace(/[^A-Za-z0-9_]+/g, "_") + "_" : "")) + O +
(M.opacity < 0.99 ? "_t" + Math.round(M.opacity * 100) : "") + (M.transmission > 0 ? "_vidro" : "");
}
var t = /coz-ilha/;
function u(M, N, O) {
var P = N.index ? N.toNonIndexed() : N.clone(), Q = P.attributes.position, R = [];
for (var S = 0; S < Q.count; S += 3) { var T = (Q.getZ(S) + Q.getZ(S + 1) + Q.getZ(S + 2)) / 3; if (T <= O) R.push(S); }
if (!R.length) return null;
var U = new M.BufferGeometry();
Object.keys(P.attributes).forEach(function (V) {
var W = P.attributes[V], X = W.itemSize, Y = new W.array.constructor(R.length * 3 * X), Z = 0;
R.forEach(function (_) { for (var $ = 0; $ < 3; $++) for (var aa = 0; aa < X; aa++) Y[Z++] = W.array[(_ + $) * X + aa]; });
U.setAttribute(V, new M.BufferAttribute(Y, X, W.normalized));
});
return U;
}
function v(M) {
if (!M || typeof M !== "object") return null;
var N = [];
(Array.isArray(M.materiais) ? M.materiais : []).forEach(function (P) {
if (!P || !P.id || !P.nome) return;
var Q; try { Q = new RegExp(P.id); } catch (R) { return; }
N.push({ re: Q, ifc: P.ifc || null, nome: String(P.nome), cor: P.cor ? parseInt(String(P.cor).replace("#", ""), 16) : null, metal: P.metal, rug: P.rug });
});
var O = M.trocas && typeof M.trocas === "object" ? M.trocas : null;
return (N.length || (O && Object.keys(O).length)) ? { trocas: O, materiais: N } : null;
}
function w(M, N, O) {
if (!M) return null;
for (var P = 0; P < M.materiais.length; P++) { var Q = M.materiais[P]; if (Q.re.test(N) && (!Q.ifc || Q.ifc === O)) return Q; }
return null;
}
function x(M, N, O, P) {
N.updateMatrixWorld(true);
var Q = v(O);
var R = new M.Scene(), S = {}, T = new Map(), U = 0, V = 0;
function W(ca, da, ea) {
var fa = ca.uuid + (da ? "|" + da : "") + (ea ? "|t" + ea.join() : "");
if (T.has(fa)) return T.get(fa);
var ga = ca.clone();
if (ea) { ga.vertexColors = false; if (ga.color) { ga.color.r *= ea[0]; ga.color.g *= ea[1]; ga.color.b *= ea[2]; } }
[ga.color, ga.emissive].forEach(function (ia) { if (ia && ia.isColor) { var ja = !isFinite(ia.r) || !isFinite(ia.g) || !isFinite(ia.b), ka = ia === ga.color ? 0.8 : 0; if (ja) ia.setRGB(ka, ka, ka); ia.r = Math.min(1, Math.max(0, ia.r)); ia.g = Math.min(1, Math.max(0, ia.g)); ia.b = Math.min(1, Math.max(0, ia.b)); } });
if ("attenuationDistance" in ga && !isFinite(ga.attenuationDistance)) ga.attenuationDistance = 1e6;
if (Q && Q.trocas && ga.color) { var ha = ga.color.getHexString(); if (Q.trocas[ha]) ga.color.set("#" + Q.trocas[ha]); }
ga.name = s(ga, da); T.set(fa, ga); return ga;
}
var X = {};
N.traverse(function (ca) {
if (!ca.isMesh || !ca.geometry || !m(ca)) return;
var da = ca.userData || {}; if (da.expressID == null || !t.test(String(da.famSolido || ""))) return;
ca.geometry.computeBoundingBox(); var ea = ca.geometry.boundingBox; if (ea.min.y < 0.8) return;
var fa = String(da.expressID); X[fa] = Math.max(X[fa] == null ? -1e9 : X[fa], ea.max.z - 0.2);
});
var Y = [], Z = function (ca) { ca.geometry.computeBoundingBox(); return ca.geometry.boundingBox.clone().applyMatrix4(ca.matrixWorld); };
N.traverse(function (ca) { if (ca.isMesh && ca.geometry && m(ca) && ca.userData && ca.userData.tipo === "IFCWALL" && !ca.isInstancedMesh) Y.push(Z(ca).expandByScalar(0.02)); });
function _(ca) {
if (ca.isInstancedMesh) return false;
var da = Z(ca);
for (var ea = 0; ea < Y.length; ea++) if (Y[ea].containsBox(da)) return true;
return false;
}
var $ = {};
N.traverse(function (ca) { if (ca.isMesh && ca.userData && ca.userData.acabPiso && m(ca) && !Array.isArray(ca.material)) $[String(ca.userData.acabPiso)] = n(ca.userData._p10orig || ca.material); });
N.traverse(function (ca) {
if (!ca.isMesh || !ca.geometry || !m(ca)) return;
var da = ca.userData || {}, ea = o(da); if (!ea) return;
var fa = r(ea, da, j[da.tipo] ? _(ca) : false); if (!fa) return;
var ga = ca.geometry;
if (X[ea] != null && t.test(q(da))) {
var ha = X[ea]; ga.computeBoundingBox();
if (ga.boundingBox.min.z > ha) return;
if (ga.boundingBox.max.z > ha) { ga = u(M, ga, ha); if (!ga) return; }
}
var ia = S[ea];
if (!ia) {
ia = new M.Group(); ia.name = ea;
ia.userData = { ra_id: ea, ra_cat: fa, ra_tipo: da.tipo || "" };
R.add(ia); S[ea] = ia; V++;
}
var ja = [];
if (ca.isInstancedMesh) {
var ka = new M.Matrix4();
for (var la = 0; la < ca.count; la++) { ca.getMatrixAt(la, ka); ja.push(new M.Matrix4().multiplyMatrices(ca.matrixWorld, ka)); }
} else ja.push(ca.matrixWorld.clone());
var ma = n(da._p10orig || ca.material); if (!ma) return;
if (/(^|-)mob-rack-tv/.test(q(da)) && [].concat(ma).some(function (Aa) { return Aa && Aa.color && Aa.color.getHexString() === "0b0c0e"; })) return;
var na = (fa === "piso" || fa === "pintura" || i[da.tipo]) ? ea : null;
if (fa === "revestimento") na = "rev:" + (da.revest.item || da.revest.material) + (da.revest.papel === "fundo" ? ":junta" : "");
if (da.rodapePiso != null) { na = "piso:" + da.rodapePiso; if ($[String(da.rodapePiso)]) ma = $[String(da.rodapePiso)]; }
var oa = w(Q, ea, da.tipo); if (oa) na = oa.nome;
var pa = a.UnrealExport, qa = ga.attributes.color;
if (qa && qa.itemSize >= 3 && pa && pa.tonsDe && !oa && !Array.isArray(ma) && ma.vertexColors) {
var ra = ga.index ? ga.index.array : null, sa = new Float32Array(qa.count * 3), ta; if (!ra) { ra = new Uint32Array(qa.count); for (ta = 0; ta < ra.length; ta++) ra[ta] = ta; }
for (ta = 0; ta < qa.count; ta++) { sa[ta * 3] = qa.getX(ta); sa[ta * 3 + 1] = qa.getY(ta); sa[ta * 3 + 2] = qa.getZ(ta); }
var ua = pa.tonsDe(ra, sa), va = new M.BufferGeometry(), wa = new Uint32Array(ua.reduce(function (Aa, Ba) { return Aa + Ba.idx.length; }, 0)), xa = 0;
Object.keys(ga.attributes).forEach(function (Aa) { if (Aa !== "color") va.setAttribute(Aa, ga.attributes[Aa]); });
ua.forEach(function (Aa, Ba) { wa.set(Aa.idx, xa); va.addGroup(xa, Aa.idx.length, Ba); xa += Aa.idx.length; });
va.setIndex(new M.BufferAttribute(wa, 1)); ga = va;
ma = ua.map(function (Aa) { return { base: ma, cor: Aa.cor }; });
var ya = ma.map(function (Aa) { return W(Aa.base, na, Aa.cor); });
}
var za = ya || (Array.isArray(ma) ? ma.map(function (Aa, Ba) { return W(Aa, na ? na + (Ba ? "_" + Ba : "") : null); }) : W(ma, na)); ya = null;
if (oa) [].concat(za).forEach(function (Aa) {
if (oa.cor != null && Aa.color) Aa.color.setHex(oa.cor);
Aa.name = oa.nome;
if (oa.metal != null && "metalness" in Aa) Aa.metalness = oa.metal;
if (oa.rug != null && "roughness" in Aa) Aa.roughness = oa.rug;
});
ja.forEach(function (Aa) {
var Ba = new M.Mesh(ga, za);
Aa.decompose(Ba.position, Ba.quaternion, Ba.scale);
Ba.name = ea + "|" + (da.parte || "") + "|" + (da.famSolido ? String(da.famSolido) : "") + "|" + (U++);
Ba.userData = { ra_id: ea, ra_parte: da.parte || "", ra_solido: da.famSolido ? String(da.famSolido) : "", ra_parteDe: da.parteDe || "" };
ia.add(Ba);
});
});
var aa = 0;
(P || []).forEach(function (ca) {
if (!ca || !ca.posicao || !(ca.fluxo > 0)) return;
var da = a.UnrealExport, ea = new M.Object3D(); ea.name = "LUZ|" + ca.id; ea.position.set(ca.posicao[0], ca.posicao[1], ca.posicao[2]);
ea.userData = { ra_luz: { pos: [ca.posicao[0], ca.posicao[1], ca.posicao[2]], id: String(ca.id), nome: ca.nome || "", circuito: ca.comando || ca.circuito || "", tipo: ca.tipo === "painel" || ca.tipo === "spot" ? ca.tipo : "ponto", lm: ca.fluxo, k: ca.K, dir: da && da.direcaoLuz ? da.direcaoLuz(ca) : [0, -1, 0],
facho: ca.angulo, largura: ca.largura, profundidade: ca.profundidade, circular: !!ca.circular, giro: ca.rotY || 0 } };
R.add(ea); aa++;
});
var ba = 0; T.forEach(function (ca) { if (ca.map) ba++; });
return { cena: R, grupos: V, malhas: U, materiais: T.size, luzes: aa, texturas: ba, ids: Object.keys(S) };
}
function y(M, N) {
if (!M || !M.ids.length || !N.ids.length) return "";
var O = {}, P = 0; M.ids.forEach(function (Q) { O[Q] = 1; }); N.ids.forEach(function (Q) { if (O[Q]) P++; });
if (P / N.ids.length < 0.7) return "";
if (N.ids.length < M.ids.length * 0.6) return "a vista mostra " + N.ids.length + " de " + M.ids.length + " peças";
if (N.texturas < M.texturas * 0.7) return "a vista está sem as texturas do estilo realista";
return "";
}
function z(M, N, O, P, Q) {
var R = x(M, O, P, Q && Q.luzes);
if (Q && Q.aceita && !Q.aceita(R)) return Promise.resolve(null);
return new Promise(function (S, T) {
new N().parse(R.cena, function (U) { S({ buffer: U, grupos: R.grupos, malhas: R.malhas, materiais: R.materiais, luzes: R.luzes, texturas: R.texturas, ids: R.ids }); }, T,
{ binary: true, onlyVisible: true, maxTextureSize: 2048 });
});
}
function A(M) {
var N = 0, O = 5381;
M.traverse(function (P) {
if (!P.isMesh || !P.geometry) return;
var Q = P.userData || {}, R = o(Q); if (!R || !m(P)) return;
var S = n(Q._p10orig || P.material), T = Array.isArray(S) ? S.map(function (W) { return W && W.uuid; }).join(",") : (S && S.uuid), U = R + "|" + T + "|" + (P.isInstancedMesh ? P.count : 1);
N++; for (var V = 0; V < U.length; V++) O = ((O << 5) + O + U.charCodeAt(V)) | 0;
});
return N + ":" + O;
}
function B(M, N, O, P) {
if (!N || !N.isPerspectiveCamera) return null;
N.updateMatrixWorld(true);
var Q = new M.Vector3().setFromMatrixPosition(N.matrixWorld);
var R = new M.Vector3(); N.getWorldDirection(R);
var S = O ? Q.distanceTo(O) : 10;
if (!(S > 0.5)) S = 10;
var T = Q.clone().add(R.multiplyScalar(S));
var U = new M.Vector3(0, 1, 0).applyQuaternion(N.quaternion);
var V = P && P.clientHeight > 0 ? P.clientWidth / P.clientHeight : (N.aspect || 16 / 9);
var W = function (X) { return Math.round(X * 10000) / 10000; };
return { pos: [W(Q.x), W(Q.y), W(Q.z)], alvo: [W(T.x), W(T.y), W(T.z)], up: [W(U.x), W(U.y), W(U.z)], fov: W(N.fov), aspecto: W(V) };
}
function C(M, N) {
if (!M || !N) return true;
var O = ["pos", "alvo", "up"];
for (var P = 0; P < O.length; P++) for (var Q = 0; Q < 3; Q++) if (Math.abs(M[O[P]][Q] - N[O[P]][Q]) > g) return true;
return Math.abs(M.fov - N.fov) > g || Math.abs(M.aspecto - N.aspecto) > g;
}
var D = ".rv-tw{display:inline-flex;align-items:center;gap:6px;margin-left:6px;padding-left:6px;border-left:1px solid rgba(128,128,128,.35)}" +
".rv-tw button{display:inline-flex;align-items:center;gap:4px;border:0;border-radius:5px;padding:3px 6px;background:transparent;color:inherit;font:600 11px var(--fonte,system-ui),sans-serif;cursor:pointer}" +
".rv-tw button:hover{background:rgba(128,128,128,.22)}.rv-tw button[aria-pressed=true]{background:var(--aco,#2d6a9c);color:var(--sobre-aco,#fff)}.rv-tw button:focus-visible{outline:2px solid var(--aco,#2d6a9c);outline-offset:1px}" +
".rv-tw [data-tw=status]{font:500 11px var(--fonte,system-ui),sans-serif;opacity:.85;white-space:nowrap}.rv-tw [data-tw=status][data-ok=sim]{color:#2e9e5b;opacity:1}";
var E = [], F = null;
function G() {
if (typeof document === "undefined" || document.getElementById("rv-tw-css")) return;
var M = document.createElement("style"); M.id = "rv-tw-css"; M.textContent = D; document.head.appendChild(M);
}
function H(M, N) {
if (!l()) return null;
G();
var O = M("span", "rv-tw"); O.setAttribute("data-rv-tw", "1");
var P = M("button", null, ""); P.type = "button"; P.setAttribute("data-tw", "botao");
P.innerHTML = N("ciclo", 14) + "<span>Twinmotion</span>";
P.title = "Sincronizar com Twinmotion: a câmera do Twinmotion acompanha o 3D e o modelo atualiza lá a cada edição, sem salvar. Precisa do programa OrçaPRO Direct Link aberto.";
P.setAttribute("aria-label", "Sincronizar com Twinmotion"); P.setAttribute("aria-pressed", "false");
P.onclick = function () { if (F) F.alternar(); else I("O 3D ainda não está pronto para sincronizar. Abra um projeto e tente de novo."); };
var Q = M("span", null, ""); Q.setAttribute("data-tw", "status"); Q.hidden = true;
O.appendChild(P); O.appendChild(Q);
E.push(O);
J();
return O;
}
function I(M) {
try { if (a.UI && a.UI.toast) { a.UI.toast(M, "erro"); return; } } catch (N) {}
try { if (F && F.S._hint) { F.S._hint(M); return; } } catch (N) {}
}
function J() {
var M = !!(F && F.ligado()), N = !!(F && F.conectado()), O = F ? F.dicaStatus() : "";
E = E.filter(function (P) { if (P.isConnected) P._visto = true; return P.isConnected || !P._visto; });
E.forEach(function (P) {
var Q = P.querySelector('[data-tw="botao"]'), R = P.querySelector('[data-tw="status"]');
if (Q) Q.setAttribute("aria-pressed", M ? "true" : "false");
if (R) {
R.hidden = !M; R.setAttribute("data-ok", N ? "sim" : "nao");
R.textContent = N && F.segurado() ? "Twinmotion: vista parcial, não enviada" : N ? "Twinmotion: conectado" : "Twinmotion: sem conexão"; R.title = O;
}
});
}
function K(M, N, O) {
O = O || {};
var P = O.win || (typeof window !== "undefined" ? window : null);
if (!P || !M || !N) return null;
if (P.__bimTwDispor) { try { P.__bimTwDispor(); } catch (Da) {} }
var Q = false, R = false, S = false, T = "", U = null, V = 0, W = null, X = null, Y = false, Z = false, _ = 0;
var $ = null, aa = 0, ba = null;
var ca = null, da = "", ea = null, fa = 0, ga = null, ha = false, ia = 0, ja = false;
var ka = null, la = null, ma = "";
function na() { try { return a.BimRender && a.BimRender.luzesDaCena ? a.BimRender.luzesDaCena() : []; } catch (Da) { return []; } }
function oa() { var Da = ""; try { Da = JSON.stringify(a.BimRender.cfg().luzes || {}); } catch (Ea) {} return A(M.scene) + Da; }
var pa = { glb: 0, cam: 0, falhas: 0 };
function qa(Da, Ea) {
var Fa = typeof AbortController === "function" ? new AbortController() : null, Ga = Fa ? setTimeout(function () { Fa.abort(); }, Ea) : null;
return fetch(Da, { signal: Fa ? Fa.signal : undefined }).then(function (Ha) { if (Ga) clearTimeout(Ga); return Ha; }, function (Ha) { if (Ga) clearTimeout(Ga); throw Ha; });
}
function ra() {
return qa(k() + "/estado?vivo=1", 1500).then(function (Da) { return Da.ok ? Da.json() : Promise.reject(new Error("estado " + Da.status)); });
}
function sa(Da) {
S = !!Da && !ha;
ca = (Da && Da.regras) || null;
var Ea = ca ? JSON.stringify(ca) : "";
if (Ea !== da) { da = Ea; if (Q && ea !== null && Ea !== ea) ya(); }
T = S && ma ? "Não enviei: " + ma + ". O Twinmotion guarda o último envio. Volte para a vista 3D completa, ou desligue e ligue este botão para mandar só o que está na tela." : S ? "Fonte \"" + ((Da && Da.fonte) || "OrçaPRO") + "\" publicada. No Twinmotion: Importar › Direct Link e, para a câmera, escolha \"OrçaPRO — Vista 3D\"." : "";
J();
}
function ta() { S = false; T = "Sem resposta do OrçaPRO Direct Link. Abra o atalho na área de trabalho."; J(); }
function ua() {
if (ka) return Promise.resolve(ka);
var Da = O.importar || function () { return import("three/examples/jsm/exporters/GLTFExporter.js"); };
return Da().then(function (Ea) { ka = Ea.GLTFExporter; return ka; });
}
function va() {
if (!Q) return Promise.resolve(false);
if (Y) { Z = true; return Promise.resolve(false); }
Y = true; Z = false; var Da = _;
return ua().then(function (Ea) { ea = da; try { $ = oa(); } catch (Fa) { $ = null; } if (M._revest && M._revest.pendentes()) M._revest.terminar(); return z(N, Ea, M.scene, ca, { luzes: na(), aceita: function (Fa) { ma = y(la, Fa); return !ma; } }); }).then(function (Ea) {
if (!Q || Da !== _) return false;
if (!Ea) { pa.segurados = (pa.segurados || 0) + 1; return ra().then(sa, ta).then(function () { return false; }); }
return fetch(k() + "/glb", { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: Ea.buffer }).then(function (Fa) {
if (!Fa.ok) throw new Error("glb " + Fa.status);
pa.glb++; fa = 0; ha = false; la = { ids: Ea.ids, texturas: Ea.texturas };
if (ga) { clearTimeout(ga); ga = null; }
return ra().then(sa, ta).then(function () { return true; });
}).catch(function (Fa) { pa.falhas++; wa(); return false; });
}).catch(function (Ea) { pa.falhas++; ta(); return false; }).then(function (Ea) {
Y = false;
if (Z && Q) va();
return Ea;
});
}
function wa() {
ta();
if (!Q) return;
if (fa < e) {
fa++;
if (ga) clearTimeout(ga);
ga = setTimeout(function () { ga = null; va(); }, d);
} else { ha = true; ia = Date.now(); ja = false; }
}
function xa() {
if (!Q) return;
var Da = (typeof performance !== "undefined" ? performance.now() : Date.now());
if (Da - aa > 1000) {
aa = Da;
if (!W && !Y && !ga && !ha && $ !== null) { try { if (oa() !== $) ya(); } catch (Fa) {} }
}
if (Da - V < f) return;
var Ea = B(N, M.camera, M.orbit ? M.orbit.target : null, M.renderer && M.renderer.domElement);
if (!Ea || !C(Ea, U)) return;
V = Da; U = Ea;
pa.cam++;
try { fetch(k() + "/camera", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Ea) }).catch(function () {}); } catch (Fa) {}
}
M._tickExtra.push(xa);
ba = function () { ya(); };
try { P.addEventListener("bim:p10-vista", ba); } catch (Da) {}
function ya() {
if (!Q) return;
if (W) clearTimeout(W);
W = setTimeout(function () { W = null; va(); }, c);
}
function za() {
var Da = Q;
Q = false; _++; Z = false; fa = 0; ha = false; ea = null; la = null; ma = "";
if (ga) { clearTimeout(ga); ga = null; }
if (Da) { try { fetch(k() + "/estado?vivo=0").catch(function () {}); } catch (Ea) {} }
if (W) { clearTimeout(W); W = null; }
if (X) { clearInterval(X); X = null; }
U = null; S = false; J();
}
function Aa() {
if (R) return Promise.resolve(false);
R = true;
return ra().then(function (Da) {
if (!M.scene) throw new Error("sem cena");
Q = true; _++; U = null; V = 0; $ = null; sa(Da);
X = setInterval(function () {
if (!Q) return;
ra().then(function (Ea) {
sa(Ea);
if (ha && Q && (ja || Date.now() - ia >= 30000)) { ha = false; ja = false; fa = 0; va(); }
}, function () { ja = true; ta(); });
}, 5000);
return va().then(function () { xa(); return true; });
}, function () {
I("Abra o OrçaPRO Direct Link (atalho na área de trabalho) e tente de novo. Sem ele, leve o projeto em arquivo: Vista › Apresentação › Twinmotion e Unreal.");
return false;
}).then(function (Da) { R = false; return Da; }, function (Da) { R = false; I("Não consegui sincronizar com o Twinmotion: " + ((Da && Da.message) || Da)); return false; });
}
function Ba() { if (Q) { za(); return Promise.resolve(false); } return Aa(); }
function Ca() { za(); try { P.removeEventListener("bim:p10-vista", ba); } catch (Da) {} if (P.__bimTwDispor === Ca) P.__bimTwDispor = null; if (F && F.dispor === Ca) { F = null; J(); } }
P.__bimTwDispor = Ca;
F = {
S: M, alternar: Ba, ligar: Aa, desligar: za, dispor: Ca, aoReconstruir: ya, enviarGlb: va,
ligado: function () { return Q; }, conectado: function () { return S; }, dicaStatus: function () { return T; }, segurado: function () { return ma; }, diag: pa
};
return F;
}
var L = {
URL_PADRAO: b, DEBOUNCE_GLB: c, INTERVALO_CAM: f,
ehLocal: l, baseUrl: k, idDe: o, categoria: r, nomeMaterial: s,
montarCena: x, parcial: y, exportarGLB: z, cameraPayload: B, cameraMudou: C,
instalar: K, botaoBarra: H, assinatura: A, prepararRegras: v, cortarZ: u, RETRY_GLB: d, TENTATIVAS_GLB: e,
aoReconstruir: function () { if (F) F.aoReconstruir(); },
atual: function () { return F; }
};
a.BimTwinmotion = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
