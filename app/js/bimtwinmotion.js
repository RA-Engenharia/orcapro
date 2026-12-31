/*RA:b4bbb3617a779c42ff1f0a73fcaf83f3:15e7de4513ce1d1c246207b1d096c3a9*/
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
function l(V) {
var W = String((V || (a && a.location) || {}).hostname || "").toLowerCase();
return W === "localhost" || W === "127.0.0.1" || W === "[::1]" || W === "::1";
}
function m(V) { for (var W = V; W; W = W.parent) if (W.visible === false && !(W.userData && W.userData._vgOc)) return false; return true; }
function n(V) { return Array.isArray(V) ? V.map(n) : (V && V._vgBase ? V._vgBase : V); }
function o(V) {
if (V.revest) return "rev:" + V.revest.peca + ":" + V.revest.face + ":" + (V.revest.camada || "0");
if (V.expressID != null) return String(V.expressID);
if (V.acabPiso) return "piso:" + V.acabPiso;
if (V.p4Pintura) return "pint:" + V.p4Pintura + ":" + (V.face || "") + ":" + (V.regiao || "") + (V.requadro ? ":requadro" : "");
return null;
}
var p = /(^|-)mob-(sofa|mesa|cadeira|poltrona|cama|criado|tapete|aparador|escrivaninha|banqueta|pufe|puff)|(^|-)lazer-(mesa|espreguic|guarda-sol|cadeira)|(^|-)pais-/;
function q(V) { return V && V.famSolido ? String(V.famSolido).split(":")[0] : ""; }
function r(V, W, X) {
if (h[W.tipo]) return null;
if (p.test(q(W))) return null;
if (j[W.tipo] && X) return null;
if (W.linhaDivisa) return null;
if (W.tipo === "IFCLIGHTFIXTURE") return "luz";
if (W.tipo === "IFCDOOR" || W.tipo === "IFCWINDOW") return "abertura";
if (W.acabPiso) return "piso";
if (W.p4Pintura) return "pintura";
if (W.revest) return "revestimento";
return "fixo";
}
function s(V, W) {
var X = V.color ? V.color.getHexString() : "000000";
return (W ? W.replace(/[^A-Za-z0-9_-]+/g, "_") + "__" : (V.name ? V.name.replace(/[^A-Za-z0-9_]+/g, "_") + "_" : "")) + X +
(V.opacity < 0.99 ? "_t" + Math.round(V.opacity * 100) : "") + (V.transmission > 0 ? "_vidro" : "");
}
var t = /coz-ilha/;
function u(V, W, X) {
var Y = W.index ? W.toNonIndexed() : W.clone(), Z = Y.attributes.position, _ = [];
for (var $ = 0; $ < Z.count; $ += 3) { var aa = (Z.getZ($) + Z.getZ($ + 1) + Z.getZ($ + 2)) / 3; if (aa <= X) _.push($); }
if (!_.length) return null;
var ba = new V.BufferGeometry();
Object.keys(Y.attributes).forEach(function (ca) {
var da = Y.attributes[ca], ea = da.itemSize, fa = new da.array.constructor(_.length * 3 * ea), ga = 0;
_.forEach(function (ha) { for (var ia = 0; ia < 3; ia++) for (var ja = 0; ja < ea; ja++) fa[ga++] = da.array[(ha + ia) * ea + ja]; });
ba.setAttribute(ca, new V.BufferAttribute(fa, ea, da.normalized));
});
return ba;
}
function v(V) {
if (!V || typeof V !== "object") return null;
var W = [];
(Array.isArray(V.materiais) ? V.materiais : []).forEach(function (Y) {
if (!Y || !Y.id || !Y.nome) return;
var Z; try { Z = new RegExp(Y.id); } catch (_) { return; }
W.push({ re: Z, ifc: Y.ifc || null, nome: String(Y.nome), cor: Y.cor ? parseInt(String(Y.cor).replace("#", ""), 16) : null, metal: Y.metal, rug: Y.rug });
});
var X = V.trocas && typeof V.trocas === "object" ? V.trocas : null;
return (W.length || (X && Object.keys(X).length)) ? { trocas: X, materiais: W } : null;
}
function w(V, W, X) {
if (!V) return null;
for (var Y = 0; Y < V.materiais.length; Y++) { var Z = V.materiais[Y]; if (Z.re.test(W) && (!Z.ifc || Z.ifc === X)) return Z; }
return null;
}
function x(V, W, X, Y) {
W.updateMatrixWorld(true);
var Z = v(X);
var _ = new V.Scene(), $ = {}, aa = new Map(), ba = 0, ca = 0;
function da(la, ma, na) {
var oa = la.uuid + (ma ? "|" + ma : "") + (na ? "|t" + na.join() : "");
if (aa.has(oa)) return aa.get(oa);
var pa = la.clone();
["normalMap", "roughnessMap", "metalnessMap", "aoMap", "bumpMap", "emissiveMap", "lightMap", "displacementMap", "clearcoatMap", "clearcoatNormalMap", "clearcoatRoughnessMap", "transmissionMap", "thicknessMap"].forEach(function (ra) { if (pa[ra]) pa[ra] = null; });
if (na) { pa.vertexColors = false; if (pa.color) { pa.color.r *= na[0]; pa.color.g *= na[1]; pa.color.b *= na[2]; } }
[pa.color, pa.emissive].forEach(function (ra) { if (ra && ra.isColor) { var sa = !isFinite(ra.r) || !isFinite(ra.g) || !isFinite(ra.b), ta = ra === pa.color ? 0.8 : 0; if (sa) ra.setRGB(ta, ta, ta); ra.r = Math.min(1, Math.max(0, ra.r)); ra.g = Math.min(1, Math.max(0, ra.g)); ra.b = Math.min(1, Math.max(0, ra.b)); } });
if ("attenuationDistance" in pa && !isFinite(pa.attenuationDistance)) pa.attenuationDistance = 1e6;
if (Z && Z.trocas && pa.color) { var qa = pa.color.getHexString(); if (Z.trocas[qa]) pa.color.set("#" + Z.trocas[qa]); }
pa.name = s(pa, ma); aa.set(oa, pa); return pa;
}
var ea = {};
W.traverse(function (la) {
if (!la.isMesh || !la.geometry || !m(la)) return;
var ma = la.userData || {}; if (ma.expressID == null || !t.test(String(ma.famSolido || ""))) return;
la.geometry.computeBoundingBox(); var na = la.geometry.boundingBox; if (na.min.y < 0.8) return;
var oa = String(ma.expressID); ea[oa] = Math.max(ea[oa] == null ? -1e9 : ea[oa], na.max.z - 0.2);
});
var fa = [], ga = function (la) { la.geometry.computeBoundingBox(); return la.geometry.boundingBox.clone().applyMatrix4(la.matrixWorld); };
W.traverse(function (la) { if (la.isMesh && la.geometry && m(la) && la.userData && la.userData.tipo === "IFCWALL" && !la.isInstancedMesh) fa.push(ga(la).expandByScalar(0.02)); });
function ha(la) {
if (la.isInstancedMesh) return false;
var ma = ga(la);
for (var na = 0; na < fa.length; na++) if (fa[na].containsBox(ma)) return true;
return false;
}
var ia = {};
W.traverse(function (la) { if (la.isMesh && la.userData && la.userData.acabPiso && m(la) && !Array.isArray(la.material)) ia[String(la.userData.acabPiso)] = n(la.userData._p10orig || la.material); });
W.traverse(function (la) {
if (!la.isMesh || !la.geometry || !m(la)) return;
var ma = la.userData || {}, na = o(ma); if (!na) return;
var oa = r(na, ma, j[ma.tipo] ? ha(la) : false); if (!oa) return;
var pa = la.geometry;
if (ea[na] != null && t.test(q(ma))) {
var qa = ea[na]; pa.computeBoundingBox();
if (pa.boundingBox.min.z > qa) return;
if (pa.boundingBox.max.z > qa) { pa = u(V, pa, qa); if (!pa) return; }
}
var ra = $[na];
if (!ra) {
ra = new V.Group(); ra.name = na;
ra.userData = { ra_id: na, ra_cat: oa, ra_tipo: ma.tipo || "" };
_.add(ra); $[na] = ra; ca++;
}
var sa = [];
if (la.isInstancedMesh) {
var ta = new V.Matrix4();
for (var ua = 0; ua < la.count; ua++) { la.getMatrixAt(ua, ta); sa.push(new V.Matrix4().multiplyMatrices(la.matrixWorld, ta)); }
} else sa.push(la.matrixWorld.clone());
var va = n(ma._p10orig || la.material); if (!va) return;
if (/(^|-)mob-rack-tv/.test(q(ma)) && [].concat(va).some(function (Ja) { return Ja && Ja.color && Ja.color.getHexString() === "0b0c0e"; })) return;
var wa = (oa === "piso" || oa === "pintura" || i[ma.tipo]) ? na : null;
if (oa === "revestimento") wa = "rev:" + (ma.revest.item || ma.revest.material) + (ma.revest.papel === "fundo" ? ":junta" : "");
if (ma.rodapePiso != null) { wa = "piso:" + ma.rodapePiso; if (ia[String(ma.rodapePiso)]) va = ia[String(ma.rodapePiso)]; }
var xa = w(Z, na, ma.tipo); if (xa) wa = xa.nome;
var ya = a.UnrealExport, za = pa.attributes.color;
if (za && za.itemSize >= 3 && ya && ya.tonsDe && !xa && !Array.isArray(va) && va.vertexColors) {
var Aa = pa.index ? pa.index.array : null, Ba = new Float32Array(za.count * 3), Ca; if (!Aa) { Aa = new Uint32Array(za.count); for (Ca = 0; Ca < Aa.length; Ca++) Aa[Ca] = Ca; }
for (Ca = 0; Ca < za.count; Ca++) { Ba[Ca * 3] = za.getX(Ca); Ba[Ca * 3 + 1] = za.getY(Ca); Ba[Ca * 3 + 2] = za.getZ(Ca); }
var Da = ya.tonsDe(Aa, Ba), Ea = new V.BufferGeometry(), Fa = new Uint32Array(Da.reduce(function (Ja, Ka) { return Ja + Ka.idx.length; }, 0)), Ga = 0;
Object.keys(pa.attributes).forEach(function (Ja) { if (Ja !== "color") Ea.setAttribute(Ja, pa.attributes[Ja]); });
Da.forEach(function (Ja, Ka) { Fa.set(Ja.idx, Ga); Ea.addGroup(Ga, Ja.idx.length, Ka); Ga += Ja.idx.length; });
Ea.setIndex(new V.BufferAttribute(Fa, 1)); pa = Ea;
va = Da.map(function (Ja) { return { base: va, cor: Ja.cor }; });
var Ha = va.map(function (Ja) { return da(Ja.base, wa, Ja.cor); });
}
var Ia = Ha || (Array.isArray(va) ? va.map(function (Ja, Ka) { return da(Ja, wa ? wa + (Ka ? "_" + Ka : "") : null); }) : da(va, wa)); Ha = null;
if (xa) [].concat(Ia).forEach(function (Ja) {
if (xa.cor != null && Ja.color) Ja.color.setHex(xa.cor);
Ja.name = xa.nome;
if (xa.metal != null && "metalness" in Ja) Ja.metalness = xa.metal;
if (xa.rug != null && "roughness" in Ja) Ja.roughness = xa.rug;
});
sa.forEach(function (Ja) {
var Ka = new V.Mesh(pa, Ia);
Ja.decompose(Ka.position, Ka.quaternion, Ka.scale);
Ka.name = na + "|" + (ma.parte || "") + "|" + (ma.famSolido ? String(ma.famSolido) : "") + "|" + (ba++);
Ka.userData = { ra_id: na, ra_parte: ma.parte || "", ra_solido: ma.famSolido ? String(ma.famSolido) : "", ra_parteDe: ma.parteDe || "" };
ra.add(Ka);
});
});
var ja = 0;
(Y || []).forEach(function (la) {
if (!la || !la.posicao || !(la.fluxo > 0)) return;
var ma = a.UnrealExport, na = new V.Object3D(); na.name = "LUZ|" + la.id; na.position.set(la.posicao[0], la.posicao[1], la.posicao[2]);
na.userData = { ra_luz: { pos: [la.posicao[0], la.posicao[1], la.posicao[2]], id: String(la.id), nome: la.nome || "", circuito: la.comando || la.circuito || "", tipo: la.tipo === "painel" || la.tipo === "spot" ? la.tipo : "ponto", lm: la.fluxo, k: la.K, dir: ma && ma.direcaoLuz ? ma.direcaoLuz(la) : [0, -1, 0],
facho: la.angulo, largura: la.largura, profundidade: la.profundidade, circular: !!la.circular, giro: la.rotY || 0 } };
_.add(na); ja++;
});
var ka = 0; aa.forEach(function (la) { if (la.map) ka++; });
return { cena: _, grupos: ca, malhas: ba, materiais: aa.size, luzes: ja, texturas: ka, ids: Object.keys($) };
}
function y(V, W) {
if (!V || !V.ids.length || !W.ids.length) return "";
var X = {}, Y = 0; V.ids.forEach(function (Z) { X[Z] = 1; }); W.ids.forEach(function (Z) { if (X[Z]) Y++; });
if (Y / W.ids.length < 0.7) return "";
if (W.ids.length < V.ids.length * 0.6) return "a vista mostra " + W.ids.length + " de " + V.ids.length + " peças";
if (W.texturas < V.texturas * 0.7) return "a vista está sem as texturas do estilo realista";
return "";
}
var z = typeof WeakMap === "function" ? new WeakMap() : null;
function A(V) {
return !!V && ((typeof HTMLImageElement !== "undefined" && V instanceof HTMLImageElement && V.complete && V.naturalWidth > 0) || (typeof ImageBitmap !== "undefined" && V instanceof ImageBitmap && V.width > 0));
}
function B(V) {
var W = V.processImage;
V.processImage = function (X, Y, Z, _) {
var $ = this, aa = _ || "image/png", ba = $.options.maxTextureSize;
if (!z || $.options.binary !== true || typeof document === "undefined" || !A(X)) return W.call($, X, Y, Z, _);
if (!$.cache.images.has(X)) $.cache.images.set(X, {});
var ca = $.cache.images.get(X), da = aa + ":flipY/" + String(Z);
if (ca[da] !== undefined) return ca[da];
var ea = z.get(X), fa = da + "|" + ba + "|" + (X.currentSrc || X.src || ""); if (!ea) { ea = {}; z.set(X, ea); }
if (!ea[fa]) {
ea[fa] = new Promise(function (ha, ia) {
var ja = document.createElement("canvas"); ja.width = Math.min(X.width, ba); ja.height = Math.min(X.height, ba);
var ka = ja.getContext("2d"); if (Z === true) { ka.translate(0, ja.height); ka.scale(1, -1); }
ka.drawImage(X, 0, 0, ja.width, ja.height);
ja.toBlob(function (la) { if (la) ha(la); else ia(new Error("não consegui converter uma textura")); }, aa);
});
ea[fa]["catch"](function () { delete ea[fa]; });
}
if (!$.json.images) $.json.images = [];
var ga = { mimeType: aa };
$.pending.push(ea[fa].then(function (ha) { return $.processBufferViewImage(ha); }).then(function (ha) { ga.bufferView = ha; }));
return (ca[da] = $.json.images.push(ga) - 1);
};
return {};
}
function C(V, W, X, Y, Z) {
var _ = x(V, X, Y, Z && Z.luzes);
if (Z && Z.aceita && !Z.aceita(_)) return Promise.resolve(null);
return new Promise(function ($, aa) {
var ba = new W(); if (ba.register) ba.register(B);
ba.parse(_.cena, function (ca) { $({ buffer: ca, grupos: _.grupos, malhas: _.malhas, materiais: _.materiais, luzes: _.luzes, texturas: _.texturas, ids: _.ids }); }, aa,
{ binary: true, onlyVisible: true, maxTextureSize: 2048 });
});
}
function D(V) {
var W = 0, X = 5381;
V.traverse(function (Y) {
if (!Y.isMesh || !Y.geometry) return;
var Z = Y.userData || {}, _ = o(Z); if (!_ || !m(Y)) return;
var $ = n(Z._p10orig || Y.material), aa = Array.isArray($) ? $.map(function (da) { return da && da.uuid; }).join(",") : ($ && $.uuid), ba = _ + "|" + aa + "|" + (Y.isInstancedMesh ? Y.count : 1);
W++; for (var ca = 0; ca < ba.length; ca++) X = ((X << 5) + X + ba.charCodeAt(ca)) | 0;
});
return W + ":" + X;
}
function E(V, W, X, Y) {
if (!W || !W.isPerspectiveCamera) return null;
W.updateMatrixWorld(true);
var Z = new V.Vector3().setFromMatrixPosition(W.matrixWorld);
var _ = new V.Vector3(); W.getWorldDirection(_);
var $ = X ? Z.distanceTo(X) : 10;
if (!($ > 0.5)) $ = 10;
var aa = Z.clone().add(_.multiplyScalar($));
var ba = new V.Vector3(0, 1, 0).applyQuaternion(W.quaternion);
var ca = Y && Y.clientHeight > 0 ? Y.clientWidth / Y.clientHeight : (W.aspect || 16 / 9);
var da = function (ea) { return Math.round(ea * 10000) / 10000; };
return { pos: [da(Z.x), da(Z.y), da(Z.z)], alvo: [da(aa.x), da(aa.y), da(aa.z)], up: [da(ba.x), da(ba.y), da(ba.z)], fov: da(W.fov), aspecto: da(ca) };
}
function F(V, W) {
if (!V || !W) return true;
var X = ["pos", "alvo", "up"];
for (var Y = 0; Y < X.length; Y++) for (var Z = 0; Z < 3; Z++) if (Math.abs(V[X[Y]][Z] - W[X[Y]][Z]) > g) return true;
return Math.abs(V.fov - W.fov) > g || Math.abs(V.aspecto - W.aspecto) > g;
}
var G = ".rv-tw{display:inline-flex;align-items:center;gap:6px;margin-left:6px;padding-left:6px;border-left:1px solid rgba(128,128,128,.35)}" +
".rv-tw button{display:inline-flex;align-items:center;gap:4px;border:0;border-radius:5px;padding:3px 6px;background:transparent;color:inherit;font:600 11px var(--fonte,system-ui),sans-serif;cursor:pointer}" +
".rv-tw button:hover{background:rgba(128,128,128,.22)}.rv-tw button[aria-pressed=true]{background:var(--aco,#2d6a9c);color:var(--sobre-aco,#fff)}.rv-tw button:focus-visible{outline:2px solid var(--aco,#2d6a9c);outline-offset:1px}" +
".rv-tw [data-tw=status]{font:500 11px var(--fonte,system-ui),sans-serif;opacity:.85;white-space:nowrap}.rv-tw [data-tw=status][data-ok=sim]{color:#2e9e5b;opacity:1}";
var H = [], I = null;
function J() {
if (typeof document === "undefined" || document.getElementById("rv-tw-css")) return;
var V = document.createElement("style"); V.id = "rv-tw-css"; V.textContent = G; document.head.appendChild(V);
}
function K(V, W) {
if (!l()) return null;
J();
var X = V("span", "rv-tw"); X.setAttribute("data-rv-tw", "1");
var Y = V("button", null, ""); Y.type = "button"; Y.setAttribute("data-tw", "botao");
Y.innerHTML = W("ciclo", 14) + "<span>Twinmotion</span>";
Y.title = "Sincronizar com Twinmotion: a câmera do Twinmotion acompanha o 3D e o modelo atualiza lá a cada edição, sem salvar. Precisa do programa OrçaPRO Direct Link aberto.";
Y.setAttribute("aria-label", "Sincronizar com Twinmotion"); Y.setAttribute("aria-pressed", "false");
Y.onclick = function () { if (I) I.alternar(); else R("O 3D ainda não está pronto para sincronizar. Abra um projeto e tente de novo."); };
var Z = V("span", null, ""); Z.setAttribute("data-tw", "status"); Z.hidden = true;
X.appendChild(Y); X.appendChild(Z);
H.push(X);
S();
return X;
}
var L = "orcapro:twvivo";
function M(V) {
var W = ""; try { W = a.Licenca.chave(); } catch (X) {}
if (!W || typeof fetch !== "function" || !l()) return Promise.resolve(false);
return fetch("/__directlink/" + V, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ chave: W }) })
.then(function (X) { return X.json(); }).then(function (X) { return !!(X && X.liberado); })["catch"](function () { return false; });
}
function N() {
return M("status").then(function (V) { try { if (V) localStorage.setItem(L, "1"); else localStorage.removeItem(L); } catch (W) {} return V; });
}
function O() { try { return l() && localStorage.getItem(L) === "1"; } catch (V) { return false; } }
function P(V) {
var W = a.BimRibbon; if (!W || !V) return false;
if (!O()) {
N().then(function (X) { if (X && P(V)) { try { a.BimCmd.registrar("twvivo", V.twvivo); a.BimShell.pintarFita(); } catch (Y) {} } });
return false;
}
W.acrescentar("vista", "Vista", "Apresentação", [{ id: "twvivo", rotulo: "Twinmotion\nao vivo", icone: "ciclo", grande: true,
dica: "Abre o Direct Link e liga o envio ao vivo: modelo, cores, texturas, luzes e câmera acompanham o que você faz aqui. Clique de novo para desligar." }]);
V.twvivo = function () {
if (!I) { R("Abra um projeto no 3D e tente de novo."); return true; }
I.alternar().then(function (X) { if (X) Q("Twinmotion ao vivo ligado. No Twinmotion, escolha a fonte OrcaPRO 3D no Direct Link."); });
return true;
};
return true;
}
function Q(V) { try { a.UI.toast(V, "ok"); } catch (W) {} }
if (typeof document !== "undefined" && typeof setTimeout === "function") setTimeout(N, 1500);
function R(V) {
try { if (a.UI && a.UI.toast) { a.UI.toast(V, "erro"); return; } } catch (W) {}
try { if (I && I.S._hint) { I.S._hint(V); return; } } catch (W) {}
}
function S() {
var V = !!(I && I.ligado()), W = !!(I && I.conectado()), X = I ? I.dicaStatus() : "";
H = H.filter(function (Y) { if (Y.isConnected) Y._visto = true; return Y.isConnected || !Y._visto; });
H.forEach(function (Y) {
var Z = Y.querySelector('[data-tw="botao"]'), _ = Y.querySelector('[data-tw="status"]');
if (Z) Z.setAttribute("aria-pressed", V ? "true" : "false");
if (_) {
_.hidden = !V; _.setAttribute("data-ok", W ? "sim" : "nao");
_.textContent = W && I.segurado() ? "Twinmotion: vista parcial, não enviada" : W ? "Twinmotion: conectado" : "Twinmotion: sem conexão"; _.title = X;
}
});
}
function T(V, W, X) {
X = X || {};
var Y = X.win || (typeof window !== "undefined" ? window : null);
if (!Y || !V || !W) return null;
if (Y.__bimTwDispor) { try { Y.__bimTwDispor(); } catch (Na) {} }
var Z = false, _ = false, $ = false, aa = "", ba = null, ca = 0, da = null, ea = null, fa = false, ga = false, ha = 0;
var ia = null, ja = 0, ka = null;
var la = null, ma = "", na = null, oa = 0, pa = null, qa = false, ra = 0, sa = false;
var ta = null, ua = null, va = "";
function wa() { try { return a.BimRender && a.BimRender.luzesDaCena ? a.BimRender.luzesDaCena() : []; } catch (Na) { return []; } }
function xa() { var Na = ""; try { Na = JSON.stringify(a.BimRender.cfg().luzes || {}); } catch (Oa) {} return D(V.scene) + Na; }
var ya = { glb: 0, cam: 0, falhas: 0 };
function za(Na, Oa) {
var Pa = typeof AbortController === "function" ? new AbortController() : null, Qa = Pa ? setTimeout(function () { Pa.abort(); }, Oa) : null;
return fetch(Na, { signal: Pa ? Pa.signal : undefined }).then(function (Ra) { if (Qa) clearTimeout(Qa); return Ra; }, function (Ra) { if (Qa) clearTimeout(Qa); throw Ra; });
}
function Aa() {
return za(k() + "/estado?vivo=1", 1500).then(function (Na) { return Na.ok ? Na.json() : Promise.reject(new Error("estado " + Na.status)); });
}
function Ba(Na) {
$ = !!Na && !qa;
la = (Na && Na.regras) || null;
var Oa = la ? JSON.stringify(la) : "";
if (Oa !== ma) { ma = Oa; if (Z && na !== null && Oa !== na) Ha(); }
aa = $ && va ? "Não enviei: " + va + ". O Twinmotion guarda o último envio. Volte para a vista 3D completa, ou desligue e ligue este botão para mandar só o que está na tela." : $ ? "Fonte \"" + ((Na && Na.fonte) || "OrçaPRO") + "\" publicada. No Twinmotion: Importar › Direct Link e, para a câmera, escolha \"OrçaPRO — Vista 3D\"." : "";
S();
}
function Ca() { $ = false; aa = "Sem resposta do OrçaPRO Direct Link. Abra o atalho na área de trabalho."; S(); }
function Da() {
if (ta) return Promise.resolve(ta);
var Na = X.importar || function () { return import("three/examples/jsm/exporters/GLTFExporter.js"); };
return Na().then(function (Oa) { ta = Oa.GLTFExporter; return ta; });
}
function Ea() {
if (!Z) return Promise.resolve(false);
if (fa) { ga = true; return Promise.resolve(false); }
fa = true; ga = false; var Na = ha;
return Da().then(function (Oa) { na = ma; try { ia = xa(); } catch (Pa) { ia = null; } if (V._revest && V._revest.pendentes()) V._revest.terminar(); return C(W, Oa, V.scene, la, { luzes: wa(), aceita: function (Pa) { va = y(ua, Pa); return !va; } }); }).then(function (Oa) {
if (!Z || Na !== ha) return false;
if (!Oa) { ya.segurados = (ya.segurados || 0) + 1; return Aa().then(Ba, Ca).then(function () { return false; }); }
return fetch(k() + "/glb", { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: Oa.buffer }).then(function (Pa) {
if (!Pa.ok) throw new Error("glb " + Pa.status);
ya.glb++; oa = 0; qa = false; ua = { ids: Oa.ids, texturas: Oa.texturas };
if (pa) { clearTimeout(pa); pa = null; }
return Aa().then(Ba, Ca).then(function () { return true; });
}).catch(function (Pa) { ya.falhas++; Fa(); return false; });
}).catch(function (Oa) { ya.falhas++; Ca(); return false; }).then(function (Oa) {
fa = false;
if (ga && Z) Ea();
return Oa;
});
}
function Fa() {
Ca();
if (!Z) return;
if (oa < e) {
oa++;
if (pa) clearTimeout(pa);
pa = setTimeout(function () { pa = null; Ea(); }, d);
} else { qa = true; ra = Date.now(); sa = false; }
}
function Ga() {
if (!Z) return;
var Na = (typeof performance !== "undefined" ? performance.now() : Date.now());
if (Na - ja > 1000) {
ja = Na;
if (!da && !fa && !pa && !qa && ia !== null) { try { if (xa() !== ia) Ha(); } catch (Pa) {} }
}
if (Na - ca < f) return;
var Oa = E(W, V.camera, V.orbit ? V.orbit.target : null, V.renderer && V.renderer.domElement);
if (!Oa || !F(Oa, ba)) return;
ca = Na; ba = Oa;
ya.cam++;
try { fetch(k() + "/camera", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Oa) }).catch(function () {}); } catch (Pa) {}
}
V._tickExtra.push(Ga);
ka = function () { Ha(); };
try { Y.addEventListener("bim:p10-vista", ka); } catch (Na) {}
function Ha() {
if (!Z) return;
if (da) clearTimeout(da);
da = setTimeout(function () { da = null; Ea(); }, c);
}
function Ia() {
var Na = Z;
Z = false; ha++; ga = false; oa = 0; qa = false; na = null; ua = null; va = "";
if (pa) { clearTimeout(pa); pa = null; }
if (Na) { try { fetch(k() + "/estado?vivo=0").catch(function () {}); } catch (Oa) {} }
if (da) { clearTimeout(da); da = null; }
if (ea) { clearInterval(ea); ea = null; }
ba = null; $ = false; S();
}
function Ja() {
var Na = a.BIM, Oa = null; try { Oa = Na && Na.estiloVisual && Na.estiloVisualModo ? Na.estiloVisualModo() : null; } catch (Sa) {}
if (!Oa || Oa.modo === "realista") return Promise.resolve(false);
Q("Passando a vista para o estilo Realista, para as texturas irem junto…");
var Pa = Date.now() + 20000, Qa = -1;
function Ra() { try { var Sa = Na.estiloVisualEstado().texturas || {}; return [].concat(Sa.carregadas || [], Sa.erros || []).length; } catch (Ta) { return 0; } }
return Promise.resolve(Na.estiloVisual("realista", { naoGravar: true })).then(function Sa() {
var Ta = Ra(); if ((Ta === Qa && Ta > 0) || Date.now() > Pa) return true;
if (Ta === 0 && Date.now() > Pa - 16000) return true;
Qa = Ta; return new Promise(function (Ua) { setTimeout(Ua, 700); }).then(Sa);
})["catch"](function () { return false; });
}
function Ka() {
if (_) return Promise.resolve(false);
_ = true;
return Aa()["catch"](function (Na) {
if (!O()) throw Na;
Q("Abrindo o Direct Link…");
return M("abrir").then(function (Oa) {
if (!Oa) throw Na;
var Pa = Date.now() + 25000;
return (function Qa() { return new Promise(function (Ra) { setTimeout(Ra, 800); }).then(Aa)["catch"](function (Ra) { if (Date.now() > Pa) throw Ra; return Qa(); }); })();
});
}).then(function (Na) { return Ja().then(function () { return Na; }); }).then(function (Na) {
if (!V.scene) throw new Error("sem cena");
Z = true; ha++; ba = null; ca = 0; ia = null; Ba(Na);
ea = setInterval(function () {
if (!Z) return;
Aa().then(function (Oa) {
Ba(Oa);
if (qa && Z && (sa || Date.now() - ra >= 30000)) { qa = false; sa = false; oa = 0; Ea(); }
}, function () { sa = true; Ca(); });
}, 5000);
return Ea().then(function () { Ga(); return true; });
}, function () {
R("Abra o OrçaPRO Direct Link (atalho na área de trabalho) e tente de novo. Sem ele, leve o projeto em arquivo: Vista › Apresentação › Twinmotion e Unreal.");
return false;
}).then(function (Na) { _ = false; return Na; }, function (Na) { _ = false; R("Não consegui sincronizar com o Twinmotion: " + ((Na && Na.message) || Na)); return false; });
}
function La() { if (Z) { Ia(); return Promise.resolve(false); } return Ka(); }
function Ma() { Ia(); try { Y.removeEventListener("bim:p10-vista", ka); } catch (Na) {} if (Y.__bimTwDispor === Ma) Y.__bimTwDispor = null; if (I && I.dispor === Ma) { I = null; S(); } }
Y.__bimTwDispor = Ma;
I = {
S: V, alternar: La, ligar: Ka, desligar: Ia, dispor: Ma, aoReconstruir: Ha, enviarGlb: Ea,
ligado: function () { return Z; }, conectado: function () { return $; }, dicaStatus: function () { return aa; }, segurado: function () { return va; }, diag: ya
};
return I;
}
var U = {
URL_PADRAO: b, DEBOUNCE_GLB: c, INTERVALO_CAM: f,
ehLocal: l, baseUrl: k, idDe: o, categoria: r, nomeMaterial: s,
montarCena: x, parcial: y, exportarGLB: C, cameraPayload: E, cameraMudou: F,
registrar: P, liberado: O, conferirLiberado: N, instalar: T, botaoBarra: K, assinatura: D, prepararRegras: v, cortarZ: u, RETRY_GLB: d, TENTATIVAS_GLB: e,
aoReconstruir: function () { if (I) I.aoReconstruir(); },
atual: function () { return I; }
};
a.BimTwinmotion = U;
if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
